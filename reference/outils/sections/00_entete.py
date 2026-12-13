"""En-tête : titre, version, adresses, objet et sommaire."""
TITRE = None


def markdown(R):
    C = R.C
    note = f" {R.version_note}" if R.version_note else ""
    L = [f"# {C['TITRE']}\n",
         f"Version {R.version}, construite à partir de l'application (dernière modification des pages : {R.commit}).{note}  ",
         f"Application : {C['SITE']}  ",
         f"Ce fichier : {R.url_md}  ",
         f"Version JSON : {R.url_json}\n",
         C["OBJET"] + "\n",
         "## Sommaire\n"]
    L += [f"- {t}" for t in R.sommaire]
    L.append("")
    return L


def donnees(R):
    C = R.C
    J = dict(titre=C["TITRE"], version=R.version)
    if C.get("DATE_VERSION"):
        J["date_version"] = C["DATE_VERSION"]
    if R.version_note:
        J["version_note"] = R.version_note
    J.update(source_application=C["SITE"], depot=C["DEPOT"], pages_au_commit=R.commit,
             url_markdown=R.url_md, url_json=R.url_json, objet=C["OBJET"])
    return J
