"""Section 8 : règles complètes par marqueur (fiche de règle, parties de leçon, compléments).
Les compléments viennent de reference/sources/marqueurs/<CODE>/<cle>.md et suivent les parties de leçon."""
TITRE = "8. Règles complètes par marqueur"
NOM_DOM = {"V": "Domaine verbal", "N": "Domaine nominal", "S": "Syntaxe", "C": "Phrase complexe",
           "L": "Lexique", "O": "Orthographe", "T": "Texte"}


def markdown(R):
    X = R.X
    L = [f"## {TITRE}\n",
         "Pour chaque marqueur : la fiche de règle (synthèse, erreurs typiques, autres appellations, sources), "
         "puis la règle détaillée de la leçon, partie par partie, avec son niveau CECRL. Les énoncés anglais "
         "y servent d'illustration de la règle, pas de modèles d'exercices.\n"]
    for d in X["domaines"]:
        lt = d["lettre"]
        L.append(f"### {lt} · {NOM_DOM.get(lt, d['nom'])}\n")
        if X["intros"].get(lt):
            L.append(X["intros"][lt] + "\n")
        for code in d["codes"]:
            l = R.par_code[code]
            L.append(f"#### {code} : {l['titre']}\n")
            L.append(f"- Intitulé de la grille : {l['intitule_grille']}\n- Niveaux CECRL : {l['niveaux']}\n"
                     f"- En bref : {l['accroche']}\n")
            L += ["**Fiche de règle**\n", l["fiche_regle"] + "\n", "**Règle détaillée par niveau**\n"]
            for p in l["lecon"]:
                L.append(f"##### {p['titre']}" + (f" (Repère CECRL : {p['cecrl']})" if p["cecrl"] else "") + "\n")
                L.append(p["contenu"] + "\n")
            for comp in R.complements.get(code, {}).values():
                L += [f"##### {comp['titre']}\n", comp["contenu_markdown"] + "\n"]
            if l["sources_lecon"]:
                L.append(f"*Sources de la leçon : {l['sources_lecon']}*\n")
    return L
