"""Extrait de l'application Parcours (fichiers HTML du dépôt) les règles, leçons, bases,
glossaire et bibliographie. Appelé par construire.py (fonction extraire()).
Lancé seul, écrit le résultat brut dans reference/outils/extrait.json, pour le déboguer :
  python3 reference/outils/extraire.py   (depuis la racine du dépôt)"""
import json, re, subprocess, sys, copy, datetime
from pathlib import Path
from bs4 import BeautifulSoup, NavigableString

RACINE = Path(__file__).resolve().parents[2]
REF = RACINE / "reference"

def soupe(nom):
    return BeautifulSoup((RACINE / nom).read_text(encoding="utf-8"), "html.parser")

def md(fragment_html, decaler=0):
    """HTML -> Markdown GFM via pandoc ; décale les titres de `decaler` niveaux."""
    fragment_html = re.sub(r"</?sup>", "", fragment_html)
    fragment_html = re.sub(r"(>|\s|^|\()\*(?=\w)", lambda m: m.group(1) + "AST\u2063", fragment_html)
    out = subprocess.run(["pandoc", "-f", "html", "-t", "gfm-raw_html", "--wrap=none"],
                         input=fragment_html, capture_output=True, text=True, check=True).stdout
    out = re.sub(r"\[([^\]]+)\]\([^)]*\)", r"\1", out)          # liens internes -> texte
    out = out.replace("\\[", "[").replace("\\]", "]").replace("AST\u2063", "\\*")
    out = "\n".join(re.sub(r"-{3,}", "---", re.sub(r" {2,}", " ", l)) if l.startswith("|") else l
                    for l in out.split("\n"))
    out = re.sub(r"\n&nbsp;\n", "\n", out)                   # séparateur que pandoc place entre deux listes
    if decaler:
        out = re.sub(r"^(#+)", lambda m: "#" * min(6, len(m.group(1)) + decaler), out, flags=re.M)
    return re.sub(r"\n{3,}", "\n\n", out).strip()

def nettoyer(el):
    for s in el.select("script, style, .quiz, .mklink, .toacq, .toc, .bar, .filter, button, nav"):
        s.decompose()
    for p in el.find_all("p"):
        if p.find("a", class_="lessonlink"):
            p.decompose()
    for r in el.select(".br .root"):              # schéma des domaines (Bases, partie 7)
        dk = r.select_one(".dk"); b = r.find("b"); sm = r.find("small")
        if dk and b:
            n = BeautifulSoup(f"<p><strong>{dk.get_text()} · {b.get_text()}</strong> ({sm.get_text() if sm else ''})</p>", "html.parser")
            r.replace_with(n)
    for u in el.find_all("u"):                     # élément souligné d'un exemple -> gras (pas d'italique imbriqué)
        u.name = "strong"
    for sp in el.select("span.ex, span[lang=en], td.ex"):   # exemples anglais -> italique
        if sp.name == "td":
            inner = BeautifulSoup("", "html.parser").new_tag("em"); inner.extend(list(sp.contents)); sp.clear(); sp.append(inner)
        else:
            sp.name = "em"
    for lv in el.select(".lv"):                     # repères CECRL -> ligne en italique
        t = lv.get_text(" ", strip=True); lv.name = "p"; lv.clear()
        e = BeautifulSoup("", "html.parser").new_tag("em"); e.string = t; lv.append(e)
    for b in el.select(".box"):                    # encadrés -> citation
        t = b.find("b")
        if t and t.parent is b and not b.find("p"):
            t.string = t.get_text() + " : "
        b.name = "blockquote"
    return el

def entre(debut, fin_tags):
    """HTML des éléments frères qui suivent `debut` jusqu'au prochain tag de fin_tags."""
    parts = []
    for sib in debut.next_siblings:
        if getattr(sib, "name", None) in fin_tags:
            break
        parts.append(str(sib))
    return "".join(parts)

