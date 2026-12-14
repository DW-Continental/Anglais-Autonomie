/* Banque de questions du test diagnostic (chargée par diagnostic.html avant shared/diagnostic.js).
   paliers : les 5 niveaux testés. P[palier] : 12 cases par palier ; chaque case regroupe des variantes
   interchangeables (une seule est tirée par passage).
   Une question : id (palier-case-variante, à ne pas réutiliser), m (marqueur), t (phrase, ___ = trou ;
   vide = « choisissez la phrase correcte »), o (options : la bonne réponse EN PREMIER), e (explication),
   d (facultatif : ajustement de difficulté en logits, de -3 à 3 ; 0 = difficulté du palier, voir shared/mesure.js).
   auto : les énoncés d'auto-évaluation. Vérifié par : python3 sources-test/build_lecons.py --verifier */
window.DIAG = {
"paliers": ["A1", "A2", "B1", "B2", "C1"],
"P": {
"A1": [
 [
  {"id": "A1-0-0", "m": "V-S", "t": "My brother ___ football every Saturday.", "o": ["plays", "play", "playing", "is play"], "e": "Sujet à la 3e personne du singulier au présent simple : le verbe prend -s."},
  {"id": "A1-0-1", "m": "V-S", "t": "She ___ in a small flat near the station.", "o": ["lives", "live", "living", "is live"], "e": "Sujet à la 3e personne du singulier au présent simple : le verbe prend -s."},
  {"id": "A1-0-2", "m": "V-S", "t": "Every morning, my dad ___ coffee.", "o": ["drinks", "drink", "drinking", "is drink"], "e": "Sujet à la 3e personne du singulier au présent simple : -s."},
  {"id": "A1-0-3", "m": "V-S", "t": "The shop ___ at nine o'clock.", "o": ["opens", "open", "opening", "opend"], "e": "Sujet singulier (the shop = it) au présent simple : -s."},
  {"id": "A1-0-4", "m": "V-S", "t": "Our teacher ___ very fast.", "o": ["speaks", "speak", "speaking", "is speak"], "e": "Sujet à la 3e personne du singulier au présent simple : -s."}
 ],
 [
  {"id": "A1-1-0", "m": "V-AUX", "t": "___ you like chocolate?", "o": ["Do", "Are", "Does", "Have"], "e": "Question au présent simple avec un verbe lexical : do + sujet + base verbale (does seulement à la 3e personne du singulier)."},
  {"id": "A1-1-1", "m": "V-AUX", "t": "He ___ speak Spanish.", "o": ["doesn't", "don't", "isn't", "not"], "e": "Négation au présent simple, 3e personne du singulier : does not (doesn't) + base verbale."},
  {"id": "A1-1-2", "m": "V-AUX", "t": "___ she live in London?", "o": ["Does", "Do", "Is", "Has"], "e": "Question au présent simple, 3e personne du singulier : does + sujet + base verbale."},
  {"id": "A1-1-3", "m": "V-AUX", "t": "We ___ like horror films.", "o": ["don't", "doesn't", "aren't", "not"], "e": "Négation au présent simple avec we : do not (don't) + base verbale."},
  {"id": "A1-1-4", "m": "V-AUX", "t": "Where ___ your brother work?", "o": ["does", "do", "is", "has"], "e": "Question avec un mot interrogatif : where + does + sujet + base verbale."}
 ],
 [
  {"id": "A1-2-0", "m": "N-DET", "t": "My mother is ___ nurse.", "o": ["a", "Ø (rien)", "the", "an"], "e": "Une profession après be prend l'article a/an ; nurse commence par un son consonne : a."},
  {"id": "A1-2-1", "m": "N-DET", "t": "It takes ___ hour to get there.", "o": ["an", "a", "Ø (rien)", "the"], "e": "hour commence par un h muet, donc par un son voyelle : an."},
  {"id": "A1-2-2", "m": "N-DET", "t": "He is ___ engineer.", "o": ["an", "a", "Ø (rien)", "the"], "e": "Profession : a/an ; engineer commence par un son voyelle : an."},
  {"id": "A1-2-3", "m": "N-DET", "t": "I'd like ___ banana, please.", "o": ["a", "an", "Ø (rien)", "much"], "e": "Nom dénombrable singulier : a/an ; banana commence par un son consonne : a."},
  {"id": "A1-2-4", "m": "N-DET", "t": "She wants to be ___ actress.", "o": ["an", "a", "Ø (rien)", "the"], "e": "Profession : a/an ; actress commence par un son voyelle : an."}
 ],
 [
  {"id": "A1-3-0", "m": "N-NB", "t": "There are three ___ in my family.", "o": ["children", "childs", "child", "childrens"], "e": "child a un pluriel irrégulier : children (jamais de -s en plus)."},
  {"id": "A1-3-1", "m": "N-NB", "t": "The dentist checked all my ___.", "o": ["teeth", "tooths", "tooth", "teeths"], "e": "tooth a un pluriel irrégulier : teeth."},
  {"id": "A1-3-2", "m": "N-NB", "t": "I saw two ___ in the field.", "o": ["sheep", "sheeps", "sheepes", "a sheep"], "e": "sheep ne change pas au pluriel."},
  {"id": "A1-3-3", "m": "N-NB", "t": "Those ___ are playing football.", "o": ["men", "mans", "man", "mens"], "e": "man a un pluriel irrégulier : men."},
  {"id": "A1-3-4", "m": "N-NB", "t": "I walked all day and now my ___ hurt.", "o": ["feet", "foots", "foot", "feets"], "e": "foot a un pluriel irrégulier : feet."}
 ],
 [
  {"id": "A1-4-0", "m": "N-GEN", "t": "This is ___ bike.", "o": ["Tom's", "of Tom", "Toms", "Tom"], "e": "Le possesseur est une personne : génitif 's (Tom's bike)."},
  {"id": "A1-4-1", "m": "N-GEN", "t": "My ___ house is very big.", "o": ["grandmother's", "grandmothers", "grandmother", "of grandmother"], "e": "Génitif 's : le possesseur (my grandmother) + 's + ce qui est possédé."},
  {"id": "A1-4-2", "m": "N-GEN", "t": "Is this ___ phone?", "o": ["Sarah's", "of Sarah", "Sarahs", "Sarah"], "e": "Possesseur humain : génitif 's (Sarah's phone)."},
  {"id": "A1-4-3", "m": "N-GEN", "t": "We went to my ___ house for lunch.", "o": ["uncle's", "uncles", "uncle", "of uncle"], "e": "Génitif 's : my uncle's house."},
  {"id": "A1-4-4", "m": "N-GEN", "t": "The ___ name is Rex.", "o": ["dog's", "dogs", "dog", "of dog"], "e": "Possesseur animal familier : génitif 's."}
 ],
 [
  {"id": "A1-5-0", "m": "N-PRO", "t": "Emma is my friend. I like ___ very much.", "o": ["her", "she", "hers", "him"], "e": "Complément d'objet, féminin : her."},
  {"id": "A1-5-1", "m": "N-PRO", "t": "Paul lost ___ keys yesterday.", "o": ["his", "her", "its", "him"], "e": "Le déterminant possessif s'accorde avec le possesseur (Paul, masculin) : his."},
  {"id": "A1-5-2", "m": "N-PRO", "t": "My parents are great. I love ___.", "o": ["them", "they", "their", "theirs"], "e": "Complément d'objet au pluriel : them."},
  {"id": "A1-5-3", "m": "N-PRO", "t": "This is my sister and this is ___ bedroom.", "o": ["her", "his", "she", "hers"], "e": "Possesseur féminin (my sister) : her."},
  {"id": "A1-5-4", "m": "N-PRO", "t": "Tom and I are friends. ___ go to the same school.", "o": ["We", "Us", "Our", "They"], "e": "Sujet qui inclut je (Tom and I) : we."}
 ],
 [
  {"id": "A1-6-0", "m": "N-ADJ", "t": "She has two ___ cats.", "o": ["black", "blacks", "black's", "the black"], "e": "L'adjectif anglais est invariable : jamais de -s au pluriel."},
  {"id": "A1-6-1", "m": "N-ADJ", "t": "", "o": ["They are very kind people.", "They are very kinds people.", "They are kinds people.", "They are people kinds."], "e": "L'adjectif est invariable et se place devant le nom : kind people."},
  {"id": "A1-6-2", "m": "N-ADJ", "t": "They live in two ___ houses.", "o": ["big", "bigs", "big's", "the big"], "e": "L'adjectif ne prend jamais de -s au pluriel."},
  {"id": "A1-6-3", "m": "N-ADJ", "t": "These are very ___ questions.", "o": ["difficult", "difficults", "the difficult", "more difficults"], "e": "L'adjectif reste invariable : difficult questions."},
  {"id": "A1-6-4", "m": "N-ADJ", "t": "", "o": ["I have three young brothers.", "I have three youngs brothers.", "I have three brothers youngs.", "I have youngs three brothers."], "e": "L'adjectif est invariable et se place devant le nom."}
 ],
 [
  {"id": "A1-7-0", "m": "S-ORD", "t": "", "o": ["I have a red car.", "I have a car red.", "I have red a car.", "I have a cars red."], "e": "L'adjectif épithète se place devant le nom : a red car."},
  {"id": "A1-7-1", "m": "S-ORD", "t": "", "o": ["We live in a big house.", "We live in a house big.", "We live in big a house.", "We live a big in house."], "e": "Ordre du groupe nominal : déterminant + adjectif + nom."},
  {"id": "A1-7-2", "m": "S-ORD", "t": "", "o": ["She has a blue bag.", "She has a bag blue.", "She has blue a bag.", "She a blue bag has."], "e": "Déterminant + adjectif + nom ; le verbe suit le sujet."},
  {"id": "A1-7-3", "m": "S-ORD", "t": "", "o": ["It is a beautiful city.", "It is a city beautiful.", "It is beautiful a city.", "It a beautiful city is."], "e": "L'adjectif épithète se place devant le nom."},
  {"id": "A1-7-4", "m": "S-ORD", "t": "", "o": ["Do you like your new school?", "Do you like your school new?", "Like you your new school?", "Do like you your new school?"], "e": "Question : do + sujet + verbe ; adjectif devant le nom."}
 ],
 [
  {"id": "A1-8-0", "m": "S-SUJ", "t": "___ is raining today.", "o": ["It", "Ø (rien)", "There", "This"], "e": "Une phrase anglaise a toujours un sujet : sujet « vide » it pour la météo."},
  {"id": "A1-8-1", "m": "S-SUJ", "t": "Look! ___ is a dog in the garden.", "o": ["There", "It", "Ø (rien)", "They"], "e": "Pour dire « il y a » : there is / there are."},
  {"id": "A1-8-2", "m": "S-SUJ", "t": "___ is cold today.", "o": ["It", "Ø (rien)", "There", "This"], "e": "Météo : sujet it, jamais de phrase sans sujet."},
  {"id": "A1-8-3", "m": "S-SUJ", "t": "___ are three cats in the house.", "o": ["There", "They", "It", "Ø (rien)"], "e": "« Il y a » au pluriel : there are."},
  {"id": "A1-8-4", "m": "S-SUJ", "t": "What time is it? — ___ is six o'clock.", "o": ["It", "Ø (rien)", "There", "This"], "e": "L'heure : sujet it."}
 ],
 [
  {"id": "A1-9-0", "m": "S-PREP", "t": "My birthday is ___ May.", "o": ["in", "on", "at", "to"], "e": "in devant un mois, une saison, une année."},
  {"id": "A1-9-1", "m": "S-PREP", "t": "The film starts ___ eight o'clock.", "o": ["at", "in", "on", "to"], "e": "at devant une heure précise."},
  {"id": "A1-9-2", "m": "S-PREP", "t": "I was born ___ 2010.", "o": ["in", "on", "at", "to"], "e": "in devant une année."},
  {"id": "A1-9-3", "m": "S-PREP", "t": "See you ___ Monday!", "o": ["on", "in", "at", "to"], "e": "on devant un jour."},
  {"id": "A1-9-4", "m": "S-PREP", "t": "We have lunch ___ noon.", "o": ["at", "in", "on", "to"], "e": "at devant une heure précise (noon, midnight)."}
 ],
 [
  {"id": "A1-10-0", "m": "O-MAJ", "t": "", "o": ["We have English on Monday.", "We have english on monday.", "We have English on monday.", "We have english on Monday."], "e": "Majuscule aux noms de langues et aux jours de la semaine."},
  {"id": "A1-10-1", "m": "O-MAJ", "t": "", "o": ["She is French and lives in Paris.", "She is french and lives in Paris.", "She is French and lives in paris.", "she is French and lives in Paris."], "e": "Majuscule aux adjectifs de nationalité, aux noms de villes et en début de phrase."},
  {"id": "A1-10-2", "m": "O-MAJ", "t": "", "o": ["My best friend is called Lucas.", "my best friend is called Lucas.", "My best friend is called lucas.", "My Best Friend is called lucas."], "e": "Majuscule en début de phrase et aux prénoms seulement."},
  {"id": "A1-10-3", "m": "O-MAJ", "t": "", "o": ["I live in Spain and speak Spanish.", "I live in spain and speak Spanish.", "I live in Spain and speak spanish.", "i live in Spain and speak Spanish."], "e": "Majuscule aux pays, aux langues et au pronom I."},
  {"id": "A1-10-4", "m": "O-MAJ", "t": "", "o": ["Her birthday is in July.", "Her birthday is in july.", "her birthday is in July.", "Her Birthday is in july."], "e": "Majuscule aux mois et en début de phrase."}
 ],
 [
  {"id": "A1-11-0", "m": "L-CALQ", "t": "I ___ fifteen years old.", "o": ["am", "have", "has", "make"], "e": "L'âge se dit avec be : I am fifteen (years old). « J'ai 15 ans » ne se traduit pas mot à mot."},
  {"id": "A1-11-1", "m": "L-CALQ", "t": "I ___ cold. Can you close the window?", "o": ["am", "have", "has", "do"], "e": "« Avoir froid » se dit be cold : I am cold."},
  {"id": "A1-11-2", "m": "L-CALQ", "t": "I ___ hungry. Is there any food?", "o": ["am", "have", "has", "do"], "e": "« Avoir faim » se dit be hungry."},
  {"id": "A1-11-3", "m": "L-CALQ", "t": "My little brother ___ eight.", "o": ["is", "has", "have", "makes"], "e": "L'âge se dit avec be : he is eight."},
  {"id": "A1-11-4", "m": "L-CALQ", "t": "Can I have some water? I ___ thirsty.", "o": ["am", "have", "has", "do"], "e": "« Avoir soif » se dit be thirsty."}
 ]
],
"A2": [
 [
  {"id": "A2-0-0", "m": "V-ED", "t": "Last summer we ___ to Scotland.", "o": ["went", "goed", "go", "have gone"], "e": "go est irrégulier : prétérit went. Avec last summer (moment passé révolu), prétérit."},
  {"id": "A2-0-1", "m": "V-ED", "t": "Yesterday I ___ my bike to school.", "o": ["rode", "rided", "ride", "rid"], "e": "ride est irrégulier : ride, rode, ridden."},
  {"id": "A2-0-2", "m": "V-ED", "t": "We ___ a great film last night.", "o": ["saw", "seed", "see", "have seen"], "e": "see est irrégulier : see, saw, seen. last night : prétérit."},
  {"id": "A2-0-3", "m": "V-ED", "t": "She ___ her keys yesterday.", "o": ["lost", "losed", "lose", "has lost"], "e": "lose est irrégulier : lose, lost, lost."},
  {"id": "A2-0-4", "m": "V-ED", "t": "I ___ a letter to my grandmother last week.", "o": ["wrote", "writed", "write", "written"], "e": "write est irrégulier : write, wrote, written."}
 ],
 [
  {"id": "A2-1-0", "m": "V-T", "t": "When I was a child, I ___ in Lyon.", "o": ["lived", "live", "am living", "have lived"], "e": "Période passée et terminée (when I was a child) : prétérit."},
  {"id": "A2-1-1", "m": "V-T", "t": "Two days ago, she ___ me an email.", "o": ["sent", "sends", "has sent", "is sending"], "e": "ago situe l'action dans le passé révolu : prétérit, jamais have + EN."},
  {"id": "A2-1-2", "m": "V-T", "t": "Last year, we ___ in a big flat.", "o": ["lived", "live", "have lived", "are living"], "e": "last year : période passée et terminée, prétérit."},
  {"id": "A2-1-3", "m": "V-T", "t": "He ___ his leg when he was ten.", "o": ["broke", "breaks", "has broken", "is breaking"], "e": "when he was ten : moment passé révolu, prétérit."},
  {"id": "A2-1-4", "m": "V-T", "t": "In 2019, I ___ to London for the first time.", "o": ["went", "have gone", "go", "am going"], "e": "Date passée : prétérit."}
 ],
 [
  {"id": "A2-2-0", "m": "V-ASP", "t": "Be quiet! The baby ___.", "o": ["is sleeping", "sleeps", "sleep", "sleeping"], "e": "Action en cours au moment où l'on parle : be + -ing."},
  {"id": "A2-2-1", "m": "V-ASP", "t": "Look! It ___ again.", "o": ["is snowing", "snows", "snow", "has snow"], "e": "Look! : on décrit ce qui se passe en ce moment, be + -ing."},
  {"id": "A2-2-2", "m": "V-ASP", "t": "Listen! Someone ___ the piano.", "o": ["is playing", "plays", "play", "playing"], "e": "Listen! : action en cours, be + -ing."},
  {"id": "A2-2-3", "m": "V-ASP", "t": "Where's Dad? — He ___ dinner in the kitchen.", "o": ["is cooking", "cooks", "cook", "cooking"], "e": "Action en cours au moment où l'on parle : be + -ing."},
  {"id": "A2-2-4", "m": "V-ASP", "t": "I can't talk now: I ___ my homework.", "o": ["am doing", "do", "does", "doing"], "e": "Action en cours (now) : be + -ing."}
 ],
 [
  {"id": "A2-3-0", "m": "V-MOD", "t": "You ___ wear a uniform at my school. It's compulsory.", "o": ["must", "must to", "musts", "can to"], "e": "Modal + base verbale, sans to et sans -s."},
  {"id": "A2-3-1", "m": "V-MOD", "t": "She can ___ three languages.", "o": ["speak", "speaks", "to speak", "speaking"], "e": "Après un modal : base verbale seule."},
  {"id": "A2-3-2", "m": "V-MOD", "t": "You ___ smoke in the classroom.", "o": ["mustn't", "don't must", "mustn't to", "not must"], "e": "Interdiction : must not (mustn't) + base verbale, sans do."},
  {"id": "A2-3-3", "m": "V-MOD", "t": "___ I open the window?", "o": ["Can", "Do", "Am", "Must to"], "e": "Demander la permission : can + sujet + base verbale."},
  {"id": "A2-3-4", "m": "V-MOD", "t": "He should ___ more water.", "o": ["drink", "drinks", "to drink", "drinking"], "e": "Après should : base verbale seule."}
 ],
 [
  {"id": "A2-4-0", "m": "V-NF", "t": "I want ___ a new phone.", "o": ["to buy", "buy", "buying", "that I buy"], "e": "want + to + base verbale (jamais want that…)."},
  {"id": "A2-4-1", "m": "V-NF", "t": "He enjoys ___ comics.", "o": ["reading", "to read", "read", "reads"], "e": "enjoy est suivi de la forme en -ing."},
  {"id": "A2-4-2", "m": "V-NF", "t": "I'd like ___ to Japan one day.", "o": ["to go", "go", "going", "that I go"], "e": "would like + to + base verbale."},
  {"id": "A2-4-3", "m": "V-NF", "t": "She hopes ___ the match.", "o": ["to win", "win", "winning", "wins"], "e": "hope + to + base verbale."},
  {"id": "A2-4-4", "m": "V-NF", "t": "Do you mind ___ the door?", "o": ["closing", "to close", "close", "closed"], "e": "mind est suivi de -ing."}
 ],
 [
  {"id": "A2-5-0", "m": "N-QT", "t": "How ___ money do you need?", "o": ["much", "many", "a lot", "few"], "e": "money est indénombrable : much."},
  {"id": "A2-5-1", "m": "N-QT", "t": "There aren't ___ students in the library today.", "o": ["many", "much", "a lot", "little"], "e": "students est un pluriel dénombrable : many."},
  {"id": "A2-5-2", "m": "N-QT", "t": "How ___ brothers have you got?", "o": ["many", "much", "a lot", "little"], "e": "brothers : pluriel dénombrable, many."},
  {"id": "A2-5-3", "m": "N-QT", "t": "There isn't ___ bread left.", "o": ["much", "many", "a lot", "few"], "e": "bread est indénombrable : much."},
  {"id": "A2-5-4", "m": "N-QT", "t": "I don't have ___ time today.", "o": ["much", "many", "a few", "few"], "e": "time (le temps qui passe) est indénombrable : much."}
 ],
 [
  {"id": "A2-6-0", "m": "N-DET", "t": "___ dogs are loyal animals.", "o": ["Ø (rien)", "The", "A", "Much"], "e": "Généralité avec un pluriel : article zéro."},
  {"id": "A2-6-1", "m": "N-DET", "t": "I love ___ music, especially jazz.", "o": ["Ø (rien)", "the", "a", "an"], "e": "La musique en général, nom indénombrable : article zéro."},
  {"id": "A2-6-2", "m": "N-DET", "t": "___ cats like milk.", "o": ["Ø (rien)", "The", "A", "An"], "e": "Généralité avec un pluriel : article zéro."},
  {"id": "A2-6-3", "m": "N-DET", "t": "I don't like ___ coffee.", "o": ["Ø (rien)", "a", "an", "much of"], "e": "Le café en général, indénombrable : article zéro."},
  {"id": "A2-6-4", "m": "N-DET", "t": "___ English is an international language.", "o": ["Ø (rien)", "The", "An", "A"], "e": "Nom de langue : article zéro."}
 ],
 [
  {"id": "A2-7-0", "m": "O-HOM", "t": "The students left ___ bags in the classroom.", "o": ["their", "there", "they're", "the're"], "e": "Possessif : their. there = là ; they're = they are."},
  {"id": "A2-7-1", "m": "O-HOM", "t": "___ going to the cinema tonight.", "o": ["They're", "Their", "There", "Theyre"], "e": "They're = they are (sujet + verbe), avec apostrophe."},
  {"id": "A2-7-2", "m": "O-HOM", "t": "Put the books over ___, on the table.", "o": ["there", "their", "they're", "theyre"], "e": "there = là."},
  {"id": "A2-7-3", "m": "O-HOM", "t": "Is this ___ coat or mine?", "o": ["your", "you're", "yours", "you are"], "e": "Déterminant possessif devant un nom : your. you're = you are."},
  {"id": "A2-7-4", "m": "O-HOM", "t": "___ very kind to help me.", "o": ["You're", "Your", "Yours", "You"], "e": "You're = you are (sujet + verbe)."}
 ],
 [
  {"id": "A2-8-0", "m": "O-ORTH", "t": "Yesterday we ___ at a small hotel.", "o": ["stopped", "stoped", "stopt", "stoppd"], "e": "Verbe court terminé par consonne-voyelle-consonne : on double la consonne (stop → stopped)."},
  {"id": "A2-8-1", "m": "O-ORTH", "t": "She is ___ a letter to her friend.", "o": ["writing", "writting", "writeing", "wrighting"], "e": "write : on supprime le e muet devant -ing, sans doubler le t."},
  {"id": "A2-8-2", "m": "O-ORTH", "t": "They ___ a lot at the party.", "o": ["danced", "dansed", "dancd", "danceed"], "e": "dance se termine par e : on ajoute seulement -d."},
  {"id": "A2-8-3", "m": "O-ORTH", "t": "This box is ___ than that one.", "o": ["heavier", "heavyer", "heavyier", "more heavy"], "e": "Consonne + y : y devient i devant -er (heavy → heavier)."},
  {"id": "A2-8-4", "m": "O-ORTH", "t": "He is ___ in the sea.", "o": ["swimming", "swiming", "swimmming", "swimeing"], "e": "swim : consonne-voyelle-consonne, on double le m (swimming)."}
 ],
 [
  {"id": "A2-9-0", "m": "S-ORD", "t": "", "o": ["She always gets up early.", "She gets always up early.", "Always she get up early.", "She always get up early."], "e": "L'adverbe de fréquence se place devant le verbe lexical (et le verbe garde son -s)."},
  {"id": "A2-9-1", "m": "S-ORD", "t": "", "o": ["I often play tennis with my brother.", "I play often tennis with my brother.", "Often I plays tennis with my brother.", "I often plays tennis with my brother."], "e": "L'adverbe de fréquence se place devant le verbe, jamais entre le verbe et son COD."},
  {"id": "A2-9-2", "m": "S-ORD", "t": "", "o": ["We usually have lunch at school.", "We have usually lunch at school.", "Usually we has lunch at school.", "We usually has lunch at school."], "e": "Adverbe de fréquence devant le verbe lexical ; we have (sans -s)."},
  {"id": "A2-9-3", "m": "S-ORD", "t": "", "o": ["He is never late.", "He is late never.", "Never he is late.", "He never late is."], "e": "Avec be, l'adverbe de fréquence se place après le verbe : he is never late."},
  {"id": "A2-9-4", "m": "S-ORD", "t": "", "o": ["They sometimes watch TV after dinner.", "They watch sometimes TV after dinner.", "They sometimes watches TV after dinner.", "Sometimes they watches TV after dinner."], "e": "Adverbe devant le verbe, jamais entre le verbe et son COD ; they watch (sans -s)."}
 ],
 [
  {"id": "A2-10-0", "m": "T-LIEN", "t": "I was tired, ___ I went to bed early.", "o": ["so", "because", "but", "although"], "e": "so introduit la conséquence."},
  {"id": "A2-10-1", "m": "T-LIEN", "t": "I like this town ___ it is quiet.", "o": ["because", "so", "but", "then"], "e": "because introduit la cause."},
  {"id": "A2-10-2", "m": "T-LIEN", "t": "It was raining, ___ we stayed at home.", "o": ["so", "because", "but", "if"], "e": "so introduit la conséquence."},
  {"id": "A2-10-3", "m": "T-LIEN", "t": "She is tired ___ she worked all day.", "o": ["because", "so", "but", "or"], "e": "because introduit la cause."},
  {"id": "A2-10-4", "m": "T-LIEN", "t": "I like apples, ___ I don't like bananas.", "o": ["but", "because", "so", "then"], "e": "but introduit une opposition."}
 ],
 [
  {"id": "A2-11-0", "m": "L-FA", "t": "I borrowed three books from the ___.", "o": ["library", "bookshop", "librairy", "book store"], "e": "library = bibliothèque (on y emprunte) ; « librairie » se dit bookshop (on y achète)."},
  {"id": "A2-11-1", "m": "L-FA", "t": "My cousin is very ___: she always helps people.", "o": ["nice", "sympathetic", "sympathic", "symphatic"], "e": "« sympathique » se dit nice ou friendly ; sympathetic veut dire compatissant."},
  {"id": "A2-11-2", "m": "L-FA", "t": "I always read on the train. I love ___!", "o": ["reading", "lecture", "lectures", "the lecture"], "e": "« la lecture » se dit reading ; a lecture est un cours magistral ou une conférence."},
  {"id": "A2-11-3", "m": "L-FA", "t": "We had a great ___ at the beach today.", "o": ["day", "journey", "journee", "jour"], "e": "« journée » se dit day ; a journey est un voyage, un trajet."},
  {"id": "A2-11-4", "m": "L-FA", "t": "The shop is on the ___ of the street.", "o": ["corner", "coin", "angle", "conner"], "e": "« le coin de la rue » se dit the corner ; a coin est une pièce de monnaie."}
 ]
],
"B1": [
 [
  {"id": "B1-0-0", "m": "V-ASP", "t": "I ___ here since 2020.", "o": ["have lived", "live", "am living", "lived"], "e": "Action commencée dans le passé et toujours vraie (since) : have + EN."},
  {"id": "B1-0-1", "m": "V-ASP", "t": "We ___ each other for ten years.", "o": ["have known", "know", "are knowing", "knew"], "e": "Bilan d'une situation qui dure jusqu'à maintenant (for) : have + EN. know ne prend pas be + -ing."},
  {"id": "B1-0-2", "m": "V-ASP", "t": "She ___ for this company for five years now.", "o": ["has worked", "works", "is working", "work"], "e": "Durée jusqu'à maintenant (for… now) : have + EN."},
  {"id": "B1-0-3", "m": "V-ASP", "t": "I ___ that film three times.", "o": ["have seen", "see", "am seeing", "has seen"], "e": "Bilan d'expériences jusqu'à maintenant, sans date : have + EN."},
  {"id": "B1-0-4", "m": "V-ASP", "t": "How long ___ English?", "o": ["have you studied", "do you study", "are you studying", "you have studied"], "e": "How long… ? pour une durée qui continue : have + EN, avec inversion."}
 ],
 [
  {"id": "B1-1-0", "m": "V-PASS", "t": "This castle ___ in the 12th century.", "o": ["was built", "built", "is build", "has build"], "e": "Voix passive : be + participe passé (EN) ; date passée, donc was."},
  {"id": "B1-1-1", "m": "V-PASS", "t": "English ___ in many countries.", "o": ["is spoken", "speaks", "is speaking", "spoken"], "e": "Voix passive au présent : is + participe passé."},
  {"id": "B1-1-2", "m": "V-PASS", "t": "The Mona Lisa ___ by Leonardo da Vinci.", "o": ["was painted", "painted", "is paint", "has paint"], "e": "Voix passive au prétérit : was + participe passé (+ by)."},
  {"id": "B1-1-3", "m": "V-PASS", "t": "These cars ___ in Germany.", "o": ["are made", "make", "are making", "made"], "e": "Voix passive au présent : are + participe passé."},
  {"id": "B1-1-4", "m": "V-PASS", "t": "The thief ___ by the police yesterday.", "o": ["was arrested", "arrested", "is arrested", "has arrest"], "e": "Voix passive au prétérit : was + participe passé."}
 ],
 [
  {"id": "B1-2-0", "m": "V-GV", "t": "Can you ___?", "o": ["explain this rule to me", "explain me this rule", "explain this rule me", "explain at me this rule"], "e": "explain se construit avec quelque chose + to + quelqu'un : explain something to somebody."},
  {"id": "B1-2-1", "m": "V-GV", "t": "We ___ the problem in class yesterday.", "o": ["discussed", "discussed about", "discussed of", "discussed on"], "e": "discuss se construit directement, sans préposition : discuss something."},
  {"id": "B1-2-2", "m": "V-GV", "t": "Can you ___ the way to the station?", "o": ["tell me", "say me", "tell to me", "speak me"], "e": "tell + quelqu'un + quelque chose ; say ne prend pas de complément de personne direct."},
  {"id": "B1-2-3", "m": "V-GV", "t": "She ___ the room without knocking.", "o": ["entered", "entered in", "entered into", "entered on"], "e": "enter se construit directement : enter a room."},
  {"id": "B1-2-4", "m": "V-GV", "t": "He ___ the question very quickly.", "o": ["answered", "answered to", "answered at", "answered on"], "e": "answer se construit directement : answer a question."}
 ],
 [
  {"id": "B1-3-0", "m": "V-PART", "t": "I'm ___ my glasses. Have you seen them?", "o": ["looking for", "looking", "looking after", "searching"], "e": "look for = chercher ; look after = s'occuper de."},
  {"id": "B1-3-1", "m": "V-PART", "t": "Who ___ your little sister when your parents are at work?", "o": ["looks after", "looks for", "looks", "looks at"], "e": "look after = s'occuper de, garder."},
  {"id": "B1-3-2", "m": "V-PART", "t": "Please ___ your coat; it's warm in here.", "o": ["take off", "take out", "take on", "take up"], "e": "take off = enlever (un vêtement)."},
  {"id": "B1-3-3", "m": "V-PART", "t": "I ___ at 7 every morning.", "o": ["get up", "get on", "get off", "get out"], "e": "get up = se lever."},
  {"id": "B1-3-4", "m": "V-PART", "t": "Can you ___ the music? I can't hear it.", "o": ["turn up", "turn down", "turn off", "turn over"], "e": "turn up = monter le son ; turn down = le baisser."}
 ],
 [
  {"id": "B1-4-0", "m": "C-REL", "t": "The woman ___ lives next door is a doctor.", "o": ["who", "which", "what", "whose"], "e": "Antécédent humain, pronom relatif sujet : who (ou that)."},
  {"id": "B1-4-1", "m": "C-REL", "t": "The book ___ I'm reading is very good.", "o": ["that", "what", "who", "whose"], "e": "Antécédent non humain : that, which ou rien ; what n'a pas d'antécédent."},
  {"id": "B1-4-2", "m": "C-REL", "t": "I have a friend ___ speaks five languages.", "o": ["who", "which", "what", "whose"], "e": "Antécédent humain, relatif sujet : who."},
  {"id": "B1-4-3", "m": "C-REL", "t": "This is the bike ___ my dad gave me.", "o": ["that", "what", "who", "whose"], "e": "Antécédent non humain, relatif complément : that, which ou rien."},
  {"id": "B1-4-4", "m": "C-REL", "t": "Do you know the girl ___ is talking to Tom?", "o": ["who", "which", "what", "whom"], "e": "Antécédent humain, relatif sujet : who (whom seulement en complément)."}
 ],
 [
  {"id": "B1-5-0", "m": "C-COND", "t": "If it ___ tomorrow, we will stay at home.", "o": ["rains", "will rain", "would rain", "rained"], "e": "Hypothèse réalisable : if + présent, will dans la principale. Pas de will après if."},
  {"id": "B1-5-1", "m": "C-COND", "t": "If you heat ice, it ___.", "o": ["melts", "would melt", "melted", "will melted"], "e": "Vérité générale : if + présent, présent."},
  {"id": "B1-5-2", "m": "C-COND", "t": "If you ___ hard, you will pass.", "o": ["work", "will work", "would work", "worked"], "e": "if + présent, will dans la principale."},
  {"id": "B1-5-3", "m": "C-COND", "t": "If I see him, I ___ him.", "o": ["will tell", "would tell", "told", "will told"], "e": "Hypothèse réalisable : if + présent, will + base verbale."},
  {"id": "B1-5-4", "m": "C-COND", "t": "We'll go to the beach if the weather ___ nice.", "o": ["is", "will be", "would be", "was"], "e": "Pas de will après if : présent."}
 ],
 [
  {"id": "B1-6-0", "m": "C-SUB", "t": "I'll call you when I ___ home.", "o": ["get", "will get", "would get", "got"], "e": "Après when à valeur de temps, on emploie le présent pour parler du futur."},
  {"id": "B1-6-1", "m": "C-SUB", "t": "As soon as she ___, we'll start the meeting.", "o": ["arrives", "will arrive", "arrive", "would arrive"], "e": "Après as soon as, présent pour parler du futur."},
  {"id": "B1-6-2", "m": "C-SUB", "t": "I'll phone you before I ___.", "o": ["leave", "will leave", "would leave", "left"], "e": "Après before à valeur de temps : présent pour le futur."},
  {"id": "B1-6-3", "m": "C-SUB", "t": "When she ___ 18, she will learn to drive.", "o": ["is", "will be", "would be", "was"], "e": "Après when à valeur de temps : présent pour le futur."},
  {"id": "B1-6-4", "m": "C-SUB", "t": "Wait here until I ___ back.", "o": ["come", "will come", "would come", "came"], "e": "Après until : présent pour le futur."}
 ],
 [
  {"id": "B1-7-0", "m": "N-QT", "t": "I have ___ friends in this town, so I feel a bit lonely.", "o": ["few", "a few", "little", "a little"], "e": "few (sans a) = peu, sens négatif, avec un pluriel dénombrable."},
  {"id": "B1-7-1", "m": "N-QT", "t": "There's ___ milk left. Can you buy some?", "o": ["little", "few", "a few", "many"], "e": "milk est indénombrable ; little (sans a) = peu, presque pas."},
  {"id": "B1-7-2", "m": "N-QT", "t": "There are only ___ apples left: let's make a small pie.", "o": ["a few", "a little", "little", "much"], "e": "a few = quelques, avec un pluriel dénombrable."},
  {"id": "B1-7-3", "m": "N-QT", "t": "Can I have ___ sugar in my tea?", "o": ["a little", "a few", "few", "many"], "e": "sugar est indénombrable : a little = un peu."},
  {"id": "B1-7-4", "m": "N-QT", "t": "___ people came to the meeting: the room was almost empty.", "o": ["Few", "A few", "Little", "A little"], "e": "few (sans a) = peu, sens négatif."}
 ],
 [
  {"id": "B1-8-0", "m": "S-PREP", "t": "It depends ___ the weather.", "o": ["on", "of", "from", "to"], "e": "depend on (et non « dépendre de »)."},
  {"id": "B1-8-1", "m": "S-PREP", "t": "She is interested ___ politics.", "o": ["in", "by", "for", "on"], "e": "interested in."},
  {"id": "B1-8-2", "m": "S-PREP", "t": "I'm good ___ maths.", "o": ["at", "in", "on", "for"], "e": "good at."},
  {"id": "B1-8-3", "m": "S-PREP", "t": "She's afraid ___ spiders.", "o": ["of", "from", "by", "for"], "e": "afraid of."},
  {"id": "B1-8-4", "m": "S-PREP", "t": "This book belongs ___ me.", "o": ["to", "at", "of", "with"], "e": "belong to."}
 ],
 [
  {"id": "B1-9-0", "m": "L-FA", "t": "I'm going to ___ an exam tomorrow. I hope I'll pass it!", "o": ["take", "pass", "make", "give"], "e": "« passer un examen » = take an exam ; pass an exam = le réussir."},
  {"id": "B1-9-1", "m": "L-FA", "t": "We ___ the bus for twenty minutes.", "o": ["waited for", "attended", "expected", "waited"], "e": "« attendre » = wait for ; attend veut dire assister à."},
  {"id": "B1-9-2", "m": "L-FA", "t": "We ___ a concert last night; it was great.", "o": ["attended", "assisted", "assisted to", "attended to"], "e": "« assister à » = attend ; assist veut dire aider."},
  {"id": "B1-9-3", "m": "L-FA", "t": "The film was a real ___: I expected much more.", "o": ["disappointment", "deception", "deceiving", "disappoint"], "e": "« déception » = disappointment ; deception veut dire tromperie."},
  {"id": "B1-9-4", "m": "L-FA", "t": "He's very ___: he never does anything silly.", "o": ["sensible", "sensitive", "sensibly", "sensitivity"], "e": "sensible = raisonnable (faux ami de « sensible »)."}
 ],
 [
  {"id": "B1-10-0", "m": "L-REG", "t": "Dans un essai, quelle phrase convient ?", "o": ["Many young people find it hard to get a job.", "Lots of kids can't get a job, you know.", "Loads of young guys don't get jobs.", "Young people, they can't find jobs."], "e": "À l'écrit formel : pas de mots familiers (kids, loads, guys) ni de tournures orales."},
  {"id": "B1-10-1", "m": "L-REG", "t": "Dans une lettre formelle, quelle phrase convient ?", "o": ["I would be grateful if you could send me more information.", "Send me more info, please.", "Gimme more info.", "I want more information now."], "e": "Registre formel : formule de politesse indirecte, pas d'abréviation familière."},
  {"id": "B1-10-2", "m": "L-REG", "t": "Dans un essai, quelle phrase convient ?", "o": ["Moreover, public transport reduces pollution.", "Plus, buses and stuff are way better for the planet.", "And also, like, buses are good.", "Public transport is cool cos it's green."], "e": "Registre écrit : connecteur formel (moreover), pas de mots familiers (stuff, way, cos)."},
  {"id": "B1-10-3", "m": "L-REG", "t": "Dans un message à un professeur, quelle phrase convient ?", "o": ["Could you please tell me when the test will take place?", "Hey, when's the test?", "Tell me when the test is.", "Yo sir, test date?"], "e": "Demande polie et complète : could you please…"},
  {"id": "B1-10-4", "m": "L-REG", "t": "Dans un essai, quelle phrase convient ?", "o": ["Young people should be encouraged to read more.", "Kids gotta read more, for real.", "Young people, they should read more, innit.", "Teens need to read loads more lol."], "e": "Registre écrit : pas d'argot (gotta, innit, loads, lol)."}
 ],
 [
  {"id": "B1-11-0", "m": "O-PONC", "t": "", "o": ["Where do you live?", "Where do you live ?", "Where do you live.", "Where, do you live?"], "e": "En anglais, pas d'espace avant le point d'interrogation."},
  {"id": "B1-11-1", "m": "O-PONC", "t": "", "o": ["I think that he is right.", "I think, that he is right.", "I think that, he is right.", "I think: that he is right."], "e": "Pas de virgule devant ni après that qui introduit une complétive."},
  {"id": "B1-11-2", "m": "O-PONC", "t": "", "o": ["My brother, who lives in Paris, is a cook.", "My brother who lives in Paris, is a cook.", "My brother, who lives in Paris is a cook.", "My brother who, lives in Paris, is a cook."], "e": "Une relative explicative est encadrée par deux virgules."},
  {"id": "B1-11-3", "m": "O-PONC", "t": "", "o": ["Do you like jazz?", "Do you like jazz ?", "Do you like jazz.", "Do, you like jazz?"], "e": "Pas d'espace avant le point d'interrogation en anglais."},
  {"id": "B1-11-4", "m": "O-PONC", "t": "", "o": ["I bought apples, bananas and oranges.", "I bought apples bananas and oranges.", "I bought, apples, bananas and oranges.", "I bought apples, bananas, and, oranges."], "e": "Virgules entre les éléments d'une énumération, pas entre le verbe et son COD."}
 ]
],
"B2": [
 [
  {"id": "B2-0-0", "m": "V-MOD", "t": "You look tired. You ___ to bed earlier last night.", "o": ["should have gone", "should go", "should went", "must go"], "e": "Reproche sur le passé : should have + participe passé."},
  {"id": "B2-0-1", "m": "V-MOD", "t": "He isn't answering. He ___ his phone at home.", "o": ["must have left", "must leave", "must left", "should leave"], "e": "Déduction sur le passé : must have + participe passé."},
  {"id": "B2-0-2", "m": "V-MOD", "t": "The streets are wet. It ___ during the night.", "o": ["must have rained", "must rain", "should rain", "must rained"], "e": "Déduction sur le passé : must have + participe passé."},
  {"id": "B2-0-3", "m": "V-MOD", "t": "I ___ my umbrella: now I'm soaked!", "o": ["should have taken", "should take", "must take", "should took"], "e": "Regret sur le passé : should have + participe passé."},
  {"id": "B2-0-4", "m": "V-MOD", "t": "You ___ told me earlier! I waited for an hour.", "o": ["could have", "can have", "could", "must"], "e": "Reproche sur le passé : could have + participe passé."}
 ],
 [
  {"id": "B2-1-0", "m": "V-NF", "t": "I'm not used to ___ up so early.", "o": ["getting", "get", "got", "have got"], "e": "be used to + -ing (to est ici une préposition) = être habitué à."},
  {"id": "B2-1-1", "m": "V-NF", "t": "I'll never forget ___ the sea for the first time.", "o": ["seeing", "to see", "see", "having see"], "e": "forget + -ing = ne pas oublier un souvenir ; forget to = oublier de faire."},
  {"id": "B2-1-2", "m": "V-NF", "t": "He gave up ___ when he became ill.", "o": ["smoking", "to smoke", "smoke", "smoked"], "e": "give up + -ing = arrêter de faire (comme stop + -ing ; stop to + BV = s'arrêter pour faire)."},
  {"id": "B2-1-3", "m": "V-NF", "t": "Remember ___ the lights before you leave.", "o": ["to switch off", "switching off", "switch off", "switched off"], "e": "remember to = penser à faire (action à venir)."},
  {"id": "B2-1-4", "m": "V-NF", "t": "She's used to ___ in a big city.", "o": ["living", "live", "lived", "have lived"], "e": "be used to + -ing = être habitué à."}
 ],
 [
  {"id": "B2-2-0", "m": "V-ASP", "t": "When we arrived at the cinema, the film ___.", "o": ["had already started", "has already started", "already starts", "is already started"], "e": "Antériorité dans le passé : had + EN."},
  {"id": "B2-2-1", "m": "V-ASP", "t": "She's exhausted: she ___ all day.", "o": ["has been working", "is working", "works", "has work"], "e": "Activité qui a duré jusqu'à maintenant et dont on voit le résultat : have been + -ing."},
  {"id": "B2-2-2", "m": "V-ASP", "t": "By the time we got to the station, the train ___.", "o": ["had left", "has left", "leaves", "is left"], "e": "Antériorité dans le passé : had + EN."},
  {"id": "B2-2-3", "m": "V-ASP", "t": "I'm tired because I ___ for three hours.", "o": ["have been running", "am running", "run", "was run"], "e": "Activité qui a duré jusqu'à maintenant, avec un effet visible : have been + -ing."},
  {"id": "B2-2-4", "m": "V-ASP", "t": "She ___ English for six years before she moved to London.", "o": ["had been studying", "has been studying", "is studying", "studies"], "e": "Activité qui a duré jusqu'à un moment passé : had been + -ing."}
 ],
 [
  {"id": "B2-3-0", "m": "V-AUX", "t": "You don't eat meat, ___?", "o": ["do you", "don't you", "isn't it", "are you"], "e": "Tag : on reprend l'auxiliaire (do) et on inverse la polarité (phrase négative → tag positif)."},
  {"id": "B2-3-1", "m": "V-AUX", "t": "She has never been to Japan, ___?", "o": ["has she", "hasn't she", "does she", "isn't it"], "e": "never rend la phrase négative : tag positif avec l'auxiliaire has."},
  {"id": "B2-3-2", "m": "V-AUX", "t": "He can swim, ___?", "o": ["can't he", "doesn't he", "isn't it", "can he"], "e": "Tag : on reprend le modal (can) et on inverse la polarité."},
  {"id": "B2-3-3", "m": "V-AUX", "t": "Let's go to the cinema, ___?", "o": ["shall we", "don't we", "isn't it", "do we"], "e": "Après let's, le tag est shall we."},
  {"id": "B2-3-4", "m": "V-AUX", "t": "They didn't come, ___?", "o": ["did they", "didn't they", "do they", "weren't they"], "e": "Phrase négative au prétérit : tag positif did they."}
 ],
 [
  {"id": "B2-4-0", "m": "C-COND", "t": "If I ___ about the strike, I would have taken the bus.", "o": ["had known", "knew", "would know", "have known"], "e": "Hypothèse sur le passé (irréel) : if + had + EN, would have + EN."},
  {"id": "B2-4-1", "m": "C-COND", "t": "I ___ you if I had had your number.", "o": ["would have called", "would call", "will call", "had called"], "e": "Irréel du passé : would have + EN dans la principale."},
  {"id": "B2-4-2", "m": "C-COND", "t": "If he ___ harder, he would have passed the exam.", "o": ["had worked", "worked", "would work", "has worked"], "e": "Irréel du passé : if + had + EN."},
  {"id": "B2-4-3", "m": "C-COND", "t": "She would have come if you ___ her.", "o": ["had invited", "invited", "would invite", "have invited"], "e": "Irréel du passé : if + had + EN."},
  {"id": "B2-4-4", "m": "C-COND", "t": "If I were you, I ___ that job.", "o": ["would take", "will take", "would have take", "take"], "e": "Conseil irréel au présent : if I were you, would + base verbale."}
 ],
 [
  {"id": "B2-5-0", "m": "C-IND", "t": "Can you tell me where ___?", "o": ["the station is", "is the station", "the station is it", "is it the station"], "e": "Question indirecte : ordre sujet + verbe, sans inversion."},
  {"id": "B2-5-1", "m": "C-IND", "t": "She asked me what time ___.", "o": ["it was", "was it", "is it", "it is it"], "e": "Question indirecte au discours rapporté : ordre sujet + verbe, et concordance (was)."},
  {"id": "B2-5-2", "m": "C-IND", "t": "Do you know what time ___?", "o": ["the film starts", "does the film start", "starts the film", "the film does start"], "e": "Question indirecte : sujet + verbe, sans do."},
  {"id": "B2-5-3", "m": "C-IND", "t": "I wonder why ___ so angry.", "o": ["she is", "is she", "she is it", "does she"], "e": "Question indirecte : sujet + verbe."},
  {"id": "B2-5-4", "m": "C-IND", "t": "He asked me where ___.", "o": ["I lived", "did I live", "I live did", "do I live"], "e": "Discours rapporté : sujet + verbe, et concordance des temps."}
 ],
 [
  {"id": "B2-6-0", "m": "C-REL", "t": "That's the man ___ car was stolen.", "o": ["whose", "who's", "which", "who"], "e": "whose = dont (possession) ; who's = who is."},
  {"id": "B2-6-1", "m": "C-REL", "t": "This is the house ___ I was born.", "o": ["where", "which", "that", "what"], "e": "Lieu : where (= in which)."},
  {"id": "B2-6-2", "m": "C-REL", "t": "The town ___ I grew up has changed a lot.", "o": ["where", "which", "what", "who"], "e": "Lieu : where (= in which)."},
  {"id": "B2-6-3", "m": "C-REL", "t": "I met a girl ___ father is a famous actor.", "o": ["whose", "who's", "who", "which"], "e": "Possession : whose (son père = whose father)."},
  {"id": "B2-6-4", "m": "C-REL", "t": "The reason ___ I came is to help you.", "o": ["why", "which", "what", "where"], "e": "Après the reason : why."}
 ],
 [
  {"id": "B2-7-0", "m": "S-SUJ", "t": "___ many solutions to this problem.", "o": ["There are", "It exists", "It has", "They are"], "e": "« Il existe / il y a » : there are (et non it exists, calque du français)."},
  {"id": "B2-7-1", "m": "S-SUJ", "t": "___ important to protect the environment.", "o": ["It is", "Is", "There is", "That"], "e": "Sujet apparent it + adjectif + to + base verbale ; le sujet ne peut pas manquer."},
  {"id": "B2-7-2", "m": "S-SUJ", "t": "___ a lot of noise in the street last night.", "o": ["There was", "It was", "It had", "Was"], "e": "« Il y avait » : there was (jamais it had)."},
  {"id": "B2-7-3", "m": "S-SUJ", "t": "___ difficult to learn a new language.", "o": ["It is", "Is", "There is", "This is"], "e": "Sujet apparent it + adjectif + to + base verbale."},
  {"id": "B2-7-4", "m": "S-SUJ", "t": "___ said that the minister will resign.", "o": ["It is", "Is", "There is", "They is"], "e": "Tournure impersonnelle : it is said that…"}
 ],
 [
  {"id": "B2-8-0", "m": "N-DET", "t": "___ life is not always easy.", "o": ["Ø (rien)", "The", "A", "An"], "e": "Notion abstraite prise en général : article zéro."},
  {"id": "B2-8-1", "m": "N-DET", "t": "___ unemployed often feel isolated.", "o": ["The", "Ø (rien)", "A", "An"], "e": "the + adjectif désigne la catégorie de personnes (les chômeurs)."},
  {"id": "B2-8-2", "m": "N-DET", "t": "___ nature is beautiful in spring.", "o": ["Ø (rien)", "The", "A", "An"], "e": "nature au sens général : article zéro."},
  {"id": "B2-8-3", "m": "N-DET", "t": "___ elderly need special care.", "o": ["The", "Ø (rien)", "An", "A"], "e": "the + adjectif = la catégorie de personnes (les personnes âgées)."},
  {"id": "B2-8-4", "m": "N-DET", "t": "I'm interested in ___ history of Ireland.", "o": ["the", "Ø (rien)", "a", "an"], "e": "Histoire précisée (of Ireland) : the."}
 ],
 [
  {"id": "B2-9-0", "m": "N-GEN", "t": "I'd like a ___, please.", "o": ["cup of tea", "tea's cup", "cup of the tea", "tea of cup"], "e": "Contenant + of + contenu : a cup of tea."},
  {"id": "B2-9-1", "m": "N-GEN", "t": "The ___ was very clear.", "o": ["teacher's explanation", "explanation of teacher", "explanation teacher's", "teacher explanation's"], "e": "Possesseur humain : génitif 's devant le nom."},
  {"id": "B2-9-2", "m": "N-GEN", "t": "I'll see you in ___ time.", "o": ["two weeks'", "two week's", "two weeks", "two-weeks"], "e": "Génitif de temps au pluriel : apostrophe après le s (two weeks' time)."},
  {"id": "B2-9-3", "m": "N-GEN", "t": "She bought a ___.", "o": ["bottle of water", "water's bottle", "bottle of the water", "water of bottle"], "e": "Contenant + of + contenu : a bottle of water."},
  {"id": "B2-9-4", "m": "N-GEN", "t": "The ___ toys were everywhere.", "o": ["children's", "childrens'", "childs'", "children"], "e": "Pluriel irrégulier sans s : on ajoute 's (children's)."}
 ],
 [
  {"id": "B2-10-0", "m": "T-LIEN", "t": "___ the rain, we went for a walk.", "o": ["Despite", "Although", "Despite of", "However"], "e": "despite + groupe nominal (jamais despite of) ; although + proposition."},
  {"id": "B2-10-1", "m": "T-LIEN", "t": "The plan was good. ___, it failed.", "o": ["However", "Although", "Despite", "Even"], "e": "however (adverbe, suivi d'une virgule) relie deux phrases ; although introduit une subordonnée."},
  {"id": "B2-10-2", "m": "T-LIEN", "t": "___ he was tired, he finished his homework.", "o": ["Although", "Despite", "However", "In spite of"], "e": "although + proposition ; despite / in spite of + groupe nominal."},
  {"id": "B2-10-3", "m": "T-LIEN", "t": "She is clever. ___, she is very kind.", "o": ["Moreover", "Although", "Despite", "Whereas"], "e": "moreover ajoute un argument et relie deux phrases."},
  {"id": "B2-10-4", "m": "T-LIEN", "t": "I'll go out ___ it rains.", "o": ["even if", "despite", "however", "in spite"], "e": "even if = même si, suivi d'une proposition."}
 ],
 [
  {"id": "B2-11-0", "m": "L-MOT", "t": "He's very ___: he cries at sad films.", "o": ["sensitive", "sensible", "sensibly", "sensitivity"], "e": "sensitive = sensible (émotif) ; sensible = raisonnable."},
  {"id": "B2-11-1", "m": "L-MOT", "t": "Taking a taxi is not very ___; let's take the bus.", "o": ["economical", "economic", "economics", "economy"], "e": "economical = économique (peu coûteux) ; economic = relatif à l'économie."},
  {"id": "B2-11-2", "m": "L-MOT", "t": "The ___ crisis has affected many countries.", "o": ["economic", "economical", "economics", "economist"], "e": "economic = relatif à l'économie ; economical = peu coûteux."},
  {"id": "B2-11-3", "m": "L-MOT", "t": "Please ___ me to call my mother.", "o": ["remind", "remember", "recall", "memorize"], "e": "remind somebody to do = rappeler à quelqu'un de faire."},
  {"id": "B2-11-4", "m": "L-MOT", "t": "Can you ___ me your pen?", "o": ["lend", "borrow", "borrowing", "lent"], "e": "lend = prêter ; borrow = emprunter."}
 ]
],
"C1": [
 [
  {"id": "C1-0-0", "m": "S-ORD", "t": "Not only ___ late, but he also forgot his books.", "o": ["was he", "he was", "he is", "did he be"], "e": "Après une négation en tête de phrase (not only, never…), inversion sujet-auxiliaire."},
  {"id": "C1-0-1", "m": "S-ORD", "t": "Never ___ such a beautiful sunset.", "o": ["have I seen", "I have seen", "I saw", "saw I"], "e": "Never en tête de phrase : inversion auxiliaire + sujet."},
  {"id": "C1-0-2", "m": "S-ORD", "t": "Rarely ___ such a talented student.", "o": ["have I met", "I have met", "I met", "met I"], "e": "Rarely en tête de phrase : inversion auxiliaire + sujet."},
  {"id": "C1-0-3", "m": "S-ORD", "t": "Only then ___ how serious the problem was.", "o": ["did we realise", "we realised", "we did realise", "realised we"], "e": "Only then en tête : inversion avec did."},
  {"id": "C1-0-4", "m": "S-ORD", "t": "Hardly ___ home when it started to rain.", "o": ["had I got", "I had got", "did I got", "I got"], "e": "Hardly… when : inversion avec had."}
 ],
 [
  {"id": "C1-1-0", "m": "C-COND", "t": "If I had studied medicine, I ___ a doctor now.", "o": ["would be", "would have been", "will be", "had been"], "e": "Conditionnel mixte : hypothèse passée (had + EN), conséquence présente (now) : would + base verbale."},
  {"id": "C1-1-1", "m": "C-COND", "t": "If she weren't so shy, she ___ to the party last night.", "o": ["would have come", "would come", "will come", "came"], "e": "Conditionnel mixte : trait permanent (weren't), conséquence passée (last night) : would have + EN."},
  {"id": "C1-1-2", "m": "C-COND", "t": "If he had taken the job, he ___ in Paris now.", "o": ["would be living", "would have lived", "will live", "had lived"], "e": "Conditionnel mixte : conséquence présente (now) d'une condition passée."},
  {"id": "C1-1-3", "m": "C-COND", "t": "___ you need any help, just call me.", "o": ["Should", "Would", "If would", "Had"], "e": "Should + sujet en tête = if you need (registre soutenu)."},
  {"id": "C1-1-4", "m": "C-COND", "t": "___ I known, I would have helped you.", "o": ["Had", "If", "Should", "Would"], "e": "Had + sujet + EN en tête = if I had known."}
 ],
 [
  {"id": "C1-2-0", "m": "V-MOD", "t": "You ___ brought food: there was plenty at the party. But thanks anyway!", "o": ["needn't have", "mustn't have", "shouldn't", "didn't need"], "e": "needn't have + EN : l'action a été faite mais n'était pas nécessaire."},
  {"id": "C1-2-1", "m": "V-MOD", "t": "She ___ the message; otherwise she would have answered.", "o": ["can't have received", "mustn't have received", "can't receive", "needn't have received"], "e": "Déduction négative sur le passé : can't have + EN. En anglais britannique, mustn't have n'exprime pas la déduction (l'américain emploie parfois must not have)."},
  {"id": "C1-2-2", "m": "V-MOD", "t": "He ___ have been at the party: he was in London that night.", "o": ["can't", "mustn't", "needn't", "shouldn't"], "e": "Déduction négative sur le passé : can't have + EN."},
  {"id": "C1-2-3", "m": "V-MOD", "t": "She ___ have missed the train: she left very early.", "o": ["can't", "mustn't", "needn't", "oughtn't to"], "e": "Déduction négative sur le passé : can't have + EN."},
  {"id": "C1-2-4", "m": "V-MOD", "t": "You ___ have told me! I would have helped you.", "o": ["could", "can", "must", "need"], "e": "Reproche sur le passé : could have + EN."}
 ],
 [
  {"id": "C1-3-0", "m": "V-T", "t": "It's high time we ___.", "o": ["left", "leave", "will leave", "have left"], "e": "It's (high) time + sujet + prétérit (valeur d'irréel)."},
  {"id": "C1-3-1", "m": "V-T", "t": "I wish I ___ more time to read.", "o": ["had", "have", "will have", "would had"], "e": "wish + prétérit pour un souhait irréel dans le présent."},
  {"id": "C1-3-2", "m": "V-T", "t": "I'd rather you ___ smoke in here.", "o": ["didn't", "don't", "won't", "wouldn't"], "e": "would rather + sujet + prétérit (valeur d'irréel)."},
  {"id": "C1-3-3", "m": "V-T", "t": "If only I ___ harder last year!", "o": ["had worked", "worked", "would work", "have worked"], "e": "Regret sur le passé : if only + had + EN."},
  {"id": "C1-3-4", "m": "V-T", "t": "Suppose you ___ the lottery: what would you do?", "o": ["won", "win", "will win", "had win"], "e": "suppose + prétérit pour une hypothèse irréelle."}
 ],
 [
  {"id": "C1-4-0", "m": "V-PASS", "t": "I didn't cut it myself: I ___ at the hairdresser's.", "o": ["had my hair cut", "cut my hair", "had cut my hair", "made my hair cut"], "e": "Faire faire quelque chose par quelqu'un : have + objet + participe passé."},
  {"id": "C1-4-1", "m": "V-PASS", "t": "The castle ___ to be haunted.", "o": ["is said", "says", "is saying", "said"], "e": "Passif impersonnel : be said to + base verbale (on dit que…)."},
  {"id": "C1-4-2", "m": "V-PASS", "t": "My car ___ at the moment, so I'm taking the bus.", "o": ["is being repaired", "is repairing", "is repaired", "has been repairing"], "e": "Passif en cours : is being + participe passé."},
  {"id": "C1-4-3", "m": "V-PASS", "t": "She is believed ___ the country.", "o": ["to have left", "having left", "that she left", "to has left"], "e": "Passif impersonnel au passé : be believed to have + EN."},
  {"id": "C1-4-4", "m": "V-PASS", "t": "We got our house ___ last summer.", "o": ["painted", "paint", "to paint", "painting"], "e": "get + objet + participe passé = faire faire."}
 ],
 [
  {"id": "C1-5-0", "m": "V-NF", "t": "I look forward to ___ from you.", "o": ["hearing", "hear", "heard", "be hearing"], "e": "look forward to : to est une préposition, donc -ing."},
  {"id": "C1-5-1", "m": "V-NF", "t": "She objected to ___ like a child.", "o": ["being treated", "be treated", "treat", "treated"], "e": "object to + -ing ; ici au passif : being + participe passé."},
  {"id": "C1-5-2", "m": "V-NF", "t": "I'm considering ___ abroad next year.", "o": ["studying", "to study", "study", "studied"], "e": "consider + -ing."},
  {"id": "C1-5-3", "m": "V-NF", "t": "He admitted ___ the money.", "o": ["taking", "to take", "take", "to taking"], "e": "admit + -ing."},
  {"id": "C1-5-4", "m": "V-NF", "t": "There's no point ___ about it now.", "o": ["in worrying", "to worry", "worry", "worrying of"], "e": "there's no point in + -ing."}
 ],
 [
  {"id": "C1-6-0", "m": "C-REL", "t": "He passed all his exams, ___ surprised everyone.", "o": ["which", "what", "that", "who"], "e": "which (après une virgule) reprend toute la proposition précédente."},
  {"id": "C1-6-1", "m": "C-REL", "t": "My brother, ___ lives in Canada, is coming next week.", "o": ["who", "that", "which", "whom"], "e": "Relative explicative (entre virgules) : jamais that ; antécédent humain sujet : who."},
  {"id": "C1-6-2", "m": "C-REL", "t": "She gave me two books, neither of ___ I have read.", "o": ["which", "them", "whom", "what"], "e": "Après une préposition, antécédent non humain : which."},
  {"id": "C1-6-3", "m": "C-REL", "t": "The people with ___ I work are very friendly.", "o": ["whom", "who", "that", "which"], "e": "Préposition + relatif, antécédent humain : whom."},
  {"id": "C1-6-4", "m": "C-REL", "t": "He didn't apologise, ___ made me angry.", "o": ["which", "what", "that", "it"], "e": "which reprend toute la proposition précédente."}
 ],
 [
  {"id": "C1-7-0", "m": "O-PONC", "t": "", "o": ["It was late, so we went home.", "It was late, we went home.", "It was late we went home.", "It was late, therefore we went home."], "e": "Une virgule seule ne relie pas deux propositions indépendantes : il faut une conjonction (so) ou un point-virgule."},
  {"id": "C1-7-1", "m": "O-PONC", "t": "", "o": ["The results were good; however, there is room for improvement.", "The results were good, however there is room for improvement.", "The results were good however, there is room for improvement.", "The results were good. However there, is room for improvement."], "e": "however relie deux propositions : point-virgule (ou point) avant, virgule après."},
  {"id": "C1-7-2", "m": "O-PONC", "t": "", "o": ["I love London; it is full of life.", "I love London, it is full of life.", "I love London it is full of life.", "I love London; It is full of life."], "e": "Deux propositions indépendantes : point-virgule (sans majuscule après) ou point, jamais une virgule seule."},
  {"id": "C1-7-3", "m": "O-PONC", "t": "", "o": ["However hard I try, I can't understand it.", "However, hard I try, I can't understand it.", "However hard I try I, can't understand it.", "However hard, I try, I can't understand it."], "e": "However hard… (= si dur que) n'est pas suivi d'une virgule ; la virgule sépare la subordonnée de la principale."},
  {"id": "C1-7-4", "m": "O-PONC", "t": "", "o": ["The company's profits rose sharply.", "The companies profits rose sharply.", "The company's profit's rose sharply.", "The companys' profits rose sharply."], "e": "Apostrophe du génitif singulier : company's ; jamais d'apostrophe pour un simple pluriel."}
 ],
 [
  {"id": "C1-8-0", "m": "T-REF", "t": "Many students work while studying. ___ can affect their results.", "o": ["This", "What", "Which", "That's"], "e": "this reprend clairement toute l'idée précédente ; which ou what créeraient une phrase incomplète."},
  {"id": "C1-8-1", "m": "T-REF", "t": "The government raised taxes and cut spending. ___ led to protests. (reprise la plus claire)", "o": ["These measures", "It", "They", "Which"], "e": "Un groupe nominal de reprise (these measures) évite l'ambiguïté de it ou they (le gouvernement ? les impôts ?)."},
  {"id": "C1-8-2", "m": "T-REF", "t": "Prices went up by 20%. ___ surprised many economists.", "o": ["This rise", "It's", "Which", "These"], "e": "Un groupe nominal de reprise (this rise) reprend clairement l'idée."},
  {"id": "C1-8-3", "m": "T-REF", "t": "The museum was closed, ___ was disappointing.", "o": ["which", "what", "this", "it"], "e": "Après une virgule, which reprend la proposition ; this ou it créeraient deux phrases soudées par une virgule."},
  {"id": "C1-8-4", "m": "T-REF", "t": "Pollution and noise are major problems in cities. ___ affect people's health.", "o": ["Both", "It", "This", "Which"], "e": "Reprise de deux éléments : both (pluriel, accord avec affect)."}
 ],
 [
  {"id": "C1-9-0", "m": "T-REP", "t": "Ana wanted to help, and so ___ her brother.", "o": ["did", "helped", "wanted", "was"], "e": "so + auxiliaire + sujet évite de répéter le verbe : and so did her brother."},
  {"id": "C1-9-1", "m": "T-REP", "t": "Some critics praised the film; ___ criticised it harshly.", "o": ["others", "other", "another", "the other"], "e": "others (pronom) évite de répéter critics ; other seul est un adjectif."},
  {"id": "C1-9-2", "m": "T-REP", "t": "I asked him to help, but he refused to ___.", "o": ["do so", "do it so", "make so", "do that so"], "e": "do so reprend l'action sans la répéter."},
  {"id": "C1-9-3", "m": "T-REP", "t": "She doesn't like coffee, and ___ do I.", "o": ["neither", "so", "either", "nor I"], "e": "Reprise négative : neither + auxiliaire + sujet."},
  {"id": "C1-9-4", "m": "T-REP", "t": "The climate of Spain is warmer than ___ of England.", "o": ["that", "the", "it", "this"], "e": "that of reprend un nom singulier déjà cité (the climate)."}
 ],
 [
  {"id": "C1-10-0", "m": "L-REG", "t": "Dans un essai, quelle phrase convient ?", "o": ["Numerous studies have shown that sleep affects memory.", "Loads of studies show sleep's kinda important for memory.", "Like, studies show sleep matters for memory.", "Studies show sleep is super important for memory."], "e": "Registre soutenu : vocabulaire précis (numerous, affects), pas de marques orales (kinda, like, super)."},
  {"id": "C1-10-1", "m": "L-REG", "t": "Dans un essai, quelle phrase convient ?", "o": ["It could be argued that social media has changed the way we communicate.", "I reckon social media's changed how we talk.", "Social media totally changed everything, right?", "Obviously social media changed stuff."], "e": "Registre soutenu : formulation nuancée (it could be argued), pas de mots familiers (reckon, stuff, totally)."},
  {"id": "C1-10-2", "m": "L-REG", "t": "Dans une conclusion, quelle phrase convient ?", "o": ["In conclusion, the benefits clearly outweigh the drawbacks.", "So yeah, it's got more pros than cons.", "To sum up, it's like, way better.", "Basically, good stuff beats bad stuff."], "e": "Registre soutenu : connecteur de conclusion et vocabulaire précis (outweigh, drawbacks)."},
  {"id": "C1-10-3", "m": "L-REG", "t": "Dans un rapport, quelle phrase convient ?", "o": ["The findings suggest that further research is needed.", "The results kinda show we need more research.", "We need loads more research, obviously.", "Research? Need more of it, for sure."], "e": "Registre soutenu : formulation prudente (suggest) et précise (further research)."},
  {"id": "C1-10-4", "m": "L-REG", "t": "Dans un essai, quelle phrase convient ?", "o": ["This issue deserves careful consideration.", "This thing's worth thinking about, I guess.", "We should totally think about this stuff.", "It's a big deal, you know."], "e": "Registre soutenu : pas de mots vagues ou familiers (thing, stuff, totally, you know)."}
 ],
 [
  {"id": "C1-11-0", "m": "N-QT", "t": "There were ___ candidates than expected this year.", "o": ["fewer", "less", "lesser", "little"], "e": "Avec un nom dénombrable pluriel, l'usage soigné demande fewer (less avec un indénombrable)."},
  {"id": "C1-11-1", "m": "N-QT", "t": "___ of the two proposals was accepted.", "o": ["Neither", "None", "No one", "Nor"], "e": "Pour deux éléments : neither (none pour trois ou plus)."},
  {"id": "C1-11-2", "m": "N-QT", "t": "___ student has to bring a dictionary.", "o": ["Each", "All", "Every of", "Both"], "e": "each + nom singulier ; all et both demandent un pluriel."},
  {"id": "C1-11-3", "m": "N-QT", "t": "We have ___ information about the accident.", "o": ["little", "few", "a few", "fewer"], "e": "information est indénombrable : little."},
  {"id": "C1-11-4", "m": "N-QT", "t": "There is ___ evidence to support this theory.", "o": ["no", "none", "not", "any"], "e": "no + nom (= pas de) ; none s'emploie seul."}
 ]
]
},
"auto": [
 {"n": "A1", "d": "Je peux écrire une carte postale courte et simple, et remplir un formulaire avec mon nom, ma nationalité et mon adresse."},
 {"n": "A2", "d": "Je peux écrire des notes et des messages simples et courts, et une lettre personnelle très simple, par exemple pour remercier quelqu'un."},
 {"n": "B1", "d": "Je peux écrire un texte simple et cohérent sur des sujets familiers ou qui m'intéressent, et une lettre personnelle pour raconter des expériences et des impressions."},
 {"n": "B2", "d": "Je peux écrire des textes clairs et détaillés sur des sujets variés, et un essai qui transmet une information ou expose des arguments pour ou contre une opinion."},
 {"n": "C1", "d": "Je peux écrire un texte clair et bien structuré en développant mon point de vue, traiter un sujet complexe dans un essai ou un rapport, et adapter mon style au lecteur."}
]
};
