# Référentiel grammatical de l'application « Grammaire anglaise · Parcours »

Version 2026-12-14-5, construite à partir de l'application (dernière modification des pages : 8e09d1d 2026-12-14). Cinquième version du 14 décembre 2026 : parcours du test diagnostic et statut des marqueurs. Le test commence un palier sous l'auto-évaluation ; un palier presque réussi n'arrête plus le test si le palier suivant est réussi ; un marqueur juste aux seuls paliers passés n'est plus « acquis » mais « acquis jusqu'en » ce palier ; une erreur au-dessus du niveau atteint ne classe plus un marqueur « à travailler ». Détail dans le journal des changements.  
Application : https://dw-continental.github.io/Anglais-Autonomie/  
Ce fichier : https://raw.githubusercontent.com/DW-Continental/Anglais-Autonomie/main/reference/referentiel-grammaire-anglaise.md  
Version JSON : https://raw.githubusercontent.com/DW-Continental/Anglais-Autonomie/main/reference/referentiel-grammaire-anglaise.json

Ce fichier rassemble en un seul endroit tout ce qui définit l'application « Grammaire anglaise · Parcours » sur le plan grammatical et pédagogique : le cadre théorique et les choix tranchés entre les ouvrages, la terminologie française et anglaise, les notations, le système des 34 marqueurs d'erreur répartis en 7 domaines, la convention d'annotation des copies, le rattachement aux niveaux du CECRL, les règles complètes de chaque marqueur, les formats des contenus et l'organisation pondérée (poids, prérequis, mesure du test). Il est autonome : on peut le fournir à une autre application, à un agent ou à une personne sans fournir l'application elle-même. Tout contenu produit pour enrichir l'application doit employer ces termes, ces codes et ces niveaux, et respecter ces positions.

## Sommaire

- 1. Mode d'emploi pour un agent ou une application
- 2. Cadre théorique et positions retenues
- 3. Public, ton et conventions de rédaction
- 4. Les 34 marqueurs d'erreur et l'annotation des copies
- 5. Niveaux du CECRL
- 6. Formats des contenus
- 7. Bases de la grammaire (terminologie)
- 8. Règles complètes par marqueur
- 9. Termes français, anglais et notation énonciative
- 10. Bibliographie
- 11. Organisation pondérée : poids, prérequis, test diagnostic

## 1. Mode d'emploi pour un agent ou une application

Consignes impératives pour tout contenu produit à partir de ce référentiel :

1. Employez exclusivement la terminologie, les notations et les codes de ce référentiel. Quand plusieurs appellations existent, prenez celle que les fiches désignent comme « employée ici » et donnez au besoin l'équivalent anglais entre parenthèses ou dans un encadré « Termes anglais ».
2. Respectez les positions théoriques de la section 2 : elles priment sur ce que disent d'autres grammaires, sur vos connaissances générales et sur les habitudes des manuels scolaires.
3. Rattachez chaque erreur, règle, exercice ou leçon à un code de marqueur (section 4) et chaque point travaillé à un niveau du CECRL (section 5), en reprenant les niveaux indiqués dans les fiches.
4. Ne créez pas de nouveau code et ne déplacez pas un point d'un marqueur à un autre. Si un besoin n'entre dans aucun marqueur, signalez-le au lieu d'inventer une catégorie.
5. Quand une règle de la section 8 vous semble discutable ou incomplète, ne la corrigez pas en silence : signalez l'écart, citez la source qui vous fait douter et laissez la décision à l'enseignant.
6. Écrivez pour des lycéens francophones, en vouvoyant, avec des phrases claires et explicites (section 3). La clarté prime sur la brièveté : une explication peut être longue si elle évite un malentendu.
7. Citez vos sources selon les conventions de la bibliographie (section 10) et indiquez la provenance de tout énoncé (section 6.5).

Ordre de priorité en cas de doute : (1) les positions de la section 2, (2) les règles de la section 8, (3) les Bases de la section 7, (4) les ouvrages de la bibliographie.

## 2. Cadre théorique et positions retenues

### 2.1 Sources du cadre

L'application croise une grammaire énonciative (Adamczewski et Delmas), une grammaire linguistique universitaire française (Gardelle), des grammaires descriptives anglophones (Munro, Meyer) et des ouvrages scolaires (Sitayeb, Grellet). Les termes sont ceux de la grammaire française ; les notations du groupe verbal sont celles d'Adamczewski ; les termes anglais sont ceux de Munro.

| Ouvrage | Rôle dans l'application |
|---|---|
| Adamczewski et Delmas, Grammaire linguistique de l'anglais | cadre énonciatif : opérations, phases 1 et 2, notation BV, ED, EN, Be + ing, Have + EN, DO, modaux |
| Gardelle et Lacassain-Lagoin, Analyse linguistique de l'anglais | terminologie (tête, déterminant, quantifieur), détermination du nom (Ø, a, the), refus des étiquettes « conditionnel » et « futur » |
| Munro, Workbook Ling 200 | termes anglais de référence et étiquettes forme : fonction (NP: Subj) |
| Meyer, Introducing English Linguistics | description linguistique (form / function) |
| Sitayeb, No more mistakes ; Grellet, The Mirrored Image | tradition scolaire française et contrastive ; repris avec les corrections notées dans les Divergences |
| Spiers, Grammaire raisonnée de la langue anglaise (1848) | comparaison historique, énoncés du domaine public |
| Recherche sur les erreurs des francophones (Granger, Dagneaux et al., Thewissen, Gilquin…) | types d'erreurs attestés |
| Programme d'anglais du lycée (annexe 4) et CECRL (Conseil de l'Europe) | niveaux et descripteurs |

### 2.2 À dire / à ne pas dire

| À dire | À ne pas dire | Pourquoi |
|---|---|---|
| le présent, le prétérit : l'anglais a deux temps grammaticaux | « le futur » ou « le temps futur » comme temps de l'anglais | Le temps se lit sur le premier élément du groupe verbal ; il n'y a que deux temps (Gardelle, Adamczewski). |
| l'expression du futur (will, be going to, Be + ing, présent) | « le futur simple », « le futur proche » | Will est un modal ; on parle des moyens d'exprimer l'avenir. |
| would + BV, valeur hypothétique de would | « le conditionnel » comme mode de l'anglais | Gardelle refuse l'étiquette ; Adamczewski montre que would n'est pas seulement un passé. « Conditionnel » n'est admis que comme repère de traduction vers le français. |
| l'hypothèse en if (C-COND) | « les conditionnels 0, 1, 2, 3 » comme catégories | Le marqueur s'intitule « L'hypothèse en if ». |
| Have + EN (aspect parfait) ; Have + EN au présent (present perfect) | « passé composé anglais » | Notation énonciative d'Adamczewski ; le terme anglais present perfect peut être donné entre parenthèses. |
| prétérit + Have + EN (had + EN) | « plus-que-parfait » comme catégorie de l'anglais | L'anglais n'a pas de plus-que-parfait ; le terme n'est qu'un repère de traduction. |
| Be + ing (aspect progressif), forme en -ing | confondre toute forme en -ing avec l'aspect Be + ing | Une forme en -ing seule n'est pas l'aspect Be + ing (Gardelle). |
| les modaux, valeur radicale / valeur épistémique | présenter could, would, should comme « le passé de » can, will, shall | Les fiches ne présentent pas les modaux par paires présent / passé (Adamczewski). |
| base verbale (BV) ; to + BV | « infinitif » sans préciser (on dit base verbale, ou to + BV) | Notation commune à toute l'application. |
| groupe verbal = verbe lexical + auxiliaires | inclure les compléments dans le groupe verbal | Le groupe verbal correspond au main verb constituent (MV) de Munro, pas à la verb phrase large de Meyer. |
| noyau (= tête, head) | « mot principal » sans définition | Terme des fiches ; Gardelle dit « tête ». |
| quantifieur (some, any, every, each, all…) | « adjectif indéfini » | Terme de Gardelle et de Sitayeb, retenu par l'outil. |
| déterminant possessif (my, your…) | hésiter entre plusieurs étiquettes sans le signaler | Gardelle dit déterminant possessif, Grellet adjectif possessif, Munro possessive pronoun determiner : l'outil signale la différence dans un encadré « Deux visions ». |
| phrase complexe = deux propositions ou plus, conjuguées ou non finies ; un groupe verbal par proposition (les auxiliaires ne comptent pas à part) | « autant de verbes que de propositions » en comptant les auxiliaires | Choix conforme à Meyer et Munro (non-finite clauses), validé par l'enseignant (voir Divergences). |
| subordonnée nominale (complétive) ; relative nominale pour what, whatever | appeler « relative » une subordonnée en that après know | Voir Divergences, « Phrase et proposition ». |
| subjonctif « mandatif » (The doctor insisted that she take a rest) | parler d'un subjonctif anglais étendu | Le subjonctif anglais est très limité. |

### 2.3 Autres positions à respecter

- Le temps grammatical n'est pas le temps chronologique : I'm leaving tomorrow est au présent mais parle de l'avenir.
- Chaque auxiliaire impose la forme de l'élément qui le suit : modal → BV ; Have → EN ; Be (aspect) → -ing ; Be (passif) → EN. Le temps se marque une seule fois, sur le premier élément.
- Les verbes d'état peuvent prendre Be + ing pour un comportement passager (You're being silly).
- Have + EN au présent avec une date précise : la règle de Munro (« not generally used ») est retenue pour l'apprentissage, même si Adamczewski signale des emplois avec ago ajouté après coup.
- Les pourcentages de probabilité attribués aux modaux (Sitayeb) sont un repère, pas une règle.
- La concordance des temps au discours indirect est présentée dans ses deux visions : obligatoire (grammaire scolaire) ou facultative quand le fait est encore vrai (Munro).
- Les prépositions sont présentées dans leurs deux visions : règle logique (Grellet, Sitayeb) ou usage en partie imprévisible (Munro).
- Their au singulier est accepté (Everyone has their book).
- These kind of est considéré comme relâché à l'écrit (L-REG) ; formes attendues : this kind of, these kinds of, people of this kind.
- Anglais britannique et américain sont admis tous deux, mais une copie s'en tient à une seule variété (Sitayeb, « Les 10 ennemis de l'angliciste francophone »). Le prétérit américain avec just, already, yet (Did you eat already?) n'est donc pas une erreur V-T (Swan § 49).
- Spiers (1848) sert de comparaison historique : quand il s'écarte de l'usage moderne, l'outil suit les grammaires modernes.

### 2.4 Divergences entre les ouvrages et choix de l'outil (texte de l'application)

Les grammaires ne disent pas toujours la même chose. Voici les points où elles divergent, et le choix fait dans cet outil.

#### Groupe verbal

1.  **Verbes d’état et Be + ing.** On lit souvent que les verbes d’état refusent Be + ing. Sitayeb montre que certains l’acceptent pour un comportement passager (*You’re being silly*) : voir V-ASP.
2.  **Would « conditionnel ».** Sitayeb appelle *would* « conditionnel » et « passé de *will* ». Gardelle refuse l’étiquette « conditionnel », et Adamczewski montre que *would* n’est pas seulement un passé. Les fiches parlent de valeur hypothétique de *would*.
3.  **Present perfect et date.** Munro écrit que le present perfect « is not generally used » avec une date précise. Adamczewski signale qu’on le trouve avec *ago* ajouté après coup. La règle de Munro est retenue pour l’apprentissage.
4.  **Modaux et temps.** Munro et Sitayeb présentent *could, would, should* comme les prétérits de *can, will, shall*. Adamczewski conteste cette lecture (*Could you open the window?* ne parle pas du passé). Les fiches ne présentent pas les modaux par paires présent/passé.
5.  **Shall chez Sitayeb.** Sitayeb écrit que *shall* s’emploie « aux 1re et 3e personnes du singulier, avec I et we » ; or *I* et *we* sont les 1res personnes du singulier et du pluriel. Règle retenue : en anglais britannique soutenu, *shall* s’emploie surtout avec *I* et *we* (*We shall never surrender*) ; avec les autres personnes, il marque une contrainte imposée par l’énonciateur (*You shall go to the ball*).
6.  **Pourcentages de probabilité.** Sitayeb chiffre les modaux (*must* 75 %, *may* 50 %…). Aucun autre ouvrage ne le fait : c’est un repère, pas une règle.

#### Phrase et proposition

1.  **Compter les propositions.** Dans « Les subordonnées », Sitayeb écrit qu’il y a « autant de verbes que de propositions » ; dans « Le conditionnel », il précise que les auxiliaires ne comptent pas. C’est la seconde version, conforme à Munro et Meyer, qui est retenue : une phrase est complexe dès qu’elle contient deux groupes verbaux ou plus. Comme Meyer et Munro, l’outil compte aussi les propositions non finies (*to raise him*, *Depositing the bag*, *his voice shaking with anger*) : la grammaire scolaire française, elle, ne parle de proposition participiale que si le participe a son propre sujet.
2.  **« La subordonnée n’est pas indispensable » (Sitayeb).** C’est faux pour les subordonnées nominales : dans *I know that Janet loves this series*, on ne peut pas supprimer la subordonnée (*\*I know*). La remarque ne vaut que pour les circonstancielles.
3.  **« Subordonnée relative nominale » (Sitayeb).** Une subordonnée en *that* après *know* est une nominale (complétive), pas une relative. La relative nominale existe, mais pour les relatives sans antécédent en *what, whatever* (voir C-REL).
4.  **Les prépositions** : règle logique (Grellet, Sitayeb) ou usage en partie imprévisible (Munro). Les deux visions sont présentées dans S-PREP.
5.  **La concordance des temps** : obligatoire (grammaire scolaire) ou facultative quand le fait est encore vrai (Munro). Voir C-IND.

#### Grammaire de Spiers (1848) : écarts avec l’usage moderne

La grammaire de Spiers date de 1848. Elle confirme la plupart des règles de l’outil, mais certains points ont vieilli. Dans ces cas, l’outil suit les grammaires modernes.

**Points où Spiers confirme l’outil** : *a/an* selon le son et non la lettre ; article devant une profession, une nationalité, une religion ; *a* distributif (*twice a day*) ; pas d’article pour le sens général ; génitif en *’s* pour les êtres animés, le temps et la mesure, *s’* après un pluriel en *-s* ; comparatifs en *-er* ou *more … than* ; relatif omissible (*the man I see*), préposition rejetée en fin de proposition, pas de *that* après une préposition ; *what* = « ce qui / ce que » ; verbes de perception et d’opinion sans Be + ing ; *-s* à la 3e personne ; *do* dans les questions, sauf quand *who/what* est sujet.

1.  **Shall / will** : Spiers répartit les deux selon la personne (*I shall* pour prédire, *I will* pour vouloir ; *you shall* pour ordonner ; *Shall you go?* en question ; *he hoped he should recover*). Aujourd’hui, *will* s’emploie à toutes les personnes ; *shall* est rare, britannique ou soutenu, surtout dans les offres et suggestions (*Shall I open the window?*). Voir V-MOD.
2.  **« Futur » et « conditionnel »** : ses tableaux de conjugaison présentent *I shall seal* et *I should seal* comme des temps. L’outil parle d’*expression du futur* et traite *would/should* comme des modaux.
3.  **Subjonctif** : Spiers donne un paradigme complet (*that I seal, that he seal*), tout en notant qu’il est « d’un usage très restreint ». Seul le subjonctif « mandatif » survit vraiment (*I suggest that he be told*), surtout en anglais américain. *I desire you will do it* est archaïque : on dit *I want you to do it*.
4.  **Thou et formes anciennes** : *thou shalt, thou wouldst, hath, doth* figurent dans les conjugaisons et les exemples. Ces formes n’existent plus qu’en citation (Bible, Shakespeare).
5.  **Négation et question sans *do*** : *I see not* (« style relevé »), *say you?*, *comes it?* sont archaïques. Aujourd’hui : *I don’t see*, *What do you say?*, *Is it coming?*. Voir V-AUX et S-ORD.
6.  **« I was sealing = imparfait »** : Spiers assimile Be + ing au prétérit à l’imparfait français. L’équivalence est trop simple : l’imparfait se traduit souvent par le prétérit simple (*When I was a child, I lived in Paris*) ou par *used to / would*. Voir V-ASP.
7.  ***Since* pour *ago*** : *I saw him three days since* (§ 138). Aujourd’hui : *I saw him three days ago*. Voir V-T.
8.  ***Will* après *when*** : *When you will have seen him* est jugé « plus relevé » (§ 139). L’usage moderne impose *When you have seen him*. Voir C-SUB.
9.  **Orthographes anciennes** : *to-day, to-morrow* (aujourd’hui *today, tomorrow*), *shew* (*show*), *connexion* (*connection*), *every body, no body, any thing* (*everybody, nobody, anything*), *Shakspeare* (*Shakespeare*). Dans une copie, ces formes relèvent de O-ORTH.

#### Conventions retenues dans cet outil

- **Expression du futur** : l’anglais n’a pas de temps futur (*will*, *be going to*, Be + ing, présent).
- **Their au singulier** est accepté (*Everyone has their book*).
- **These kind of** est considéré comme relâché à l’écrit (L-REG) ; formes attendues : *this kind of*, *these kinds of*, *people of this kind*.
- **Coquille dans Munro** (p. 3, « nouns precede determiners ») : c’est bien le déterminant qui précède le nom.

## 3. Public, ton et conventions de rédaction

