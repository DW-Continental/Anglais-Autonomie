# Référentiel grammatical

Ce dossier contient la référence grammaticale et pédagogique de l'application, en un seul fichier, à fournir à toute autre application, tout agent ou toute personne qui produit du contenu pour l'application : terminologie, positions théoriques, notations, 34 marqueurs d'erreur, annotation des copies, niveaux du CECRL, règles complètes, formats des contenus, bibliographie.

- Markdown (lecture humaine et IA) : [referentiel-grammaire-anglaise.md](referentiel-grammaire-anglaise.md)
  - adresse brute : https://raw.githubusercontent.com/DW-Continental/Anglais-Autonomie/main/reference/referentiel-grammaire-anglaise.md
  - sur le site : https://dw-continental.github.io/Anglais-Autonomie/reference/referentiel-grammaire-anglaise.md
- JSON (applications) : [referentiel-grammaire-anglaise.json](referentiel-grammaire-anglaise.json)
  - adresse brute : https://raw.githubusercontent.com/DW-Continental/Anglais-Autonomie/main/reference/referentiel-grammaire-anglaise.json

## Mettre à jour

Les règles, leçons, Bases, glossaire et bibliographie sont extraits des pages de l'application ; le reste (mode d'emploi, positions, notations, annotation, niveaux, formats) est rédigé dans `outils/cadre.py`. Après une modification de l'application ou de `cadre.py`, depuis la racine du dépôt :

```
python3 reference/outils/construire.py
```

Il faut Python 3, `beautifulsoup4` et `pandoc`.
