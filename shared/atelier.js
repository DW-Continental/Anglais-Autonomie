/* S'entraîner : générateur d'exercices par marqueur et par niveau, et fiche personnalisée. */
{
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
const rnd=a=>a[Math.floor(Math.random()*a.length)];
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}; /* Fisher-Yates */
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
const SUB=[{w:"I",p:1},{w:"you",p:2},{w:"we",p:4},{w:"they",p:6},{w:"my sister",p:3,g:"f"},{w:"my brother",p:3,g:"m"},{w:"Tom",p:3,g:"m"},{w:"Emma",p:3,g:"f"},{w:"my parents",p:6},{w:"the students",p:6},{w:"our teacher",p:3,g:"f"},{w:"Lucas",p:3,g:"m"},{w:"Chloé",p:3,g:"f"}];
const S3=SUB.filter(s=>s.p==3),SNO3=SUB.filter(s=>s.p!=3);
const be=s=>s.p==1?"am":s.p==3?"is":"are",was=s=>s.p==1||s.p==3?"was":"were",hv=s=>s.p==3?"has":"have",dO=s=>s.p==3?"does":"do";
const pr=s=>s.p==3?(s.g=="m"?"he":"she"):s.w=="I"?"I":s.w=="you"?"you":s.w=="we"?"we":"they";
const pos=s=>s.p==3?(s.g=="m"?"his":"her"):s.w=="I"?"my":s.w=="you"?"your":s.w=="we"?"our":"their";
// b base, s 3sg, p past, pp participle, g -ing, o objects, i irregular, l niveau CECRL minimal (1 A1, 2 A2, 3 B1)
const V=[
{b:"play",s:"plays",p:"played",pp:"played",g:"playing",o:["the guitar","tennis","chess"],l:1},
{b:"watch",s:"watches",p:"watched",pp:"watched",g:"watching",o:["a film","the news","a series","a documentary"],l:1},
{b:"study",s:"studies",p:"studied",pp:"studied",g:"studying",o:["maths","history","biology","science"],l:1},
{b:"cook",s:"cooks",p:"cooked",pp:"cooked",g:"cooking",o:["dinner","pasta","a cake"],l:1},
{b:"visit",s:"visits",p:"visited",pp:"visited",g:"visiting",o:["the museum","London","the castle","a monument"],l:1},
{b:"clean",s:"cleans",p:"cleaned",pp:"cleaned",g:"cleaning",o:["the kitchen","the car"],l:1},
{b:"eat",s:"eats",p:"ate",pp:"eaten",g:"eating",o:["an apple","breakfast","a sandwich"],i:1,l:1},
{b:"drink",s:"drinks",p:"drank",pp:"drunk",g:"drinking",o:["tea","coffee","orange juice"],i:1,l:1},
{b:"write",s:"writes",p:"wrote",pp:"written",g:"writing",o:["a letter","an essay","a poem","a petition"],i:1,l:1},
{b:"take",s:"takes",p:"took",pp:"taken",g:"taking",o:["the bus","photos","the train"],i:1,l:1},
{b:"see",s:"sees",p:"saw",pp:"seen",g:"seeing",o:["a film","the doctor"],i:1,l:1},
{b:"buy",s:"buys",p:"bought",pp:"bought",g:"buying",o:["bread","new shoes","a ticket"],i:1,l:2},
{b:"forget",s:"forgets",p:"forgot",pp:"forgotten",g:"forgetting",o:["the keys","the password"],i:1,l:2},
{b:"drive",s:"drives",p:"drove",pp:"driven",g:"driving",o:["to work","to the station"],i:1,l:2},
{b:"choose",s:"chooses",p:"chose",pp:"chosen",g:"choosing",o:["a new book","the red one"],i:1,l:3},
{b:"teach",s:"teaches",p:"taught",pp:"taught",g:"teaching",o:["English","the children"],i:1,l:2},
{b:"break",s:"breaks",p:"broke",pp:"broken",g:"breaking",o:["a glass","the window"],i:1,l:3},
{b:"bring",s:"brings",p:"brought",pp:"brought",g:"bringing",o:["a cake","some water"],i:1,l:3},
// Lexique ajouté d'après l'annexe 4 du programme (BO n° 22 du 29 mai 2025), « Lexique en lien avec les axes culturels » : environnement, habillement, découvertes, consommation, immobilier.
{b:"protect",s:"protects",p:"protected",pp:"protected",g:"protecting",o:["the environment","wild animals"],l:1},
{b:"discover",s:"discovers",p:"discovered",pp:"discovered",g:"discovering",o:["new music","new places"],l:1},
{b:"explore",s:"explores",p:"explored",pp:"explored",g:"exploring",o:["the forest","the city"],l:1},
{b:"wear",s:"wears",p:"wore",pp:"worn",g:"wearing",o:["a jacket","a dress","jeans","a coat"],i:1,l:1},
{b:"pay",s:"pays",p:"paid",pp:"paid",g:"paying",o:["for lunch","for the tickets"],i:1,l:1},
{b:"save",s:"saves",p:"saved",pp:"saved",g:"saving",o:["money","energy"],l:2},
{b:"rent",s:"rents",p:"rented",pp:"rented",g:"renting",o:["a bike","a flat"],l:2}];
const vs=lv=>V.filter(v=>v.l<=lv);
const HAB=["every Saturday","on Sundays","after school","every morning","twice a week"],PAST=["yesterday","last week","two days ago","last summer","in 2019"];
const vf=(v,s)=>s.p==3?v.s:v.b;
const L={A1:1,A2:2,B1:3,B2:4,C1:5};
let CUR="",CLV=1;
// niveau CECRL minimal de chaque modèle (ordre des options), d'après le programme de lycée et le CECRL
const ML={"V-S":[1,1,1,1],"V-ED":[1,2,2,2],"V-T":[2,2,3,3,4,5],"V-ASP":[1,2,2,4,5],"V-MOD":[1,1,1,3,3,4,5],"V-GV":[2,2,1,4,3,3,3],"V-AUX":[1,1,1,2,3],"V-PASS":[2,2,2,4,4,2],"V-NF":[3,2,3,3,3,4,5],
"N-DET":[1,1,2,2,3,4],"N-NB":[2,1,2,3,1,1,1],"N-GEN":[1,1,3],"N-ADJ":[1,2,2,1,4],"N-PRO":[2,1,2,1,1],"N-QT":[1,1,3,2,3,1,1],
"S-ORD":[1,3,1,5,5],"S-SUJ":[1,1,1],"S-PREP":[1,1,1,2,2],"C-SUB":[2,3,3,4,2],"C-REL":[2,2,4,4,5,2],"C-COND":[3,4,2,3,3,5,2,2],"C-IND":[3,3,3]};
// tire un modèle autorisé au niveau ; aux niveaux hauts, on privilégie les modèles proches du niveau
const opt=a=>{const m=ML[CUR]||[];let c=a.filter((f,i)=>(m[i]||1)<=CLV);const near=c.filter(f=>(m[a.indexOf(f)]||1)>=CLV-2);if(near.length&&Math.random()<.75)c=near;return c.length?rnd(c):null};
const mcq=(q,o,a,w)=>({t:"mcq",q,o:shuf(o),a:[a],w}),gap=(q,a,w)=>({t:"gap",q,a:[].concat(a),w}),fix=(q,a,w)=>({t:"fix",q,a:[].concat(a),w});
const CR=[["miss","misses","the bus","will be late"],["work","works","hard","will pass the exam"],["eat","eats","too much","will feel ill"],["go","goes","to bed late","will be tired tomorrow"],["leave","leaves","now","will catch the train"],["practise","practises","every day","will make progress"]];
const UNC=["advice","information","furniture","luggage","homework","software","equipment","bread","clothing"];
const CNT=[["book","books"],["friend","friends"],["chair","chairs"],["question","questions"],["apple","apples"]];
const JOB=[["doctor","a"],["engineer","an"],["nurse","a"],["architect","an"],["lawyer","a"],["interpreter","an"],["artist","an"],["teacher","a"]];
const AN=[["hour","an"],["university","a"],["apple","an"],["European country","a"],["honest man","an"],["umbrella","an"],["unicorn","a"],["one-way ticket","a"],["MP","an"],["useful tool","a"]];
const GENER=[["Coffee","is a stimulant"],["Music","helps me relax"],["Sugar","is bad for your teeth"],["Water","boils at 100 degrees"],["Love","is a strange thing"],["History","teaches us a lot"]];
const OWN=[{w:"my father",gen:"my father's"},{w:"my sister",gen:"my sister's"},{w:"the teacher",gen:"the teacher's"},{w:"my parents",gen:"my parents'"},{w:"the students",gen:"the students'"},{w:"Tom",gen:"Tom's"},{w:"my neighbours",gen:"my neighbours'"}];
const OBJ=["car","phone","bike","laptop","umbrella","camera","jacket","coat"];
const ADJ=[["small","smaller"],["fast","faster"],["easy","easier"],["happy","happier"],["big","bigger"],["expensive","more expensive"],["interesting","more interesting"],["difficult","more difficult"],["cheap","cheaper"],["hot","hotter"]];
const PV=[["call","called","up"],["turn","turned","off"],["pick","picked","up"],["give","gave","back"],["put","put","on"],["throw","threw","away"]];
const PVO={up:["her","him","them"],off:["it"],back:["it","them"],on:["it"],away:["it","them"]};
const ING=[["enjoy","enjoys"],["avoid","avoids"],["finish","finishes"],["can't stand","can't stand"],["gave up","gave up"],["doesn't mind","doesn't mind"]];
const TOV=[["want","wants"],["hope","hopes"],["decide","decides"],["plan","plans"],["refuse","refuses"]];
const MON=["January","February","March","April","May","June","July","August","September","October","November","December"];
const DAY=["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"];
const LANG=["English","Spanish","German","Italian","French"];
const PLACE=["street","park","station","library","square","museum"];
const FA=[["Actuellement, je vis à Lyon.","At present, I live in Lyon.","Actually, I live in Lyon.","actually = en fait ; actuellement = at present, currently."],["Je vais éventuellement venir.","I may possibly come.","I will eventually come.","eventually = finalement ; éventuellement = possibly."],["Elle travaille dans une librairie.","She works in a bookshop.","She works in a library.","library = bibliothèque."],["Le train a du retard.","The train is delayed.","The train has a delay limit.","delay = retard ; délai = time limit."],["C'est une personne très sensible.","She is a very sensitive person.","She is a very sensible person.","sensible = raisonnable ; sensible = sensitive."],["J'ai lu un roman.","I read a novel.","I read a lecture.","lecture = conférence ; novel = roman."],["Il assiste au cours.","He attends the class.","He assists the class.","to assist = aider ; assister à = to attend."],["Mon voisin est très sympathique.","My neighbour is very nice.","My neighbour is very sympathetic.","sympathetic = compatissant ; sympathique = nice, friendly."],["Le car part à huit heures.","The coach leaves at eight.","The car leaves at eight.","car = voiture ; un car = a coach."],["Mets ta veste, il fait froid.","Put on your jacket, it's cold.","Put on your vest, it's cold.","vest = maillot de corps (BrE) ; veste = jacket."],["Mes parents sont très compréhensifs.","My parents are very understanding.","My parents are very comprehensive.","comprehensive = complet ; compréhensif = understanding."]];
const T={
"V-S":lv=>{const v=rnd(vs(lv)),o=rnd(v.o),h=rnd(HAB);return opt([
 ()=>{const s=rnd(SUB);return gap(`${cap(s.w)} ___ (${v.b}) ${o} ${h}.`,vf(v,s),s.p==3?`${s.w} = 3e personne du singulier : -s.`:`${s.w} n'est pas à la 3e personne du singulier : pas de -s.`)},
 ()=>{const s=rnd(S3);return fix(`${cap(s.w)} ${v.b} ${o} ${h}.`,`${cap(s.w)} ${v.s} ${o} ${h}.`,"3e personne du singulier au présent : -s.")},
 ()=>{const s=rnd(S3);return fix(`Does ${s.w} ${v.s} ${o}?`,`Does ${s.w} ${v.b} ${o}?`,"Après does, le temps est déjà marqué : base verbale.")},
 ()=>{const s=rnd(S3);return mcq(`${cap(s.w)} can ___ ${o}.`,[v.s,v.b,"to "+v.b],v.b,"Après un modal : base verbale, sans -s ni to.")}])()},
"V-ED":lv=>{const v=rnd(vs(lv)),o=rnd(v.o),s=rnd(SUB),t=rnd(PAST);const irr=V.filter(x=>x.i&&x.p!=x.pp&&x.l<=lv);return opt([
 ()=>gap(`${cap(s.w)} ___ (${v.b}) ${o} ${t}.`,v.p,`${t} : prétérit, ${v.b} → ${v.p}.`),
 ()=>{const x=rnd(irr),ob=rnd(x.o);return fix(`${cap(s.w)} ${hv(s)} ${x.p} ${ob}.`,`${cap(s.w)} ${hv(s)} ${x.pp} ${ob}.`,`Après have : participe passé (${x.b}, ${x.p}, ${x.pp}).`)},
 ()=>mcq(`Did ${s.w} ___ ${o} ${t}?`,[v.p,v.b,v.s],v.b,"Le temps est déjà porté par did : base verbale."),
 ()=>{const x=rnd(irr);return mcq(`${cap(s.w)} ${hv(s)} already ___ ${rnd(x.o)}.`,[x.p,x.pp,x.b+"ed"],x.pp,`Have + participe passé : ${x.pp}.`)}])()},
"V-T":lv=>{const v=rnd(vs(lv)),o=rnd(v.o),s=rnd(SUB),t=rnd(PAST);return opt([
 ()=>fix(`${cap(s.w)} ${hv(s)} ${v.pp} ${o} ${t}.`,`${cap(s.w)} ${v.p} ${o} ${t}.`,"Date passée précise : prétérit, pas de present perfect."),
 ()=>{const y=rnd(["2018","2020","September","last year","Christmas"]);return gap(`${cap(s.w)} ___ (live) in this town since ${y}.`,[`${hv(s)} lived`,`${hv(s)} been living`],"since + situation qui dure encore : present perfect.")},
 ()=>{const d=rnd(["three years","six months","a long time"]);return fix(`${cap(s.w)} ${s.p==3?"lives":"live"} here for ${d}.`,`${cap(s.w)} ${hv(s)} lived here for ${d}.`,"for + durée qui continue jusqu'à maintenant : present perfect (calque du français à éviter).")},
 ()=>{const x=rnd(S3.concat(SNO3));return mcq(`I'll call you when ${x.w} ___.`,["will arrive",x.p==3?"arrives":"arrive","arrived"],x.p==3?"arrives":"arrive","Pas de will après when pour parler du futur : présent.")},
 ()=>{const x=rnd([["the film","started","had already started"],["the train","left","had already left"],["the guests","went","had already gone"]]);return fix(`By the time we arrived, ${x[0]} already ${x[1]}.`,`By the time we arrived, ${x[0]} ${x[2]}.`,"Antériorité par rapport à un repère passé : past perfect (had + EN).")},
 ()=>{const x=rnd([["see","this film","seen"],["eat","sushi","eaten"],["take","the plane","taken"],["visit","London","visited"]]);return fix(`It's the first time I ${x[0]} ${x[1]}.`,[`It's the first time I've ${x[2]} ${x[1]}.`,`It's the first time I have ${x[2]} ${x[1]}.`],"It's the first time : bilan au présent, present perfect (calque du présent français à éviter).")}])()},
"V-ASP":lv=>{const v=rnd(vs(lv)),o=rnd(v.o),s=rnd(SUB);return opt([
 ()=>mcq(`Look! ${cap(s.w)} ___ ${o}.`,[vf(v,s),`${be(s)} ${v.g}`,`${hv(s)} ${v.pp}`],`${be(s)} ${v.g}`,"Action en cours sous nos yeux : on est à l'intérieur, Be + ing."),
 ()=>{const k=rnd([["know","knowing","the answer"],["believe","believing","you"],["understand","understanding","the question"],["own","owning","a big house"]]);return fix(`${cap(s.w)} ${be(s)} ${k[1]} ${k[2]}.`,`${cap(s.w)} ${s.p==3?k[0]+"s":k[0]} ${k[2]}.`,`${k[0]} n'a pas de déroulement interne : pas de Be + ing.`)},
 ()=>gap(`When I arrived, ${s.w} ___ (${v.b}) ${o}.`,`${was(s)} ${v.g}`,"Action déjà engagée au moment de l'arrivée : prétérit + Be + ing."),
 ()=>gap(`${cap(s.w)} ___ (wait) for two hours. ${cap(pr(s))} ${s.p==1?"am":be(s)} exhausted.`,[`${hv(s)} been waiting`],"Bilan d'une action encore en cours : Have + EN + Be + ing."),
 ()=>{const p=rnd([["Tom","rude"],["Emma","silly"],["my brother","very generous"]]);return mcq(`${cap(p[0])} ___ ${p[1]} today, which is unusual.`,["is","is being","has been being"],"is being",`Be + ing avec be + adjectif : comportement passager, vu de l'intérieur (You're being silly).`)},
 ()=>gap(`This time next week, we ___ (lie) on a beach in Spain.`,["will be lying","'ll be lying"],"Repère dans l'avenir, on se place à l'intérieur de l'action : will + be + ing.")])()},
"V-MOD":lv=>{const v=rnd(vs(lv)),o=rnd(v.o),s=rnd(SUB);const m=rnd(["must","can","should","may","will"]);return opt([
 ()=>fix(`${cap(s.w)} ${m} to ${v.b} ${o}.`,`${cap(s.w)} ${m} ${v.b} ${o}.`,"Modal + base verbale, sans to."),
 ()=>{const x=rnd(S3),mm=rnd(["can","must","should"]);return fix(`${cap(x.w)} ${mm}s ${v.b} ${o}.`,`${cap(x.w)} ${mm} ${v.b} ${o}.`,"Un modal ne prend jamais de -s.")},
 ()=>fix(`${cap(s.w)} ${m} ${v.s==v.b?v.p:v.s} ${o}.`,`${cap(s.w)} ${m} ${v.b} ${o}.`,"Après un modal : base verbale."),
 ()=>{const x=rnd(S3);return mcq(`${cap(x.w)} left an hour ago. ${cap(pr(x))} ___ be at home yet.`,["mustn't","can't","doesn't have to"],"can't","Must épistémique au négatif devient can't.")},
 ()=>mcq(`It's Sunday: ${s.w} ___ get up early.`,["mustn't",s.p==3?"doesn't have to":"don't have to","can't"],s.p==3?"doesn't have to":"don't have to","Pas nécessaire : don't have to (mustn't = interdiction)."),
 ()=>{const x=rnd([["shout at her","shouted at her"],["tell him the truth","told him the truth"],["leave so early","left so early"]]);return gap(`I regret it: I ___ (should/not) ${x[0].split(" ")[0]} ${x[0].split(" ").slice(1).join(" ")}.`.replace(`${x[0].split(" ")[0]} ${x[0].split(" ").slice(1).join(" ")}`,`have ___ ${x[0].split(" ").slice(1).join(" ")}`).replace("___ (should/not) have ___","___ (should/not, "+x[0].split(" ")[0]+")"),[`shouldn't have ${x[1].split(" ")[0]}`,`should not have ${x[1].split(" ")[0]}`],"Regret sur le passé : should + have + EN.")},
 ()=>mcq(`We ran to the station, but the train was late. We ___ hurried.`,["needn't have","mustn't have","couldn't have"],"needn't have","needn't have + EN : on l'a fait, et c'était inutile.")])()},
"V-GV":lv=>{const v=rnd(vs(lv)),o=rnd(v.o),s=rnd(SUB);return opt([
 ()=>fix(`Did ${s.w} ${v.p} ${o}?`,`Did ${s.w} ${v.b} ${o}?`,"Le temps ne se marque qu'une fois, sur did."),
 ()=>fix(`When I called, ${s.w} ${was(s)} ${v.b} ${o}.`,`When I called, ${s.w} ${was(s)} ${v.g} ${o}.`,"Be (aspect) + -ing."),
 ()=>fix(`${cap(s.w)} must ${v.p} ${o}.`,`${cap(s.w)} must ${v.b} ${o}.`,"Modal + base verbale."),
 ()=>gap(`${cap(s.w)} must have ___ (${v.b}) ${o}.`,v.pp,"Modal + have + participe passé (EN)."),
 ()=>{const x=rnd([["We discussed about the problem.","We discussed the problem.","discuss + COD, sans préposition (≠ discuter de)."],["She entered in the room.","She entered the room.","enter + COD, sans préposition."],["Please answer to the question.","Please answer the question.","answer + COD (≠ répondre à)."],["He phoned to his mother.","He phoned his mother.","phone someone, sans to."],["They attended to the meeting.","They attended the meeting.","attend a meeting = assister à une réunion."],["She resembles to her father.","She resembles her father.","resemble + COD."]]);return fix(x[0],x[1],x[2])},
 ()=>{const x=rnd([["Can you explain me this rule?","Can you explain this rule to me?"],["She described me the house.","She described the house to me."],["He suggested me a solution.","He suggested a solution to me."],["I was explained the rule.","The rule was explained to me."],["Let me introduce you my friend.","Let me introduce my friend to you."]]);return fix(x[0],x[1],"explain, describe, suggest, introduce : something to someone, jamais deux compléments d'objet.")},
 ()=>{const x=rnd([["She ___ me that she was tired.","told",["said","spoke"]],["He ___ that he would come.","said",["told","spoke"]],["Can you ___ me the time?","tell",["say","explain"]]]);return mcq(x[0],[x[1]].concat(x[2]),x[1],"tell + personne ; say + chose (ou say to + personne).")}])()},
"V-AUX":lv=>{const v=rnd(vs(lv)),o=rnd(v.o),s=rnd(SUB);const neg=s.p==3?"doesn't":"don't",neg2=s.p==3?"does not":"do not";return opt([
 ()=>fix(`${cap(s.w)} not ${vf(v,s)} ${o}.`,[`${cap(s.w)} ${neg} ${v.b} ${o}.`,`${cap(s.w)} ${neg2} ${v.b} ${o}.`],"Négation sans auxiliaire : do/does + not + base verbale."),
 ()=>fix(`Why ${s.w} ${neg} ${v.b} ${o}?`,`Why ${neg} ${s.w} ${v.b} ${o}?`,"Question : l'auxiliaire passe devant le sujet."),
 ()=>fix(`Where ${s.w} ${vf(v,s)} ${o}?`,`Where ${dO(s)} ${s.w} ${v.b} ${o}?`,"Question sans auxiliaire : do/does devant le sujet."),
 ()=>gap(`___ ${s.w} ${v.b} ${o} ${rnd(PAST)}?`,"Did","Question au prétérit : did + base verbale."),
 ()=>{const x=rnd([["She's coming","isn't she"],["You can swim","can't you"],["They didn't call","did they"],["He has finished","hasn't he"],["We should leave","shouldn't we"]]);return gap(`${x[0]}, ___?`,x[1],"Question-tag : on reprend l'auxiliaire et le sujet, polarité inversée.")}])()},
"V-PASS":lv=>{const F=[["build","built",["This bridge","The castle","Our school"],["These houses","The towers"]],["write","written",["This song","The novel"],["These letters","The poems"]],["paint","painted",["This picture","The ceiling"],["These walls"]],["steal","stolen",["My bike","Her phone"],["Two paintings"]],["sell","sold",["The car","This flat"],["All the tickets"]]];const f=rnd(F),pl=Math.random()<.4&&f[3].length,n=rnd(pl?f[3]:f[2]);return opt([
 ()=>gap(`${n} ___ (${f[0]}) ${rnd(["in 1990","last year","a long time ago"])}.`,`${pl?"were":"was"} ${f[1]}`,"Passif : be + participe passé, le temps sur be."),
 ()=>fix(`${n} ${pl?"were":"was"} ${f[0]} last year.`,`${n} ${pl?"were":"was"} ${f[1]} last year.`,`Passif : be + participe passé (${f[1]}).`),
 ()=>mcq(`English ___ all over the world.`,["speaks","is spoken","is speaking"],"is spoken","La langue ne parle pas : passif."),
 ()=>fix(`This chair needs to ${rnd(["fix","repair"])}.`,["This chair needs to be repaired.","This chair needs to be fixed.","This chair needs repairing.","This chair needs fixing."],"La chaise subit l'action : to be + participe passé."),
 ()=>{const x=rnd([["The report","finish","finished"],["The rooms","clean","cleaned"],["This form","sign","signed"]]);return fix(`${x[0]} must ${x[1]} by Friday.`,`${x[0]} must be ${x[2]} by Friday.`,"Passif avec un modal : modal + be + participe passé.")},
 ()=>{const x=rnd([["Cheese","make","made","in this village",0],["Rice","grow","grown","in Asia",0],["English","speak","spoken","in many countries",0],["Paper","make","made","from wood",0],["These cars","make","made","in Germany",1],["Bananas","grow","grown","in hot countries",1],["The museum","close","closed","on Mondays",0],["The windows","clean","cleaned","every week",1],["Coffee","grow","grown","in Brazil",0],["Our bags","check","checked","at the airport",1]]);return gap(`${x[0]} ___ (${x[1]}) ${x[3]}.`,`${x[4]?"are":"is"} ${x[2]}`,"Passif au présent : is/are + participe passé.")}])()},
"V-NF":lv=>{const v=rnd(vs(lv)),o=rnd(v.o),s=rnd(S3);return opt([
 ()=>{const k=rnd(ING);return gap(`${cap(s.w)} ${k[1]} ___ (${v.b}) ${o}.`,v.g,`${k[0]} + -ing.`)},
 ()=>{const k=rnd(TOV);return gap(`${cap(s.w)} ${k[1]} ___ (${v.b}) ${o}.`,"to "+v.b,`${k[0]} + to + base verbale.`)},
 ()=>{const k=rnd(ING);return mcq(`${cap(s.w)} ${k[1]} ___ ${o}.`,["to "+v.b,v.g,v.b],v.g,`${k[0]} + -ing.`)},
 ()=>fix(`I want that ${pr(s)} ${v.s} ${o}.`,`I want ${s.g=="m"?"him":"her"} to ${v.b} ${o}.`,"want + COD + to + base verbale."),
 ()=>gap(`I'm looking forward to ___ (${v.b}) ${o}.`,v.g,"to est ici une préposition : -ing."),
 ()=>{const x=rnd([["get up","getting up"],["drive","driving"],["work","working"]]);return mcq(`I'm used to ___ ${x[0]=="get up"?"early":"on the left"}.`.replace("work on the left","work late"),[x[0],x[1]],x[1],"be used to + -ing (to est une préposition) ; used to + base verbale = habitude révolue.")},
 ()=>{const x=rnd([["On the way home, he stopped ___ some bread.","to buy",["to buy","buying"],"stop to do : s'arrêter pour faire autre chose."],["She stopped ___ two years ago and feels much better.","smoking",["smoking","to smoke"],"stop doing : cesser une activité."],["I remember ___ the door, I'm sure of it.","locking",["locking","to lock"],"remember doing : souvenir d'une action passée."],["Remember ___ the door when you leave!","to lock",["to lock","locking"],"remember to do : ne pas oublier de faire."]]);return mcq(x[0],x[2],x[1],x[3])}])()},
"V-PART":lv=>{const k=rnd(PV),ob=rnd(PVO[k[2]]),s=rnd(SUB);return fix(`${cap(s.w)} ${k[1]} ${k[2]} ${ob}.`,`${cap(s.w)} ${k[1]} ${ob} ${k[2]}.`,"Avec un pronom, il se place entre le verbe et la particule.")},
"N-DET":lv=>opt([
 ()=>{const j=rnd(JOB),s=rnd(S3);return fix(`${cap(s.w)} is ${j[0]}.`,`${cap(s.w)} is ${j[1]} ${j[0]}.`,"Profession : a/an.")},
 ()=>{const a=rnd(AN);return mcq(`I've been thinking about ___ ${a[0]}.`,["a","an"],a[1],"a/an selon le son qui suit, pas la lettre.")},
 ()=>{const g=rnd(GENER);return mcq(`___ ${g[0].toLowerCase()} ${g[1]}.`,["The","A","Ø (rien)"],"Ø (rien)","La notion en général : Ø.")},
 ()=>{const s=rnd(S3),b=rnd([["scratched","head"],["raised","hand"],["shook","head"],["closed","eyes"]]);return fix(`${cap(s.w)} ${b[0]} the ${b[1]}.`,`${cap(s.w)} ${b[0]} ${pos(s)} ${b[1]}.`,"Parties du corps : possessif.")},
 ()=>{const p=rnd([["My grandmother is in ___ hospital, she broke her leg.","Ø"],["The children go to ___ school by bus.","Ø"],["I went to ___ bed very late last night.","Ø"],["My cousin is in ___ prison for theft.","Ø"]]);return mcq(p[0],["the","a","Ø (rien)"],"Ø (rien)","Institution vue dans sa fonction (soin, études, sommeil, peine) : Ø.")},
 ()=>{const x=rnd([["unemployed","need more help"],["rich","should pay more taxes"],["poor","often live in bad housing"],["young","are often optimistic"]]);return fix(`The ${x[0]}s ${x[1]}.`,[`The ${x[0]} ${x[1]}.`,`${cap(x[0])} people ${x[1]}.`],"The + adjectif désigne la catégorie de personnes ; l'adjectif ne prend pas de -s.")}])(),
"N-NB":lv=>{const u=rnd(UNC.filter(x=>x!="bread"&&x!="clothing")),s=rnd(S3);return opt([
 ()=>fix(`${cap(s.w)} gave me many useful ${u}s.`,[`${cap(s.w)} gave me a lot of useful ${u}.`,`${cap(s.w)} gave me some useful ${u}.`,`${cap(s.w)} gave me lots of useful ${u}.`,],`${u} est indénombrable : ni -s ni many.`),
 ()=>mcq(`I need ___ ${u}.`,["an","some","many"],"some",`${u} est indénombrable.`),
 ()=>fix(`Can you give me an ${u=="advice"?"advice":"information"}?`,u=="advice"?["Can you give me some advice?","Can you give me a piece of advice?"]:["Can you give me some information?","Can you give me a piece of information?"],"Indénombrable : pas de a/an ; a piece of pour isoler."),
 ()=>mcq(`The police ___ coming.`,["is","are"],"are","police s'accorde au pluriel."),
 ()=>{const x=rnd([["child","children"],["man","men"],["woman","women"],["tooth","teeth"],["foot","feet"],["mouse","mice"],["sheep","sheep"],["person","people"]]),n=rnd(["two","three","four","five"]);return gap(`I can see ${n} ___ (${x[0]}).`,x[1],`Pluriel irrégulier : ${x[0]} → ${x[1]}.`)},
 ()=>{const x=rnd([["box","boxes","-es après -x"],["bus","buses","-es après -s"],["watch","watches","-es après -ch"],["dish","dishes","-es après -sh"],["baby","babies","consonne + y → -ies"],["city","cities","consonne + y → -ies"],["knife","knives","-f(e) → -ves"],["leaf","leaves","-f(e) → -ves"]]),n=rnd(["two","three","four"]);return gap(`There are ${n} ___ (${x[0]}) on the table.`.replace("on the table",x[0]=="city"?"on the map":x[0]=="bus"?"in the street":x[0]=="baby"?"in the room":x[0]=="leaf"?"on the ground":"on the table"),x[1],`Pluriel : ${x[2]}.`)},
 ()=>mcq(`The news ___ good today.`,["is","are"],"is","news est indénombrable : verbe au singulier.")])()},
"N-GEN":lv=>{const w=rnd(OWN),o=rnd(OBJ);return opt([
 ()=>fix(`I borrowed the ${o} of ${w.w}.`,[`I borrowed ${w.gen} ${o}.`],"Possesseur animé : génitif 's (s' au pluriel régulier)."),
 ()=>gap(`This is ___ (${w.w}) ${o}.`,w.gen,w.gen.endsWith("s'")?"Pluriel régulier : apostrophe seule.":"Singulier : 's."),
 ()=>{const c=rnd([["a ___ shop (a shop that sells shoes)","shoe",["shoe","shoes'","shoe's"]],["a ten-___ walk","minute",["minutes","minute","minute's"]],["a ___ brush (a brush for your teeth)","tooth",["teeth","tooth","tooth's"]]]);return mcq(`Complete: ${c[0]}`,c[2],c[1],"Nom composé : le premier nom (complément) reste au singulier et sans 's.")}])()},
"N-ADJ":lv=>{const a=rnd(ADJ),s=rnd(SNO3.filter(x=>x.p==6));return opt([
 ()=>{const j=rnd(["different","important","expensive","interesting"]);return fix(`They are ${j}s.`,`They are ${j}.`,"L'adjectif est invariable.")},
 ()=>{const n=rnd(["two","three","five"]),j=rnd(["large","old","small","new"]),nn=rnd(["boxes","chairs","books"]);return fix(`${cap(s.w)} bought ${j} ${n} ${nn}.`,`${cap(s.w)} bought ${n} ${j} ${nn}.`,"Le nombre se place avant l'adjectif.")},
 ()=>gap(`This one is ___ (${a[0]}) than the other.`,a[1],a[1].startsWith("more")?"Adjectif long : more.":"Adjectif court : -er (consonne doublée ou y → i si besoin)."),
 ()=>{const x=rnd([["car","red"],["dress","blue"],["house","big"],["cat","black"]]);return fix(`She has a ${x[0]} ${x[1]}.`,`She has a ${x[1]} ${x[0]}.`,"L'adjectif épithète se place avant le nom.")},
 ()=>{const x=rnd([["cars","fewer"],["traffic","less"],["students","fewer"],["money","less"]]);return mcq(`There is ${x[1]=="fewer"?"":""}___ ${x[0]} than last year.`.replace("There is ___ cars","There are ___ cars").replace("There is ___ students","There are ___ students"),["fewer","less"],x[1],"fewer + dénombrable pluriel ; less + indénombrable.")}])()},
"N-PRO":lv=>{const n=rnd([["Mary","f"],["Emma","f"],["Tom","m"],["Lucas","m"]]),r=rnd(["brother","mother","friends","aunt"]);const good=n[1]=="f"?"her":"his",bad=n[1]=="f"?"his":"her";return opt([
 ()=>mcq(`${n[0]} lives with ___ own ${r}.`,[bad,good,"their"],good,"Le possessif s'accorde avec le possesseur (ici "+n[0]+"), pas avec l'objet possédé."),
 ()=>mcq(`This book isn't yours, it's ___.`,["my","mine","me"],"mine","Seul, sans nom : pronom possessif."),
 ()=>mcq(`The woman ___ lives next door is a doctor.`,["which","who","whose"],"who","Antécédent humain sujet : who."),
 ()=>{const p=rnd([["I","me","my"],["he","him","his"],["she","her","her"],["we","us","our"],["they","them","their"]]),v=rnd(["help","call","visit","wait for"]);return mcq(`Can you ${v} ___ tomorrow? (${p[0]})`,[p[0],p[1],p[2]].filter((x,i,a)=>a.indexOf(x)==i),p[1],"Après un verbe ou une préposition : pronom complément (me, him, her, us, them).")},
 ()=>{const x=rnd([["Tom","his","her"],["Lucas","his","her"],["Emma","her","his"],["Chloé","her","his"]]),o=rnd(["bike","dog","phone","bag"]);return mcq(`${x[0]} can't find ___ ${o}.`,[x[1],x[2],"its"],x[1],`Le possessif s'accorde avec le possesseur : ${x[0]} → ${x[1]}.`)}])()},
"N-QT":lv=>{const u=rnd(["milk","money","time","sugar"]),c=rnd(CNT);return opt([
 ()=>mcq(`There isn't ___ ${u} left.`,["many","much"],"much",`${u} est indénombrable : much.`),
 ()=>mcq(`How ___ ${c[1]} do you have?`,["much","many"],"many","Dénombrable pluriel : many."),
 ()=>mcq(`Every student ___ a laptop.`,["have","has"],"has","every + singulier."),
 ()=>mcq(`Would you like ___ ${rnd(["tea","coffee","cake"])}?`,["some","any"],"some","Offre : on présuppose que la chose existe, some."),
 ()=>{const x=rnd([["Hardly anyone came: there were ___ people.","few"],["The film was good, and ___ friends of mine came with me.","a few"],["Hurry up, we have very ___ time left.","little"],["I have ___ money, so I can buy you a coffee.","a little"]]);const o=x[1].includes("few")?["few","a few"]:["little","a little"];return mcq(x[0],o,x[1],"few/little : peu, quantité jugée insuffisante ; a few/a little : quelques-uns, un peu, quantité positive.")},
 ()=>{const x=rnd([["milk","isn't"],["bread","isn't"],["cheese","isn't"],["apples","aren't"],["eggs","aren't"],["tomatoes","aren't"]]);return mcq(`There ${x[1]} ___ ${x[0]} in the fridge.`,["some","any"],"any","Phrase négative : any.")},
 ()=>{const x=rnd([["some milk","There is"],["some bread","There is"],["some apples","There are"],["some eggs","There are"],["some juice","There is"]]);const n=x[0].split(" ")[1];return mcq(`${x[1]} ___ ${n} on the table.`,["some","any"],"some","Phrase affirmative : some.")}])()},
"S-ORD":lv=>{const v=rnd(vs(lv)),o=rnd(v.o),s=rnd(SUB),a=rnd(["often","usually","always","never","sometimes"]);return opt([
 ()=>fix(`${cap(s.w)} ${vf(v,s)} ${a} ${o}.`,`${cap(s.w)} ${a} ${vf(v,s)} ${o}.`,"Adverbe de fréquence avant le verbe lexical, jamais entre le verbe et l'objet."),
 ()=>{const x=rnd(S3);return fix(`I don't know where does ${x.w} live.`,`I don't know where ${x.w} lives.`,"Question indirecte : pas d'inversion, pas de do.")},
 ()=>fix(`${cap(s.w)} ${be(s)} late ${a}.`,`${cap(s.w)} ${be(s)} ${a} late.`,"Avec be, l'adverbe de fréquence vient après be."),
 ()=>{const x=rnd([["Never I have seen","Never have I seen","such a mess"],["Rarely we go","Rarely do we go","to the cinema"],["Seldom she complains","Seldom does she complain","about her job"]]);return fix(`${x[0]} ${x[2]}.`,`${x[1]} ${x[2]}.`,"Adverbe restrictif en tête de phrase : inversion auxiliaire + sujet.")},
 ()=>{const x=rnd([["No sooner we had arrived than it started to rain.","No sooner had we arrived than it started to rain."],["Not only she sings, but she also dances.","Not only does she sing, but she also dances."],["Hardly I had sat down when the phone rang.","Hardly had I sat down when the phone rang."]]);return fix(x[0],x[1],"No sooner, not only, hardly en tête : inversion avec l'auxiliaire (do si besoin).")}])()},
"S-SUJ":lv=>{const v=rnd(vs(lv)),o=rnd(v.o),p=rnd(PLACE);return opt([
 ()=>fix(`Is ${rnd(["important","difficult","easy"])} to ${v.b} ${o}.`,null,""),
 ()=>fix(`Have many people in the ${p}.`,`There are many people in the ${p}.`,"Il y a : there is / there are."),
 ()=>fix(`Is raining today.`,["It is raining today.","It's raining today."],"Sujet grammatical obligatoire : it.")].map((f,i)=>i==0?()=>{const x=rnd([["important","drink water every day"],["difficult","learn a new language"],["easy","make mistakes"],["important","do your homework"],["difficult","find a cheap flat"],["easy","take the bus here"],["important","get enough sleep"],["difficult","wake up early in winter"]]);return fix(`Is ${x[0]} to ${x[1]}.`,[`It is ${x[0]} to ${x[1]}.`,`It's ${x[0]} to ${x[1]}.`],"Sujet obligatoire : it.")}:f))()},
"S-PREP":lv=>opt([
 ()=>{const m=rnd(MON),d=1+Math.floor(Math.random()*28);return fix(`I was born in ${d} ${m}.`,[`I was born on ${d} ${m}.`,`I was born on the ${d}${d%10==1&&d!=11?"st":d%10==2&&d!=12?"nd":d%10==3&&d!=13?"rd":"th"} of ${m}.`,`I was born on ${m} ${d}.`],"on + date précise (anglais britannique : on 17 July).")},
 ()=>{const d=rnd(DAY);return mcq(`See you ___ ${d}!`,["in","on","at"],"on","on + jour.")},
 ()=>{const h=rnd(["six","eight","noon","midnight"]);return mcq(`The film starts ___ ${h}.`,["in","on","at"],"at","at + heure.")},
 ()=>{const d=rnd(["two hours","three days","a week"]);return mcq(`I arrived ${d} ___.`,["ago","since","for"],"ago","ago se place après la durée.")},
 ()=>{const d=rnd(["Monday","2021","last summer"]);return mcq(`I have been here ___ ${d}.`,["for","since","ago"],"since","since + point de départ.")}])(),
"C-SUB":lv=>{const s=rnd(S3);return opt([
 ()=>{const c=rnd(["when","as soon as","before"]);return fix(`I'll call you ${c} ${s.w} will arrive.`,`I'll call you ${c} ${s.w} arrives.`,`Pas de will après ${c} pour parler du futur.`)},
 ()=>mcq(`___ it was raining, we went out.`,["Despite","Although"],"Although","although + proposition (sujet + verbe).") ,
 ()=>mcq(`We went out ___ the rain.`,["although","despite"],"despite","despite + nom."),
 ()=>{const x=rnd([["It is essential that he ___ (be) on time.","be"],["The teacher insisted that every student ___ (hand) in the essay.","hand"],["It is vital that she ___ (see) a doctor.","see"]]);return gap(x[0],[x[1],"should "+x[1]],"Subjonctif après essential, vital, insist that : base verbale sans -s (ou should + base verbale).")},
 ()=>{const x=rnd([["I stayed at home ___ I was ill.","because",["so","but"],"Cause : because."],["I was ill, ___ I stayed at home.","so",["because","when"],"Conséquence : so."],["She likes tea, ___ she doesn't like coffee.","but",["because","so"],"Opposition : but."],["I'll wait here ___ you come back.","until",["because","so"],"Jusqu'à ce que : until."],["Wash your hands ___ you eat.","before",["so","but"],"Avant de : before."],["He went to bed ___ he finished his homework.","after",["so","but"],"Après que : after."],["We'll go to the beach ___ it's sunny tomorrow.","if",["so","but"],"Condition : if."],["I was reading ___ the phone rang.","when",["so","because"],"Au moment où : when."]]);return mcq(x[0],[x[1]].concat(x[2]),x[1],x[3])}])()},
"C-REL":lv=>opt([
 ()=>{const n=rnd(["The man","The girl","The doctor"]);return mcq(`${n} ___ helped me was very kind.`,["which","who","whose"],"who","Antécédent humain sujet : who (ou that).")},
 ()=>{const n=rnd(["The book","The film","The car"]);return mcq(`${n} ___ I bought last week is great.`,["who","which","whose"],"which","Antécédent non humain : which (ou that, ou Ø).")},
 ()=>fix(`Everything what ${rnd(["he said","she told me","you wrote"])} was true.`.replace(/Everything what (.*) was true\./,"Everything what $1 was true."),null,""),
 ()=>{const x=rnd([["The students, two-thirds of ___ graduated, celebrated.","whom",["who","whom","which"]],["My cousins, both of ___ live in Leeds, came to visit.","whom",["them","whom","who"]],["He bought three books, none of ___ he has read.","which",["them","which","whom"]]]);return mcq(x[0],x[2],x[1],"Après une préposition ou un quantifieur + of : whom (personnes), which (choses).")},
 ()=>{const x=rnd([["the house","grew up"],["the town","was born"],["the company","work"]]);return fix(`This is ${x[0]} in that I ${x[1]}.`,[`This is ${x[0]} in which I ${x[1]}.`,`This is ${x[0]} which I ${x[1]} in.`,`This is ${x[0]} that I ${x[1]} in.`,`This is ${x[0]} I ${x[1]} in.`],"Jamais that après une préposition : in which, ou préposition rejetée en fin de relative.")},
 ()=>{const x=rnd([["I have a friend ___ speaks four languages.","who"],["This is the bus ___ goes to the station.","which"],["The dog ___ lives next door barks all night.","which",1],["I know a girl ___ plays the drums.","who"],["That's the shop ___ sells old records.","which"],["We met a man ___ works at the museum.","who"],["She has a cat ___ sleeps all day.","which",1],["He's the teacher ___ helped me.","who"]]);if(x[2])return {t:"mcq",q:x[0],o:shuf(["which","who","what"]),a:["which","who"],w:"Animal : which (ou that) en général ; who est possible quand l'animal est familier et vu comme un membre de la famille (our cat, who…)."};return mcq(x[0],["who","which","what"],x[1],x[1]=="who"?"Antécédent humain : who (ou that).":"Antécédent non humain : which (ou that).")}].map((f,i)=>i==2?()=>{const x=rnd(["he said","she told me","you wrote"]);return fix(`Everything what ${x} was true.`,[`Everything that ${x} was true.`,`Everything ${x} was true.`],"everything that (ou Ø), jamais what.")}:f))(),
"C-COND":lv=>{const v=rnd(vs(lv)),o=rnd(v.o),s=rnd(SUB);return opt([
 ()=>gap(`If ${s.w} ___ (have) more time, ${pr(s)} would ${v.b} ${o}.`,"had","Hypothèse : if + prétérit, would dans l'autre proposition."),
 ()=>fix(`If ${s.w} would have known, ${pr(s)} would have ${v.pp} ${o}.`,[`If ${s.w} had known, ${pr(s)} would have ${v.pp} ${o}.`,`Had ${s.w} known, ${pr(s)} would have ${v.pp} ${o}.`,`${cap(s.w)} would have ${v.pp} ${o} if ${pr(s)} had known.`],"Jamais would après if : if + had + EN."),
 ()=>gap(`If it ___ (rain) tomorrow, we will stay at home.`,"rains","if + présent, will dans l'autre proposition."),
 ()=>({...gap(`If I ___ (be) you, I would accept.`,"were","If I were you."),av:[["was","« If I was you » se dit couramment, mais were reste la forme attendue à l'écrit."]]}),
 ()=>{const x=rnd([["I","know","known","would have come"],["she","be","been","would have told us"],["we","leave","left","would have caught the train"]]);return gap(`___ (${x[0]}/${x[1]}) earlier, ${x[0]} ${x[3]}.`.replace(`___ (${x[0]}/${x[1]}) earlier`,`___ ___ ___ (${x[0]}, ${x[1]}) earlier`),[`Had ${x[0]} ${x[2]}`],"Hypothèse passée sans if : inversion had + sujet + EN.")},
 ()=>{const x=rnd([["take","taken","that job last year","I would be rich now"],["study","studied","medicine","I would be a doctor today"],["listen","listened","to my parents","I wouldn't be in trouble now"]]);return gap(`If I ___ (${x[0]}) ${x[2]}, ${x[3]}.`,`had ${x[1]}`,"Hypothèse mixte : condition passée (had + EN), conséquence présente (would + base verbale).")},
 ()=>{const x=rnd(CR),s=rnd(SUB);return gap(`If ${s.w} ___ (${x[0]}) ${x[2]}, ${pr(s)} ${x[3]}.`,s.p==3?x[1]:x[0],"Condition réelle : if + présent, will dans l'autre proposition.")},
 ()=>{const x=rnd(CR),s=rnd(SUB),f=s.p==3?x[1]:x[0];return fix(`If ${s.w} will ${x[0]} ${x[2]}, ${pr(s)} ${x[3]}.`,[`If ${s.w} ${f} ${x[2]}, ${pr(s)} ${x[3]}.`,`${cap(s.w)} ${x[3]} if ${pr(s)} ${f} ${x[2]}.`],"Pas de will après if : if + présent.")}])()},
"C-IND":lv=>{const s=rnd(S3);const a=rnd(["tired","happy","late","hungry"]);return opt([
 ()=>fix(`${cap(s.w)} said me that ${pr(s)} was ${a}.`,[`${cap(s.w)} told me that ${pr(s)} was ${a}.`,`${cap(s.w)} told me ${pr(s)} was ${a}.`],"tell + personne ; say sans personne."),
 ()=>gap(`${cap(s.w)} said: "I am ${a}." → ${cap(s.w)} said that ${pr(s)} ___ ${a}.`,"was","Discours indirect après said : recul des temps, am → was."),
 ()=>fix(`${cap(s.w)} asked me where did I live.`,`${cap(s.w)} asked me where I lived.`,"Question indirecte : pas d'inversion, pas de did.")])()},
"L-FA":lv=>{const f=rnd(FA);return mcq(`« ${f[0]} »`,[f[1],f[2]],f[1],f[3])},
"O-MAJ":lv=>{const l=rnd(LANG),d=rnd(DAY),m=rnd(MON);return rnd([
 ()=>fix(`we have ${l.toLowerCase()} on ${d.toLowerCase()}.`,`We have ${l} on ${d}.`,"Langues et jours : majuscule (et en début de phrase)."),
 ()=>fix(`My birthday is in ${m.toLowerCase()}.`,`My birthday is in ${m}.`,"Les mois prennent une majuscule."),
 ()=>fix(`She is ${rnd(["french","spanish","german"])}.`,null,"")].map((f,i)=>i==2?()=>{const n=rnd(["French","Spanish","German","Italian"]);return fix(`She is ${n.toLowerCase()}.`,`She is ${n}.`,"Nationalité : majuscule.")}:f))()},
"O-HOM":lv=>rnd([
 ()=>mcq(`The dog wagged ___ tail.`,["it's","its"],"its","its = déterminant possessif ; it's = it is."),
 ()=>mcq(`___ going to be late.`,["Their","There","They're"],"They're","They're = they are."),
 ()=>mcq(`The students forgot ___ books.`,["their","there","they're"],"their","their = déterminant possessif."),
 ()=>mcq(`___ is a problem with the printer.`,["Their","There","They're"],"There","There is = il y a."),
 ()=>mcq(`I think ___ right.`,["your","you're"],"you're","you're = you are."),
 ()=>mcq(`I have ___ brothers.`,["to","too","two"],"two","two = deux."),
 ()=>mcq(`I like this song ___.`,["to","too","two"],"too","too = aussi (ou trop)."),
 ()=>mcq(`We went ___ the park.`,["to","too","two"],"to","to = préposition (vers, à)."),
 ()=>mcq(`___ bag is on the table.`,["Your","You're"],"Your","your = déterminant possessif."),
 ()=>mcq(`It's cold today. ___ is snow everywhere.`,["Their","There","They're"],"There","There is = il y a."),
 ()=>mcq(`My cousins are here. ___ house is near the beach.`,["Their","There","They're"],"Their","their = leur(s).")])(),
"O-ORTH":lv=>{const k=rnd([["stop","stopped","the car near the station"],["study","studied","for three hours"],["plan","planned","a trip to Wales"],["carry","carried","my sister's bag"],["prefer","preferred","the blue one"],["try","tried","to call you"],["drop","dropped","my phone"],["admit","admitted","my mistake"]]);return gap(`Yesterday I ___ (${k[0]}) ${k[2]}.`,k[1],"Consonne doublée ou y → i devant -ed.")}};
const BANK={
"L-CALQ":[fix("I have 16 years.",["I am 16.","I am 16 years old."],"L'âge se dit avec be."),fix("It lacks me.",["I miss it."],"Manquer à quelqu'un : miss, avec la personne comme sujet."),fix("She has the hair long.",["She has long hair."],"Adjectif avant le nom, sans article."),fix("I am agree with you.",["I agree with you."],"agree est un verbe : pas de be."),fix("It depends of the weather.",["It depends on the weather."],"depend on."),fix("I have cold.",["I am cold.","I'm cold."],"Sensations : be + adjectif."),fix("He explained me the rule.",["He explained the rule to me."],"explain something to somebody."),fix("I am here since Monday.",["I have been here since Monday.","I've been here since Monday."],"since : present perfect, pas de présent."),fix("We discussed about the problem.",["We discussed the problem."],"discuss est transitif direct."),fix("I have hungry.",["I am hungry.","I'm hungry."],"Sensations : be + adjectif (hungry, thirsty, cold)."),fix("I call myself Léa.",["My name is Léa.","I'm Léa.","I am Léa."],"Se présenter : my name is…"),fix("She has 12 years.",["She is 12.","She is 12 years old.","She's 12.","She's 12 years old."],"L'âge se dit avec be."),fix("I have thirsty.",["I am thirsty.","I'm thirsty."],"Sensations : be + adjectif."),fix("It makes cold today.",["It is cold today.","It's cold today."],"Le temps qu'il fait : it is + adjectif."),fix("It's raining strong.",["It's raining hard.","It's raining heavily.","It is raining hard.","It is raining heavily."],"Il pleut fort : rain hard / heavily.")],
"L-MOT":[fix("I did a mistake.",["I made a mistake."],"make a mistake."),fix("We make sport every week.",["We do sport every week."],"do sport."),fix("There was a strong rain.",["There was heavy rain.","There was a heavy rain."],"heavy rain."),fix("She made her homework.",["She did her homework."],"do homework."),fix("Can you borrow me your pen?",["Can you lend me your pen?"],"lend = prêter ; borrow = emprunter."),fix("I will pass an exam tomorrow.",["I will take an exam tomorrow.","I will sit an exam tomorrow."],"take/sit an exam ; pass = réussir."),fix("He said me a story.",["He told me a story."],"tell a story."),fix("I learned him English.",["I taught him English."],"teach = enseigner ; learn = apprendre (soi-même)."),fix("Can I lend your pen?",["Can I borrow your pen?"],"borrow = emprunter ; lend = prêter."),fix("I did a cake for my mother.",["I made a cake for my mother."],"make = fabriquer, préparer."),fix("She did a noise.",["She made a noise."],"make a noise.")],
"L-REG":[fix("I wanna go to university.",["I want to go to university."],"Pas de wanna à l'écrit formel."),fix("These kind of people annoy me.",["This kind of person annoys me.","People of this kind annoy me.","These kinds of people annoy me."],"these kind of est relâché à l'écrit."),fix("The results were kinda disappointing.",["The results were rather disappointing.","The results were somewhat disappointing.","The results were quite disappointing."],"kinda : oral familier."),fix("Lots of guys think it's cool.",["Many people think it is good.","Many people think it is interesting.","Many people think it's a good thing."],"guys, cool : registre familier."),fix("I gotta finish my essay.",["I have to finish my essay.","I must finish my essay."],"gotta : oral familier."),fix("It's gonna be difficult.",["It is going to be difficult.","It will be difficult."],"gonna : oral familier ; à l'écrit, going to, sans contraction."),fix("Kids spend too much time online.",["Children spend too much time online.","Young people spend too much time online."],"kids : familier ; à l'écrit, children."),fix("There are loads of reasons to stay.",["There are many reasons to stay.","There are numerous reasons to stay."],"loads of : familier."),fix("Hi Sir, I am writing to apply for the job.",["Dear Sir, I am writing to apply for the job.","Dear Sir or Madam, I am writing to apply for the job."],"Lettre formelle : Dear Sir or Madam."),fix("Thanks a lot for your help, see you!",["Thank you very much for your help.","Thank you very much for your help. Yours sincerely,","Thank you very much for your help. Yours faithfully,"],"Lettre formelle : thank you very much ; pas de see you.")],
"O-PONC":[fix("It is late, let's go home.",["It is late; let's go home.","It is late. Let's go home.","It is late, so let's go home.","It's late; let's go home.","It's late. Let's go home.","It's late, so let's go home."],"Deux phrases complètes : point ou point-virgule."),fix("Prices rose by 2,5%.",["Prices rose by 2.5%."],"Point décimal en anglais."),fix("Where do you live ?",["Where do you live?"],"Pas d'espace avant ? ! : ; en anglais."),fix("He said : « I'm tired. »",["He said: \"I'm tired.\"","He said, \"I'm tired.\""],"Guillemets anglais, pas d'espace avant les deux-points."),fix("The book that, I bought is great.",["The book that I bought is great."],"Pas de virgule devant une relative déterminative."),fix("Are you ready ?",["Are you ready?"],"Pas d'espace avant ? en anglais."),fix("What a beautiful day !",["What a beautiful day!"],"Pas d'espace avant ! en anglais."),fix("I have three hobbies : music, sport and reading.",["I have three hobbies: music, sport and reading."],"Pas d'espace avant les deux-points."),fix("The town has 1 500 000 inhabitants.",["The town has 1,500,000 inhabitants."],"Les milliers se séparent par une virgule en anglais."),fix("It costs 3,50 euros.",["It costs 3.50 euros."],"Point décimal en anglais."),fix("I'm tired ; I'm going to bed.",["I'm tired; I'm going to bed.","I'm tired. I'm going to bed."],"Pas d'espace avant le point-virgule.")],
"T-LIEN":[fix("In the other hand, it is expensive.",["On the other hand, it is expensive."],"on the other hand."),mcq("It was raining. ___, we went out.",["Therefore","Nevertheless","Moreover"],"Nevertheless","Opposition : nevertheless / however."),mcq("He worked hard. ___, he passed.",["However","As a result","Despite"],"As a result","Conséquence : as a result / therefore."),mcq("Cars pollute. ___, they are expensive.",["Moreover","However","Thus"],"Moreover","Ajout : moreover / furthermore."),fix("Despite it was cold, we swam.",["Although it was cold, we swam.","Despite the cold, we swam."],"despite + nom ; although + proposition."),fix("At the contrary, she was happy.",["On the contrary, she was happy."],"on the contrary."),mcq("I like tea, ___ I don't like coffee.",["so","but","or"],"but","Opposition simple : but."),mcq("It was cold, ___ I took my coat.",["but","so","or"],"so","Conséquence simple : so."),mcq("___, open your book. Then, read the text.",["First","Finally","But"],"First","Ordre chronologique : first, then, finally."),mcq("We didn't go out ___ it was raining.",["because","so","but"],"because","Cause : because."),mcq("The film was long. ___, it was very good.",["However","So","Because"],"However","Opposition entre deux phrases : however."),mcq("We visited the castle, ___ we had lunch in the park.",["and then","but","because"],"and then","Succession : and then."),mcq("It was late, ___ the shops were closed.",["so","but","because"],"so","Conséquence : so."),mcq("Cars are useful. ___, they pollute the air.",["But","So","Then"],"But","Opposition : but (ou however) en tête de phrase.")],
"T-REF":[fix("The government announced new measures. He wants to reduce pollution.",["The government announced new measures. It wants to reduce pollution.","The government announced new measures. They want to reduce pollution."],"Reprise d'un nom non humain : it (they possible pour une institution en anglais britannique)."),fix("I read the article. This one was very long.",["I read the article. It was very long."],"Simple reprise : it, pas this one."),{t:"mcq",q:"My parents bought a dog. ___ is very friendly.",o:shuf(["He","It","She"]),a:["It","He","She"],w:"it pour un animal en général ; he ou she est possible pour un animal familier, vu comme un membre de la famille."},fix("Scientists studied bees. Bees are disappearing. Bees are essential.",["Scientists studied bees. They are disappearing. They are essential.","Scientists studied bees. These insects are disappearing. They are essential."],"Reprendre par un pronom ou un synonyme."),mcq("I've lost my keys. Have you seen ___?",["it","them","they"],"them","keys est au pluriel : them."),mcq("The company has changed ___ logo.",["his","its","her"],"its","Une entreprise : its."),mcq("I bought a new phone, but ___ doesn't work.",["he","it","she"],"it","Un objet : it."),mcq("The children were tired, so we put ___ to bed.",["him","them","it"],"them","Pluriel : them."),fix("My mother called her sister. She was angry.",["My mother called her sister. My mother was angry.","My mother called her sister. Her sister was angry.","My mother called her sister, who was angry."],"She est ambigu (la mère ou la sœur ?) : nommer la personne ou reformuler.")],
"T-REP":[fix("The film is interesting. The actors are interesting and the story is interesting.",["The film is interesting. The actors are convincing and the story is gripping.","The film is interesting. The actors are excellent and the story is gripping."],"Varier le lexique : convincing, gripping, compelling…"),fix("It is a big problem and a big danger.",["It is a serious problem and a major danger.","It is a major problem and a serious danger."],"Varier les adjectifs : major, serious, significant."),fix("My sister likes music and my sister plays the piano.",["My sister likes music and plays the piano.","My sister likes music and she plays the piano."],"Même sujet : on ne le répète pas, ou on le reprend par un pronom."),fix("Social networks are good. They are good because they are good for communication.",["Social networks are useful because they make communication easier.","Social networks are beneficial because they make communication easier."],"Éviter la répétition et préciser l'idée."),fix("I like football. Football is my favourite sport.",["I like football. It is my favourite sport.","I like football. It's my favourite sport."],"Reprendre le nom par un pronom."),fix("The museum is big. The museum has many rooms.",["The museum is big. It has many rooms.","The museum is big and has many rooms."],"Reprendre par it, ou coordonner."),fix("Tom is my friend. Tom lives in Leeds. Tom plays the guitar.",["Tom is my friend. He lives in Leeds and plays the guitar.","Tom is my friend. He lives in Leeds. He plays the guitar."],"Reprendre par he et coordonner."),mcq("I need a pen. Have you got ___?",["one","it","a pen"],"one","Nom indéfini repris : one."),mcq("Will it rain tomorrow? — I hope ___.",["not","no","it not"],"not","I hope not, I think so : pas de reprise par it.")]};
const BL={"L-CALQ":[1,2,1,1,2,1,3,3,3,1,1,1,1,1,2],"L-MOT":[2,1,3,2,2,3,2,2,2,2,2],"L-REG":[3,4,4,3,3,3,3,3,3,3],"O-PONC":[3,3,1,2,4,1,1,2,2,2,2],"T-LIEN":[3,3,2,3,4,3,1,1,1,2,2,2,2,2],"T-REF":[3,3,1,3,3,3,3,3,3],"T-REP":[3,3,2,3,3,3,3,3,3]};
/* « our teacher », « the teacher » : genre non précisé, on accepte his/her/their, him/her/them, he/she/they */
const NEUTRE=/\b(our|the) teacher\b/i;
function elargir(it){if(!it||!it.a||!NEUTRE.test(it.q||""))return it;const out=new Set();
 it.a.forEach(a=>{if(a==null)return;out.add(a);
  [["his","him","he"],["her","her","she"],["their","them","they"]].forEach(([p,o,s])=>{
   let b=a.replace(/\b(her|his|their)\b(?= to\b)/g,o).replace(/\b(her|his|their)\b(?! to\b)/g,p).replace(/\b(him|them)\b/g,o).replace(/\b(she|he|they)\b/g,s);
   if(s=="they"){b=b.replace(/\bthey was\b/g,"they were").replace(/\bthey is\b/g,"they are").replace(/\bthey has\b/g,"they have");V.concat(CR.map(x=>({b:x[0],s:x[1]}))).forEach(v=>{b=b.replace(new RegExp(`\\bthey ${v.s}\\b`,"g"),`they ${v.b}`)})}
   if(s!="they")b=b.replace(/\b(she|he) were\b/g,"$1 was");
   out.add(b)})});
 it.a=[...out];return it}
