/* Organisation pondérée du référentiel : poids des marqueurs, graphe de prérequis, doubles codes,
   correspondance avec les étiquettes ERRANT, réglages de la mesure du test diagnostic.
   Chargé avant shared/recommandation.js (et shared/mesure.js sur la page du test).
   Repris dans le référentiel (reference/outils/sections/11_ponderation.py) et contrôlé à chaque build
   (sources-test/coherence.py).
   Tout ce qui suit est du JSON strict (guillemets doubles, pas de virgule finale), pour être relu par Python.

   Valeurs entre 0 et 1. Ce sont des PROPOSITIONS à valider par l'enseignant :
   - frequence : fréquence de l'erreur chez les apprenants francophones, d'après les effectifs publiés
     (par paliers de 0,1 ; « appui » donne le chiffre et la source) ; remplacée peu à peu par les copies ;
   - gravite : gêne pour la compréhension du lecteur (0,1 : se remarque sans gêner ; 0,8 : change le sens) ;
   - prerequis : « fort » = à maîtriser avant ; « utile » = aide, sans bloquer. "de" et "vers" sont des
     codes de marqueur. Aucun verrou : le graphe sert seulement à recommander et à expliquer. */
window.PONDERATION = {
"version": "2026-12-14",
"statut": "fréquences tirées des études sur corpus ; gravité et prérequis proposés, à valider par l'enseignant",
"formule": {
  "texte": "priorité = besoin × (0,4 × fréquence + 0,3 × gravité + 0,3 × écart de niveau)",
  "coefficients": {"frequence": 0.4, "gravite": 0.3, "ecart_niveau": 0.3},
  "part_copies": 0.5,
  "besoin": {"travailler": 1, "consolider": 0.5, "acquis": 0, "non_evalue": 0.25, "copie_base": 0.5, "copie_par_erreur": 0.1},
  "seuil_prerequis": 0.5,
  "explication": [
    "Besoin : 1 si le marqueur est « à travailler » après le test, 0,5 s'il est « à consolider », 0 s'il est acquis, 0,25 s'il n'a pas été évalué. Une erreur relevée dans une copie (fiche personnalisée de l'atelier) porte le besoin à au moins 0,5, plus 0,1 par erreur, jusqu'à 1.",
    "Fréquence : celle de la littérature ; dès que des copies ont été saisies, moyenne à parts égales de la fréquence de la littérature et de la fréquence relative dans les copies de l'élève (le marqueur le plus relevé vaut 1).",
    "Écart de niveau : (niveau de travail de l'élève − niveau d'entrée du marqueur) / 4. Une lacune sur un point de base passe avant une lacune sur un point fin.",
    "Prérequis : un marqueur dont un prérequis fort a un besoin d'au moins 0,5 passe après ce prérequis, qui reçoit au moins la même priorité.",
    "Seuls les marqueurs ouverts (niveau atteint + 1 palier) sont recommandés."
  ]
},
"marqueurs": {
  "V-S": {"frequence": 0.6, "gravite": 0.3, "appui": "accord (GVN), partie des 534 erreurs verbales ; corpus universitaire : erreur de base sous-représentée, valeur relevée pour le lycée"},
  "V-ED": {"frequence": 0.4, "gravite": 0.4, "appui": "morphologie verbale (GVM), petite part des 534 erreurs verbales ; corpus universitaire : erreur de base sous-représentée, valeur relevée pour le lycée"},
  "V-T": {"frequence": 0.6, "gravite": 0.8, "appui": "temps (GVT) : 2e catégorie verbale chez les intermédiaires, 1re chez les avancés, progrès de 35 % seulement (Dagneaux et al. 1998 ; Granger 1999)"},
  "V-ASP": {"frequence": 0.4, "gravite": 0.6, "appui": "aspect, compté avec les temps (GVT) dans la taxinomie de Louvain ; Littré 2014"},
  "V-MOD": {"frequence": 0.5, "gravite": 0.7, "appui": "auxiliaires (GVAUX) : 41 % des erreurs verbales des intermédiaires, can est l'auxiliaire le plus fautif (Dagneaux et al. 1998)"},
  "V-GV": {"frequence": 0.4, "gravite": 0.5, "appui": "complémentation (XVCO, XNCO…) : 120 erreurs sur 6 551 (Dagneaux et al. 1998, tableau 1 (intermédiaires, 6 551 erreurs))"},
  "V-AUX": {"frequence": 0.4, "gravite": 0.5, "appui": "auxiliaires (GVAUX), partagés avec V-MOD (Dagneaux et al. 1998)"},
  "V-PASS": {"frequence": 0.3, "gravite": 0.6, "appui": "voix (GVV) : rare dans les erreurs verbales (Dagneaux et al. 1998)"},
  "V-NF": {"frequence": 0.4, "gravite": 0.5, "appui": "forme finie ou non finie (GVNF), partie des erreurs verbales (Dagneaux et al. 1998)"},
  "V-PART": {"frequence": 0.4, "gravite": 0.6, "appui": "pas de chiffre ; verbes à particule sous-employés par les francophones (Gilquin 2015)"},
  "N-DET": {"frequence": 0.9, "gravite": 0.4, "appui": "articles (GA) : 581 erreurs sur 6 551, environ un quart des erreurs de grammaire (Dagneaux et al. 1998, tableau 1 (intermédiaires, 6 551 erreurs)) ; 0,50 pour 100 mots (Bestgen, Granger et Thewissen 2012 (ICLE-FR, pour 100 mots))"},
  "N-NB": {"frequence": 0.6, "gravite": 0.4, "appui": "noms (GN) 250 + dénombrable / indénombrable (XNUC) 83, progrès de 16 % seulement (Dagneaux et al. 1998, tableau 1 (intermédiaires, 6 551 erreurs)) ; nombre du nom (GNN) 0,23 pour 100 mots (Bestgen, Granger et Thewissen 2012 (ICLE-FR, pour 100 mots))"},
  "N-GEN": {"frequence": 0.4, "gravite": 0.5, "appui": "pas de chiffre propre (cas du nom, GNC) ; noms composés N + N parmi les six erreurs les plus relevées (Garnier 2014)"},
  "N-ADJ": {"frequence": 0.3, "gravite": 0.3, "appui": "adjectifs (GADJ) : 34 erreurs sur 6 551 (Dagneaux et al. 1998, tableau 1 (intermédiaires, 6 551 erreurs)) ; ordre des adjectifs (GADJO) très rare chez les francophones (Bestgen, Granger et Thewissen 2012 (ICLE-FR, pour 100 mots))"},
  "N-PRO": {"frequence": 0.8, "gravite": 0.6, "appui": "pronoms (GP) : 477 erreurs, environ un quart des erreurs de grammaire, progrès de 41 % (Dagneaux et al. 1998, tableau 1 (intermédiaires, 6 551 erreurs))"},
  "N-QT": {"frequence": 0.3, "gravite": 0.4, "appui": "pas de chiffre propre ; une partie des erreurs de déterminant et de dénombrable"},
  "S-ORD": {"frequence": 0.5, "gravite": 0.6, "appui": "ordre des mots (WO) : 126 erreurs (Dagneaux et al. 1998, tableau 1 (intermédiaires, 6 551 erreurs)) ; place des adverbes parmi les six erreurs les plus relevées (Garnier 2014)"},
  "S-SUJ": {"frequence": 0.3, "gravite": 0.5, "appui": "mot manquant (WM) : 115 erreurs, toutes causes confondues (Dagneaux et al. 1998, tableau 1 (intermédiaires, 6 551 erreurs))"},
  "S-PREP": {"frequence": 0.7, "gravite": 0.5, "appui": "prépositions dépendantes (XPR) : 198 erreurs, progrès de 39 % seulement (Dagneaux et al. 1998, tableau 1 (intermédiaires, 6 551 erreurs)) ; s'y ajoutent les prépositions des locutions (Thewissen 2008)"},
  "C-SUB": {"frequence": 0.2, "gravite": 0.5, "appui": "conjonctions de subordination (LCS) : 0,06 pour 100 mots, moins que chez les germanophones et les hispanophones (Bestgen, Granger et Thewissen 2012 (ICLE-FR, pour 100 mots))"},
  "C-REL": {"frequence": 0.3, "gravite": 0.6, "appui": "pas de chiffre propre (pronoms relatifs comptés avec les pronoms)"},
  "C-COND": {"frequence": 0.3, "gravite": 0.7, "appui": "pas de chiffre propre (compté avec les temps et les auxiliaires)"},
  "C-IND": {"frequence": 0.3, "gravite": 0.5, "appui": "pas de chiffre propre (compté avec les temps)"},
  "L-FA": {"frequence": 0.6, "gravite": 0.8, "appui": "part des erreurs de lexique simple (LS), la catégorie la plus fréquente (Dagneaux et al. 1998 ; Granger et Swallow 1988)"},
  "L-CALQ": {"frequence": 0.7, "gravite": 0.7, "appui": "locutions (LP) : 467 erreurs sur 6 551 (Dagneaux et al. 1998, tableau 1 (intermédiaires, 6 551 erreurs)) ; 0,64 pour 100 mots (Bestgen, Granger et Thewissen 2012 (ICLE-FR, pour 100 mots))"},
  "L-MOT": {"frequence": 1.0, "gravite": 0.7, "appui": "lexique simple (LS) : 1 048 erreurs sur 6 551, la catégorie la plus fréquente (Dagneaux et al. 1998, tableau 1 (intermédiaires, 6 551 erreurs)) ; 1,80 pour 100 mots (Bestgen, Granger et Thewissen 2012 (ICLE-FR, pour 100 mots))"},
  "L-REG": {"frequence": 0.7, "gravite": 0.4, "appui": "registre (R) : 801 erreurs sur 6 551, 2e catégorie (Dagneaux et al. 1998, tableau 1 (intermédiaires, 6 551 erreurs)) ; essais universitaires argumentatifs, à rapporter au type de copie"},
  "O-ORTH": {"frequence": 0.9, "gravite": 0.3, "appui": "orthographe (FS) : 577 erreurs sur 6 551 (Dagneaux et al. 1998, tableau 1 (intermédiaires, 6 551 erreurs)) ; 0,62 pour 100 mots (Bestgen, Granger et Thewissen 2012 (ICLE-FR, pour 100 mots))"},
  "O-HOM": {"frequence": 0.4, "gravite": 0.4, "appui": "comptées avec l'orthographe (FS) dans la taxinomie de Louvain"},
  "O-MAJ": {"frequence": 0.5, "gravite": 0.1, "appui": "pas de chiffre ; majuscules des jours, mois et nationalités, transfert du français"},
  "O-PONC": {"frequence": 0.6, "gravite": 0.3, "appui": "ponctuation à la place d'une coordination ou l'inverse (QL) : 0,16 pour 100 mots, trait propre aux francophones (Bestgen, Granger et Thewissen 2012 (ICLE-FR, pour 100 mots))"},
  "T-LIEN": {"frequence": 0.8, "gravite": 0.6, "appui": "connecteurs (LC) : 528 erreurs sur 6 551 (Dagneaux et al. 1998, tableau 1 (intermédiaires, 6 551 erreurs)) ; indeed surutilisé, however, yet, therefore manquants (Granger et Tyson 1996)"},
  "T-REF": {"frequence": 0.4, "gravite": 0.7, "appui": "référence pronominale peu claire (GPU) : 0,10 pour 100 mots (Bestgen, Granger et Thewissen 2012 (ICLE-FR, pour 100 mots))"},
  "T-REP": {"frequence": 0.3, "gravite": 0.2, "appui": "style (S) : 325 erreurs, catégorie plus large que la répétition (Dagneaux et al. 1998, tableau 1 (intermédiaires, 6 551 erreurs))"}
},

"source_frequence": "Valeurs relatives tirées des effectifs publiés pour les apprenants francophones : Dagneaux, Denness et Granger 1998 (tableau 1, 6 551 erreurs d'étudiants intermédiaires) et Bestgen, Granger et Thewissen 2012 (ICLE-FR, fréquences pour 100 mots). Lexique simple = 1 ; ces corpus sont universitaires et argumentatifs : les erreurs de base y sont sous-représentées. Sans chiffre publié, la valeur reste un choix didactique (voir « appui »). À remplacer peu à peu par les copies des élèves.",
"source_gravite": "Choix didactique : gêne pour la compréhension du lecteur.",
"prerequis": [
  {"de": "V-ED",  "vers": "V-T",    "type": "fort",  "raison": "Former le prétérit avant de choisir entre les temps."},
  {"de": "V-ED",  "vers": "V-ASP",  "type": "fort",  "raison": "Have + EN demande le participe passé (EN)."},
  {"de": "V-ED",  "vers": "V-PASS", "type": "fort",  "raison": "Le passif se forme avec le participe passé (EN)."},
  {"de": "V-AUX", "vers": "V-ASP",  "type": "fort",  "raison": "Be et have sont des auxiliaires : questions et négations sans do."},
  {"de": "V-AUX", "vers": "V-PASS", "type": "fort",  "raison": "Le passif repose sur l'auxiliaire be."},
  {"de": "N-NB",  "vers": "V-S",    "type": "fort",  "raison": "Reconnaître un sujet singulier ou pluriel avant d'accorder le verbe."},
  {"de": "N-NB",  "vers": "N-QT",   "type": "fort",  "raison": "much / many, little / few dépendent du dénombrable."},
  {"de": "N-DET", "vers": "N-QT",   "type": "utile", "raison": "Les quantifieurs occupent la place du déterminant."},
  {"de": "V-T",   "vers": "C-IND",  "type": "fort",  "raison": "La concordance des temps suppose le choix des temps."},
  {"de": "V-T",   "vers": "C-COND", "type": "fort",  "raison": "L'hypothèse emploie le prétérit (ED) pour l'irréel."},
  {"de": "V-MOD", "vers": "C-COND", "type": "utile", "raison": "would, could, might dans la principale."},
  {"de": "C-SUB", "vers": "C-COND", "type": "fort",  "raison": "if introduit une subordonnée conjonctive."},
  {"de": "C-SUB", "vers": "C-IND",  "type": "utile", "raison": "Le discours indirect passe par une subordonnée."},
  {"de": "N-PRO", "vers": "C-REL",  "type": "utile", "raison": "who, which, that reprennent un antécédent comme un pronom."},
  {"de": "N-PRO", "vers": "T-REF",  "type": "fort",  "raison": "La reprise d'un référent passe d'abord par les pronoms."},
  {"de": "T-REF", "vers": "T-REP",  "type": "utile", "raison": "Éviter une répétition, c'est reprendre autrement."},
  {"de": "V-GV",  "vers": "V-NF",   "type": "utile", "raison": "La construction du verbe décide de to + BV, -ing ou BV."},
  {"de": "O-ORTH","vers": "O-HOM",  "type": "utile", "raison": "Écrire juste avant de distinguer les mots qui se prononcent pareil."}
],
"source_prerequis": "Choix didactique (proposition) ; arêtes V-AUX → V-PASS, V-AUX → V-ASP, C-SUB → C-COND, C-SUB → C-IND, N-NB → V-S, V-T → C-IND reprises du rapport « Réseaux neuronaux et organisation pondérée » (décembre 2026).",
"doubles_codes": [
  {"paire": ["V-MOD", "V-AUX"], "exemple": "*I haven't to go", "source": "Munro, p. 71-72"},
  {"paire": ["N-ADJ", "S-ORD"], "exemple": "*large two watermelons", "source": "Munro, p. 71-72"},
  {"paire": ["S-ORD", "V-PART"], "exemple": "*Ted gets usually up", "source": "Munro, p. 71-72"},
  {"paire": ["V-S", "V-MOD"], "exemple": "*He cans swim", "source": "convention d'annotation des copies"}
],
"errant": [
  {"etiquette": "VERB:SVA", "codes": ["V-S"], "qualite": "bonne"},
  {"etiquette": "VERB:INFL", "codes": ["V-ED"], "qualite": "bonne"},
  {"etiquette": "VERB:TENSE", "codes": ["V-T", "V-ASP"], "qualite": "ambiguë : ERRANT ne sépare pas le temps de l'aspect"},
  {"etiquette": "VERB:FORM", "codes": ["V-NF", "V-PART", "V-PASS"], "qualite": "partielle : arbitrage humain"},
  {"etiquette": "VERB", "codes": ["V-MOD", "V-AUX", "L-MOT"], "qualite": "mauvaise : pas de catégorie « modal » dans ERRANT"},
  {"etiquette": "DET", "codes": ["N-DET"], "qualite": "bonne"},
  {"etiquette": "NOUN:NUM", "codes": ["N-NB"], "qualite": "bonne"},
  {"etiquette": "NOUN:POSS", "codes": ["N-GEN"], "qualite": "bonne"},
  {"etiquette": "ADJ", "codes": ["N-ADJ"], "qualite": "partielle"},
  {"etiquette": "ADJ:FORM", "codes": ["N-ADJ"], "qualite": "partielle"},
  {"etiquette": "PRON", "codes": ["N-PRO", "T-REF"], "qualite": "partielle : T-REF si l'antécédent est en cause"},
  {"etiquette": "PREP", "codes": ["S-PREP"], "qualite": "bonne"},
  {"etiquette": "WO", "codes": ["S-ORD"], "qualite": "bonne pour la détection ; double code éventuel (N-ADJ/S-ORD, S-ORD/V-PART) à décider"},
  {"etiquette": "CONJ", "codes": ["C-SUB", "T-LIEN"], "qualite": "partielle"},
  {"etiquette": "SPELL", "codes": ["O-ORTH", "O-HOM"], "qualite": "bonne (O-HOM si homophone)"},
  {"etiquette": "ORTH", "codes": ["O-MAJ"], "qualite": "bonne"},
  {"etiquette": "PUNCT", "codes": ["O-PONC"], "qualite": "bonne"},
  {"etiquette": "NOUN", "codes": ["L-MOT", "L-FA", "L-CALQ", "L-REG"], "qualite": "mauvaise : faux ami et calque relèvent d'un diagnostic interlinguistique"},
  {"etiquette": "ADV", "codes": ["L-MOT", "S-ORD"], "qualite": "mauvaise"},
  {"etiquette": "OTHER", "codes": ["L-MOT", "L-CALQ"], "qualite": "mauvaise"}
],
"errant_sans_equivalent": ["C-COND", "C-IND", "C-REL", "T-REP", "V-GV", "N-QT"],
"errant_note": "ERRANT ne détecte rien : il classe les différences entre une phrase et sa correction. La table sert à proposer un code à l'enseignant, qui valide ; elle est à vérifier sur un échantillon de copies.",
"test": {
  "modele": "rasch-a-priori",
  "echelle": {"A1": -2, "A2": -1, "B1": 0, "B2": 1, "C1": 2},
  "seuil_reussi": 0.6931,
  "seuil_en_cours": 0,
  "prior": {"moyenne": 0, "ecart_type": 2},
  "explication": [
    "Chaque question a une difficulté sur une échelle en logits : celle de son palier (A1 = -2 … C1 = 2), plus un ajustement d facultatif propre à la question (shared/diagnostic-donnees.js), en attendant une calibration de Rasch sur des réponses réelles.",
    "Un palier est réussi si l'élève y répond au moins aussi bien qu'un élève qui aurait 2 chances sur 3 de réussir une question de difficulté moyenne du palier. Le seuil est le nombre de bonnes réponses attendu de cet élève sur les questions tirées : 8 sur 12 quand elles ont toutes la difficulté du palier, moins si elles sont plus difficiles, plus si elles sont plus faciles. « En cours » : 1 chance sur 2, soit 6 sur 12.",
    "La position sur l'échelle (θ) est estimée à partir de toutes les réponses du test, avec sa marge d'incertitude (estimation bayésienne, a priori normal centré sur B1, écart-type 2)."
  ]
},
"journal_annotation_schema": {
  "champs": ["copie_id_aleatoire", "niveau", "code", "certitude", "compte", "annotateur"],
  "certitude": ["certaine", "probable", "signalée-non-comptée"],
  "reponses_test": ["id_aleatoire", "palier", "question", "marqueur", "reussite"],
  "note": "Aucun nom, aucune classe, aucun établissement : un identifiant tiré au hasard à chaque export. Les réponses du test s'exportent depuis la page du résultat (fichier CSV), seulement à la demande de l'élève."
}
};
