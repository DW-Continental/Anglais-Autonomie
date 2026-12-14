/* Organisation pondérée du référentiel : poids des marqueurs, graphe de prérequis, doubles codes,
   correspondance avec les étiquettes ERRANT, réglages de la mesure du test diagnostic.
   Chargé avant shared/recommandation.js (et shared/mesure.js sur la page du test).
   Repris dans le référentiel (reference/outils/sections/11_ponderation.py) et contrôlé à chaque build
   (sources-test/coherence.py).
   Tout ce qui suit est du JSON strict (guillemets doubles, pas de virgule finale), pour être relu par Python.

   Valeurs entre 0 et 1. Ce sont des PROPOSITIONS à valider par l'enseignant :
   - frequence : fréquence de l'erreur chez les apprenants francophones, d'après la littérature
     (ordre de grandeur, par paliers de 0,1) ; remplacée peu à peu par la fréquence observée dans les copies ;
   - gravite : gêne pour la compréhension du lecteur (0,1 : se remarque sans gêner ; 0,8 : change le sens) ;
   - prerequis : « fort » = à maîtriser avant ; « utile » = aide, sans bloquer. "de" et "vers" sont des
     codes de marqueur. Aucun verrou : le graphe sert seulement à recommander et à expliquer. */
window.PONDERATION = {
"version": "2026-12-14",
"statut": "proposition à valider par l'enseignant",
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
  "V-S":    {"frequence": 0.7, "gravite": 0.3},
  "V-ED":   {"frequence": 0.5, "gravite": 0.4},
  "V-T":    {"frequence": 0.8, "gravite": 0.8},
  "V-ASP":  {"frequence": 0.6, "gravite": 0.6},
  "V-MOD":  {"frequence": 0.5, "gravite": 0.7},
  "V-GV":   {"frequence": 0.6, "gravite": 0.5},
  "V-AUX":  {"frequence": 0.5, "gravite": 0.5},
  "V-PASS": {"frequence": 0.3, "gravite": 0.6},
  "V-NF":   {"frequence": 0.5, "gravite": 0.5},
  "V-PART": {"frequence": 0.4, "gravite": 0.6},
  "N-DET":  {"frequence": 0.9, "gravite": 0.4},
  "N-NB":   {"frequence": 0.7, "gravite": 0.4},
  "N-GEN":  {"frequence": 0.5, "gravite": 0.5},
  "N-ADJ":  {"frequence": 0.5, "gravite": 0.3},
  "N-PRO":  {"frequence": 0.5, "gravite": 0.6},
  "N-QT":   {"frequence": 0.4, "gravite": 0.4},
  "S-ORD":  {"frequence": 0.7, "gravite": 0.6},
  "S-SUJ":  {"frequence": 0.4, "gravite": 0.5},
  "S-PREP": {"frequence": 0.8, "gravite": 0.5},
  "C-SUB":  {"frequence": 0.3, "gravite": 0.5},
  "C-REL":  {"frequence": 0.4, "gravite": 0.6},
  "C-COND": {"frequence": 0.4, "gravite": 0.7},
  "C-IND":  {"frequence": 0.3, "gravite": 0.5},
  "L-FA":   {"frequence": 0.6, "gravite": 0.8},
  "L-CALQ": {"frequence": 0.7, "gravite": 0.7},
  "L-MOT":  {"frequence": 0.9, "gravite": 0.7},
  "L-REG":  {"frequence": 0.4, "gravite": 0.4},
  "O-ORTH": {"frequence": 0.7, "gravite": 0.3},
  "O-HOM":  {"frequence": 0.4, "gravite": 0.4},
  "O-MAJ":  {"frequence": 0.5, "gravite": 0.1},
  "O-PONC": {"frequence": 0.5, "gravite": 0.3},
  "T-LIEN": {"frequence": 0.5, "gravite": 0.6},
  "T-REF":  {"frequence": 0.3, "gravite": 0.7},
  "T-REP":  {"frequence": 0.4, "gravite": 0.2}
},
"source_frequence": "Ordres de grandeur d'après l'analyse d'erreurs assistée par ordinateur des apprenants francophones (Dagneaux, Denness et Granger 1998 ; Thewissen 2013 ; Garnier 2014 pour la place des adverbes et les noms composés). À confirmer par les copies des élèves (fréquence rapportée au nombre d'occasions quand c'est possible).",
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
