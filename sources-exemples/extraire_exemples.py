#!/usr/bin/env python3
"""Cherche dans les livres du dossier Repository des phrases qui illustrent un marqueur,
et les ajoute à la banque (sources-exemples/exemples.csv) avec le statut « candidat ».

Il suffit de Python 3, sans rien installer. Depuis la racine du dépôt :

  python3 sources-exemples/extraire_exemples.py --corpus "C:\\...\\Repository" --marqueur C-COND
      la première fois : indique où se trouve le dossier des livres (il est ensuite retenu)
  python3 sources-exemples/extraire_exemples.py --marqueur V-PASS V-ASP --nombre 30
      30 nouvelles phrases candidates pour chacun des deux marqueurs
  python3 sources-exemples/extraire_exemples.py --marqueur L-FA --motif "\\b(?:actually|eventually)\\b"
      avec son propre motif de recherche, au lieu de ceux de motifs.csv
  python3 sources-exemples/extraire_exemples.py --liste     les motifs de recherche, par marqueur
  python3 sources-exemples/extraire_exemples.py --bilan     le nombre de phrases par marqueur et par statut

Ensuite : ouvrir exemples.csv dans un tableur, relire les lignes « candidat » et mettre
« valide » ou « rejete » dans la colonne statut (corriger au besoin le niveau, la cible, la note).
Enfin, lancer python3 sources-test/build_lecons.py : les phrases validées entrent dans l'application.

Les motifs de recherche sont dans sources-exemples/motifs.csv (code ; niveau ; motif ; description ; partie),
modifiables dans un tableur : on peut ajouter une ligne pour un marqueur. « partie » est le numéro de la partie
de leçon de la cible (vide pour un complément hors partie). Le motif est une
expression régulière Python ; (?i) au début ignore les majuscules ; \\x3b remplace le « ; ».
"""
import argparse
import collections
import csv
import glob
import hashlib
import io
import os
import random
import re
import sys

ICI = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, ICI)
import banque  # noqa: E402

MOTIFS = os.path.join(ICI, "motifs.csv")
MEMO_CORPUS = os.path.join(ICI, ".corpus")  # chemin du dossier des livres, propre à chaque ordinateur

MOTS_MIN, MOTS_MAX, CAR_MAX = 6, 30, 220
# Formes anciennes ou dialectales, à ne pas montrer en modèle (sauf avec --anciens).
ANCIENS = re.compile(
    r"(?i)(?:\b(?:thee|thou|thy|thine|hath|doth|ye|ain't|ain’t|jest|wot|gwine|dat|dis|dey|wid|yer|shew|shewn|whilst|"
    r"an't|an’t|nae|didna|canna|wouldna|ma'am|ma’am|'tis|’tis|'twas|’twas|'twill|’twill)\b"
    r"|\b(?:to-day|to-morrow|to-night|any one|every one|some one)\b|['’]em\b|\bo['’]\s|\w+in['’](?=\s|$))"
)
ABREVIATIONS = re.compile(r"\b(Mr|Mrs|Messrs|Dr|St|Capt|Col|Gen|Rev|Prof|Mme|Mlle|Lieut|Sgt|Hon|Jr|Sr|No|vs|etc|i\.e|e\.g)\.")
POINT_PROTEGE = "\u2024"
COUPURE = re.compile(r"(?:(?<=[.!?])|(?<=[.!?][”\"’]))\s+(?=[“\"‘]?[A-Z])")


# --- Le corpus -------------------------------------------------------------------------------------

def trouver_inventaire(corpus):
    """L'inventaire CSV des livres Gutenberg, dans le dossier donné ou l'un de ses sous-dossiers."""
    for motif in ("Inventaire*.csv", os.path.join("*", "Inventaire*.csv")):
        trouves = sorted(glob.glob(os.path.join(corpus, motif)))
        if trouves:
            return trouves[0]
    raise SystemExit(f"Aucun fichier « Inventaire….csv » dans {corpus} ni dans ses sous-dossiers.\n"
                     "Indiquez avec --corpus le dossier Repository (ou son dossier Gutenberg).")


def nom_auteur(brut):
    """« Alger, Horatio, Jr., 1832-1899 » → « Horatio Alger Jr. » (premier auteur seulement)."""
    a = brut.split(";")[0]
    a = re.sub(r"\([^)]*\)", "", a)
    a = re.sub(r",?\s*(?:BCE\s*)?\d{1,4}\??\s*-\s*(?:\d{1,4}\??)?(?:\s*BCE)?\s*$", "", a.strip())
    a = re.sub(r",?\s*(?:active|fl\.).*$", "", a)
    parties = [p.strip() for p in a.split(",") if p.strip()]
    if len(parties) >= 2:
        suite = " ".join(parties[2:])
        return re.sub(r"\s+", " ", f"{parties[1]} {parties[0]} {suite}").strip()
    return parties[0] if parties else brut.strip()


