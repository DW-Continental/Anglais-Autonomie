TITRE = "7. Bases de la grammaire (terminologie)"


def markdown(R):
    L = [f"## {TITRE}\n",
         "Texte de la rubrique « Bases de la grammaire » de l'application : les notions et le vocabulaire "
         "qu'un élève doit maîtriser pour comprendre les règles.\n"]
    for b in R.X["parties_bases"]:
        L.append(f"### {b['titre']}\n")
        L.append(f"*Repère CECRL : {b['cecrl']}*\n" if b["cecrl"] else "")
        L.append(b["contenu"] + "\n")
    return L


def donnees(R):
    return dict(bases_grammaire=[dict(titre=b["titre"], cecrl=b["cecrl"], contenu_markdown=b["contenu"])
                                 for b in R.X["parties_bases"]])
