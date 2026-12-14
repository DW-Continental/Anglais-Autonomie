/* S'entraîner : la règle courte de chaque marqueur (R) et les domaines (G).
   Utilisé par l'interface de l'atelier (shared/atelier.js) et contrôlé par sources-test/coherence.py. */
(function (g) {
const A = g.ATELIER = g.ATELIER || {};
const R={
"V-S":["Le -s de la 3e personne","Au présent, -s avec he, she, it ou un nom singulier. Jamais après un modal, après to, ni après does/did."],
"V-ED":["Prétérit et participe passé","Réguliers en -ed ; irréguliers à connaître (drink, drank, drunk). Le prétérit sans auxiliaire, le participe passé après have ou be."],
"V-T":["Temps mal choisi","Présent : vérités, habitudes. Prétérit : fait coupé du présent, souvent daté. Present perfect (have + EN) : bilan au présent, jamais avec une date passée précise ; for/since pour ce qui dure encore."],
"V-ASP":["Aspect","Be + ing : on se place à l'intérieur de l'action, déjà engagée. Have + EN : bilan depuis un moment repère. Know, believe, understand refusent Be + ing, sauf effet de sens (You're being silly : comportement passager)."],
"V-MOD":["Modaux","Modal + base verbale : pas de -s, pas de to, pas de do. Must au négatif épistémique devient can't ; mustn't = interdiction, don't have to = pas nécessaire. Regard sur le passé : should have + EN (regret), needn't have + EN (fait inutilement)."],
"V-GV":["Construction du verbe","Le temps se marque une seule fois, sur le premier élément. Modal → base verbale, have → EN, be → -ing. Compléments : discuss / enter / answer + COD sans préposition ; explain / describe / suggest something to someone (jamais *explain me) ; tell someone, say something (to someone)."],
"V-AUX":["DO et les auxiliaires","Négation et question : auxiliaire obligatoire, do/does/did s'il n'y en a pas. Question : auxiliaire avant le sujet."],
"V-PASS":["Voix passive","Be + EN, le temps se lit sur be. L'objet devient le point de départ de la phrase."],
"V-NF":["Formes non finies","want/hope/decide + to ; enjoy/avoid/mind + -ing ; make/let + base verbale ; want someone to do ; to préposition + -ing (look forward to, be used to). stop/remember + to : action visée ; + -ing : action déjà réalisée."],
"V-PART":["Verbes à particule","Avec un pronom, le pronom se place entre le verbe et la particule : call her up."],
"N-DET":["Articles et déterminants","Ø : la notion en général (indénombrable ou pluriel). a/an : un élément extrait, selon le son. the : élément identifié. Un dénombrable singulier ne reste jamais seul."],
"N-NB":["Dénombrable ou indénombrable","information, advice, furniture, luck, software : jamais de -s ni de a. On isole avec a piece of."],
"N-GEN":["Génitif","'s au singulier, s' au pluriel régulier ; surtout pour un être animé, une durée, une institution. Nom composé : le premier nom reste au singulier (a shoe shop, a toothbrush)."],
"N-ADJ":["Adjectif","Avant le nom, invariable. Nombre avant adjectif. Une syllabe : -er/-est ; deux syllabes en -y : -ier/-iest (happier) ; autres adjectifs de deux syllabes et trois et plus : more/most (more careful, more beautiful). fewer + dénombrable, less + indénombrable. The + adjectif (the rich) : invariable."],
"N-PRO":["Pronoms","my (déterminant) / mine (pronom). Le possessif s'accorde avec le possesseur (Mary and her brother). who pour les personnes, which pour les choses."],
"N-QT":["Quantifieurs","many/few avec dénombrables, much/little avec indénombrables. some pose l'existence, any parcourt toutes les possibilités. every/each + singulier. few/little : peu (insuffisant) ; a few/a little : quelques-uns, un peu."],
"S-ORD":["Ordre des mots","Sujet + verbe + complément, sans adverbe entre verbe et objet. Adverbe de fréquence avant le verbe lexical, après be. Pas d'inversion dans une question indirecte. Adverbe restrictif en tête (never, rarely, not only, no sooner) : inversion auxiliaire + sujet."],
"S-SUJ":["Sujet manquant","Toute proposition a un sujet : it is important…, there is/are…"],
"S-PREP":["Prépositions","at + heure, on + jour/date, in + mois/année ; for + durée, since + point de départ, ago après la durée."],
"C-SUB":["Subordonnées","Pas de will après when, as soon as, until pour le futur. although + proposition, despite + nom. Après essential, vital, insist that : subjonctif (base verbale) ou should."],
"C-REL":["Relatives","who (personnes), which (choses), that (déterminative seulement), whose (possession). Non déterminative entre virgules, sans that. everything that, pas everything what. Après une préposition : whom/which, jamais that (in which, two of whom)."],
"C-COND":["Hypothèse en if","if + présent → will ; if + prétérit → would ; if + had + EN → would have + EN. Jamais will ou would après if. Sans if : Had I known… Hypothèse mixte : if + had + EN, would + base verbale."],
"C-IND":["Discours indirect","Recul des temps après un verbe au passé ; question indirecte sans inversion ; tell + personne, say sans personne."],
"L-FA":["Faux amis","actually = en fait, eventually = finalement, library = bibliothèque, delay = retard, sensible = raisonnable."],
"L-CALQ":["Calques","I am 16, I miss it, I have lived here since 2020 : ne pas traduire mot à mot."],
"L-MOT":["Mot impropre, collocation","make a mistake, do sport, heavy rain : apprendre les mots avec leurs voisins."],
"L-REG":["Registre","Pas de contractions ni de mots familiers dans un écrit formel ; this kind of plutôt que these kind of."],
"O-ORTH":["Orthographe","Consonne doublée (stopped), -y → -ies/-ied, suffixe -ful."],
"O-HOM":["Homophones","their/there/they're, its/it's, your/you're, to/too/two."],
"O-MAJ":["Majuscules","Jours, mois, nationalités, langues et I prennent une majuscule."],
"O-PONC":["Ponctuation","Deux phrases complètes ne se relient pas par une virgule ; point décimal (29.1%)."],
"T-LIEN":["Connecteurs","Le connecteur doit marquer un rapport réel entre les idées ; on the other hand."],
"T-REF":["Référence","Un pronom doit renvoyer clairement à un seul antécédent."],
"T-REP":["Répétition","Varier par un pronom, un synonyme, one/ones ou l'ellipse quand la répétition alourdit."]};
const G=[["V","Domaine verbal"],["N","Domaine nominal"],["S","Syntaxe"],["C","Phrase complexe"],["L","Lexique"],["O","Orthographe"],["T","Texte"]];
A.R = R; A.G = G;
})(typeof window !== "undefined" ? window : globalThis);