def livres(corpus):
    inventaire = trouver_inventaire(corpus)
    base = os.path.dirname(inventaire)
    with open(inventaire, "rb") as f:
        texte = banque.decoder(f.read())
    res = []
    for l in csv.DictReader(io.StringIO(texte, newline=""), delimiter=";"):
        if (l.get("Statut") or "").strip() != "retenu":
            continue
        chemin = os.path.join(base, l.get("Dossier") or "", l.get("Fichier") or "")
        res.append({"gutenberg": (l.get("N° Gutenberg") or "").strip(), "titre": (l.get("Titre") or "").strip(),
                    "auteur": nom_auteur(l.get("Auteur(s)") or ""), "deces": (l.get("Décès du dernier auteur") or "").strip(),
                    "chemin": chemin})
    if not res:
        raise SystemExit(f"{inventaire} : aucun livre au statut « retenu ».")
    return res


# --- Découpage en phrases -------------------------------------------------------------------------

def corps_du_livre(texte):
    """Retire l'en-tête et la licence de Project Gutenberg."""
    debut = re.search(r"^\*\*\* ?START OF.*$", texte, re.M | re.I)
    fin = re.search(r"^\*\*\* ?END OF", texte, re.M | re.I)
    return texte[debut.end() if debut else 0: fin.start() if fin else len(texte)]


