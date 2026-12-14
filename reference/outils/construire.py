"""Assemble le référentiel (Markdown + JSON) à partir de l'application, de cadre.py et de reference/sources/.

Usage, depuis la racine du dépôt :
  python3 reference/outils/construire.py              # écrit le référentiel
  python3 reference/outils/construire.py --verifier   # échoue si le référentiel n'est pas à jour

Organisation (voir reference/README.md) :
  - extraire.py : lit les pages de l'application (Bases, règles, leçons, bibliographie) ;
  - cadre.py : la partie rédigée à la main (positions, notations, niveaux, version…) ;
  - sections/NN_nom.py : une section du référentiel par fichier, dans l'ordre des numéros ;
  - reference/sources/marqueurs/<CODE>/<cle>.md : un complément propre à un marqueur.
"""
import importlib.util
import json
import runpy
import subprocess
import sys
from pathlib import Path
from types import SimpleNamespace

ICI = Path(__file__).resolve().parent
RACINE = ICI.parents[1]
SOURCES = RACINE / "reference" / "sources"
SORTIE_MD = RACINE / "reference" / "referentiel-grammaire-anglaise.md"
SORTIE_JSON = RACINE / "reference" / "referentiel-grammaire-anglaise.json"
URL_MD = "https://raw.githubusercontent.com/DW-Continental/Anglais-Autonomie/main/reference/referentiel-grammaire-anglaise.md"
URL_JSON = URL_MD.replace(".md", ".json")

sys.path.insert(0, str(ICI))
from extraire import extraire  # noqa: E402


def charger_sections():
    """Les modules de sections/, triés par nom de fichier (00_, 01_…).

    Chaque module définit :
      TITRE           : l'entrée du sommaire (None pour l'en-tête, qui n'y figure pas) ;
      markdown(R)     : la liste des lignes de la section ;
      donnees(R)      : (facultatif) un dict de clés JSON de premier niveau, dans l'ordre voulu.
    L'ordre des clés du JSON suit l'ordre des modules.
    """
    mods = []
    for f in sorted((ICI / "sections").glob("[0-9][0-9]_*.py")):
        spec = importlib.util.spec_from_file_location(f"sections.{f.stem}", f)
        m = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(m)
        for attr in ("TITRE", "markdown"):
            if not hasattr(m, attr):
                raise SystemExit(f"sections/{f.name} : {attr} manquant")
        mods.append(m)
    return mods


def lire_complement(chemin):
    """Un fichier Markdown de complément : la première ligne « # Titre », puis le contenu."""
    lignes = chemin.read_text(encoding="utf-8").strip().split("\n")
    if not lignes[0].startswith("# "):
        raise SystemExit(f"{chemin.relative_to(RACINE)} : la première ligne doit être « # Titre »")
    return dict(titre=lignes[0][2:].strip(), contenu_markdown="\n".join(lignes[1:]).strip())


def charger_complements(codes):
    """{code: {cle: {titre, contenu_markdown}}} depuis reference/sources/marqueurs/<CODE>/<cle>.md."""
    res = {}
    for dossier in sorted((SOURCES / "marqueurs").glob("*")):
        if not dossier.is_dir():
            continue
        if dossier.name not in codes:
            raise SystemExit(f"reference/sources/marqueurs/{dossier.name} : code de marqueur inconnu")
        res[dossier.name] = {f.stem: lire_complement(f) for f in sorted(dossier.glob("*.md"))}
    return res


def commit_des_pages():
    return subprocess.run(["git", "-C", str(RACINE), "log", "-1", "--format=%h %cs", "--", "*.html", "shared"],
                          capture_output=True, text=True).stdout.strip()


def construire(commit):
    X = extraire()
    C = runpy.run_path(str(ICI / "cadre.py"))
    lecons = X["lecons"]
    sections = charger_sections()
    R = SimpleNamespace(
        X=X, C=C, lecons=lecons, par_code={l["code"]: l for l in lecons},
        complements=charger_complements({l["code"] for l in lecons}),
        version=C["VERSION"], version_note=C.get("VERSION_NOTE", ""), commit=commit,
        url_md=URL_MD, url_json=URL_JSON,
        sommaire=[m.TITRE for m in sections if m.TITRE],
    )
    lignes, J = [], {}
    for m in sections:
        lignes += m.markdown(R)
        if hasattr(m, "donnees"):
            for cle, val in m.donnees(R).items():
                if cle in J:
                    raise SystemExit(f"Clé JSON « {cle} » produite par deux sections")
                J[cle] = val
    md = "\n".join(lignes).replace("\n\n\n", "\n\n")
    return md, json.dumps(J, ensure_ascii=False, indent=2)


def main():
    if "--verifier" in sys.argv[1:]:
        # Le commit des pages dépend de l'historique, pas du contenu : on reprend celui du fichier en place.
        try:
            commit = json.loads(SORTIE_JSON.read_text(encoding="utf-8"))["pages_au_commit"]
        except (OSError, ValueError, KeyError):
            commit = ""
        md, js = construire(commit)
        perimes = [p.relative_to(RACINE) for p, t in ((SORTIE_MD, md), (SORTIE_JSON, js))
                   if not p.exists() or p.read_text(encoding="utf-8") != t]
        if perimes:
            print("Référentiel pas à jour (lancer : python3 reference/outils/construire.py) :")
            for p in perimes:
                print("  -", p)
            sys.exit(1)
        print("OK : référentiel à jour.")
        # Avertissement seulement : un clone sans historique (GitHub Actions) ne connaît pas le commit des pages.
        actuel = commit_des_pages()
        if actuel and commit and actuel != commit:
            print(f"Attention : l'en-tête nomme le commit des pages {commit}, le dernier est {actuel}. "
                  "Après avoir commité les pages, relancez construire.py et commitez le référentiel.")
        return
    md, js = construire(commit_des_pages())
    SORTIE_MD.write_text(md, encoding="utf-8")
    SORTIE_JSON.write_text(js, encoding="utf-8")
    print("Référentiel écrit :", len(md), "caractères (Markdown)")


if __name__ == "__main__":
    main()
