# Grammaire anglaise · Parcours

Application web pour lycéens : test diagnostic, leçons par marqueur d'erreur, exercices et règles, de A1 à C1.
Elle fonctionne sur téléphone, s'installe sur l'écran d'accueil et marche hors ligne.
Aucun compte : les profils d'élèves restent dans le navigateur de l'appareil (un code à 4 chiffres facultatif évite qu'un camarade ouvre le sien sur un poste partagé).
Enseignants et parents peuvent tout consulter sans profil : lien « Consulter sans profil » sur la page Mon profil.

Site : https://dw-continental.github.io/Anglais-Autonomie/

## Modifier une leçon

Les pages `lecon-*.html` sont générées : ne les modifiez pas directement.

- `sources-lecons/template.html` : le gabarit commun (en-tête HTML, styles, scripts, PWA) ;
- `sources-lecons/contenus/lecon-*.html` : le contenu propre à chaque leçon (titre, description, puis le corps : en-tête, sections, sources, quiz).

Après une modification, relancez le build depuis la racine du dépôt :

```bash
python3 sources-test/build_lecons.py
```

Il écrit aussi l'en-tête commun de toutes les pages de la racine (entre les commentaires « entête générée ») : politique de sécurité (CSP, avec l'empreinte de chaque script inline), description et aperçu de partage. **Après avoir modifié un script écrit dans une page HTML, relancez le build** : sans nouvelle empreinte, le navigateur refuse ce script.

Il contrôle d'abord la cohérence du contenu (voir plus bas), puis régénère les 34 leçons et met à jour `sw.js` : la liste des fichiers mis en cache et la version du cache, calculée à partir du contenu. Les élèves ne retéléchargent donc l'application que si quelque chose a vraiment changé. `python3 sources-test/build_lecons.py --verifier` signale les fichiers qui ne sont pas à jour ; GitHub Actions lance cette vérification à chaque push.

Une leçon fait aussi partie du référentiel grammatical (`reference/`) : après une modification de leçon, des Bases, des règles ou de la bibliographie, relancez aussi `python3 reference/outils/construire.py` (voir `reference/README.md`).

## Où se trouve quoi

| Contenu | Fichier |
| --- | --- |
| Liste des marqueurs et des leçons (fait foi) | `shared/registre.js` |
| Leçons | `sources-lecons/contenus/lecon-*.html` (puis build) |
| Fiches « Travailler un marqueur » | `marqueurs/*.html`, une par marqueur, chargée à l'ouverture ; les titres sont dans `marqueurs.html` |
| Questions du test diagnostic | `shared/diagnostic-donnees.js` (une question par ligne, bonne réponse en premier) |
| Poids des marqueurs, prérequis, doubles codes, table ERRANT, réglages de la mesure du test | `shared/ponderation.js` (propositions à valider ; repris en section 11 du référentiel) |
| Questions de « Vérifier mes acquis » | `shared/questions.js` |
| Règles courtes de l'atelier | `shared/atelier-regles.js` |
| Générateurs d'exercices de l'atelier | `shared/atelier-generateurs.js` (sans accès à la page, testé par `sources-test/test_atelier.js`) |
| Interface de l'atelier | `shared/atelier.js` |
| Missions de « Mon carnet » | `shared/missions.js` (une mission par ligne) |
| Noms simples des 34 points et leurs sept familles (« Mes acquis ») | `shared/familles.js` |
| Profils, sauvegarde et reprise d'un profil | `shared/stockage.js`, `profil.html` |
| Banque d'exemples tirés des livres (phrases, marqueurs, niveaux) | `sources-exemples/exemples.csv` (puis build) ; mode d'emploi : [sources-exemples/README.md](sources-exemples/README.md) |

Toutes les questions ont le même format : `[question, [options], bonne réponse, explication]` (sauf le diagnostic, qui a ses identifiants et ses marqueurs).

## Architecture du JavaScript

Pas de framework ni de dépendance : des scripts classiques chargés dans cet ordre par chaque page (voir `sources-lecons/template.html`).

