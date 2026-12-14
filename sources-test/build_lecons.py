#!/usr/bin/env python3
"""Build des leçons et du service worker.

Les 34 fichiers lecon-*.html de la racine restent les pages servies (aucune URL ne change).
Ils sont générés à partir de :
  - sources-lecons/template.html  : le gabarit commun (<head>, imports, PWA) ;
  - sources-lecons/contenus/*.html : le contenu propre à chaque leçon
    (titre, description, puis tout le <body> : header, main, footer, quiz).

Usage (depuis la racine du dépôt) :
  python3 sources-test/build_lecons.py --extraire   # migration initiale : leçons -> sources
  python3 sources-test/build_lecons.py              # sources -> leçons, puis sw.js
  python3 sources-test/build_lecons.py --verifier   # échoue si un fichier généré n'est pas à jour
Les deux derniers lancent aussi les contrôles de cohérence du contenu (voir coherence.py).

Le build publie aussi la banque d'exemples : les phrases « valide » de sources-exemples/exemples.csv
deviennent exemples/<marqueur>.json (une liste par marqueur) et exemples/index.json (le compte).

Il écrit enfin l'en-tête commun de toutes les pages *.html de la racine, entre les commentaires
« entête générée » : la politique de sécurité (Content-Security-Policy, avec l'empreinte de chaque script
écrit dans la page), la description et l'aperçu de partage (Open Graph). Après avoir modifié un script
inline d'une page, relancer le build, sinon le navigateur refuse ce script.

  python3 sources-test/build_lecons.py --liste      # fichiers à publier sur le site (un par ligne)
"""
import glob
import hashlib
import json
import os
import re
import sys

RACINE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(RACINE, "sources-exemples"))
import base64  # noqa: E402
import html as html_mod  # noqa: E402

import banque  # noqa: E402
import coherence  # noqa: E402

GABARIT = os.path.join(RACINE, "sources-lecons", "template.html")
CONTENUS = os.path.join(RACINE, "sources-lecons", "contenus")
SW = os.path.join(RACINE, "sw.js")

# Ce qui n'est pas servi aux élèves : jamais mis en cache par le service worker.
EXCLUS_DOSSIERS = {".git", ".github", "sources-test", "sources-lecons", "sources-exemples", "reference"}
EXCLUS_FICHIERS = {"sw.js", ".nojekyll", ".gitignore", "LICENSE"}
EXCLUS_EXTENSIONS = (".py", ".md", ".txt", ".yml", ".toml")

ENTETE = re.compile(r"\A<!-- TITLE: (.*?) -->\n<!-- DESCRIPTION: (.*?) -->\n", re.S)

SITE = "https://dw-continental.github.io/Anglais-Autonomie/"
# Politique de sécurité : seuls les scripts du site et les scripts inline dont l'empreinte est listée
# s'exécutent ; aucune ressource externe n'est chargée. Les styles inline restent permis (attributs style).
CSP_ACTIVE = True
CSP = ("default-src 'self'; script-src 'self'{empreintes}; style-src 'self' 'unsafe-inline'; img-src 'self' data:; "
       "font-src 'self'; connect-src 'self'; manifest-src 'self'; worker-src 'self'; object-src 'none'; "
       "base-uri 'self'; form-action 'self'")
DEBUT_ENTETE = "<!-- entête générée par sources-test/build_lecons.py : ne pas modifier -->"
FIN_ENTETE = "<!-- fin de l'entête générée -->"
BLOC_ENTETE = re.compile(re.escape(DEBUT_ENTETE) + r".*?" + re.escape(FIN_ENTETE) + r"\n", re.S)
SCRIPT_INLINE = re.compile(r"<script\b(?![^>]*\bsrc=)([^>]*)>(.*?)</script>", re.S)


def lire(chemin):
    with open(chemin, encoding="utf-8", newline="") as f:
        return f.read()


def ecrire(chemin, texte):
    with open(chemin, "w", encoding="utf-8", newline="") as f:
        f.write(texte)


def lecons_racine():
    return sorted(glob.glob(os.path.join(RACINE, "lecon-*.html")))


def decouper(html, nom):
    """Sépare une leçon en (gabarit, titre, description, corps)."""
    m_titre = re.search(r"<title>(.*?)</title>", html, re.S)
    m_desc = re.search(r'<meta name="claude:search" content="(.*?)">', html, re.S)
    m_corps = re.search(r"<body>\n(.*)</body>\n</html>\n?\Z", html, re.S)
    if not (m_titre and m_desc and m_corps):
        raise SystemExit(f"{nom} : structure inattendue (title, meta claude:search ou body introuvable)")
    gabarit = (html[: m_titre.start(1)] + "{{TITLE}}" + html[m_titre.end(1): m_desc.start(1)]
               + "{{DESCRIPTION}}" + html[m_desc.end(1): m_corps.start(1)] + "{{BODY}}"
               + html[m_corps.end(1):])
    return gabarit, m_titre.group(1), m_desc.group(1), m_corps.group(1)


