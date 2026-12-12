/* Réglages d'affichage communs à toutes les pages :
   - mode jour / nuit (data-theme="light" ou "dark" sur <html>) ;
   - lecture facilitée pour les élèves dyslexiques ou dysorthographiques (data-lecture="on").
   Chargé dans le <head> de chaque page, avant l'affichage, pour éviter tout clignotement.
   Les choix sont mémorisés (localStorage, ou à défaut le nom de l'onglet) et suivent l'élève de page en page.
   Les boutons sont ajoutés dans la barre de navigation par nav.js. */
(function () {
  var KEY = "ga-affichage";
  function lire() {
    if (window.STOCK) { var w = window.STOCK.get(KEY); return w && typeof w === "object" ? w : {}; }
    var v = null;
    try { v = JSON.parse(localStorage.getItem(KEY) || "null"); } catch (e) {}
    if (!v) { try { var m = /(?:^|;)ga=([^;]*)/.exec(window.name || ""); if (m) v = JSON.parse(decodeURIComponent(m[1])); } catch (e) {} }
    return v && typeof v === "object" ? v : {};
  }
  function ecrire(v) {
    if (window.STOCK) { window.STOCK.set(KEY, v); return; }
    try { localStorage.setItem(KEY, JSON.stringify(v)); } catch (e) {}
    try { window.name = "ga=" + encodeURIComponent(JSON.stringify(v)); } catch (e) {}
  }
  var reglages = lire();
  var root = document.documentElement;
  var sombreSysteme = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)");

  function appliquer() {
    if (reglages.theme === "dark" || reglages.theme === "light") root.setAttribute("data-theme", reglages.theme);
    else root.removeAttribute("data-theme");
    if (reglages.lecture) root.setAttribute("data-lecture", "on"); else root.removeAttribute("data-lecture");
  }
  appliquer();

  var CLAIR = "--bg:#e7e4df;--panel:#fff;--ink:#151311;--mute:#5d5750;--line:#cfcac2;--acc:#b02e17;--on-acc:#fff;--ok:#1d6b3a;--bad:#b42318;--ex:#1b4f8a";
  var SOMBRE = "--bg:#171513;--panel:#221f1c;--ink:#ece8e2;--mute:#a9a199;--line:#3a3531;--acc:#ff8a70;--on-acc:#171513;--ok:#6fcf97;--bad:#ff8a7a;--ex:#9cc8ff";
  var L = ":root[data-lecture=on]";
  var css =
    /* Jour / nuit : le choix de l'élève l'emporte sur le réglage du système */
    ":root{--ex:#1b4f8a}@media (prefers-color-scheme:dark){:root{--ex:#9cc8ff}}" +
    ":root[data-theme=light]{color-scheme:light;" + CLAIR + "}" +
    ":root[data-theme=dark]{color-scheme:dark;" + SOMBRE + "}" +
    /* Lecture facilitée : police très lisible embarquée, lettres plus grandes, interlignes et espacements élargis,
       pas d'italique, fond crème moins éblouissant, lignes plus courtes, texte aligné à gauche */
    "@font-face{font-family:'Atkinson Hyperlegible';font-style:normal;font-weight:400;font-display:swap;src:url(shared/polices/atkinson-hyperlegible-latin-400-normal.woff2) format('woff2')}" +
    "@font-face{font-family:'Atkinson Hyperlegible';font-style:normal;font-weight:700;font-display:swap;src:url(shared/polices/atkinson-hyperlegible-latin-700-normal.woff2) format('woff2')}" +
    L + ":not([data-theme=dark]){--bg:#f3ecd9;--panel:#fdf9ee;--ink:#1e1b17;--line:#d6ccb4}" +
    "@media (prefers-color-scheme:dark){" + L + ":not([data-theme=light]){--bg:#1c1a17;--panel:#262320;--ink:#e9e3d6}}" +
    L + " body{font-family:'Atkinson Hyperlegible',Verdana,Arial,sans-serif;font-size:20px;line-height:1.8;letter-spacing:.05em;word-spacing:.16em;text-align:left;hyphens:none}" +
    L + " body :is(p,li,td,th,dd,dt,label,a,button,select,input,textarea,span,small,b,strong,summary,code,div,.fb,.box,.lv,.hint,.pv):not(h1 *,h2 *,h3 *){font-size:max(1em,18px)}" +
    L + " :is(button,select,input,textarea,.appnav){font-family:inherit;letter-spacing:inherit}" +
    L + " h1,"+L+" h2,"+L+" h3{font-family:inherit;letter-spacing:.02em;line-height:1.3}" +
    L + " h3{font-size:22px}" +
    L + " :is(i,em,cite,.ex,.model,.ex *){font-style:normal}" +
    L + " :is(.ex,i,em,cite){color:var(--ex)}" +
    L + " :is(p,li){margin-bottom:.7em}" +
    L + " :is(p,li,.box,.q){max-width:68ch}" +
    L + " :is(td,th){padding:10px 10px}" +
    L + " u{text-decoration:none;background:color-mix(in srgb,var(--acc) 18%,transparent);border-radius:3px;padding:0 2px}" +
    L + " .appnav{font-family:'Atkinson Hyperlegible',Verdana,Arial,sans-serif;font-size:17px}" +
    /* Boutons d'affichage dans la barre de navigation */
    ".appnav .aff{display:flex;gap:8px;flex-wrap:wrap}" +
    ".appnav .aff button{font:inherit;min-height:36px;padding:0 12px;margin:6px 0;border:2px solid #8a817a;border-radius:18px;background:none;color:#ece8e2;cursor:pointer;font-weight:600}" +
    ".appnav .aff button[aria-pressed=true]{background:#ece8e2;color:#151311;border-color:#ece8e2}" +
    ".appnav .aff button:focus-visible{outline:3px solid #f0a08f;outline-offset:2px}";
  var st = document.createElement("style");
  st.id = "ga-affichage";
  st.textContent = css;
  document.head.appendChild(st);

  function estSombre() {
    if (reglages.theme) return reglages.theme === "dark";
    return !!(sombreSysteme && sombreSysteme.matches);
  }

  /* Utilisé par nav.js pour créer les deux boutons */
  window.AFFICHAGE = {
    boutons: function () {
      var box = document.createElement("span");
      box.className = "aff";
      var lect = document.createElement("button");
      lect.type = "button";
      lect.textContent = "Lecture facilitée";
      lect.title = "Police très lisible, lettres plus grandes, interlignes et espaces élargis, sans italique";
      var nuit = document.createElement("button");
      nuit.type = "button";
      function maj() {
        lect.setAttribute("aria-pressed", reglages.lecture ? "true" : "false");
        var s = estSombre();
        nuit.textContent = s ? "☀ Mode jour" : "☾ Mode nuit";
        nuit.setAttribute("aria-label", s ? "Passer en mode jour" : "Passer en mode nuit");
      }
      lect.addEventListener("click", function () { reglages.lecture = !reglages.lecture; ecrire(reglages); appliquer(); maj(); });
      nuit.addEventListener("click", function () { reglages.theme = estSombre() ? "light" : "dark"; ecrire(reglages); appliquer(); maj(); });
      if (sombreSysteme && sombreSysteme.addEventListener) sombreSysteme.addEventListener("change", maj);
      maj();
      box.appendChild(lect); box.appendChild(nuit);
      return box;
    }
  };
  /* Un réglage changé dans un autre onglet s'applique aussi ici */
  if (window.STOCK) window.STOCK.surChange(function (c) { if (c.indexOf(KEY) >= 0) { reglages = lire(); appliquer(); } });
  window.addEventListener("storage", function (e) { if (e.key === KEY) { reglages = lire(); appliquer(); } });
})();
(function(g){
var FR="le la les des est une un pour avec du au aux et que qui dans sur ce ces ne pas il elle ils elles nous vous je tu mon ma mes son sa ses leur leurs cette sont être avoir fait faire par mais ou où donc ni comme très jamais toujours souvent sauf selon puis encore voir cf ex ici surtout parfois mot-outil sinon aussi même tout tous toute sans entre après avant chez vers quand dont se lui y à de peu sens nom langue anglais anglaise officiel bulletin linguistique musique sujet cod coi attribut adjectif adverbe verbe verbal verbale groupe complément nominal pronom déterminant auxiliaire passif préposition conjonction subordonnée proposition fonction singulier pluriel dénombrable indénombrable prétérit participe présent passé futur conditionnel temps accord orthographe ponctuation majuscule minuscule virgule aucun aucune rien seul seule seulement oui non vrai faux erreur correcte inutile obligatoire mot mots sens ordre genre nombre fautif fautive simples composé suivi suivie suivant devant derrière avoir être aussi alors donc ici voir marqueur domaine calque registre faux-ami faux-amis certaine pronominal soutenu familier deux trois quatre premier première dernier pronoms adjectifs conjonctions adverbes relatifs relatif modaux modal verbes lexicaux lexical sept intransitif transitif direct radicale moyenne impersonnelle exclamative complexe explicative interrogative impérative déclarative passive active proche valeur exemple faute".split(" ");
var S={};FR.forEach(function(w){S[w]=1});
var NOMS=/\b(Léa|Zoé|Chloé|Noé|Hélène|José|Gaëlle|Inès|Loïc|Maël|café|cafés|résumé|naïve|déjà vu|Mégane|Valérie|Amélie|Thérèse|Sébastien|Jérôme)\b/g;
function texte(t){return String(t).replace(/<[^>]+>/g," ").replace(/&[a-z]+;|&#\d+;/g," ")}
function en(t){t=texte(t).replace(NOMS,"").trim();if(/^[A-Z]-[A-Z]+$/.test(t))return false;if(!/[A-Za-z]/.test(t))return false;
 if(/[éèêëàâçùûôîïœÉÈÊÀÇÔ«»]/.test(t))return false;
 var w=t.toLowerCase().match(/[a-zà-ÿ]+(?:['’][a-zà-ÿ]+)?/g)||[];
 for(var i=0;i<w.length;i++){var x=w[i];if(S[x])return false;if(/^(l|d|qu|n|c|j|s|m|t)['’]/.test(x)&&!/^(?:[a-z])['’](?:s|t|ll|re|ve|d|m)$/.test(x))return false}
 return true}
g.LANGUE={en:en,attr:function(t){return en(t)?' lang="en"':''}};
})(typeof window!="undefined"?window:globalThis);
(function(g){var L=g.LANGUE;
L.marquer=function(t,esc){esc=esc||function(s){return String(s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})};
 return String(t==null?"":t).split(/([;:,()«»—]|\.\s|\s\/\s)/).map(function(s,i){if(i%2)return esc(s);var m=s.match(/^(\s*)([\s\S]*?)(\s*)$/);
  var w=(m[2].match(/[A-Za-z'’-]+/g)||[]).length;return w>=2&&/\b(the|a|an|is|are|was|were|you|he|she|it|we|they|our|my|your|his|her|their|its|to|of|in|on|at|have|has|had|do|does|did|will|would|can|could|being|this|that|these|those|who|which|and|not|there|me|him|them|us)\b|['’](s|re|ve|ll|t|m|d)\b/i.test(m[2])&&L.en(m[2])?m[1]+'<span lang="en">'+esc(m[2])+'</span>'+m[3]:esc(s)}).join("")};
})(typeof window!="undefined"?window:globalThis);
(function(){var L=window.LANGUE;if(!L)return;
var FW=/\b(the|a|an|is|are|was|were|you|he|she|it|we|they|our|my|your|his|her|their|its|to|of|in|on|at|have|has|had|do|does|did|will|would|can|could|this|that|and|not|there|for|with)\b|[a-z]['’](s|re|ve|ll|t|m|d)\b/i;
function passe(){var els=document.querySelectorAll("main td,main th,main li,main strong,main b,main i,main em,main span,main p,main dd,main dt,main .q");
 for(var i=0;i<els.length;i++){var e=els[i];if(e.closest("[lang]")!==document.documentElement&&e.closest("[lang]"))continue;
  var t=(e.textContent||"").replace(/\s+/g," ").trim();if(t.split(" ").length<3)continue;
  if(FW.test(t)&&L.en(t))e.setAttribute("lang","en")}}
L.passe=passe;
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",passe);else passe();
})();
