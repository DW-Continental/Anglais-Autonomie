/* Mon carnet (carnet.html) : trois missions en cours au plus, cinq étapes chacune. Contenu des missions : shared/missions.js. */
(function () {
  var box = document.getElementById("carnet"), esc = OUTILS.esc, S = SUIVI, AVIS = ["Pas encore", "Avec aide", "Seul"];
  function mission(id) { return MISSIONS.liste.filter(function (m) { return m.id === id; })[0]; }
  function etape(m, x) {
    var l = APP.leconPour(m.code), nom = S.nom(m.code);
    return [["Je me situe.", "Qu'est-ce que je sais déjà faire ?"],
      ["Je comprends.", 'Leçon conseillée : <a href="' + esc(l.href) + '">' + esc(nom.charAt(0).toLowerCase() + nom.slice(1)) + "</a>."],
      ["Je m'entraîne.", '<a href="atelier.html#' + m.code + '">Une série sur le même point</a>.'],
      ["Je m'en sers pour de vrai.", esc(m.consigne)],
      ["Je fais le point.", x.a === null ? "Comment avez-vous réussi ?" : x.a === 2 ? "Noté. Montrez votre travail à votre professeur pour le faire confirmer." : "Noté. Vous pourrez refaire cette mission plus tard."]][x.e];
  }
  function rendre() {
    if (!STOCK.profils.actif()) { box.innerHTML = '<p class="carte-simple">Votre carnet est rangé dans votre profil. <a href="profil.html?retour=carnet.html">Créer ou choisir mon profil</a></p>'; return; }
    var c = S.carnet();
    box.innerHTML = c.actives.map(function (x, i) {
      var m = mission(x.id), t = etape(m, x);
      return '<section class="mission" style="--m:' + MISSIONS.activites[m.verbe] + '" data-i="' + i + '"><div class="mission-b">' + esc(m.verbe) + '</div><div class="mission-c"><h2 tabindex="-1">' + esc(m.titre) + "</h2>" +
        '<div class="pas" role="img" aria-label="Étape ' + (x.e + 1) + ' sur 5">' + [0, 1, 2, 3, 4].map(function (k) { return '<span class="' + (k <= x.e ? "fait" : "") + '"></span>'; }).join("") + "</div>" +
        '<p aria-live="polite"><strong>' + t[0] + "</strong> " + t[1] + "</p>" +
        (x.e < 4 ? '<button type="button" class="contour" data-a="suite">C\'est fait, étape suivante</button>'
          : '<div class="avis" role="group" aria-label="Comment avez-vous réussi ?">' + AVIS.map(function (n, k) { return '<button type="button" class="contour" data-avis="' + k + '" aria-pressed="' + (x.a === k) + '">' + n + "</button>"; }).join("") + "</div>" +
            (x.a === null ? "" : '<button type="button" class="contour plein" data-a="ranger">' + (x.a ? "Terminer cette mission" : "Ranger cette mission") + "</button>")) +
        '<div class="mission-bas">' + (x.e ? '<button type="button" class="second" data-a="retour">Étape précédente</button>' : '<button type="button" class="second" data-a="retirer">Retirer cette mission</button>') + "</div></div></section>";
    }).join("") + (c.actives.length < 3 ? '<section class="ajouter"><h2 tabindex="-1">Ajouter une mission</h2><div class="choix-m">' + MISSIONS.liste.filter(function (m) { return !c.actives.some(function (x) { return x.id === m.id; }); }).map(function (m) {
      return '<button type="button" data-id="' + esc(m.id) + '" style="--m:' + MISSIONS.activites[m.verbe] + '"><strong>' + esc(m.verbe) + "</strong><span>" + esc(m.titre) + "</span></button>"; }).join("") + "</div></section>" : '<p class="note">Trois missions en cours au plus : terminez-en une pour en ajouter une autre.</p>');
  }
  box.addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b) return;
    var c = S.carnet(), sec = b.closest(".mission"), i = sec ? +sec.dataset.i : -1, x = c.actives[i], cible = null;
    if (b.dataset.id) { c.actives.push({ id: b.dataset.id, e: 0, a: null }); i = c.actives.length - 1; }
    else if (!x) return rendre();
    else if (b.dataset.avis) { x.a = +b.dataset.avis; cible = '[data-avis="' + x.a + '"]'; }
    else if (b.dataset.a === "suite") { x.e++; cible = "[data-a=suite], [data-avis]"; }
    else if (b.dataset.a === "retour") { x.e--; x.a = null; cible = "[data-a=suite]"; }
    else {
      /* Une mission « pas encore » réussie n'entre pas dans les missions terminées du bilan */
      if (b.dataset.a === "ranger" && x.a) c.finies.push({ id: x.id, a: x.a, t: Date.now() });
      c.actives.splice(i, 1); i = -1;
    }
    S.ecrireCarnet(c); rendre();
    var s = i >= 0 ? box.querySelector('.mission[data-i="' + i + '"]') : box.querySelector(".ajouter");
    var f = s && s.querySelector(cible || "h2"); if (f) f.focus();
  });
  rendre();
  STOCK.surChange(rendre);
})();
