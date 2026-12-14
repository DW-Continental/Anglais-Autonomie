"""Partie rédigée à la main du référentiel : mode d'emploi, positions théoriques, notations,
conventions d'annotation, niveaux CECRL, formats de contenu. Le reste est extrait de l'application."""

TITRE = "Référentiel grammatical de l'application « Grammaire anglaise · Parcours »"
SITE = "https://dw-continental.github.io/Anglais-Autonomie/"
DEPOT = "https://github.com/DW-Continental/Anglais-Autonomie"

# Version du référentiel : à changer à la main à chaque version publiée (le journal des changements
# de la version est dans reference/journal/).
VERSION = '2026-12-14-5'
DATE_VERSION = "2026-12-14"   # date ISO de la version (le champ version peut porter un suffixe : -2…)
VERSION_NOTE = (
    "Cinquième version du 14 décembre 2026 : parcours du test diagnostic et statut des marqueurs. Le test "
    "commence un palier sous l'auto-évaluation ; un palier presque réussi n'arrête plus le test si le palier "
    "suivant est réussi ; un marqueur juste aux seuls paliers passés n'est plus « acquis » mais « acquis "
    "jusqu'en » ce palier ; une erreur au-dessus du niveau atteint ne classe plus un marqueur « à travailler ». "
    "Détail dans le journal des changements."
)

OBJET = (
    "Ce fichier rassemble en un seul endroit tout ce qui définit l'application « Grammaire anglaise · Parcours » "
    "sur le plan grammatical et pédagogique : le cadre théorique et les choix tranchés entre les ouvrages, "
    "la terminologie française et anglaise, les notations, le système des 34 marqueurs d'erreur répartis en "
    "7 domaines, la convention d'annotation des copies, le rattachement aux niveaux du CECRL, les règles "
    "complètes de chaque marqueur, les formats des contenus et l'organisation pondérée (poids, prérequis, mesure du test). Il est autonome : on peut le fournir à une "
    "autre application, à un agent ou à une personne sans fournir l'application elle-même. Tout contenu "
    "produit pour enrichir l'application doit employer ces termes, ces codes et ces niveaux, et respecter "
    "ces positions."
)

CONSIGNES = [
    "Employez exclusivement la terminologie, les notations et les codes de ce référentiel. Quand plusieurs "
    "appellations existent, prenez celle que les fiches désignent comme « employée ici » et donnez au besoin "
    "l'équivalent anglais entre parenthèses ou dans un encadré « Termes anglais ».",
    "Respectez les positions théoriques de la section 2 : elles priment sur ce que disent d'autres "
    "grammaires, sur vos connaissances générales et sur les habitudes des manuels scolaires.",
    "Rattachez chaque erreur, règle, exercice ou leçon à un code de marqueur (section 4) et chaque point "
    "travaillé à un niveau du CECRL (section 5), en reprenant les niveaux indiqués dans les fiches.",
    "Ne créez pas de nouveau code et ne déplacez pas un point d'un marqueur à un autre. Si un besoin n'entre "
    "dans aucun marqueur, signalez-le au lieu d'inventer une catégorie.",
    "Quand une règle de la section 8 vous semble discutable ou incomplète, ne la corrigez pas en silence : "
    "signalez l'écart, citez la source qui vous fait douter et laissez la décision à l'enseignant.",
    "Écrivez pour des lycéens francophones, en vouvoyant, avec des phrases claires et explicites "
    "(section 3). La clarté prime sur la brièveté : une explication peut être longue si elle évite un "
    "malentendu.",
    "Citez vos sources selon les conventions de la bibliographie (section 10) et indiquez la provenance "
    "de tout énoncé (section 6.5).",
]