| Script | Rôle | Expose |
| --- | --- | --- |
| `shared/outils.js` | échappement HTML, mélange | `OUTILS.esc`, `OUTILS.melanger` |
| `shared/registre.js` | catalogue des rubriques et des 34 leçons | `APP` |
| `shared/quiz.js` (leçons, fiches, acquis) | questionnaires corrigés | `QUIZ_UI.construire`, `QUIZ_RENDRE` |
| `shared/stockage.js` | profils, sauvegarde, journal ; relit le navigateur avant chaque écriture (plusieurs onglets) | `STOCK` |
| `shared/affichage.js` | mode jour/nuit, lecture facilitée ; repérage de l'anglais (`lang="en"`) | `AFFICHAGE`, `LANGUE` |
| `shared/nav.js` (defer) | barre de navigation, menu repliable sur téléphone | `APP.leconPour` |
| `shared/progression.js` (defer) | verrous par niveau, mode consultation | `PROGRESSION` |
| `shared/sommaire.js` (defer) | sommaire et navigation entre parties | `SOMMAIRE` |
| `shared/pwa.js` (defer) | service worker, bandeau « nouvelle version » | — |
| `shared/ponderation.js` | données de l'organisation pondérée (JSON strict) | `PONDERATION` |
| `shared/mesure.js` (test) | seuil des paliers selon la difficulté des questions, position sur l'échelle | `MESURE` |
| `shared/recommandation.js` (accueil, test, leçons) | leçon conseillée (besoin × poids, prérequis d'abord), encadré « Avant cette leçon » | `RECO` |
| `shared/suivi.js` (accueil, acquis, carnet, bilan) | état des 34 points, séances de la semaine, évolution des copies ; relit carnet et phrases | `SUIVI` |
| `shared/rappel.js` (accueil) | cinq questions pour vérifier qu'un point est resté | `RAPPEL` |

Tous les styles sont dans `shared/style.css` : aucun script n'injecte de CSS. Le service worker (`sw.js`) installe une nouvelle version en arrière-plan ; l'élève la charge quand il clique sur « Mettre à jour ».

## Accueil et espace de l'élève

`index.html` propose une seule action (`shared/accueil.js`), dans cet ordre : choisir un profil, passer le test, faire le point après 14 jours d'absence, vérifier un point solide, confirmer un point réussi une première fois, sinon ouvrir la leçon conseillée. Le catalogue des 34 leçons est sur `lecons.html`.

- **Mes acquis** (`mes-acquis.html`) : les 34 points en sphères ou en arbre. Une série est réussie avec au moins 4 questions et 80 % de réponses justes ; le test diagnostic met un point « en cours », sans le compter comme réussi. *Solide* : réussi deux jours différents. *Durable* : encore réussi au moins 7 jours après. *À vérifier* : pas de réussite depuis 7 jours (30 pour un point durable), ou une erreur depuis. Un point ne redescend jamais. Ces seuils sont dans `SUIVI.REGLES` (`shared/suivi.js`).
- **Mon carnet** (`carnet.html`) : trois missions en cours au plus, cinq étapes chacune.
- **Mon bilan** (`bilan.html`) : évolution des erreurs saisies dans la fiche personnalisée de l'atelier, phrases que l'élève choisit de noter, missions terminées, niveau au test.

Tout est calculé à partir du journal du profil ; seuls le carnet (`ga-carnet`) et les phrases (`ga-phrases`) s'y ajoutent, dans le navigateur et dans la sauvegarde.

## Banque d'exemples

Des phrases authentiques tirées des livres du dossier Repository, par marqueur et par niveau. Pour en ajouter : `python3 sources-exemples/extraire_exemples.py --marqueur C-COND` propose des candidates, on les relit dans `sources-exemples/exemples.csv` (statut `valide` ou `rejete`), puis le build les publie. Sans ligne de commande : l'outil Windows [Banque-exemples.exe](https://github.com/DW-Continental/Anglais-Autonomie/releases/download/outil-exemples/Banque-exemples.exe), à placer dans le dossier Repository ; on dépose ensuite `exemples.csv` sur GitHub et le site se met à jour tout seul. Détails dans [sources-exemples/README.md](sources-exemples/README.md).

## Organisation pondérée

`shared/ponderation.js` rend explicites des décisions didactiques (priorité 1 du rapport « Réseaux neuronaux et organisation pondérée », décembre 2026). Aucun réseau neuronal, aucun serveur, aucune donnée transmise : tout se calcule dans le navigateur.

- **Poids** : fréquence chez les francophones et gravité de chaque marqueur, entre 0 et 1. Les fréquences viennent des effectifs publiés (Dagneaux et al. 1998 ; Bestgen, Granger et Thewissen 2012), avec le chiffre et la source dans le champ `appui` ; la gravité est un choix didactique à valider. Modifiez-les directement dans le fichier.
- **Prérequis** : arêtes « fortes » ou « utiles » entre marqueurs, avec leur raison. Elles ne verrouillent rien : elles ordonnent les leçons conseillées et s'affichent en tête de leçon (« Avant cette leçon »).
- **Leçons conseillées** (résultat du test, accueil) : priorité = besoin × (0,4 × fréquence + 0,3 × gravité + 0,3 × écart de niveau) ; un prérequis fort qui reste à travailler passe avant. Les erreurs saisies dans la fiche personnalisée de l'atelier comptent comme besoin et comme fréquence.
- **Test diagnostic** : chaque question peut recevoir un ajustement de difficulté `d` (en logits, dans `shared/diagnostic-donnees.js`). Sans ajustement, un palier se réussit à 8 sur 12 comme avant ; avec, le seuil suit la difficulté des questions tirées. Le résultat montre une position sur l'échelle A1-C1 avec sa marge d'incertitude, et l'élève peut exporter ses réponses sans nom (CSV) pour une future calibration de Rasch.
- **Référentiel** : section 11 (poids, prérequis, parties de leçon, Q-matrix du test, doubles codes, correspondance ERRANT, schéma du journal d'annotation anonyme).

La recherche sémantique locale (Transformers.js) n'est pas ajoutée : elle demande de télécharger un modèle depuis un service tiers, et le rapport la réserve au cas où la navigation poserait problème.

## Contrôles automatiques

`sources-test/coherence.py` vérifie, à chaque build et sur GitHub à chaque push :
- que chaque leçon du registre a son fichier, sa règle, sa fiche, ses exercices dans l'atelier et son niveau ;
- que chaque question a une bonne réponse présente parmi ses options, sans option en double ;
- que les questions du diagnostic ont 4 options différentes, un identifiant unique et un marqueur connu ;
- que les liens internes mènent à des pages qui existent.
- que l'organisation pondérée (`shared/ponderation.js`) couvre les 34 marqueurs, avec des poids entre 0 et 1 et un graphe de prérequis sans cycle ;
- que la banque d'exemples est bien formée (marqueur connu, niveau, statut, identifiant unique, cible présente dans la phrase) ;
- qu'aucune donnée attendue n'est illisible : un contrôle qui ne trouve pas ce qu'il doit vérifier échoue au lieu de passer à vide.

Les fiches `marqueurs/*.html` s'affichent à l'intérieur de `marqueurs.html` : leurs liens s'écrivent depuis la racine (`lecon-v-t.html`, pas `../lecon-v-t.html`).

Les tests, lancés aussi par GitHub Actions à chaque push :

```bash
ruff check .                                        # analyse des scripts Python (pip install ruff)
python3 -m unittest discover -s sources-test -v     # build et contrôles (bibliothèque standard)
node sources-test/test_atelier.js                   # générateurs de l'atelier (Node, sans dépendance)
node sources-test/test_ponderation.js               # mesure du test et leçons conseillées
node sources-test/test_suivi.js                     # sphères, carnet et bilan
pip install playwright && python3 -m playwright install chromium
python3 -m unittest sources-test/test_navigateur.py -v   # parcours complets dans Chromium
```

Le test navigateur rejoue les pages (ordinateur et téléphone), les fiches et les leçons, le test diagnostic interrompu puis repris, deux onglets ouverts en même temps, le code de profil, le mode consultation, le menu mobile, le hors-ligne et la mise à jour de l'application. Sans Playwright, il est ignoré.

## Publication du site

Sur `main`, après les tests, GitHub Actions publie le site.

- **Recommandé** : dans *Settings > Pages > Build and deployment*, choisir *Source : GitHub Actions*. Le job `deployer` publie alors seulement les fichiers de l'application (`python3 sources-test/build_lecons.py --liste`) : ni les outils, ni les tests, ni le référentiel enseignant.
- Tant que la source reste *Deploy from a branch*, GitHub publie toute la branche, comme avant.

L'outil Windows n'est pas signé : à la première ouverture, Windows affiche « Windows a protégé votre ordinateur » ; cliquer sur *Informations complémentaires*, puis *Exécuter quand même* (voir [sources-exemples/README.md](sources-exemples/README.md)).

## Polices

Les polices sont hébergées dans `shared/polices/` (licence OFL) : l'application ne contacte aucun service tiers, et rien ne transmet l'adresse IP des élèves à Google.

## Licence

Auteur : Maël Esnault, agrégé d'anglais.

Code sous licence MIT, contenus pédagogiques sous licence CC BY-NC-SA 4.0 : voir [LICENSE](LICENSE).
