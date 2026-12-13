# Grammaire anglaise · Parcours

Application web pour lycéens : test diagnostic, leçons par marqueur d'erreur, exercices et règles, de A1 à C1.
Elle fonctionne sur téléphone, s'installe sur l'écran d'accueil et marche hors ligne.
Aucun compte : les profils d'élèves restent dans le navigateur de l'appareil.

Site : https://dw-continental.github.io/Anglais-Autonomie/

## Modifier une leçon

Les pages `lecon-*.html` sont générées : ne les modifiez pas directement.

- `sources-lecons/template.html` : le gabarit commun (en-tête HTML, styles, scripts, PWA) ;
- `sources-lecons/contenus/lecon-*.html` : le contenu propre à chaque leçon (titre, description, puis le corps : en-tête, sections, sources, quiz).

Après une modification, relancez le build depuis la racine du dépôt :

```bash
python3 sources-test/build_lecons.py
```

Il contrôle d'abord la cohérence du contenu (voir plus bas), puis régénère les 34 leçons et met à jour `sw.js` : la liste des fichiers mis en cache et la version du cache, calculée à partir du contenu. Les élèves ne retéléchargent donc l'application que si quelque chose a vraiment changé. `python3 sources-test/build_lecons.py --verifier` signale les fichiers qui ne sont pas à jour ; GitHub Actions lance cette vérification à chaque push.

Une leçon fait aussi partie du référentiel grammatical (`reference/`) : après une modification de leçon, des Bases, des règles ou de la bibliographie, relancez aussi `python3 reference/outils/construire.py` (voir `reference/README.md`).

## Où se trouve quoi

| Contenu | Fichier |
| --- | --- |
| Liste des marqueurs et des leçons (fait foi) | `shared/registre.js` |
| Leçons | `sources-lecons/contenus/lecon-*.html` (puis build) |
| Fiches « Travailler un marqueur » | `marqueurs/*.html`, une par marqueur, chargée à l'ouverture ; les titres sont dans `marqueurs.html` |
| Questions du test diagnostic | `shared/diagnostic-donnees.js` (une question par ligne, bonne réponse en premier) |
| Questions de « Vérifier mes acquis » | `shared/questions.js` |
| Générateur d'exercices de l'atelier | `shared/atelier.js` |
| Profils, sauvegarde et reprise d'un profil | `shared/stockage.js`, `profil.html` |
| Banque d'exemples tirés des livres (phrases, marqueurs, niveaux) | `sources-exemples/exemples.csv` (puis build) ; mode d'emploi : [sources-exemples/README.md](sources-exemples/README.md) |

Toutes les questions ont le même format : `[question, [options], bonne réponse, explication]` (sauf le diagnostic, qui a ses identifiants et ses marqueurs).

## Banque d'exemples

Des phrases authentiques tirées des livres du dossier Repository, par marqueur et par niveau. Pour en ajouter : `python3 sources-exemples/extraire_exemples.py --marqueur C-COND` propose des candidates, on les relit dans `sources-exemples/exemples.csv` (statut `valide` ou `rejete`), puis le build les publie. Sans ligne de commande : l'outil Windows [Banque-exemples.exe](https://github.com/DW-Continental/Anglais-Autonomie/releases/download/outil-exemples/Banque-exemples.exe), à placer dans le dossier Repository ; on dépose ensuite `exemples.csv` sur GitHub et le site se met à jour tout seul. Détails dans [sources-exemples/README.md](sources-exemples/README.md).

## Contrôles automatiques

`sources-test/coherence.py` vérifie, à chaque build et sur GitHub à chaque push :
- que chaque leçon du registre a son fichier, sa règle, sa fiche, ses exercices dans l'atelier et son niveau ;
- que chaque question a une bonne réponse présente parmi ses options, sans option en double ;
- que les questions du diagnostic ont 4 options différentes, un identifiant unique et un marqueur connu ;
- que les liens internes mènent à des pages qui existent.
- que la banque d'exemples est bien formée (marqueur connu, niveau, statut, identifiant unique, cible présente dans la phrase) ;
- qu'aucune donnée attendue n'est illisible : un contrôle qui ne trouve pas ce qu'il doit vérifier échoue au lieu de passer à vide.

Les fiches `marqueurs/*.html` s'affichent à l'intérieur de `marqueurs.html` : leurs liens s'écrivent depuis la racine (`lecon-v-t.html`, pas `../lecon-v-t.html`).

Les tests du build et des contrôles (bibliothèque standard Python, sans dépendance) :

```bash
python3 -m unittest discover -s sources-test -v
```

## Polices

Les polices sont hébergées dans `shared/polices/` (licence OFL) : l'application ne contacte aucun service tiers, et rien ne transmet l'adresse IP des élèves à Google.