def extraire():
    """Migration initiale : crée le gabarit et un fichier de contenu par leçon."""
    os.makedirs(CONTENUS, exist_ok=True)
    gabarits = set()
    for chemin in lecons_racine():
        nom = os.path.basename(chemin)
        gabarit, titre, desc, corps = decouper(lire(chemin), nom)
        gabarits.add(gabarit)
        ecrire(os.path.join(CONTENUS, nom), f"<!-- TITLE: {titre} -->\n<!-- DESCRIPTION: {desc} -->\n{corps}")
    if len(gabarits) != 1:
        raise SystemExit(f"Les leçons n'ont pas toutes le même <head> ({len(gabarits)} variantes) : rien n'est factorisable sans perte.")
    ecrire(GABARIT, gabarits.pop())
    print(f"Extraction : {len(lecons_racine())} leçons -> {os.path.relpath(CONTENUS, RACINE)}")


def generer_lecons():
    """Retourne {chemin: html} pour chaque leçon reconstruite depuis les sources."""
    gabarit = lire(GABARIT)
    sorties = {}
    for chemin in sorted(glob.glob(os.path.join(CONTENUS, "lecon-*.html"))):
        brut = lire(chemin)
        m = ENTETE.match(brut)
        if not m:
            raise SystemExit(f"{os.path.basename(chemin)} : en-tête TITLE/DESCRIPTION manquant")
        nom = os.path.basename(chemin)
        titre, desc = m.group(1), m.group(2)
        # Titre et description sont copiés tels quels dans le <head> : ils doivent déjà être
        # écrits en HTML (é, &#x27;…). On refuse les caractères qui casseraient la balise,
        # plutôt que de les échapper (ce qui doublerait les entités déjà présentes : &amp;#x27;).
        for champ, val in (("TITLE", titre), ("DESCRIPTION", desc)):
            if re.search(r'["<>{}]', val):
                raise SystemExit(f'{nom} : {champ} contient " < > {{ ou }} ; écrire &quot; &lt; &gt; à la place')
        valeurs = {"{{TITLE}}": titre, "{{DESCRIPTION}}": desc, "{{BODY}}": brut[m.end():]}
        # Une seule passe : un texte qui contiendrait « {{BODY}} » n'est jamais remplacé à son tour.
        html = re.sub(r"\{\{(?:TITLE|DESCRIPTION|BODY)\}\}", lambda x: valeurs[x.group(0)], gabarit)
        sorties[os.path.join(RACINE, os.path.basename(chemin))] = html
    return sorties


def completer_entete(html, nom):
    """Écrit (ou réécrit) l'en-tête généré juste après <meta name="viewport">."""
    html = BLOC_ENTETE.sub("", html)
    vp = re.search(r'<meta name="viewport"[^>]*>\n', html)
    titre = re.search(r"<title>(.*?)</title>", html, re.S)
    desc = re.search(r'<meta name="claude:search" content="(.*?)">', html, re.S)
    if not (vp and titre and desc):
        raise SystemExit(f"{nom} : <meta name=\"viewport\">, <title> ou <meta name=\"claude:search\"> introuvable")
    empreintes = []
    for attrs, code in SCRIPT_INLINE.findall(html):
        if re.search(r'\btype="(?!text/javascript|module)', attrs):
            continue  # données (application/json…), jamais exécutées
        empreintes.append("'sha256-" + base64.b64encode(hashlib.sha256(code.encode("utf-8")).digest()).decode() + "'")
    t, d = titre.group(1).strip(), desc.group(1)
    url = SITE + ("" if nom == "index.html" else nom)
    lignes = [DEBUT_ENTETE]
    if CSP_ACTIVE:
        lignes.append(f'<meta http-equiv="Content-Security-Policy" content="{CSP.format(empreintes="".join(" " + e for e in empreintes))}">')
    lignes += [
        f'<meta name="description" content="{d}">',
        '<meta property="og:type" content="website">',
        '<meta property="og:locale" content="fr_FR">',
        f'<meta property="og:site_name" content="{html_mod.escape("Grammaire anglaise · Parcours")}">',
        f'<meta property="og:title" content="{t}">',
        f'<meta property="og:description" content="{d}">',
        f'<meta property="og:url" content="{url}">',
        f'<meta property="og:image" content="{SITE}icons/icon-512.png">',
        FIN_ENTETE,
    ]
    return html[: vp.end()] + "\n".join(lignes) + "\n" + html[vp.end():]


def generer_pages(lecons):
    """Toutes les pages de la racine avec leur en-tête : les leçons générées et les autres pages."""
    pages = dict(lecons)
    for chemin in sorted(glob.glob(os.path.join(RACINE, "*.html"))):
        if chemin not in pages:
            pages[chemin] = lire(chemin)
    return {c: completer_entete(h, os.path.basename(c)) for c, h in pages.items()}


