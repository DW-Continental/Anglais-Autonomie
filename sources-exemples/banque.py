"""Lecture, écriture et conversion de la banque d'exemples (bibliothèque standard uniquement).

La banque fait foi : sources-exemples/exemples.csv, séparateur « ; », une phrase par ligne.
Elle s'ouvre et s'enregistre dans un tableur (Excel, LibreOffice). Colonnes :

  id        identifiant unique (créé par extraire_exemples.py, ne pas le changer)
  code      marqueur d'erreur (V-ASP, C-COND…), tel qu'il figure dans shared/registre.js
  niveau    A1, A2, B1, B2 ou C1
  statut    candidat (à relire), valide (publié dans l'application) ou rejete
  phrase    la phrase, telle qu'elle est dans le livre
  cible     la partie de la phrase qui illustre le point (surlignée dans l'application) ;
            plusieurs morceaux séparés par « … » : If I had known … I would have asked
  gutenberg numéro du livre sur Project Gutenberg
  titre, auteur, deces   le livre, son auteur et l'année de décès de l'auteur
  note      remarque pour l'élève (facultative)

Seules les lignes « valide » sont publiées. build_lecons.py les convertit en exemples/<code>.json.
"""
import csv
import io
import json
import os
import re

ICI = os.path.dirname(os.path.abspath(__file__))
CSV = os.path.join(ICI, "exemples.csv")
COLONNES = ["id", "code", "niveau", "statut", "phrase", "cible", "gutenberg", "titre", "auteur", "deces", "note"]
NIVEAUX = ["A1", "A2", "B1", "B2", "C1"]
STATUTS = ["candidat", "valide", "rejete"]
SEP_CIBLE = "…"


def decoder(octets):
    """UTF-8 (avec ou sans BOM) ; à défaut Windows-1252, l'encodage d'Excel en français."""
    try:
        return octets.decode("utf-8-sig")
    except UnicodeDecodeError:
        return octets.decode("cp1252")


def lire(chemin=CSV):
    """Renvoie la liste des lignes (dict par colonne). Fichier absent : liste vide."""
    if not os.path.exists(chemin):
        return []
    with open(chemin, "rb") as f:
        texte = decoder(f.read())
    # Excel peut enregistrer avec « , » si on choisit le mauvais format : on le détecte sur l'en-tête.
    sep = ";" if texte.split("\n", 1)[0].count(";") >= texte.split("\n", 1)[0].count(",") else ","
    lignes = []
    for ligne in csv.DictReader(io.StringIO(texte, newline=""), delimiter=sep):
        if not any((v or "").strip() for v in ligne.values()):
            continue  # ligne vide laissée par le tableur
        lignes.append({c: (ligne.get(c) or "").strip() for c in COLONNES})
    return lignes


def ecrire(lignes, chemin=CSV):
    """Écrit en UTF-8 avec BOM et « ; » : Excel l'ouvre directement avec les accents."""
    with open(chemin, "w", encoding="utf-8-sig", newline="") as f:
        w = csv.DictWriter(f, fieldnames=COLONNES, delimiter=";", lineterminator="\r\n", extrasaction="ignore")
        w.writeheader()
        for ligne in lignes:
            w.writerow(ligne)


def morceaux(cible):
    return [m.strip() for m in cible.split(SEP_CIBLE) if m.strip()]


def cible_trouvee(phrase, cible):
    """Chaque morceau de la cible figure dans la phrase, dans l'ordre."""
    pos = 0
    for m in morceaux(cible):
        i = phrase.find(m, pos)
        if i < 0:
            return False
        pos = i + len(m)
    return bool(morceaux(cible))


def controler(lignes, codes, ou="sources-exemples/exemples.csv"):
    """Messages d'erreur (liste vide si tout va bien). La ligne 1 est l'en-tête."""
    err, vus = [], set()
    for n, l in enumerate(lignes, start=2):
        ici = f"{ou}, ligne {n}"
        if not l["id"]:
            err.append(f"{ici} : id manquant")
        elif l["id"] in vus:
            err.append(f"{ici} : id {l['id']} en double")
        vus.add(l["id"])
        if l["statut"] not in STATUTS:
            err.append(f"{ici} : statut « {l['statut']} » (attendu : {', '.join(STATUTS)})")
        if l["statut"] == "rejete":
            continue  # une phrase rejetée n'est jamais publiée : on ne l'examine pas plus
        if l["code"] not in codes:
            err.append(f"{ici} : marqueur « {l['code']} » inconnu de shared/registre.js")
        if l["niveau"] not in NIVEAUX:
            err.append(f"{ici} : niveau « {l['niveau']} » (attendu : {', '.join(NIVEAUX)})")
        if not l["phrase"]:
            err.append(f"{ici} : phrase vide")
        elif not cible_trouvee(l["phrase"], l["cible"]):
            err.append(f"{ici} : la cible « {l['cible']} » ne figure pas telle quelle dans la phrase")
        if l["statut"] == "valide" and not (l["titre"] and l["auteur"]):
            err.append(f"{ici} : titre ou auteur manquant pour une phrase validée")
        if l["gutenberg"] and not l["gutenberg"].isdigit():
            err.append(f"{ici} : numéro Gutenberg « {l['gutenberg']} » invalide")
    return err


def publier(lignes, codes):
    """{"exemples/<code>.json": texte} pour chaque marqueur (liste vide s'il n'a pas d'exemple),
    plus exemples/index.json qui donne le nombre d'exemples par marqueur."""
    par_code = {c: [] for c in codes}
    for l in lignes:
        if l["statut"] == "valide" and l["code"] in par_code:
            ex = {"id": l["id"], "niveau": l["niveau"], "phrase": l["phrase"], "cible": morceaux(l["cible"]),
                  "titre": l["titre"], "auteur": l["auteur"]}
            if l["gutenberg"]:
                ex["gutenberg"] = int(l["gutenberg"])
            if l["deces"]:
                ex["deces"] = l["deces"]
            if l["note"]:
                ex["note"] = l["note"]
            par_code[l["code"]].append(ex)
    sorties = {}
    for c, liste in par_code.items():
        liste.sort(key=lambda e: (NIVEAUX.index(e["niveau"]) if e["niveau"] in NIVEAUX else 9, e["id"]))
        sorties[f"exemples/{nom_fichier(c)}"] = json.dumps(liste, ensure_ascii=False, indent=0) + "\n"
    index = {c: len(par_code[c]) for c in codes}
    sorties["exemples/index.json"] = json.dumps(index, ensure_ascii=False) + "\n"
    return sorties


def nom_fichier(code):
    return re.sub(r"[^a-z-]", "", code.lower()) + ".json"
