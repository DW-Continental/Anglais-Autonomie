/* Rappel : quelques questions posées une par une sur l'accueil, pour vérifier qu'un point est resté.
   RAPPEL.questions(code, nombre, niveau) → exercices de l'atelier corrigés sans ambiguïté (pas de réécriture libre) ;
   RAPPEL.possible(code) → l'atelier a-t-il cinq questions pour ce point ? (sinon : les questions de la leçon) ;
   RAPPEL.lancer(boite, liste, fin) → liste : [{code, it}] ; fin(resultats) reçoit [{code, it, ok}].
   S'appuie sur atelier-generateurs.js et correction.js. */
(function () {
  var esc = OUTILS.esc, PAL = ["A1", "A2", "B1", "B2", "C1"];
  function niveaux(depart) {
    var haut = (window.PROGRESSION && PROGRESSION.niveauTravail()) || "C1", d = STOCK.get("ga-diagnostic");
    var i = PAL.indexOf(depart || (d && d.palierAtteint)), h = PAL.indexOf(haut);
    if (i < 0) i = 0;
    return PAL.slice(Math.min(i, h), h + 1);
  }
  function questions(code, n) {
    var l = [];
    niveaux().some(function (niv) {
      l = ATELIER.make(code, niv, "mcq", n * 3).filter(function (it) { return !it.open; });
      l = l.filter(function (it) { return it.t === "mcq"; }).concat(l.filter(function (it) { return it.t !== "mcq"; })).slice(0, n);
      l.forEach(function (it) { it.niv = niv; });
      return l.length >= n;
    });
    return l;
  }
  function possible(code) { return questions(code, 5).length >= 5; }

  function lancer(boite, liste, fin) {
    var i = 0, res = [];
    function poser() {
      var x = liste[i], it = x.it, choix = null;
      boite.innerHTML = '<form class="rappel"><p class="rappel-n">Question ' + (i + 1) + " sur " + liste.length + '</p><p class="rappel-q" id="rappelQ">' + (it.t === "fix" ? "Corrigez : " : "") +
        "<span" + LANGUE.attr(it.q) + ">" + esc(it.q) + "</span></p>" +
        (it.t === "mcq" ? '<div class="opts" role="group" aria-labelledby="rappelQ">' + it.o.map(function (o) { return '<button type="button" aria-pressed="false"' + LANGUE.attr(o) + ' data-v="' + esc(o) + '">' + esc(o) + "</button>"; }).join("") + "</div>"
          : '<input lang="en" aria-labelledby="rappelQ" autocomplete="off" autocapitalize="off" spellcheck="false">') +
        '<div class="fb" role="status"></div><button type="submit" class="grand" disabled>Valider</button></form>';
      var f = boite.querySelector("form"), ok = f.querySelector("[type=submit]"), champ = f.querySelector("input"), fait = false;
      f.addEventListener("click", function (e) {
        var b = e.target.closest(".opts button"); if (!b || fait) return;
        f.querySelectorAll(".opts button").forEach(function (o) { o.classList.toggle("sel", o === b); o.setAttribute("aria-pressed", o === b); });
        choix = b.dataset.v; ok.disabled = false;
      });
      if (champ) champ.addEventListener("input", function () { ok.disabled = !champ.value.trim(); });
      f.addEventListener("submit", function (e) {
        e.preventDefault();
        if (fait) { i++; if (i < liste.length) poser(); else fin(res); return; }
        var v = champ ? champ.value : choix; if (!v || !v.trim()) return;
        var j = champ ? CORRECTION.juger(it, v, x.code) : { verdict: it.a.indexOf(v) >= 0 ? "ok" : "bad" }, juste = j.verdict !== "bad";
        var modele = '<span lang="en">' + esc(j.modele || it.a[0]) + "</span>";
        fait = true; res.push({ code: x.code, it: it, ok: juste });
        f.querySelectorAll(".opts button, input").forEach(function (o) { o.disabled = true; });
        f.querySelector(".fb").innerHTML = (juste ? '<span class="ok">Juste.</span> ' + (j.verdict === "ok" && j.comment !== "ailleurs" ? "" : "Forme de référence : " + modele + ". ")
          : '<span class="bad">À revoir.</span> Réponse : ' + modele + ". ") + LANGUE.marquer(it.w || "", esc);
        ok.textContent = i + 1 < liste.length ? "Question suivante" : "Voir le résultat"; ok.focus();
      });
      if (champ) champ.focus(); else { var q = f.querySelector(".rappel-q"); q.tabIndex = -1; q.focus(); }
    }
    poser();
  }
  window.RAPPEL = { questions: questions, possible: possible, lancer: lancer };
})();
