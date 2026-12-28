/* S'entraîner : interface de l'atelier (séries d'exercices et fiche personnalisée).
   Règles : shared/atelier-regles.js ; générateurs : shared/atelier-generateurs.js. */
{
const {R,G,make,norm,strict,STRICT}=window.ATELIER;
const $=id=>document.getElementById(id);
const esc=OUTILS.esc;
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
$("mk").addEventListener("change",()=>{showRule();run()});["lv","ty","nb"].forEach(x=>$(x).addEventListener("change",run));/* Ancre : atelier.html#V-T, ou #V-T@B2 pour choisir aussi le niveau (depuis « Mes acquis ») */
{const [h,niv]=decodeURIComponent(location.hash.slice(1)).split("@");if(R[h])$("mk").value=h;if([...$("lv").options].some(o=>o.value===niv))$("lv").value=niv}showRule();run();window.addEventListener("DOMContentLoaded",showRule);
const tab=p=>{$("tabE").setAttribute("aria-pressed",!p);$("tabP").setAttribute("aria-pressed",p);$("viewE").hidden=p;$("viewP").hidden=!p};
$("tabE").addEventListener("click",()=>tab(false));$("tabP").addEventListener("click",()=>tab(true));
let copieNotee=null;
const parse=t=>{const out=[];(t.toUpperCase().match(/[VNSCLOT]-[A-Z]+(\s*[x×]?\s*\d+)?/g)||[]).forEach(m=>{const c=m.match(/[VNSCLOT]-[A-Z]+/)[0];const k=+(m.match(/\d+/)||[1])[0];if(R[c]){const f=out.find(o=>o.c==c);f?f.k+=k:out.push({c,k})}});/* Ordre : les erreurs les plus fréquentes dans la copie ; à égalité, le poids du marqueur (fréquence et gravité, shared/ponderation.js) */
 const W=(window.PONDERATION&&PONDERATION.marqueurs)||{},poids=c=>W[c]?W[c].frequence+W[c].gravite:0;
 return out.sort((a,b)=>b.k-a.k||poids(b.c)-poids(a.c))};
/* Prérequis forts relevés dans la même copie : on les signale dans la fiche */
const avantDans=(c,list)=>((window.PONDERATION&&PONDERATION.prerequis)||[]).filter(a=>a.vers==c&&a.type=="fort"&&list.some(o=>o.c==a.de)).map(a=>a.de);
$("mkSheet").addEventListener("click",async()=>{
 const list=parse($("codes").value);if(!list.length){$("st2").textContent="Aucun marqueur reconnu. Écrivez par exemple : N-DET 3, V-S 2.";return}
 const b=$("mkSheet");b.disabled=true;let txt="FICHE DE REMÉDIATION\n\n",key="\nCORRIGÉ\n",h=esc(txt),hk=esc(key);const en=x=>`<span${LANGUE.attr(x)}>${esc(x)}</span>`;let n=0;
 for(const {c,k} of list){
  $("st2").textContent=`Préparation de ${c}…`;
  let ex=[];const per=Math.min(6,2+k);
  ex=make(c,$("lv2").value,"mix",per);
  const av=avantDans(c,list),noteAv=av.length?`Revoyez d'abord : ${av.join(", ")} (prérequis).\n`:"";
  txt+=`${c} · ${R[c][0]}${k>1?` (${k} erreurs)`:""}\n${noteAv}Règle : ${R[c][1]}\n`;h+=esc(`${c} · ${R[c][0]}${k>1?` (${k} erreurs)`:""}\n${noteAv}Règle : `)+LANGUE.marquer(R[c][1],esc)+"\n";
  ex.forEach(it=>{n++;h+=`  ${n}. ${it.t=="fix"?"Corrigez : ":""}${en(it.q)}${it.t=="mcq"&&it.o?"  ["+it.o.map(en).join(" / ")+"]":""}\n`;hk+=`${n}. ${en((it.a||[])[0]||"")}${it.w?" ("+LANGUE.marquer(it.w,esc)+")":""}\n`;txt+=`  ${n}. ${it.t=="fix"?"Corrigez : ":""}${it.q}${it.t=="mcq"&&it.o?"  ["+it.o.join(" / ")+"]":""}\n`;key+=`${n}. ${(it.a||[])[0]||""}${it.w?" ("+it.w+")":""}\n`});
  if(!ex.length){txt+="  (Pas d'exercice à ce niveau : point relevant d'un niveau CECRL plus avancé.)\n";h+="  (Pas d'exercice à ce niveau : point relevant d'un niveau CECRL plus avancé.)\n"}
  txt+="\n";h+="\n"}
 $("sheet").innerHTML=h+hk;
 /* Statistiques : erreurs relevées dans une copie (une fois par liste saisie) */
 {const sig=list.map(o=>o.c+o.k).join(",");if(window.STOCK&&STOCK.stats&&sig!==copieNotee){copieNotee=sig;STOCK.stats.noter(list.map(({c,k})=>({s:"copie",m:c,tot:k,n:$("lv2").value})))}}$("cp").disabled=false;$("st2").textContent="Fiche prête. Un nouveau clic tire d'autres phrases.";b.disabled=false});
$("cp").addEventListener("click",async()=>{try{await navigator.clipboard.writeText($("sheet").textContent);$("st2").textContent="Fiche copiée."}catch(e){$("st2").textContent="Copie refusée : sélectionnez le texte à la main."}});
}
