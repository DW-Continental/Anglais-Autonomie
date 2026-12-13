"""Assemble le référentiel (Markdown + JSON) à partir de l'application et de cadre.py.
Usage, depuis la racine du dépôt : python3 reference/outils/construire.py"""
import json, subprocess, datetime, runpy, sys
from pathlib import Path
ICI = Path(__file__).resolve().parent
RACINE = ICI.parents[1]
subprocess.run([sys.executable, str(ICI / "extraire.py")], check=True)
X = json.load(open(ICI / "extrait.json", encoding="utf-8"))
C = runpy.run_path(str(ICI / "cadre.py"))
commit = subprocess.run(["git", "-C", str(RACINE), "log", "-1", "--format=%h %cs", "--", "*.html", "shared"],
                        capture_output=True, text=True).stdout.strip()
VERSION = datetime.date.today().isoformat()
URL_MD = "https://raw.githubusercontent.com/DW-Continental/Anglais-Autonomie/main/reference/referentiel-grammaire-anglaise.md"
URL_JSON = URL_MD.replace(".md", ".json")
lecons = X["lecons"]; par_code = {l["code"]: l for l in lecons}
NOM_DOM = {"V": "Domaine verbal", "N": "Domaine nominal", "S": "Syntaxe", "C": "Phrase complexe",
           "L": "Lexique", "O": "Orthographe", "T": "Texte"}

L = []; w = L.append
w(f"# {C['TITRE']}\n")
w(f"Version du {VERSION}, construite à partir de l'application (dernière modification des pages : {commit}).  ")
w(f"Application : {C['SITE']}  ")
w(f"Ce fichier : {URL_MD}  ")
w(f"Version JSON : {URL_JSON}\n")
w(C["OBJET"] + "\n")
w("## Sommaire\n")
for t in ["1. Mode d'emploi pour un agent ou une application", "2. Cadre théorique et positions retenues",
          "3. Public, ton et conventions de rédaction", "4. Les 34 marqueurs d'erreur et l'annotation des copies",
          "5. Niveaux du CECRL", "6. Formats des contenus", "7. Bases de la grammaire (terminologie)",
          "8. Règles complètes par marqueur", "9. Termes français, anglais et notation énonciative",
          "10. Bibliographie"]:
    w(f"- {t}")
w("")

w("## 1. Mode d'emploi pour un agent ou une application\n")
w("Consignes impératives pour tout contenu produit à partir de ce référentiel :\n")
for i, c in enumerate(C["CONSIGNES"], 1): w(f"{i}. {c}")
w("\nOrdre de priorité en cas de doute : (1) les positions de la section 2, (2) les règles de la section 8, "
  "(3) les Bases de la section 7, (4) les ouvrages de la bibliographie.\n")

w("## 2. Cadre théorique et positions retenues\n")
w("### 2.1 Sources du cadre\n")
w("L'application croise une grammaire énonciative (Adamczewski et Delmas), une grammaire linguistique "
  "universitaire française (Gardelle), des grammaires descriptives anglophones (Munro, Meyer) et des "
  "ouvrages scolaires (Sitayeb, Grellet). Les termes sont ceux de la grammaire française ; les notations "
  "du groupe verbal sont celles d'Adamczewski ; les termes anglais sont ceux de Munro.\n")
w("| Ouvrage | Rôle dans l'application |\n|---|---|")
for a, b in C["SOURCES_CADRE"]: w(f"| {a} | {b} |")
w("\n### 2.2 À dire / à ne pas dire\n")
w("| À dire | À ne pas dire | Pourquoi |\n|---|---|---|")
for a, b, c in C["A_DIRE"]: w(f"| {a} | {b} | {c} |")
w("\n### 2.3 Autres positions à respecter\n")
for p in C["POSITIONS_SUPPL"]: w(f"- {p}")
w("\n### 2.4 Divergences entre les ouvrages et choix de l'outil (texte de l'application)\n")
w(X["divergences"].replace("\n#### ", "\n#### ") + "\n")