def nettoyer(phrase):
    """Renvoie la phrase prête à montrer, ou None si elle ne convient pas comme modèle."""
    s = phrase.replace(POINT_PROTEGE, ".").strip()
    # Guillemets laissés par la coupure d'un dialogue : on retire ceux qui sont seuls à un bout.
    if s.count("“") > s.count("”") and s.startswith("“"):
        s = s[1:].lstrip()
    if s.count("”") > s.count("“") and s.endswith("”"):
        s = s[:-1].rstrip()
    if s.count('"') % 2:
        s = s.strip('"').strip()
    courbes = "".join(re.findall("[“”]", s))
    if courbes != "“”" * (len(courbes) // 2) or s.count('"') % 2:
        return None  # guillemets dépareillés ou dans le désordre : « It’s odd,” she said, “but… »
    mots = s.split()
    if not (MOTS_MIN <= len(mots) <= MOTS_MAX) or len(s) > CAR_MAX:
        return None
    if not re.match(r"[“\"‘]?[A-Z]", s) or not re.search(r"[.!?][”\"’]?$", s):
        return None
    if re.search(r"[\[\]_*|{}<>@#=/\\]|\d{3,}|--|\.\.\.|…", s):
        return None
    if any(len(m) >= 4 and m.isupper() for m in re.findall(r"[A-Za-z]+", s)):
        return None  # titre de chapitre, cri en capitales…
    return s


def phrases(texte):
    texte = corps_du_livre(texte).replace("\r\n", "\n")
    for para in re.split(r"\n\s*\n", texte):
        para = re.sub(r"\s+", " ", para).strip()
        if len(para) < 30:
            continue
        para = re.sub(r"_([^_]+)_", r"\1", para)  # italique de Gutenberg : _mot_
        para = ABREVIATIONS.sub(lambda m: m.group(1) + POINT_PROTEGE, para)
        for brute in COUPURE.split(para):
            s = nettoyer(brute)
            if s:
                yield s


# --- Les motifs -----------------------------------------------------------------------------------

def lire_motifs(chemin=MOTIFS, texte=None):
    """Les motifs, lus dans le fichier donné (ou dans `texte`, le contenu d'un motifs.csv)."""
    if texte is None:
        with open(chemin, "rb") as f:
            texte = banque.decoder(f.read())
    motifs = collections.defaultdict(list)
    for n, l in enumerate(csv.DictReader(io.StringIO(texte, newline=""), delimiter=";"), start=2):
        code, niveau, motif = (l.get("code") or "").strip(), (l.get("niveau") or "").strip(), l.get("motif") or ""
        if not code or not motif:
            continue
        if niveau not in banque.NIVEAUX:
            raise SystemExit(f"motifs.csv, ligne {n} : niveau « {niveau} » (attendu : {', '.join(banque.NIVEAUX)})")
        try:
            rx = re.compile(motif)
        except re.error as e:
            raise SystemExit(f"motifs.csv, ligne {n} ({code}) : motif invalide ({e})") from None
        motifs[code].append((rx, niveau, (l.get("description") or "").strip()))
    return motifs


def niveau_final(niveau, phrase):
    """Le niveau du motif, relevé d'un palier pour une phrase longue (plus de 22 mots)."""
    i = banque.NIVEAUX.index(niveau)
    if len(phrase.split()) > 22:
        i = min(i + 1, len(banque.NIVEAUX) - 1)
    return banque.NIVEAUX[i]


def normaliser(phrase):
    return re.sub(r"\W+", " ", phrase.lower()).strip()


# Au plus 200 phrases par cible (motif) dans la banque, pour qu'une cible fréquente n'écrase pas les autres.
PAR_CIBLE = 200


def chercher(tous, codes, motifs, lignes, nombre, par_livre=2, livres_max=300, anciens=False, graine=None,
             niveau_impose=None, note_imposee=None, suivi=None, par_cible=PAR_CIBLE):
    """Cherche jusqu'à `nombre` nouvelles phrases par marqueur dans les livres `tous` (voir livres()).
    lignes : la banque actuelle (pour ne pas reproposer une phrase). suivi(lus, trouves) : appelé après chaque livre.
    Les cibles d'un marqueur sont essayées dans un ordre tiré au hasard pour chaque phrase, et une cible qui a déjà
    par_cible phrases dans la banque (comptées par marqueur et par note) n'est plus retenue.
    Renvoie (nouvelles lignes, nombre de livres lus, {code: nombre qui manque encore})."""
    deja = {normaliser(l["phrase"]) for l in lignes}
    ids = {l["id"] for l in lignes}
    reste = {c: nombre for c in codes}
    par_note = collections.Counter((l["code"], l["note"].strip().lower()) for l in lignes)
    nouvelles = []
    hasard = random.Random(graine)
    tous = list(tous)
    hasard.shuffle(tous)
    lus = 0
    for livre in tous:
        if not any(reste.values()) or lus >= livres_max:
            break
        if not os.path.isfile(livre["chemin"]):
            continue
        with open(livre["chemin"], "rb") as f:
            texte = f.read().decode("utf-8", errors="replace")
        lus += 1
        compte = collections.Counter()
        candidates = list(phrases(texte))
        hasard.shuffle(candidates)  # pas toujours les premières pages du livre
        for s in candidates:
            if not anciens and ANCIENS.search(s):
                continue
            cle = normaliser(s)
            if cle in deja:
                continue
            for code in codes:
                if not reste[code] or compte[code] >= par_livre:
                    continue
                ordre = list(motifs[code])
                hasard.shuffle(ordre)
                for rx, niveau, description in ordre:
                    if par_note[(code, description.strip().lower())] >= par_cible:
                        continue
                    m = rx.search(s)
                    if not m:
                        continue
                    cible = m.group(0).strip().lstrip("“\"‘").strip()
                    if not cible:
                        continue
                    ident = f"g{livre['gutenberg']}-{hashlib.sha1(s.encode('utf-8')).hexdigest()[:6]}"
                    if ident in ids:
                        continue
                    nouvelles.append({"id": ident, "code": code, "niveau": niveau_impose or niveau_final(niveau, s),
                                      "statut": "candidat", "phrase": s, "cible": cible, "gutenberg": livre["gutenberg"],
                                      "titre": livre["titre"], "auteur": livre["auteur"], "deces": livre["deces"],
                                      "note": note_imposee if note_imposee is not None else description[:1].upper() + description[1:]})
                    ids.add(ident)
                    deja.add(cle)
                    reste[code] -= 1
                    compte[code] += 1
                    par_note[(code, description.strip().lower())] += 1
                    break
                if cle in deja:
                    break  # une phrase ne va qu'à un seul marqueur
        if suivi:
            suivi(lus, len(nouvelles))
    return nouvelles, lus, reste


# --- Commandes ------------------------------------------------------------------------------------

def chemin_corpus(arg):
    if arg:
        corpus = os.path.abspath(os.path.expanduser(arg))
        if not os.path.isdir(corpus):
            raise SystemExit(f"Dossier introuvable : {corpus}")
        with open(MEMO_CORPUS, "w", encoding="utf-8") as f:
            f.write(corpus)
        return corpus
    if os.path.exists(MEMO_CORPUS):
        with open(MEMO_CORPUS, encoding="utf-8") as f:
            corpus = f.read().strip()
        if os.path.isdir(corpus):
            return corpus
    raise SystemExit("Indiquez le dossier des livres la première fois : --corpus \"C:\\...\\Repository\"")


def extraire(args, motifs):
    codes = [c.upper() for c in args.marqueur]
    if args.motif:
        if len(codes) != 1:
            raise SystemExit("--motif s'utilise avec un seul marqueur.")
        try:
            motifs = {codes[0]: [(re.compile(args.motif), args.niveau or "B1", args.note or "")]}
        except re.error as e:
            raise SystemExit(f"--motif invalide : {e}") from None
    inconnus = [c for c in codes if c not in motifs]
    if inconnus:
        raise SystemExit(f"Pas de motif pour {', '.join(inconnus)} dans motifs.csv. "
                         "Ajoutez une ligne à motifs.csv, ou donnez un motif avec --motif.")

    lignes = banque.lire()
    tous = livres(chemin_corpus(args.corpus))
    nouvelles, lus, reste = chercher(tous, codes, motifs, lignes, args.nombre, par_livre=args.par_livre,
                                     livres_max=args.livres_max, anciens=args.anciens, graine=args.graine,
                                     niveau_impose=args.niveau, note_imposee=args.note)

    for l in nouvelles:
        print(f"  [{l['code']} {l['niveau']}] {l['phrase']}")
    print(f"\n{len(nouvelles)} phrase(s) trouvée(s) dans {lus} livre(s) :")
    for c in codes:
        trouve = args.nombre - reste[c]
        print(f"  {c} : {trouve}" + ("" if trouve == args.nombre else " (relancez la commande pour en chercher d'autres)"))
    if args.essai or not nouvelles:
        print("\nEssai : rien n'a été écrit." if args.essai else "")
        return
    try:
        banque.ecrire(lignes + nouvelles)
    except PermissionError:
        raise SystemExit("\nImpossible d'écrire exemples.csv : fermez-le dans le tableur, puis relancez.") from None
    print(f"\nAjouté à {banque.CSV} avec le statut « candidat ».\n"
          "Relisez-les dans le tableur (statut : valide ou rejete), puis lancez : python3 sources-test/build_lecons.py")


def bilan():
    lignes = banque.lire()
    compte = collections.Counter((l["code"], l["statut"]) for l in lignes)
    codes = sorted({l["code"] for l in lignes})
    print(f"{'marqueur':<9}" + "".join(f"{s:>10}" for s in banque.STATUTS))
    for c in codes:
        print(f"{c:<9}" + "".join(f"{compte[(c, s)]:>10}" for s in banque.STATUTS))
    print(f"{'total':<9}" + "".join(f"{sum(compte[(c, s)] for c in codes):>10}" for s in banque.STATUTS))


def liste(motifs):
    for code in sorted(motifs):
        for rx, niveau, description in motifs[code]:
            print(f"{code:<7} {niveau}  {description}\n        {rx.pattern}")


def main(argv=None):
    if hasattr(sys.stdout, "reconfigure"):
        sys.stdout.reconfigure(errors="replace")
    p = argparse.ArgumentParser(description="Ajoute à la banque d'exemples des phrases tirées des livres du dossier Repository.")
    p.add_argument("--marqueur", nargs="+", default=[], help="un ou plusieurs codes : V-ASP C-COND…")
    p.add_argument("--nombre", type=int, default=20, help="phrases à trouver par marqueur (20 par défaut)")
    p.add_argument("--corpus", help="dossier Repository (retenu pour les fois suivantes)")
    p.add_argument("--motif", help="expression régulière à chercher, à la place de motifs.csv")
    p.add_argument("--niveau", choices=banque.NIVEAUX, help="niveau à donner aux phrases trouvées")
    p.add_argument("--note", help="note à mettre sur les phrases trouvées")
    p.add_argument("--par-livre", type=int, default=2, help="au plus N phrases d'un même livre par marqueur (2)")
    p.add_argument("--livres-max", type=int, default=300, help="arrêter après N livres lus (300)")
    p.add_argument("--graine", type=int, help="pour retrouver le même tirage")
    p.add_argument("--anciens", action="store_true", help="garder les formes anciennes ou dialectales (thee, to-day…)")
    p.add_argument("--essai", action="store_true", help="afficher sans rien écrire")
    p.add_argument("--liste", action="store_true", help="afficher les motifs de recherche")
    p.add_argument("--bilan", action="store_true", help="compter les phrases de la banque par marqueur et statut")
    args = p.parse_args(argv)
    motifs = lire_motifs()
    if args.liste:
        return liste(motifs)
    if args.bilan:
        return bilan()
    if not args.marqueur:
        p.error("indiquez --marqueur (ou --liste, --bilan)")
    extraire(args, motifs)


if __name__ == "__main__":
    main()
