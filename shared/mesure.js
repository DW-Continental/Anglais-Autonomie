/* Mesure du test diagnostic sur une échelle continue (modèle de Rasch, difficultés fixées a priori).
   Réglages : PONDERATION.test (shared/ponderation.js). Sans page ni stockage : testé par
   sources-test/test_ponderation.js.
   - difficulte(q, palier) : difficulté d'une question en logits (palier + ajustement q.d) ;
   - seuil(questions, palier, s) : nombre de bonnes réponses attendu d'un élève placé à « palier + s »
     sur ces questions (8 sur 12 pour s = ln 2 quand toutes ont la difficulté du palier) ;
   - estimer(reponses) : position θ et son erreur type, à partir de réponses {palier, d, ok}. */
(function (G) {
  var T = (G.PONDERATION && G.PONDERATION.test) || {};
  var ECH = T.echelle || { A1: -2, A2: -1, B1: 0, B2: 1, C1: 2 };
  var PRIOR = T.prior || { moyenne: 0, ecart_type: 2 };
  var sig = function (x) { return 1 / (1 + Math.exp(-x)); };

  function difficulte(q, palier) { return (ECH[palier] || 0) + (typeof q.d === "number" ? q.d : 0); }

  function seuil(questions, palier, s) {
    var b = ECH[palier] || 0, tot = 0;
    questions.forEach(function (q) { tot += sig(b + s - difficulte(q, palier)); });
    return Math.round(tot * 100) / 100;
  }

  /* Maximum a posteriori par Newton-Raphson ; l'a priori évite une position infinie quand tout est juste. */
  function estimer(reponses) {
    var m = PRIOR.moyenne, v = PRIOR.ecart_type * PRIOR.ecart_type, th = m, info = 0;
    for (var it = 0; it < 50; it++) {
      var g = -(th - m) / v; info = 1 / v;
      reponses.forEach(function (r) {
        var p = sig(th - difficulte(r, r.palier));
        g += (r.ok ? 1 : 0) - p; info += p * (1 - p);
      });
      var pas = g / info;
      th += Math.max(-1, Math.min(1, pas));
      if (Math.abs(pas) < 1e-6) break;
    }
    return { theta: Math.round(th * 100) / 100, se: Math.round(100 / Math.sqrt(info)) / 100 };
  }

  /* Niveau correspondant à une position : le plus haut palier dont la position dépasse le seuil de réussite. */
  function niveauDe(theta) {
    var n = null;
    Object.keys(ECH).forEach(function (p) { if (theta >= ECH[p] + (T.seuil_reussi || Math.LN2)) n = p; });
    return n;
  }

  G.MESURE = { ECHELLE: ECH, SEUIL_REUSSI: T.seuil_reussi || Math.LN2, SEUIL_EN_COURS: T.seuil_en_cours || 0,
    difficulte: difficulte, seuil: seuil, estimer: estimer, niveauDe: niveauDe };
})(typeof window !== "undefined" ? window : globalThis);
