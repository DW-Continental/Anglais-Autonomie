TITRE = "10. Bibliographie"


def markdown(R):
    return [f"## {TITRE}\n", R.X["bibliographie"] + "\n"]


def donnees(R):
    return dict(bibliographie_markdown=R.X["bibliographie"])