PUBLIC = [
    "Public : lycéens francophones, de la seconde à la terminale, du niveau A1 au niveau C1 du CECRL, "
    "travaillant le plus souvent en autonomie. L'objectif principal est l'expression écrite : à partir de "
    "leurs erreurs, les élèves reçoivent la règle qui explique l'erreur et des exercices pour progresser.",
    "Langue des explications : le français. Les exemples, phrases et exercices sont en anglais.",
    "Adresse : vouvoiement (« Choisissez un marqueur », « Vous travaillez jusqu'au niveau B1 »).",
    "Ton : bienveillant et neutre. Le test diagnostic « n'est pas une note » et « ne classe personne » ; "
    "les statuts d'un marqueur sont « acquis », « à consolider », « à travailler ».",
    "Style : phrases complètes, claires et explicites, sans sous-entendu. Toute notion technique est "
    "définie à sa première apparition ou renvoie aux Bases de la grammaire (section 7).",
    "Terminologie : termes de la grammaire française d'abord, pour faire le lien avec le cours de français "
    "(nature, fonction, COD, attribut du sujet, groupe nominal…), puis le terme anglais (celui de Munro) "
    "entre parenthèses ou dans un encadré « Termes anglais ».",
    "Quand les ouvrages divergent, on le dit dans un encadré « Deux visions » ou « Autres appellations », "
    "puis on indique le choix fait dans l'outil.",
    "Une règle part de la forme et de la place des mots (test de position) plutôt que du seul sens : "
    "« la définition par le sens ne suffit pas ».",
]

# (à dire, à ne pas dire, justification)
A_DIRE = [
    ("le présent, le prétérit : l'anglais a deux temps grammaticaux",
     "« le futur » ou « le temps futur » comme temps de l'anglais",
     "Le temps se lit sur le premier élément du groupe verbal ; il n'y a que deux temps (Gardelle, Adamczewski)."),
    ("l'expression du futur (will, be going to, Be + ing, présent)",
     "« le futur simple », « le futur proche »",
     "Will est un modal ; on parle des moyens d'exprimer l'avenir."),
    ("would + BV, valeur hypothétique de would",
     "« le conditionnel » comme mode de l'anglais",
     "Gardelle refuse l'étiquette ; Adamczewski montre que would n'est pas seulement un passé. « Conditionnel » "
     "n'est admis que comme repère de traduction vers le français."),
    ("l'hypothèse en if (C-COND)",
     "« les conditionnels 0, 1, 2, 3 » comme catégories",
     "Le marqueur s'intitule « L'hypothèse en if »."),
    ("Have + EN (aspect parfait) ; Have + EN au présent (present perfect)",
     "« passé composé anglais »",
     "Notation énonciative d'Adamczewski ; le terme anglais present perfect peut être donné entre parenthèses."),
    ("prétérit + Have + EN (had + EN)",
     "« plus-que-parfait » comme catégorie de l'anglais",
     "L'anglais n'a pas de plus-que-parfait ; le terme n'est qu'un repère de traduction."),
    ("Be + ing (aspect progressif), forme en -ing",
     "confondre toute forme en -ing avec l'aspect Be + ing",
     "Une forme en -ing seule n'est pas l'aspect Be + ing (Gardelle)."),
    ("les modaux, valeur radicale / valeur épistémique",
     "présenter could, would, should comme « le passé de » can, will, shall",
     "Les fiches ne présentent pas les modaux par paires présent / passé (Adamczewski)."),
    ("base verbale (BV) ; to + BV",
     "« infinitif » sans préciser (on dit base verbale, ou to + BV)",
     "Notation commune à toute l'application."),
    ("groupe verbal = verbe lexical + auxiliaires",
     "inclure les compléments dans le groupe verbal",
     "Le groupe verbal correspond au main verb constituent (MV) de Munro, pas à la verb phrase large de Meyer."),
    ("noyau (= tête, head)", "« mot principal » sans définition", "Terme des fiches ; Gardelle dit « tête »."),
    ("quantifieur (some, any, every, each, all…)",
     "« adjectif indéfini »",
     "Terme de Gardelle et de Sitayeb, retenu par l'outil."),
    ("déterminant possessif (my, your…)",
     "hésiter entre plusieurs étiquettes sans le signaler",
     "Gardelle dit déterminant possessif, Grellet adjectif possessif, Munro possessive pronoun determiner : "
     "l'outil signale la différence dans un encadré « Deux visions »."),
    ('phrase complexe = deux propositions ou plus, conjuguées ou non finies ; un groupe verbal par '
     'proposition (les auxiliaires ne comptent pas à part)',
     '« autant de verbes que de propositions » en comptant les auxiliaires',
     "Choix conforme à Meyer et Munro (non-finite clauses), validé par l'enseignant (voir Divergences)."),
    ("subordonnée nominale (complétive) ; relative nominale pour what, whatever",
     "appeler « relative » une subordonnée en that après know",
     "Voir Divergences, « Phrase et proposition »."),
    ("subjonctif « mandatif » (The doctor insisted that she take a rest)",
     "parler d'un subjonctif anglais étendu",
     "Le subjonctif anglais est très limité."),
]

