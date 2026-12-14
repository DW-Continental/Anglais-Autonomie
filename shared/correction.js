/* Correction des réponses écrites de l'atelier (exercices « Complétez » et « Corrigez »).
   La comparaison mot pour mot refusait des réponses justes ; on accepte désormais :
   1. les contractions (he'd = he would ou he had, don't = do not…), sauf là où elles sont l'objet de l'exercice ;
   2. pour « Corrigez », une réponse juste sur la zone de l'erreur : le reste de la phrase peut varier,
      et réécrire seulement la partie corrigée suffit ;
   3. une faute de frappe hors de la zone de l'erreur (« Presque juste », compté juste) ;
   5. pour « Complétez », la phrase entière tapée au lieu du seul mot attendu ;
   4. des variantes propres à un exercice, avec une remarque (it.av : [[réponse, remarque], …]).
   Verdicts : ok (juste), presque (faute de frappe), variante (acceptée avec remarque), bad (à revoir).
   Le champ « comment » précise un « ok » : exact, fragment (partie corrigée seule), entier (phrase entière dans un trou),
   ailleurs (zone de l'erreur juste, phrase différente du modèle ailleurs). */
(function (racine) {
  "use strict";
  /* Marqueurs où la forme contractée ou l'orthographe sont l'objet même de l'exercice */
  var SANS_CONTRACTION = { "L-REG": 1, "O-HOM": 1, "O-MAJ": 1, "O-PONC": 1 };
  var SANS_FRAPPE = { "O-ORTH": 1, "O-HOM": 1, "O-MAJ": 1, "O-PONC": 1 };
  /* O-MAJ et O-PONC : comparaison exacte (espaces multiples, apostrophes et guillemets courbes seulement normalisés) */
  var STRICT = { "O-MAJ": 1, "O-PONC": 1 };

  function norm(s) { return String(s == null ? "" : s).toLowerCase().replace(/[’‘`]/g, "'").replace(/[.,!?;:"“”«»]/g, "").replace(/\s+/g, " ").trim(); }
  function strict(s) { return String(s == null ? "" : s).replace(/[’‘]/g, "'").replace(/[“”]/g, '"').replace(/\s+/g, " ").trim(); }
  function mots(s) { var n = norm(s); return n ? n.split(" ") : []; }

  /* Contractions : chaque mot donne une ou plusieurs lectures (he'd = he would / he had) */
  var PRONOMS_S = /^(he|she|it|that|there|what|who|where|here|how|this)$/;
  var NEG = { "won't": ["will", "not"], "can't": ["can", "not"], "cannot": ["can", "not"], "shan't": ["shall", "not"] };
  /* 's = has et 'd = had seulement devant un participe passé (she's gone, I'd known) ; sinon is et would */
  var PARTICIPE = /^(been|got|gotten|had|done|gone|seen|said|made|come|become|run|begun|put|set|let|cut|hit|read|left|lost|kept|felt|met|sent|spent|built|meant|slept|heard|sold|told|held|stood|won|sat|found|better)$|(ed|en|wn|ne|ght|ung|unk|um)$/;
  function lectures(m, suivant) {
    if (NEG[m]) return [NEG[m]];
    var r;
    if ((r = m.match(/^([a-z]+)n't$/))) return [[r[1], "not"]];
    if (m === "let's") return [["let", "us"]];
    if ((r = m.match(/^([a-z]+)'m$/))) return [[r[1], "am"]];
    if ((r = m.match(/^([a-z]+)'re$/))) return [[r[1], "are"]];
    if ((r = m.match(/^([a-z]+)'ve$/))) return [[r[1], "have"]];
    if ((r = m.match(/^([a-z]+)'ll$/))) return [[r[1], "will"]];
    var pp = PARTICIPE.test(suivant || "");
    if ((r = m.match(/^([a-z]+)'d$/))) return pp ? [[r[1], "had"], [r[1], "would"]] : [[r[1], "would"]];
    if ((r = m.match(/^([a-z]+)'s$/)) && PRONOMS_S.test(r[1])) return pp ? [[r[1], "has"], [r[1], "is"]] : [[r[1], "is"]];
    return [[m]];
  }
  /* Toutes les lectures d'une phrase, en listes de mots (au plus 16) */
  function formes(s, contractions) {
    var t = mots(s);
    if (!contractions) return [t];
    var out = [[]];
    t.forEach(function (m, i) {
      var l = lectures(m, t[i + 1]), suite = [];
      out.forEach(function (p) { l.forEach(function (x) { if (suite.length < 16) suite.push(p.concat(x)); }); });
      out = suite;
    });
    return out;
  }
  function egal(a, b) { if (a.length !== b.length) return false; for (var i = 0; i < a.length; i++) if (a[i] !== b[i]) return false; return true; }

  /* Plus longue sous-suite commune : appariement[i] = indice dans B du mot i de A, ou -1 */
  function lcs(A, B) {
    var n = A.length, m = B.length, L = [], i, j;
    for (i = 0; i <= n; i++) { L.push(new Array(m + 1).fill(0)); }
    for (i = n - 1; i >= 0; i--) for (j = m - 1; j >= 0; j--) L[i][j] = A[i] === B[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
    var map = new Array(n).fill(-1);
    i = 0; j = 0;
    while (i < n && j < m) {
      if (A[i] === B[j]) { map[i] = j; i++; j++; }
      else if (L[i + 1][j] >= L[i][j + 1]) i++;
      else j++;
    }
    return map;
  }

  /* Zones de l'erreur : ce qui change entre la phrase fautive Q et le modèle A, en indices de A.
     Chaque zone [i0, i1) : mots ajoutés ou remplacés ; vide (i0 = i1) quand des mots de Q sont seulement supprimés. */
  function zones(Q, A) {
    var mapA = lcs(A, Q), out = [], i = 0, dernierQ = -1;
    while (i <= A.length) {
      if (i < A.length && mapA[i] < 0) {
        var i0 = i;
        while (i < A.length && mapA[i] < 0) i++;
        out.push([i0, i]);
        dernierQ = i < A.length ? mapA[i] : Q.length;
        continue;
      }
      var q = i < A.length ? mapA[i] : Q.length;
      if (q > dernierQ + 1) out.push([i, i]); /* mots de Q supprimés avant A[i] */
      dernierQ = q;
      i++;
    }
    return out;
  }

  /* Distance d'édition avec transposition, plafonnée : vraie si les deux mots diffèrent d'une seule faute de frappe */
  function frappe(a, b) {
    if (a === b || Math.min(a.length, b.length) < 4 || Math.abs(a.length - b.length) > 1) return false;
    /* une terminaison grammaticale ajoutée ou retirée n'est pas une faute de frappe */
    var long = a.length > b.length ? a : b, court = a.length > b.length ? b : a;
    if (long.slice(0, court.length) === court && /^(s|d)$/.test(long.slice(court.length))) return false;
    var d = [], i, j;
    for (i = 0; i <= a.length; i++) { d.push([i]); }
    for (j = 1; j <= b.length; j++) d[0][j] = j;
    for (i = 1; i <= a.length; i++) for (j = 1; j <= b.length; j++) {
      var c = a[i - 1] === b[j - 1] ? 0 : 1;
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + c);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
    }
    return d[a.length][b.length] === 1;
  }

  /* Réponse complète S jugée sur les zones Z du modèle A.
     Chaque zone, avec un mot de contexte de part et d'autre, doit se retrouver telle quelle et d'un seul tenant dans S. */
  function surZones(A, S, Z, tolerer) {
    var map = lcs(A, S);
    for (var z = 0; z < Z.length; z++) {
      var de = Math.max(0, Z[z][0] - 1), a = Math.min(A.length - 1, Z[z][1]);
      /* suppression en début ou en fin de phrase : rien ne doit précéder ou suivre */
      if (Z[z][0] === Z[z][1] && Z[z][0] === 0 && map[0] !== 0) return null;
      if (Z[z][0] === Z[z][1] && Z[z][0] === A.length && map[A.length - 1] !== S.length - 1) return null;
      for (var k = de; k <= a; k++) {
        if (map[k] < 0) return null;
        if (k > de && map[k] !== map[k - 1] + 1) return null;
      }
    }
    /* Hors des zones : identique, fautes de frappe seulement, ou autres écarts */
    var fautes = [], autres = false, pa = -1, ps = -1;
    function trou(a1, s1) {
      var ga = A.slice(pa + 1, a1), gs = S.slice(ps + 1, s1);
      if (!ga.length && !gs.length) return;
      if (tolerer && ga.length === gs.length && ga.every(function (m, x) { return frappe(m, gs[x]); })) gs.forEach(function (m, x) { fautes.push([m, ga[x]]); });
      else autres = true;
    }
    for (var i = 0; i < A.length; i++) if (map[i] >= 0) { trou(i, map[i]); pa = i; ps = map[i]; }
    trou(A.length, S.length);
    if (autres) return { verdict: "ok", comment: "ailleurs" };
    if (fautes.length) return { verdict: "presque", fautes: fautes };
    return { verdict: "ok", comment: "exact" };
  }

  /* Partie corrigée seule : S, d'un seul tenant dans A, couvre toutes les zones (et les deux côtés d'une suppression) */
  function fragment(A, S, Z) {
    if (!S.length || S.length >= A.length) return false;
    for (var p = 0; p + S.length <= A.length; p++) {
      if (!egal(A.slice(p, p + S.length), S)) continue;
      var fin = p + S.length;
      if (Z.every(function (z) { return z[0] === z[1] ? (p <= z[0] - 1 && z[0] <= fin - 1) : (p <= z[0] && z[1] <= fin); })) return true;
    }
    return false;
  }

  /* Phrase entière tapée dans un trou : on retire le début et la fin de la phrase de l'énoncé pour garder le contenu du trou */
  function contenuDuTrou(q, S) {
    var modele = String(q).replace(/(___(?:\s+___)*)\s*\([^)]*\)/g, "$1");
    var parts = modele.split(/___(?:\s+___)*/);
    if (parts.length !== 2) return [];
    var avant = mots(parts[0]), apres = mots(parts[1]), out = [];
    for (var i = 0; i <= avant.length; i++) {
      var debut = avant.slice(avant.length - i);
      if (!egal(S.slice(0, debut.length), debut)) continue;
      for (var j = 0; j <= apres.length; j++) {
        var fin = apres.slice(0, j);
        if (i + j === 0 || S.length - i - j < 1) continue;
        if (!egal(S.slice(S.length - j), fin)) continue;
        out.push(S.slice(i, S.length - j));
      }
    }
    return out;
  }

  /* it : {t: "gap" | "fix", q, a: [réponses], av: [[variante, remarque]], open} ; v : la réponse tapée ; code : le marqueur */
  function juger(it, v, code) {
    var reponses = (it.a || []).filter(function (x) { return x != null; });
    if (STRICT[code]) return { verdict: reponses.some(function (a) { return strict(a) === strict(v); }) ? "ok" : "bad", comment: "exact" };
    var contr = !SANS_CONTRACTION[code], tolerer = !SANS_FRAPPE[code];
    var S = formes(v, contr);
    if (!S[0].length) return { verdict: "bad" };
    function egalA(a, liste) { var F = formes(a, contr); return liste.some(function (s) { return F.some(function (f) { return egal(f, s); }); }); }

    /* Réponse attendue ou variante acceptée, mot pour mot (aux contractions près) */
    if (reponses.some(function (a) { return egalA(a, S); })) return { verdict: "ok", comment: "exact" };
    var av = (it.av || []).filter(function (x) { return egalA(x[0], S); })[0];
    if (av) return { verdict: "variante", note: av[1] };
    if (it.open) return { verdict: "bad" };

    if (it.t === "gap") {
      var milieux = [];
      S.forEach(function (s) { milieux = milieux.concat(contenuDuTrou(it.q, s)); });
      if (reponses.some(function (a) { return egalA(a, milieux); })) return { verdict: "ok", comment: "entier" };
      av = (it.av || []).filter(function (x) { return egalA(x[0], milieux); })[0];
      if (av) return { verdict: "variante", note: av[1] };
      return { verdict: "bad" };
    }

    if (it.t === "fix") {
      var Q = formes(it.q, contr)[0], meilleur = null, rang = { ailleurs: 1, presque: 2, exact: 3 };
      for (var r = 0; r < reponses.length; r++) {
        var FA = formes(reponses[r], contr);
        for (var f = 0; f < FA.length; f++) {
          var A = FA[f], Z = zones(Q, A);
          if (!Z.length) continue;
          for (var s = 0; s < S.length; s++) {
            if (fragment(A, S[s], Z)) return { verdict: "ok", comment: "fragment" };
            var res = surZones(A, S[s], Z, tolerer);
            if (!res) continue;
            var k = res.verdict === "presque" ? "presque" : res.comment;
            if (!meilleur || rang[k] > rang[meilleur.k]) meilleur = { k: k, res: res, modele: reponses[r] };
          }
        }
      }
      if (meilleur) { meilleur.res.modele = meilleur.modele; return meilleur.res; }
    }
    return { verdict: "bad" };
  }

  var api = { juger: juger, norm: norm, strict: strict, formes: formes, zones: zones, frappe: frappe };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else racine.CORRECTION = api;
})(typeof window !== "undefined" ? window : this);
