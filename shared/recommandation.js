/* Leçons conseillées et prérequis, à partir de l'organisation pondérée (shared/ponderation.js).
   priorité = besoin × (a × fréquence + b × gravité + c × écart de niveau), coefficients et besoins dans
   PONDERATION.formule ; un marqueur dont un prérequis fort reste à travailler passe après lui.
   Tout se calcule dans le navigateur, rien n'est transmis.
   - RECO.classer(entree) : cœur du calcul, sans page ni stockage (testé par sources-test/test_ponderation.js) ;
   - RECO.pourDiagnostic(resultat) : classement pour un résultat du test et les copies du profil actif ;
   - RECO.prerequis(code) / RECO.suites(code) : arêtes du graphe autour d'un marqueur.
   Sur une page de leçon, affiche les prérequis ; sur l'accueil, les trois leçons conseillées (#reco). */
(function (G) {
  var P = G.PONDERATION || { formule: { coefficients: {}, besoin: {} }, marqueurs: {}, prerequis: [] };
  var F = P.formule, K = F.coefficients, B = F.besoin;
  var PAL = ["A1", "A2", "B1", "B2", "C1"];
  var arrondi = function (x) { return Math.round(x * 1000) / 1000; };

  function prerequis(code, type) { return P.prerequis.filter(function (a) { return a.vers === code && (!type || a.type === type); }); }
  function suites(code, type) { return P.prerequis.filter(function (a) { return a.de === code && (!type || a.type === type); }); }

  /* entree : { codes: [..], niv: {code: index du niveau d'entrée}, travail: index du niveau de travail,
     ouvert: function(code), diag: {code: {statut, ok, total}}, copies: {code: nombre d'erreurs} } */
  function classer(e) {
    var copies = e.copies || {}, maxCopie = 0;
    Object.keys(copies).forEach(function (c) { maxCopie = Math.max(maxCopie, copies[c]); });
    var R = {};
    e.codes.forEach(function (c) {
      if (e.ouvert && !e.ouvert(c)) return;
      var w = P.marqueurs[c] || { frequence: 0.5, gravite: 0.5 }, d = (e.diag || {})[c], n = copies[c] || 0, raisons = [];
      /* « partiel » (juste aux paliers passés, pas testé au-dessus) : besoin d'un marqueur non évalué */
      var besoin = d ? (B[d.statut] !== undefined ? B[d.statut] : B.non_evalue) : B.non_evalue;
      if (d && d.statut === "travailler") raisons.push("à travailler d'après le test (" + d.ok + " / " + d.total + ")");
      else if (d && d.statut === "consolider") raisons.push("à consolider d'après le test (" + d.ok + " / " + d.total + ")");
      else if (d && d.statut === "partiel") raisons.push("juste aux paliers passés du test, pas encore évalué au-dessus");
      else if (!d && !n) raisons.push("pas encore évalué");
      if (n) { besoin = Math.max(besoin, Math.min(1, B.copie_base + B.copie_par_erreur * n)); raisons.push("relevé " + n + " fois dans vos copies"); }
      var freq = maxCopie ? (1 - F.part_copies) * w.frequence + F.part_copies * (n / maxCopie) : w.frequence;
      var ecart = Math.max(0, Math.min(1, ((e.travail || 0) - (e.niv[c] || 0)) / 4));
      if (w.frequence >= 0.7) raisons.push("erreur fréquente chez les francophones");
      if (w.gravite >= 0.7) raisons.push("erreur qui peut changer le sens");
      if (ecart >= 0.5 && besoin >= 0.5) raisons.push("point de base (niveau " + PAL[e.niv[c] || 0] + ")");
      R[c] = { code: c, besoin: besoin, poids: arrondi(K.frequence * freq + K.gravite * w.gravite + K.ecart_niveau * ecart),
               priorite: 0, raisons: raisons, avant: [], apres: [] };
      R[c].priorite = arrondi(besoin * R[c].poids);
    });
    /* Prérequis forts : le prérequis qui reste à travailler passe avant (même priorité au moins, d'un cheveu devant).
       Le graphe est sans cycle (contrôlé au build) : quelques passes suffisent à propager. */
    for (var passe = 0; passe < 5; passe++) {
      P.prerequis.forEach(function (a) {
        var de = R[a.de], vers = R[a.vers];
        if (a.type !== "fort" || !de || !vers || de.besoin < F.seuil_prerequis || vers.besoin <= 0) return;
        if (de.priorite <= vers.priorite) de.priorite = arrondi(vers.priorite + 0.001);
        if (de.avant.indexOf(a.vers) < 0) de.avant.push(a.vers);
        if (vers.apres.indexOf(a.de) < 0) vers.apres.push(a.de);
      });
    }
    return Object.keys(R).map(function (c) {
      var x = R[c];
      if (x.avant.length) x.raisons.push("à revoir avant " + x.avant.join(", "));
      if (x.apres.length) x.raisons.push("à aborder après " + x.apres.join(", "));
      return x;
    }).filter(function (x) { return x.priorite > 0; })
      .sort(function (a, b) { return b.priorite - a.priorite || b.poids - a.poids || (a.code < b.code ? -1 : 1); });
  }

  /* Nombre d'erreurs relevées par marqueur dans les copies du profil actif (fiche personnalisée de l'atelier) */
  function copiesDuProfil() {
    var res = {};
    var j = G.STOCK && G.STOCK.stats ? G.STOCK.stats.journal() : [];
    j.forEach(function (e) { if (e.s === "copie" && e.m) res[e.m] = (res[e.m] || 0) + (e.tot || 1); });
    return res;
  }
  function codes() { return G.APP && G.APP.lecons ? G.APP.lecons.map(function (l) { return l.code; }) : Object.keys(P.marqueurs); }
  function niveaux() {
    var niv = {};
    codes().forEach(function (c) {
      var l = G.APP && G.APP.lecons.find(function (x) { return x.code === c; });
      var n = l ? PAL.indexOf(String(l.niveau).split("-")[0]) : -1;
      niv[c] = n >= 0 ? n : (G.PROGRESSION && G.PROGRESSION.NIV[c]) || 0;
    });
    return niv;
  }
  function pourDiagnostic(r) {
    var niv = niveaux(), consult = G.PROGRESSION && G.PROGRESSION.consultation && G.PROGRESSION.consultation();
    var a = r && r.palierAtteint ? PAL.indexOf(r.palierAtteint) : -1;
    var memo = G.STOCK ? G.STOCK.get("ga-progression") : null;
    if (memo && typeof memo.meilleur === "number") a = Math.max(a, memo.meilleur);
    var travail = consult ? PAL.length - 1 : Math.min(PAL.length - 1, a + 1);
    return classer({ codes: codes(), niv: niv, travail: travail, diag: (r && r.marqueurs) || {}, copies: copiesDuProfil(),
                     ouvert: function (c) { return niv[c] <= travail; } });
  }

  G.RECO = { classer: classer, pourDiagnostic: pourDiagnostic, prerequis: prerequis, suites: suites, copiesDuProfil: copiesDuProfil };

  /* ---------- Affichage (pages) ---------- */
  if (typeof document === "undefined") return;
  var esc = G.OUTILS ? G.OUTILS.esc : function (s) { return String(s); };
  function lecon(c) { return G.APP && G.APP.lecons.find(function (l) { return l.code === c; }); }
  function statut(c) {
    var d = G.STOCK && G.STOCK.get("ga-diagnostic"), m = d && d.marqueurs && d.marqueurs[c];
    return m ? { acquis: " · acquis", partiel: " · acquis aux paliers passés du test", consolider: " · à consolider d'après votre test", travailler: " · à travailler d'après votre test" }[m.statut] || "" : "";
  }
  function lien(c) { var l = lecon(c); return '<a href="' + esc(l ? l.href : "regles.html#" + c) + '"><b>' + esc(c) + "</b> " + esc(l ? l.titre : "") + "</a>"; }

  /* Leçon : ce qu'il vaut mieux avoir vu avant, et ce que la leçon prépare */
  function encadreLecon() {
    var m = /^lecon-([a-z])-([a-z]+)\.html$/.exec(location.pathname.split("/").pop() || "");
    var h = document.querySelector("header");
    if (!m || !h || document.querySelector(".prereq")) return;
    var code = (m[1] + "-" + m[2]).toUpperCase(), av = prerequis(code), ap = suites(code, "fort");
    if (!av.length && !ap.length) return;
    var p = document.createElement("div"); p.className = "prereq";
    p.innerHTML = (av.length ? "<b>Avant cette leçon</b>" + "<ul>" + av.map(function (a) {
      return "<li>" + lien(a.de) + (a.type === "fort" ? "" : " (utile)") + ' <span class="reco-raison">: ' + esc(a.raison) + esc(statut(a.de)) + "</span></li>";
    }).join("") + "</ul>" : "") + (ap.length ? "<b>Elle prépare</b> " + ap.map(function (a) { return lien(a.vers); }).join(", ") + "." : "");
    h.appendChild(p);
  }

  /* Accueil : les trois leçons conseillées */
  function accueil() {
    var box = document.getElementById("reco");
    if (!box) return;
    var d = G.STOCK && G.STOCK.profils && G.STOCK.profils.actif() ? G.STOCK.get("ga-diagnostic") : null;
    var liste = d ? pourDiagnostic(d).filter(function (x) { return x.besoin >= 0.5; }).slice(0, 3) : [];
    box.hidden = !liste.length;
    box.innerHTML = liste.length ? "<h2>Leçons conseillées</h2><p class=\"note\">D'après votre test et vos copies : besoin, fréquence et gravité de l'erreur, écart avec votre niveau, prérequis d'abord.</p><ol class=\"prio\">" +
      liste.map(function (x) { return "<li>" + lien(x.code) + '<br><span class="reco-raison">' + esc(x.raisons.join(" ; ")) + "</span></li>"; }).join("") + "</ol>" : "";
  }
  function afficher() { encadreLecon(); accueil(); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", afficher); else afficher();
  if (G.STOCK && G.STOCK.surChange) G.STOCK.surChange(function () { accueil(); });
})(typeof window !== "undefined" ? window : globalThis);
