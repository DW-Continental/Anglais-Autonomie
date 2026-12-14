/* Questions d'auto-vérification réutilisables (leçons, fiches de marqueurs, « Vérifier mes acquis »).
   Format d'une question : [question, [options], bonne réponse, explication].
   - Leçons et fiches : <div class="quiz" data-q="nom"></div> et window.QUIZ = { nom: [questions…] } ;
     QUIZ_RENDRE(racine) construit les questionnaires présents.
   - Autres pages : QUIZ_UI.construire(boite, questions, { titre, stat }) ; stat = l'entrée à noter dans
     les statistiques à la première correction (par défaut : la leçon ou la fiche et son marqueur).
   Un seul gestionnaire de clics sert toutes les boîtes .quiz de la page. Charger après shared/outils.js. */
(function () {
  var esc = OUTILS.esc, shuf = OUTILS.melanger;
  /* Marqueur d'un questionnaire : data-q (« V-S »), sinon la leçon ou la fiche qui le contient */
  function marqueur(q) {
    if (/^[A-Z]-[A-Z]+$/.test(q.dataset.q || "")) return q.dataset.q;
    var m = /^lecon-([a-z])-([a-z]+)\.html$/.exec(location.pathname.split("/").pop() || "");
    if (m) return (m[1] + "-" + m[2]).toUpperCase();
    var art = q.closest("[id^=mk-]");
    return art ? art.id.slice(3) : null;
  }
  function source() { return /^lecon-/.test(location.pathname.split("/").pop() || "") ? "lecon" : "fiche"; }
  function stats() { return window.STOCK && window.STOCK.stats; }
  function build(box, list, opts) {
    opts = opts || box._opts || {};
    box._list = list; box._note = false; box._opts = opts;
    box.innerHTML = "<h3>" + esc(opts.titre || "Vérifiez vos acquis") + "</h3>" + list.map(function (x, i) {
      return '<div class="item" data-i="' + i + '"><div class="q"><span class="n">' + (i + 1) + ".</span><span" + LANGUE.attr(x[0]) + ">" + x[0] + "</span>" + '</div><div class="opts">' +
        shuf(x[1]).map(function (o) { return '<button type="button" aria-pressed="false"' + LANGUE.attr(o) + ' data-v="' + esc(o) + '">' + o + "</button>"; }).join("") +
        '</div><div class="fb" aria-live="polite"></div></div>';
    }).join("") + '<div class="bar"><button type="button" class="chk">Vérifier</button><button type="button" class="ghost rst">Recommencer</button><span class="score" aria-live="polite"></span></div>';
  }
  document.addEventListener("click", function (e) {
    var b = e.target.closest(".quiz .opts button");
    if (b) { b.parentElement.querySelectorAll("button").forEach(function (x) { x.classList.remove("sel"); x.setAttribute("aria-pressed", "false"); }); b.classList.add("sel"); b.setAttribute("aria-pressed", "true"); return; }
    var q = e.target.closest(".quiz"); if (!q || !q._list) return;
    if (e.target.closest(".chk")) {
      var ok = 0;
      q.querySelectorAll(".item").forEach(function (it) {
        var x = q._list[+it.dataset.i], s = it.querySelector(".sel"), good = s && s.dataset.v === x[2];
        if (good) ok++;
        it.querySelector(".fb").innerHTML = (good ? '<span class="ok">Juste.</span> ' : '<span class="bad">' + (s ? "À revoir." : "Pas de réponse.") + "</span> Réponse : <span" + LANGUE.attr(x[2]) + ">" + x[2] + "</span>. ") + "<span" + LANGUE.attr(x[3]) + ">" + x[3] + "</span>";
      });
      q.querySelector(".score").textContent = ok + " / " + q._list.length;
      /* Statistiques : une série compte une fois, à la première correction, sur les questions répondues */
      var rep = q.querySelectorAll(".opts .sel").length;
      if (!q._note && stats() && rep) {
        q._note = true;
        var st = q._opts && q._opts.stat ? q._opts.stat : { s: source(), m: marqueur(q) };
        stats().noter(Object.assign({}, st, { ok: ok, tot: rep }));
      }
    }
    if (e.target.closest(".rst")) build(q, q._list);
  });
  window.QUIZ_UI = { construire: build };
  /* Construit les questionnaires présents dans racine (toute la page par défaut) ;
     appelé aussi après le chargement d'un contenu (fiches de marqueurs). */
  window.QUIZ_RENDRE = function (racine) {
    (racine || document).querySelectorAll(".quiz[data-q]").forEach(function (q) { var l = (window.QUIZ || {})[q.dataset.q]; if (l && !q._list) { build(q, l); if (stats() && marqueur(q)) stats().noter({ s: "vue", m: marqueur(q), k: source() }); } });
  };
  window.addEventListener("DOMContentLoaded", function () { window.QUIZ_RENDRE(); });
})();