- Public : lycéens francophones, de la seconde à la terminale, du niveau A1 au niveau C1 du CECRL, travaillant le plus souvent en autonomie. L'objectif principal est l'expression écrite : à partir de leurs erreurs, les élèves reçoivent la règle qui explique l'erreur et des exercices pour progresser.
- Langue des explications : le français. Les exemples, phrases et exercices sont en anglais.
- Adresse : vouvoiement (« Choisissez un marqueur », « Vous travaillez jusqu'au niveau B1 »).
- Ton : bienveillant et neutre. Le test diagnostic « n'est pas une note » et « ne classe personne » ; les statuts d'un marqueur sont « acquis », « à consolider », « à travailler ».
- Style : phrases complètes, claires et explicites, sans sous-entendu. Toute notion technique est définie à sa première apparition ou renvoie aux Bases de la grammaire (section 7).
- Terminologie : termes de la grammaire française d'abord, pour faire le lien avec le cours de français (nature, fonction, COD, attribut du sujet, groupe nominal…), puis le terme anglais (celui de Munro) entre parenthèses ou dans un encadré « Termes anglais ».
- Quand les ouvrages divergent, on le dit dans un encadré « Deux visions » ou « Autres appellations », puis on indique le choix fait dans l'outil.
- Une règle part de la forme et de la place des mots (test de position) plutôt que du seul sens : « la définition par le sens ne suffit pas ».

## 4. Les 34 marqueurs d'erreur et l'annotation des copies

### 4.1 Les sept domaines

| Lettre | Domaine | Objet | Marqueurs |
|---|---|---|---|
| V | Groupe verbal | formule, temps, aspect, voix, modalité | V-S, V-ED, V-T, V-ASP, V-MOD, V-GV, V-AUX, V-PASS, V-NF, V-PART |
| N | Groupe nominal | déterminant, nombre, génitif, adjectif, pronom | N-DET, N-NB, N-GEN, N-ADJ, N-PRO, N-QT |
| S | Syntaxe | fonctions et ordre des groupes | S-ORD, S-SUJ, S-PREP |
| C | Phrase complexe | propositions et subordonnées | C-SUB, C-REL, C-COND, C-IND |
| L | Lexique | les mots et leur emploi | L-FA, L-CALQ, L-MOT, L-REG |
| O | Orthographe | l'écrit | O-ORTH, O-HOM, O-MAJ, O-PONC |
| T | Texte | le lien entre les phrases | T-LIEN, T-REF, T-REP |

### 4.2 Liste des marqueurs

« Intitulé de la grille » est le nom court de l'erreur dans la grille de correction ; « Titre de la leçon » est le nom de la notion enseignée.

| Code | Intitulé de la grille | Titre de la leçon | Niveaux CECRL |
|---|---|---|---|
| V-S | le -s de la 3e personne | Le -s de la 3e personne et l'accord sujet-verbe | A1-C1 |
| V-ED | prétérit et participe passé | Le prétérit et le participe passé | A1-B2 |
| V-T | temps mal choisi | Choisir le temps : présent, prétérit, Have + EN | A1-C1 |
| V-ASP | aspect mal choisi | L'aspect : Be + ing et Have + EN | A1-C1 |
| V-MOD | modal mal choisi ou mal construit | Les modaux | A1-C1 |
| V-GV | construction du verbe | La construction du verbe | A1-B2 |
| V-AUX | DO oublié ou mal utilisé | L'auxiliaire do : questions et négations | A1-B2 |
| V-PASS | voix passive | La voix passive | A1-C1 |
| V-NF | forme non finie (to + BV, -ing, BV) | Les formes non conjuguées : to + BV, -ing, BV | A1-C1 |
| V-PART | verbe à particule ou prépositionnel | Verbes à particule et verbes prépositionnels | A2-C1 |
| N-DET | article ou déterminant | Les articles et déterminants | A1-B2 |
| N-NB | nombre, dénombrable ou indénombrable | Dénombrables et indénombrables, singulier et pluriel | A1-B2 |
| N-GEN | génitif (’s ou of) | Le génitif, of et le nom composé | A1-B2 |
| N-ADJ | place et accord de l’adjectif | L'adjectif : place, accord, ordre | A1-C1 |
| N-PRO | pronom | Les pronoms | A1-C1 |
| N-QT | quantifieur | Les quantifieurs | A1-C1 |
| S-ORD | ordre des mots | L'ordre des mots | A1-C1 |
| S-SUJ | sujet manquant | Le sujet obligatoire : it et there | A1-B2 |
| S-PREP | préposition | Les prépositions | A1-C1 |
| C-SUB | subordonnant ou temps dans la subordonnée | Les subordonnées conjonctives | A2-C1 |
| C-REL | proposition relative | Les propositions relatives | A2-C1 |
| C-COND | hypothèse en if | L'hypothèse en if | A2-C1 |
| C-IND | discours indirect | Le discours indirect | A2-C1 |
| L-FA | faux ami | Les faux amis | A2-C1 |
| L-CALQ | calque du français | Les calques du français | A1-C1 |
| L-MOT | mot impropre ou collocation | Le mot juste et les collocations | A2-C1 |
| L-REG | registre | Le registre | B1-C1 |
| O-ORTH | orthographe | L'orthographe | A1-C1 |
| O-HOM | homophone | Les homophones | A1-B2 |
| O-MAJ | majuscule | Les majuscules | A1-B1 |
| O-PONC | ponctuation | La ponctuation | A2-C1 |
| T-LIEN | connecteur ou enchaînement | Les connecteurs logiques | A2-C1 |
| T-REF | référence ambiguë | La référence et la reprise | B1-C1 |
| T-REP | répétition | Éviter les répétitions | B1-C1 |

### 4.3 Convention d'annotation des copies

Une erreur relevée dans une copie est notée par le code du marqueur qui l'explique. Le code se lit DOMAINE-POINT : la lettre du domaine (V, N, S, C, L, O, T), un tiret, puis l'abréviation du point (V-S, N-DET, O-PONC…). Le code renvoie directement à la fiche, à la leçon et aux exercices du marqueur.

- Notation complète : le code du marqueur, dès que l'erreur relève clairement d'un point précis (V-S, N-DET, C-REL…).
- Notation simplifiée : la lettre du domaine seule (V, N, S, C, L, O, T) lorsque l'erreur relève d'un domaine sans qu'un marqueur précis s'impose, ou lorsque l'annotateur ne veut pas trancher entre deux marqueurs du même domaine. L'élève est alors renvoyé à l'introduction du domaine (section 8).
- Une erreur qui relève de deux marqueurs reçoit le code principal ; le second peut être ajouté après une barre oblique (V-S/V-MOD), comme le font les corrigés de l'application (« aussi V-MOD »).
- Dans le texte de la copie, le code suit le mot ou le groupe fautif, entre crochets : « She don't [V-S] like it. » La correction, si elle est donnée, suit une flèche.
- Pour composer une fiche personnalisée dans l'atelier, on saisit les codes relevés suivis du nombre d'occurrences, séparés par des virgules : « N-DET 3, V-S 2, S-ORD ». La fiche commence par les erreurs les plus fréquentes et place le corrigé à la fin.
- Rattachements décidés par l'enseignant : la subordonnée complétive se rattache à C-SUB, et aussi à S-SUJ quand *it* l'annonce (extraposition) ; toute inversion du sujet (y compris *there* + verbe + sujet réel postposé) relève de S-ORD, partie 4, plus le marqueur du point en jeu.
- Doubles codes fréquents, d'après le classement de Munro (p. 71-72) : *I haven't to go → V-MOD/V-AUX (do-support) ; *large two watermelons → N-ADJ/S-ORD ; *Ted gets usually up → S-ORD/V-PART.

## 5. Niveaux du CECRL

- Chaque point de grammaire est rattaché au niveau où le programme d'anglais du lycée (annexe 4) le place, de A1 à B2 ; le niveau C1 ajoute les cas fins.
- Chaque marqueur porte une étendue de niveaux (par exemple « A1-C1 ») : du niveau où il commence à être travaillé au niveau de ses cas les plus fins. Chaque partie de leçon porte son propre « Repère CECRL ».
- Un exercice porte le niveau du point qu'il travaille, entre crochets ([A1] … [C1]) ; ce niveau est indicatif.
- Test diagnostic : par paliers, de A1 à C1, 12 questions par palier, chaque question rattachée à un marqueur. Un palier est réussi à partir de 8 bonnes réponses sur 12 ; de 6 à 7, le niveau est « en cours d'acquisition » : l'élève tente une fois le palier suivant, et s'il le réussit, les deux paliers sont validés ; sinon le test s'arrête. Le test commence un palier sous l'auto-évaluation (en A1 sans auto-évaluation) : les paliers plus bas sont validés si ce premier palier est réussi ; sinon le test redescend palier par palier jusqu'à un palier réussi. Ces seuils valent pour des questions de la difficulté du palier ; chaque question peut recevoir un ajustement de difficulté, et le seuil suit alors la difficulté des questions tirées (modèle de Rasch, section 11). Le résultat donne aussi une position sur l'échelle A1-C1 avec sa marge d'incertitude. Le format reprend les principes du test national Ev@lang (QCM à quatre propositions, phrases à trou contextualisées, option « Je ne sais pas », résultat sur l'échelle du CECRL, aucune note).
- Statut d'un marqueur après le test : « acquis » si toutes ses questions sont justes et qu'il a été testé jusqu'à son palier le plus haut dans le test ; « partiel » (acquis jusqu'au dernier palier passé, besoin d'un marqueur non évalué) s'il est juste mais que le test s'est arrêté avant ; « à consolider » si au moins la moitié de ses questions sont justes, ou si toutes ses erreurs portent sur des paliers au-dessus du niveau atteint ; « à travailler » sinon. Les leçons conseillées suivent la priorité de la section 11 (besoin, fréquence, gravité, écart de niveau, prérequis).
- Progression : sont ouverts les marqueurs et les parties de leçon dont le niveau est inférieur ou égal au niveau atteint + 1 palier. Une leçon s'ouvre dès le niveau le plus bas qu'elle couvre (une leçon « A1-B2 » s'ouvre en A1). Le meilleur niveau atteint est conservé.
- Règles d'analyse de la phrase (section 7, Bases 4 à 6) : un seul niveau, celui où une erreur est relevée dans une copie. Les structures surtout littéraires, rhétoriques ou figées reçoivent en plus un niveau de reconnaissance, celui où l'élève doit les identifier dans un texte. « — » en production : la structure n'est jamais exigée à l'écrit ; dans une copie, elle est signalée sans être comptée comme erreur (choix de l'enseignant, 13 décembre 2026).
- Sources des niveaux : le programme du lycée d'abord ; l'English Grammar Profile (Cambridge) quand le programme ne nomme pas le point, ou quand il le place plus bas que le niveau où les apprenants le réussissent selon l'EGP (choix de l'enseignant). Plafond : C1, comme les fiches.
- L'auto-évaluation reprend les descripteurs « Écrire » de la grille d'auto-évaluation du CECRL (tableau ci-dessous).

| Niveau | Nom | Descripteur « Écrire » (auto-évaluation) |
|---|---|---|
| A1 | Introductif | Je peux écrire une carte postale courte et simple, et remplir un formulaire avec mon nom, ma nationalité et mon adresse. |
| A2 | Intermédiaire | Je peux écrire des notes et des messages simples et courts, et une lettre personnelle très simple, par exemple pour remercier quelqu'un. |
| B1 | Seuil | Je peux écrire un texte simple et cohérent sur des sujets familiers ou qui m'intéressent, et une lettre personnelle pour raconter des expériences et des impressions. |
| B2 | Avancé | Je peux écrire des textes clairs et détaillés sur des sujets variés, et un essai qui transmet une information ou expose des arguments pour ou contre une opinion. |
| C1 | Autonome | Je peux écrire un texte clair et bien structuré en développant mon point de vue, traiter un sujet complexe dans un essai ou un rapport, et adapter mon style au lecteur. |

Répartition des parties de leçon par niveau : voir le « Repère CECRL » de chaque partie en section 8.

### Niveaux des règles d'analyse

| Point | Où dans le référentiel | Niveau (production) | Reconnaissance, si distincte | Appui |
|---|---|---|---|---|
| Compter les propositions, non finies comprises | Bases 6, « Simple ou complexe ? » | B1 |  | analyse |
| Proposition infinitive | Bases 6, « Les propositions non finies » | A2 |  | EGP A2 |
| Participiale en -ing en tête de phrase | Bases 6, « Les propositions non finies » | B2 |  | EGP B2 (programme : rien) |
| Participiale en EN en tête de phrase | Bases 6, « Les propositions non finies » | C1 |  | EGP C1 |
| Proposition gérondive | Bases 6, « Les propositions non finies » | B2 |  | EGP B2 (programme B1+) |
| Proposition absolue (*his voice shaking with anger*) | Bases 6, « Les propositions non finies » | — | C1 | aucune source |
| Ellipses : auxiliaire seul, sujet non répété (le question tag est B1, en V-AUX 3) | Bases 6, « Les ellipses » ; T-REP 3 | B2 |  | EGP A1-B2 ; T-REP 3 |
| Discours direct et incise | Bases 6, « Discours direct et incise » | B1 |  | programme A2+/B1 ; EGP B1 |
| Incise inversée (*replied the instructor*) | Bases 6, « Discours direct et incise » ; S-ORD | B2 |  | EGP B2 |
| Extraposition (*It was fortunate that…*) | Bases 6, « Phrase clivée ou extraposition » ; S-SUJ 3 | B1 |  | EGP B1 |
| Phrase clivée (*It was on that day that…*) | Bases 6, « Phrase clivée ou extraposition » | C1 | B2 | EGP C2, plafonné à C1 |
| Apposition | Bases 4, « Apostrophe et apposition » | B1 |  | EGP B1 |
| Apostrophe (vocatif) | Bases 4, « Apostrophe et apposition » | — (virgules : O-PONC, B1) | A2 | aucune source |
| Quantifieur flottant | Bases 4, « Le quantifieur flottant » ; N-QT 4, S-ORD 2 | B2 | B1 | aucune source |
| *make* / *let* + COD + BV | Bases 6, « Verbe de perception ou causatif + COD + BV ou -ing » ; V-NF 3 | B1 |  | programme B1+ ; EGP B1 |
| Verbe de perception + COD + -ing | Bases 6, « Verbe de perception ou causatif + COD + BV ou -ing » ; V-NF 3 | B2 |  | EGP B2 |
| Verbe de perception + COD + BV | Bases 6, « Verbe de perception ou causatif + COD + BV ou -ing » ; V-NF 3 | C1 |  | EGP C1 |
| Participe adjectival ou passif Be + EN | Bases 5, « Participe adjectival ou passif Be + EN ? » | B1 |  | analyse |
| DO emphatique | V-AUX 4 | B1 |  | programme B1 ; EGP B1 |
| *have to*, *ought to*, *used to*, *had better*, *would rather* | V-MOD, « Compléments d'analyse » | B1 |  | programme B1+ ; EGP A2-B1 |
| *be to*, *need* et *dare* semi-modaux | V-MOD, « Compléments d'analyse » | B2 |  | EGP B2 |
| *could* de capacité passée | V-MOD, « Compléments d'analyse » | B2 |  | programme B2 |
| *should* hypothétique à la 1re personne | V-MOD, « Compléments d'analyse » | — | C1 | aucune source |
| Impératif, *let's* | Bases 6, « Impératif et let » | A2 |  | EGP A2 |
| *let him / her / them* + BV | Bases 6, « Impératif et let » | C1 |  | EGP C1 |
| Génitif d'un nom propre en -s | N-GEN 1 | A2 |  | EGP A2 |
| *no* + nom | N-QT 4 | A2 |  | programme A2+ ; EGP A2 |
| *there is no* + -ing | N-QT 4 ; Bases 6, « Nom verbal ou proposition gérondive » | — | B2 | aucune source |
| *survey*, faux ami partiel | L-FA 2 | B1-B2 |  | L-FA 2 |
| Condition sans *if* (*Had it been…*) | Bases 6, « Inversions littéraires » ; C-COND 4, S-ORD 4 | C1 | B2 | EGP C1 (programme B1+ / B2) |
| Négation ou restriction en tête (*Never had…*, *nor did he*) | Bases 6, « Inversions littéraires » ; S-ORD 4 | C1 | B2 | EGP B2-C2 (programme B2) |
| *so* + adjectif en tête, adverbe de lieu ou *there* + verbe d'apparition | Bases 6, « Inversions littéraires » ; S-ORD 4 | — | C1 | aucune source |
| *for* = car | Bases 6, « for = car » | — (signalement L-REG) | B2 | aucune source |
| *with* + proposition absolue, absolue sans verbe | Bases 6, « with + proposition absolue ; absolue sans verbe » | — | C1 | aucune source |
| Nom verbal ou proposition gérondive | Bases 6, « Nom verbal ou proposition gérondive » | — | B2 | analyse |
| Relatif Ø, conjonction Ø | Bases 6, « Relatif Ø et conjonction Ø » ; C-REL 2 | B1 | A2 | EGP A2 ; programme B2 ; C-REL 2 |
| Participiale complément du nom | Bases 6, « Proposition participiale complément du nom » | C1 | B2 | aucune source |
| *want / ask sb to* + BV, *for sb to* + BV | Bases 6, « Verbe + COD + to + BV ; for + sujet + to + BV » ; V-NF 1 | B1 |  | programme B1 ; EGP B1 |
| Conjonction + forme non finie (*after leaving*) | Bases 6, « Conjonction + forme non finie ; as if / as though » | B1 |  | EGP B1 |
| *if / when* + EN, *although* + forme non finie | Bases 6, « Conjonction + forme non finie ; as if / as though » | C1 |  | EGP C1-C2 |
| *as if / as though* + proposition conjuguée | Bases 6, « Conjonction + forme non finie ; as if / as though » | B2 |  | EGP B1-B2 |
| Juxtaposition et parenthèse | Bases 6, « Juxtaposition et parenthèse » | B1 |  | O-PONC 2 |
| Forme non finie composée à l'actif (*having eaten*) | Bases 5, « Les formes non finies composées » | B2 |  | EGP B2 |
| Forme non finie composée au passif (*having been refreshed*) | Bases 5, « Les formes non finies composées » | C1 |  | EGP C1-C2 |
| *as* conjonction de temps ou de cause | Bases 6, « Les emplois de as » | B1 |  | EGP B1 |
| *the same … as* + proposition, *such … as*, *regard … as* (*the same* + nom + *as* : B1, L-CALQ) | Bases 6, « Les emplois de as » | B2 |  | EGP B2 |
| Dialecte et langue populaire écrite | Bases 6, « Dialecte et langue populaire écrite » | — (signalement L-REG) | B2 | aucune source |
| *but* = sauf, *but for*, *cannot but* | Bases 6, « but autre que conjonction » | — | B2 | aucune source |

Les niveaux EGP viennent de la base complète (1 239 points, version publiée sur GitHub par ninja33/EGP). Présentation de l'English Grammar Profile et de ses catégories : https://englishprofile.org/?menu=english-grammar-profile

## 6. Formats des contenus

### 6.1 Fiche de règle

- Une fiche de règle par marqueur (page « Toutes les règles »), dans cet ordre : « La règle. », ce qui ne marche pas (erreurs typiques, notées avec *), les cas particuliers, un encadré « Autres appellations » quand les ouvrages divergent, puis « Sources : ».
- Chaque domaine s'ouvre par une introduction qui pose la notion générale (groupe verbal, syntagme nominal, phrase complexe…).

### 6.2 Leçon

- Titre « CODE : intitulé », une phrase d'accroche, « Niveaux CECRL : X-Y ».
- Parties numérotées, chacune avec un « Repère CECRL », du plus simple au plus fin.
- Encadrés : « Termes anglais » (correspondances français = anglais), « Deux visions » (divergences).
- Questions de vérification, liens vers l'atelier, le marqueur et la fiche complète, puis « Sources : ».

### 6.3 Page « Travailler un marqueur »

- 1. Phrases fautives et corrigées (une dizaine), avec la source lorsque l'erreur est attestée.
- 2. Exercices corrigés, étiquetés « [niveau] type · énoncé → corrigé — explication » ; types : complétion, orthographe, correction, choix.
- 3. Questions de vérification.
- 4. Production écrite.

### 6.4 Atelier d'exercices

- Exercices par marqueur et par niveau, types : texte à trous, trouver et corriger l'erreur, choix multiple, mélange ; séries de 5, 8 ou 12 phrases.
- Les phrases sont assemblées à partir de modèles et de listes de mots, sans IA ; lexique, registre, ponctuation et texte puisent dans une banque de phrases rédigées à la main.

### 6.5 Provenance des énoncés

| Étiquette | Sens | Réutilisation |
|---|---|---|
| [cité] | phrase ou erreur citée telle quelle d'une source protégée (corpus, article, site) | courte citation, source à afficher |
| [domaine public] | citation de Spiers 1848 ou d'un autre texte libre de droits | libre ; moderniser la graphie |
| [adapté] | structure d'une phrase source reprise, mots changés | libre, en mentionnant la source d'inspiration |
| [original] | énoncé écrit pour l'application, éventuellement « sur le modèle » d'un type d'erreur décrit dans une source nommée | libre de droits |

Les corpus d'erreurs d'apprenants (ICLE, EFCAMDAT, W&I, FCE) sont réservés à la recherche : on peut s'en inspirer pour le type d'erreur, pas les reproduire. Sources réutilisables sans contrainte forte : Spiers (1848), Tatoeba (CC BY 2.0 FR), textes eduscol et BO (Licence Ouverte Etalab 2.0).

### 6.6 Formats de données de l'application

- Registre (`shared/registre.js`) : une ligne par leçon, `{code, titre, niveau, href}` ; fichier de leçon nommé `lecon-<domaine>-<point>.html` en minuscules (`lecon-v-s.html`).
- Questions de leçon (window.QUIZ) : [énoncé, [propositions], bonne réponse, explication].
- Questions des Bases (window.QA, shared/questions.js) : [question, bonne réponse, [deux mauvaises réponses], explication] ; 60 questions par partie, en 10 séries de 6.

## 7. Bases de la grammaire (terminologie)

Texte de la rubrique « Bases de la grammaire » de l'application : les notions et le vocabulaire qu'un élève doit maîtriser pour comprendre les règles.

### 1. Nature et fonction

*Repère CECRL : Pour tous les niveaux*

Pour décrire un élément d'une phrase, on pose toujours deux questions différentes, comme en cours de français.

- **Sa nature** (sa forme) : qu'est-ce que c'est ? Un nom, un adjectif, un groupe nominal (un groupe de mots organisé autour d'un nom)…
- **Sa fonction** : quel rôle joue-t-il dans la proposition ? Sujet, complément d'objet direct (COD), complément circonstanciel (CC)…

Une même nature peut avoir plusieurs fonctions, car la fonction dépend des autres éléments de la phrase.

| Phrase | Nature de *the child* | Fonction |
|---|---|---|
| ***The child** rode a bike.* | groupe nominal | sujet |
| *The police officer questioned **the child**.* | groupe nominal | COD |

De même, dans *The child is **healthy***, *healthy* est un adjectif en fonction d'attribut du sujet : il suit le verbe *is* et décrit le sujet.

> **Deux visions :** La tradition grammaticale française dit **nature** et **fonction** ; Meyer dit *form* et *function*. Munro note les deux dans ses étiquettes : *NP: Subj* veut dire « nature : groupe nominal ; fonction : sujet ». Les mots changent, l'idée reste la même.

> **Termes anglais :** nature = *form* ; fonction = *function* ; groupe nominal = *noun phrase* (NP) ; sujet = *subject* ; COD = *direct object* (DO) ; complément circonstanciel = *adverbial* ; attribut du sujet = *subject complement*.

### 2. Les classes de mots

*Repère CECRL : A1-A2*

Les mots se rangent en deux grandes familles.

#### Classes ouvertes : les mots lexicaux

On peut y ajouter de nouveaux mots à tout moment (*ringtone, supersize*). Ils portent l'essentiel du sens.

| Classe | Test de position | Exemples |
|---|---|---|
| nom | *(The) \_\_\_ is interesting.* | *doctor, honesty, milk* |
| verbe | *It can \_\_\_.* | *work, seem, smell* |
| adjectif | *a \_\_\_ thing / It is very \_\_\_.* | *tired, red, interesting* |
| adverbe | souvent mobile dans la phrase | *quickly, often, yesterday* |

La définition par le sens ne suffit pas : *honesty* n'est pas une « chose », et *seem* n'est pas une « action ». Le test de position est plus sûr : un mot qui entre dans *(The) \_\_\_ is interesting* est un nom.

#### Classes fermées : les mots grammaticaux

On n'y ajoute presque jamais de mots. Ils servent surtout à relier et organiser les autres.

| Classe | Exemples |
|---|---|
| déterminant | *the, a, this, my, some* |
| pronom | *she, them, mine, who* |
| préposition | *in, on, at, of, since* |
| conjonction de coordination / de subordination | *and, but, or / when, because, although* |
| auxiliaire, modal | *be, have, do / can, must, will* |
| particule (adverbiale) | *up dans *He got up** |
| adverbe de degré | *very dans *very dark** |

**Un même mot peut changer de classe.** *a **fast** car* (adjectif) / *He runs **fast*** (adverbe). *I **run*** (verbe) / *a long **run*** (nom). Seule la place dans la phrase permet de trancher.

> **Deux visions :** Munro range *all, some, neither* parmi les *prearticles* ; Meyer range *all, every, many* parmi les *determinatives* ; Gardelle et Sitayeb parlent de **quantifieurs**. Pour *my, your*, Gardelle dit « déterminant possessif », Grellet « adjectif possessif » et Munro *possessive pronoun determiner*. C'est le même mot, rangé dans une boîte différente.

> **Termes anglais :** classes de mots = *word classes* ; classes ouvertes / fermées = *open / closed classes* ; mots lexicaux / grammaticaux = *content / function words* ; test de position = *slot test* ; nom = *noun* (N) ; verbe = *verb* (V) ; adjectif = *adjective* (Adj) ; adverbe = *adverb* (Adv) ; déterminant = *determiner* (Det) ; pronom = *pronoun* (Pro) ; préposition = *preposition* (Prep) ; conjonction = *conjunction* ; particule = *particle* (Prt) ; adverbe de degré = *qualifier* (Munro).

### 3. Le groupe de mots (syntagme)

*Repère CECRL : A2-B1*

Les mots ne se suivent pas en vrac : ils forment des groupes, appelés aussi **syntagmes**. Chaque groupe s'organise autour d'un mot central, le **noyau**, qui donne son nom au groupe.

| Groupe | Noyau | Exemple |
|---|---|---|
| groupe nominal (GN) | nom ou pronom | *the two old telephone **directories** that we found* |
| groupe verbal (GV) | verbe lexical | *might have **mattered*** |
| groupe adjectival | adjectif | *very **full** of hope* |
| groupe adverbial | adverbe | *quite **slowly*** |
| groupe prépositionnel | préposition | ***in** the morning* |

Un seul mot peut former un groupe : dans *Necessity is the mother of invention*, *necessity* est à la fois un nom et un groupe nominal.

#### Deux formules à connaître

GN : (Déterminant) + (Nombre) + (Adjectif(s)) + (Nom épithète) + NOYAU + (compléments placés après)

GV : (Modal) + (Have + EN) + (Be + ing) + (Be + EN) + VERBE LEXICAL

EN désigne le participe passé (*written, played*) ; BV désigne la base verbale, c'est-à-dire l'infinitif sans *to* (*write, play*).

#### Comment repérer un groupe ?

- **Remplacement** : un groupe nominal entier se remplace par un pronom. *The two old directories were useless* → *They were useless.*
- **Déplacement** : un groupe prépositionnel se déplace en bloc. *George ran across the street* → *Across the street George ran.* Ce test distingue aussi un groupe prépositionnel d'un verbe à particule : *\*Across a good article George ran* est impossible, car *ran across* (trouver par hasard) forme une seule unité.

> **Deux visions :** Noyau = tête (Gardelle) = *head* (Munro, Meyer). Groupe nominal = syntagme nominal = *noun phrase*. Pour le verbe, Munro dit *main verb constituent* (MV) et Meyer *verb phrase*. Attention : Meyer emploie *verb phrase* tantôt pour le verbe et ses auxiliaires (*might have mattered*), tantôt pour le verbe et ce qui le suit (*rode a bike*) ; dans cet outil, le groupe verbal ne contient que le verbe et ses auxiliaires, comme le MV de Munro.

> **Termes anglais :** groupe, syntagme = *phrase* ; noyau = *head* ; groupe nominal = *noun phrase* (NP) ; groupe verbal = *main verb constituent* (MV) ; groupe adjectival = *adjective phrase* (AdjP) ; groupe adverbial = *adverb phrase* (AdvP) ; groupe prépositionnel = *prepositional phrase* (PP) ; nom épithète = *noun modifier* ; base verbale = *base form* ; participe passé = *past participle*.

### 4. Les fonctions dans la proposition

*Repère CECRL : A2-B1 (quantifieur flottant : B2)*

Dans une proposition, chaque groupe a une fonction. Les noms sont ceux du cours de français.

| Fonction | Exemple | Comment la reconnaître |
|---|---|---|
| sujet | ***The wolf** chased the pigs.* | Le verbe s'accorde avec lui ; il passe après l'auxiliaire dans une question (*Did the wolf…?*). |
| complément d'objet direct (COD) | *Goldilocks tasted **the porridge**.* | Il devient sujet au passif (*The porridge was tasted*). |
| complément d'objet indirect ou second (COI, COS) | *Mary fed **the lambs** some grain.* | On peut le déplacer avec *to* ou *for* (*fed some grain to the lambs*). Attention : en anglais, il est souvent construit sans préposition. |
| attribut du sujet | *Tom was **a thief**.* | Après un verbe d'état (*be, seem, become*), il désigne ou décrit le sujet lui-même. |
| attribut du COD | *The wolf considered grandmother **an old fool**.* | Il décrit le COD. |
| complément circonstanciel (CC) | ***Last night** the geese started an uprising.* | Il situe (temps, lieu, manière…) ; on peut souvent le supprimer ou le déplacer. |
| complément de la préposition | *The fox climbed over **the fence**.* | Il suit une préposition. |
| apostrophe (vocatif) | *Let us hit him now he is down, **my beloved young friends**.* | Elle désigne la personne à qui l'on parle ; détachée par des virgules, elle n'a pas de fonction dans la proposition. |
| apposition | ***Edward Waverley**, **the hero of the following pages**, was…* | Un groupe nominal qui renomme le groupe nominal voisin, avec ou sans virgules (*his enemy the corporal*). |

#### Le verbe décide de la construction

| Type de verbe | Construction | Exemple |
|---|---|---|
| intransitif | pas de COD | *The troll waited under the bridge.* |
| transitif direct | \+ COD | *Mary ate a little lamb.* |
| verbe d'état (attributif) | \+ attribut du sujet | *The troll seemed ugly.* |
| à double complément (type *give*) | \+ COI/COS + COD | *The man gave the little pig a bunch of straw.* |
| à attribut du COD (type *consider*) | \+ COD + attribut du COD | *Little pigs consider wolves dangerous.* |
| de perception ou causatif (type *see, hear, make, let, have*) | \+ COD + proposition non finie en BV ou -ing, attribut du COD | *Frank saw them coming. The thought made me turn cold.* |
| d'influence (type *ask, tell, persuade, compel, allow*) | \+ COD + proposition non finie en to + BV, attribut du COD | *This compelled them to hoist sail.* |
| de volonté ou de sentiment (type *want, wish, like, hate, expect*) | \+ proposition infinitive COD (sujet + to + BV) | *I want you to come.* |

Seuls les verbes qui ont un COD peuvent passer au passif. C'est pourquoi *\*He was died* est impossible.

Les trois dernières lignes du tableau sont détaillées en 6, « Les propositions non finies ». Le passif les sépare : après un verbe d'influence, le COD peut devenir sujet (*They were compelled to hoist sail* ; après un verbe de perception ou un causatif, *to* réapparaît : *He was made to wait*) ; après un verbe de volonté, c'est impossible (*\*You are wanted to come*), car *you* est le sujet de l'infinitive et non le COD de *want*. Dans ces constructions, l'attribut du COD n'est plus un groupe nominal ou adjectival, mais une proposition non finie dont le COD est le sujet implicite (Munro : *Clause: OC*).

**Apostrophe et apposition.** L'apostrophe (vocatif) est le groupe qui désigne la personne à qui l'on parle (*my beloved young friends*, *sir*, *Master Herbert*) ; détachée par des virgules, elle n'a pas de fonction dans la proposition. L'apposition est un groupe nominal qui renomme le groupe nominal voisin (*Edward Waverley, the hero of the following pages* ; *his enemy the corporal*) ; sa fonction s'écrit « apposition à *Edward Waverley* ». Étiquettes : *NP: Voc* et *NP: App*. Ce ne sont pas des étiquettes de Munro, mais des abréviations propres à l'outil, construites sur son modèle. Dans une copie, les virgules oubliées autour d'une apostrophe relèvent de O-PONC.

**Le quantifieur flottant.** *all, both, each* peuvent se détacher du sujet et prendre la place d'un adverbe de fréquence : après *be* conjugué (*We were all in a state of extreme excitement*), après le premier auxiliaire (*These papers have all been burned*) ou devant un verbe lexical seul (*They all agreed*). Le sujet reste *These papers* ; *all* est un « quantifieur flottant, rattaché au sujet » et ne fait pas partie du groupe verbal (*have been burned*). Marqueurs : N-QT, partie 4 (sens) et S-ORD, partie 2 (place). Dans une copie, *all* placé après le second auxiliaire ou après le verbe lexical (*\*They have been all burned*, *\*They went all*) est une erreur probable de S-ORD.

> **Deux visions :** Munro note la fonction après la nature : *NP: Subj*, *NP: DO*… et classe les verbes en VI, VT, VL, Vg, Vc. Meyer regroupe les fonctions en cinq : *subject, predicator* (le verbe), *object*, *complement* et *adverbial*, et dit *monotransitive verb* pour un verbe à un seul objet. Le test du COD est le même chez tous : il peut devenir sujet au passif.

> **Termes anglais :** sujet = *subject* (Subj) ; COD = *direct object* (DO) ; COI / COS = *indirect object* (IO) ; attribut du sujet = *subject complement*, *predicate nominative* (PN) ; attribut du COD = *object complement* (OC) ; complément circonstanciel = *adverbial* (Adv) ; complément de la préposition = *object of a preposition* ; intransitif = *intransitive* (VI) ; transitif = *transitive* (VT) ; verbe d'état = *linking verb* (VL) ; apostrophe = *vocative* (*Voc*, étiquette de l'outil) ; apposition = *appositive* (*App*, étiquette de l'outil) ; quantifieur flottant = *floating quantifier*.

### 5. Le groupe verbal : temps, aspect, voix, modalité

*Repère CECRL : A1 à C1*

Quatre questions permettent d'analyser n'importe quel groupe verbal.

#### Le temps

L'anglais a **deux temps** grammaticaux : le **présent** et le **prétérit**. Le temps se lit sur le **premier élément** du groupe verbal. Le temps grammatical n'est pas le temps chronologique : *I'm leaving tomorrow* est au présent mais parle de l'avenir. Il n'y a pas de temps futur : on parle d'**expression du futur** (*will*, *be going to*, Be + ing, présent). De même, il n'y a pas de conditionnel : *would* + BV est un modal, qui correspond souvent au conditionnel français.

#### L'aspect

- **Be + ing** (aspect progressif) : on se place à l'intérieur de l'action, déjà engagée. *She is reading.*
- **Have + EN** (aspect parfait) : on fait le bilan depuis un moment repère. *I have finished.*

#### La voix

Active ou passive. Passif = **Be + EN**, et le COD de la phrase active devient le sujet : *A law was passed (by the legislature).* Le complément introduit par *by* est le complément d'agent.

**Participe adjectival ou passif Be + EN ?** Un EN après *be* est un adjectif (participe adjectival), et non un passif, si l'un de ces tests est positif : (1) il est modifié par *very, so, too, quite, rather, more, most* (*so absorbed*, *very tired*) ; (2) il suit un verbe d'état autre que *be* (*seemed tired*, *became excited*) ; (3) il est coordonné à un adjectif (*tired and hungry*) ; (4) il porte le préfixe négatif *un-* (*untutored*). Le groupe verbal est alors *be*, verbe d'état, à la voix active ; le participe est attribut du sujet (*AdjP: PN*), et le groupe en *by* ou *with* complète l'adjectif (*absorbed by his bitter grief*) : ce n'est pas un complément d'agent. Sinon, surtout avec un agent qui agit ou un repère de temps (*The papers were burned by the murderers last night*), c'est un passif Be + EN. Cas douteux (*The door was closed* : état ou action ?) : passif par défaut, en signalant l'autre lecture. Marqueur : V-PASS.

#### La modalité

Un modal (*can, may, must, shall, will*…) se place en tête du groupe et impose la base verbale (BV). Il exprime le point de vue de l'énonciateur : obligation, permission, capacité (valeur radicale) ou probabilité (valeur épistémique).

Les locutions modales (*had better, would rather, be to, have to, used to, ought to*, et *need, dare* en phrase négative ou interrogative, *cannot but*) font partie du groupe verbal : la BV qui les suit n'est pas une proposition à part. Leur formule, leur temps et leur valeur sont donnés dans V-MOD, « Compléments d'analyse ».

#### Analyser un groupe verbal

| Groupe verbal | Temps | Aspect | Voix |
|---|---|---|---|
| *she works* | présent | aucun | active |
| *she was driving* | prétérit | Be + ing | active |
| *she has been driving* | présent | Have + EN et Be + ing | active |
| *she had been driven* | prétérit | Have + EN | passive |
| *she may have driven* | modal | Have + EN | active |

**L'impératif** est un groupe verbal conjugué sans sujet exprimé (le sujet non exprimé est *you*) : formule « BV (impératif) », pas de temps grammatical (voir 6, « Impératif et let »).

**Les formes non finies composées.** Le groupe verbal d'une proposition non finie (voir 6) n'a pas de temps, mais il peut porter l'aspect et la voix. Sa formule suit l'ordre habituel, et c'est le premier élément qui prend la forme non finie :

| Forme non finie | Formule | Aspect | Voix |
|---|---|---|---|
| *to be dignified* | to + Be + EN | aucun | passive |
| *being taken* | Be + EN à la forme -ing | aucun | passive |
| *having eaten* | Have + EN à la forme -ing | Have + EN | active |
| *having been refreshed* | Have + EN + Be + EN à la forme -ing | Have + EN | passive |
| *to have seen* | to + Have + EN | Have + EN | active |

Dans *the dead wolf having been devoured*, la forme composée est le groupe verbal d'une proposition absolue au passif.

> **Deux visions :** Les manuels scolaires disent souvent « forme progressive » ou « forme continue » pour Be + ing, et « present perfect » pour Have + EN au présent. Adamczewski parle de **phase 2** pour Be + ing : l'action est déjà connue, reprise du contexte, et l'énonciateur la commente. Munro présente *can/could, will/would* comme des paires présent/prétérit ; Adamczewski et Gardelle refusent cette lecture, car *Could you open the window?* ne parle pas du passé.

> **Termes anglais :** temps = *tense* ; présent = *present tense* ; prétérit = *past tense* ; aspect progressif = *progressive* ou *continuous aspect* ; aspect parfait = *perfect* ou *perfective aspect* ; voix = *voice* ; complément d'agent = *by-phrase*, *agent* ; Had + EN = *past perfect* (souvent traduit par un plus-que-parfait) ; impératif = *imperative* ; participe adjectival = *adjectival participle* ; forme non finie composée = *perfect / passive non-finite form*.

### 6. La proposition et la phrase

*Repère CECRL : A2 (relatives) à C1 (structures littéraires) ; détail en section 5*

Une **proposition** contient un groupe verbal et, le plus souvent, un sujet exprimé. Une **phrase** contient une ou plusieurs propositions.

- **Proposition conjuguée** (*finite clause*) : son groupe verbal porte un temps (présent ou prétérit), un modal, ou la forme de l'impératif.
- **Proposition non finie** (*non-finite clause*, Meyer, Munro) : son groupe verbal est une forme non conjuguée (to + BV, BV, -ing, EN). Son sujet est le plus souvent implicite.

- **Proposition indépendante** : elle peut exister seule. *The bird sang.*
- **Proposition subordonnée** : elle dépend d'une autre proposition, la principale. *…**when the bird landed**.*

#### Simple ou complexe ?

On compte les groupes verbaux, conjugués et non finis : un groupe verbal = une proposition. Une phrase est **complexe** dès qu'elle contient **deux groupes verbaux ou plus**. Auxiliaires et verbe ne forment qu'un seul groupe : *can be read* = un groupe verbal ; de même les locutions modales (*had better come*, *have to leave*, *be going to rain*) : la BV qui les suit appartient au groupe verbal.

| Phrase | Groupes verbaux | Type |
|---|---|---|
| *The bird **sang** sweetly.* | 1 | simple |
| *The bird **sang**, and the bee **buzzed**.* | 2, reliés par une conjonction de coordination | complexe (coordination) |
| *When the bird **landed**, the caterpillar **tried** to run away.* | 3 : *landed*, *tried*, *to run away* (proposition non finie, COD de *tried*) | complexe (subordination) |
| *Depositing the bag carefully in the small boat, the two men rowed off.* | 2 : *Depositing* (proposition participiale, complément circonstanciel), *rowed off* | complexe |

#### Les trois grandes familles de subordonnées

| Type | Fonction | Exemple |
|---|---|---|
| subordonnée complétive (introduite par *that* ou un mot en *wh-*) | joue le rôle d'un groupe nominal (sujet, COD…) | *Mary believed **that her lamb was intelligent**. / **What the troll wanted** was some goat meat.* |
| subordonnée relative | complète un nom (l'antécédent) | *The person **who gave her the cloak** was her mother.* |
| subordonnée circonstancielle | joue le rôle d'un complément circonstanciel (temps, cause, condition…) | ***After he had his accident**, Humpty couldn't pull himself together.* |

**Relative ou complétive ?** Dans une relative, le pronom relatif remplace un élément manquant de la subordonnée : *the book that I bought \_\_\_*. Dans une complétive, rien ne manque : *I know that he is right.* Et dans *I know **that**.*, *that* est un pronom démonstratif : il n'y a qu'un seul groupe verbal.

**Relatif Ø et conjonction Ø.** La relative sans pronom (*the look he has now*, *the delight he felt*) et la complétive sans *that* (*I think we had better lay-to*, *Do you think you could get up a fit?*) sont des propositions ordinaires, comptées et typées comme si le mot était là : « relative déterminative, relatif Ø (COD de *has*), antécédent *look* » ; « complétive COD de *think*, conjonction Ø ». Le mot absent n'est pas analysé comme un groupe. Une incise peut couper la complétive (*“I think, Mr. Myers,” Lieutenant Simmonds said, “we had better lay-to”*) : la règle du discours direct s'applique (voir plus bas), et la complétive reste COD de *think*. Dans une copie : relatif COD omis, correct (C-REL, partie 2) ; relatif sujet omis (*\*the man called you*), erreur certaine de C-REL.

#### Les propositions non finies

Une proposition non finie est comptée comme une proposition : on donne son type, sa fonction et son sujet implicite (« sujet implicite : *the two men* »). Son groupe verbal a la formule to + BV, BV, -ing ou EN (ou une forme composée : voir 5) et ne porte pas de temps. Étiquette Munro : *Clause* suivi de la fonction (*Clause: Adv*, *Clause: DO*, *Clause: OC*…).

- proposition infinitive : *to raise him* (COD de *tried*), *to seek some* (complément circonstanciel de but) ;
- proposition participiale en -ing : *Depositing the bag carefully in the small boat* (complément circonstanciel de temps) ;
- proposition participiale en EN : *Irritated by the manner in which the order was given* (complément circonstanciel de cause) ;
- proposition gérondive : *his saving Festing from the river* (sujet ; *his*, déterminant possessif, est le sujet du gérondif, tour soutenu ; *him saving* est courant) ;
- proposition absolue, quand le groupe a son propre sujet exprimé : *his voice shaking with anger*, *their bones showing where the cloth had worn away* (complément circonstanciel de manière ou d'accompagnement).

Ne sont pas des propositions : la BV qui suit un modal ou une locution modale (elle appartient au groupe verbal), le participe adjectival (*untutored mind*, *the charred path* ; voir 5, « Participe adjectival ou passif »), le nom en -ing employé seul comme nom (*the meeting*).

**Nom verbal ou proposition gérondive : le critère du complément.** Une forme en -ing précédée d'un déterminant (*the, no, his*) peut être un nom ou un verbe ; on regarde ce qui la suit. Complément en *of*, ou adjectif devant : nom verbal, pas de proposition (*the reading of the will*, *a loud knocking at the door*). Complément direct (COD, complétive, particule) ou adverbe : proposition gérondive, comptée (*there was no mistaking it*, *there is no telling when we shall get any more*, *there was no getting rid of Aunt Letty*). *There is no* + gérondif est un tour figé, « impossible de » : la gérondive est le sujet réel de *there is* ; *no* est un déterminant négatif qui porte sur elle (N-QT, partie 4) ; formule « -ing », sans temps.

**Proposition participiale complément du nom.** Un participe placé après un nom, avec ses compléments, forme une proposition non finie complément du nom (on peut la développer en relative) : *a pencil of light piercing a crack* (= *which pierced*), *a larder stocked with all kinds of provisions*, *Lord Somerville, nearly connected with the Seton family*. Type « proposition non finie (participiale en -ing ou en EN) », fonction « complément du nom *pencil* » ; explicative si elle est entre virgules ; son sujet implicite est le nom complété ; elle compte comme groupe verbal. Munro n'a pas d'étiquette pour le complément du nom : on note la nature seule, *Clause*. À distinguer : après un verbe de perception, c'est un attribut du COD (*saw the esplanade lying in shadow*) ; avec son propre sujet, c'est une proposition absolue. Dans une copie : *\*the man which carrying*, *\*a letter wrote by him* : erreur certaine de V-NF.

**with + proposition absolue ; absolue sans verbe.** *with* (ou *without*) + groupe nominal + forme non finie forme une proposition absolue, dont le groupe nominal est le sujet : *with his fingers playing round the haft of the skinning-knife* (-ing), *with his large cheeks distended*, *with white arms interlaced* (EN postposé). Type « proposition non finie (absolue, introduite par *with*) », fonction complément circonstanciel de manière, d'accompagnement ou de cause (*with the sea driving in thunder…, it was impossible…*) ; Munro *Clause: Adv* ; elle compte comme groupe verbal. Sans verbe, c'est une absolue sans verbe, non comptée (voir « Les ellipses », 1) : *knife in hand*, *with his large hunting-whip under his arm*, *neither able to hurt the other* ; on l'analyse comme un groupe (complément circonstanciel de manière) et on signale *being* sous-entendu. Dans *neither able to hurt the other*, *to hurt the other* reste une proposition non finie, complément de l'adjectif *able*.

**Conjonction + forme non finie ; as if / as though.** Une conjonction de subordination peut introduire une forme non finie, sans sujet ni verbe conjugué : *when compared with him*, *after being repeated*, *while hunting*, *as if to protect it*, *as if frightened by…*, *whether to be pleased or terrified*. Type « proposition non finie introduite par *when* (*as if*…) », fonction circonstancielle (temps, comparaison, concession) ; *whether to* + BV est une interrogative indirecte non finie, COD ; le sujet implicite est celui de la principale ; elle compte comme groupe verbal. *As if / as though* + proposition conjuguée : subordonnée circonstancielle de comparaison hypothétique ; le prétérit y marque l'écart avec la réalité, comme après *if* (*as if he were a curiosity*, *as if the house were being entered by violence*) : C-COND, parties 2 et 4. Dans une copie : *\*as if he is* pour un fait irréel, erreur probable de C-COND ; *\*as if he would*, erreur certaine de C-COND.

**Verbe de perception ou causatif + COD + BV ou -ing.** Après *see, hear, watch, feel, notice* ou *make, let, have*, le COD est le groupe nominal ou le pronom (*them*) ; la forme qui suit forme une proposition non finie dont le COD est le sujet implicite, avec la fonction « attribut du COD » (*Clause: OC*). Sens : BV pour l'action vue en entier (*I saw him fall*), -ing pour l'action vue en cours (*Frank saw them coming*). Au passif, *to* réapparaît (*He was made to wait*, *He was seen to fall*). Marqueur : V-NF, partie 3. Deux visions : la grammaire française parle ici de proposition infinitive (*je les vois venir*).

**Verbe + COD + to + BV ; for + sujet + to + BV.** Le passif sépare deux constructions. Après un verbe d'influence (*ask, tell, order, persuade, compel, force, lead, urge, allow, cause*), le groupe nominal est COD (*them*), et *to* + BV forme une proposition non finie, attribut du COD (*Clause: OC*), comme après un verbe de perception ; le passif est possible (*They were compelled to hoist sail*). Après un verbe de volonté ou de sentiment (*want, wish, like, hate, expect*), *you to come* forme une seule proposition infinitive COD, dont *you* est le sujet ; le passif est impossible (*\*You are wanted to come*). *for* + groupe nominal + *to* + BV : *for* introduit le sujet de l'infinitive (*For a man to kill a half dozen of his own slaves was a sign of…* : proposition infinitive sujet ; *it is impossible for me to say* : extraposition). Ce *for* n'est jamais suivi directement de *to* (*\*I went there for to work* : V-NF, partie 3). Marqueur : V-NF, partie 1 (*\*I want that you come*). Deux visions : la grammaire française parle de proposition infinitive dans les deux cas ; Quirk distingue l'objet + complément (*persuade*) de l'objet propositionnel (*want*).

#### Coordination, juxtaposition, parenthèse

**Deux verbes coordonnés avec un seul sujet** (*Frank saw them coming and met them at the gangway*) font deux propositions ; on précise que la seconde a un sujet non répété.

**for = car.** Après une virgule, un point-virgule ou en début de phrase, *for* suivi d'une proposition conjuguée (sujet + verbe) est une conjonction de coordination de cause, soutenue ou littéraire : *I was uneasy, for I hated being taken from my nice home*. Type : « indépendante coordonnée à P1 par *for* (cause) ». Test : *for* + sujet + verbe conjugué ; sinon *for* est une préposition (*for the first time*) ou introduit le sujet d'une infinitive (voir « Verbe + COD + to + BV »). Différence avec *because* : la proposition en *for* ne peut pas passer en tête (*\*For I hated it, I was uneasy*) et donne une justification après coup. Dans une copie, *for* = car est correct mais soutenu : on le signale (L-REG) ; *For* en tête de phrase pour traduire « Car » est une maladresse à vérifier (T-LIEN). Deux visions : Quirk place *for* entre coordination et subordination ; l'outil retient la coordination, comme les grammaires scolaires.

**Juxtaposition et parenthèse.** Deux propositions sans mot de liaison, séparées par un point-virgule, deux-points, une virgule ou un tiret, sont juxtaposées (*There was a boy's old speckled straw hat on the floor; I took that, too.*) : type « indépendante juxtaposée à P1 » ; la phrase est complexe. Une proposition insérée entre tirets ou parenthèses, sans lien syntaxique (*the advertisements--and they had appeared in every daily…--stated the wages* ; *let's say*), est une parenthèse : type « indépendante en parenthèse », qui coupe P1 ; ses groupes verbaux comptent. Dans un texte littéraire, la juxtaposition par une simple virgule n'est pas une erreur ; dans une copie, c'est la virgule fautive (*comma splice*) : O-PONC, partie 2.

#### Impératif, discours direct, phrase clivée

**Impératif et let.** L'impératif est un groupe verbal conjugué sans sujet exprimé : formule « BV (impératif) », pas de temps grammatical ; on précise le sujet non exprimé (*you*). *Let us / let's* + BV : injonction à la 1re personne du pluriel ; *let him / her / them* + BV : injonction à la 3e personne. Le groupe verbal principal est *let* (impératif), *us* est COD, et la BV qui suit forme une proposition non finie, attribut du COD. La phrase est impérative. Hors de l'impératif (*they might let him know*), *let* est un causatif ordinaire.

**Discours direct et incise.** Les paroles citées et la proposition incise (*said Peter*, *replied the instructor*) sont analysées toutes les deux, et tous leurs groupes verbaux comptent. La citation entière forme un groupe : nature « discours direct », fonction « COD de *replied* », Munro *Clause: DO*. L'incise est la principale. Le type de phrase décrit la phrase-cadre et le type des paroles : « déclarative (discours direct impératif) ». Ordre des mots : *replied the instructor* (nom sujet après le verbe) est l'ordre normal du récit ; *said he* (pronom après le verbe) est vieilli et se signale (S-ORD). Dans une copie, la ponctuation des guillemets relève de O-PONC. Une citation coupée en plusieurs phrases est analysée telle quelle, en signalant la coupure.

**Phrase clivée ou extraposition.** Test : on supprime *It is / It was … that (who)*. Si la phrase qui reste est complète et garde le sens (*Sir Thomas had been driving about … on that day*), c'est une phrase clivée, qui met en relief l'élément encadré : P1 *It was on that day*, principale (« phrase clivée, mise en relief de *on that day* ») ; P2 *that Sir Thomas had been driving about…*, « subordonnée de la clivée », dépend de P1. *that / who* est pronom relatif quand l'élément mis en relief est un groupe nominal (*It was Susan Colkett who spoke*), conjonction quand c'est un complément circonstanciel. Si la suppression est impossible (*It was fortunate that it had not been placed on a stage*), c'est une extraposition : *it* annonce la complétive sujet (S-SUJ, partie 3, et C-SUB). Deux visions : pour *It was then that…*, certaines grammaires voient toujours dans *that* un relatif ; l'outil retient la conjonction pour un complément circonstanciel mis en relief.

#### Les ellipses

1.  Une proposition sans verbe n'est pas comptée : *though untutored*, *the better* dans *The sooner everybody found his or her level the better*, *the three of us now upon the flat top of a tower*. On l'analyse comme un groupe (ici groupe adjectival introduit par *though*, complément circonstanciel de concession) et on signale le verbe sous-entendu (*though [it was] untutored*).
2.  Une proposition réduite à un auxiliaire compte : *nor did he*, *so did we*, *than he was*, *as busy as they had been*, *but I didn't*, *I do wish you wouldn't*. Formule « auxiliaire seul (ellipse du verbe lexical) », temps lu sur l'auxiliaire. Marqueur : T-REP, partie 3.
3.  Le question tag (*won't you?*) n'est pas une proposition et ne compte pas : il est noté avec le type de phrase (« déclarative + question tag ») et rattaché à V-AUX, partie 3.

#### Mots à plusieurs emplois : as, but

**Les emplois de as.** Conjonction de temps (simultanéité) : *As he spoke, Home clenched one hand*, souvent avec un verbe d'action ou Be + ing. Conjonction de cause : *As he was but of mean extraction, he met with no respect*, souvent avec un verbe d'état. Cas ambigu (*As it was swept down the current*) : « circonstancielle de temps », en signalant la lecture causale. Relatif après *such* ou *the same* : *such simple remedies as he had at hand*, *the same dress as they wore* (*as* pronom relatif, COD de *had*). Attribut du COD introduit par *as* : *I regard this fact as an indication…* (*PP: OC*) ; au passif, *is regarded as the natural heir* : attribut du sujet. Comparaison (*as busy as they had been*) : voir « Les ellipses », 2. Marqueurs : C-SUB, C-REL.

**but autre que conjonction.** *but* = « sauf » : préposition (*nothing but pain*, *no one but himself* ; *all but gone* = presque). *but for* + groupe nominal = « sans, n'eût été » : locution prépositionnelle, complément circonstanciel de condition (*It was quite dark but for a pencil of light*). *cannot but* + BV = « ne pouvoir s'empêcher de » : locution modale, la BV appartient au groupe verbal (comme *had better*). *but* = *only* (*he was but of mean extraction*) : adverbe vieilli, qu'on signale. Marqueurs : S-PREP, N-QT.

#### Textes littéraires : inversions et dialecte

Dans un texte littéraire (ou écrit par un locuteur expert), les écarts avec la norme scolaire ne sont pas des erreurs : on les signale avec le code qu'ils recevraient dans une copie.

**Inversions littéraires.** Toute inversion relève de S-ORD, partie 4, plus le marqueur du point en jeu.

- Condition sans *if* : *Had it been…, Were I asked…, Should you need…* : C-COND, partie 4, et S-ORD ; type « subordonnée circonstancielle de condition, sans conjonction (inversion) ».
- Négation ou restriction en tête : *Never had any of them felt so out of place*, *Scarcely had they done so, when…*, *nor did he have…* : S-ORD.
- *so / such* + adjectif en tête : *So absorbed was he…* : S-ORD.
- Adverbe de lieu en tête ou *there* + verbe d'apparition : *There lay a dead man*, *There came a cry of almost anguished relief* : S-ORD (sujet réel postposé).
- Incise : voir « Discours direct et incise ».

Ces inversions ne sont jamais des erreurs dans un texte littéraire ; seules les formes vieillies (*said he*) se signalent.

**Dialecte et langue populaire écrite.** Les formes dialectales ou populaires transcrites (*ain't, warn't, 'em, ye, jest, thet, ther, an', sh'd, joggin'*) sont analysées sur la forme standard qu'elles représentent, que l'on indique : *ain't* = *am / is / are not* ou *have / has not* selon le contexte (*you ain't lifted a hand* = *haven't lifted* : Have + EN au présent) ; *warn't* = *wasn't* ; *'em* = *them* ; *ye* = *you* ; *an'* = *and*. Texte littéraire : pas d'erreur ; un seul signalement par phrase regroupe les formes (L-REG pour le registre, O-ORTH pour l'orthographe dialectale) ; la double négation (*you ain't got no*) se signale aussi (N-QT). Dans une copie, *ain't* est une erreur certaine de L-REG.

#### Les types de phrases

Déclarative (affirmation), interrogative (question), injonctive ou impérative (ordre), exclamative (exclamation).

> **Deux visions :** Munro reprend les quatre types de la grammaire traditionnelle anglaise : *simple, compound* (coordination), *complex* (subordination) et *compound-complex*. Ici, comme dans la tradition française, « complexe » veut dire « plusieurs propositions », coordonnées ou subordonnées. La complétive en *wh-* (*what the troll wanted*) s'appelle aussi « relative nominale » ou « relative sans antécédent ». Sitayeb dit « complétive », Gardelle « subordonnée nominale ». Pour les propositions non finies, Meyer et Munro parlent de *non-finite clause*, et l'outil suit ce choix ; la grammaire scolaire française ne parle de proposition participiale que si le participe a son propre sujet. Quirk décrit un continuum entre nom verbal et gérondif (*no getting rid of* mêle un déterminant, trait du nom, et un complément direct, trait du verbe) ; l'outil tranche par le complément, critère vérifiable par l'élève.

> **Termes anglais :** proposition = *clause* ; phrase = *sentence* ; indépendante = *independent clause* ; subordonnée = *dependent* ou *subordinate clause* ; complétive = *noun clause* (*that-clause*, *wh-clause*) ; relative = *relative clause* ; circonstancielle = *adverbial clause* ; relative déterminative / explicative = *restrictive / non-restrictive* ; déclarative, interrogative, impérative, exclamative = *declarative, interrogative, imperative, exclamatory* ; proposition conjuguée / non finie = *finite / non-finite clause* ; proposition absolue = *absolute clause* ; gérondif = *gerund* ; nom verbal = *verbal noun* ; relatif Ø = *zero relative* ; phrase clivée = *cleft sentence* ; extraposition = *extraposition* ; discours direct = *direct speech* ; incise = *reporting clause* ; juxtaposition = *asyndetic coordination* ; parenthèse = *parenthetical clause* ; question tag = *tag question*.

### 7. Des bases aux marqueurs d'erreurs

*Repère CECRL : Pour tous les niveaux*

La grille de correction compte sept domaines. Chacun s'appuie sur une des notions de cette page et se divise en marqueurs.

**V · Groupe verbal** (formule, temps, aspect, voix, modalité)

- `V-S` le -s de la 3e personne
- `V-ED` prétérit et participe passé
- `V-T` temps mal choisi
- `V-ASP` aspect mal choisi
- `V-MOD` modal mal choisi ou mal construit
- `V-GV` construction du verbe
- `V-AUX` DO oublié ou mal utilisé
- `V-PASS` voix passive
- `V-NF` forme non finie (to + BV, -ing, BV)
- `V-PART` verbe à particule ou prépositionnel

**N · Groupe nominal** (déterminant, nombre, génitif, adjectif, pronom)

- `N-DET` article ou déterminant
- `N-NB` nombre, dénombrable ou indénombrable
- `N-GEN` génitif (’s ou of)
- `N-ADJ` place et accord de l’adjectif
- `N-PRO` pronom
- `N-QT` quantifieur

**S · Syntaxe** (fonctions et ordre des groupes)

- `S-ORD` ordre des mots
- `S-SUJ` sujet manquant
- `S-PREP` préposition

**C · Phrase complexe** (propositions et subordonnées)

- `C-SUB` subordonnant ou temps dans la subordonnée
- `C-REL` proposition relative
- `C-COND` hypothèse en if
- `C-IND` discours indirect

**L · Lexique** (les mots et leur emploi)

- `L-FA` faux ami
- `L-CALQ` calque du français
- `L-MOT` mot impropre ou collocation
- `L-REG` registre

**O · Orthographe** (l'écrit)

- `O-ORTH` orthographe
- `O-HOM` homophone
- `O-MAJ` majuscule
- `O-PONC` ponctuation

**T · Texte** (le lien entre les phrases)

- `T-LIEN` connecteur ou enchaînement
- `T-REF` référence ambiguë
- `T-REP` répétition

Devant un marqueur, posez-vous les questions de cette page : de quel groupe s'agit-il ? quel est son noyau ? quelle est sa fonction ? combien de groupes verbaux contient la phrase ?

## 8. Règles complètes par marqueur

Pour chaque marqueur : la fiche de règle (synthèse, erreurs typiques, autres appellations, sources), puis la règle détaillée de la leçon, partie par partie, avec son niveau CECRL. Les énoncés anglais y servent d'illustration de la règle, pas de modèles d'exercices.

### V · Domaine verbal

#### Le groupe verbal (main verb constituent)

Le groupe verbal contient un **verbe lexical** (obligatoire) et des **auxiliaires** (facultatifs), toujours dans cet ordre :

**(Modal) + (Have + EN) + (Be + ing) + (Be + EN du passif) + VERBE LEXICAL**

e.g. : *The letter **might have been being written*** est théoriquement possible ; en pratique : *It **must have been** stolen. / She **has been waiting** for hours.*

**Deux règles de base :**

1.  Le **temps** (présent ou prétérit) se lit **sur le premier élément** du groupe, et **une seule fois** : *\*Did he left?* → *Did he leave?*
2.  Chaque auxiliaire impose la forme de l’élément qui le suit : modal → base verbale (BV) ; Have → participe passé (EN) ; Be (aspect) → -ing ; Be (passif) → EN.

Attention : une forme en -ing seule n’est pas l’aspect Be + ing (*strolling around and smoking*, Gardelle).

> **Autres appellations.** *Main verb constituent* (Munro) = *verb phrase* (Meyer) = groupe verbal ou syntagme verbal (grammaires françaises). *Past participle* (Munro) = *-ed participle* (Meyer) = EN (notation énonciative).

*Sources : Munro ch. 5 ; Meyer ch. 5 ; Gardelle p. 21.*

#### V-S : Le -s de la 3e personne et l'accord sujet-verbe

- Intitulé de la grille : le -s de la 3e personne
- Niveaux CECRL : A1-C1
- En bref : Au présent simple, le verbe prend -s quand le sujet est à la 3e personne du singulier. Toute la difficulté est de bien repérer ce sujet.

**Fiche de règle**

**La règle.** Au présent, le verbe prend **-s** avec un sujet à la 3e personne du singulier (*he, she, it*, un nom singulier) : *She read**s**.* Rien ailleurs : *I read, they read.*

**Pas de -s** : après un modal (*\*he cans*), après *to* (*\*to sits*), après *does/did* (*\*Does he plays?*), et sur le verbe quand un auxiliaire porte déjà le temps.

**Orthographe** : *-es* après -s, -sh, -ch, -x, -o (*watches, goes*) ; consonne + *y* → *-ies* (*studies*). Formes irrégulières : *is, has.*

**Accord** : le verbe s’accorde avec le **noyau** du sujet (*\*The guys was busy* → *were*). Les collectifs (*police, people*) s’accordent au pluriel (voir N-NB).

*Sources : Meyer ch. 6 ; Sitayeb, fiche 26 « Le présent » ; Munro p. 70.*

**Règle détaillée par niveau**

##### 1. La règle de base (Repère CECRL : A1)

Au présent simple, on ajoute **-s** au verbe quand le sujet est *he, she, it* ou un groupe nominal singulier.

| Sujet | Verbe | Exemple |
|---|---|---|
| I, you, we, they, nom pluriel | base verbale | *My parents work in Rennes.* |
| he, she, it, nom singulier | base verbale + -s | *My father works in Rennes.* |

**Pas de -s** après un modal, après *to*, après *does / doesn't* : *She can swim. / She wants to swim. / Does she swim? / She doesn't swim.*

##### 2. L'orthographe : -s, -es, -ies (Repère CECRL : A1)

- Après -s, -sh, -ch, -x, -o : **-es** → *watches, washes, goes, does, fixes*.
- Consonne + y : **-ies** → *study → studies, fly → flies* ; mais voyelle + y : *play → plays*.
- *have* → **has**.

##### 3. Trouver le vrai sujet (Repère CECRL : A1-B1)

Le verbe s'accorde avec le **noyau** du groupe nominal sujet, pas avec le nom le plus proche.

- *The keys to the cabinet **are** missing.* (noyau : *keys*)
- *One of my friends **lives** in Leeds.* (noyau : *one*)
- *Everybody **knows** the answer.* (*everybody, nobody, each, every* + singulier)
- *There **are** two problems.* (*there is / are* s'accorde avec le nom qui suit)
- Relative : *people who **live** here / a girl who **lives** here* (accord avec l'antécédent).

##### 4. Cas plus fins (Repère CECRL : B2-C1)

- *The number of tourists **has** increased*, mais *A number of tourists **have** complained.*
- Sujets coordonnés : *My brother and my sister **are** here.* Avec *neither … nor*, accord avec le plus proche : *Neither the teacher nor the pupils **were** there.*
- *police, people* + pluriel ; *news, maths* + singulier : *The news **is** bad.*
- Subjonctif « mandatif » : *The doctor insisted that she **take** a rest* (pas de -s : ce n'est pas une faute).

> **Termes anglais :** accord sujet-verbe = *subject-verb agreement* ; 3e personne du singulier = *third person singular* ; noyau = *head*.

*Sources de la leçon : Munro ch. 3 ; Sitayeb, fiche 26 ; Quirk et al. 1985, ch. 10 ; Dagneaux et al. 1998.*

#### V-ED : Le prétérit et le participe passé

- Intitulé de la grille : prétérit et participe passé
- Niveaux CECRL : A1-B2
- En bref : Le prétérit (ED) et le participe passé (EN) ont souvent la même forme pour les verbes réguliers, mais pas pour les irréguliers. Il faut connaître les trois formes.

**Fiche de règle**

**La règle.** Verbes réguliers : **-ed** au prétérit et au participe passé (*worked, has worked*). Orthographe : consonne doublée après consonne + voyelle + consonne accentuée (*stopped*), *-ied* après consonne + *y* (*studied*).

Verbes irréguliers : il faut connaître les trois formes, base / prétérit / participe passé (*drink, drank, drunk* ; *drive, drove, driven*). Erreur typique : régulariser (*\*drived, \*goed*).

Le prétérit s’emploie **sans auxiliaire** ; le participe passé **après Have ou Be** : *\*I have drank* → *I have drunk.*

*Sources : Munro ch. 3, ch. 5 et p. 69 ; Meyer ch. 6.*

**Règle détaillée par niveau**

##### 1. Les verbes réguliers (Repère CECRL : A1)

Base verbale + **-ed** : *play → played, work → worked*. Même forme au prétérit et au participe passé.

- -e final : *live → lived*.
- Consonne + y : *study → studied* ; voyelle + y : *play → played*.
- Consonne doublée après une voyelle brève accentuée : *stop → stopped, plan → planned, prefer → preferred* (mais *visit → visited*).

##### 2. Les verbes irréguliers : trois formes (Repère CECRL : A1-A2)

| Base verbale | Prétérit | Participe passé |
|---|---|---|
| go | went | gone |
| write | wrote | written |
| buy | bought | bought |
| see | saw | seen |
| fall | fell | fallen |
| feel | felt | felt |

On n'invente pas de forme régulière : *\*buyed, \*writed, \*falled*.

##### 3. Quelle forme après quel élément ? (Repère CECRL : A2-B1)

- Prétérit seul, pour un fait passé : *I **went** to London.*
- Participe passé après *have* (Have + EN) et après *be* au passif (Be + EN) : *I have **gone**. / It was **written** in 1900.*
- Après *did / didn't*, base verbale : *Did you **go**?* (voir V-GV).

##### 4. Paires à ne pas confondre (Repère CECRL : B1-B2)

- *rise, rose, risen* (monter, intransitif) / *raise, raised, raised* (lever, transitif) : *Prices have risen. / They raised prices.*
- *lie, lay, lain* (être allongé) / *lay, laid, laid* (poser).
- *find, found, found* (trouver) / *found, founded, founded* (fonder) : *The university was founded in 1900.*
- *born* : *I was born in 2011* (passif figé, au prétérit).

> **Termes anglais :** prétérit = *past tense, preterite* ; participe passé = *past participle* ; verbe irrégulier = *irregular verb*.

*Sources de la leçon : Munro ch. 3 ; Sitayeb, fiche 25 et annexe 4 ; Swan PEU, liste des verbes irréguliers ; Spiers 1848, tableaux de conjugaison.*

#### V-T : Choisir le temps : présent, prétérit, Have + EN

- Intitulé de la grille : temps mal choisi
- Niveaux CECRL : A1-C1
- En bref : Les francophones confondent surtout le présent et le prétérit, et le prétérit et Have + EN (present perfect). Le choix dépend du lien avec le moment où l'on parle.

**Fiche de règle**

**La règle.** L’anglais a **deux temps** : le présent et le prétérit. Le temps grammatical n’est pas le temps chronologique : *I’m leaving tomorrow* est au présent mais parle du futur.

- **Présent** : vérités générales, habitudes, propriétés du sujet (*Water boils at 100°C. / He buys clothes at Costco’s.*).
- **Prétérit** : événement coupé du moment présent, souvent daté (*Joe called me yesterday.*).
- **Have + EN au présent** (*present perfect*) : bilan au moment présent, lien avec maintenant. **Pas avec une date passée précise** : *\*Joe has called me yesterday.* Avec *for / since* pour une situation qui dure encore : *I **have lived** here for three years* (et non *\*I live here since*, calque du français).
- **Expression du futur** : *will* + BV (prédiction), *be going to* (mouvement déjà engagé : *Look at those clouds, it’s going to rain*), Be + ing (projet organisé), présent (horaire, programme). Après *when, as soon as, until* : présent, pas *will* (*I’ll call you when she arrives*).

> **Deux visions.** *Present tense / past tense* (Munro) : on parle de « present simple » et « past simple » dans beaucoup de manuels. Adamczewski refuse « simple » et dit **présent** ou **prétérit**, de phase 1 (sans Be + ing) ou de phase 2 (avec Be + ing). Pour *It’s time you **went***, la tradition parle de « prétérit modal », une étiquette qu’Adamczewski juge descriptive mais non explicative : *-ed* y marque une distance par rapport à la réalité, pas le passé.

*Sources : Munro ch. 5 et 6, p. 69 ; Grellet 3.3 ; Sitayeb, « L’expression de la futurité » ; Adamczewski ch. 2 et 6.*

**Règle détaillée par niveau**

##### 1. Présent simple ou prétérit ? (Repère CECRL : A1-A2)

Le **présent** parle de ce qui est vrai maintenant ou habituellement ; le **prétérit** d'un fait coupé du présent, souvent daté.

- *She lives in Paris.* (aujourd'hui)
- *She lived in Paris in 2015.* (fini)

Dans un récit au passé, on garde le prétérit d'une phrase à l'autre : le temps se choisit pour le texte, pas phrase par phrase.

##### 2. Prétérit ou Have + EN au présent ? (Repère CECRL : B1-B2)

| Have + EN au présent (present perfect) | Prétérit |
|---|---|
| bilan au moment présent, sans date | fait passé daté ou situé |
| *I have lost my keys. (je ne les ai pas)* | *I lost my keys yesterday.* |
| *Have you ever been to Rome?* | *When did you go to Rome?* |

Une date passée précise (*yesterday, last week, in 2019, ago*) exclut Have + EN : *\*I have seen him yesterday* → *I saw him yesterday.*

##### 3. « Depuis », « il y a », « venir de » (Repère CECRL : B1)

| Français | Anglais |
|---|---|
| J'habite ici depuis 2015 / depuis trois ans. | *I have lived here since 2015 / for three years.* |
| Depuis combien de temps apprends-tu l'anglais ? | *How long have you been learning English?* |
| Je l'ai vue il y a deux jours. | *I saw her two days ago.* |
| Je viens de finir. | *I've just finished.* |
| C'est la première fois que je mange des sushis. | *It's the first time I have eaten sushi.* |

*for* + durée, *since* + point de départ ; le présent simple est impossible : *\*I live here since 2015.*

##### 4. Expression du futur (Repère CECRL : A2-B2)

L'anglais n'a pas de temps futur. On choisit selon le point de vue :

- *will* + BV : prédiction, décision prise sur le moment (*I'll get it!*).
- *be going to* : intention, ou prévision fondée sur un indice présent (*Look at the clouds: it's going to rain.*).
- Be + ing : projet déjà arrangé (*We're flying to Rome on Friday.*).
- Présent simple : horaire (*The train leaves at 6.*) et après *when, as soon as* (voir C-SUB).

> **Deux visions :** Munro parle de *present tense / past tense* ; les manuels scolaires disent « présent simple » et « prétérit ». Granger (1999) critique les règles qui font d'un adverbe un déclencheur automatique du temps : c'est le sens global qui décide.

> **Termes anglais :** temps = *tense* ; Have + EN au présent = *present perfect* ; prétérit = *past simple* ; expression du futur = *future reference*.

*Sources de la leçon : Munro ch. 5 et 6 ; Sitayeb, fiches 23 à 26 et 28 (« Le futur ») ; Adamczewski ch. 2 et 6 ; Granger 1999.*

#### V-ASP : L'aspect : Be + ing et Have + EN

- Intitulé de la grille : aspect mal choisi
- Niveaux CECRL : A1-C1
- En bref : L'aspect dit comment l'énonciateur regarde l'action : de l'intérieur, en cours (Be + ing), ou par son bilan (Have + EN).

**Fiche de règle**

**Be + ing (aspect progressif).** Avec Be + ing, on se place **à l’intérieur** de l’action : elle est **déjà engagée** au moment dont on parle, et on la regarde se dérouler ou on la commente. Sans Be + ing, on présente l’action **de l’extérieur**, comme un simple fait.

- Action en cours : *She is reading.*
- Futur décidé : *I’m leaving tomorrow.*
- Commentaire d’une situation déjà connue : *I’m taking my umbrella because…*
- Agacement, jugement : *He’s always complaining.*
- **Verbes d’état** : les verbes de connaissance et d’opinion (*know, believe, understand, own*) n’ont pas de déroulement interne et refusent Be + ing : *\*I am knowing.* Mais certains verbes d’état l’acceptent pour un **comportement passager** : *You’re being silly* (tu fais l’idiot en ce moment, tu n’es pas idiot).

**Have + EN (aspect parfait).** On regarde l’action **depuis un moment repère**, pour en faire le bilan : au présent, le repère est maintenant (*I have finished*) ; au prétérit (past perfect), c’est un moment du passé (*When I arrived, they had left*).

**Les deux ensemble** : *I have been waiting for two hours* (bilan d’une action encore en cours).

> **Deux visions.** Munro et Meyer parlent d’aspect **progressif** (ou continu) et **perfectif**. Adamczewski parle de **phase 2** pour Be + ing : le prédicat est déjà présupposé, repris du contexte, et l’énonciateur le commente. La formulation de cette fiche relie les deux. *Past perfect* (Munro, Meyer, Sitayeb) = *pluperfect* (grammaires plus anciennes) = Had + EN.

*Sources : Munro ch. 5 et 6 ; Meyer ch. 5 et 6 ; Sitayeb, « La forme BE + -ING » ; Adamczewski ch. 2 et 5.*

**Règle détaillée par niveau**

##### 1. Be + ing : l'action en cours (Repère CECRL : A1-A2)

Avec Be + ing, on se place **à l'intérieur** de l'action, déjà engagée.

- *Listen! The baby is crying.* (maintenant)
- *When I arrived, she was cooking.* (déjà en cours)

Comparer : *She smokes* (habitude) / *She is smoking* (en ce moment).

##### 2. Verbes qui refusent en général Be + ing (Repère CECRL : A2-B1)

Les verbes d'état, de perception involontaire, de pensée et de goût ne se mettent pas en général à la forme Be + ing : *know, believe, understand, like, love, want, need, belong, seem, hear, see*.

*\*I am knowing the answer* → *I know the answer.*

Quand le sens change, Be + ing redevient possible : *I'm thinking about my holidays* (activité) / *I think it's a good idea* (opinion). *You're being silly* : comportement passager.

##### 3. Have + EN : le bilan (Repère CECRL : B1)

Have + EN fait le bilan d'une action depuis un moment repère : maintenant (au présent) ou un moment passé (au prétérit).

- *I have finished.* (bilan présent)
- *When I arrived, the film had started.* (antériorité dans le passé)

Pas de *had* + EN sans repère passé : *\*I had met Paul* (sans autre moment passé) → *I met Paul.*

##### 4. Les deux aspects ensemble (Repère CECRL : B1-C1)

*She has been waiting for hours* : bilan (Have + EN) d'une activité qui dure (Be + ing).

Comparer : *I've read three books this month* (résultat compté) / *I've been reading all afternoon* (activité).

Habitude passée : *When I was little, I used to walk to school* (et non *\*I was walking*).

> **Deux visions :** Munro et Meyer parlent d'aspect progressif (ou continu) et perfectif. Adamczewski voit dans Be + ing une opération de « phase 2 » : l'action est déjà connue, reprise du contexte, et l'énonciateur la commente.

> **Termes anglais :** aspect progressif = *progressive / continuous aspect* ; aspect parfait = *perfect aspect* ; verbe d'état = *stative verb*.

*Sources de la leçon : Munro ch. 5 et 6 ; Meyer ch. 5 et 6 ; Adamczewski ch. 2 ; Sitayeb, fiches 22 et 23 ; Granger 1999.*

#### V-MOD : Les modaux

- Intitulé de la grille : modal mal choisi ou mal construit
- Niveaux CECRL : A1-C1
- En bref : Un modal (can, may, must, should, will…) exprime le point de vue de l'énonciateur. Il a une construction très fixe.

**Fiche de règle**

**La forme.** Un modal (*can, could, may, might, must, shall, should, will, would*) n’a **jamais de -s**, n’est **jamais suivi de to**, n’utilise **jamais do**, n’a **ni -ing ni infinitif**, et est suivi de la **base verbale (BV)** : *\*He must to go, \*He cans, \*Do you can?* Un seul modal par groupe verbal : *\*She might could come.*

**Deux grandes valeurs :**

- **Radicale** (obligation, permission, capacité) : *You must read that book. / You may open the window. / I can swim.*
- **Épistémique** (probabilité) : *She must be over 80. / It may rain.*

**Pièges fréquents :**

- *Must* épistémique au négatif devient *can’t* : *He can’t be at the library* (*\*mustn’t* = interdiction).
- *Mustn’t* (interdiction) ≠ *don’t have to* (pas nécessaire). *\*I haven’t to go* → *I don’t have to go.*
- *Must* n’a pas de prétérit : on emploie *had to* dans un récit.
- Pour parler du passé : modal + Have + EN → *I must have forgotten it.*

> **Deux visions.** Munro et Sitayeb présentent les modaux par paires présent / prétérit (*can/could, will/would, shall/should*) et Sitayeb appelle *would* « conditionnel » dans *If it rained, we would need…* Adamczewski et Gardelle refusent ces étiquettes : *could* n’est pas toujours un passé (*Could you open the window?*) et l’anglais n’a pas de conditionnel ; ils parlent de **valeur hypothétique** de *would*. Les valeurs se nomment aussi différemment : **radicale** (Sitayeb, Gardelle) = **déontique + dynamique** (Munro) ; **épistémique** est commun à tous.

*Sources : Munro ch. 7 et p. 72 ; Sitayeb, fiches 16 à 20 ; Adamczewski ch. 6.*

**Règle détaillée par niveau**

##### 1. La construction (Repère CECRL : A1-A2)

Modal + **base verbale**, sans *to*, sans -s, sans *do*.

*\*He must to go, \*She cans swim, \*Do you can come?* → *He must go. She can swim. Can you come?*

Un seul modal par groupe verbal : *\*I will can come* → *I'll be able to come.*

##### 2. Valeur radicale et valeur épistémique (Repère CECRL : A2-B1)

| Valeur radicale (obligation, permission, capacité) | Valeur épistémique (probabilité) |
|---|---|
| *You must wear a helmet.* | *She must be over 80.* |
| *You may leave now.* | *It may rain tonight.* |
| *He can swim.* | *He can't be at home: his car is gone.* |

##### 3. Obligation, absence d'obligation, interdiction (Repère CECRL : A2-B1)

- *You must / have to leave.* (obligation)
- *You mustn't smoke here.* (interdiction)
- *You don't have to come / You needn't come.* (pas obligé)
- Au passé, *must* n'existe pas : *I had to leave.*
- Réussir à : *I finally managed to open the door* (et non *\*I could* pour une réussite ponctuelle).

##### 4. Modal + have + EN (Repère CECRL : B2-C1)

- Reproche : *He should have told me.* (il aurait dû)
- Déduction sur le passé : *He must have forgotten.*
- Possibilité passée : *She may / might have missed the bus.*
- *You needn't have cooked* : tu l'as fait, mais ce n'était pas nécessaire.

> **Deux visions :** Munro présente *can/could, will/would* comme des paires présent/prétérit ; Adamczewski et Gardelle refusent cette lecture : *Could you open the window?* ne parle pas du passé. L'anglais n'a ni futur ni conditionnel : *will* et *would* sont des modaux.

> **Termes anglais :** modal = *modal verb* ; valeur radicale = *root / deontic* ; valeur épistémique = *epistemic*.

##### 5. Locutions modales et emplois particuliers (Repère CECRL : B1-B2)

Ces locutions complètent les modaux ; elles se conjuguent (sauf *had better*) et prennent *to*, sauf *would rather* et *had better*.

- Habitude passée révolue : *I used to live in Paris.* (B1) ; avec un verbe d'action, aussi *would* : *Every summer we would go to the sea.* (B2). Pas de *would* avec un verbe d'état : *\*I would live in Paris*.
- Préférence : *I'd rather stay at home.* (+ BV, sans *to*).
- Ce qui est attendu ou permis : *You're supposed to arrive at eight. / We aren't allowed to use phones.*
- Ce qui est prévu ou ordonné, *be to* + BV (B2, écrit) : *The President is to visit Rome next week. / You are to stay here.*
- Capacité passée : *He could swim when he was five* (capacité générale) ; pour une réussite ponctuelle, *was able to* ou *managed to* : *He was able to escape* (pas *\*he could escape* pour un fait réussi).

##### Compléments d'analyse : locutions modales, could, should hypothétique

Ces compléments servent à l'analyse d'un énoncé ; ils ne forment pas une partie de leçon. Pour rattacher ces formes à une partie : *had better, have to, ought to, need* à la partie 3 ; *would rather, be to, dare*, *could* et *should* hypothétique à la partie 2 ; *used to* à V-NF, partie 4 ; *be going to* à V-T, partie 4.

Ces locutions font partie du groupe verbal : la BV qui les suit n'est pas une proposition non finie, et l'ensemble compte pour un seul groupe verbal.

Niveaux (voir section 5) : *have to, ought to, used to, had better, would rather* : B1 ; *be to*, *need* et *dare* semi-modaux : B2 ; *could* de capacité passée : B2 ; *should* hypothétique : à reconnaître en C1, jamais exigé à l'écrit.

| Locution | Formule | Temps | Valeur |
|---|---|---|---|
| *had better* + BV | locution figée + BV | — (figée ; renvoie au présent ou à l'avenir) | conseil fort (*You had better come*) |
| *would rather* + BV | modal + *rather* + BV | — (modal) | préférence |
| *be to* + BV | Be + to + BV | lu sur *be* | arrangement prévu ou ordre (*Miss Rose is to take the bouquet*) |
| *have to* + BV | Have + to + BV | lu sur *have* | obligation extérieure (*I had to leave*) |
| *be going to* + BV | Be + going to + BV | lu sur *be* | expression du futur : intention ou indice présent (*It's going to rain*) ; voir V-T, partie 4 |
| *used to* + BV | *used to* + BV | prétérit | habitude révolue (voir aussi V-NF, partie 4) |
| *ought to* + BV | modal + to + BV | — (modal) | obligation morale ou probabilité |
| *need, dare* + BV | modal + BV | — (modal) | seulement en phrase négative ou interrogative (*there need not be*) ; ailleurs, verbes lexicaux (*He needs to go*) |

*could* + BV peut exprimer une capacité générale située dans le passé (*At first she could see no injury*) : « *could* : valeur radicale (capacité), repère passé ». On ne dit pas que *could* est « le passé de *can* » : on décrit sa valeur dans le contexte. Pour une réussite ponctuelle, on attend *managed to* (partie 3).

*should* avec *I* ou *we* peut avoir la valeur hypothétique de *would* (*What I should have done had all gone well I do not know*) : britannique, soutenu et vieilli ; « *should* : valeur hypothétique (= *would*) », signalé en L-REG, jamais une erreur. Ne pas confondre avec le *should* de conseil ou de reproche (*He should have told me*).

*Sources de la leçon : Munro ch. 7 et 9 ; Adamczewski ch. 4 ; Gardelle ; Sitayeb, fiches 16 à 20 ; Grellet 3.4.*

#### V-GV : La construction du verbe

- Intitulé de la grille : construction du verbe
- Niveaux CECRL : A1-B2
- En bref : Ce marqueur couvre deux erreurs : la formule du groupe verbal n'est pas respectée (Did he went?), ou les compléments du verbe sont mal construits (explain me).

**Fiche de règle**

Ce marqueur couvre deux types d’erreurs.

**(a) La formule du groupe verbal** (voir plus haut) n’est pas respectée :

- Temps marqué deux fois : *\*Did he left?* → *Did he leave?*
- Forme oubliée après l’auxiliaire : *\*She was work* → *was working* ; *\*He has went* → *has gone.*
- Ordre des auxiliaires inversé, ou modal suivi d’une forme conjuguée : *\*He must went.*

**(b) La construction des compléments du verbe** n’est pas respectée :

- Verbe transitif direct en anglais, construit avec une préposition en français : *\*We discussed about the problem* → *We discussed the problem* ; de même *enter a room, answer a question, phone someone, attend a meeting, lack something, resemble someone*.
- Verbe sans double complément d’objet : *explain, describe, suggest, say, introduce* refusent la construction verbe + COI + COD (*\*Can you explain me this rule?* → *explain this rule to me*), contrairement à *give, tell, show, send*. Au passif : *\*I was explained the rule* → *The rule was explained to me*.
- *Say* / *tell* : *\*She said me that…* → *She told me that…* ou *She said to me that…*

Quand c’est le choix de la préposition qui est en cause (*\*depend of* → *depend on*), on emploie S-PREP.

*Sources : Munro ch. 5 et p. 70 ; Swan, Practical English Usage, entrées « explain » et « verbs with and without prepositions » ; Huddleston et Pullum 2002, ch. 4.*

**Règle détaillée par niveau**

##### 1. La formule du groupe verbal (Repère CECRL : A1-A2)

(Modal) + (Have + EN) + (Be + ing) + (Be + EN) + VERBE LEXICAL

- Le temps se marque **une seule fois**, sur le premier élément : *\*Did he left?* → *Did he leave?*
- Chaque auxiliaire impose la forme de l'élément qui suit : modal → BV, *have* → EN, *be* (aspect) → -ing, *be* (passif) → EN : *\*She was work* → *She was working* ; *\*He has went* → *He has gone.*

##### 2. Verbes transitifs directs en anglais (Repère CECRL : A2-B1)

Certains verbes prennent un COD sans préposition en anglais, alors que le français met une préposition :

*discuss a problem* (discuter *de*), *enter a room* (entrer *dans*), *answer a question* (répondre *à*), *phone someone*, *attend a meeting*, *resemble someone*, *lack something*.

À l'inverse : *listen to, wait for, look at*.

##### 3. Verbes sans double complément (Repère CECRL : A2-B1)

*give, tell, show, send, offer* acceptent verbe + COI + COD : *She gave me a book.*

*explain, describe, suggest, say, introduce* le refusent : *\*Can you explain me this rule?* → *Can you explain this rule to me?*

Au passif : *\*I was explained the rule* → *The rule was explained to me.*

##### 4. Say ou tell ? (Repère CECRL : A2-B1)

- *tell* + personne : *She told me the truth. / She told me that she was tired.*
- *say* + chose (ou *say to* + personne) : *She said that she was tired. / She said hello to me.*
- *\*She said me that…* est fautif.

Quand seul le choix de la préposition est en cause (*\*depend of*), on emploie S-PREP.

> **Termes anglais :** groupe verbal = *verb phrase* ; complémentation = *complementation* ; transitif direct = *transitive* ; double complément = *ditransitive*.

*Sources de la leçon : Munro ch. 5 et p. 70 ; Swan PEU, entrées « explain », « say and tell » ; Huddleston & Pullum 2002, ch. 4.*

#### V-AUX : L'auxiliaire do : questions et négations

- Intitulé de la grille : DO oublié ou mal utilisé
- Niveaux CECRL : A1-B2
- En bref : Pour poser une question ou nier, l'anglais a besoin d'un auxiliaire. S'il n'y en a pas, on ajoute do, does ou did.

**Fiche de règle**

**La règle.** Pour la négation et la question, il faut un auxiliaire. Si le groupe verbal n’en contient pas (et que le verbe n’est pas *be*), on ajoute **do / does / did**, qui porte le temps : *She doesn’t like it. / Did you see him?*

**Question** : l’auxiliaire passe **devant le sujet**, même après un mot interrogatif : *\*Why you don’t come?* → *Why don’t you come?*

**Do emphatique** : *I **do** like it!* ; **do de reprise** : *Do you love me? Yes, I do.*

Attention : *do* lexical (*do the dishes*) est un vrai verbe, à distinguer de l’auxiliaire.

*Sources : Munro ch. 9 et 10, p. 72 ; Sitayeb, fiche 15 ; Adamczewski ch. 4.*

**Règle détaillée par niveau**

##### 1. La négation (Repère CECRL : A1)

Sujet + **do / does / did + not** + base verbale : *I don't like spinach. She doesn't work. They didn't come.*

S'il y a déjà un auxiliaire ou *be*, on ajoute *not* après lui : *She isn't here. I can't swim. He hasn't finished.*

*\*I not like* et *\*I like not* sont fautifs (le second est archaïque, chez Spiers).

##### 2. La question (Repère CECRL : A1-A2)

Auxiliaire **devant** le sujet, même après un mot interrogatif :

*Do you like jazz? / Where does your sister live? / Why didn't you come?*

*\*Where your sister lives?* / *\*Why you don't come?* sont fautifs.

Pas de *do* quand le mot interrogatif est sujet : *Who called you? What happened?*

##### 3. Reprises et tags (Repère CECRL : A2-B1)

- Réponse courte : *Do you love me? — Yes, I do.*
- Question-tag : *She likes jazz, doesn't she?*
- « Moi aussi / moi non plus » : *So do I. / Neither do I.*

##### 4. Do d'insistance et double négation (Repère CECRL : B1-B2)

- *I **did** lock the door!* : *do* accentué insiste sur la vérité de l'énoncé. Analyse : formule « DO (emphatique) + BV », temps lu sur DO (*I do wish you wouldn't*, *they did know that…*). Ce n'est jamais une erreur en soi ; seule la forme qui suit peut être fautive (*\*I did went* : V-ED).
- Une seule négation : *\*I don't never eat meat* → *I never eat meat / I don't ever eat meat.*
- *do* peut aussi être un verbe lexical : *Did you do your homework?*

> **Termes anglais :** auxiliaire = *auxiliary* ; do d'appui = *do-support* ; question-tag = *question tag*.

*Sources de la leçon : Munro ch. 9 et 10 ; Sitayeb, fiche 15 ; Adamczewski ch. 4 ; Spiers 1848, § 106-108.*

#### V-PASS : La voix passive

- Intitulé de la grille : voix passive
- Niveaux CECRL : A1-C1
- En bref : Au passif, le COD de la phrase active devient le sujet. On l'emploie pour mettre l'objet en avant ou quand l'agent n'est pas important.

**Fiche de règle**

**La règle.** Passif = **Be + EN** ; le temps se lit sur *be* : *The house **was built** in 1900.* L’agent (*by…*) est souvent absent : le passif sert à faire de l’objet le **point de départ** de la phrase.

Erreurs typiques : actif à la place du passif (*\*This chair needs to fix* → *needs to be fixed* ou *needs fixing*) ; traduction de « on » par *one* au lieu d’un passif (*On m’a dit* → *I was told*).

Seuls les verbes **transitifs** se mettent au passif, et certains transitifs le refusent : *fit, have* (au sens de posséder), *lack, resemble, suit* (Swan).

*Sources : Munro p. 69 ; Sitayeb, fiche 21 ; Adamczewski ch. 7 ; Grellet 4.3.*

**Règle détaillée par niveau**

##### 1. La forme (Repère CECRL : A1-A2)

Be (au temps voulu) + participe passé (EN)

- *English is spoken here. / It is made of wood.* (présent)
- *The house was built in 1900. / I was born in Lyon.* (prétérit)

L'agent est introduit par *by* seulement s'il est utile.

##### 2. Quels verbes ? (Repère CECRL : B1)

Seuls les verbes qui ont un COD passent au passif : *\*He was died* est impossible. Certains transitifs le refusent aussi : *fit, have* (au sens de posséder), *lack, resemble, suit*.

Le COI peut devenir sujet : *They offered me a job → I was offered a job.* Mais pas avec *explain, describe* : *The rule was explained to me.*

##### 3. Traduire « on » (Repère CECRL : B1)

« On » se rend très souvent par un passif : *On m'a volé mon vélo → My bike was stolen. On m'a dit… → I was told…*

Ou par *people / they / someone* : *People say he is rich.* *One* est rare et soutenu.

##### 4. Formes composées et constructions particulières (Repère CECRL : B1-C1)

Formes composées : *The room is being cleaned* (Be + ing, B1) ; *The house has been sold* (Have + EN) ; *It must be done* (modal, B2) ; *He wants to be seen* (infinitif, B2). Passif en *get*, plus familier : *They got married. He got hurt.* (B1). Verbe à particule : la particule reste après le verbe (*The children were looked after*).

- Actif à sens passif : *This book sells well.*
- *need* + -ing : *The car needs washing / needs to be washed* (pas *\*needs to wash*).
- Causatif : *I had my hair cut.* (je me suis fait couper)
- *make* au passif prend *to* : *We were made to wait.*
- *He is said to be rich. / It is believed that…*

> **Termes anglais :** voix passive = *passive voice* ; complément d'agent = *agent, by-phrase* ; causatif = *causative*.

*Sources de la leçon : Munro p. 69 ; Sitayeb, fiche 21 ; Adamczewski ch. 7 ; Grellet 4.3.*

#### V-NF : Les formes non conjuguées : to + BV, -ing, BV

- Intitulé de la grille : forme non finie (to + BV, -ing, BV)
- Niveaux CECRL : A1-C1
- En bref : Quand deux verbes se suivent, le premier impose la forme du second : to + base verbale, forme en -ing ou base verbale seule.

**Fiche de règle**

**La règle.** Quand deux verbes se suivent, le premier impose la forme du second :

- **V + to + BV** quand l’action est visée, à venir : *want, hope, decide, plan* → *I want to go.*
- **V + V-ing** quand l’action est déjà présente à l’esprit ou présupposée : *enjoy, avoid, mind, give up, can’t help* → *Tom enjoys cooking* (et non *\*to cook*).
- **V + COD + BV** : *make, let* → *She made me laugh.*
- **Vouloir que quelqu’un fasse** : *want + objet + to* → *I want you to come* (jamais *\*I want that you come*).
- **To préposition + V-ing** : *I’m looking forward **to meeting** you. / I’m used **to working** late.*

Certains verbes changent de sens : *stop to smoke* (s’arrêter pour fumer) ≠ *stop smoking* (arrêter de fumer).

*Begin, start* acceptent *to* ou *-ing*, mais avec un verbe d’état on emploie *to* : *I began to want my breakfast* (Gardelle p. 190-194).

*Sources : Munro ch. 14 et p. 70-71 ; Adamczewski ch. 1 ; Gardelle p. 21.*

**Règle détaillée par niveau**

##### 1. Verbe + to + BV (Repère CECRL : A2-B1)

Quand l'action est visée, à venir : *want, hope, decide, plan, refuse, promise, learn*.

*I want to leave. She decided to stay.*

Avec un sujet différent (B1) : *I want you to come* (jamais *\*I want that you come*).

##### 2. Verbe + -ing (Repère CECRL : A1-B1)

Après *enjoy, avoid, finish, mind, can't stand, give up, keep* : *I enjoy swimming. He gave up smoking.*

Après toute **préposition** : *without saying goodbye, interested in learning, before leaving*. Attention à *to* préposition : *I look forward to seeing you. I'm used to getting up early.*

##### 3. Verbe + COD + BV ou -ing (Repère CECRL : A2-C1)

Après *make* et *let* (B1) : *She made me laugh. My parents don't let me go out late.*

Après un verbe de perception (*see, hear, watch, feel, notice*) : -ing pour l'action vue en cours (*I saw them coming*, B2), BV pour l'action vue en entier (*I saw him fall*, C1). Au passif, *to* réapparaît : *He was seen to fall.*

But : *to* + BV, jamais *for to* : *I went to the library to work* (Spiers le notait déjà en 1848 : « pour devant un infinitif ne se rend jamais par FOR »).

##### 4. Changement de sens (Repère CECRL : B2-C1)

| \+ to + BV | \+ -ing |
|---|---|
| *Remember to lock the door. (à faire)* | *I remember locking the door. (déjà fait)* |
| *He stopped to smoke. (pour fumer)* | *He stopped smoking. (il a arrêté)* |
| *Try to open it. (essayer, effort)* | *Try opening it. (essayer, test)* |

*used to* + BV (habitude révolue) ≠ *be used to* + -ing (être habitué).

*begin, start* acceptent les deux formes, mais elles ne sont pas toujours équivalentes : avec un verbe d'état, on emploie *to* (*I began to want my breakfast*, plutôt que *? I began wanting*). *Start* marque un déclenchement voulu par le sujet (*I started walking to the hotel*).

> **Termes anglais :** forme non conjuguée = *non-finite form* ; infinitif = *to-infinitive* ; forme en -ing = *-ing form, gerund* ; base verbale = *bare infinitive*.

##### 5. Propositions non finies (Repère CECRL : B2-C1)

- Forme composée, pour une action antérieure : *Having finished his homework, he went out.* (B2)
- Participiale en tête de phrase : *Walking home, I saw an accident.* Le sujet implicite est celui de la principale : *\*Walking home, an accident happened* → *Walking home, I saw an accident.*
- Au passif : *Built in 1900, the house needs repairs.*

> **Termes anglais :** proposition participiale = *participle clause* ; participe « orphelin » = *dangling participle*.

*Sources de la leçon : Munro ch. 14 et 15 ; Sitayeb, fiche 13 ; Swan PEU ; Spiers 1848, § 153.*

#### V-PART : Verbes à particule et verbes prépositionnels

- Intitulé de la grille : verbe à particule ou prépositionnel
- Niveaux CECRL : A2-C1
- En bref : Un verbe à particule (get up, turn off) forme une unité de sens. La place du COD et de la particule obéit à des règles précises.

**Fiche de règle**

**La règle.** Un verbe à particule (*turn off, call up, give up*) forme une seule unité de sens, souvent imprévisible.

Avec un **pronom** complément, le pronom se place **entre** le verbe et la particule : *\*She called up her* → *She called her up.* Avec un nom, les deux ordres sont possibles : *call up Mary / call Mary up.*

Les verbes prépositionnels (*look after, count on*) ne se séparent pas : *\*count a bull market on.*

*Sources : Munro ch. 4 et p. 71.*

**Règle détaillée par niveau**

##### 1. Verbe + particule (Repère CECRL : A2-B1)

La particule (*up, down, off, on, out, back, away*) change le sens du verbe : *give up* (abandonner), *look up* (chercher un mot), *turn off* (éteindre).

##### 2. La place du COD (Repère CECRL : B1)

- Avec un nom : deux ordres possibles. *Turn off the light / Turn the light off.*
- Avec un pronom : **entre** le verbe et la particule. *Turn it off.* (*\*Turn off it*)

##### 3. Verbes prépositionnels (Repère CECRL : B1)

Avec *look for, look at, wait for, listen to, depend on*, la préposition reste devant son complément, même pronom : *I'm looking for it.*

Verbes à trois éléments, inséparables : *We ran out of milk. I look forward to it. She gets on with him.*

En question, la préposition se rejette en fin : *Who are you talking to?*

##### 4. Mouvement et manière (Repère CECRL : B2-C1)

L'anglais met la manière dans le verbe et la direction dans la particule : *He danced into the room* (il est entré dans la pièce en dansant), *She ran out* (elle est sortie en courant).

Spiers (1848) distinguait déjà *He dances IN the room* / *he dances INTO the room*.

*back* suffit à exprimer le retour : *We went back home* (pas *\*returned back*).

> **Termes anglais :** verbe à particule = *phrasal verb* ; verbe prépositionnel = *prepositional verb* ; particule = *particle*.

*Sources de la leçon : Munro ch. 4 et p. 71 ; Grellet ; Spiers 1848, § 150.*

### N · Domaine nominal

#### Le syntagme nominal (SN)

Un syntagme nominal s’organise autour d’un **noyau** : un nom ou un pronom. Tout ce qui l’accompagne vient préciser ce noyau : de quoi parle-t-on exactement (détermination), combien (quantification), comment est-il (qualification) ?

En anglais, presque tout ce qui précise le nom se place **avant** lui, dans un ordre fixe :

**(Déterminant) + (Nombre) + (Adjectif(s)) + (Nom modifieur) + NOYAU + (Compléments placés après)**

e.g. : *the two old telephone directories that we found*

Il faut distinguer la **nature** d’un mot (article, adjectif, nom…) de sa **fonction** dans le SN. Un nom peut ainsi avoir une fonction d’adjectif : dans *a race horse*, *race* précise *horse*.

> **Autres appellations.** Noyau = tête (Gardelle) = *head* (Munro, Meyer). Syntagme nominal (SN) = groupe nominal (GN) = *noun phrase*. Les mots qui précèdent le noyau sont des *attributes* chez Munro et des *modifiers* chez Meyer.

*Sources : Munro ch. 8 ; Meyer ch. 5.*

#### N-DET : Les articles et déterminants

- Intitulé de la grille : article ou déterminant
- Niveaux CECRL : A1-B2
- En bref : Le déterminant indique si l'on parle de la notion en général, d'un élément quelconque ou d'un élément identifié.

**Fiche de règle**

**La règle.** Le déterminant indique si l’on parle d’un élément identifié ou non. Il en existe trois cas :

- **Ø (pas d’article)** : on parle de la notion en général, avec un indénombrable ou un pluriel. *Coffee is a stimulant. / I am in love with friendship. / Breakfast is my favourite meal.* Le français met « le », l’anglais ne met rien.
- **A / AN** : on extrait un élément parmi d’autres, avec un nom dénombrable singulier. *A* devant un **son** consonne, *an* devant un **son** voyelle : *a union, a year* mais *an hour, an uncle*. On l’emploie aussi pour une profession ou une catégorie : *She is an interpreter. / He is becoming a snob.*
- **THE** : l’élément est déjà identifié (déjà mentionné, unique, ou précisé par la suite). *The bedroom is used as a lumber room.*

**Ce qui ne marche pas :** un nom dénombrable singulier ne reste jamais seul. *\*She is interpreter* → *She is an interpreter.*

**Attention au son, pas à la lettre** : *a university, a unicorn* (son /j/), mais *an hour, an honour, an heir* (h muet). Pour *historian, historic, hotel*, les deux sont admis, mais *a* est aujourd’hui le plus courant et recommandé à l’écrit ; *an* est vieilli (Swan § 137). *Herb* : *a herb* en anglais britannique, *an herb* en américain.

**Ø devant un dénombrable singulier** : c’est possible, mais seulement quand on vise la notion ou la fonction plutôt que l’objet concret. Trois cas : les institutions et les lieux (*in hospital, at school, in jail* : « être hospitalisé », pas « être dans le bâtiment »), les moments de la journée (*by daybreak, before sunrise*), et les expressions en paires (*day after day, from beginning to end, husband and wife*).

**Les noms propres** prennent Ø parce qu’ils désignent déjà un référent unique (*London, Lydia*). Ils prennent *the* quand ils désignent un groupe : *the Windsors, the Smiths.* Ils prennent *a* quand le nom fonctionne comme un nom commun : *a certain Lydia* (« une certaine Lydia ») ; ce cas relève de la reconnaissance, niveau B2 (Gardelle p. 55).

**So + adjectif + a + nom** (soutenu, en reconnaissance, C1) : *so different a meaning* = *such a different meaning*. Seul *a* est possible, jamais un pluriel (Gardelle p. 95-97).

**A distributif** : *two miles an hour, seven days a week.* Avec *per*, registre plus technique, on emploie Ø : *one hundred dollars per week.*

**Cas particulier (parties du corps).** Là où le français met l’article défini, l’anglais met le possessif : *Il se grattait la tête* → *He was scratching **his** head.* Exception : verbe + pronom objet + préposition + *the* + partie du corps : *The bullet hit him in **the** leg.*

*Sources : Munro ch. 2 et 8 ; Grellet 4.4 et 6.2 ; Meyer ch. 5.*

**Règle détaillée par niveau**

##### 1. Trois cas de base (Repère CECRL : A1-A2)

| Déterminant | Quand ? | Exemples |
|---|---|---|
| **Ø** (rien) | la notion en général, avec un nom indénombrable ou un pluriel | *Coffee is a stimulant. / Breakfast is my favourite meal.* |
| **a / an** | un élément quelconque, parmi d'autres, avec un nom dénombrable singulier | *I bought a book. / She is an interpreter.* |
| **the** | un élément déjà identifié : déjà mentionné, unique ou précisé ensuite | *The book I bought is great.* |

**À retenir :** un nom dénombrable singulier ne reste jamais seul. *\*She is interpreter* → *She is an interpreter.* Une profession prend donc *a/an*.

**Le démonstratif devant un nom.** *This, that, these, those* prennent la place de l'article et s'accordent en nombre avec le nom.

| | Proche | Éloigné ou déjà évoqué |
|---|---|---|
| Singulier ou indénombrable | *this book, this music* | *that book, that advice* |
| Pluriel | *these books* | *those books* |

- L'accord se fait avec le nom : *\*this books* → *these books* ; *\*that people* → *those people*.
- Pas d'article en plus : *\*the this book* → *this book*. L'anglais n'ajoute pas « -ci » ou « -là ». À l'inverse, « ce » se rend souvent par *the, such* ou un possessif : « Cette conduite est inadmissible ! » → *Such behaviour is intolerable!*
- Proche ou éloigné dans l'espace (*Get this cat off my shoulder. / Get that cat off the piano.*), dans le temps (*these days* « de nos jours », *in those days* « à cette époque »), dans l'esprit (*that* pour ce qu'on rejette : *I don't like that new boyfriend of yours.*).
- *\*These kind of books* relève de L-REG : *this kind of book, these kinds of books*.

##### 2. A ou an ? Le son, pas la lettre (Repère CECRL : A1)

*a* devant un son consonne, *an* devant un son voyelle.

- *a university, a unicorn, a one-way ticket* : on entend /j/ ou /w/.
- *an hour, an honest man, an MP* : on entend une voyelle (h muet, « em »).

Pour *historian, historic, hotel*, les deux sont admis, mais *a* est aujourd'hui le plus courant et recommandé à l'écrit ; *an* est vieilli (Swan § 137). *Herb* : *a herb* en anglais britannique, *an herb* en américain (h muet).

##### 3. Ø devant un singulier : la fonction plutôt que l'objet (Repère CECRL : A2-B1)

Un dénombrable singulier peut prendre Ø quand on vise la **fonction** d'un lieu ou d'une institution, et non le bâtiment.

- *My grandmother is in hospital* : elle est soignée. *I went to the hospital to visit her* : le bâtiment.
- *go to school, go to bed, be in prison, at university*
- Expressions en paires : *day after day, from beginning to end, husband and wife*.

##### 4. Les parties du corps : le possessif (Repère CECRL : A2-B1)

L'anglais met un déterminant possessif devant une partie du corps : *He was scratching **his** head. / She raised **her** hand.*

Exception : verbe + objet + préposition + *the*. *The bullet hit him in **the** leg.*

##### 5. Cas plus fins (Repère CECRL : B1-B2)

- **Noms propres** : Ø (*London, Lydia*), mais *the* pour un groupe (*the Smiths*). En reconnaissance (B2) : *a* + nom propre quand le nom fonctionne comme un nom commun, *A certain Lydia called you* (« une certaine Lydia »).
- **So + adjectif + a + nom**, en reconnaissance (C1) : *so different a meaning* = *such a different meaning*. Seul *a* est possible, jamais un pluriel (*\*so different meanings*).
- **The + adjectif** désigne une catégorie de personnes, sans *-s* : *The rich should pay more taxes* (jamais *\*the riches*).
- **A distributif** : *seven days a week, two miles an hour*. Avec *per*, plus technique : *100 dollars per week*.

> **Deux visions :** Munro range *a/an* et *the* parmi les *determiners*, avec *my* ou *this* ; Grellet parle d'articles. Pour Ø, on dit « article zéro » ou « absence d'article ». Le fonctionnement décrit ici est le même.

> **Termes anglais :** article zéro (Ø) = *zero article* ; article défini = *definite article* ; article indéfini = *indefinite article* ; déterminant = *determiner* ; déterminant démonstratif = *demonstrative determiner* ; nom dénombrable / indénombrable = *countable / uncountable noun*.

*Sources de la leçon : Munro ch. 2 et 8 ; Grellet 4.4, 6.2 et 6.3 ; Meyer ch. 5 ; Gardelle p. 20 et 55 ; Sitayeb, fiches 3 et 5.*

#### N-NB : Dénombrables et indénombrables, singulier et pluriel

- Intitulé de la grille : nombre, dénombrable ou indénombrable
- Niveaux CECRL : A1-B2
- En bref : Un nom dénombrable se compte (a book, two books). Un nom indénombrable ne se compte pas : pas de a, pas de -s. Plusieurs noms indénombrables en anglais sont dénombrables en français.

**Fiche de règle**

**La règle.** Un nom **dénombrable** a un singulier et un pluriel (*one cat, two cats*). Un nom **indénombrable** désigne une masse ou une notion : il ne prend ni *-s*, ni *a/an* (*milk, air, love*).

Plusieurs noms dénombrables en français sont indénombrables en anglais : *information, advice, software, luck, furniture, remorse*. On écrit donc *\*many informations* → *a great deal of information.*

**Pour isoler un élément** d’un indénombrable, on utilise un partitif : *a piece of advice, a piece of furniture, a slice of cake, a stroke of luck.*

**Un même nom peut changer de catégorie selon le sens** : *The fox ate two chickens* (des animaux, dénombrable) / *I love chicken with rice* (la viande, indénombrable).

Plurals irréguliers : *child → children, mouse → mice, deer → deer.*

**Les noms collectifs** (*police, people, cattle, clergy*) n’ont pas de *-s* mais s’accordent au pluriel : *The police **were** called in.* Avec *team* ou *family*, les deux accords sont possibles : le singulier présente le groupe comme une unité, le pluriel insiste sur les individus.

**Les noms toujours au pluriel** : *scissors, trousers, glasses* (objets doubles). Pour les compter, on utilise *a pair of* : *two pairs of jeans.*

*Sources : Munro ch. 2 et 3, et exemples d’erreurs p. 70 ; Grellet 6.1.*

**Règle détaillée par niveau**

##### 1. Deux catégories (Repère CECRL : A1-A2)

| | Dénombrable | Indénombrable |
|---|---|---|
| a / an | *a chair* | impossible |
| pluriel | *chairs* | impossible |
| quantité | *many / few chairs* | *much / little furniture* |

##### 2. Les pièges pour les francophones (Repère CECRL : A2-B1)

Indénombrables en anglais : *advice, information, furniture, luggage, homework, news, equipment, knowledge, progress, research, evidence, work* (le travail), *bread, hair* (les cheveux).

*\*an advice, \*informations, \*furnitures* → *some advice, a piece of advice, some information.*

*The news is bad.* (verbe au singulier)

##### 3. Pluriels irréguliers et noms toujours pluriels (Repère CECRL : A2-B1)

- *child → children, man → men, foot → feet, tooth → teeth, mouse → mice, person → people*.
- Toujours pluriels : *police, people, cattle, clothes, trousers, jeans, scissors* : *The police are coming.*
- *Hundred, thousand* après un nombre exact : sans -s. *two hundred people* ; mais *hundreds of people*.

##### 4. Un même nom, deux sens (Repère CECRL : B2)

*a paper* (un journal, un article) / *paper* (la matière) ; *a coffee* (une tasse) / *coffee* (la boisson) ; *a work of art* / *work* (le travail) ; *a job* est dénombrable.

> **Termes anglais :** dénombrable / indénombrable = *countable / uncountable* ; nom collectif = *collective noun*.

*Sources de la leçon : Munro ch. 8 ; Meyer ch. 5 ; Sitayeb, fiches 1 et 2 ; Granger & Swallow 1988 (faux amis syntaxiques).*

#### N-GEN : Le génitif, of et le nom composé

- Intitulé de la grille : génitif (’s ou of)
- Niveaux CECRL : A1-B2
- En bref : Pour relier deux noms, l'anglais dispose de trois outils : le génitif ('s), la préposition of et le nom composé. Le choix dépend surtout du premier nom.

**Fiche de règle**

**La règle.** Le génitif met deux noms en relation : **A’s B**.

- Singulier : *’s* → *the student’s grades* (un élève).
- Pluriel régulier : *s’* → *the students’ grades* (plusieurs élèves).

On l’emploie surtout quand A est **un être animé** (*my brother’s house*), **une durée ou une date** (*today’s paper*), ou **un lieu ou une institution** (*China’s reaction*).

**Le nom composé A-B** : quand A définit un type de B, A se place devant sans *’s*, et reste **invariable** comme un adjectif. *a race horse* (un cheval de course) ≠ *a horse race* (une course de chevaux).

Dans les autres cas, on utilise *of* : *the Prime Minister of Canada.*

> **Autres appellations.** Génitif = cas possessif (Grellet) = *genitive* (Munro, Meyer). Nom composé (Grellet) = agrégat nominal ou construction N1 N2 (Sitayeb, d’après Huart). Le premier nom d’un nom composé est parfois appelé « nom épithète ».

*Sources : Munro ch. 3 et 8 ; Grellet 4.5 ; Meyer ch. 3.*

**Règle détaillée par niveau**

##### 1. Le génitif 's (Repère CECRL : A1-A2)

Pour un possesseur **animé** (personne, animal) : *my father's car, the dog's bed*.

- Pluriel en -s : apostrophe seule. *my parents' house*.
- Pluriel irrégulier : 's. *the children's room*.
- Pas d'article devant le possédé : *\*the Tom's bike* → *Tom's bike*.
- Nom propre singulier en -s : deux graphies correctes, *'s* (*Holmes's, Jacques's, St. James's Street*), la plus courante aujourd'hui, et l'apostrophe seule (*Holmes'*), surtout pour les noms antiques et bibliques (*Jesus', Moses', Socrates'*). Aucune n'est une erreur ; seule l'absence d'apostrophe est fautive (*\*Holmes hand*).

##### 2. Of pour l'inanimé (Repère CECRL : A2)

*the end of the film, the top of the hill, the history of France*.

Génitif aussi pour le temps et la mesure : *today's newspaper, a week's holiday*.

##### 3. Le nom composé (Repère CECRL : A2-B1)

Le premier nom précise le type ; il reste au singulier : *a shoe shop, a toothbrush, a car park*.

Mesure : *a ten-minute walk, a two-week holiday* (pas de -s).

*a cup of coffee* (le contenu) ≠ *a coffee cup* (le type de tasse).

##### 4. Emplois particuliers (Repère CECRL : A2-B2)

- Génitif sans nom : *I'll stay at my cousin's* (chez mon cousin).
- Double génitif : *a friend of mine, a friend of my sister's*.
- Spiers (1848) donnait déjà la règle : 's pour les êtres animés, les divisions du temps et la dimension.

> **Termes anglais :** génitif = *genitive, possessive 's* ; nom composé = *compound noun*.

*Sources de la leçon : Munro ch. 8 ; Sitayeb, fiche 9 ; Grellet ; Spiers 1848, § 18.*

#### N-ADJ : L'adjectif : place, accord, ordre

- Intitulé de la grille : place et accord de l’adjectif
- Niveaux CECRL : A1-C1
- En bref : En anglais, l'adjectif épithète se place devant le nom et ne s'accorde jamais.

**Fiche de règle**

**La règle.** L’adjectif se place **avant** le nom et est **invariable** : *a beautiful house, two beautiful houses* (jamais *\*beautifuls*).

Les nombres viennent avant les adjectifs : *\*large two watermelons* → *two large watermelons.*

Les adjectifs de nationalité prennent une majuscule : *a French journal.*

**Comparatif et superlatif** : adjectif d’une syllabe → *-er / -est* (*smaller, the smallest* ; consonne finale doublée après consonne + voyelle + consonne : *big → bigger*). Adjectif de deux syllabes en *-y* → *-ier / -iest* (*lazier*) ; *narrow, simple, clever, quiet* prennent aussi *-er* ; *polite, common* acceptent les deux formes ; en *-ing, -ed, -ful, -less*, seulement *more / most* (Swan § 204). Trois syllabes ou plus → *more / most* (*more beautiful*). Deux comparatifs liés : *the more…, the more…*, la cause en premier, *will* seulement dans la seconde proposition (*the more she feels, the worse it will be* ; Gardelle p. 216-218). On emploie aussi *more* pour comparer deux qualités du même sujet : *She is more kind than intelligent.*

**L’ordre des adjectifs** va en général du plus subjectif au plus objectif : opinion, taille, âge, forme, couleur, origine, matière → *a lovely little old round red French wooden box.* C’est une tendance, pas une règle absolue (Swan § 184). Deux points sont fermes : le mot qui classe se place juste devant le nom (*a green wine bottle*), et l’ordinal précède le nombre (*the first three days*, et non *\*the three first days*).

**The + adjectif** désigne un groupe de personnes, toujours au pluriel : *the rich, the needy* → *The rich are always powerful* (jamais *\*the riches*).

*Sources : Munro ch. 8 et p. 71 ; Meyer ch. 5 ; Swan PEU § 184 et 204 ; Grellet, « Les majuscules ».*

**Règle détaillée par niveau**

##### 1. Place et invariabilité (Repère CECRL : A1-B1)

*a red car, two red cars* : devant le nom, sans -s.

*\*They are reds cars* → *They are red cars.*

Après *something, anything, nothing* : *something interesting, nothing unusual*.

-ed ou -ing (A2) : -ed pour ce qu'on ressent, -ing pour ce qui le provoque. *I am bored. The film is boring.* (*\*I am boring* veut dire « je suis ennuyeux »).

##### 2. L'ordre de plusieurs adjectifs (Repère CECRL : B1)

opinion + taille + âge + forme + couleur + origine + matière + NOM

C'est une tendance, pas une règle absolue : Swan (§ 184) n'en donne pas de règle simple et sûre. Deux points sont fermes : le mot qui classe (matière, usage) se place juste devant le nom, et l'ordinal précède le nombre.

*a green wine bottle* (le classifiant *wine* juste devant le nom).

*a lovely little old round red French wooden box* ; plus simplement : *a big old wooden table*.

*the first two days, the first three days* (et non *\*the two first days*, calque fréquent de « les deux premiers jours »).

##### 3. Adjectif de nationalité et adjectif substantivé (Repère CECRL : A2-B1)

- Majuscule : *a French film, Japanese food*.
- *The* + adjectif = la catégorie de personnes, avec un verbe au pluriel et sans -s : *The elderly need more help. The rich should pay more.*
- Sinon, il faut un nom : *a poor man, the poor people in this town*.

##### 4. Comparatif et superlatif (Repère CECRL : A2-B2)

- Adjectif court : *small → smaller → the smallest* ; *big → bigger, happy → happier*.
- Adjectif long : *more expensive, the most interesting*.
- Deux syllabes : en -y, -ier (*happier, lazier*) ; *narrow, simple, clever, quiet* prennent -er ; *polite, common* acceptent les deux ; en -ing, -ed, -ful, -less, seulement *more* (*more tired, more careful*).
- Irréguliers : *good → better → the best ; bad → worse → the worst*.
- *\*more bigger* est fautif.
- Deux comparatifs liés (B2) : *The more you practise, the better you get.* Chaque proposition commence par *the* + comparatif ; la cause vient en premier, et *will* ne se met que dans la seconde (*the more she feels, the worse it will be*).

> **Termes anglais :** adjectif épithète = *attributive adjective* ; attribut = *predicative* ; comparatif = *comparative*.

*Sources de la leçon : Munro ch. 8 ; Sitayeb, fiches 7 et 10 ; Swan PEU, « adjectives: order » ; Spiers 1848 (comparatifs).*

#### N-PRO : Les pronoms

- Intitulé de la grille : pronom
- Niveaux CECRL : A1-C1
- En bref : Le pronom change de forme selon sa fonction (sujet, complément) et s'accorde avec ce qu'il remplace.

**Fiche de règle**

**La règle.** Le pronom remplace un SN entier. Il faut distinguer :

- **Déterminant possessif** (devant un nom) : *my, your, his, her, its, our, their* → *This is my book.*
- **Pronom possessif** (seul) : *mine, yours, his, hers, ours, theirs* → *This book is mine.*
- **Pronom relatif** : *who* (personnes), *which* (choses), *that* (les deux, sans virgules) → *The man who won the election…*
- **Démonstratif** : *this / these* = proche (dans le temps ou l’espace) ; *that / those* = éloigné ou déjà évoqué.

Le possessif s’accorde avec le **possesseur**, pas avec l’objet possédé : *Marie et son frère* → *Mary and **her** brother.*

**Their au singulier** est accepté : *Everyone has their book. / Someone left their coat.* Il permet de ne pas préciser le genre de la personne, et son usage est aujourd’hui courant.

> **Autres appellations.** Déterminant possessif (Gardelle, Sitayeb) = adjectif possessif (Grellet, grammaires anciennes) = *possessive pronoun determiner* (Munro). Gardelle préfère « déterminant », car *my* détermine le nom au lieu de le qualifier. Pronom possessif = *independent possessive pronoun* (Munro).

*Sources : Munro ch. 2 et 8 ; Grellet 1.6 et 6.3.*

**Règle détaillée par niveau**

##### 1. Sujet ou complément (Repère CECRL : A1-B1)

| Sujet | Complément | Déterminant possessif | Pronom possessif | Réfléchi |
|---|---|---|---|---|
| I | me | my | mine | myself |
| you | you | your | yours | yourself (yourselves) |
| he | him | his | his | himself |
| she | her | her | hers | herself |
| it | it | its | — | itself |
| we | us | our | ours | ourselves |
| they | them | their | theirs | themselves |

*\*Me and Paul went out* → *Paul and I went out.*

**Le démonstratif employé seul.** *This, that, these, those* remplacent alors un groupe nominal entier.

- Pour une chose : *This costs more than that. / Did you see that?*
- Pour une personne, seulement pour présenter ou identifier : *This is Elisabeth. / Who's that? / These are the Smiths.* Ensuite on reprend par *he, she, they* : *That's my teacher. She's very kind.* Au téléphone : *Hello, this is Max. Is that Alex?*
- Pour reprendre ce qui vient d'être dit, *that* clôt (*… and that's how it happened*) ; seuls *this, these* annoncent ce qui suit (*Let me tell you this: I won't stand for it.*). Le choix entre *this, that* et *it* relève de T-REF.
- « Celui de » : *that of, those of*, soutenu (C1) : *A dog's intelligence is much greater than that of a cat.* « Ceux qui » : *those who* (C-REL).
- Pas de démonstratif à la place du *it* qui annonce la suite : *\*This is important to read the instructions* → *It is important to read the instructions* (S-SUJ 3).

##### 2. Le possessif s'accorde avec le possesseur (Repère CECRL : A1-A2)

*Sarah lost her keys. Tom lost his keys.* (« ses » change selon le possesseur, pas selon l'objet)

*it* pour une chose ou un animal non familier : *My watch is broken: it doesn't work.*

*Their* au singulier est accepté pour une personne dont on ne précise pas le genre : *Everyone has their book.*

##### 3. Réfléchi et réciproque (Repère CECRL : B1)

- Réfléchi seulement quand sujet = objet : *She hurt herself.*
- Beaucoup de verbes pronominaux français ne le sont pas en anglais : *We met in Lyon. He got up. They relax.*
- Réciproque : *They write to each other every day.*
- Partie du corps : *He hurt his leg* (pas *\*hurt himself the leg*).

##### 4. One et le pronom général (Repère CECRL : A2-B2)

*one / ones* évite de répéter un nom dénombrable : *I prefer the black jacket to the white one.*

« On » en général : *people, you, they* ou un passif ; *one* est soutenu.

> **Termes anglais :** pronom personnel = *personal pronoun* ; réfléchi = *reflexive* ; réciproque = *reciprocal* ; déterminant possessif = *possessive determiner* ; pronom démonstratif = *demonstrative pronoun* (Grellet 6.3 dit encore « adjectif démonstratif » pour le déterminant ; Swan et Gardelle disent « déterminant »).

*Sources de la leçon : Munro ch. 8 ; Sitayeb, fiches 5 et 6 ; Gardelle p. 20 ; Grellet 6.3 ; Swan PEU § 144-145.*

#### N-QT : Les quantifieurs

- Intitulé de la grille : quantifieur
- Niveaux CECRL : A1-C1
- En bref : Les quantifieurs (some, any, much, many, few, little, every, each, most…) dépendent du type de nom : dénombrable ou indénombrable.

**Fiche de règle**

**La règle.** Le choix du quantifieur dépend du type de nom :

| | Dénombrable | Indénombrable |
|---|---|---|
| Beaucoup | *many* | *much* |
| Peu | *few* | *little* |
| Quelques / un peu | *a few* | *a little* |
| Une grande quantité | *a lot of* | *a lot of, a great deal of* |

**Some** présuppose que la chose existe : *Would you like some coffee?* (je sais qu’il y en a). **Any** ne présuppose rien, il parcourt toutes les possibilités : *Is there any butter left? / She could read any book.* C’est pour cela qu’on trouve souvent *any* en question et en négation, mais *some* reste possible en question quand on attend un oui. **No** nie l’existence : *They had no books* = *They didn’t have any books.*

**Every** et **each** sont toujours suivis d’un singulier : *every student, each student.*

> **Deux visions.** Munro classe *all, some, neither* parmi les *prearticles* ; Meyer range *all, every, most, many* parmi les *determinatives* ; Gardelle et Sitayeb parlent de **quantifieurs** (ou quantificateurs), une étiquette qui traverse les parties du discours : *some* peut être déterminant (*some cake*), pronom (*Some say…*) ou adverbe (*some ten years ago*).

*Sources : Munro p. 70 ; Grellet 6.1.*

**Règle détaillée par niveau**

##### 1. Much, many, a lot of (Repère CECRL : A1-A2)

| Dénombrable pluriel | Indénombrable |
|---|---|
| *many friends, (a) few friends* | *much time, (a) little time* |

*a lot of / lots of* va avec les deux, surtout à l'affirmative : *I have a lot of work.* *much* à l'affirmative est soutenu.

##### 2. Some et any (Repère CECRL : A2-B1)

- *some* : affirmative, et offres ou demandes (*Would you like some tea?*).
- *any* : négative et questions ouvertes (*I don't have any money. Are there any questions?*), et « n'importe quel » (*Any child can do it.*).

##### 3. Few / a few, little / a little (Repère CECRL : B1-B2)

*a few friends* (quelques-uns : positif) / *few friends* (peu : négatif).

*a little time* (un peu) / *little time* (peu).

À l'écrit soutenu : *fewer people, less time*.

##### 4. Every, each, all, most (Repère CECRL : A2-B2)

- *every / each* + singulier : *every day, each student*.
- « tous les jours » : *every day* (pas *\*all the days*).
- *most* sans *the* ni *of* devant un nom général : *Most people think…* ; avec un déterminant : *most of my friends*.
- *every one of my friends* ; *\*every of* est impossible.
- *no* + nom (A2) : quantifieur négatif, équivalent de *not any* (*She could see no injury* = *She couldn't see any injury*), devant un nom singulier ou pluriel, dénombrable ou non ; la phrase est négative. Double négation (*\*I didn't see no one*) : N-QT ; *no* devant un verbe (*\*I no like*) : V-AUX.
- *there is no* + -ing (*there was no getting rid of Aunt Letty* ; à reconnaître dès B2) : impossibilité (« impossible de… ») ; la proposition gérondive (-ing et ses compléments) est le sujet réel postposé, et *no* porte sur elle (voir les Bases de la grammaire, partie 6, « Nom verbal ou proposition gérondive »).

> **Termes anglais :** quantifieur = *quantifier* ; prédéterminant = *predeterminer* (Munro : *prearticle*).

*Sources de la leçon : Munro ch. 8 ; Meyer ch. 5 ; Gardelle ; Sitayeb, fiche 4.*

### S · Syntaxe

#### S-ORD : L'ordre des mots

- Intitulé de la grille : ordre des mots
- Niveaux CECRL : A1-C1
- En bref : L'anglais suit l'ordre sujet + verbe + COD, et il le respecte plus strictement que le français.

**Fiche de règle**

**La règle.** L’anglais tient à l’ordre **Sujet + Verbe + Complément**, beaucoup plus que le français. On ne sépare pas le verbe de son complément d’objet.

- **Adverbes de fréquence** (*often, usually, always, never*) : avant le verbe lexical, mais après *be* et après le premier auxiliaire. *\*She buys often flowers* → *She often buys flowers. / \*Ted gets usually up early* → *Ted usually gets up early. / She is always late. / I have never seen it.*
- **Plusieurs compléments** : en général manière + lieu + temps (*They met by chance one afternoon*). Le temps et le lieu peuvent ouvrir la phrase (*Last year, I hitch-hiked in France*). Le complément le plus long va à la fin.
- **Question** : mot interrogatif + auxiliaire + sujet + verbe (voir V-AUX). *\*Where you live?* → *Where do you live?*
- **Question indirecte** : **pas d’inversion**. *\*I don’t know where does he live* → *I don’t know where he lives.*
- **Inversion** : impossible de calquer l’inversion française (*Et soudain surgit le soleil* → *And suddenly the sun came out*). Elle existe en anglais seulement dans des cas précis : après *so, neither, nor* (*So do I*), après un adverbe négatif en tête (*Never have I seen…*), après *as* (*as did his wife*).

*Sources : Munro p. 71 et ch. 10-11 ; Grellet 1.2 et 1.5 ; Sitayeb, « Les interrogatives ».*

**Règle détaillée par niveau**

##### 1. Sujet, verbe, COD (Repère CECRL : A1)

On ne sépare pas le verbe de son COD : *She speaks English very well* (et non *\*She speaks very well English*) ; *I like this song very much*.

##### 2. Les adverbes de fréquence (Repère CECRL : A1-A2)

*always, often, usually, never* se placent **avant le verbe lexical**, mais **après** *be* et après le premier auxiliaire :

*She often buys flowers. She is always late. I have never seen it.*

##### 3. Fin de phrase : manière, lieu, temps (Repère CECRL : A2-B1)

*She sang beautifully at the concert last night.*

Le complément de temps peut aussi venir en tête : *Last night, she sang at the concert.*

##### 4. Questions indirectes, exclamatives, enough (Repère CECRL : B1-C1)

- Question indirecte : pas d'inversion. *Do you know where she lives?* (et non *\*where does she live*)
- Exclamative : *How beautiful this place is!*
- *enough* après l'adjectif : *old enough* ; avant le nom : *enough money*.
- Avec une infinitive : *too* + adjectif + *to* (*She is too young to drive*, B1) ; adjectif + *enough to* (*She is old enough to vote*, B2). Jamais *\*too young for drive* ni *\*enough old*.
- Inversion après une négation ou une restriction en tête (soutenu ; à reconnaître dès B2, à produire en C1) : *Never have I seen such a mess.*

> **Termes anglais :** ordre des mots = *word order* ; adverbe de fréquence = *frequency adverb*.

*Sources de la leçon : Munro ch. 10 et 11, p. 71 ; Sitayeb, fiche 30 ; Quirk et al. 1985, ch. 8.*

#### S-SUJ : Le sujet obligatoire : it et there

- Intitulé de la grille : sujet manquant
- Niveaux CECRL : A1-B2
- En bref : En anglais, toute proposition conjuguée a un sujet exprimé, même quand il ne désigne rien : it ou there.

**Fiche de règle**

**La règle.** En anglais, toute proposition conjuguée a un **sujet exprimé**. Quand il n’y a pas de sujet « réel », on met un sujet grammatical :

- **It** : *\*Is important to read* → *It is important to read. / It’s raining. / It seems that…*
- **There** + be pour poser l’existence (« il y a ») : *\*Have many people* → *There are many people.* *There* s’accorde avec le nom qui suit : *There **is** a problem / There **are** problems.*

Le sujet n’est pas répété dans une proposition coordonnée : *He came in and sat down.*

*Sources : Gardelle (extraposition, p. 24) ; Sitayeb, « L’extraposition » et fiche 11 « IT » ; Grellet 1.4.*

**Règle détaillée par niveau**

##### 1. It, sujet vide (Repère CECRL : A1)

Météo, heure, distance, jugement : *It is raining. It's six o'clock. It's 5 km to the station. It's difficult to concentrate.*

*\*Is raining*, *\*Is important to…* sont fautifs.

##### 2. There is / there are (Repère CECRL : A1-B1)

Pour dire qu'une chose existe : *There is a problem. There are many people.*

Ne pas calquer « il y a » : *\*It has many people*, *\*Have many people*.

« Il y aura » : *There will be sunshine tomorrow.*

##### 3. It annonce un infinitif ou une proposition (Repère CECRL : B1-B2)

*I find it difficult to concentrate.* (« je trouve difficile de… »)

*It takes two hours to get there. It seems that he is late.*

##### 4. Sujet redoublé (Repère CECRL : B1-B2)

On ne reprend pas le sujet par un pronom : *\*My brother, he lives in Paris* (oral familier) → *My brother lives in Paris.*

> **Termes anglais :** sujet vide = *dummy subject* ; it explétif = *anticipatory it* ; there existentiel = *existential there*.

*Sources de la leçon : Munro ch. 2 (expletive it) et ch. 12 ; Meyer ch. 5 ; Sitayeb, fiches 32 et 33 ; Biber et al. 1999.*

#### S-PREP : Les prépositions

- Intitulé de la grille : préposition
- Niveaux CECRL : A1-C1
- En bref : Les prépositions se traduisent rarement mot à mot. Il faut retenir celles de lieu et de temps, et celles qui dépendent d'un verbe, d'un adjectif ou d'un nom.

**Fiche de règle**

**La règle.** Le choix de la préposition dépend du **rapport** qu’elle établit, et souvent du mot qui la précède.

- **Temps** : *at* + heure (*at six*), *on* + jour ou date (*on Monday, on September 24*), *in* + mois, année, saison (*in May, in 2024*). *\*I was born in September 24* → *on September 24.*
- **Lieu** : *at* = point (*at the station*), *in* = intérieur (*in the box*), *on* = surface (*on the wall*).
- **Durée** : *for* + durée (*for two weeks*), *since* + point de départ (*since Monday*), *ago* après la durée (*two years ago*).
- **Après un verbe ou un adjectif** : à apprendre avec le mot (*depend on, interested in, good at, afraid of*).
- **En fin de proposition** dans les questions et les relatives : *Who are you talking to? / The house he dreams of.*

Piège principal : traduire chaque « à » par *at* et chaque « de » par *of*.

> **Deux visions.** Munro juge que la préposition « ne peut souvent pas être prédite par une règle » et relève de l’usage. Grellet estime au contraire que le système anglais est « beaucoup plus logique » que le français, et Sitayeb donne un sens de base pour chaque préposition (*at* = point visé, *to* = transition vers…). Pour les élèves : partir du sens de base, puis apprendre les emplois figés.

*Sources : Munro ch. 2 et p. 71 ; Grellet ch. 5 ; Sitayeb, fiche 8.*

**Règle détaillée par niveau**

##### 1. Le temps : in, on, at (Repère CECRL : A1)

- *at* + heure, moment précis : *at 6, at night, at the weekend* (GB).
- *on* + jour, date : *on Monday, on 14 May*.
- *in* + mois, saison, année, partie de la journée : *in July, in 2020, in the morning*.

##### 2. Le lieu et le mouvement (Repère CECRL : A2)

- *arrive in London* (ville, pays), *arrive at the station* (lieu précis) ; jamais *\*arrive to*.
- Transport : *by bus, by train* (mais *on foot*).
- *the most beautiful country in the world* (et non *\*of the world*).

##### 3. Durée : for, since, during, ago (Repère CECRL : A2-B2)

*for three years* (durée), *since 2015* (point de départ), *during the holidays* (pendant une période nommée), *two days ago* (il y a). « Dans deux jours » : *in two days*.

##### 4. Prépositions dépendantes (Repère CECRL : B1-C1)

*depend on, married to, interested in, good at, afraid of, different from, listen to, wait for, a novel by Zola*.

Sans préposition : *enter, discuss, phone, answer, attend* (voir V-GV).

Selon Thewissen (2008), près de 70 % des erreurs de préposition des étudiants francophones portent sur des combinaisons verbe + préposition.

> **Termes anglais :** préposition = *preposition* ; préposition dépendante = *dependent preposition*.

*Sources de la leçon : Munro p. 71 ; Sitayeb, fiche 8 ; Swan PEU ; Thewissen 2008.*

### C · Phrase complexe

Une phrase est **complexe** quand elle contient **deux syntagmes verbaux ou plus**, c’est-à-dire plusieurs propositions. Les auxiliaires ne comptent pas : *I have been playing tennis* = une seule proposition.

> **Autres appellations.** Proposition = *clause* (Munro, Meyer). Subordonnée nominale = complétive (Sitayeb) = *noun clause* (Munro). Subordonnée circonstancielle = adverbiale (Gardelle, Sitayeb) = *adverbial clause*.

#### C-SUB : Les subordonnées conjonctives

- Intitulé de la grille : subordonnant ou temps dans la subordonnée
- Niveaux CECRL : A2-C1
- En bref : Une subordonnée est introduite par une conjonction (when, because, although, if…). Deux points posent problème : le temps dans la subordonnée et le choix de la conjonction.

**Fiche de règle**

**La règle.**

- **Pas de will après when, as soon as, until, before, after** quand on parle du futur : *\*I’ll call you when she will arrive* → *when she arrives.* Pour un bilan : *as soon as I have finished.*
- **That** introduit une subordonnée nominale ; il est souvent omis après *think, know, say* : *I think (that) she likes it.*
- **Conjonction + proposition, préposition + nom** : *because / because of*, *although / despite* → *\*Despite it was raining* → *Although it was raining / Despite the rain.*
- Une subordonnée seule n’est pas une phrase : *\*When his girlfriend left him.*

*Sources : Sitayeb, « Les subordonnées » ; Adamczewski ch. 2 ; Munro ch. 12-13 et 16.*

**Règle détaillée par niveau**

##### 1. Pas de will après when, as soon as, until (Repère CECRL : A2-B1)

Dans une subordonnée de temps qui parle de l'avenir, on emploie le présent (ou Have + EN au présent) :

*I'll call you when she arrives. As soon as I have finished, I'll call you.*

*\*when she will arrive* est fautif (Spiers, en 1848, jugeait *When you will have seen him* « plus relevé » ; ce n'est plus l'usage).

##### 2. Conjonction ou préposition ? (Repère CECRL : B1)

| \+ proposition | \+ groupe nominal |
|---|---|
| *because it rained* | *because of the rain* |
| *although it was cold* | *despite / in spite of the cold* |
| *while he was sleeping* | *during the night* |

*although* sans *but* : *\*Although it was cold, but we went out.*

##### 3. But, conséquence, condition (Repère CECRL : B1-B2)

- But : *so that* + modal (*so that she could travel*).
- Conséquence : *so tired that she couldn't think*.
- Précaution : *in case it rains* (présent).

##### 4. Even though / even if (Repère CECRL : B2-C1)

*Even though he is rich* : il l'est (fait réel). *Even if he is rich* : hypothèse.

> **Termes anglais :** subordonnée conjonctive = *adverbial / subordinate clause* ; conjonction de subordination = *subordinating conjunction*.

##### 5. La complétive (Repère CECRL : A2-B1)

Après un verbe d'opinion ou de parole, la complétive est introduite par *that*, souvent omis : *I think (that) she's right. / He said (that) he was tired.*

- Pas de virgule devant *that* : *\*I think, that he is right* (O-PONC).
- Pas de *that* après *want* : *I want you to come*, jamais *\*I want that you come* (V-NF).
- Quand *it* annonce la complétive (*It's true that…*), on note aussi S-SUJ 3.

*Sources de la leçon : Munro ch. 13 et 16 ; Sitayeb, fiches 31 et 36 ; Gardelle ; Spiers 1848, § 139.*

#### C-REL : Les propositions relatives

- Intitulé de la grille : proposition relative
- Niveaux CECRL : A2-C1
- En bref : Une relative complète un nom, l'antécédent. Le pronom relatif dépend de cet antécédent et de sa fonction dans la relative.

**Fiche de règle**

**La règle.**

| | Relative déterminative | Relative non déterminative (entre virgules) |
|---|---|---|
| Antécédent humain, sujet | *who* ou *that* | *who* |
| Antécédent non humain, sujet | *which* ou *that* | *which* |
| Pronom complément | *who(m), which, that* ou Ø | *whom, which* (jamais Ø) |
| Possession | *whose* | *whose* |

- La relative **déterminative** restreint le nom (*The bread that I bought was stale* : ce pain-là) ; la **non déterminative** ajoute une information, entre virgules, et **refuse that** (*My brother, who lives in Leeds, …*).
- *\*Everything what* → *everything that* ; *what* = « ce que » sans antécédent (*What I need is time*).
- « **Dont** » ne se traduit pas toujours par *whose* : *The house I inherited* (la maison dont j’ai hérité) ; *whose* quand il y a un rapport de génitif (*the Cabinet whose decision…*).

**La relative nominale** (relative sans antécédent) est introduite par *what, whatever, whoever* et joue le rôle d’un nom dans la phrase : *I know **what you did*** (= *the thing that you did*) ; *What I need is time* ; *Whatever you cook, I’ll eat.* Le mot en *wh-* a aussi une fonction dans la subordonnée (ici, objet de *did*).

**Relative ou complétive ? Le test.** Si le mot introducteur occupe une place dans la subordonnée (sujet, objet…), c’est une **relative** : *the book **that** I read* (*that* = objet de *read*). Si la subordonnée est complète sans lui, c’est une **subordonnée nominale (complétive)** et *that* est une conjonction : *I know (that) Janet loves this series.*

**Attention à THAT**, qui a trois natures (Gardelle p. 20) : pronom ou déterminant **démonstratif** (*I know that.* = je le sais, une seule proposition), **pronom relatif** (*the book that I read*), **conjonction** (*I know that she left*).

> **Autres appellations.** Déterminative = restrictive (Munro, *restrictive modifier*) ; non déterminative = appositive, explicative ou *non-restrictive*.

*Sources : Munro ch. 2 et 17 ; Grellet 1.6 ; Sitayeb, « Les subordonnées ».*

**Règle détaillée par niveau**

##### 1. Who, which, that (Repère CECRL : A2)

- *who* pour une personne : *The girl who lives next door…*
- *which* pour une chose ou un animal : *The book which I bought…*
- *that* pour les deux, dans une relative déterminative.

Le relatif remplace un élément : on ne le répète pas. *\*The girl who she lives…*

##### 2. Omettre le relatif (Repère CECRL : B1)

Quand le relatif est COD, on peut l'omettre : *The man (who) I met was kind.* Jamais quand il est sujet : *The man who called you…*

Préposition rejetée en fin : *the book I told you about* ; ou soutenu : *the people with whom I work*. Jamais *that* après une préposition.

##### 3. Déterminative ou explicative (Repère CECRL : B1-B2)

*The students who failed must retake the test.* (déterminative : lesquels ?)

*My sister, who lives in Paris, is a nurse.* (explicative, entre virgules, sans *that*)

##### 4. Whose, where, which phrastique, what (Repère CECRL : B1-C1)

- *The boy whose father is a pilot* (dont le père).
- *The house where I grew up*.
- *which* reprend toute une proposition : *He failed, which surprised everyone* (ce qui).
- *what* = ce que / ce qui, sans antécédent : *What you said is true.* *\*He failed, what surprised…* est fautif.

> **Termes anglais :** relative = *relative clause* ; déterminative / explicative = *restrictive / non-restrictive* ; antécédent = *antecedent*.

*Sources de la leçon : Munro ch. 17 et p. 72 ; Sitayeb, fiche 35 ; Spiers 1848, § 71-72 ; Gardelle.*

#### C-COND : L'hypothèse en if

- Intitulé de la grille : hypothèse en if
- Niveaux CECRL : A2-C1
- En bref : Trois cas d'hypothèse, du plus réalisable au moins réalisable. Règle d'or : pas de would (ni de will pour le futur) dans la condition en if.

**Fiche de règle**

**La règle.** Trois grands cas, du plus réalisable au moins réalisable :

1.  **if + présent → will + BV** : *If it rains, we’ll stay home.*
2.  **if + prétérit → would + BV** : *If I had time, I would come.* Avec *be* : *If I were you…*
3.  **if + had + EN (past perfect) → would have + EN** : *If I had known, I would have come.*

Erreur typique : mettre *will* ou *would* dans la proposition en *if* (*\*If I would have known*). Le prétérit après *if* ne parle pas du passé : il marque l’écart avec la réalité.

Deux cas ne sont pas des erreurs. (1) Habitude passée, avec *if* = chaque fois que : *If it was sunny, we always ate outside* (Munro, ch. 19). (2) *Will* après *if* quand il ne marque pas le futur : volonté ou requête polie (*If you will come this way…*), résultat de la condition (*I’ll give you £100 if it will help you*), et *if* = *whether* d’une question indirecte (*I don’t know if I’ll be ready*, voir C-IND) (Swan § 243).

> **Deux visions.** Sitayeb parle de « conditionnel » ouvert, hypothétique et contrefactuel ; les manuels scolaires parlent de types 1, 2 et 3 (et 0 pour les vérités générales) ; Gardelle refuse l’étiquette « conditionnel », l’anglais n’ayant pas ce mode, et parle de système hypothétique. Les trois découpages décrivent les mêmes constructions.

*Sources : Sitayeb, fiche 27 « Le conditionnel » ; Munro ch. 19, partie I ; Swan PEU § 243 ; Gardelle p. 22 ; Adamczewski ch. 2 et 6.*

**Règle détaillée par niveau**

##### 1. Condition réelle (Repère CECRL : A2-B1)

*If it rains, we'll stay home.* (if + présent → will)

Vérité générale : *If you heat ice, it melts.* (présent / présent)

Habitude passée : *If it was sunny, we always ate outside.* (*if* = chaque fois que ; prétérit / prétérit). Ce n'est pas une hypothèse : on ne corrige pas en *would*.

##### 2. Hypothèse sur le présent (Repère CECRL : B1)

*If I had time, I would come.* (if + prétérit → would + BV)

Le prétérit marque ici l'écart avec la réalité, pas le passé. Avec *be* : *If I were you, I would accept.*

*\*If I would know* → *If I knew.*

##### 3. Hypothèse sur le passé (Repère CECRL : B1-B2)

*If I had known, I would have told you.* (if + had + EN → would have + EN)

##### 4. Hypothèse mixte, wish, inversion (Repère CECRL : B1-C1)

- Condition passée, conséquence présente : *If I had taken the job, I would be rich now.*
- Regret : *I wish I were taller. I wish I had listened.*
- Sans if (soutenu) : *Had I known, I would have come.*
- *Will* dans la condition, quand il ne marque pas le futur : volonté ou requête polie (*If you will come this way…*), résultat de la condition (*I'll give you £100 if it will help you.*).

> **Deux visions :** Les manuels parlent de « conditionnel » pour *would* ; l'anglais n'a pas ce temps : *would* est un modal, qui correspond souvent au conditionnel français.

> **Termes anglais :** hypothèse = *conditional sentence* ; condition réelle / irréelle = *first / second / third conditional*.

*Sources de la leçon : Munro ch. 19, partie I ; Sitayeb, fiche 27 ; Swan PEU § 243 ; Adamczewski ch. 4.*

#### C-IND : Le discours indirect

- Intitulé de la grille : discours indirect
- Niveaux CECRL : A2-C1
- En bref : Pour rapporter des paroles, on change les pronoms, souvent les temps, et la construction des questions et des ordres.

**Fiche de règle**

**La règle.**

- **Temps** : après un verbe introducteur au passé, on recule d’un temps (présent → prétérit ; prétérit ou Have + EN au présent → Had + EN ; *will* → *would*) : *She said, “The flowers are beautiful”* → *She said that the flowers were beautiful.*
- **Question indirecte** : pas d’inversion, pas de *do* : *He asked where I lived* (\*where did I live). Après *if* = *whether*, le futur se dit avec *will* : *I don’t know if I’ll be ready.*
- **Say / tell** : *tell* + personne (*He told me that…*), *say* sans personne ou avec *to* (*He said (to me) that…*). *\*He said me.*
- Les repères de temps et de lieu changent (*tomorrow* → *the next day*).

> **Deux visions.** La grammaire scolaire présente la concordance des temps comme obligatoire. Munro écrit que le présent « may be replaced », c’est-à-dire qu’on peut le garder si c’est encore vrai : *He said the Earth **is** round.* Swan (§ 263) ajoute que le past perfect n’est pas obligatoire quand l’ordre des faits est clair : *I told you Jack (had) phoned this morning.* Dans ces deux cas, le temps gardé n’est pas compté comme une erreur.

*Sources : Munro ch. 19, partie II ; Swan PEU § 263 ; Sitayeb fiche 18 (must au discours indirect).*

**Règle détaillée par niveau**

##### 1. Rapporter une déclaration (Repère CECRL : A2-B2)

Après un verbe introducteur au passé, on recule d'un temps : présent → prétérit, prétérit ou Have + EN → Had + EN, *will* → *would*, *can* → *could*.

*She said, "I am tired." → She said that she was tired.*

Si le fait est toujours vrai, le recul est facultatif : *He said that Paris is the capital.*

Le prétérit peut aussi rester au prétérit quand l'ordre des faits est clair : *I told you Jack (had) phoned this morning.*

> **Deux visions :** Sitayeb applique la concordance strictement, sauf pour une vérité générale. Munro (ch. 19) et Swan (§ 263) la disent facultative quand le fait est toujours vrai ou quand l'ordre des faits est clair. Un prétérit gardé dans ce cas n'est pas compté comme une erreur.

##### 2. Say ou tell ? (Repère CECRL : B1)

*She told me that… / She said that… / She said to me that…* ; jamais *\*She said me*.

##### 3. Rapporter une question (Repère CECRL : B1-B2)

Ordre affirmatif, sans *do*, sans point d'interrogation :

*"Where do you live?" → He asked me where I lived.*

Question fermée : *if* ou *whether*. *She asked me whether I liked jazz.*

Après ce *if* (= *whether*), le futur se dit avec *will* : *I don't know if I'll be ready.* (*\*if I'm ready* est fautif). La règle « pas de *will* après *if* » ne vaut que pour la condition (C-COND).

Même règle dans une question polie : *Can you tell me where the station is?*

##### 4. Rapporter un ordre, une suggestion (Repère CECRL : B1-B2)

- Ordre : *She told me to close the door. He told us not to shout.*
- *suggest* + -ing ou *that* : *He suggested taking the bus / that we take the bus* (pas *\*suggested me to*).
- Repères de temps : *tomorrow → the next day, here → there*.

> **Termes anglais :** discours indirect = *reported / indirect speech* ; concordance des temps = *backshift*.

*Sources de la leçon : Munro ch. 19, partie II ; Sitayeb, fiche 18 ; Swan PEU § 263 ; Grellet ; Swan PEU.*

### L · Lexique

#### L-FA : Les faux amis

- Intitulé de la grille : faux ami
- Niveaux CECRL : A2-C1
- En bref : Un faux ami ressemble à un mot français mais n'a pas le même sens. Certains sont totalement différents, d'autres ne partagent qu'une partie de leurs sens.

**Fiche de règle**

**La règle.** Un mot anglais qui ressemble à un mot français n’a pas forcément le même sens. Les plus fréquents :

| Mot anglais | Sens | Pour dire… |
|---|---|---|
| *actually* | en fait | actuellement → *at present* |
| *eventually* | finalement | éventuellement → *possibly* |
| *library* | bibliothèque | librairie → *bookshop* |
| *delay* | retard | délai → *time limit* |
| *lecture* | conférence | lecture → *reading* |
| *novel* | roman | nouvelle → *short story* |
| *sensible* | raisonnable | sensible → *sensitive* |
| *location* | emplacement | location → *renting* |
| *issue* | question, problème | issue → *exit, outcome* |
| *consistent* | cohérent | consistant → *solid, thick* |

*Sources : Sitayeb, annexe 3 (liste complète) ; Grellet (exercices sur les faux amis).*

**Règle détaillée par niveau**

##### 1. Les plus fréquents (Repère CECRL : A2-B2)

| Mot anglais | Sens réel | Pour dire… |
|---|---|---|
| actually | en fait | actuellement → *currently, at the moment* |
| eventually | finalement | éventuellement → *possibly* |
| library | bibliothèque | librairie → *bookshop* |
| sensible | raisonnable | sensible → *sensitive* |
| attend | assister à | attendre → *wait for* |
| college | enseignement supérieur | collège → *secondary school* |
| gentle | doux | gentil → *kind, nice* |
| trivial | insignifiant | trivial → *coarse, vulgar* |
| editor | rédacteur en chef | éditeur → *publisher* |

##### 2. Faux amis partiels (Repère CECRL : B1-B2)

Un sens est commun, l'autre non : *chance* (possibilité, occasion ; « la chance » = *luck*), *important* (pour une quantité : *large, considerable*), *professor* (professeur d'université ; « un professeur » = *a teacher*), *survey* (examiner du regard, inspecter, passer en revue : *surveyed the house* ; faire une enquête ou un relevé : *a survey of 500 students* ; « surveiller » = *watch, keep an eye on, supervise*).

À l'inverse, certains mots se traduisent bien : *figure* = chiffre, *injury* = blessure.

##### 3. Faux amis de syntaxe et de registre (Repère CECRL : B2-C1)

- *information* est indénombrable (voir N-NB).
- *aid, obtain, descend* sont plus soutenus que *help, get, go down*, alors que leurs équivalents français sont neutres (voir L-REG).

Conseil (Granger & Swallow) : ne pas apprendre le mot transparent comme traduction de base.

> **Termes anglais :** faux ami = *false friend, deceptive cognate*.

*Sources de la leçon : Grellet, The Mirrored Image ; Granger & Swallow 1988 ; Wiktionnaire, annexe des faux amis.*

#### L-CALQ : Les calques du français

- Intitulé de la grille : calque du français
- Niveaux CECRL : A1-C1
- En bref : Un calque traduit mot à mot une tournure française qui n'existe pas en anglais. La phrase est compréhensible, mais incorrecte.

**Fiche de règle**

**La règle.** Une structure française traduite mot à mot donne une phrase anglaise fausse ou maladroite. Exemples : *\*I have 16 years* → *I am 16* ; *\*It lacks me* → *I miss it* ; *\*I live here since 2020* → *I have lived here since 2020* ; *\*She has the hair long* → *She has long hair* ; « il se gratta la tête » → *he scratched **his** head.*

Le calque touche aussi la ponctuation, l’inversion et les prépositions (voir O-PONC, S-ORD, S-PREP).

*Sources : Grellet, chapitres 1 à 4 ; Sitayeb, annexes.*

**Règle détaillée par niveau**

##### 1. Être ou avoir ? (Repère CECRL : A1-A2)

L'anglais emploie *be* là où le français dit « avoir » : *I am 16. I'm cold. I'm hungry. I'm afraid. I'm right.*

*\*I have 16 years* est fautif. De même, *agree* est un verbe : *I agree* (pas *\*I am agree*).

##### 2. Temps et durée (Repère CECRL : A2-B1)

*I have lived here for three years* (« j'habite ici depuis trois ans »), *two years ago* (« il y a deux ans »), *I've just finished* (« je viens de finir »).

##### 3. Tournures et collocations (Repère CECRL : B1-C1)

- *It's raining hard* (« il pleut fort », pas *\*strong*).
- *food for thought* (« matière à réflexion »).
- *to set aside one's feelings* (« faire abstraction de », pas *\*make abstraction of*, erreur attestée chez les francophones).
- « Ce n'est pas parce que… que… » : *Being rich doesn't make him happy.*

Selon Gilquin, la plupart des erreurs de collocation avec *make* chez les francophones viennent du français.

> **Termes anglais :** calque = *calque, loan translation* ; transfert = *L1 transfer*.

*Sources de la leçon : Grellet, The Mirrored Image ; Sitayeb ; Gilquin ; Granger 1999.*

#### L-MOT : Le mot juste et les collocations

- Intitulé de la grille : mot impropre ou collocation
- Niveaux CECRL : A2-C1
- En bref : Certains mots vont ensemble (make a mistake, take a photo). Les remplacer par un synonyme donne une phrase qui « sonne faux ».

**Fiche de règle**

**La règle.** Le mot existe mais ne convient pas dans ce contexte, ou ne s’associe pas avec son voisin. *\*Do a mistake* → *make a mistake* ; *\*make sport* → *do sport* ; *\*strong rain* → *heavy rain* ; *\*take a decision* (britannique, accepté) / *make a decision*.

Le sens d’un mot dépend de ce qui l’entoure : *do* et *make* se distinguent mieux par leurs collocations que par une traduction.

*Sources : Sitayeb, fiche 15 (do / make) ; Grellet, introduction (cooccurrents).*

**Règle détaillée par niveau**

##### 1. Make ou do ? (Repère CECRL : A2-B1)

| make (produire, décider) | do (activité, travail) |
|---|---|
| *make a mistake, a decision, a cake, a noise, progress* | *do homework, research, the shopping, a favour, sport* |

##### 2. Collocations figées (Repère CECRL : B1-B2)

*take a photo, take a step, take part in, pay attention, have a shower, give a speech*.

##### 3. Paires de verbes à distinguer (Repère CECRL : A2-B2)

- *lend* (prêter) / *borrow* (emprunter) : *Can you lend me your bike?*
- *rise* (monter) / *raise* (lever) : *Prices have risen.*
- *say / tell, speak / talk, win / earn, look / see / watch*.

> **Termes anglais :** collocation = *collocation* ; mot impropre = *wrong word choice*.

*Sources de la leçon : Gilquin (collocations en make ) ; Thewissen 2008 ; Swan PEU.*

#### L-REG : Le registre

- Intitulé de la grille : registre
- Niveaux CECRL : B1-C1
- En bref : À l'écrit scolaire ou académique, on évite les formes familières et l'argot. Le registre doit rester constant dans tout le texte.

**Fiche de règle**

**La règle.** Le mot ou la tournure ne correspond pas au registre attendu (écrit soutenu, devoir, lettre). Exemples : contractions (*don’t, gonna, wanna*) dans un écrit formel ; *kids, stuff, a lot of* dans une dissertation ; *these kind of* (relâché, voir le domaine nominal).

Meyer rappelle que chaque registre (presse, écrit académique, conversation) a ses propres structures : ce qui est fautif dans un registre peut être normal dans un autre.

*Sources : Meyer ch. 4 (Register) ; décisions du 12 décembre.*

**Règle détaillée par niveau**

##### 1. Formes familières à éviter (Repère CECRL : B1)

*gonna, wanna, kinda, stuff, kids, guys, loads of, a bit, okay* → *going to, want to, rather, things, children, people, many, slightly*.

##### 2. Contractions et formules (Repère CECRL : B1-B2)

Dans un essai ou une lettre formelle, on préfère les formes pleines : *I am writing to apply for…*

Formules : *Dear Mr Smith, … Yours sincerely* ; *Dear Sir or Madam, … Yours faithfully*.

##### 3. These kind of (Repère CECRL : B2)

*these kind of* est courant à l'oral mais considéré comme relâché à l'écrit : on écrit *this kind of, these kinds of, people of this kind*.

##### 4. Doublets de registre (Repère CECRL : C1)

*help / aid, get / obtain, go down / descend* : le second est plus soutenu en anglais, alors que « aider », « obtenir », « descendre » sont neutres en français.

> **Termes anglais :** registre = *register* ; familier / soutenu = *informal / formal*.

*Sources de la leçon : Meyer ch. 4 ; Granger & Swallow 1988 ; Swan PEU.*

### O · Orthographe

#### O-ORTH : L'orthographe

- Intitulé de la grille : orthographe
- Niveaux CECRL : A1-C1
- En bref : Beaucoup de fautes viennent du français (adresse, exemple, environnement) ou de règles d'ajout de suffixes.

**Fiche de règle**

Mot mal orthographié. Points fréquents : consonne doublée (*stopped, bigger*), *-y* → *-ies / -ied*, *-ful* (jamais *-full* en suffixe : *beautiful*), mots proches du français (*address, independent, example*).

*Sources : Meyer ch. 6 ; Sitayeb, fiche 2.*

**Règle détaillée par niveau**

##### 1. Mots proches du français (Repère CECRL : A2-B1)

*address, example, environment, government, language, apartment, dance, future, company, responsible, independent*.

##### 2. Ajouter un suffixe (Repère CECRL : A1-B1)

- Consonne doublée : *stop → stopped, begin → beginning, big → bigger*.
- -e final supprimé devant une voyelle : *make → making* ; gardé devant une consonne : *hope → hopeful*.
- y → i : *happy → happiness, study → studies*.

##### 3. Mots fréquents piégeux (Repère CECRL : B1-C1)

*which, because, beautiful, receive* (i avant e, sauf après c), *accommodation, necessary, separate, definitely*.

Spiers (1848) écrivait *to-day, to-morrow, shew, connexion* : orthographes anciennes, aujourd'hui fautives.

> **Termes anglais :** orthographe = *spelling* ; suffixe = *suffix*.

*Sources de la leçon : Munro ch. 3 ; Language Files ; Spiers 1848.*

#### O-HOM : Les homophones

- Intitulé de la grille : homophone
- Niveaux CECRL : A1-B2
- En bref : Des mots qui se prononcent de la même façon s'écrivent différemment. À l'écrit, la confusion se voit tout de suite.

**Fiche de règle**

Deux mots qui se prononcent de la même façon : *their / there / they’re, your / you’re, its / it’s, to / too / two, whose / who’s*. Le choix dépend de la **nature** du mot : *its* est un déterminant possessif, *it’s* = *it is.*

*Sources : Roach (phonologie) ; Gardelle p. 20 (nature des mots).*

**Règle détaillée par niveau**

##### 1. Their, there, they're (Repère CECRL : A1-A2)

- *their* : possessif (*their house*).
- *there* : lieu, *there is*.
- *they're* = *they are*.

##### 2. Its / it's, your / you're, whose / who's (Repère CECRL : A2)

- *it's* = *it is / it has* ; *its* = possessif (*The dog wants its dinner.*).
- *you're* = *you are* ; *your* = possessif.
- *who's* = *who is* ; *whose* = à qui, dont.

Astuce : si on peut remplacer par la forme pleine (*it is*), on met l'apostrophe.

##### 3. Autres paires (Repère CECRL : A2-B1)

*than* (comparaison) / *then* (ensuite) ; *to / too / two* ; *where / were / wear* ; *know / no* ; *right / write*.

> **Termes anglais :** homophone = *homophone*.

*Sources de la leçon : Language Files.*

#### O-MAJ : Les majuscules

- Intitulé de la grille : majuscule
- Niveaux CECRL : A1-B1
- En bref : L'anglais met plus de majuscules que le français.

**Fiche de règle**

L’anglais met une majuscule là où le français n’en met pas : **jours et mois** (*Monday, March*), **nationalités, langues et adjectifs de nationalité** (*a French journal, English*), **titres** devant un nom (*Professor Jones*, mais *He is a professor*), et *I*.

*Sources : Grellet, « Les majuscules » ; Munro ch. 8.*

**Règle détaillée par niveau**

##### 1. Majuscule obligatoire (Repère CECRL : A1)

- Le pronom **I**, toujours.
- Nationalités et langues : *French, English, Japanese* (nom et adjectif).
- Jours, mois, fêtes : *Monday, July, Christmas*.
- Noms propres, titres devant un nom : *Mrs Brown, President Obama*.

##### 2. Pas de majuscule (Repère CECRL : A2)

- Saisons : *in winter, in summer*.
- Titre employé comme nom commun : *a popular president, a teacher of Spanish*.

##### 3. Titres d'œuvres (Repère CECRL : B1)

En anglais, on met souvent une majuscule à chaque mot important d'un titre : *The Lord of the Rings*.

> **Termes anglais :** majuscule = *capital letter* ; minuscule = *lower case*.

*Sources de la leçon : Swan PEU.*

#### O-PONC : La ponctuation

- Intitulé de la grille : ponctuation
- Niveaux CECRL : A2-C1
- En bref : La ponctuation anglaise diffère de la française : pas d'espace avant ? ! ; :, guillemets différents, et des règles strictes pour la virgule.

**Fiche de règle**

- **Deux phrases complètes** ne se relient pas par une virgule : *\*It is late, let’s go home* → *It is late; let’s go home* ou *It is late. Let’s go home.*
- **Chiffres** : point décimal (*29.1%*), virgule pour les milliers (*6,812,015*).
- **Relatives non déterminatives** entre virgules (voir C-REL).
- Pas d’espace avant *? ! : ;*

> **Deux visions.** Devant *however, therefore* entre deux phrases, Swan (§ 296) exige un point ou un point-virgule ; Grellet (1.1) admet aussi la virgule, « comme en français ». À l’écrit, l’outil suit Swan.

*Sources : Grellet 1.1 ; Swan PEU § 296.*

**Règle détaillée par niveau**

##### 1. Typographie (Repère CECRL : A2)

- Pas d'espace avant **? ! ; :** : *Are you ready?*
- Guillemets anglais : *“Wait for me!” he said.*
- Apostrophe du génitif : *the students' books*.

##### 2. La virgule (Repère CECRL : B1)

- Pas de virgule entre deux propositions principales sans conjonction (*comma splice*) : *\*It was raining, we stayed inside* → *It was raining, so we stayed inside. / It was raining; we stayed inside.*
- Pas de virgule devant *that* complétive : *I think that he is right.*
- Virgules autour d'une relative explicative : *My sister, who lives in Paris, …*

##### 3. However et les connecteurs (Repère CECRL : B1-B2)

*I was tired; however, I finished my homework.* (point ou point-virgule avant, virgule après)

> **Deux visions :** Swan (§ 296) exige un point ou un point-virgule devant *however, therefore* entre deux phrases. Grellet (1.1) le dit courant, « mais la virgule est aussi possible, comme en français ». À l'écrit, on suit Swan.

> **Termes anglais :** ponctuation = *punctuation* ; virgule fautive = *comma splice* ; guillemets = *quotation marks*.

*Sources de la leçon : Swan PEU.*

### T · Texte

#### T-LIEN : Les connecteurs logiques

- Intitulé de la grille : connecteur ou enchaînement
- Niveaux CECRL : A2-C1
- En bref : Les connecteurs relient les phrases et montrent la logique du raisonnement. Les francophones surutilisent indeed, in fact et moreover, et emploient mal on the contrary.

**Fiche de règle**

**La règle.** Les connecteurs (*however, therefore, moreover, consequently*) doivent marquer un rapport **qui existe vraiment** entre les idées. Meyer donne l’exemple *It is quite cold out today. Consequently, I don’t plan to wear a warm jacket* : le lien est formellement là, mais le texte n’est pas cohérent.

Erreurs fréquentes : *\*In the other hand* → *on the other hand* ; *however* employé comme *but* entre deux propositions avec une simple virgule.

*Sources : Meyer ch. 4 (cohesion, coherence) ; Sitayeb, fiche 14 (coordination).*

**Règle détaillée par niveau**

##### 1. Les principaux connecteurs (Repère CECRL : A2-B1)

| Relation | Connecteurs |
|---|---|
| addition | and, also, moreover, in addition |
| opposition | but, however, yet, on the other hand, by contrast |
| cause | because, since, as |
| conséquence | so, therefore, as a result, thus |
| conclusion | to conclude, all in all, in short |

##### 2. Les pièges (Repère CECRL : B1-B2)

- *indeed* confirme ce qui précède : impossible en début de texte (calque de « en effet »).
- *on the contrary* rejette une affirmation ; pour comparer deux faits : *by contrast, on the other hand*.
- *actually* = en fait (pas « actuellement ») ; *eventually* = finalement.

##### 3. Varier et ponctuer (Repère CECRL : B2-C1)

Granger & Tyson observent chez les francophones un manque de *however, yet, therefore, thus*. Ponctuation : *It was raining; however, we went out.*

> **Termes anglais :** connecteur = *linking word, connector*.

*Sources de la leçon : Granger & Tyson 1996 ; Grellet, The Word against the Word .*

#### T-REF : La référence et la reprise

- Intitulé de la grille : référence ambiguë
- Niveaux CECRL : B1-C1
- En bref : Un pronom doit renvoyer clairement à un seul élément. Sinon, le lecteur ne sait pas de qui ou de quoi on parle.

**Fiche de règle**

**La règle.** Un pronom (*he, it, this, they*) doit renvoyer clairement à un élément déjà nommé. Si deux antécédents sont possibles, on répète le nom ou on reformule. *This* employé seul pour reprendre toute une idée doit être évident pour le lecteur.

*Sources : Meyer ch. 4 (reference) ; Sitayeb, fiche 6 (pronoms).*

**Règle détaillée par niveau**

##### 1. Éviter l'ambiguïté (Repère CECRL : B1)

*\*Mary told Jane that she was late.* (qui ?) → *Mary told Jane that Jane was late.* ou une reformulation.

##### 2. Choisir le bon pronom (Repère CECRL : B1)

- *it* pour une institution ou une chose : *The government met on Monday. It announced a new law.* En anglais britannique, on reprend souvent *the government* par *they* : *They announced a new law.*
- *they* singulier pour une personne indéterminée : *If a pupil is ill, they must bring a note.*
- « on » général : *People in France eat a lot of bread.*

##### 3. Reprendre une idée (Repère CECRL : B2-C1)

*this / that* + nom résumant l'idée : *Prices are rising and wages are falling. This situation is worrying.*

> **Termes anglais :** référence = *reference* ; anaphore = *anaphora* ; reprise = *cohesion*.

*Sources de la leçon : Halliday & Hasan 1976.*

#### T-REP : Éviter les répétitions

- Intitulé de la grille : répétition
- Niveaux CECRL : B1-C1
- En bref : Répéter les mêmes mots alourdit un texte. L'anglais dispose de pronoms, de synonymes et de formes de reprise (so, do so, one).

**Fiche de règle**

**La règle.** Un même mot ou une même structure revient trop souvent. On varie par un pronom, un synonyme, *one/ones* (*I’m looking for yellow ones*) ou l’ellipse (*Yes, I do*).

> **Deux visions.** Meyer classe la répétition parmi les moyens de **cohésion** lexicale : répéter un mot n’est pas une faute en soi. La correction scolaire la sanctionne quand elle alourdit. À marquer seulement quand elle gêne la lecture.

*Sources : Meyer ch. 4 (reference, substitution, ellipsis, lexical cohesion) ; Sitayeb, fiches 6 et 15.*

**Règle détaillée par niveau**

##### 1. Pronoms et synonymes (Repère CECRL : B1)

*Dickens… The novelist… He…* ; *the author, the writer, the poet*.

##### 2. Substitution (Repère CECRL : B1-B2)

- *I think so. / I hope not.* (pas *\*I think yes*)
- *She can swim and so can I.* / *He promised to call, but he didn't.*
- *one / ones* : *the ones published in magazines*.

##### 3. Ellipse (Repère CECRL : B2-C1)

On peut omettre ce qui est évident : *She wanted to leave, but I didn't (want to).*

> **Termes anglais :** répétition = *repetition* ; substitution = *substitution* ; ellipse = *ellipsis*.

*Sources de la leçon : Halliday & Hasan 1976.*

## 9. Termes français, anglais et notation énonciative

Les règles emploient les termes de la grammaire française, pour faire le lien avec le cours de français. Ce tableau donne pour chacun le terme anglais (celui de Munro) et la notation énonciative. Attention : certains termes français ne sont que des repères de traduction, pas des catégories de l’anglais. L’anglais n’a ni conditionnel, ni futur, ni plus-que-parfait, et son subjonctif est très limité.

| Terme français (employé ici) | Terme anglais (Munro) | Notation énonciative (Adamczewski) |
|---|---|---|
| base verbale, infinitif sans to | base form | BV |
| présent simple | present tense | présent |
| prétérit | past tense | ED |
| participe passé | past participle | EN |
| participe présent, forme en -ing | present participle | -ing |
| forme continue / progressive | progressive aspect | Be + ing |
| forme parfaite | perfective aspect | Have + EN |
| présent continu | present progressive | Présent Be + ing |
| passé continu (prétérit en Be + ing) | past progressive | Prétérit Be + ing |
| present perfect | present perfect | Have/has + EN |
| plus-que-parfait (pluperfect) | past perfect | Had + EN |
| auxiliaire de modalité | modal | Modalité |
| groupe verbal | main verb constituent (MV) | syntagme verbal (SV) |
| groupe nominal | noun phrase (NP) | syntagme nominal (SN) |
| déterminant | determiner | déterminant |
| quantifieur | prearticle / quantifier | N-QT |

### Notations employées

| Notation | Sens | Équivalent anglais |
|---|---|---|
| `BV` | base verbale (infinitif sans to) | base form |
| `to + BV` | infinitif avec to | to-infinitive |
| `ED` | prétérit (forme du passé) | past tense |
| `EN` | participe passé | past participle |
| `-ing` | forme en -ing (participe présent, gérondif) | -ing form, present participle |
| `Be + ing` | aspect progressif (forme continue) | progressive aspect |
| `Have + EN` | aspect parfait (forme parfaite) | perfective aspect |
| `Be + EN` | voix passive | passive voice |
| `(Modal) + (Have + EN) + (Be + ing) + (Be + EN) + VERBE LEXICAL` | formule du groupe verbal, éléments facultatifs entre parenthèses, toujours dans cet ordre | main verb constituent (MV) |
| `Ø` | article zéro (absence d'article) | zero article |
| `*` | devant un énoncé : énoncé incorrect | ungrammatical |
| `→` | sépare l'énoncé fautif de sa correction |  |
| `NP: Subj` | étiquette de Munro : nature (groupe nominal) puis fonction (sujet) |  |
| `e.g. :` | introduit un exemple dans les fiches |  |
| `[A1] … [C1]` | niveau CECRL d'un exercice ou d'une partie de leçon | CEFR level |
| `Clause: OC` | étiquette de Munro pour une proposition (ici non finie) en fonction d'attribut du COD ; Clause: DO, Clause: Adv… pour les autres fonctions | clause |
| `NP: Voc`, `NP: App` | étiquettes de l'outil, sur le modèle de Munro : apostrophe (vocatif), apposition | vocative, appositive |

Les autres équivalences sont données dans les encadrés « Termes anglais » des sections 7 et 8.

## 10. Bibliographie

### Grammaires et ouvrages de linguistique anglaise

- ADAMCZEWSKI, Henri, et DELMAS, Claude. *Grammaire linguistique de l'anglais*. 5e édition. Paris : Armand Colin, 1998 (1re édition 1982). ISBN 2-200-01994-7. Grammaire énonciative : opérations, phases 1 et 2, Be + ing, Have + EN, modaux, DO, passif, to et -ing. Notation BV, EN, ED.
- GARDELLE, Laure, et LACASSAIN-LAGOIN, Christelle. *Analyse linguistique de l'anglais : méthodologie et pratique*. Préface de Paul Larreya. Rennes : Presses universitaires de Rennes, coll. « Didact Anglais », 2012. ISBN 978-2-7535-2096-7. Terminologie (tête, déterminant), détermination du nom (Ø, a, the, one), quantifieurs (some, any, every, each), refus des étiquettes « conditionnel » et « futur ».
- GRELLET, Françoise. *The Mirrored Image : initiation au thème anglais*. Paris : Hachette Éducation, 1992. ISBN 2-01-019021-1. Contrastes français-anglais : articles, génitif et noms composés, voix passive, prépositions, majuscules, calques.
- GRELLET, Françoise. *« The Word against the Word » : initiation à la version anglaise*. Paris : Hachette, 1985. (ISBN non indiqué sur l'exemplaire numérisé.) Consulté pour les faux amis et le lexique.
- MEYER, Charles F. *Introducing English Linguistics*. Cambridge : Cambridge University Press, coll. « Cambridge Introductions to Language and Linguistics », 2009. ISBN 978-0-521-83350-9 (relié), 978-0-521-54122-0 (broché). Forme et fonction, classes de mots, syntagmes et noyau, fonctions dans la proposition (subject, predicator, object, complement, adverbial), comparatifs.
- MUNRO, Murray J. *Workbook for Linguistics 200 (Spring 2009) : Introduction to English Grammatical Description*. Support de cours, © 2008 Murray J. Munro. Burnaby (Canada) : Simon Fraser University, Department of Linguistics. Vocabulaire de référence de l'application : classes de mots et tests de position, main verb constituent, temps, aspect et voix, modaux, noun phrase, fonctions (Subj, DO, IO, PN, OC), types de verbes, types de propositions, erreurs fréquentes.
- SITAYEB, Stéphane. *No more mistakes! Grammaire et traduction en anglais*. Paris : Ellipses, 2022. ISBN 978-2-340-06768-4 (version papier ; version numérique consultée). Erreurs fréquentes des francophones : présent, Be + ing, expression du futur, modaux, passif, comparatifs, some/any, subordonnées ; plusieurs points discutés dans « Divergences entre les ouvrages ».
- SWAN, Michael. *Practical English Usage*. 4e édition, *International Edition*. Oxford : Oxford University Press, 2016. ISBN 978-0-19-420246-6. Abrégé PEU dans l'application ; les entrées sont numérotées de 1 à 635. Ouvrage le plus cité (plus de cent renvois) : entrées d'usage (say and tell, explain, suggest, since/for/ago, will/shall, used to, can/could, must/have to, irregular verbs, prononciation de -ed et -s, relatives, if, discours indirect, singular they). Renvois contrôlés sur l'exemplaire.

### Grammaires de référence citées par chapitre ou par entrée

Ces ouvrages sont cités dans les leçons et les fiches de marqueurs. Ils n'étaient pas dans le corpus fourni et n'ont pas pu être consultés en ligne : les renvois (chapitre, entrée) ont été faits d'après leur contenu connu. À contrôler sur l'exemplaire papier.

- BIBER, Douglas, JOHANSSON, Stig, LEECH, Geoffrey, CONRAD, Susan, et FINEGAN, Edward. *Longman Grammar of Spoken and Written English*. Harlow : Pearson Education (Longman), 1999. Accord sujet-verbe (ch. 3), there is + pluriel à l'oral, sujet it/there (ch. 5), connecteurs adverbiaux (ch. 10).
- HALLIDAY, M. A. K., et HASAN, Ruqaiya. *Cohesion in English*. Londres : Longman, 1976. Référence (reprise par it, he, she, they), substitution et ellipse (so, not), classement des connecteurs (T-REF, T-REP, T-LIEN).
- HUDDLESTON, Rodney, et PULLUM, Geoffrey K. *The Cambridge Grammar of the English Language*. Cambridge : Cambridge University Press, 2002. Auxiliaires et subjonctif (ch. 3), compléments ditransitifs (ch. 4), accord (ch. 5), relatives (ch. 12), verbes de perception (ch. 14).
- LARREYA, Paul, et RIVIÈRE, Claude. *Grammaire explicative de l'anglais*. Montreuil : Pearson. Dernière édition : 5e édition revue, 2019, avec Ruth Huart et Emmanuelle Mathiot, ISBN 978-2-326-00225-8. (Édition utilisée non précisée.) Present perfect et équivalents de « depuis », modaux (pouvoir, devoir), modal + have + EN.
- QUIRK, Randolph, GREENBAUM, Sidney, LEECH, Geoffrey, et SVARTVIK, Jan. *A Comprehensive Grammar of the English Language*. Londres : Longman, 1985. Verbes irréguliers (ch. 3), modaux et verbes d'état (ch. 4), ordre des adverbes (ch. 8), accord (ch. 10, « concord »), complémentation du verbe (ch. 16).
- VAN ROEY, Jacques, GRANGER, Sylviane, et SWALLOW, Helen. *Dictionnaire des faux amis français-anglais*. Paris et Gembloux : Duculot, 1988. Mentionné d'après Keogh (2012) comme dictionnaire de référence des faux amis (L-FA).

### Recherche sur les erreurs des francophones

Études sur corpus d'apprenants (pour l'essentiel le Centre for English Corpus Linguistics de l'UCLouvain). Elles fournissent les erreurs attestées, les fréquences et les priorités des marqueurs.

- BESTGEN, Yves, GRANGER, Sylviane, et THEWISSEN, Jennifer. « Error patterns and automatic L1 identification ». In JARVIS, Scott, et CROSSLEY, Scott A. (dir.), *Approaching Language Transfer through Text Classification*. Bristol : Multilingual Matters, 2012, p. 127-153. DOI 10.21832/9781847696991-006. Fréquence des types d'erreurs pour 100 mots chez les francophones de l'ICLE (lexique, locutions, articles, orthographe, nombre du nom, connecteurs, ponctuation) : appui des poids de fréquence (organisation pondérée).
- DAGNEAUX, Estelle, DENNESS, Sharon, et GRANGER, Sylviane. « Computer-aided error analysis ». *System*, vol. 26, n° 2, 1998, p. 163-174. DOI 10.1016/S0346-251X(98)00001-3. Taxinomie d'erreurs de Louvain (codes GVN, GVAUX, GVNF, GVT) ; part des erreurs verbales chez les francophones ; can, auxiliaire le plus fautif (V-S, V-AUX, V-MOD, V-GV, V-PASS). Tableau 1 (effectifs par catégorie, 6 551 erreurs d'intermédiaires) : appui principal des poids de fréquence (organisation pondérée).
- DUPONT, Maïté, et GRANGER, Sylviane. « Connector placement in EFL learner writing: Focus on *however* ». Version en ligne, UCLouvain, non datée. Publié ensuite sous le titre « A multi-corpus approach to the placement of *however*: Nativeness vs expertise ». *ITL – International Journal of Applied Linguistics*, vol. 176, n° 2, 2025. Place de however dans la phrase, 24 populations d'apprenants de l'ICLE (T-LIEN).
- GARNIER, Marie. *Utilisation de méthodes linguistiques pour la détection et la correction automatisées d'erreurs produites par des francophones écrivant en anglais*. Thèse de doctorat, Université Toulouse le Mirail - Toulouse II, soutenue le 19 septembre 2014, sous la direction de Dennis Philps et Patrick Saint-Dizier. HAL : tel-01257640. Place des adverbes (dont *also*) et noms composés N + N, parmi les six erreurs les plus relevées dans son corpus (S-ORD, N-GEN).
- GILQUIN, Gaëtanelle. « To err is not all. What corpus and elicitation can reveal about the use of collocations by learners ». *Zeitschrift für Anglistik und Amerikanistik*, vol. 55, n° 3, 2007, p. 273-291. Collocations en make et do chez les francophones (ICLE-FR et LOCNESS) : make sous-employé, make a step, take a decision (L-MOT, L-CALQ).
- GILQUIN, Gaëtanelle. « Lexical infelicity in English causative constructions. Comparing native and learner collostructions ». Manuscrit non daté (brouillon), en ligne sur le site du CECL, UCLouvain. Constructions causatives (make + verbe) jugées non natives plutôt que fautives (L-MOT).
- GILQUIN, Gaëtanelle. « The use of phrasal verbs by French-speaking EFL learners. A constructional and collostructional corpus-based approach ». *Corpus Linguistics and Linguistic Theory*, vol. 11, n° 1, 2015, p. 51-88. DOI 10.1515/cllt-2014-0005. Signalé pour les verbes à particule ; article non consulté.
- GILQUIN, Gaëtanelle, et PAQUOT, Magali. « Too chatty: Learner academic writing and register variation ». *English Text Construction*, vol. 1, n° 1, 2008, p. 41-61. DOI 10.1075/etc.1.1.05gil. Traits de l'oral dans les écrits académiques d'apprenants, transfert de la langue maternelle (L-REG).
- GRANGER, Sylviane. « Use of tenses by advanced EFL learners: evidence from an error-tagged computer corpus ». In HASSELGÅRD, Hilde, et OKSEFJELL, Signe (dir.), *Out of Corpora: Studies in Honour of Stig Johansson*. Amsterdam et Atlanta : Rodopi, 1999, p. 191-202. Source la plus citée sur les temps : répartition des erreurs de temps, present perfect et prétérit, past perfect en trop, continuité des temps dans le texte (V-T, V-ASP, V-ED).
- GRANGER, Sylviane, et SWALLOW, Helen. « False friends: a kaleidoscope of translation difficulties ». *Le Langage et l'Homme*, vol. 23, n° 2, 1988, p. 107-120. Classement des faux amis, doublets de registre (obtain/get), conseil de ne pas présenter le mot transparent comme traduction de base (L-FA, L-REG).
- GRANGER, Sylviane, et TYSON, Stephanie. « Connector usage in the English essay writing of native and non-native EFL speakers of English ». *World Englishes*, vol. 15, n° 1, 1996, p. 17-27. Indeed surutilisé, manque de however, yet, therefore, thus chez les francophones (T-LIEN).
- KEOGH, Deborah. « Awareness of cross-lexical differences among advanced second-language learners of French ». *Synergies Royaume-Uni et Irlande*, n° 5, 2012, p. 219-228. Paires actuel/actual, anniversaire/anniversary ; classement de Ringbom (2001) des transferts lexicaux (L-FA, L-CALQ). Les apprenants étudiés sont anglophones et apprennent le français.
- LITTRÉ, Damien. *A cognitive, longitudinal study of the use of the English present progressive by intermediate and advanced French-speaking learners*. Thèse de doctorat en langues et lettres, Université catholique de Louvain, 2014, sous la direction de Fanny Meunier. Valeurs non temporelles de Be + ing chez les francophones (corpus LONGDALE) ; cite De Wit et Brisard (2013) et Bardovi-Harlig (V-ASP).
- THEWISSEN, Jennifer. « The phraseological errors of French-, German- and Spanish-speaking EFL learners: evidence from an error-tagged learner corpus ». Communication au 8e colloque *Teaching and Language Corpora* (TaLC 8), Lisbonne, 2008. Texte en ligne sur le site du CECL, UCLouvain. Erreurs phraséologiques dans l'ICLE français : prépositions dépendantes, collocations, omission de a dans les locutions figées (S-PREP, L-MOT).
- ZUFFEREY, Sandrine, et DEGAND, Liesbeth. « Mastering connectives in a second language ». Ch. 9 de *Connectives and Discourse Relations*. Cambridge : Cambridge University Press, 2024, p. 188-208. DOI 10.1017/9781108966573.009. Synthèse des travaux de Granger et Tyson : registre et place des connecteurs (T-LIEN). Cité dans l'application sous la forme « Cambridge ch. 9 ».

#### Corpus d'apprenants mentionnés

- GRANGER, Sylviane, DUPONT, Maïté, MEUNIER, Fanny, NAETS, Hubert, et PAQUOT, Magali. *The International Corpus of Learner English. Version 3* (ICLE). Louvain-la-Neuve : Presses universitaires de Louvain, 2020. Le sous-corpus français est noté ICLE-FR.
- *LOCNESS (Louvain Corpus of Native English Essays)* et *LONGDALE (Longitudinal Database of Learner English)*. Centre for English Corpus Linguistics, UCLouvain.
- *Cambridge Learner Corpus*. Cambridge University Press & Assessment. Utilisé à travers l'English Grammar Profile.

### Autres ouvrages du corpus

Ces documents faisaient partie du corpus fourni. Ils n'ont pas servi directement aux règles de grammaire, qui portent sur l'écrit, mais restent des références utiles.

- DAWSON, Hope C., HERNANDEZ, Antonio, et SHAIN, Cory (dir.), Department of Linguistics, The Ohio State University. *Language Files : Materials for an Introduction to Language and Linguistics*. 13e édition. Columbus : The Ohio State University Press, 2022. ISBN 978-0-8142-8218-2 (version numérique).
- DE LACY, Paul (dir.). *The Cambridge Handbook of Phonology*. Cambridge : Cambridge University Press, 2007. ISBN 978-0-511-27786-3 (version numérique).
- MIGNOT, Élise, et AQUIEN, Pascal. *Linguistique anglaise*. Paris : Armand Colin, 2016. ISBN 978-2-200-61227-6 (papier), 978-2-200-61556-7 (version numérique).
- ROACH, Peter. *English Phonetics and Phonology : A Practical Course*. 4e édition. Cambridge : Cambridge University Press, 2009 (1re édition 1983). (Les ISBN de l'exemplaire numérisé sont illisibles.)
- WIDDOWSON, H. G. *Linguistics*. Oxford : Oxford University Press, coll. « Oxford Introductions to Language Study », 1996.
- *Agrégation : French-to-English Translation Course*, 2023-2024. Document de cours (auteur non indiqué).

### Ressources en ligne

Pages consultées en 2026 pour vérifier un usage, un niveau ou une liste d'erreurs fréquentes.

- BRITISH COUNCIL. *LearnEnglish*, fiches de grammaire : « Capital letters and apostrophes » ; « Verbs followed by -ing or infinitive » (A1-A2) ; « Present perfect simple and continuous » (B1-B2). learnenglish.britishcouncil.org.
- CAMBRIDGE ENGLISH. *English Grammar Profile* (EGP), présentation « Grammar Spotlight ». Cambridge University Press & Assessment. Niveau CECRL d'apparition de certaines structures (passif, expression du futur). Base complète (1 239 points, tirés du Cambridge Learner Corpus) consultée le 13 décembre 2026 dans sa copie publiée sur GitHub (ninja33/EGP), le site englishprofile.org ne servant plus la base en ligne : source des niveaux des règles d'analyse (section 5). Présentation : englishprofile.org/?menu=english-grammar-profile.
- CAMBRIDGE UNIVERSITY PRESS. « Common English errors when a learner's first language is French ». Fiches *in Use*, 2020. Orthographe (wich, compagny, tomorow), confusions lexicales (travel/trip, job/work).
- CAMBRIDGE NETWORK. « Research highlights the most misspelled words globally by people learning English », 20 mai 2013 (données du Cambridge English Corpus). Cité « Cambridge English 2013 ».
- CAMBRIDGE ENGLISH. Liste de fautes fréquentes d'apprenants néerlandophones (document PDF « common mistakes »). Utilisée avec réserve : elle ne concerne pas les francophones.
- CAMBRIDGE ENGLISH. « Patterns after verbs » (PDF). Cité d'après son titre seul, document non ouvert.
- OFFICE QUÉBÉCOIS DE LA LANGUE FRANÇAISE. *Banque de dépannage linguistique*, « Espacement avant et après les signes de ponctuation et les symboles ».
- OXFORD LEARNER'S DICTIONARIES, entrée « lend ». Oxford University Press.
- SCRIBENDI. « Is French Your First Language? Avoid These 5 Common English Errors ». scribendi.com, non daté.
- UNIVERSITY OF TORONTO, University College Writing Centre. « Comma splices ».
- UNIVERSITY OF YORK. *Academic language*, guide « Formal ». subjectguides.york.ac.uk.
- WIKTIONNAIRE. « Annexe:Faux-amis anglais-français ». Licence CC BY-SA 4.0.

### Grammaire historique

Cette grammaire du XIXe siècle sert de point de comparaison. Elle a moins de poids que les ouvrages universitaires récents : là où elle s'écarte de l'usage moderne, l'outil suit les grammaires actuelles et signale l'écart.

- SPIERS, Alexander. *Grammaire raisonnée de la langue anglaise et cours de thèmes*. 9e édition. Paris : Baudry, Librairie européenne, 1848. Vérifications croisées : article, génitif, comparatifs, relatifs, présent et prétérit, négation et interrogation. Écarts avec l'usage moderne (shall/will, « futur », « conditionnel », subjonctif, orthographes anciennes) listés dans « Divergences entre les ouvrages ».

### Textes de référence institutionnels

- CONSEIL DE L'EUROPE, Unité des Politiques linguistiques. *Cadre européen commun de référence pour les langues : apprendre, enseigner, évaluer*. Strasbourg : Conseil de l'Europe ; Paris : Didier, 2001. Niveaux A1 à C1, échelles « étendue linguistique » et « correction grammaticale » (descripteur C1).
- MINISTÈRE DE L'ÉDUCATION NATIONALE. « Programme d'anglais pour les classes de lycée général et technologique », annexe 4 de l'arrêté publié au *Bulletin officiel* n° 22 du 29 mai 2025 (réf. MENE2504621A). Niveaux visés par classe et listes « Grammaire » (A1+ à B2), qui fixent le niveau CECRL de chaque point dans les exercices et les leçons.
- MINISTÈRE DE L'ÉDUCATION NATIONALE et FRANCE ÉDUCATION INTERNATIONAL. *Ev@lang*, test national de positionnement en anglais (collège). Principes repris pour le test diagnostic : questions à choix multiple à quatre propositions, phrases à trou en contexte, résultat exprimé en niveau CECRL.

## 11. Organisation pondérée : poids, prérequis, test diagnostic

Statut : fréquences tirées des études sur corpus ; gravité et prérequis proposés, à valider par l'enseignant (version 2026-12-14). Source : `shared/ponderation.js`. Ces données rendent explicites des décisions didactiques ; l'application s'en sert pour classer les leçons conseillées, signaler les prérequis et mesurer le test diagnostic. Aucune ne verrouille un contenu.

### 11.1 Poids des marqueurs et priorité

**priorité = besoin × (0,4 × fréquence + 0,3 × gravité + 0,3 × écart de niveau)**

- Besoin : 1 si le marqueur est « à travailler » après le test, 0,5 s'il est « à consolider », 0 s'il est acquis, 0,25 s'il n'a pas été évalué. Une erreur relevée dans une copie (fiche personnalisée de l'atelier) porte le besoin à au moins 0,5, plus 0,1 par erreur, jusqu'à 1.
- Fréquence : celle de la littérature ; dès que des copies ont été saisies, moyenne à parts égales de la fréquence de la littérature et de la fréquence relative dans les copies de l'élève (le marqueur le plus relevé vaut 1).
- Écart de niveau : (niveau de travail de l'élève − niveau d'entrée du marqueur) / 4. Une lacune sur un point de base passe avant une lacune sur un point fin.
- Prérequis : un marqueur dont un prérequis fort a un besoin d'au moins 0,5 passe après ce prérequis, qui reçoit au moins la même priorité.
- Seuls les marqueurs ouverts (niveau atteint + 1 palier) sont recommandés.

Fréquence : Valeurs relatives tirées des effectifs publiés pour les apprenants francophones : Dagneaux, Denness et Granger 1998 (tableau 1, 6 551 erreurs d'étudiants intermédiaires) et Bestgen, Granger et Thewissen 2012 (ICLE-FR, fréquences pour 100 mots). Lexique simple = 1 ; ces corpus sont universitaires et argumentatifs : les erreurs de base y sont sous-représentées. Sans chiffre publié, la valeur reste un choix didactique (voir « appui »). À remplacer peu à peu par les copies des élèves. Gravité : Choix didactique : gêne pour la compréhension du lecteur.

| Code | Fréquence | Gravité | Appui de la fréquence |
|---|---|---|---|
| V-S | 0,6 | 0,3 | accord (GVN), partie des 534 erreurs verbales ; corpus universitaire : erreur de base sous-représentée, valeur relevée pour le lycée |
| V-ED | 0,4 | 0,4 | morphologie verbale (GVM), petite part des 534 erreurs verbales ; corpus universitaire : erreur de base sous-représentée, valeur relevée pour le lycée |
| V-T | 0,6 | 0,8 | temps (GVT) : 2e catégorie verbale chez les intermédiaires, 1re chez les avancés, progrès de 35 % seulement (Dagneaux et al. 1998 ; Granger 1999) |
| V-ASP | 0,4 | 0,6 | aspect, compté avec les temps (GVT) dans la taxinomie de Louvain ; Littré 2014 |
| V-MOD | 0,5 | 0,7 | auxiliaires (GVAUX) : 41 % des erreurs verbales des intermédiaires, can est l'auxiliaire le plus fautif (Dagneaux et al. 1998) |
| V-GV | 0,4 | 0,5 | complémentation (XVCO, XNCO…) : 120 erreurs sur 6 551 (Dagneaux et al. 1998, tableau 1 (intermédiaires, 6 551 erreurs)) |
| V-AUX | 0,4 | 0,5 | auxiliaires (GVAUX), partagés avec V-MOD (Dagneaux et al. 1998) |
| V-PASS | 0,3 | 0,6 | voix (GVV) : rare dans les erreurs verbales (Dagneaux et al. 1998) |
| V-NF | 0,4 | 0,5 | forme finie ou non finie (GVNF), partie des erreurs verbales (Dagneaux et al. 1998) |
| V-PART | 0,4 | 0,6 | pas de chiffre ; verbes à particule sous-employés par les francophones (Gilquin 2015) |
| N-DET | 0,9 | 0,4 | articles (GA) : 581 erreurs sur 6 551, environ un quart des erreurs de grammaire (Dagneaux et al. 1998, tableau 1 (intermédiaires, 6 551 erreurs)) ; 0,50 pour 100 mots (Bestgen, Granger et Thewissen 2012 (ICLE-FR, pour 100 mots)) |
| N-NB | 0,6 | 0,4 | noms (GN) 250 + dénombrable / indénombrable (XNUC) 83, progrès de 16 % seulement (Dagneaux et al. 1998, tableau 1 (intermédiaires, 6 551 erreurs)) ; nombre du nom (GNN) 0,23 pour 100 mots (Bestgen, Granger et Thewissen 2012 (ICLE-FR, pour 100 mots)) |
| N-GEN | 0,4 | 0,5 | pas de chiffre propre (cas du nom, GNC) ; noms composés N + N parmi les six erreurs les plus relevées (Garnier 2014) |
| N-ADJ | 0,3 | 0,3 | adjectifs (GADJ) : 34 erreurs sur 6 551 (Dagneaux et al. 1998, tableau 1 (intermédiaires, 6 551 erreurs)) ; ordre des adjectifs (GADJO) très rare chez les francophones (Bestgen, Granger et Thewissen 2012 (ICLE-FR, pour 100 mots)) |
| N-PRO | 0,8 | 0,6 | pronoms (GP) : 477 erreurs, environ un quart des erreurs de grammaire, progrès de 41 % (Dagneaux et al. 1998, tableau 1 (intermédiaires, 6 551 erreurs)) |
| N-QT | 0,3 | 0,4 | pas de chiffre propre ; une partie des erreurs de déterminant et de dénombrable |
| S-ORD | 0,5 | 0,6 | ordre des mots (WO) : 126 erreurs (Dagneaux et al. 1998, tableau 1 (intermédiaires, 6 551 erreurs)) ; place des adverbes parmi les six erreurs les plus relevées (Garnier 2014) |
| S-SUJ | 0,3 | 0,5 | mot manquant (WM) : 115 erreurs, toutes causes confondues (Dagneaux et al. 1998, tableau 1 (intermédiaires, 6 551 erreurs)) |
| S-PREP | 0,7 | 0,5 | prépositions dépendantes (XPR) : 198 erreurs, progrès de 39 % seulement (Dagneaux et al. 1998, tableau 1 (intermédiaires, 6 551 erreurs)) ; s'y ajoutent les prépositions des locutions (Thewissen 2008) |
| C-SUB | 0,2 | 0,5 | conjonctions de subordination (LCS) : 0,06 pour 100 mots, moins que chez les germanophones et les hispanophones (Bestgen, Granger et Thewissen 2012 (ICLE-FR, pour 100 mots)) |
| C-REL | 0,3 | 0,6 | pas de chiffre propre (pronoms relatifs comptés avec les pronoms) |
| C-COND | 0,3 | 0,7 | pas de chiffre propre (compté avec les temps et les auxiliaires) |
| C-IND | 0,3 | 0,5 | pas de chiffre propre (compté avec les temps) |
| L-FA | 0,6 | 0,8 | part des erreurs de lexique simple (LS), la catégorie la plus fréquente (Dagneaux et al. 1998 ; Granger et Swallow 1988) |
| L-CALQ | 0,7 | 0,7 | locutions (LP) : 467 erreurs sur 6 551 (Dagneaux et al. 1998, tableau 1 (intermédiaires, 6 551 erreurs)) ; 0,64 pour 100 mots (Bestgen, Granger et Thewissen 2012 (ICLE-FR, pour 100 mots)) |
| L-MOT | 1,0 | 0,7 | lexique simple (LS) : 1 048 erreurs sur 6 551, la catégorie la plus fréquente (Dagneaux et al. 1998, tableau 1 (intermédiaires, 6 551 erreurs)) ; 1,80 pour 100 mots (Bestgen, Granger et Thewissen 2012 (ICLE-FR, pour 100 mots)) |
| L-REG | 0,7 | 0,4 | registre (R) : 801 erreurs sur 6 551, 2e catégorie (Dagneaux et al. 1998, tableau 1 (intermédiaires, 6 551 erreurs)) ; essais universitaires argumentatifs, à rapporter au type de copie |
| O-ORTH | 0,9 | 0,3 | orthographe (FS) : 577 erreurs sur 6 551 (Dagneaux et al. 1998, tableau 1 (intermédiaires, 6 551 erreurs)) ; 0,62 pour 100 mots (Bestgen, Granger et Thewissen 2012 (ICLE-FR, pour 100 mots)) |
| O-HOM | 0,4 | 0,4 | comptées avec l'orthographe (FS) dans la taxinomie de Louvain |
| O-MAJ | 0,5 | 0,1 | pas de chiffre ; majuscules des jours, mois et nationalités, transfert du français |
| O-PONC | 0,6 | 0,3 | ponctuation à la place d'une coordination ou l'inverse (QL) : 0,16 pour 100 mots, trait propre aux francophones (Bestgen, Granger et Thewissen 2012 (ICLE-FR, pour 100 mots)) |
| T-LIEN | 0,8 | 0,6 | connecteurs (LC) : 528 erreurs sur 6 551 (Dagneaux et al. 1998, tableau 1 (intermédiaires, 6 551 erreurs)) ; indeed surutilisé, however, yet, therefore manquants (Granger et Tyson 1996) |
| T-REF | 0,4 | 0,7 | référence pronominale peu claire (GPU) : 0,10 pour 100 mots (Bestgen, Granger et Thewissen 2012 (ICLE-FR, pour 100 mots)) |
| T-REP | 0,3 | 0,2 | style (S) : 325 erreurs, catégorie plus large que la répétition (Dagneaux et al. 1998, tableau 1 (intermédiaires, 6 551 erreurs)) |

### 11.2 Prérequis entre marqueurs

« Fort » : à maîtriser avant ; « utile » : aide sans bloquer. Les parties d'une même leçon se suivent dans l'ordre (clé JSON `parties_lecon`). Choix didactique (proposition) ; arêtes V-AUX → V-PASS, V-AUX → V-ASP, C-SUB → C-COND, C-SUB → C-IND, N-NB → V-S, V-T → C-IND reprises du rapport « Réseaux neuronaux et organisation pondérée » (décembre 2026).

| Avant | Après | Type | Raison |
|---|---|---|---|
| V-ED | V-T | fort | Former le prétérit avant de choisir entre les temps. |
| V-ED | V-ASP | fort | Have + EN demande le participe passé (EN). |
| V-ED | V-PASS | fort | Le passif se forme avec le participe passé (EN). |
| V-AUX | V-ASP | fort | Be et have sont des auxiliaires : questions et négations sans do. |
| V-AUX | V-PASS | fort | Le passif repose sur l'auxiliaire be. |
| N-NB | V-S | fort | Reconnaître un sujet singulier ou pluriel avant d'accorder le verbe. |
| N-NB | N-QT | fort | much / many, little / few dépendent du dénombrable. |
| N-DET | N-QT | utile | Les quantifieurs occupent la place du déterminant. |
| V-T | C-IND | fort | La concordance des temps suppose le choix des temps. |
| V-T | C-COND | fort | L'hypothèse emploie le prétérit (ED) pour l'irréel. |
| V-MOD | C-COND | utile | would, could, might dans la principale. |
| C-SUB | C-COND | fort | if introduit une subordonnée conjonctive. |
| C-SUB | C-IND | utile | Le discours indirect passe par une subordonnée. |
| N-PRO | C-REL | utile | who, which, that reprennent un antécédent comme un pronom. |
| N-PRO | T-REF | fort | La reprise d'un référent passe d'abord par les pronoms. |
| T-REF | T-REP | utile | Éviter une répétition, c'est reprendre autrement. |
| V-GV | V-NF | utile | La construction du verbe décide de to + BV, -ing ou BV. |
| O-ORTH | O-HOM | utile | Écrire juste avant de distinguer les mots qui se prononcent pareil. |

### 11.3 Test diagnostic : difficulté des questions et Q-matrix

- Chaque question a une difficulté sur une échelle en logits : celle de son palier (A1 = -2 … C1 = 2), plus un ajustement d facultatif propre à la question (shared/diagnostic-donnees.js), en attendant une calibration de Rasch sur des réponses réelles.
- Un palier est réussi si l'élève y répond au moins aussi bien qu'un élève qui aurait 2 chances sur 3 de réussir une question de difficulté moyenne du palier. Le seuil est le nombre de bonnes réponses attendu de cet élève sur les questions tirées : 8 sur 12 quand elles ont toutes la difficulté du palier, moins si elles sont plus difficiles, plus si elles sont plus faciles. « En cours » : 1 chance sur 2, soit 6 sur 12.
- La position sur l'échelle (θ) est estimée à partir de toutes les réponses du test, avec sa marge d'incertitude (estimation bayésienne, a priori normal centré sur B1, écart-type 2).
- Q-matrix : chaque question mobilise un seul marqueur (clé JSON `test_diagnostic.items`, champ `q`). Les champs `difficulte_rasch` et `n_reponses` attendent la calibration sur des réponses anonymes (30 à 50 réponses par question, Linacre 1994).

| Palier | Difficulté | Questions | Marqueurs testés |
|---|---|---|---|
| A1 | -2 | 60 | L-CALQ, N-ADJ, N-DET, N-GEN, N-NB, N-PRO, O-MAJ, S-ORD, S-PREP, S-SUJ, V-AUX, V-S |
| A2 | -1 | 60 | L-FA, N-DET, N-QT, O-HOM, O-ORTH, S-ORD, T-LIEN, V-ASP, V-ED, V-MOD, V-NF, V-T |
| B1 | 0 | 60 | C-COND, C-REL, C-SUB, L-FA, L-REG, N-QT, O-PONC, S-PREP, V-ASP, V-GV, V-PART, V-PASS |
| B2 | 1 | 60 | C-COND, C-IND, C-REL, L-MOT, N-DET, N-GEN, S-SUJ, T-LIEN, V-ASP, V-AUX, V-MOD, V-NF |
| C1 | 2 | 60 | C-COND, C-REL, L-REG, N-QT, O-PONC, S-ORD, T-REF, T-REP, V-MOD, V-NF, V-PASS, V-T |

### 11.4 Doubles codes à suivre

Paires de codes qui se confondent souvent : à compter dans les copies pour vérifier la cohérence de l'annotation, sans créer de code nouveau.

| Paire | Exemple | Source |
|---|---|---|
| V-MOD/V-AUX | *I haven't to go | Munro, p. 71-72 |
| N-ADJ/S-ORD | *large two watermelons | Munro, p. 71-72 |
| S-ORD/V-PART | *Ted gets usually up | Munro, p. 71-72 |
| V-S/V-MOD | *He cans swim | convention d'annotation des copies |

### 11.5 Correspondance avec les étiquettes ERRANT

ERRANT ne détecte rien : il classe les différences entre une phrase et sa correction. La table sert à proposer un code à l'enseignant, qui valide ; elle est à vérifier sur un échantillon de copies.

| Étiquette ERRANT | Code(s) | Qualité |
|---|---|---|
| VERB:SVA | V-S | bonne |
| VERB:INFL | V-ED | bonne |
| VERB:TENSE | V-T, V-ASP | ambiguë : ERRANT ne sépare pas le temps de l'aspect |
| VERB:FORM | V-NF, V-PART, V-PASS | partielle : arbitrage humain |
| VERB | V-MOD, V-AUX, L-MOT | mauvaise : pas de catégorie « modal » dans ERRANT |
| DET | N-DET | bonne |
| NOUN:NUM | N-NB | bonne |
| NOUN:POSS | N-GEN | bonne |
| ADJ | N-ADJ | partielle |
| ADJ:FORM | N-ADJ | partielle |
| PRON | N-PRO, T-REF | partielle : T-REF si l'antécédent est en cause |
| PREP | S-PREP | bonne |
| WO | S-ORD | bonne pour la détection ; double code éventuel (N-ADJ/S-ORD, S-ORD/V-PART) à décider |
| CONJ | C-SUB, T-LIEN | partielle |
| SPELL | O-ORTH, O-HOM | bonne (O-HOM si homophone) |
| ORTH | O-MAJ | bonne |
| PUNCT | O-PONC | bonne |
| NOUN | L-MOT, L-FA, L-CALQ, L-REG | mauvaise : faux ami et calque relèvent d'un diagnostic interlinguistique |
| ADV | L-MOT, S-ORD | mauvaise |
| OTHER | L-MOT, L-CALQ | mauvaise |

Sans équivalent ERRANT : C-COND, C-IND, C-REL, T-REP, V-GV, N-QT.

### 11.6 Journal d'annotation anonyme

Aucun nom, aucune classe, aucun établissement : un identifiant tiré au hasard à chaque export. Les réponses du test s'exportent depuis la page du résultat (fichier CSV), seulement à la demande de l'élève.

- Annotation d'une copie : copie_id_aleatoire, niveau, code, certitude, compte, annotateur ; certitude : certaine, probable, signalée-non-comptée.
- Réponses au test : id_aleatoire, palier, question, marqueur, reussite.
