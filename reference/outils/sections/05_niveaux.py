TITRE = "5. Niveaux du CECRL"


def cellule(v):
    return "" if v is None else v


def markdown(R):
    C = R.C
    L = [f"## {TITRE}\n"] + [f"- {r}" for r in C["NIVEAUX_REGLES"]]
    L.append("\n| Niveau | Nom | Descripteur « Écrire » (auto-évaluation) |\n|---|---|---|")
    L += [f"| {n} | {nom} | {d} |" for n, nom, d in C["NIVEAUX"]]
    L.append("\nRépartition des parties de leçon par niveau : voir le « Repère CECRL » de chaque partie en section 8.\n")
    if C.get("REGLES_ANALYSE"):
        L.append("### Niveaux des règles d'analyse\n")
        L.append("| Point | Où dans le référentiel | Niveau (production) | Reconnaissance, si distincte | Appui |\n"
                 "|---|---|---|---|---|")
        L += [f"| {p} | {r} | {n} | {cellule(rc)} | {a} |" for p, r, n, rc, a in C["REGLES_ANALYSE"]]
        L.append("")
        if C.get("REGLES_ANALYSE_NOTE"):
            L.append(C["REGLES_ANALYSE_NOTE"] + "\n")
    return L


def donnees(R):
    C = R.C
    N = dict(regles=C["NIVEAUX_REGLES"],
             niveaux=[dict(niveau=n, nom=nom, descripteur_ecrire=d) for n, nom, d in C["NIVEAUX"]])
    if C.get("REGLES_ANALYSE"):
        N["regles_analyse"] = [dict(point=p, renvoi=r, niveau=n, reconnaissance=rc, appui=a)
                               for p, r, n, rc, a in C["REGLES_ANALYSE"]]
        if C.get("REGLES_ANALYSE_NOTE"):
            N["regles_analyse_note"] = C["REGLES_ANALYSE_NOTE"]
    return dict(niveaux_cecrl=N)