POSITIONS_SUPPL = [
    "Le temps grammatical n'est pas le temps chronologique : I'm leaving tomorrow est au présent mais "
    "parle de l'avenir.",
    "Chaque auxiliaire impose la forme de l'élément qui le suit : modal → BV ; Have → EN ; Be (aspect) → -ing ; "
    "Be (passif) → EN. Le temps se marque une seule fois, sur le premier élément.",
    "Les verbes d'état peuvent prendre Be + ing pour un comportement passager (You're being silly).",
    "Have + EN au présent avec une date précise : la règle de Munro (« not generally used ») est retenue "
    "pour l'apprentissage, même si Adamczewski signale des emplois avec ago ajouté après coup.",
    "Les pourcentages de probabilité attribués aux modaux (Sitayeb) sont un repère, pas une règle.",
    "La concordance des temps au discours indirect est présentée dans ses deux visions : obligatoire "
    "(grammaire scolaire) ou facultative quand le fait est encore vrai (Munro).",
    "Les prépositions sont présentées dans leurs deux visions : règle logique (Grellet, Sitayeb) ou usage "
    "en partie imprévisible (Munro).",
    "Their au singulier est accepté (Everyone has their book).",
    "These kind of est considéré comme relâché à l'écrit (L-REG) ; formes attendues : this kind of, "
    "these kinds of, people of this kind.",    "Anglais britannique et américain sont admis tous deux, mais une copie s'en tient à une seule variété "
    "(Sitayeb, « Les 10 ennemis de l'angliciste francophone »). Le prétérit américain avec just, already, yet "
    "(Did you eat already?) n'est donc pas une erreur V-T (Swan § 49).",
    "Spiers (1848) sert de comparaison historique : quand il s'écarte de l'usage moderne, l'outil suit les "
    "grammaires modernes.",
]

SOURCES_CADRE = [
    ("Adamczewski et Delmas, Grammaire linguistique de l'anglais",
     "cadre énonciatif : opérations, phases 1 et 2, notation BV, ED, EN, Be + ing, Have + EN, DO, modaux"),
    ("Gardelle et Lacassain-Lagoin, Analyse linguistique de l'anglais",
     "terminologie (tête, déterminant, quantifieur), détermination du nom (Ø, a, the), refus des étiquettes "
     "« conditionnel » et « futur »"),
    ("Munro, Workbook Ling 200", "termes anglais de référence et étiquettes forme : fonction (NP: Subj)"),
    ("Meyer, Introducing English Linguistics", "description linguistique (form / function)"),
    ("Sitayeb, No more mistakes ; Grellet, The Mirrored Image",
     "tradition scolaire française et contrastive ; repris avec les corrections notées dans les Divergences"),
    ("Spiers, Grammaire raisonnée de la langue anglaise (1848)", "comparaison historique, énoncés du domaine public"),
    ("Recherche sur les erreurs des francophones (Granger, Dagneaux et al., Thewissen, Gilquin…)",
     "types d'erreurs attestés"),
    ("Programme d'anglais du lycée (annexe 4) et CECRL (Conseil de l'Europe)", "niveaux et descripteurs"),
]