def extraire():
    """Retourne le contenu extrait des pages : domaines, introductions, leçons, Bases,
    divergences, glossaire, bibliographie."""
    # ---------- Registre (codes, titres, niveaux) ----------
    reg = (RACINE / "shared/registre.js").read_text(encoding="utf-8")
    lecons = [dict(code=m[0], titre=m[1], niveaux=m[2], fichier=m[3]) for m in
              re.findall(r'\{code: "([^"]+)", titre: "([^"]+)", niveau: "([^"]+)", href: "([^"]+)"\}', reg)]
    assert len(lecons) == 34, len(lecons)

    # ---------- Bases : section 7 (intitulés de la grille) ----------
    bases = soupe("bases.html")
    domaines, intitules = [], {}
    for br in bases.select(".br"):
        root = br.select_one(".root")
        lettre = root.select_one(".dk").get_text(strip=True)
        domaines.append(dict(lettre=lettre, nom=root.find("b").get_text(strip=True),
                             objet=root.find("small").get_text(strip=True),
                             codes=[li.code.get_text(strip=True) for li in br.select("li")]))
        for li in br.select("li"):
            intitules[li.code.get_text(strip=True)] = li.span.get_text(strip=True)

    parties_bases = []
    for sec in bases.select("main section"):
        h2 = sec.find("h2")
        if not h2:
            continue
        sec = nettoyer(copy.copy(sec))
        titre = sec.find("h2").get_text(" ", strip=True); sec.find("h2").decompose()
        lv = sec.find("p")
        cecrl = ""
        if lv and lv.get_text().startswith(("Repère", "Pour tous")):
            cecrl = lv.get_text(strip=True).replace("Repère CECRL :", "").strip(); lv.decompose()
        # « Cliquez sur un marqueur… » n'a de sens que sur le site
        contenu = md(str(sec), 1).replace(" Cliquez sur un marqueur pour ouvrir sa règle.", "")
        parties_bases.append(dict(titre=titre, cecrl=cecrl, contenu=contenu))

    # ---------- Règles ----------
    regles = soupe("regles.html")
    fiches, intros = {}, {}
    for sec in regles.select("section.regle"):
        sid = sec.get("id", "")
        if not sid.startswith("dom-"):
            continue
        sec = nettoyer(copy.copy(sec))
        h2 = sec.find("h2"); lettre = sid[4:]
        intro_html = entre(h2, {"h3"}) 
        h3s = sec.find_all("h3")
        intro_parts = [intro_html] if intro_html.strip() else []
        for h3 in h3s:
            hid = h3.get("id", "")
            corps = entre(h3, {"h3"})
            if re.fullmatch(r"[A-Z]+-[A-Z]+", hid):
                fiches[hid] = dict(intitule_fiche=h3.get_text(" ", strip=True), contenu=md(corps))
            else:
                intro_parts.append(f"<h4>{h3.get_text(' ', strip=True)}</h4>" + corps)
        intros[lettre] = md("".join(intro_parts))
    assert len(fiches) == 34, sorted(fiches)

    div = nettoyer(copy.copy(regles.select_one("#divergences")))
    div.find("h2").decompose()
    divergences = md(str(div), 1)

    eq = regles.select_one("#equivalents")
    intro_gloss = md("".join(str(p) for p in eq.find_all("p", recursive=False)))
    glossaire = []
    for tr in eq.select("tbody tr"):
        c = [td.get_text(" ", strip=True) for td in tr.find_all("td")]
        glossaire.append(dict(francais=c[0], anglais=c[1], notation=c[2] if len(c) > 2 else ""))

    # ---------- Leçons ----------
    for l in lecons:
        s = soupe(l["fichier"])
        l["intitule_grille"] = intitules.get(l["code"], "")
        l["accroche"] = s.select_one("header p").get_text(" ", strip=True)
        parties = []
        for sec in s.select("main section.s"):
            h2 = sec.find("h2")
            if not h2:
                continue
            sec = nettoyer(copy.copy(sec)); t = sec.find("h2").get_text(" ", strip=True); sec.find("h2").decompose()
            cecrl = ""
            first = sec.find("p")
            if first and first.get_text().startswith("Repère CECRL"):
                cecrl = first.get_text().replace("Repère CECRL :", "").strip(); first.decompose()
            parties.append(dict(titre=t, cecrl=cecrl, contenu=md(str(sec))))
        l["lecon"] = parties
        f = s.find("footer")
        l["sources_lecon"] = f.get_text(" ", strip=True).replace("Sources :", "").strip() if f else ""
        l["fiche_regle"] = fiches[l["code"]]["contenu"]
        l["intitule_fiche"] = fiches[l["code"]]["intitule_fiche"]

    # ---------- Bibliographie ----------
    bib = nettoyer(copy.copy(soupe("bibliographie.html").find("main")))
    bibliographie = md(str(bib), 1)

    return dict(domaines=domaines, intros=intros, lecons=lecons, parties_bases=parties_bases,
                divergences=divergences, intro_glossaire=intro_gloss, glossaire=glossaire,
                bibliographie=bibliographie)


if __name__ == "__main__":
    X = extraire()
    json.dump(X, open(REF / "outils/extrait.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    print("ok", len(X["lecons"]), "leçons,", len(X["glossaire"]), "termes")
