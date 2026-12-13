TITRE = "2. Cadre théorique et positions retenues"


def markdown(R):
    C, X = R.C, R.X
    L = [f"## {TITRE}\n", "### 2.1 Sources du cadre\n",
         "L'application croise une grammaire énonciative (Adamczewski et Delmas), une grammaire linguistique "
         "universitaire française (Gardelle), des grammaires descriptives anglophones (Munro, Meyer) et des "
         "ouvrages scolaires (Sitayeb, Grellet). Les termes sont ceux de la grammaire française ; les notations "
         "du groupe verbal sont celles d'Adamczewski ; les termes anglais sont ceux de Munro.\n",
         "| Ouvrage | Rôle dans l'application |\n|---|---|"]
    L += [f"| {a} | {b} |" for a, b in C["SOURCES_CADRE"]]
    L += ["\n### 2.2 À dire / à ne pas dire\n", "| À dire | À ne pas dire | Pourquoi |\n|---|---|---|"]
    L += [f"| {a} | {b} | {c} |" for a, b, c in C["A_DIRE"]]
    L.append("\n### 2.3 Autres positions à respecter\n")
    L += [f"- {p}" for p in C["POSITIONS_SUPPL"]]
    L.append("\n### 2.4 Divergences entre les ouvrages et choix de l'outil (texte de l'application)\n")
    L.append(X["divergences"] + "\n")
    return L


def donnees(R):
    C = R.C
    return dict(cadre_theorique=dict(
        sources=[dict(ouvrage=a, role=b) for a, b in C["SOURCES_CADRE"]],
        a_dire_a_ne_pas_dire=[dict(a_dire=a, a_ne_pas_dire=b, pourquoi=c) for a, b, c in C["A_DIRE"]],
        positions=C["POSITIONS_SUPPL"], divergences_markdown=R.X["divergences"]))