NOTATIONS = [
    ("BV", "base verbale (infinitif sans to)", "base form"),
    ("to + BV", "infinitif avec to", "to-infinitive"),
    ("ED", "prétérit (forme du passé)", "past tense"),
    ("EN", "participe passé", "past participle"),
    ("-ing", "forme en -ing (participe présent, gérondif)", "-ing form, present participle"),
    ("Be + ing", "aspect progressif (forme continue)", "progressive aspect"),
    ("Have + EN", "aspect parfait (forme parfaite)", "perfective aspect"),
    ("Be + EN", "voix passive", "passive voice"),
    ("(Modal) + (Have + EN) + (Be + ing) + (Be + EN) + VERBE LEXICAL",
     "formule du groupe verbal, éléments facultatifs entre parenthèses, toujours dans cet ordre",
     "main verb constituent (MV)"),
    ("Ø", "article zéro (absence d'article)", "zero article"),
    ("*", "devant un énoncé : énoncé incorrect", "ungrammatical"),
    ("→", "sépare l'énoncé fautif de sa correction", ""),
    ("NP: Subj", "étiquette de Munro : nature (groupe nominal) puis fonction (sujet)", ""),
    ("e.g. :", "introduit un exemple dans les fiches", ""),
    ("[A1] … [C1]", "niveau CECRL d'un exercice ou d'une partie de leçon", "CEFR level"),
    # Ajoutées en version 2026-12-13-2, à la fin pour garder les positions des notations existantes.
    ('Clause: OC',
     "étiquette de Munro pour une proposition (ici non finie) en fonction d'attribut du COD ; Clause: DO, "
     'Clause: Adv… pour les autres fonctions',
     'clause'),
    ('NP: Voc, NP: App',
     "étiquettes de l'outil, sur le modèle de Munro : apostrophe (vocatif), apposition",
     'vocative, appositive'),
]

ANNOTATION = {
    "principe": (
        "Une erreur relevée dans une copie est notée par le code du marqueur qui l'explique. Le code se lit "
        "DOMAINE-POINT : la lettre du domaine (V, N, S, C, L, O, T), un tiret, puis l'abréviation du point "
        "(V-S, N-DET, O-PONC…). Le code renvoie directement à la fiche, à la leçon et aux exercices du marqueur."
    ),
    "regles": [
        "Notation complète : le code du marqueur, dès que l'erreur relève clairement d'un point précis "
        "(V-S, N-DET, C-REL…).",
        "Notation simplifiée : la lettre du domaine seule (V, N, S, C, L, O, T) lorsque l'erreur relève "
        "d'un domaine sans qu'un marqueur précis s'impose, ou lorsque l'annotateur ne veut pas trancher entre "
        "deux marqueurs du même domaine. L'élève est alors renvoyé à l'introduction du domaine (section 8).",
        "Une erreur qui relève de deux marqueurs reçoit le code principal ; le second peut être ajouté "
        "après une barre oblique (V-S/V-MOD), comme le font les corrigés de l'application (« aussi V-MOD »).",
        "Dans le texte de la copie, le code suit le mot ou le groupe fautif, entre crochets : "
        "« She don't [V-S] like it. » La correction, si elle est donnée, suit une flèche.",
        "Pour composer une fiche personnalisée dans l'atelier, on saisit les codes relevés suivis du nombre "
        "d'occurrences, séparés par des virgules : « N-DET 3, V-S 2, S-ORD ». La fiche commence par les "
        "erreurs les plus fréquentes et place le corrigé à la fin.",
        "Rattachements décidés par l'enseignant : la subordonnée complétive se rattache à C-SUB, et aussi à "
        "S-SUJ quand *it* l'annonce (extraposition) ; toute inversion du sujet (y compris *there* + verbe + "
        'sujet réel postposé) relève de S-ORD, partie 4, plus le marqueur du point en jeu.',
        "Doubles codes fréquents, d'après le classement de Munro (p. 71-72) : *I haven't to go → V-MOD/V-AUX "
        "(do-support) ; *large two watermelons → N-ADJ/S-ORD ; *Ted gets usually up → S-ORD/V-PART.",
    ],
}

