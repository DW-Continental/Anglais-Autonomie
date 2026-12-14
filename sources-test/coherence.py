"""Contrôles de cohérence du contenu, lancés par build_lecons.py (build et --verifier).

Le registre (shared/registre.js) fait foi pour la liste des marqueurs. On vérifie que :
  - chaque leçon du registre a son fichier, et chaque fichier lecon-*.html est au registre ;
  - chaque marqueur a sa règle (regles.html), sa fiche (marqueurs.html + marqueurs/*.html),
    ses exercices dans l'atelier (shared/atelier-regles.js) et son niveau de secours (shared/progression.js) ;
  - les questions sont bien formées : leçons, fiches, « Vérifier mes acquis », test diagnostic ;
  - les liens internes mènent à une page qui existe ;
  - la banque d'exemples (sources-exemples/exemples.csv) est bien formée : marqueur connu, niveau,
    statut, identifiant unique, cible présente dans la phrase (voir sources-exemples/banque.py) ;
  - l'organisation pondérée (shared/ponderation.js) couvre les 34 marqueurs, avec des poids entre 0 et 1,
    des prérequis entre codes connus et sans cycle, des doubles codes et une table ERRANT bien formés.

Les données JS sont lues avec un vrai lecteur JSON (json.JSONDecoder.raw_decode) à partir de
leur déclaration : la mise en forme (espaces, retours à la ligne, ce qui suit l'objet) importe peu.
Si une donnée attendue est introuvable, c'est une erreur : un contrôle ne passe jamais « à vide ».

controler(racine, remplacements) renvoie une liste de messages (vide si tout va bien).
remplacements : {chemin: contenu} pour contrôler des pages avant de les écrire sur le disque.
"""
import glob
import json
import os
import re
import sys

sys.path.insert(0, os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "sources-exemples"))
import banque  # noqa: E402

MIN_MARQUEURS = 30  # garde-fou : en dessous, la lecture du registre a sûrement échoué


class Introuvable(Exception):
    """Donnée attendue absente ou illisible : le contrôle ne peut pas se faire."""


def _objet(src, declaration, ou, cles_nues=False):
    """Lit l'objet (ou le tableau) JSON qui suit la déclaration donnée en expression régulière."""
    m = re.search(declaration, src)
    if not m:
        raise Introuvable(f"{ou} : déclaration introuvable ({declaration})")
    texte = src[m.end():]
    if cles_nues:  # clés JS sans guillemets en début de ligne (s1: [ …) → "s1": [
        texte = re.sub(r'^(\s*)([A-Za-z_]\w*)\s*:', r'\1"\2":', texte, flags=re.M)
    try:
        return json.JSONDecoder().raw_decode(texte)[0]
    except json.JSONDecodeError as e:
        raise Introuvable(f"{ou} : données illisibles ({e.msg}, ligne {e.lineno} après la déclaration)") from e


def _registre(src):
    """Le registre est du JS (clés sans guillemets) : on lit chaque objet {…} du tableau lecons."""
    m = re.search(r"\blecons\s*:\s*\[(.*?)\]", src, re.S)
    if not m:
        raise Introuvable("shared/registre.js : tableau lecons introuvable")
    reg = []
    for obj in re.findall(r"\{[^{}]*\}", m.group(1)):
        code = re.search(r'\bcode\s*:\s*"([^"]+)"', obj)
        href = re.search(r'\bhref\s*:\s*"([^"]+)"', obj)
        if not (code and href):
            raise Introuvable(f"shared/registre.js : leçon sans code ou sans href : {obj.strip()[:80]}")
        reg.append((code.group(1), href.group(1)))
    if len(reg) < MIN_MARQUEURS:
        raise Introuvable(f"shared/registre.js : seulement {len(reg)} leçons lues (au moins {MIN_MARQUEURS} attendues)")
    return reg


