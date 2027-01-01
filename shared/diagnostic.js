/* Test diagnostic : déroulement, calcul du niveau et résultats. Données : shared/diagnostic-donnees.js.
   Mesure (seuil de chaque palier selon la difficulté des questions tirées, position sur l'échelle) :
   shared/mesure.js ; leçons conseillées : shared/recommandation.js. */
(function(){
const D=window.DIAG;
const PAL=D.paliers, SEUIL=8, ENCOURS=6, M=window.MESURE, KEY="ga-diagnostic", KEY_ENCOURS="ga-diag-encours", ENCOURS_MS=7*24*3600*1000;
const DOM={V:"Domaine verbal",N:"Domaine nominal",S:"Syntaxe",C:"Phrase complexe",L:"Lexique",O:"Orthographe",T:"Texte"};
const $=id=>document.getElementById(id);
const esc=OUTILS.esc, shuffle=OUTILS.melanger;
const lecon=c=>(window.APP&&APP.leconPour?APP.leconPour(c):null)||(window.APP?APP.lecons.find(l=>l.code===c):null);
const nomMk=c=>{const l=lecon(c);return l?l.titre:c};
/* Paliers où le test a des questions sur chaque marqueur (pour savoir s'il a été testé jusqu'en haut) */
const BANQUE={};PAL.forEach(lv=>D.P[lv].forEach(c=>c.forEach(q=>{const b=BANQUE[q.m]||(BANQUE[q.m]=[]);if(!b.includes(lv))b.push(lv)})));

/* Mémorisation : localStorage, à défaut le nom de l'onglet (comme les réglages d'affichage) */
function lire(){return window.STOCK?STOCK.get(KEY):null}
function ecrire(v){return window.STOCK?STOCK.set(KEY,v):false}
/* Pendant les questions (et entre deux paliers), la page se resserre sur le test : en-tête masqué,
   barre de navigation non collante, question placée en haut de l'écran (styles dans diagnostic.html). */
const CONCENTRE=["e-test","e-pause"];
function ecran(id){document.querySelectorAll(".ecran").forEach(e=>e.hidden=e.id!==id);
  document.body.classList.toggle("diag-concentre",CONCENTRE.includes(id));
  if(CONCENTRE.includes(id))voirTest(true);else window.scrollTo(0,0);
  /* Le bouton cliqué vient de disparaître : le focus passe au titre du nouvel écran, que le lecteur d'écran annonce.
     Pas au chargement de la page (accueil). */
  if(id!=="e-intro"){const t=document.querySelector("#"+id+" h2");t.tabIndex=-1;t.focus({preventScroll:true})}}
/* Place le test en haut de l'écran ; sans « force », seulement si son haut est sorti de l'écran */
function voirTest(force){const sec=document.querySelector(".ecran:not([hidden])");if(!sec)return;
  const haut=sec.getBoundingClientRect().top;if(force||haut<0||haut>window.innerHeight*0.25)window.scrollTo(0,Math.max(0,window.scrollY+haut-8))}

/* État du test */
let S=null;
function nouveau(){S={auto:null,dep:0,pal:0,i:0,questions:[],reponses:[],choix:null};oublierEncours()}

/* Test en cours : gardé dans le profil après chaque réponse, pour le reprendre après un rechargement,
   un appel ou un changement d'application sur téléphone. Oublié à la fin du test, ou après 7 jours. */
const PAR_ID={};PAL.forEach(lv=>D.P[lv].forEach(c=>c.forEach(q=>{PAR_ID[q.id]=q})));
function sauverEncours(){if(!window.STOCK||!S)return;STOCK.set(KEY_ENCOURS,{v:1,t:Date.now(),auto:S.auto,dep:S.dep,pal:S.pal,i:S.i,questions:S.questions.map(q=>q.id),reponses:S.reponses})}
function oublierEncours(){if(window.STOCK&&STOCK.get(KEY_ENCOURS))STOCK.set(KEY_ENCOURS,null)}
function lireEncours(){
  const e=window.STOCK?STOCK.get(KEY_ENCOURS):null;
  if(!e||e.v!==1||!(Date.now()-e.t<ENCOURS_MS)||!Array.isArray(e.questions)||!Array.isArray(e.reponses)||!PAL[e.pal])return null;
  const qs=e.questions.map(id=>PAR_ID[id]);if(qs.some(q=>!q))return null;
  return {auto:e.auto||null,dep:PAL[e.dep]?e.dep:0,pal:e.pal,i:Math.min(e.i|0,qs.length),questions:qs,reponses:e.reponses,choix:null};
}
function reprendre(e){S=e;if(!S.questions.length||S.i>=S.questions.length){debutPalier();return}question();ecran("e-test")}

/* Écran d'accueil : résultat précédent */
function accueil(){
  const r=lire(),e=lireEncours();
  $("dejaFait").innerHTML=(e?`<div class="box"><b>Vous avez un test en cours</b>Palier ${esc(PAL[e.pal])}, ${e.reponses.length} réponse${e.reponses.length>1?"s":""} déjà donnée${e.reponses.length>1?"s":""}. <button type="button" id="reprendreTest">Reprendre le test</button> ou recommencez ci-dessous.</div>`:"")+(r?`<div class="box"><b>Vous avez déjà passé le test</b>Le ${esc(new Date(r.date).toLocaleDateString("fr-FR"))}, niveau estimé : <b>${esc(r.niveau)}</b>. <a href="#" id="voirRes">Voir ce résultat</a> ou recommencez ci-dessous.</div>`:"");
  if(r){$("voirRes").onclick=ev=>{ev.preventDefault();resultats(r)}}
  if(e){$("reprendreTest").onclick=()=>reprendre(e)}
  ecran("e-intro");
}

/* Auto-évaluation */
$("autoForm").innerHTML=D.auto.map(a=>`<label><input type="radio" name="auto" value="${a.n}"><span><b>${a.n}</b>${esc(a.d)}</span></label>`).join("");
$("autoForm").addEventListener("change",()=>{$("goTest").disabled=false});
$("goAuto").onclick=()=>{nouveau();$("autoForm").reset();$("goTest").disabled=true;ecran("e-auto")};
/* Départ un palier sous l'auto-évaluation : les paliers en dessous ne sont posés que si celui-ci n'est pas réussi */
function commencer(auto){S.auto=auto;S.dep=M?M.depart(auto):0;S.pal=S.dep;debutPalier()}
$("goTest").onclick=()=>{const c=$("autoForm").querySelector("input:checked");commencer(c?c.value:null)};
$("skipAuto").onclick=()=>commencer(null);

/* Questions : pour chaque case du palier, une des deux variantes au hasard ; ordre des cases et des réponses mélangé */
function debutPalier(){
  const lv=PAL[S.pal];
  const vus=new Set((window.STOCK&&STOCK.get("ga-vus"))||[]);
  S.questions=shuffle(D.P[lv].map(cases=>{let c=cases.filter(x=>!vus.has(x.id));if(!c.length)c=cases;return c[Math.floor(Math.random()*c.length)]}));
  S.i=0;sauverEncours();question();ecran("e-test");
}
function question(){
  const lv=PAL[S.pal],q=S.questions[S.i];
  const passes=new Set(S.reponses.map(r=>r.palier));
  $("palBar").innerHTML=PAL.map((p,k)=>`<span class="${k===S.pal?"encours":passes.has(p)?"fait":""}">${p}</span>`).join("");
  $("qTitre").textContent=`Palier ${lv} · question ${S.i+1} sur ${S.questions.length}`;
  $("qProg").style.width=(100*S.i/S.questions.length)+"%";
  const phrase=q.t===""||q.t.startsWith("Dans");
  $("qConsigne").textContent=phrase?(q.t||"Choisissez la phrase correcte."):"Choisissez ce qui complète correctement la phrase.";
  $("qTexte").innerHTML=phrase?"":esc(q.t).replace("___",'<span class="trou" aria-label="trou"></span>');
  $("qTexte").hidden=phrase;
  const opts=shuffle(q.o).concat(["Je ne sais pas"]);
  $("qChoix").innerHTML=opts.map((o,k)=>`<button type="button" aria-pressed="false" class="${k===opts.length-1?"nsp":""}"${k===opts.length-1?"":LANGUE.attr(o)} data-v="${esc(o)}">${esc(o)}</button>`).join("");
  S.choix=null;$("qValider").disabled=true;
  const first=$("qChoix").querySelector("button");if(first&&S.i>0){first.focus({preventScroll:true});voirTest(false)}
}
$("qChoix").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;
  $("qChoix").querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",x===b));S.choix=b.dataset.v;$("qValider").disabled=false});
/* Clavier : 1 à 4 choisissent une réponse, 0 ou 5 « Je ne sais pas », Entrée valide */
document.addEventListener("keydown",e=>{
  if($("e-test").hidden||e.ctrlKey||e.metaKey||e.altKey)return;
  const bs=[...$("qChoix").querySelectorAll("button")];
  if(/^[1-5]$/.test(e.key)||e.key==="0"){const k=e.key==="0"?bs.length-1:Math.min(+e.key,bs.length)-1;if(bs[k]){e.preventDefault();bs[k].click();bs[k].focus({preventScroll:true})}return}
  if(e.key==="Enter"&&S&&S.choix!==null&&!$("qValider").disabled){const t=e.target;if(t===$("qValider")||(t.closest&&t.closest("a,input,textarea,select,summary")))return;e.preventDefault();$("qValider").click()}
});
$("qValider").onclick=()=>{
  if(S.choix===null)return;
  const q=S.questions[S.i];
  S.reponses.push({id:q.id,palier:PAL[S.pal],m:q.m,t:q.t,bonne:q.o[0],choix:S.choix,ok:S.choix===q.o[0],e:q.e,d:typeof q.d==="number"?q.d:0});
  S.i++;
  if(S.i<S.questions.length){sauverEncours();question();return}
  finPalier();
};
/* Score d'un palier et seuils adaptés à la difficulté des questions tirées (8 et 6 sur 12 à difficulté égale) */
function scorePalier(lv){const r=S.reponses.filter(x=>x.palier===lv),s={ok:r.filter(x=>x.ok).length,total:r.length};
  if(M&&r.length){s.seuil=M.seuil(r,lv,M.SEUIL_REUSSI);s.seuilEnCours=M.seuil(r,lv,M.SEUIL_EN_COURS)}
  else{s.seuil=SEUIL*r.length/12;s.seuilEnCours=ENCOURS*r.length/12}
  return s}
const reussi=s=>s.ok>=(s.seuil!=null?s.seuil:SEUIL)-1e-9, enCours=s=>s.ok>=(s.seuilEnCours!=null?s.seuilEnCours:ENCOURS)-1e-9;
/* État des paliers passés : {palier: "reussi" | "en_cours" | "echoue"} (shared/mesure.js : suite, bilan) */
function etatDe(paliers){const e={};Object.keys(paliers).forEach(p=>{const s=paliers[p];if(s&&s.total)e[p]=reussi(s)?"reussi":enCours(s)?"en_cours":"echoue"});return e}
function finPalier(){
  const lv=PAL[S.pal],sc=scorePalier(lv),paliers={};
  PAL.forEach(p=>{const s=scorePalier(p);if(s.total)paliers[p]=s});
  const suite=M?M.suite(etatDe(paliers),S.dep,S.pal):(reussi(sc)&&S.pal<PAL.length-1?S.pal+1:-1);
  if(suite<0){terminer();return}
  const nx=PAL[suite];
  $("pTitre").textContent=`Palier ${lv} terminé`;
  $("pTexte").textContent=suite<S.pal?`Ce palier était un peu haut pour commencer : vous passez au palier ${nx} pour vérifier les bases. Les questions seront plus faciles.`
    :reussi(sc)?`Bravo, vous passez au palier ${nx}. Les questions vont devenir plus difficiles : prenez votre temps et n'hésitez pas à répondre « Je ne sais pas ».`
    :`Le palier ${lv} est presque réussi. Vous tentez le palier ${nx} : s'il est réussi, le palier ${lv} sera validé aussi. N'hésitez pas à répondre « Je ne sais pas ».`;
  S.pal=suite;S.questions=[];S.i=0;sauverEncours();ecran("e-pause");$("pSuite").onclick=debutPalier;
}

/* Calcul du résultat */
function terminer(){
  const paliers={};PAL.forEach(p=>{const s=scorePalier(p);if(s.total)paliers[p]=s});
  let atteint=null,encours=null;
  if(M){const b=M.bilan(etatDe(paliers));atteint=b.palierAtteint;encours=b.palierEnCours}
  else for(const p of PAL){const s=paliers[p];if(!s)break;if(reussi(s))atteint=p;else{if(enCours(s))encours=p;break}}
  let niveau,phrase;
  if(!atteint){niveau=encours?"A1 en cours":"A1 non atteint";
    phrase=encours?"Le palier A1 est presque réussi : quelques points de base sont encore à fixer.":"Les bases du niveau A1 sont à reprendre : c'est le bon point de départ."}
  else{niveau=atteint+(encours?"+":"");
    phrase=`Le palier ${atteint} est réussi`+(encours?`, et le palier ${encours} est en cours d'acquisition.`:atteint==="C1"?" : c'est le palier le plus haut de ce test.":".")}
  const mk={};
  S.reponses.forEach(r=>{const m=mk[r.m]||(mk[r.m]={ok:0,total:0,niveaux:[],echecs:[]});m.total++;if(r.ok)m.ok++;else if(!m.echecs.includes(r.palier))m.echecs.push(r.palier);if(!m.niveaux.includes(r.palier))m.niveaux.push(r.palier)});
  Object.entries(mk).forEach(([c,m])=>{m.statut=M?M.statutMarqueur(m,BANQUE[c],atteint):m.ok===m.total?"acquis":m.ok*2>=m.total?"consolider":"travailler"});
  const pos=M?M.estimer(S.reponses):null;
  const res={v:1,date:new Date().toISOString(),niveau,phrase,palierAtteint:atteint,palierEnCours:encours,paliers,depart:PAL[S.dep],autoEval:S.auto,marqueurs:mk,
    theta:pos?pos.theta:null,se:pos?pos.se:null,
    reponses:S.reponses.map(r=>({id:r.id,palier:r.palier,m:r.m,t:r.t,bonne:r.bonne,choix:r.choix,ok:r.ok,e:r.e,d:r.d||0}))};
  const ok=ecrire(res);oublierEncours();
  if(window.STOCK&&STOCK.stats)STOCK.stats.noter([{s:"test",niv:niveau,n:atteint}].concat(Object.entries(mk).map(([m,x])=>({s:"diag",m,ok:x.ok,tot:x.total,st:x.statut}))));
  /* Questions déjà vues par ce profil : on les évite au prochain passage (une case dont toutes les versions ont été vues repart de zéro) */
  if(window.STOCK){const vus=new Set(STOCK.get("ga-vus")||[]);S.reponses.forEach(r=>vus.add(r.id));
    D.paliers.forEach(lv=>D.P[lv].forEach(cases=>{if(cases.every(x=>vus.has(x.id)))cases.forEach(x=>{if(!S.reponses.some(r=>r.id===x.id))vus.delete(x.id)})}));
    STOCK.set("ga-vus",[...vus])}
  resultats(res,ok);
}

/* Affichage du résultat */
function badge(m){const st=m&&m.statut;
  if(st==="partiel"){const h=PAL.filter(p=>(m.niveaux||[]).includes(p)).pop();return `<span class="st st-partiel" title="Pas encore évalué aux paliers supérieurs">Acquis jusqu'en ${esc(h||"")}</span>`}
  return{acquis:'<span class="st st-acquis">Acquis</span>',consolider:'<span class="st st-consolider">À consolider</span>',travailler:'<span class="st st-travailler">À travailler</span>'}[st]||'<span class="st st-non">Non évalué</span>'}
let affiche=null;
function resultats(r,sauve){
  affiche=r;
  const pr=window.STOCK&&STOCK.profils?STOCK.profils.actif():null;
  $("rDate").textContent=(pr?"Profil « "+pr.pseudo+" » · ":"")+"Test passé le "+new Date(r.date).toLocaleDateString("fr-FR",{day:"numeric",month:"long",year:"numeric"});
  $("rNiveau").textContent=r.niveau;
  $("rPhrase").textContent=r.phrase||"";
  {const a=r.palierAtteint?PAL.indexOf(r.palierAtteint):-1,t=Math.min(PAL.length-1,a+1);let best=a;{const m=window.STOCK?STOCK.get("ga-progression"):null;if(m&&typeof m.meilleur==="number")best=Math.max(best,m.meilleur)}
   const tt=Math.min(PAL.length-1,best+1);$("rPhrase").insertAdjacentHTML("beforeend",` <b>Leçons, exercices et règles ouverts jusqu'au niveau ${PAL[tt]}.</b>`+(tt>t?` (votre meilleur résultat précédent est conservé)`:"")+(tt<PAL.length-1?` Le niveau ${PAL[tt+1]} et au-delà se débloqueront quand vous repasserez le test avec un meilleur résultat.`:""));}
  const ia=PAL.indexOf(r.autoEval),it=r.palierAtteint?PAL.indexOf(r.palierAtteint):-1;
  $("rAuto").innerHTML=!r.autoEval?"":"Votre auto-évaluation : <b>"+r.autoEval+"</b>. "+(ia===it?"Elle correspond au résultat du test.":ia>it?"Vous vous situez un peu plus haut que le test : la leçon et les exercices des marqueurs ci-dessous aideront à faire le point.":"Vous vous situez plus bas que le test : vous en savez sans doute plus que vous ne le pensez.");
  const etat=etatDe(r.paliers||{});
  $("rPaliers").innerHTML="<tr><th>Palier</th><th>Bonnes réponses</th></tr>"+PAL.map((p,k)=>{const s=r.paliers[p];
    if(!s&&M&&M.valide(etat,k))return `<tr><td><b>${p}</b></td><td><span class="note">validé sans questions${r.depart?` (départ au palier ${esc(r.depart)}, d'après votre auto-évaluation)`:""} : un palier plus haut est réussi</span></td></tr>`;
    const comp=s&&!reussi(s)&&enCours(s)&&M&&M.valide(etat,k);
    return `<tr><td><b>${p}</b></td><td>${s?`<span class="barre"><i style="width:${100*s.ok/s.total}%"></i></span>${s.ok} / ${s.total} ${reussi(s)?"· réussi":comp?"· validé (palier suivant réussi)":enCours(s)?"· en cours":"· non réussi"}${s.seuil!=null&&Math.abs(s.seuil-Math.round(s.seuil))>0.005?` <span class="note">(seuil ${String(s.seuil).replace(".",",")}, selon la difficulté des questions)</span>`:""}`:'<span class="note">non passé</span>'}</td></tr>`}).join("");
  $("rPosition").innerHTML=position(r);
  const ordre=Object.keys(DOM);
  const codes=(window.APP?APP.lecons.map(l=>l.code):Object.keys(r.marqueurs));
  /* Leçons conseillées : priorité = besoin × (fréquence, gravité, écart de niveau), prérequis d'abord (shared/recommandation.js) */
  const liens=c=>{const l=lecon(c);return `<span class="note">${l?`<a href="${esc(l.href)}">Leçon</a> · `:""}<a href="marqueurs.html#${c}">Travailler le marqueur</a> · <a href="atelier.html#${c}">Exercices</a></span>`};
  let prio;
  if(window.RECO){prio=RECO.pourDiagnostic(r).filter(x=>x.besoin>=0.5).slice(0,6).map(x=>{const m=r.marqueurs[x.code];
    return `<li><b>${x.code}</b> ${esc(nomMk(x.code))} ${badge(m)}${m?` <span class="note">d'après ${m.total} question${m.total>1?"s":""}</span>`:""}<br><span class="note">${esc(x.raisons.join(" ; "))}</span><br>${liens(x.code)}</li>`})}
  else{prio=Object.entries(r.marqueurs).filter(([c,m])=>m.statut!=="acquis"&&m.statut!=="partiel")
    .sort((a,b)=>(a[1].statut===b[1].statut?0:a[1].statut==="travailler"?-1:1)||PAL.indexOf(a[1].echecs[0])-PAL.indexOf(b[1].echecs[0]))
    .slice(0,6).map(([c,m])=>`<li><b>${c}</b> ${esc(nomMk(c))} ${badge(m)} <span class="note">d'après ${m.total} question${m.total>1?"s":""}</span><br>${liens(c)}</li>`)}
  $("rPrio").innerHTML=prio.length?prio.join(""):"<li>Aucun marqueur en difficulté sur les paliers passés. Continuez avec les leçons du niveau suivant.</li>";
  $("rMarqueurs").innerHTML=ordre.map(d=>{const cs=codes.filter(c=>c[0]===d);if(!cs.length)return"";
    return `<h4>${d} · ${DOM[d]}</h4><div class="tw"><table class="mk">`+cs.map(c=>{const m=r.marqueurs[c],l=lecon(c);
      return `<tr><td>${c}</td><td>${l?`<a href="${esc(l.href)}">${esc(nomMk(c))}</a>`:esc(nomMk(c))}</td><td>${m?m.ok+" / "+m.total:""}</td><td>${badge(m)}</td></tr>`}).join("")+"</table></div>"}).join("");
  $("rRevue").innerHTML=(r.reponses||[]).filter(x=>!x.ok).map((x,k)=>`<div class="item"><div class="q"><span class="n">${x.palier}</span><b>${x.m}</b> · ${x.t&&!x.t.startsWith("Dans")?`<span${LANGUE.attr(x.t)}>${esc(x.t)}</span>`:"Choisir la phrase correcte"}</div><div>${x.ok?'<span class="ok">Juste</span>':'<span class="bad">'+(x.choix==="Je ne sais pas"?"Je ne sais pas":"Faux")+'</span>'} Bonne réponse : <i${LANGUE.attr(x.bonne)}>${esc(x.bonne)}</i>${!x.ok&&x.choix!=="Je ne sais pas"?` (votre réponse : <i${LANGUE.attr(x.choix)}>${esc(x.choix)}</i>)`:""}</div><div class="fb">${esc(x.e)}</div></div>`).join("")||(r.reponses&&r.reponses.length?'<p class="note">Aucune erreur : rien à revoir.</p>':'<p class="note">Détail des réponses non disponible.</p>');
  $("rSauve").textContent=window.PROGRESSION&&PROGRESSION.consultation&&PROGRESSION.consultation()?"Mode consultation : ce résultat n'est pas enregistré.":sauve===false?"Votre navigateur n'a pas permis d'enregistrer ce résultat durablement : imprimez-le ou enregistrez-le en PDF pour le garder.":"Ce résultat est enregistré dans ce navigateur. Il servira de point de départ à votre progression dans les leçons.";
  ecran("e-res");
}
/* Position sur l'échelle A1-C1, avec la marge d'incertitude (± une erreur type) */
function position(r){
  if(!M||typeof r.theta!=="number")return"";
  const E=M.ECHELLE,bas=E.A1-1,haut=E.C1+2,x=v=>Math.max(0,Math.min(100,100*(v-bas)/(haut-bas))),f=v=>String(v).replace(".",",");
  const a=r.theta-r.se,b=r.theta+r.se,na=M.niveauDe(a),nb=M.niveauDe(b);
  const txt=na===nb?(na?`au niveau ${na}`:"avant le niveau A1"):`entre ${na||"le début de A1"} et ${nb}`;
  return `<p>Votre position estimée sur l'échelle : <b>${txt}</b>. <span class="note">La bande colorée montre la marge d'incertitude : un seul test ne mesure pas tout. Position ${f(r.theta)} ± ${f(r.se)} (en logits).</span></p>`+
    `<div class="echelle" role="img" aria-label="Position ${txt}"><span class="bande" style="left:${x(a)}%;width:${x(b)-x(a)}%"></span><span class="point" style="left:${x(r.theta)}%"></span>`+
    PAL.map(p=>`<span class="cran" style="left:${x(E[p]+M.SEUIL_REUSSI)}%">${p}</span>`).join("")+`</div>`;
}
/* Export anonyme des réponses (CSV) : pour la calibration du test par l'enseignant. Aucun nom : un identifiant tiré au hasard. */
$("rExporter").onclick=()=>{
  const r=affiche;if(!r||!r.reponses||!r.reponses.length){$("rSauve").textContent="Aucune réponse à exporter.";return}
  const id=Math.random().toString(36).slice(2,10);
  const csv="id_aleatoire;palier;question;marqueur;reussite\n"+r.reponses.map(x=>[id,x.palier,x.id,x.m,x.ok?1:0].join(";")).join("\n")+"\n";
  const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([csv],{type:"text/csv"}));a.download="reponses-test-"+id+".csv";
  document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1000);
};
$("rImprimer").onclick=()=>window.print();
$("rRefaire").onclick=()=>{nouveau();$("autoForm").reset();$("goTest").disabled=true;ecran("e-auto")};

/* Accès pour les autres pages (future progression) */
window.DIAGNOSTIC={lire};
accueil();
})();
