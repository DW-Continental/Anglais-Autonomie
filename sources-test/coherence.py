"""Contrôles de cohérence du contenu, lancés par build_lecons.py (build et --verifier).

Le registre (shared/registre.js) fait foi pour la liste des marqueurs. On vérifie que :
  - chaque leçon du registre a son fichier, et chaque fichier lecon-*.html est au registre ;
  - chaque marqueur a sa règle (regles.html), sa fiche (marqueurs.html + marqueurs/*.html),
    ses exercices dans l'atelier (shared/atelier.js) et son niveau de secours (shared/progression.js) ;
  - les questions sont bien formées : leçons, fiches, « Vérifier mes acquis », test diagnostic ;
  - les liens internes mènent à une page qui existe.
Chaque fonction renvoie une liste de messages d'erreur (vide si tout va bien).
"""
import glob
import json
import os
import re


def _lire(racine, rel):
    with open(os.path.join(racine, rel), encoding="utf-8") as f:
        return f.read()


def _registre(racine):
    src = _lire(racine, "shared/registre.js")
    return re.findall(r'\{code: "([A-Z]+-[A-Z]+)",.*?href: "([^"]+)"\}', src)


def _quiz(liste, ou):
    """Format commun : [question, [options], bonne réponse, explication]."""
    err = []
    for i, x in enumerate(liste):
        ici = f"{ou}, question {i + 1}"
        if not (isinstance(x, list) and len(x) == 4 and isinstance(x[1], list)):
            err.append(f"{ici} : format attendu [question, [options], réponse, explication]")
            continue
        q, opts, rep, expl = x
        if not str(q).strip():
            err.append(f"{ici} : question vide")
        if len(opts) < 2 or len(set(opts)) != len(opts):
            err.append(f"{ici} : options manquantes ou en double")
        if rep not in opts:
            err.append(f"{ici} : la bonne réponse « {rep} » n'est pas parmi les options")
    return err


def controler(racine):
    err = []
    reg = _registre(racine)
    codes = [c for c, _ in reg]
    if len(set(codes)) != len(codes):
        err.append("registre.js : un code de marqueur apparaît deux fois")

    # Leçons
    fichiers = {os.path.basename(p) for p in glob.glob(os.path.join(racine, "lecon-*.html"))}
    for code, href in reg:
        attendu = "lecon-" + code.lower() + ".html"
        if href != attendu:
            err.append(f"registre.js : {code} pointe vers {href} (attendu {attendu})")
        if href not in fichiers:
            err.append(f"registre.js : {href} n'existe pas")
    for f in sorted(fichiers - {h for _, h in reg}):
        err.append(f"{f} n'est pas dans registre.js")

    # Marqueur présent partout
    regles = _lire(racine, "regles.html")
    marq = _lire(racine, "marqueurs.html")
    atelier = _lire(racine, "shared/atelier.js")
    m = re.search(r"^const R=\{\n(.*?)^\};", atelier, re.S | re.M)
    cles_r = set(re.findall(r'^"([A-Z]+-[A-Z]+)":', m.group(1), re.M)) if m else set()
    niv = _lire(racine, "shared/progression.js")
    for c in codes:
        if f'id="{c}"' not in regles:
            err.append(f"regles.html : pas de règle {c}")
        m = re.search(rf'<article class="mk" id="mk-{c}"[^>]*data-src="([^"]+)"', marq)
        if not m:
            err.append(f"marqueurs.html : pas de fiche {c}")
        elif not os.path.exists(os.path.join(racine, m.group(1))):
            err.append(f"marqueurs.html : {m.group(1)} n'existe pas")
        if f'<option value="{c}">' not in marq:
            err.append(f"marqueurs.html : {c} absent du menu de choix")
        if c not in cles_r:
            err.append(f"shared/atelier.js : pas de règle R[{c}]")
        if f'"{c}":' not in niv:
            err.append(f"shared/progression.js : {c} absent de la table NIV")

    # Questions des leçons et des fiches
    for p in sorted(glob.glob(os.path.join(racine, "sources-lecons", "contenus", "lecon-*.html"))):
        nom = os.path.basename(p)
        m = re.search(r"window\.QUIZ=(\{.*?\});\n</script>", _lire(racine, os.path.relpath(p, racine)), re.S)
        if not m:
            err.append(f"{nom} : questions (window.QUIZ) introuvables")
            continue
        for k, liste in json.loads(m.group(1)).items():
            err += _quiz(liste, f"{nom} [{k}]")
    for p in sorted(glob.glob(os.path.join(racine, "marqueurs", "*.html"))):
        rel = os.path.relpath(p, racine)
        for k, js in re.findall(r'<script type="application/json" data-quiz="([^"]+)">(.*?)</script>', _lire(racine, rel), re.S):
            err += _quiz(json.loads(js), f"{rel} [{k}]")

    # Vérifier mes acquis
    qa = _lire(racine, "shared/questions.js")
    partie = None
    for n, ligne in enumerate(qa.splitlines(), 1):
        m = re.match(r"^(s\d+): \[$", ligne)
        if m:
            partie = m.group(1)
        elif ligne.startswith("["):
            try:
                x = json.loads(ligne.rstrip(","))
            except ValueError:
                err.append(f"shared/questions.js ligne {n} : JSON invalide")
                continue
            err += _quiz([x], f"shared/questions.js ligne {n} ({partie})")

    # Test diagnostic
    src = _lire(racine, "shared/diagnostic-donnees.js")
    try:
        d = json.loads(src[src.index("window.DIAG = ") + len("window.DIAG = "): src.rindex(";")])
    except ValueError as e:
        return err + [f"shared/diagnostic-donnees.js : JSON invalide ({e})"]
    vus = set()
    for lv in d["paliers"]:
        for i, cases in enumerate(d["P"].get(lv, [])):
            if len({q["m"] for q in cases}) != 1:
                err.append(f"diagnostic {lv}, case {i} : les variantes ne testent pas le même marqueur")
            for q in cases:
                ici = f"diagnostic {q.get('id')}"
                if q["id"] in vus:
                    err.append(f"{ici} : identifiant en double")
                vus.add(q["id"])
                if q["m"] not in codes:
                    err.append(f"{ici} : marqueur inconnu {q['m']}")
                if len(q["o"]) != 4 or len(set(q["o"])) != 4:
                    err.append(f"{ici} : il faut 4 options différentes")
                if q["t"] and "___" not in q["t"] and not q["t"].startswith("Dans"):
                    err.append(f"{ici} : la phrase n'a pas de trou ___")

    # Liens internes
    pages = sorted(glob.glob(os.path.join(racine, "*.html")) + glob.glob(os.path.join(racine, "marqueurs", "*.html")))
    for p in pages:
        rel = os.path.relpath(p, racine)
        for cible in re.findall(r'href="([^"#:?]+\.html)', _lire(racine, rel)):
            if not os.path.exists(os.path.join(racine, cible)):
                err.append(f"{rel} : lien vers {cible}, qui n'existe pas")
    return err
