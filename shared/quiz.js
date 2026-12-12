/* Questions d'auto-vérification réutilisables.
   Dans une page : <div class="quiz" data-q="nom"></div> et window.QUIZ = { nom: [[question, [options], bonne réponse, explication], ...] } */
(function () {
  var shuf = function (a) { return a.slice().sort(function () { return Math.random() - .5; }); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  function build(box, list) {
    box._list = list;
    box.innerHTML = "<h3>Vérifiez vos acquis</h3>" + list.map(function (x, i) {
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
    }
    if (e.target.closest(".rst")) build(q, q._list);
  });
  window.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll(".quiz[data-q]").forEach(function (q) { var l = (window.QUIZ || {})[q.dataset.q]; if (l) build(q, l); });
  });
})();
