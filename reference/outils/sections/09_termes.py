TITRE = "9. Termes français, anglais et notation énonciative"


def markdown(R):
    X, C = R.X, R.C
    L = [f"## {TITRE}\n", X["intro_glossaire"] + "\n",
         "| Terme français (employé ici) | Terme anglais (Munro) | Notation énonciative (Adamczewski) |\n|---|---|---|"]
    L += [f"| {g['francais']} | {g['anglais']} | {g['notation']} |" for g in X["glossaire"]]
    L += ["\n### Notations employées\n", "| Notation | Sens | Équivalent anglais |\n|---|---|---|"]
    # « NP: Voc, NP: App » : plusieurs notations dans une même ligne, chacune entre accents graves.
    L += [f"| {', '.join(f'`{x}`' for x in a.split(', '))} | {b} | {c} |" for a, b, c in C["NOTATIONS"]]
    L.append("\nLes autres équivalences sont données dans les encadrés « Termes anglais » des sections 7 et 8.\n")
    return L


def donnees(R):
    return dict(glossaire=dict(introduction=R.X["intro_glossaire"], termes=R.X["glossaire"]),
                notations=[dict(notation=a, sens=b, anglais=c) for a, b, c in R.C["NOTATIONS"]])
