"""Section 11 : organisation pondérée (poids, prérequis, Q-matrix du test, doubles codes, ERRANT).
Source : shared/ponderation.js (poids, graphe, réglages) et shared/diagnostic-donnees.js (questions du test)."""
import json
import re
from pathlib import Path

TITRE = "11. Organisation pondérée : poids, prérequis, test diagnostic"
RACINE = Path(__file__).resolve().parents[3]


def _js(fichier, nom):
    src = (RACINE / fichier).read_text(encoding="utf-8")
    m = re.search(rf"\bwindow\.{nom}\s*=\s*(?=\{{)", src)
    if not m:
        raise SystemExit(f"{fichier} : window.{nom} introuvable")
    return json.JSONDecoder().raw_decode(src[m.end():])[0]


def _p():
    return _js("shared/ponderation.js", "PONDERATION")


def _items(P):
    D = _js("shared/diagnostic-donnees.js", "DIAG")
    ech = P["test"]["echelle"]
    res = []
    for pal in D["paliers"]:
        for i, cases in enumerate(D["P"][pal]):
            for q in cases:
                res.append(dict(id=q["id"], palier=pal, case=i, marqueur=q["m"], q={q["m"]: 1},
                                difficulte_a_priori=round(ech[pal] + q.get("d", 0), 3),
                                difficulte_rasch=None, n_reponses=0))
    return res


def _nombre(x):
    return str(x).replace(".", ",")


def markdown(R):
    P = _p()
    F = P["formule"]
    L = [f"## {TITRE}\n",
         f"Statut : {P['statut']} (version {P['version']}). Source : `shared/ponderation.js`. Ces données rendent "
         "explicites des décisions didactiques ; l'application s'en sert pour classer les leçons conseillées, "
         "signaler les prérequis et mesurer le test diagnostic. Aucune ne verrouille un contenu.\n",
         "### 11.1 Poids des marqueurs et priorité\n", f"**{F['texte']}**\n"]
    L += [f"- {e}" for e in F["explication"]]
    L += ["", f"Fréquence : {P['source_frequence']} Gravité : {P['source_gravite']}\n",
          "| Code | Fréquence | Gravité | Appui de la fréquence |\n|---|---|---|---|"]
    L += [f"| {c} | {_nombre(w['frequence'])} | {_nombre(w['gravite'])} | {w['appui']} |" for c, w in P["marqueurs"].items()]
    L += ["\n### 11.2 Prérequis entre marqueurs\n",
          "« Fort » : à maîtriser avant ; « utile » : aide sans bloquer. Les parties d'une même leçon se suivent "
          "dans l'ordre (clé JSON `parties_lecon`). " + P["source_prerequis"] + "\n",
          "| Avant | Après | Type | Raison |\n|---|---|---|---|"]
    L += [f"| {a['de']} | {a['vers']} | {a['type']} | {a['raison']} |" for a in P["prerequis"]]
    T = P["test"]
    items = _items(P)
    L += ["\n### 11.3 Test diagnostic : difficulté des questions et Q-matrix\n"]
    L += [f"- {e}" for e in T["explication"]]
    L += ["- Q-matrix : chaque question mobilise un seul marqueur (clé JSON `test_diagnostic.items`, champ `q`). "
          "Les champs `difficulte_rasch` et `n_reponses` attendent la calibration sur des réponses anonymes "
          "(30 à 50 réponses par question, Linacre 1994).", "",
          "| Palier | Difficulté | Questions | Marqueurs testés |\n|---|---|---|---|"]
    for pal, b in T["echelle"].items():
        qs = [q for q in items if q["palier"] == pal]
        L.append(f"| {pal} | {_nombre(b)} | {len(qs)} | {', '.join(sorted({q['marqueur'] for q in qs}))} |")
    L += ["\n### 11.4 Doubles codes à suivre\n",
          "Paires de codes qui se confondent souvent : à compter dans les copies pour vérifier la cohérence de "
          "l'annotation, sans créer de code nouveau.\n", "| Paire | Exemple | Source |\n|---|---|---|"]
    L += [f"| {'/'.join(d['paire'])} | {d['exemple']} | {d['source']} |" for d in P["doubles_codes"]]
    L += ["\n### 11.5 Correspondance avec les étiquettes ERRANT\n", P["errant_note"] + "\n",
          "| Étiquette ERRANT | Code(s) | Qualité |\n|---|---|---|"]
    L += [f"| {e['etiquette']} | {', '.join(e['codes'])} | {e['qualite']} |" for e in P["errant"]]
    L += ["", "Sans équivalent ERRANT : " + ", ".join(P["errant_sans_equivalent"]) + ".\n",
          "### 11.6 Journal d'annotation anonyme\n", P["journal_annotation_schema"]["note"] + "\n",
          "- Annotation d'une copie : " + ", ".join(P["journal_annotation_schema"]["champs"]) + " ; certitude : "
          + ", ".join(P["journal_annotation_schema"]["certitude"]) + ".",
          "- Réponses au test : " + ", ".join(P["journal_annotation_schema"]["reponses_test"]) + ".", ""]
    return L


def donnees(R):
    P = _p()
    marqueurs = {c: dict(w, niveaux_cecrl=R.par_code[c]["niveaux"]) for c, w in P["marqueurs"].items()}
    parties = []
    for l in R.lecons:
        av = [a["de"] for a in P["prerequis"] if a["vers"] == l["code"]]
        for i, p in enumerate(l["lecon"], 1):
            pid = f"{l['code']}.{i}"
            pre = [f"{l['code']}.{i - 1}"] if i > 1 else [f"{c}.1" for c in av]
            parties.append(dict(id=pid, marqueur=l["code"], titre=p["titre"], niveau=p["cecrl"], prerequis=pre))
    T = dict(P["test"])
    T["items"] = _items(P)
    return dict(
        ponderation=dict(statut=P["statut"], version=P["version"], formule=P["formule"], marqueurs=marqueurs,
                         source_frequence=P["source_frequence"], source_gravite=P["source_gravite"]),
        prerequis=dict(source=P["source_prerequis"], aretes=P["prerequis"]),
        parties_lecon=parties,
        test_diagnostic=T,
        doubles_codes=P["doubles_codes"],
        correspondance_errant=dict(note=P["errant_note"], table=P["errant"], sans_equivalent=P["errant_sans_equivalent"]),
        journal_annotation_schema=P["journal_annotation_schema"])
