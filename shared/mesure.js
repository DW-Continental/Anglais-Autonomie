/* Mesure du test diagnostic sur une échelle continue (modèle de Rasch, difficultés fixées a priori).
   Réglages : PONDERATION.test (shared/ponderation.js). Sans page ni stockage : testé par
   sources-test/test_ponderation.js.
   - difficulte(q, palier) : difficulté d'une question en logits (palier + ajustement q.d) ;
   - seuil(questions, palier, s) : nombre de bonnes réponses attendu d'un élève placé à « palier + s »
     sur ces questions (8 sur 12 pour s = ln 2 quand toutes ont la difficulté du palier) ;
   - estimer(reponses) : position θ et son erreur type, à partir de réponses {palier, d, ok} ;
   - depart(auto), suite(etat, depart, courant), bilan(etat) : parcours du test entre les paliers
     (etat : {palier: "reussi" | "en_cours" | "echoue"} pour les paliers passés) ;
   - statutMarqueur(m, banque, atteint) : statut d'un marqueur d'après ses réponses au test. */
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

  /* Parcours du test. Paliers dans l'ordre de l'échelle. */
  var PAL = Object.keys(ECH);

  /* Palier de départ : un palier sous l'auto-évaluation (A1 sans auto-évaluation). Les paliers en dessous
     ne sont pas posés : ils sont validés si le palier de départ l'est, sinon le test redescend. */
  function depart(auto) { var i = PAL.indexOf(auto); return i > 0 ? i - 1 : 0; }

  /* Palier validé : réussi ; ou « en cours » suivi d'un palier réussi (une étourderie ne bloque pas un élève
     qui réussit le palier au-dessus) ; ou non posé, sous un palier posé qui est validé. */
  function valide(etat, i) {
    var e = etat[PAL[i]];
    if (e === "reussi") return true;
    if (e === "en_cours") return i + 1 < PAL.length && etat[PAL[i + 1]] === "reussi";
    if (e) return false;
    for (var k = i + 1; k < PAL.length; k++) if (etat[PAL[k]]) return valide(etat, k);
    return false;
  }

  /* Palier suivant (indice), ou -1 pour arrêter le test, après le palier « courant ».
     - En montant : palier réussi → palier suivant. Palier de départ non réussi (au-dessus de A1) → on redescend.
       Palier « en cours » sur une base validée → on tente une fois le palier suivant ; sinon arrêt.
     - En redescendant : on s'arrête au premier palier réussi, ou en A1. */
  function suite(etat, dep, courant) {
    var e = etat[PAL[courant]], dernier = courant + 1 >= PAL.length;
    if (courant < dep) return e === "reussi" || courant === 0 ? -1 : courant - 1;
    if (e === "reussi") return dernier ? -1 : courant + 1;
    if (courant === dep && dep > 0) return dep - 1;
    if (e === "en_cours" && !dernier && (courant === 0 || valide(etat, courant - 1))) return courant + 1;
    return -1;
  }

  /* Palier atteint (le plus haut palier validé sans interruption depuis A1) et palier en cours. */
  function bilan(etat) {
    var atteint = null, encours = null;
    for (var i = 0; i < PAL.length; i++) {
      if (valide(etat, i)) { atteint = PAL[i]; continue; }
      if (etat[PAL[i]] === "en_cours") encours = PAL[i];
      break;
    }
    return { palierAtteint: atteint, palierEnCours: encours };
  }

  /* Statut d'un marqueur, m = {ok, total, niveaux, echecs} (paliers des questions posées et des erreurs),
     banque = paliers où le test a des questions sur ce marqueur, atteint = palier atteint (ou null).
     - Erreurs : « à consolider » si au moins la moitié des réponses sont justes, « à travailler » sinon ;
       mais seulement « à consolider » quand toutes les erreurs sont au-dessus du palier atteint
       (notions pas encore attendues de l'élève ; une erreur en A1 compte toujours).
     - Sans erreur : « acquis » si le marqueur a été testé jusqu'à son palier le plus haut dans le test ;
       sinon « partiel » (acquis aux paliers passés, pas encore évalué au-dessus). */
  function statutMarqueur(m, banque, atteint) {
    var ia = Math.max(0, PAL.indexOf(atteint)), idx = function (p) { return PAL.indexOf(p); };
    if (m.ok < m.total) {
      var base = m.ok * 2 >= m.total ? "consolider" : "travailler";
      if (base === "travailler" && (m.echecs || []).length && m.echecs.every(function (p) { return idx(p) > ia; })) return "consolider";
      return base;
    }
    var haut = Math.max.apply(null, (m.niveaux || []).map(idx).concat([-1]));
    return (banque || []).some(function (p) { return idx(p) > haut; }) ? "partiel" : "acquis";
  }

  G.MESURE = { ECHELLE: ECH, PALIERS: PAL, SEUIL_REUSSI: T.seuil_reussi || Math.LN2, SEUIL_EN_COURS: T.seuil_en_cours || 0,
    difficulte: difficulte, seuil: seuil, estimer: estimer, niveauDe: niveauDe,
    depart: depart, suite: suite, bilan: bilan, valide: valide, statutMarqueur: statutMarqueur };
})(typeof window !== "undefined" ? window : globalThis);
