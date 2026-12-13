"""Section 4 : domaines, liste des marqueurs, annotation des copies.
Le JSON des marqueurs (clé « marqueurs ») est produit ici ; leurs règles détaillées sont en section 8."""
TITRE = "4. Les 34 marqueurs d'erreur et l'annotation des copies"


def markdown(R):
    C, X = R.C, R.X
    L = [f"## {TITRE}\n", "### 4.1 Les sept domaines\n", "| Lettre | Domaine | Objet | Marqueurs |\n|---|---|---|---|"]
    L += [f"| {d['lettre']} | {d['nom']} | {d['objet']} | {', '.join(d['codes'])} |" for d in X["domaines"]]
    L += ["\n### 4.2 Liste des marqueurs\n",
          "« Intitulé de la grille » est le nom court de l'erreur dans la grille de correction ; « Titre de la leçon » "
          "est le nom de la notion enseignée.\n",
          "| Code | Intitulé de la grille | Titre de la leçon | Niveaux CECRL |\n|---|---|---|---|"]
    L += [f"| {l['code']} | {l['intitule_grille']} | {l['titre']} | {l['niveaux']} |" for l in R.lecons]
    L += ["\n### 4.3 Convention d'annotation des copies\n", C["ANNOTATION"]["principe"] + "\n"]
    L += [f"- {r}" for r in C["ANNOTATION"]["regles"]]
    L.append("")
    return L


def donnees(R):
    C, X = R.C, R.X
    marqueurs = []
    for l in R.lecons:
        m = dict(code=l["code"], domaine=l["code"].split("-")[0], intitule_grille=l["intitule_grille"],
                 titre_lecon=l["titre"], niveaux_cecrl=l["niveaux"], en_bref=l["accroche"],
                 fiche_regle_markdown=l["fiche_regle"],
                 regle_par_niveau=[dict(titre=p["titre"], cecrl=p["cecrl"], contenu_markdown=p["contenu"])
                                   for p in l["lecon"]],
                 sources_lecon=l["sources_lecon"], page_lecon=C["SITE"] + l["fichier"])
        m.update(R.complements.get(l["code"], {}))     # reference/sources/marqueurs/<CODE>/<cle>.md
        marqueurs.append(m)
    return dict(
        domaines=[dict(lettre=d["lettre"], nom=d["nom"], objet=d["objet"], codes=d["codes"],
                       introduction_markdown=X["intros"].get(d["lettre"], "")) for d in X["domaines"]],
        marqueurs=marqueurs,
        annotation_copies=C["ANNOTATION"])