NIVEAUX = [
    ("A1", "Introductif", "Je peux écrire une carte postale courte et simple, et remplir un formulaire avec mon nom, ma nationalité et mon adresse."),
    ("A2", "Intermédiaire", "Je peux écrire des notes et des messages simples et courts, et une lettre personnelle très simple, par exemple pour remercier quelqu'un."),
    ("B1", "Seuil", "Je peux écrire un texte simple et cohérent sur des sujets familiers ou qui m'intéressent, et une lettre personnelle pour raconter des expériences et des impressions."),
    ("B2", "Avancé", "Je peux écrire des textes clairs et détaillés sur des sujets variés, et un essai qui transmet une information ou expose des arguments pour ou contre une opinion."),
    ("C1", "Autonome", "Je peux écrire un texte clair et bien structuré en développant mon point de vue, traiter un sujet complexe dans un essai ou un rapport, et adapter mon style au lecteur."),
]

NIVEAUX_REGLES = [
    "Chaque point de grammaire est rattaché au niveau où le programme d'anglais du lycée (annexe 4) le "
    "place, de A1 à B2 ; le niveau C1 ajoute les cas fins.",
    "Chaque marqueur porte une étendue de niveaux (par exemple « A1-C1 ») : du niveau où il commence à être "
    "travaillé au niveau de ses cas les plus fins. Chaque partie de leçon porte son propre « Repère CECRL ».",
    "Un exercice porte le niveau du point qu'il travaille, entre crochets ([A1] … [C1]) ; ce niveau est "
    "indicatif.",
    "Test diagnostic : par paliers, de A1 à C1, 12 questions par palier, chaque question rattachée à un "
    "marqueur. Un palier est réussi à partir de 8 bonnes réponses sur 12 ; de 6 à 7, le niveau est « en cours "
    "d'acquisition » : l'élève tente une fois le palier suivant, et s'il le réussit, les deux paliers sont "
    "validés ; sinon le test s'arrête. Le test commence un palier sous l'auto-évaluation (en A1 sans "
    "auto-évaluation) : les paliers plus bas sont validés si ce premier palier est réussi ; sinon le test "
    "redescend palier par palier jusqu'à un palier réussi. Ces seuils valent pour des questions de la difficulté du palier ; "
    "chaque question peut recevoir un ajustement de difficulté, et le seuil suit alors la difficulté des "
    "questions tirées (modèle de Rasch, section 11). Le résultat donne aussi une position sur l'échelle A1-C1 "
    "avec sa marge d'incertitude. Le format reprend les principes du test national Ev@lang (QCM à "
    "quatre propositions, phrases à trou contextualisées, option « Je ne sais pas », résultat sur l'échelle "
    "du CECRL, aucune note).",
    "Statut d'un marqueur après le test : « acquis » si toutes ses questions sont justes et qu'il a été testé "
    "jusqu'à son palier le plus haut dans le test ; « partiel » (acquis jusqu'au dernier palier passé, besoin "
    "d'un marqueur non évalué) s'il est juste mais que le test s'est arrêté avant ; « à consolider » si au "
    "moins la moitié de ses questions sont justes, ou si toutes ses erreurs portent sur des paliers au-dessus "
    "du niveau atteint ; « à travailler » sinon. Les leçons conseillées suivent la priorité de la "
    "section 11 (besoin, fréquence, gravité, écart de niveau, prérequis).",
    "Progression : sont ouverts les marqueurs et les parties de leçon dont le niveau est inférieur ou égal "
    "au niveau atteint + 1 palier. Une leçon s'ouvre dès le niveau le plus bas qu'elle couvre (une leçon "
    "« A1-B2 » s'ouvre en A1). Le meilleur niveau atteint est conservé.",
    "Règles d'analyse de la phrase (section 7, Bases 4 à 6) : un seul niveau, celui où une erreur est "
    'relevée dans une copie. Les structures surtout littéraires, rhétoriques ou figées reçoivent en plus '
    "un niveau de reconnaissance, celui où l'élève doit les identifier dans un texte. « — » en production "
    ": la structure n'est jamais exigée à l'écrit ; dans une copie, elle est signalée sans être comptée "
    "comme erreur (choix de l'enseignant, 13 décembre 2026).",
    "Sources des niveaux : le programme du lycée d'abord ; l'English Grammar Profile (Cambridge) quand le "
    'programme ne nomme pas le point, ou quand il le place plus bas que le niveau où les apprenants le '
    "réussissent selon l'EGP (choix de l'enseignant). Plafond : C1, comme les fiches.",
    "L'auto-évaluation reprend les descripteurs « Écrire » de la grille d'auto-évaluation du CECRL "
    "(tableau ci-dessous).",
]

