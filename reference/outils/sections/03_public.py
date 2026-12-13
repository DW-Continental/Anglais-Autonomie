TITRE = "3. Public, ton et conventions de rédaction"


def markdown(R):
    return [f"## {TITRE}\n"] + [f"- {p}" for p in R.C["PUBLIC"]] + [""]


def donnees(R):
    return dict(public_et_ton=R.C["PUBLIC"])
