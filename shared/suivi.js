/* Suivi de l'élève : état des 34 points (sphères), séances de la semaine, évolution des copies, carnet et phrases.
   Le calcul part du journal du profil (STOCK.stats.journal) : rien d'autre n'est enregistré pour les sphères.
   Testé en Node par sources-test/test_suivi.js.

   État d'un point :
   - P (pas encore vu) : aucune activité ;
   - C (en cours) : leçon ouverte, question du test, série ou erreur relevée dans une copie ;
   - S (solide) : série réussie deux jours différents ;
   - D (durable) : encore une série réussie au moins sept jours après être devenu solide.
   Une série réussie : au moins 4 questions et 80 % de réponses justes. Le test diagnostic ne compte pas comme une réussite.
   À vérifier (v) : point solide sans réussite depuis 7 jours, durable depuis 30 jours, ou dont la dernière série
   (ou une copie depuis) montre une erreur. Un point ne redescend jamais : la sphère se contracte, son contour reste. */
(function (G) {
  var REGLES = { questions: 4, reussite: 0.8, durable: 7, verifier: { S: 7, D: 30 }, absence: 14 };
  var SERIES = { atelier: 1, lecon: 1, fiche: 1, rappel: 1 };

  function minuit(t) { var d = new Date(t); d.setHours(0, 0, 0, 0); return d.getTime(); }
  /* Jours de calendrier entre deux dates (arrondi : un jour de changement d'heure dure 23 ou 25 h) */
  function jours(a, b) { return Math.round((minuit(b) - minuit(a)) / 864e5); }
  function estSerie(e) { return !!SERIES[e.s] && e.tot > 0; }
  function reussie(ok, tot) { return tot >= REGLES.questions && ok / tot >= REGLES.reussite; }

  function point(code, evts, now) {
    var p = { code: code, e: "P", v: false, premier: null, dernier: null, solideLe: null, essai: null, echec: false };
    evts.forEach(function (e) {
      if (p.e === "P") p.e = "C";
      var acquis = p.e === "S" || p.e === "D";
      if (e.s === "copie") { if (acquis) p.echec = true; return; }
      if (!estSerie(e)) return;
      p.essai = e.t;
      if (e.tot < REGLES.questions) {
        /* « Faire le point » : une ou deux questions par point confirment ou alertent, sans faire grandir la sphère */
        if (e.s === "rappel" && acquis) { p.echec = e.ok < e.tot; if (!p.echec) p.dernier = e.t; }
        return;
      }
      if (!reussie(e.ok || 0, e.tot)) { if (acquis) p.echec = true; return; }
      if (p.premier === null) p.premier = e.t;
      else if (p.e === "C" && jours(p.premier, e.t) >= 1) { p.e = "S"; p.solideLe = e.t; }
      else if (p.e === "S" && jours(p.solideLe, e.t) >= REGLES.durable) p.e = "D";
      p.dernier = e.t; p.echec = false;
    });
    if (p.e === "S" || p.e === "D") p.v = p.echec || jours(p.dernier, now) >= REGLES.verifier[p.e];
    return p;
  }
  function points(codes, journal, now) {
    now = now || Date.now();
    var par = {}, res = {};
    journal.forEach(function (e) { if (e.m) (par[e.m] = par[e.m] || []).push(e); });
    codes.forEach(function (c) { res[c] = point(c, par[c] || [], now); });
    return res;
  }

  /* Séances de la semaine (depuis lundi) : un jour où l'on a corrigé au moins une série ou passé le test compte pour une séance */
  function seances(journal, now) {
    now = now || Date.now();
    var d = new Date(minuit(now)); d.setDate(d.getDate() - (d.getDay() + 6) % 7);
    var vus = {};
    journal.forEach(function (e) { if (e.t >= d.getTime() && (e.s === "test" || (e.tot > 0 && (estSerie(e) || e.s === "acquis")))) vus[minuit(e.t)] = 1; });
    return Object.keys(vus).length;
  }
  function absent(journal, now) {
    return !!journal.length && jours(journal[journal.length - 1].t, now || Date.now()) >= REGLES.absence;
  }

  /* Copies : les codes saisis ensemble dans l'atelier portent la même date */
  function copies(journal) {
    var l = [];
    journal.forEach(function (e) {
      if (e.s !== "copie" || !e.m) return;
      var c = l[l.length - 1];
      if (!c || c.t !== e.t) l.push(c = { t: e.t, m: {} });
      c.m[e.m] = (c.m[e.m] || 0) + (e.tot || 1);
    });
    return l;
  }
  function mois(t) { var d = new Date(t); return d.getFullYear() * 12 + d.getMonth(); }
  /* progres : moins d'erreurs le dernier mois où une copie a été saisie que le premier mois où l'erreur est apparue ;
     resiste : l'erreur est encore dans les deux dernières copies au moins (la plus tenace). */
  function evolution(journal) {
    var l = copies(journal), prem = {}, progres = [], resiste = null;
    if (!l.length) return { progres: progres, resiste: null, nb: 0 };
    var fin = l[l.length - 1].t, moisFin = mois(fin);
    function compte(m, mo) { return l.reduce(function (n, c) { return n + (mois(c.t) === mo ? c.m[m] || 0 : 0); }, 0); }
    l.forEach(function (c) { Object.keys(c.m).forEach(function (m) { if (!prem[m]) prem[m] = c.t; }); });
    Object.keys(prem).forEach(function (m) {
      if (mois(prem[m]) < moisFin) {
        var a = compte(m, mois(prem[m])), b = compte(m, moisFin);
        if (b < a) progres.push({ m: m, avant: a, apres: b, tAvant: prem[m], tApres: fin });
      }
      var suite = 0; for (var i = l.length - 1; i >= 0 && l[i].m[m]; i--) suite++;
      if (suite >= 2 && (!resiste || suite > resiste.suite || (suite === resiste.suite && l[l.length - 1].m[m] > resiste.n))) resiste = { m: m, suite: suite, n: l[l.length - 1].m[m] };
    });
    progres.sort(function (x, y) { return (y.avant - y.apres) - (x.avant - x.apres); });
    if (resiste) progres = progres.filter(function (x) { return x.m !== resiste.m; });
    return { progres: progres, resiste: resiste, nb: l.length };
  }

  /* Mots de la phrase d'avant absents de la phrase corrigée (plus longue suite commune) : [[mot, à barrer], …] */
  function differences(avant, apres) {
    var a = String(avant).split(/\s+/).filter(Boolean), b = String(apres).split(/\s+/).filter(Boolean), T = [], i, j;
    for (i = a.length; i >= 0; i--) { T[i] = []; for (j = b.length; j >= 0; j--) T[i][j] = i === a.length || j === b.length ? 0 : a[i] === b[j] ? T[i + 1][j + 1] + 1 : Math.max(T[i + 1][j], T[i][j + 1]); }
    var res = []; i = j = 0;
    while (i < a.length) {
      if (j < b.length && a[i] === b[j]) { res.push([a[i], false]); i++; j++; }
      else if (j < b.length && T[i][j + 1] > T[i + 1][j]) j++;
      else { res.push([a[i], true]); i++; }
    }
    return res;
  }

  /* Carnet (« ga-carnet ») : { objectif, actives: [{id, e: étape 0-4, a: avis 0-2 ou null}], finies: [{id, a, t}] }.
     Phrases (« ga-phrases ») : { l: [{t, m, avant, apres}] }. Une sauvegarde importée n'est pas sûre : tout est revérifié à la lecture. */
  function entier(x, max) { return typeof x === "number" && x >= 0 && x <= max && Math.floor(x) === x; }
  function carnetPropre(c) {
    c = c && typeof c === "object" ? c : {};
    var connus = {}, pris = {}; ((G.MISSIONS && G.MISSIONS.liste) || []).forEach(function (m) { connus[m.id] = 1; });
    return {
      objectif: entier(c.objectif, 7) && c.objectif > 0 ? c.objectif : null,
      actives: (Array.isArray(c.actives) ? c.actives : []).filter(function (x) { return x && connus[x.id] === 1 && entier(x.e, 4) && !pris[x.id] && (pris[x.id] = 1); }).slice(0, 3)
        .map(function (x) { return { id: x.id, e: x.e, a: entier(x.a, 2) ? x.a : null }; }),
      finies: (Array.isArray(c.finies) ? c.finies : []).filter(function (x) { return x && connus[x.id] === 1 && x.t > 0 && entier(x.a, 2); })
        .map(function (x) { return { id: x.id, a: x.a, t: Number(x.t) }; }).slice(-200)
    };
  }
  function phrasesPropres(p) {
    return (p && Array.isArray(p.l) ? p.l : []).filter(function (x) {
      return x && x.t > 0 && /^[A-Z]-[A-Z]{1,6}$/.test(x.m) && typeof x.avant === "string" && typeof x.apres === "string" && x.avant && x.apres;
    }).map(function (x) { return { t: Number(x.t), m: x.m, avant: x.avant.slice(0, 200), apres: x.apres.slice(0, 200) }; }).slice(-100);
  }
  function ecrire(cle, o) { o.majLe = new Date().toISOString(); return !!G.STOCK && G.STOCK.set(cle, o); }

  G.SUIVI = {
    REGLES: REGLES, NOMS: { P: "Pas encore vu", C: "En cours", S: "Solide", D: "Durable" },
    jours: jours, estSerie: estSerie, reussie: reussie, points: points, seances: seances, absent: absent, evolution: evolution, differences: differences,
    carnetPropre: carnetPropre, phrasesPropres: phrasesPropres,
    solides: function (pts) { return Object.keys(pts).filter(function (c) { return pts[c].e === "S" || pts[c].e === "D"; }).length; },
    nom: function (code) {
      var r = code; (G.FAMILLES || []).forEach(function (f) { f.points.forEach(function (p) { if (p[0] === code) r = p[1]; }); }); return r;
    },
    /* Pour le profil actif */
    journal: function () { return G.STOCK && G.STOCK.stats ? G.STOCK.stats.journal() : []; },
    actuels: function () { return points(G.APP.lecons.map(function (l) { return l.code; }), G.SUIVI.journal()); },
    carnet: function () { return carnetPropre(G.STOCK && G.STOCK.get("ga-carnet")); },
    ecrireCarnet: function (c) { return ecrire("ga-carnet", carnetPropre(c)); },
    phrases: function () { return phrasesPropres(G.STOCK && G.STOCK.get("ga-phrases")); },
    ecrirePhrases: function (l) { return ecrire("ga-phrases", { l: phrasesPropres({ l: l }) }); }
  };
})(typeof window !== "undefined" ? window : globalThis);