# Niveaux des règles d'analyse de la phrase (section 5) : (point, renvoi dans le référentiel,
# niveau de production, niveau de reconnaissance ou None s'il ne se distingue pas, appui).
# « — » en production : structure jamais exigée à l'écrit. Validé par l'enseignant le 13 décembre 2026.
REGLES_ANALYSE = [
    ('Compter les propositions, non finies comprises',
     'Bases 6, « Simple ou complexe ? »',
     'B1', None, 'analyse'),
    ('Proposition infinitive',
     'Bases 6, « Les propositions non finies »',
     'A2', None, 'EGP A2'),
    ('Participiale en -ing en tête de phrase',
     'Bases 6, « Les propositions non finies »',
     'B2', None, 'EGP B2 (programme : rien)'),
    ('Participiale en EN en tête de phrase',
     'Bases 6, « Les propositions non finies »',
     'C1', None, 'EGP C1'),
    ('Proposition gérondive',
     'Bases 6, « Les propositions non finies »',
     'B2', None, 'EGP B2 (programme B1+)'),
    ('Proposition absolue (*his voice shaking with anger*)',
     'Bases 6, « Les propositions non finies »',
     '—', 'C1', 'aucune source'),
    ('Ellipses : auxiliaire seul, sujet non répété (le question tag est B1, en V-AUX 3)',
     'Bases 6, « Les ellipses » ; T-REP 3',
     'B2', None, 'EGP A1-B2 ; T-REP 3'),
    ('Discours direct et incise',
     'Bases 6, « Discours direct et incise »',
     'B1', None, 'programme A2+/B1 ; EGP B1'),
    ('Incise inversée (*replied the instructor*)',
     'Bases 6, « Discours direct et incise » ; S-ORD',
     'B2', None, 'EGP B2'),
    ('Extraposition (*It was fortunate that…*)',
     'Bases 6, « Phrase clivée ou extraposition » ; S-SUJ 3',
     'B1', None, 'EGP B1'),
    ('Phrase clivée (*It was on that day that…*)',
     'Bases 6, « Phrase clivée ou extraposition »',
     'C1', 'B2', 'EGP C2, plafonné à C1'),
    ('Apposition',
     'Bases 4, « Apostrophe et apposition »',
     'B1', None, 'EGP B1'),
    ('Apostrophe (vocatif)',
     'Bases 4, « Apostrophe et apposition »',
     '— (virgules : O-PONC, B1)', 'A2', 'aucune source'),
    ('Quantifieur flottant',
     'Bases 4, « Le quantifieur flottant » ; N-QT 4, S-ORD 2',
     'B2', 'B1', 'aucune source'),
    ('*make* / *let* + COD + BV',
     'Bases 6, « Verbe de perception ou causatif + COD + BV ou -ing » ; V-NF 3',
     'B1', None, 'programme B1+ ; EGP B1'),
    ('Verbe de perception + COD + -ing',
     'Bases 6, « Verbe de perception ou causatif + COD + BV ou -ing » ; V-NF 3',
     'B2', None, 'EGP B2'),
    ('Verbe de perception + COD + BV',
     'Bases 6, « Verbe de perception ou causatif + COD + BV ou -ing » ; V-NF 3',
     'C1', None, 'EGP C1'),
    ('Participe adjectival ou passif Be + EN',
     'Bases 5, « Participe adjectival ou passif Be + EN ? »',
     'B1', None, 'analyse'),
    ('DO emphatique',
     'V-AUX 4',
     'B1', None, 'programme B1 ; EGP B1'),
    ('*have to*, *ought to*, *used to*, *had better*, *would rather*',
     "V-MOD, « Compléments d'analyse »",
     'B1', None, 'programme B1+ ; EGP A2-B1'),
    ('*be to*, *need* et *dare* semi-modaux',
     "V-MOD, « Compléments d'analyse »",
     'B2', None, 'EGP B2'),
    ('*could* de capacité passée',
     "V-MOD, « Compléments d'analyse »",
     'B2', None, 'programme B2'),
    ('*should* hypothétique à la 1re personne',
     "V-MOD, « Compléments d'analyse »",
     '—', 'C1', 'aucune source'),
    ("Impératif, *let's*",
     'Bases 6, « Impératif et let »',
     'A2', None, 'EGP A2'),
    ('*let him / her / them* + BV',
     'Bases 6, « Impératif et let »',
     'C1', None, 'EGP C1'),
    ("Génitif d'un nom propre en -s",
     'N-GEN 1',
     'A2', None, 'EGP A2'),
    ('*no* + nom',
     'N-QT 4',
     'A2', None, 'programme A2+ ; EGP A2'),
    ('*there is no* + -ing',
     'N-QT 4 ; Bases 6, « Nom verbal ou proposition gérondive »',
     '—', 'B2', 'aucune source'),
    ('*survey*, faux ami partiel',
     'L-FA 2',
     'B1-B2', None, 'L-FA 2'),
    ('Condition sans *if* (*Had it been…*)',
     'Bases 6, « Inversions littéraires » ; C-COND 4, S-ORD 4',
     'C1', 'B2', 'EGP C1 (programme B1+ / B2)'),
    ('Négation ou restriction en tête (*Never had…*, *nor did he*)',
     'Bases 6, « Inversions littéraires » ; S-ORD 4',
     'C1', 'B2', 'EGP B2-C2 (programme B2)'),
    ("*so* + adjectif en tête, adverbe de lieu ou *there* + verbe d'apparition",
     'Bases 6, « Inversions littéraires » ; S-ORD 4',
     '—', 'C1', 'aucune source'),
    ('*for* = car',
     'Bases 6, « for = car »',
     '— (signalement L-REG)', 'B2', 'aucune source'),
    ('*with* + proposition absolue, absolue sans verbe',
     'Bases 6, « with + proposition absolue ; absolue sans verbe »',
     '—', 'C1', 'aucune source'),
    ('Nom verbal ou proposition gérondive',
     'Bases 6, « Nom verbal ou proposition gérondive »',
     '—', 'B2', 'analyse'),
    ('Relatif Ø, conjonction Ø',
     'Bases 6, « Relatif Ø et conjonction Ø » ; C-REL 2',
     'B1', 'A2', 'EGP A2 ; programme B2 ; C-REL 2'),
    ('Participiale complément du nom',
     'Bases 6, « Proposition participiale complément du nom »',
     'C1', 'B2', 'aucune source'),
    ('*want / ask sb to* + BV, *for sb to* + BV',
     'Bases 6, « Verbe + COD + to + BV ; for + sujet + to + BV » ; V-NF 1',
     'B1', None, 'programme B1 ; EGP B1'),
    ('Conjonction + forme non finie (*after leaving*)',
     'Bases 6, « Conjonction + forme non finie ; as if / as though »',
     'B1', None, 'EGP B1'),
    ('*if / when* + EN, *although* + forme non finie',
     'Bases 6, « Conjonction + forme non finie ; as if / as though »',
     'C1', None, 'EGP C1-C2'),
    ('*as if / as though* + proposition conjuguée',
     'Bases 6, « Conjonction + forme non finie ; as if / as though »',
     'B2', None, 'EGP B1-B2'),
    ('Juxtaposition et parenthèse',
     'Bases 6, « Juxtaposition et parenthèse »',
     'B1', None, 'O-PONC 2'),
    ("Forme non finie composée à l'actif (*having eaten*)",
     'Bases 5, « Les formes non finies composées »',
     'B2', None, 'EGP B2'),
    ('Forme non finie composée au passif (*having been refreshed*)',
     'Bases 5, « Les formes non finies composées »',
     'C1', None, 'EGP C1-C2'),
    ('*as* conjonction de temps ou de cause',
     'Bases 6, « Les emplois de as »',
     'B1', None, 'EGP B1'),
    ('*the same … as* + proposition, *such … as*, *regard … as* (*the same* + nom + *as* : B1, L-CALQ)',
     'Bases 6, « Les emplois de as »',
     'B2', None, 'EGP B2'),
    ('Dialecte et langue populaire écrite',
     'Bases 6, « Dialecte et langue populaire écrite »',
     '— (signalement L-REG)', 'B2', 'aucune source'),
    ('*but* = sauf, *but for*, *cannot but*',
     'Bases 6, « but autre que conjonction »',
     '—', 'B2', 'aucune source'),
]

