TITRE = "6. Formats des contenus"


def markdown(R):
    F = R.C["FORMATS"]
    L = [f"## {TITRE}\n"]
    for titre, cle in [("6.1 Fiche de règle", "fiche"), ("6.2 Leçon", "lecon"),
                       ("6.3 Page « Travailler un marqueur »", "marqueur"), ("6.4 Atelier d'exercices", "atelier")]:
        L.append(f"### {titre}\n"); L += [f"- {x}" for x in F[cle]]; L.append("")
    L += ["### 6.5 Provenance des énoncés\n", "| Étiquette | Sens | Réutilisation |\n|---|---|---|"]
    L += [f"| {a} | {b} | {c} |" for a, b, c in F["provenance"]]
    L.append("\n" + F["provenance_note"] + "\n")
    L.append("### 6.6 Formats de données de l'application\n"); L += [f"- {x}" for x in F["donnees"]]; L.append("")
    return L


def donnees(R):
    F = R.C["FORMATS"]
    return dict(formats_contenus={k: v for k, v in F.items() if k not in ("provenance",)} | {
        "provenance": [dict(etiquette=a, sens=b, reutilisation=c) for a, b, c in F["provenance"]]})