def _quiz(liste, ou):
    """Format commun : [question, [options], bonne réponse, explication]."""
    if not isinstance(liste, list) or not liste:
        return [f"{ou} : liste de questions vide ou invalide"]
    err = []
    for i, x in enumerate(liste):
        ici = f"{ou}, question {i + 1}"
        if not (isinstance(x, list) and len(x) == 4 and isinstance(x[1], list)):
            err.append(f"{ici} : format attendu [question, [options], réponse, explication]")
            continue
        q, opts, rep, _ = x
        if not str(q).strip():
            err.append(f"{ici} : question vide")
        if len(opts) < 2 or len(set(opts)) != len(opts):
            err.append(f"{ici} : options manquantes ou en double")
        if rep not in opts:
            err.append(f"{ici} : la bonne réponse « {rep} » n'est pas parmi les options")
    return err


def controler(racine, remplacements=None):
    racine = os.path.abspath(racine)
    remplacements = {os.path.abspath(k): v for k, v in (remplacements or {}).items()}

    def lire(rel):
        chemin = os.path.join(racine, rel)
        if chemin in remplacements:
            return remplacements[chemin]
        with open(chemin, encoding="utf-8") as f:
            return f.read()

    def existe(chemin):
        return chemin in remplacements or os.path.isfile(chemin)

    # Chaque bloc est indépendant : une donnée illisible n'empêche pas les autres contrôles.
    err = []
    try:
        reg = _registre(lire("shared/registre.js"))
    except Introuvable as e:
        return [str(e)]
    codes = [c for c, _ in reg]
    for bloc in (_lecons, _marqueurs, _questions, _diagnostic, _ponderation, _liens, _exemples):
        try:
            err += bloc(racine, lire, existe, reg, codes)
        except Introuvable as e:
            err.append(str(e))
    return err


def _lecons(racine, lire, existe, reg, codes):
    err = []
    if len(set(codes)) != len(codes):
        err.append("shared/registre.js : un code de marqueur apparaît deux fois")
    fichiers = {os.path.basename(p) for p in glob.glob(os.path.join(racine, "lecon-*.html"))}
    for code, href in reg:
        attendu = "lecon-" + code.lower() + ".html"
        if href != attendu:
            err.append(f"shared/registre.js : {code} pointe vers {href} (attendu {attendu})")
        if not existe(os.path.join(racine, href)):
            err.append(f"shared/registre.js : {href} n'existe pas")
    for f in sorted(fichiers - {h for _, h in reg}):
        err.append(f"{f} n'est pas dans shared/registre.js")
    return err


def _marqueurs(racine, lire, existe, reg, codes):
    """Chaque marqueur a sa règle, sa fiche, son entrée de menu, ses exercices et son niveau."""
    err = []
    regles = lire("regles.html")
    marq = lire("marqueurs.html")
    regles_atelier = _objet(lire("shared/atelier-regles.js"), r"\bconst\s+R\s*=\s*(?=\{)", "shared/atelier-regles.js (R)")
    niveaux = _objet(lire("shared/progression.js"), r"\bvar\s+NIV\s*=\s*(?=\{)", "shared/progression.js (NIV)")
    for c in codes:
        if not re.search(rf'\bid="{c}"', regles):
            err.append(f"regles.html : pas de règle {c}")
        art = re.search(rf'<article\b[^>]*\bid="mk-{c}"[^>]*>', marq)
        src = art and re.search(r'\bdata-src="([^"]+)"', art.group(0))
        if not src:
            err.append(f"marqueurs.html : pas de fiche {c} (article mk-{c} avec data-src)")
        elif not existe(os.path.join(racine, src.group(1))):
            err.append(f"marqueurs.html : {src.group(1)} n'existe pas")
        if not re.search(rf'<option\b[^>]*\bvalue="{c}"', marq):
            err.append(f"marqueurs.html : {c} absent du menu de choix")
        if c not in regles_atelier:
            err.append(f"shared/atelier-regles.js : pas de règle R[{c}]")
        if c not in niveaux:
            err.append(f"shared/progression.js : {c} absent de la table NIV")
    return err


