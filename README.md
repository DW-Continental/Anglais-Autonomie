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

Il régénère les 34 leçons et met à jour `sw.js` : la liste des fichiers mis en cache et la version du cache, calculée à partir du contenu. Les élèves ne retéléchargent donc l'application que si quelque chose a vraiment changé. `python3 sources-test/build_lecons.py --verifier` signale les fichiers qui ne sont pas à jour ; GitHub Actions lance cette vérification à chaque push.
