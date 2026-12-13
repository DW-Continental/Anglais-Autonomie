# Référentiel grammatical

Ce dossier contient la référence grammaticale et pédagogique de l'application, en un seul fichier, à fournir à toute autre application, tout agent ou toute personne qui produit du contenu pour l'application : terminologie, positions théoriques, notations, 34 marqueurs d'erreur, annotation des copies, niveaux du CECRL, règles complètes, formats des contenus, bibliographie.

- Markdown (lecture humaine et IA) : [referentiel-grammaire-anglaise.md](referentiel-grammaire-anglaise.md)
  - adresse brute : https://raw.githubusercontent.com/DW-Continental/Anglais-Autonomie/main/reference/referentiel-grammaire-anglaise.md
  - sur le site : https://dw-continental.github.io/Anglais-Autonomie/reference/referentiel-grammaire-anglaise.md
- JSON (applications) : [referentiel-grammaire-anglaise.json](referentiel-grammaire-anglaise.json)
  - adresse brute : https://raw.githubusercontent.com/DW-Continental/Anglais-Autonomie/main/reference/referentiel-grammaire-anglaise.json
- Journal des changements de chaque version : [journal/](journal/)

## Ne pas modifier les deux fichiers à la main

Les deux fichiers sont **générés**. Une modification faite directement dedans est effacée à la reconstruction suivante, et GitHub Actions la signale comme une erreur. On modifie la source, puis on reconstruit :

| Ce qu'on veut changer | Où le modifier |
| --- | --- |
| Bases de la grammaire (section 7) | `bases.html` |
| Fiches de règle, Divergences (2.4), glossaire (9) | `regles.html` |
| Règle détaillée d'un marqueur, partie par partie (8) | `sources-lecons/contenus/lecon-*.html`, puis `python3 sources-test/build_lecons.py` |
| Bibliographie (10) | `bibliographie.html` |
| Codes, titres et étendues des marqueurs | `shared/registre.js` |
| Mode d'emploi, positions, À dire / à ne pas dire, annotation, niveaux CECRL et règles d'analyse, formats, notations, **numéro de version** | `reference/outils/cadre.py` |
| Complément propre à un marqueur, qui n'est pas une partie de leçon (ex. compléments d'analyse de V-MOD) | `reference/sources/marqueurs/<CODE>/<cle>.md` |

Puis, depuis la racine du dépôt :

```
python3 reference/outils/construire.py
```

Il faut Python 3, `beautifulsoup4` et `pandoc`. `python3 reference/outils/construire.py --verifier` signale un référentiel qui n'est pas à jour ; GitHub Actions lance cette vérification à chaque push.

Pour publier une nouvelle version : changer `VERSION`, `DATE_VERSION` et `VERSION_NOTE` dans `cadre.py`, déposer le journal dans `journal/`, reconstruire.

L'en-tête nomme le dernier commit des pages (`pages_au_commit`). Il ne peut nommer qu'un commit qui existe déjà : quand on modifie des pages, on les commite, puis on relance `construire.py` et on commite le référentiel. `--verifier` signale un en-tête en retard, sans échouer.

## Ajouter un module

Le script est découpé en modules, pour qu'un ajout ne touche pas au reste.

- **Une nouvelle section du référentiel** : créer `reference/outils/sections/NN_nom.py` (le numéro fixe l'ordre). Le module définit `TITRE` (l'entrée du sommaire), `markdown(R)` (la liste des lignes de la section) et, s'il ajoute des clés au JSON, `donnees(R)` (un dict de clés de premier niveau). `R` donne accès à l'extraction des pages (`R.X`), à `cadre.py` (`R.C`), aux leçons (`R.lecons`, `R.par_code`) et aux compléments (`R.complements`). Le sommaire et l'ordre des clés du JSON suivent l'ordre des modules ; deux modules ne peuvent pas produire la même clé.
- **Un complément pour un marqueur** : créer `reference/sources/marqueurs/<CODE>/<cle>.md`. La première ligne est `# Titre`, le reste est le contenu en Markdown. Dans le Markdown, le complément suit les parties de la leçon du marqueur ; dans le JSON, il devient la clé `<cle>` du marqueur, `{titre, contenu_markdown}`. Un dossier dont le nom n'est pas un code du registre est refusé.
- **De nouvelles données rédigées à la main** (un tableau, une liste de positions) : les ajouter dans `cadre.py` et les lire depuis le module de la section concernée (exemple : `REGLES_ANALYSE`, lue par `sections/05_niveaux.py`).

`reference/outils/extraire.py` lancé seul écrit l'extraction brute des pages dans `reference/outils/extrait.json`, pour le déboguer.