w("## 3. Public, ton et conventions de rédaction\n")
for p in C["PUBLIC"]: w(f"- {p}")
w("")

w("## 4. Les 34 marqueurs d'erreur et l'annotation des copies\n")
w("### 4.1 Les sept domaines\n")
w("| Lettre | Domaine | Objet | Marqueurs |\n|---|---|---|---|")
for d in X["domaines"]: w(f"| {d['lettre']} | {d['nom']} | {d['objet']} | {', '.join(d['codes'])} |")
w("\n### 4.2 Liste des marqueurs\n")
w("« Intitulé de la grille » est le nom court de l'erreur dans la grille de correction ; « Titre de la leçon » "
  "est le nom de la notion enseignée.\n")
w("| Code | Intitulé de la grille | Titre de la leçon | Niveaux CECRL |\n|---|---|---|---|")
for l in lecons: w(f"| {l['code']} | {l['intitule_grille']} | {l['titre']} | {l['niveaux']} |")
w("\n### 4.3 Convention d'annotation des copies\n")
w(C["ANNOTATION"]["principe"] + "\n")
for r in C["ANNOTATION"]["regles"]: w(f"- {r}")
w("")

w("## 5. Niveaux du CECRL\n")
for r in C["NIVEAUX_REGLES"]: w(f"- {r}")
w("\n| Niveau | Nom | Descripteur « Écrire » (auto-évaluation) |\n|---|---|---|")
for n, nom, d in C["NIVEAUX"]: w(f"| {n} | {nom} | {d} |")
w("\nRépartition des parties de leçon par niveau : voir le « Repère CECRL » de chaque partie en section 8.\n")

w("## 6. Formats des contenus\n")
F = C["FORMATS"]
for titre, cle in [("6.1 Fiche de règle", "fiche"), ("6.2 Leçon", "lecon"), ("6.3 Page « Travailler un marqueur »", "marqueur"),
                   ("6.4 Atelier d'exercices", "atelier")]:
    w(f"### {titre}\n"); [w(f"- {x}") for x in F[cle]]; w("")
w("### 6.5 Provenance des énoncés\n")
w("| Étiquette | Sens | Réutilisation |\n|---|---|---|")
for a, b, c in F["provenance"]: w(f"| {a} | {b} | {c} |")
w("\n" + F["provenance_note"] + "\n")
w("### 6.6 Formats de données de l'application\n"); [w(f"- {x}") for x in F["donnees"]]; w("")

w("## 7. Bases de la grammaire (terminologie)\n")
w("Texte de la rubrique « Bases de la grammaire » de l'application : les notions et le vocabulaire "
  "qu'un élève doit maîtriser pour comprendre les règles.\n")
for b in X["parties_bases"]:
    w(f"### {b['titre']}\n"); w(f"*Repère CECRL : {b['cecrl']}*\n" if b["cecrl"] else ""); w(b["contenu"] + "\n")

w("## 8. Règles complètes par marqueur\n")
w("Pour chaque marqueur : la fiche de règle (synthèse, erreurs typiques, autres appellations, sources), "
  "puis la règle détaillée de la leçon, partie par partie, avec son niveau CECRL. Les énoncés anglais "
  "y servent d'illustration de la règle, pas de modèles d'exercices.\n")
for d in X["domaines"]:
    lt = d["lettre"]
    w(f"### {lt} · {NOM_DOM.get(lt, d['nom'])}\n")
    if X["intros"].get(lt): w(X["intros"][lt] + "\n")
    for code in d["codes"]:
        l = par_code[code]
        w(f"#### {code} : {l['titre']}\n")
        w(f"- Intitulé de la grille : {l['intitule_grille']}\n- Niveaux CECRL : {l['niveaux']}\n- En bref : {l['accroche']}\n")
        w("**Fiche de règle**\n"); w(l["fiche_regle"] + "\n")
        w("**Règle détaillée par niveau**\n")
        for p in l["lecon"]:
            w(f"##### {p['titre']}" + (f" (Repère CECRL : {p['cecrl']})" if p["cecrl"] else "") + "\n")
            w(p["contenu"] + "\n")
        if l["sources_lecon"]: w(f"*Sources de la leçon : {l['sources_lecon']}*\n")

