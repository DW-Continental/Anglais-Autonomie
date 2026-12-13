TITRE = "1. Mode d'emploi pour un agent ou une application"


def markdown(R):
    L = [f"## {TITRE}\n", "Consignes impératives pour tout contenu produit à partir de ce référentiel :\n"]
    L += [f"{i}. {c}" for i, c in enumerate(R.C["CONSIGNES"], 1)]
    L.append("\nOrdre de priorité en cas de doute : (1) les positions de la section 2, (2) les règles de la section 8, "
             "(3) les Bases de la section 7, (4) les ouvrages de la bibliographie.\n")
    return L


def donnees(R):
    return dict(consignes_agent=R.C["CONSIGNES"])
