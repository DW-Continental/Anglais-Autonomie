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

  var CLAIR = "--bg:#e7e4df;--panel:#fff;--ink:#151311;--mute:#5d5750;--line:#cfcac2;--acc:#c8371e;--ok:#1d6b3a;--bad:#b42318;--ex:#1b4f8a";
  var SOMBRE = "--bg:#171513;--panel:#221f1c;--ink:#ece8e2;--mute:#a9a199;--line:#3a3531;--acc:#e0573c;--ok:#6fcf97;--bad:#ff8a7a;--ex:#9cc8ff";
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
