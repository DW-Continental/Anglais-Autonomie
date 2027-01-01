/* Recherche instantanée d'une leçon (accueil et lecons.html) : code (V-S, VS, DET), titre ou domaine.
   Champ #cherche, résultats dans #resultats. Charger après shared/registre.js, shared/outils.js et shared/familles.js. */
{
const esc=OUTILS.esc,$=id=>document.getElementById(id);
const DOM=[["V","Domaine verbal"],["N","Domaine nominal"],["S","Syntaxe"],["C","Phrase complexe"],["L","Lexique"],["O","Orthographe"],["T","Texte"]];
const sansAccent=s=>String(s).normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
/* Noms simples des points (« Passif », « Prétérit ») : cherchés aussi, en plus du titre de la leçon */
const simple={};FAMILLES.forEach(f=>f.points.forEach(p=>{simple[p[0]]=(p[1]+" "+p[2]).replace(/\u00ad/g,"")}));
const index=APP.lecons.map(l=>({l,code:sansAccent(l.code).replace(/-/g,""),txt:sansAccent(l.code+" "+l.titre+" "+(simple[l.code]||"")+" "+(DOM.find(([k])=>k===l.code[0])||["",""])[1])}));
function chercher(){
  const q=sansAccent($("cherche").value).trim(),box=$("resultats");
  if(!q){box.innerHTML="";return}
  const qc=q.replace(/[\s-]/g,""),mots=q.split(/[\s,;]+/).filter(Boolean);
  const res=index.map(x=>{let s=0;if(x.code===qc)s=100;else if(x.code.endsWith(qc)||x.code.startsWith(qc))s=50;
    if(mots.every(m=>x.txt.includes(m)))s+=10;return [s,x.l]}).filter(r=>r[0]>0).sort((a,b)=>b[0]-a[0]).slice(0,6);
  const P=window.PROGRESSION;
  box.innerHTML=res.length?res.map(([,l])=>{const ferme=P&&!P.consultation()&&!P.ouvert(l.code);
    return `<li><a href="${esc(l.href)}"><span class="code">${esc(l.code)}</span> ${esc(l.titre)} <span class="note">${esc(l.niveau)}${ferme?" · "+OUTILS.icone("cadenas","verrouillé")+" "+esc(P.fait()?"niveau "+P.niveauDe(l.code):"après le test"):""}</span></a></li>`}).join("")
    :`<li class="note">Aucune leçon ne correspond. Essayez un code (V-T, N-DET) ou consultez <a href="regles.html">toutes les règles</a>.</li>`;
}
$("cherche").addEventListener("input",chercher);
$("cherche").addEventListener("keydown",e=>{if(e.key==="Enter"){const a=$("resultats").querySelector("a[href]");if(a){e.preventDefault();a.click()}}});
}