def _questions(racine, lire, existe, reg, codes):
    """Questions des leçons, des fiches et de « Vérifier mes acquis » (format commun)."""
    err = []
    for p in sorted(glob.glob(os.path.join(racine, "sources-lecons", "contenus", "lecon-*.html"))):
        rel = os.path.relpath(p, racine)
        try:
            quiz = _objet(lire(rel), r"\bwindow\.QUIZ\s*=\s*(?=\{)", rel)
        except Introuvable as e:
            err.append(str(e))
            continue
        for k, liste in quiz.items():
            err += _quiz(liste, f"{rel} [{k}]")
    for p in sorted(glob.glob(os.path.join(racine, "marqueurs", "*.html"))):
        rel = os.path.relpath(p, racine)
        blocs = re.findall(r'<script\b[^>]*\bdata-quiz="([^"]+)"[^>]*>(.*?)</script>', lire(rel), re.S)
        if not blocs:
            err.append(f"{rel} : pas de questions de vérification (script data-quiz)")
        for k, js in blocs:
            try:
                err += _quiz(json.loads(js), f"{rel} [{k}]")
            except json.JSONDecodeError as e:
                err.append(f"{rel} [{k}] : questions illisibles ({e.msg}, ligne {e.lineno})")
    qa = _objet(lire("shared/questions.js"), r"\bwindow\.QA\s*=\s*(?=\{)", "shared/questions.js", cles_nues=True)
    if not qa:
        err.append("shared/questions.js : aucune partie lue")
    for partie, liste in qa.items():
        err += _quiz(liste, f"shared/questions.js [{partie}]")
    return err


def _diagnostic(racine, lire, existe, reg, codes):
    err = []
    d = _objet(lire("shared/diagnostic-donnees.js"), r"\bwindow\.DIAG\s*=\s*(?=\{)", "shared/diagnostic-donnees.js")
    vus = set()
    for lv in d.get("paliers", []):
        cases = d.get("P", {}).get(lv)
        if not cases:
            err.append(f"diagnostic : aucune question pour le palier {lv}")
            continue
        for i, variantes in enumerate(cases):
            if len({q.get("m") for q in variantes}) != 1:
                err.append(f"diagnostic {lv}, case {i} : les variantes ne testent pas le même marqueur")
            for q in variantes:
                ici = f"diagnostic {q.get('id')}"
                if q.get("id") in vus:
                    err.append(f"{ici} : identifiant en double")
                vus.add(q.get("id"))
                if q.get("m") not in codes:
                    err.append(f"{ici} : marqueur inconnu {q.get('m')}")
                o = q.get("o") or []
                if len(o) != 4 or len(set(o)) != 4:
                    err.append(f"{ici} : il faut 4 options différentes")
                t = q.get("t", "")
                if t and "___" not in t and not t.startswith("Dans"):
                    err.append(f"{ici} : la phrase n'a pas de trou ___")
                if "d" in q and not (isinstance(q["d"], (int, float)) and -3 <= q["d"] <= 3):
                    err.append(f"{ici} : ajustement de difficulté d hors de [-3, 3]")
    return err


def lire_ponderation(lire):
    return _objet(lire("shared/ponderation.js"), r"\bwindow\.PONDERATION\s*=\s*(?=\{)", "shared/ponderation.js")