const OUVERTS=new Set(["T-REF","T-REP","L-REG"]);
function make(code,level,type,n){
 const lv=L[level]||1,out=[],seen=new Set();const g=T[code];CUR=code;CLV=lv;
 if(g){for(let k=0;k<n*40&&out.length<n;k++){let it;try{it=elargir(g(lv))}catch(e){continue}if(!it||!it.a||it.a[0]==null)continue;if(type!="mix"&&it.t!=type&&k<n*30)continue;if(seen.has(it.q))continue;seen.add(it.q);out.push(it)}}
 else{const b=BANK[code]||[],m=BL[code]||[];let p=b.filter((x,i)=>(m[i]||1)<=lv);if(type!="mix"){const q=p.filter(x=>x.t==type);if(q.length)p=q}shuf(p).slice(0,n).forEach(x=>{if(x.t=="fix"&&(OUVERTS.has(code)||x.q=="It is late, let's go home."))x.open=true;out.push(x)})}
 return out}


const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c]);
const norm=s=>String(s).toLowerCase().replace(/[’']/g,"'").replace(/[.,!?;:"]/g,"").replace(/\s+/g," ").trim();
/* réponse affichée suivie d'un point, sans le doubler */
const pt=x=>{x=String(x==null?"":x);return esc(x)+(/[.!?…»”"]$/.test(x)?"":".")};
$("mk").innerHTML=G.map(([k,n])=>`<optgroup label="${n}">${Object.keys(R).filter(c=>c[0]==k).map(c=>`<option value="${c}">${c} · ${R[c][0]}</option>`).join("")}</optgroup>`).join("");
let items=[];
const showRule=()=>{if(!$("mk")||!$("rule"))return;const c=$("mk").value,r=R[c];const L=window.APP&&APP.leconPour?APP.leconPour(c):null;$("rule").innerHTML=`<b>${esc(c)} · ${esc(r[0])}</b>${LANGUE.marquer(r[1],esc)}`+`<br>`+(L?`<a class="lessonlink" href="${esc(L.href)}">Leçon : ${esc(L.titre)}</a> · `:"")+`<a class="lessonlink" href="marqueurs.html#${esc(c)}">Exercices corrigés et production</a> · `+`<a class="lessonlink" href="regles.html#${esc(c)}">Fiche complète</a>`};
const render=()=>{
 $("list").innerHTML=items.map((it,i)=>{
  const head=`<div class="q"><span class="n">${i+1}.</span>${it.t=="fix"?"Corrigez : ":""}<span${LANGUE.attr(it.q)}>${esc(it.q)}</span></div>`;
  const body=it.t=="mcq"?`<div class="opts" data-i="${i}">${(it.o||[]).map(o=>`<button type="button" aria-pressed="false"${LANGUE.attr(o)} data-v="${esc(o)}">${esc(o)}</button>`).join("")}</div>`:`<input id="in${i}" lang="en" aria-label="Réponse ${i+1}" autocomplete="off" spellcheck="false">`;
  return `<div class="item">${head}${body}<div class="fb" id="fb${i}"></div></div>`}).join("");
 $("endrow").hidden=!items.length;$("score").textContent="";
};
$("list").addEventListener("click",e=>{const b=e.target.closest(".opts button");if(!b)return;const w=b.parentElement;w.querySelectorAll("button").forEach(x=>{x.classList.remove("sel");x.setAttribute("aria-pressed","false")});b.classList.add("sel");b.setAttribute("aria-pressed","true");items[+w.dataset.i].pick=b.dataset.v});
$("check").addEventListener("click",()=>{let ok=0,cmpN=0,rep=0;const code=$("mk").value;items.forEach((it,i)=>{const v=it.t=="mcq"?(it.pick||""):$("in"+i).value;if(norm(v))rep++;
 /* correction souple (shared/correction.js) : contractions, zone de l'erreur, faute de frappe, phrase entière dans un trou, variantes */
 const j=it.t=="mcq"?{verdict:(it.a||[]).some(a=>a==v)?"ok":"bad"}:CORRECTION.juger(it,v,code);const good=j.verdict!="bad";if(good)ok++;
 const mod=j.modele||(it.a||[])[0],ex=LANGUE.marquer(it.w||"",esc),en=x=>`<span${LANGUE.attr(x)}>${pt(x)}</span>`;
 /* réécriture libre : une réponse différente du modèle n'est pas forcément fausse ; on la fait comparer, sans la compter */
 if(!good&&it.open&&norm(v)&&norm(v)!=norm(it.q)){cmpN++;$("fb"+i).innerHTML=`<span class="cmp">Comparez avec ce modèle :</span> ${en((it.a||[])[0])} `+ex;return}
 let h;
 if(!good)h=`<span class="bad">À revoir.</span> ${it.open?"Modèle possible":"Réponse attendue"} : ${en((it.a||[])[0])} `;
 else if(j.verdict=="presque")h=`<span class="ok">Presque juste.</span> Le point travaillé est juste ; vérifiez l'orthographe : ${j.fautes.map(([m,b])=>`<span lang="en">${esc(m)}</span> → <span lang="en">${esc(b)}</span>`).join(", ")}. `;
 else if(j.verdict=="variante")h=`<span class="ok">Accepté.</span> ${esc(j.note||"")} Forme de référence : ${en((it.a||[])[0])} `;
 else if(j.comment=="fragment")h=`<span class="ok">Juste.</span> Phrase complète : ${en(mod)} `;
 else if(j.comment=="entier")h=`<span class="ok">Juste.</span> Seul le trou était à remplir : ${en((it.a||[])[0])} `;
 else if(j.comment=="ailleurs")h=`<span class="ok">Juste pour le point travaillé.</span> Ailleurs, votre phrase s'écarte du modèle : comparez avec ${en(mod)} `;
 else h=`<span class="ok">Juste.</span> `;
 $("fb"+i).innerHTML=h+ex});$("score").textContent=items.length==cmpN?`${cmpN} à comparer`:`${ok} / ${items.length-cmpN}`+(cmpN?` + ${cmpN} à comparer`:"");
 /* Statistiques : la série compte une fois, sur les questions répondues (les réponses « à comparer » n'entrent pas dans le taux) */
 if(!items._note&&window.STOCK&&STOCK.stats&&rep>cmpN){items._note=true;STOCK.stats.noter({s:"atelier",m:code,n:$("lv").value,ok,tot:rep-cmpN})}});
const run=()=>{items=make($("mk").value,$("lv").value,$("ty").value,+$("nb").value);$("st").textContent=items.length?`${items.length} phrases tirées.`+(items.length<+$("nb").value?" La banque de ce marqueur est encore petite.":"")+($("ty").value!="mix"&&items.some(it=>it.t!=$("ty").value)?" Ce marqueur n'a pas assez d'exercices du type choisi : d'autres types sont mélangés à la série.":""):"Pas d'exercice pour ce marqueur à ce niveau : ce point relève d'un niveau CECRL plus avancé.";render()};
$("gen").addEventListener("click",run);
$("mk").addEventListener("change",()=>{showRule();run()});["lv","ty","nb"].forEach(x=>$(x).addEventListener("change",run));{const h=decodeURIComponent(location.hash.slice(1));if(R[h])$("mk").value=h}showRule();run();window.addEventListener("DOMContentLoaded",showRule);
const tab=p=>{$("tabE").setAttribute("aria-pressed",!p);$("tabP").setAttribute("aria-pressed",p);$("viewE").hidden=p;$("viewP").hidden=!p};
$("tabE").addEventListener("click",()=>tab(false));$("tabP").addEventListener("click",()=>tab(true));
let copieNotee=null;
const parse=t=>{const out=[];(t.toUpperCase().match(/[VNSCLOT]-[A-Z]+(\s*[x×]?\s*\d+)?/g)||[]).forEach(m=>{const c=m.match(/[VNSCLOT]-[A-Z]+/)[0];const k=+(m.match(/\d+/)||[1])[0];if(R[c]){const f=out.find(o=>o.c==c);f?f.k+=k:out.push({c,k})}});return out.sort((a,b)=>b.k-a.k)};
$("mkSheet").addEventListener("click",async()=>{
 const list=parse($("codes").value);if(!list.length){$("st2").textContent="Aucun marqueur reconnu. Écrivez par exemple : N-DET 3, V-S 2.";return}
 const b=$("mkSheet");b.disabled=true;let txt="FICHE DE REMÉDIATION\n\n",key="\nCORRIGÉ\n",h=esc(txt),hk=esc(key);const en=x=>`<span${LANGUE.attr(x)}>${esc(x)}</span>`;let n=0;
 for(const {c,k} of list){
  $("st2").textContent=`Préparation de ${c}…`;
  let ex=[];const per=Math.min(6,2+k);
  ex=make(c,$("lv2").value,"mix",per);
  txt+=`${c} · ${R[c][0]}${k>1?` (${k} erreurs)`:""}\nRègle : ${R[c][1]}\n`;h+=esc(`${c} · ${R[c][0]}${k>1?` (${k} erreurs)`:""}\nRègle : `)+LANGUE.marquer(R[c][1],esc)+"\n";
  ex.forEach(it=>{n++;h+=`  ${n}. ${it.t=="fix"?"Corrigez : ":""}${en(it.q)}${it.t=="mcq"&&it.o?"  ["+it.o.map(en).join(" / ")+"]":""}\n`;hk+=`${n}. ${en((it.a||[])[0]||"")}${it.w?" ("+LANGUE.marquer(it.w,esc)+")":""}\n`;txt+=`  ${n}. ${it.t=="fix"?"Corrigez : ":""}${it.q}${it.t=="mcq"&&it.o?"  ["+it.o.join(" / ")+"]":""}\n`;key+=`${n}. ${(it.a||[])[0]||""}${it.w?" ("+it.w+")":""}\n`});
  if(!ex.length){txt+="  (Pas d'exercice à ce niveau : point relevant d'un niveau CECRL plus avancé.)\n";h+="  (Pas d'exercice à ce niveau : point relevant d'un niveau CECRL plus avancé.)\n"}
  txt+="\n";h+="\n"}
 $("sheet").innerHTML=h+hk;
 /* Statistiques : erreurs relevées dans une copie (une fois par liste saisie) */
 {const sig=list.map(o=>o.c+o.k).join(",");if(window.STOCK&&STOCK.stats&&sig!==copieNotee){copieNotee=sig;STOCK.stats.noter(list.map(({c,k})=>({s:"copie",m:c,tot:k,n:$("lv2").value})))}}$("cp").disabled=false;$("st2").textContent="Fiche prête. Un nouveau clic tire d'autres phrases.";b.disabled=false});
$("cp").addEventListener("click",async()=>{try{await navigator.clipboard.writeText($("sheet").textContent);$("st2").textContent="Fiche copiée."}catch(e){$("st2").textContent="Copie refusée : sélectionnez le texte à la main."}});
}
