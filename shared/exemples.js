/* Banque d'exemples tirés de vrais livres (Project Gutenberg).
   Données : exemples/<marqueur>.json et exemples/index.json, produits par le build à partir de
   sources-exemples/exemples.csv (seules les phrases validées). Chaque fichier n'est chargé que
   lorsqu'on en a besoin ; le service worker les garde tous pour le hors-ligne.
   - EXEMPLES.charger(code) → Promise de la liste des exemples du marqueur
   - EXEMPLES.index()       → Promise de {code: nombre d'exemples}
   - EXEMPLES.html(ex, opts)→ la phrase avec la cible surlignée (opts.masquer : cible cachée, à découvrir)
   - EXEMPLES.bloc(art, code) ajoute « Dans les textes » à une fiche de marqueurs.html */
(function () {
  var cache = {};
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function json(url) {
    if (!cache[url]) cache[url] = fetch(url).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .catch(function (e) { delete cache[url]; throw e; });
    return cache[url];
  }
  function charger(code) { return json("exemples/" + String(code).toLowerCase().replace(/[^a-z-]/g, "") + ".json"); }
  function index() { return json("exemples/index.json"); }

  /* Surligne chaque morceau de la cible, dans l'ordre où il apparaît dans la phrase. */
  function html(ex, opts) {
    opts = opts || {};
    var p = ex.phrase, out = "", pos = 0;
    (ex.cible || []).forEach(function (m) {
      var i = p.indexOf(m, pos); if (i < 0) return;
      out += esc(p.slice(pos, i));
      out += opts.masquer
        ? '<button type="button" class="ex-trou" aria-label="Afficher la partie cachée" data-texte="' + esc(m) + '">' + "_".repeat(Math.min(Math.max(m.length, 4), 18)) + "</button>"
        : '<mark class="ex-cible">' + esc(m) + "</mark>";
      pos = i + m.length;
    });
    return '<span lang="en">' + out + esc(p.slice(pos)) + "</span>";
  }
  function source(ex) {
    var t = "<i lang=\"en\">" + esc(ex.titre) + "</i>, " + esc(ex.auteur);
    if (ex.gutenberg) t = '<a href="https://www.gutenberg.org/ebooks/' + Number(ex.gutenberg) + '" target="_blank" rel="noopener">' + t + "</a>";
    return t;
  }
  function carte(ex, opts) {
    return '<li class="ex-item"><p class="ex-phrase">' + html(ex, opts) + "</p>" +
      '<p class="ex-meta"><span class="ex-niv">' + esc(ex.niveau) + "</span> " + source(ex) + "</p>" +
      (ex.note ? '<p class="ex-note"' + (opts && opts.masquer ? " hidden" : "") + ">" + esc(ex.note) + "</p>" : "") + "</li>";
  }
  var css = document.createElement("style");
  css.textContent =
    ".ex-liste{list-style:none;margin:10px 0;padding:0}" +
    ".ex-item{border-top:1px solid var(--line);padding:12px 0}.ex-item:first-child{border-top:0}" +
    ".ex-phrase{margin:0;font-size:18px}" +
    ".ex-cible{background:none;color:inherit;font-weight:700;border-bottom:3px solid var(--acc)}" +
    ".ex-trou{all:unset;cursor:pointer;color:var(--acc);font-weight:700;letter-spacing:1px;border-bottom:2px dashed var(--acc)}" +
    ".ex-trou:focus-visible{outline:3px solid var(--acc);outline-offset:2px}" +
    ".ex-meta,.ex-note{margin:4px 0 0;font-size:14px;color:var(--mute)}" +
    ".ex-niv{display:inline-block;font-weight:700;color:var(--ink);border:1px solid var(--line);border-radius:4px;padding:0 6px;margin-right:4px}";
  document.head.appendChild(css);

  /* Un clic sur un trou le remplace par le texte caché. */
  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest(".ex-trou"); if (!b) return;
    var m = document.createElement("mark"); m.className = "ex-cible"; m.textContent = b.getAttribute("data-texte");
    var item = b.closest(".ex-item");
    b.replaceWith(m);
    /* La note donne souvent la réponse : elle s'affiche quand tous les trous de la phrase sont découverts. */
    if (item && !item.querySelector(".ex-trou")) { var n = item.querySelector(".ex-note"); if (n) n.hidden = false; }
  });

  function melanger(t) { t = t.slice(); for (var i = t.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), x = t[i]; t[i] = t[j]; t[j] = x; } return t; }

  function bloc(art, code) {
    if (!art || !code || art.querySelector(".ex-bloc")) return;
    charger(code).then(function (liste) {
      if (!liste.length || art.querySelector(".ex-bloc")) return;
      var s = document.createElement("section"); s.className = "s ex-bloc";
      s.innerHTML = "<h3>Dans les textes</h3><p class=\"hint\">Des phrases tirées de romans en anglais qui emploient correctement ce point.</p>" +
        '<ul class="ex-liste">' + melanger(liste).slice(0, 4).map(function (ex) { return carte(ex); }).join("") + "</ul>" +
        '<p><a href="exemples.html#' + encodeURIComponent(code) + '">Voir les ' + liste.length + " exemple" + (liste.length > 1 ? "s" : "") + " de ce marqueur</a></p>";
      art.appendChild(s);
    }).catch(function () { /* hors ligne sans cache, ou pas encore de banque : la fiche reste telle quelle */ });
  }

  window.EXEMPLES = { charger: charger, index: index, html: html, carte: carte, bloc: bloc, esc: esc };
})();