def _ponderation(racine, lire, existe, reg, codes):
    """Poids des marqueurs, graphe de prérequis, doubles codes, correspondance ERRANT, réglages du test."""
    p = lire_ponderation(lire)
    ou = "shared/ponderation.js"
    err = []
    m = p.get("marqueurs") or {}
    for c in codes:
        if c not in m:
            err.append(f"{ou} : pas de poids pour {c}")
    for c, w in m.items():
        if c not in codes:
            err.append(f"{ou} : marqueur inconnu {c}")
        for k in ("frequence", "gravite"):
            v = w.get(k)
            if not (isinstance(v, (int, float)) and 0 <= v <= 1):
                err.append(f"{ou} : {c}.{k} doit être un nombre entre 0 et 1")
        if not str(w.get("appui", "")).strip():
            err.append(f"{ou} : {c} : « appui » (source ou raison de la fréquence) manquant")
    niv = {}
    m_reg = re.search(r"\blecons\s*:\s*\[(.*?)\]", lire("shared/registre.js"), re.S)
    for obj in re.findall(r"\{[^{}]*\}", m_reg.group(1) if m_reg else ""):
        c, n = re.search(r'\bcode\s*:\s*"([^"]+)"', obj), re.search(r'\bniveau\s*:\s*"([A-C][12])', obj)
        if c and n:
            niv[c.group(1)] = n.group(1)
    suivants, vus = {}, set()
    for a in p.get("prerequis") or []:
        de, vers = a.get("de"), a.get("vers")
        if de not in codes or vers not in codes or de == vers:
            err.append(f"{ou} : prérequis {de} → {vers} invalide")
            continue
        if a.get("type") not in ("fort", "utile"):
            err.append(f"{ou} : prérequis {de} → {vers} : type « fort » ou « utile » attendu")
        if (de, vers) in vus:
            err.append(f"{ou} : prérequis {de} → {vers} en double")
        if de in niv and vers in niv and niv[de] > niv[vers]:
            err.append(f"{ou} : prérequis {de} → {vers} : {de} commence en {niv[de]}, après {vers} ({niv[vers]})")
        vus.add((de, vers))
        suivants.setdefault(de, []).append(vers)
    etat = {}

    def cycle(c):
        if etat.get(c) == 1:
            return True
        if etat.get(c) == 2:
            return False
        etat[c] = 1
        r = any(cycle(s) for s in suivants.get(c, []))
        etat[c] = 2
        return r
    if any(cycle(c) for c in list(suivants)):
        err.append(f"{ou} : le graphe de prérequis contient un cycle")
    for d in p.get("doubles_codes") or []:
        if len(d.get("paire", [])) != 2 or any(c not in codes for c in d["paire"]):
            err.append(f"{ou} : double code invalide {d.get('paire')}")
    for e in p.get("errant") or []:
        if not e.get("etiquette") or not e.get("codes") or any(c not in codes for c in e["codes"]):
            err.append(f"{ou} : correspondance ERRANT invalide {e.get('etiquette')}")
    for c in p.get("errant_sans_equivalent") or []:
        if c not in codes:
            err.append(f"{ou} : code inconnu dans errant_sans_equivalent : {c}")
    t = p.get("test") or {}
    if list((t.get("echelle") or {}).keys()) != ["A1", "A2", "B1", "B2", "C1"]:
        err.append(f"{ou} : test.echelle doit donner A1, A2, B1, B2, C1 dans l'ordre")
    coef = (p.get("formule") or {}).get("coefficients") or {}
    if abs(sum(coef.values()) - 1) > 1e-9:
        err.append(f"{ou} : les coefficients de la formule doivent faire 1")
    return err


def _liens(racine, lire, existe, reg, codes):
    """Liens internes vers des pages .html.

    Une page de la racine se lit depuis son propre dossier. Une fiche marqueurs/*.html, elle, n'est
    jamais ouverte seule : fiches.js l'insère dans marqueurs.html, à la racine. Ses liens se lisent
    donc depuis la racine (href="lecon-v-t.html" est juste ; "../lecon-v-t.html" serait cassé).
    """
    err = []
    pages = sorted(glob.glob(os.path.join(racine, "*.html")))
    fiches = sorted(glob.glob(os.path.join(racine, "marqueurs", "*.html")))
    for p in pages + fiches:
        rel = os.path.relpath(p, racine)
        base = racine if p in fiches else os.path.dirname(p)
        for cible in re.findall(r'href="([^"#:?]+\.html)', lire(rel)):
            if p in fiches and cible.startswith("../"):
                err.append(f"{rel} : lien {cible} ; une fiche s'affiche dans marqueurs.html, écrire le chemin depuis la racine")
                continue
            chemin = os.path.normpath(os.path.join(base, cible))
            if os.path.commonpath([chemin, racine]) != racine or not existe(chemin):
                err.append(f"{rel} : lien vers {cible}, qui n'existe pas")
    return err


def _exemples(racine, lire, existe, reg, codes):
    """La banque d'exemples : le fichier peut manquer (aucun exemple), mais s'il existe il doit être correct."""
    chemin = os.path.join(racine, "sources-exemples", "exemples.csv")
    if not os.path.exists(chemin):
        return []
    lignes = banque.lire(chemin)
    with open(chemin, "rb") as f:
        entete = banque.decoder(f.read()).split("\n", 1)[0].strip()
    manquantes = [c for c in banque.COLONNES if c not in re.split(r"[;,]", entete)]
    if manquantes:
        return [f"sources-exemples/exemples.csv : colonne(s) manquante(s) : {', '.join(manquantes)}"]
    return banque.controler(lignes, codes)
