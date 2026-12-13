# Banque d'exemples

Des phrases authentiques tirées des livres du dossier **Repository** (Project Gutenberg), rangées par marqueur d'erreur et par niveau. Les élèves les voient dans la page **Exemples tirés des textes** (`exemples.html`) et, pour chaque marqueur, dans un encadré « Dans les textes » de la fiche **Travailler un marqueur**.

## Le plus simple : l'outil Windows

1. Téléchargez [Banque-exemples.exe](https://github.com/DW-Continental/Anglais-Autonomie/releases/download/outil-exemples/Banque-exemples.exe) et placez-le dans le dossier **Repository**, à côté de « Gutenberg classiques anglais ».
2. Double-cliquez dessus. La première fois, Windows peut afficher « Windows a protégé votre ordinateur » : cliquez sur **Informations complémentaires**, puis **Exécuter quand même**.
3. Dans la fenêtre : choisissez un marqueur et un nombre, puis **Chercher**. Les phrases trouvées s'ajoutent au tableau `Banque d'exemples\exemples.csv` (dans le dossier Repository), qui s'ouvre dans Excel.
4. Dans Excel, mettez `valide` ou `rejete` dans la colonne statut (voir plus bas), enregistrez et fermez.
5. **Vérifier et publier** : l'outil contrôle le tableau, puis ouvre la page GitHub et le dossier du fichier. Faites glisser `exemples.csv` dans la page et cliquez sur le bouton vert **Commit changes**. GitHub met le site à jour tout seul en 2 à 3 minutes (suivi sur l'onglet [Actions](https://github.com/DW-Continental/Anglais-Autonomie/actions)).

Ni Python ni Git ne sont nécessaires. L'outil prend sur GitHub la dernière version des motifs et de la liste des marqueurs ; **Reprendre la version en ligne** remplace le tableau de l'ordinateur par celui qui est publié. Le .exe est refait par GitHub à chaque modification de l'outil ou des motifs.

## En ligne de commande

Il faut seulement Python 3, sans rien installer. Sous Windows, tapez `py` à la place de `python3`. Toutes les commandes se lancent depuis la racine du dépôt.

## Ajouter des exemples, en trois étapes

**1. Chercher des phrases candidates**

```bash
python3 sources-exemples/extraire_exemples.py --corpus "C:\Users\…\Bibliothèque numérique\Repository" --marqueur C-COND
```

Le chemin du dossier n'est à donner que la première fois : il est retenu ensuite (dans `sources-exemples/.corpus`, propre à l'ordinateur et jamais envoyé sur GitHub). Puis, par exemple :

```bash
python3 sources-exemples/extraire_exemples.py --marqueur V-PASS V-ASP --nombre 30
python3 sources-exemples/extraire_exemples.py --marqueur C-REL --nombre 10 --essai   # afficher sans rien écrire
```

Le script lit les livres au hasard (au plus 2 phrases d'un même livre par marqueur), garde les phrases de 6 à 30 mots, écarte les formes anciennes ou dialectales (*thee*, *to-day*, *ain't*…) et les phrases déjà présentes dans la banque, puis ajoute ce qu'il trouve à `exemples.csv` avec le statut `candidat`. Relancer la commande en apporte d'autres.

**2. Relire dans un tableur**

Ouvrez `sources-exemples/exemples.csv` dans Excel ou LibreOffice. Pour chaque ligne `candidat` :

- mettez `valide` dans la colonne **statut** si la phrase est un bon modèle, sinon `rejete` (elle restera dans le fichier, ce qui évite qu'elle soit proposée à nouveau) ;
- corrigez au besoin le **niveau** (A1 à C1), la **cible** (la partie surlignée : elle doit figurer telle quelle dans la phrase ; plusieurs morceaux se séparent par « … », par exemple `If I had known … I would have asked`) et la **note** (une phrase d'explication pour l'élève).

Ne modifiez pas la colonne **id**. Enregistrez au format CSV, séparateur point-virgule (« CSV UTF-8 » de préférence ; l'ancien format CSV d'Excel est aussi accepté).

**3. Publier**

```bash
python3 sources-test/build_lecons.py
```

(Si vous déposez seulement `exemples.csv` sur GitHub, sans lancer le build, GitHub le lance pour vous et publie le résultat.)

Le build vérifie la banque (marqueur connu, niveau, statut, identifiant unique, cible présente dans la phrase) et signale chaque erreur avec son numéro de ligne. Puis il écrit les phrases validées dans `exemples/<marqueur>.json`, que l'application lit. Envoyez ensuite les fichiers modifiés sur GitHub comme d'habitude.

## Autres commandes

```bash
python3 sources-exemples/extraire_exemples.py --bilan    # nombre de phrases par marqueur : candidat, valide, rejete
python3 sources-exemples/extraire_exemples.py --liste    # les motifs de recherche, par marqueur
python3 sources-exemples/extraire_exemples.py --marqueur L-FA --motif "(?i)\b(?:actually|eventually)\b" --niveau B1 --note "Faux ami : actually = en fait"
```

Options utiles : `--nombre N` (20 par défaut), `--par-livre N` (2), `--livres-max N` (300 livres lus au plus), `--niveau B2` et `--note "…"` pour les imposer, `--anciens` pour garder les formes anciennes, `--graine N` pour retrouver le même tirage.

## Les motifs de recherche

`motifs.csv` donne, pour chaque marqueur, une ou plusieurs lignes `code ; niveau ; motif ; description`. Il s'ouvre aussi dans un tableur : pour chercher autre chose, ajoutez une ligne. Le motif est une expression régulière Python : `(?i)` au début ignore les majuscules, `\b` marque une limite de mot, et `\x3b` remplace le point-virgule (qui sépare les colonnes). La description devient la note par défaut des phrases trouvées. Le niveau est celui du motif, relevé d'un palier quand la phrase dépasse 22 mots.

Un motif trouve une forme, pas un sens : la relecture reste indispensable (coquilles de numérisation, dialecte, phrase sortie de son contexte…).

## Fichiers

| Fichier | Rôle |
| --- | --- |
| `exemples.csv` | la banque : fait foi, se modifie dans un tableur |
| `motifs.csv` | les motifs de recherche par marqueur |
| `extraire_exemples.py` | cherche des candidats dans le dossier Repository |
| `outil_exemples.py` | la fenêtre de l'outil Windows (le .exe est fabriqué par `.github/workflows/outil-windows.yml`) |
| `banque.py` | lecture, contrôle et conversion de la banque (utilisé par le script et par le build) |
| `../exemples/*.json` | généré par le build : ne pas modifier à la main |
| `../shared/exemples.js`, `../exemples.html` | l'affichage dans l'application |