REGLES_ANALYSE_NOTE = (
    'Les niveaux EGP viennent de la base complète (1 239 points, version publiée sur GitHub par '
    'ninja33/EGP). Présentation de l\'English Grammar Profile et de ses catégories : '
    'https://englishprofile.org/?menu=english-grammar-profile'
)

FORMATS = {
    "fiche": [
        "Une fiche de règle par marqueur (page « Toutes les règles »), dans cet ordre : « La règle. », ce qui "
        "ne marche pas (erreurs typiques, notées avec *), les cas particuliers, un encadré « Autres "
        "appellations » quand les ouvrages divergent, puis « Sources : ».",
        "Chaque domaine s'ouvre par une introduction qui pose la notion générale (groupe verbal, syntagme "
        "nominal, phrase complexe…).",
    ],
    "lecon": [
        "Titre « CODE : intitulé », une phrase d'accroche, « Niveaux CECRL : X-Y ».",
        "Parties numérotées, chacune avec un « Repère CECRL », du plus simple au plus fin.",
        "Encadrés : « Termes anglais » (correspondances français = anglais), « Deux visions » (divergences).",
        "Questions de vérification, liens vers l'atelier, le marqueur et la fiche complète, puis « Sources : ».",
    ],
    "marqueur": [
        "1. Phrases fautives et corrigées (une dizaine), avec la source lorsque l'erreur est attestée.",
        "2. Exercices corrigés, étiquetés « [niveau] type · énoncé → corrigé — explication » ; types : "
        "complétion, orthographe, correction, choix.",
        "3. Questions de vérification.",
        "4. Production écrite.",
    ],
    "atelier": [
        "Exercices par marqueur et par niveau, types : texte à trous, trouver et corriger l'erreur, choix "
        "multiple, mélange ; séries de 5, 8 ou 12 phrases.",
        "Les phrases sont assemblées à partir de modèles et de listes de mots, sans IA ; lexique, registre, "
        "ponctuation et texte puisent dans une banque de phrases rédigées à la main.",
    ],
    "donnees": [
        "Registre (`shared/registre.js`) : une ligne par leçon, `{code, titre, niveau, href}` ; fichier de leçon "
        "nommé `lecon-<domaine>-<point>.html` en minuscules (`lecon-v-s.html`).",
        "Questions de leçon (window.QUIZ) : [énoncé, [propositions], bonne réponse, explication].",
        "Questions des Bases (window.QA, shared/questions.js) : [question, bonne réponse, [deux mauvaises "
        "réponses], explication] ; 60 questions par partie, en 10 séries de 6.",
    ],
    "provenance": [
        ("[cité]", "phrase ou erreur citée telle quelle d'une source protégée (corpus, article, site)",
         "courte citation, source à afficher"),
        ("[domaine public]", "citation de Spiers 1848 ou d'un autre texte libre de droits",
         "libre ; moderniser la graphie"),
        ("[adapté]", "structure d'une phrase source reprise, mots changés",
         "libre, en mentionnant la source d'inspiration"),
        ("[original]", "énoncé écrit pour l'application, éventuellement « sur le modèle » d'un type d'erreur "
         "décrit dans une source nommée", "libre de droits"),
    ],
    "provenance_note": (
        "Les corpus d'erreurs d'apprenants (ICLE, EFCAMDAT, W&I, FCE) sont réservés à la recherche : on peut "
        "s'en inspirer pour le type d'erreur, pas les reproduire. Sources réutilisables sans contrainte forte : "
        "Spiers (1848), Tatoeba (CC BY 2.0 FR), textes eduscol et BO (Licence Ouverte Etalab 2.0)."
    ),
}