w("## 9. Termes français, anglais et notation énonciative\n")
w(X["intro_glossaire"] + "\n")
w("| Terme français (employé ici) | Terme anglais (Munro) | Notation énonciative (Adamczewski) |\n|---|---|---|")
for g in X["glossaire"]: w(f"| {g['francais']} | {g['anglais']} | {g['notation']} |")
w("\n### Notations employées\n")
w("| Notation | Sens | Équivalent anglais |\n|---|---|---|")
for a, b, c in C["NOTATIONS"]: w(f"| `{a}` | {b} | {c} |")
w("\nLes autres équivalences sont données dans les encadrés « Termes anglais » des sections 7 et 8.\n")

w("## 10. Bibliographie\n")
w(X["bibliographie"] + "\n")
md = "\n".join(L).replace("\n\n\n", "\n\n").replace(" Cliquez sur un marqueur pour ouvrir sa règle.", "")
(RACINE / "reference/referentiel-grammaire-anglaise.md").write_text(md, encoding="utf-8")

J = dict(
    titre=C["TITRE"], version=VERSION, source_application=C["SITE"], depot=C["DEPOT"], pages_au_commit=commit,
    url_markdown=URL_MD, url_json=URL_JSON, objet=C["OBJET"],
    consignes_agent=C["CONSIGNES"],
    cadre_theorique=dict(sources=[dict(ouvrage=a, role=b) for a, b in C["SOURCES_CADRE"]],
                         a_dire_a_ne_pas_dire=[dict(a_dire=a, a_ne_pas_dire=b, pourquoi=c) for a, b, c in C["A_DIRE"]],
                         positions=C["POSITIONS_SUPPL"], divergences_markdown=X["divergences"]),
    public_et_ton=C["PUBLIC"],
    domaines=[dict(lettre=d["lettre"], nom=d["nom"], objet=d["objet"], codes=d["codes"],
                   introduction_markdown=X["intros"].get(d["lettre"], "")) for d in X["domaines"]],
    marqueurs=[dict(code=l["code"], domaine=l["code"].split("-")[0], intitule_grille=l["intitule_grille"],
                    titre_lecon=l["titre"], niveaux_cecrl=l["niveaux"], en_bref=l["accroche"],
                    fiche_regle_markdown=l["fiche_regle"],
                    regle_par_niveau=[dict(titre=p["titre"], cecrl=p["cecrl"], contenu_markdown=p["contenu"]) for p in l["lecon"]],
                    sources_lecon=l["sources_lecon"], page_lecon=C["SITE"] + l["fichier"]) for l in lecons],
    annotation_copies=C["ANNOTATION"],
    niveaux_cecrl=dict(regles=C["NIVEAUX_REGLES"],
                       niveaux=[dict(niveau=n, nom=nom, descripteur_ecrire=d) for n, nom, d in C["NIVEAUX"]]),
    formats_contenus={k: v for k, v in F.items() if k not in ("provenance",)} | {
        "provenance": [dict(etiquette=a, sens=b, reutilisation=c) for a, b, c in F["provenance"]]},
    bases_grammaire=[dict(titre=b["titre"], cecrl=b["cecrl"], contenu_markdown=b["contenu"]) for b in X["parties_bases"]],
    glossaire=dict(introduction=X["intro_glossaire"], termes=X["glossaire"]),
    notations=[dict(notation=a, sens=b, anglais=c) for a, b, c in C["NOTATIONS"]],
    bibliographie_markdown=X["bibliographie"],
)
(RACINE / "reference/referentiel-grammaire-anglaise.json").write_text(json.dumps(J, ensure_ascii=False, indent=2), encoding="utf-8")
(ICI / "extrait.json").unlink()
print("Référentiel écrit :", len(md), "caractères (Markdown)")
