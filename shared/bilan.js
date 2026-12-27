/* Mon bilan (bilan.html) : ce qui a changé dans les copies, ce qui résiste, missions terminées, test de grammaire.
   Les nombres d'erreurs viennent de la fiche personnalisée de l'atelier ; les phrases sont notées ici par l'élève, s'il le veut. */
(function () {
  var box = document.getElementById("bilan"), esc = OUTILS.esc, S = SUIVI, message = "";
  function mois(t) { return new Date(t).toLocaleDateString("fr-FR", { month: "long" }); }
  function de(m) { return (/^[aeo]/.test(m) ? "d'" : "de ") + m; }
  function pl(n, s) { return n + " " + s + (n > 1 ? "s" : ""); }
  function periode(j) {
    if (!j.length) return "Mon bilan";
    var a = mois(j[0].t), b = mois(Date.now()), ans = new Date(j[0].t).getFullYear() !== new Date().getFullYear();
    if (a === b && !ans) return "Mon bilan " + de(b);
    var d = ans ? a + " " + new Date(j[0].t).getFullYear() : a; d = de(d);
    return d.charAt(0).toUpperCase() + d.slice(1) + " à " + b + (ans ? " " + new Date().getFullYear() : "");
  }
  function barree(p) { return '<span class="avant" lang="en">' + S.differences(p.avant, p.apres).map(function (d) { return d[1] ? "<s>" + esc(d[0]) + "</s>" : esc(d[0]); }).join(" ") + "</span>"; }
  function rendre() {
    if (!STOCK.profils.actif()) { box.innerHTML = '<p class="carte-simple">Votre bilan est rangé dans votre profil. <a href="profil.html?retour=bilan.html">Créer ou choisir mon profil</a></p>'; return; }
    var j = S.journal(), ev = S.evolution(j), ph = S.phrases(), c = S.carnet(), h = "";
    document.getElementById("periode").textContent = periode(j);
    var der = function (m) { return ph.filter(function (p) { return p.m === m; }).slice(-1)[0]; };

    /* Copies : d'abord les points en progrès, puis les autres phrases notées */
    var lignes = ev.progres.slice(0, 5).map(function (x) {
      return { m: x.m, p: der(x.m), t: pl(x.avant, "erreur") + " en " + mois(x.tAvant) + ", " + (x.apres ? (x.apres === 1 ? "une" : x.apres) : "aucune") + " en " + mois(x.tApres) + "." };
    });
    ph.slice().reverse().forEach(function (p) { if (lignes.length < 8 && !lignes.some(function (l) { return l.p === p; }) && !(ev.resiste && ev.resiste.m === p.m && der(p.m) === p)) lignes.push({ m: p.m, p: p, t: "Notée le " + new Date(p.t).toLocaleDateString("fr-FR", { day: "numeric", month: "long" }) + "." }); });
    h += '<section class="carte-b"><h2>Ce qui a changé dans vos copies</h2>' + (lignes.length ? lignes.map(function (l) {
      return '<div class="change"><span class="change-n">' + esc(S.nom(l.m)) + "</span>" + (l.p ? barree(l.p) + '<strong class="apres" lang="en">' + esc(l.p.apres) + "</strong>" : "") + "<span>" + l.t + "</span>" +
        (l.p ? '<button type="button" class="second" data-oter="' + ph.indexOf(l.p) + '">Retirer cette phrase</button>' : "") + "</div>"; }).join("")
      : '<p>Rien à comparer pour l\'instant. Après chaque copie, saisissez les codes de votre professeur dans <a href="atelier.html">S\'entraîner</a>, onglet « Fiche personnalisée » : l\'évolution s\'affichera ici.</p>') +
      '<details id="ajout"' + (message ? " open" : "") + '><summary>Ajouter une phrase de ma copie</summary><form id="fPhrase"><label>Le point<select name="m">' + FAMILLES.map(function (f) { return '<optgroup label="' + esc(f.nom) + '">' + f.points.map(function (p) { return '<option value="' + p[0] + '">' + esc(p[1]) + " (" + p[0] + ")</option>"; }).join("") + "</optgroup>"; }).join("") +
      '</select></label><label>Ma phrase, avec l\'erreur<input name="avant" lang="en" maxlength="200" required autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="My brother play football."></label><label>La phrase corrigée<input name="apres" lang="en" maxlength="200" required autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="My brother plays football."></label>' +
      '<button type="submit" class="grand">Garder cette phrase</button><p class="note">Facultatif. Elle reste dans votre profil, dans ce navigateur. N\'y mettez ni nom ni information personnelle.</p><p role="status">' + esc(message) + "</p></form></details></section>";

    if (ev.resiste) {
      var r = ev.resiste, p = der(r.m);
      h += '<section class="carte-b sombre"><h2>Ce qui résiste encore</h2>' + (p ? '<span class="grande-p" lang="en">' + esc(p.apres) + "</span>" : "") + "<span><strong>" + esc(S.nom(r.m)) + "</strong> : l'erreur est encore dans vos " + (["", "", "deux", "trois", "quatre", "cinq", "six"][r.suite] || r.suite) + ' dernières copies.</span><a class="grand" href="mes-acquis.html#' + r.m + '">Travailler ce point</a></section>';
    }
    h += '<section class="carte-b"><h2>Mes missions terminées</h2>' + Object.keys(MISSIONS.activites).map(function (v) {
      var n = c.finies.filter(function (f) { return MISSIONS.liste.some(function (m) { return m.id === f.id && m.verbe === v; }); }).length, k = "";
      for (var i = 0; i < Math.min(n, 12); i++) k += "<i></i>";
      return '<div class="mission-l" style="--m:' + MISSIONS.activites[v] + '"><strong>' + v + "</strong>" + (n ? '<span class="jetons" role="img" aria-label="' + pl(n, "mission") + '">' + k + "</span>" : "<span>pas encore essayé</span>") + "</div>"; }).join("") + "</section>";
    var tests = j.filter(function (e) { return e.s === "test"; }), niv = function (e) { return esc(e.n || e.niv || ""); };
    h += '<section class="carte-b"><h2>Mon test de grammaire</h2>' + (tests.length ? '<div class="niveaux-b">' + (tests.length > 1 ? "<span>" + niv(tests[0]) + '</span><svg role="img" aria-label="puis" width="30" height="14" viewBox="0 0 30 14" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M1 7h27M22 1l6 6-6 6"></path></svg>' : "") + "<strong>" + niv(tests[tests.length - 1]) + "</strong></div>" : '<p><a href="diagnostic.html">Passer le test diagnostic</a></p>') +
      "<span>Ce test ne porte que sur la grammaire à l'écrit, pas sur tout votre anglais.</span></section>";
    var se = j.filter(function (e) { return S.estSerie(e) || (e.s === "acquis" && e.tot > 0); }), js = {};
    se.forEach(function (e) { js[new Date(e.t).toDateString()] = 1; });
    h += "<details><summary>Voir l'historique détaillé</summary><p>" + pl(se.reduce(function (n, e) { return n + e.tot; }, 0), "question") + " en " + pl(se.length, "série") + ", sur " + pl(Object.keys(js).length, "jour") + '. <a href="stats.html">Mes statistiques</a></p></details>';
    box.innerHTML = h; message = "";
  }
  box.addEventListener("submit", function (e) {
    e.preventDefault();
    var f = e.target, net = function (s) { return s.replace(/\s+/g, " ").trim(); }, a = net(f.avant.value), b = net(f.apres.value);
    if (!a || !b || a === b) { f.querySelector("[role=status]").textContent = "Écrivez deux phrases différentes : la vôtre, puis la phrase corrigée."; return; }
    message = S.ecrirePhrases(S.phrases().concat([{ t: Date.now(), m: f.m.value, avant: a, apres: b }])) ? "Phrase gardée." : "La phrase n'a pas pu être enregistrée.";
    rendre(); box.querySelector("#ajout summary").focus();
  });
  box.addEventListener("click", function (e) {
    var b = e.target.closest("[data-oter]"); if (!b) return;
    var l = S.phrases(); l.splice(+b.dataset.oter, 1); S.ecrirePhrases(l); rendre(); box.querySelector("#ajout summary").focus();
  });
  rendre();
  STOCK.surChange(function () { if (!box.contains(document.activeElement) || document.activeElement.form == null) rendre(); });
})();