def generer_exemples():
    """Retourne {chemin: json} pour la banque d'exemples publiée (voir sources-exemples/banque.py)."""
    try:
        codes = [c for c, _ in coherence._registre(lire(os.path.join(RACINE, "shared", "registre.js")))]
    except coherence.Introuvable as e:
        raise SystemExit(str(e)) from None
    lignes = banque.lire(os.path.join(RACINE, "sources-exemples", "exemples.csv"))
    return {os.path.join(RACINE, *rel.split("/")): txt for rel, txt in banque.publier(lignes, codes).items()}


def fichiers_servis(generes=()):
    """Tous les fichiers publiés, hors outils de développement (chemins relatifs, triés)."""
    res = set()
    for dossier, sous, fichiers in os.walk(RACINE):
        sous[:] = sorted(d for d in sous if d not in EXCLUS_DOSSIERS and not d.startswith("."))
        for f in fichiers:
            rel = os.path.relpath(os.path.join(dossier, f), RACINE).replace(os.sep, "/")
            if rel not in EXCLUS_FICHIERS and not f.startswith(".") and not f.endswith(EXCLUS_EXTENSIONS):
                res.add(rel)
    # Fichiers qui vont être créés par ce build (nouvel exemples/*.json) : déjà dans la liste.
    res.update(os.path.relpath(c, RACINE).replace(os.sep, "/") for c in generes)
    return sorted(res)


def generer_sw(generes):
    """Met à jour VERSION et FICHIERS dans sw.js.

    La version est une empreinte du contenu publié (et non un horodatage) :
    elle ne change que si un fichier change vraiment, ce qui évite de faire
    retélécharger toute l'application aux élèves à chaque build.
    """
    fichiers = fichiers_servis(generes)
    h = hashlib.sha256()
    for rel in fichiers:
        chemin = os.path.join(RACINE, rel)
        contenu = generes[chemin].encode("utf-8") if chemin in generes else open(chemin, "rb").read()
        h.update(rel.encode() + b"\0" + contenu + b"\0")
    version = "gp-" + h.hexdigest()[:10]
    sw = lire(SW)
    sw, n1 = re.subn(r'const VERSION = "[^"]*";', f'const VERSION = "{version}";', sw, count=1)
    liste = "[\n" + ",\n".join(f'"{f}"' for f in fichiers) + "\n];"
    sw, n2 = re.subn(r"const FICHIERS = \[.*?\];", lambda _: "const FICHIERS = " + liste, sw, count=1, flags=re.S)
    if n1 != 1 or n2 != 1:
        raise SystemExit("sw.js : constantes VERSION ou FICHIERS introuvables")
    return sw, version, len(fichiers)


def main():
    args = sys.argv[1:]
    if "--liste" in args:
        print("\n".join(fichiers_servis() + ["sw.js"]))
        return
    if "--extraire" in args:
        extraire()
    lecons = generer_pages(generer_lecons())
    nb_lecons = sum(1 for c in lecons if os.path.basename(c).startswith("lecon-"))
    exemples = generer_exemples()
    sw, version, nb = generer_sw({**lecons, **exemples})
    cibles = {**lecons, **exemples}
    cibles[SW] = sw
    perimes = [c for c, t in cibles.items() if not os.path.exists(c) or lire(c) != t]
    # Contrôle sur les pages telles qu'elles vont être écrites (et non sur les anciennes versions du disque) ;
    # en cas d'erreur, rien n'est écrit.
    erreurs = coherence.controler(RACINE, remplacements=lecons)
    if erreurs:
        print(f"Contenu incohérent ({len(erreurs)} problème(s)) :")
        for e in erreurs:
            print("  -", e)
        sys.exit(1)
    if "--verifier" in args:
        if perimes:
            print("Fichiers générés pas à jour (lancer : python3 sources-test/build_lecons.py) :")
            for c in perimes:
                print("  -", os.path.relpath(c, RACINE))
            sys.exit(1)
        print(f"OK : {nb_lecons} leçons et {len(lecons) - nb_lecons} autres pages, banque d'exemples et sw.js à jour ({version}, {nb} fichiers en cache).")
        return
    os.makedirs(os.path.join(RACINE, "exemples"), exist_ok=True)
    for c in perimes:
        ecrire(c, cibles[c])
    publies = sum(len(json.loads(t)) for c, t in exemples.items() if not c.endswith("index.json"))
    print(f"{nb_lecons} leçons générées, {len(lecons) - nb_lecons} autres pages à jour, {publies} exemple(s) publié(s), {len(perimes)} fichier(s) modifié(s). "
          f"sw.js : {version}, {nb} fichiers en cache.")


if __name__ == "__main__":
    main()
