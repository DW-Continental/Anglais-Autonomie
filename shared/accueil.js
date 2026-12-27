/* Accueil (index.html) : une seule action proposée (#etape), puis les trois portes du profil (#portes) et les outils.
   Ordre des propositions : choisir un profil, passer le test, reprendre après une absence, vérifier un point solide,
   confirmer un point réussi une fois, sinon la leçon conseillée (shared/recommandation.js).
   index.html?verifier=V-T propose directement ce point (depuis « Mes acquis »). */
(function () {
  var $ = function (id) { return document.getElementById(id); }, esc = OUTILS.esc, S = SUIVI;
  /* Ancien lien vers le catalogue, qui était sur l'accueil */
  if (/^#lecons/.test(location.hash)) { location.replace("lecons.html"); return; }

  $("modules").innerHTML = APP.modules.map(function (m) { return '<a class="card" href="' + esc(m.href) + '" title="' + esc(m.desc) + '">' + esc(m.titre) + "</a>"; }).join("");
  if (PROGRESSION && !PROGRESSION.consultation()) PROGRESSION.appliquer();

  var NOMBRES = ["zéro", "un", "deux", "trois", "quatre", "cinq", "six", "sept", "huit", "neuf", "dix", "onze", "douze", "treize", "quatorze", "quinze", "seize"];
  function ilYA(t) { var n = S.jours(t, Date.now()); return n <= 0 ? "aujourd'hui" : n === 1 ? "hier" : "il y a " + (NOMBRES[n] || n) + " jours"; }
  function minuscule(s) { return s.charAt(0).toLowerCase() + s.slice(1); }
  function lecon(c) { return APP.leconPour(c); }
  function carte(titre, corps, cls) {
    $("etape").className = "etape-carte" + (cls ? " " + cls : "");
    $("etape").innerHTML = "<h2>" + titre + "</h2>" + corps;
  }
  function lien(href, texte) { return '<a class="grand" href="' + esc(href) + '">' + esc(texte) + "</a>"; }
  function second(href, texte) { return '<a class="second" href="' + esc(href) + '">' + esc(texte) + "</a>"; }

  var pari = 3, enCours = false;
  var demande = new URLSearchParams(location.search).get("verifier");
  if (!lecon(demande)) demande = null;

  /* ---------- Propositions ---------- */
  function vers(code, titre, texte) {
    /* Points dont l'atelier n'a pas cinq questions corrigées sans ambiguïté : les questions de la leçon */
    if (!RAPPEL.possible(code)) {
      carte(titre, "<p>" + texte + " Les questions à la fin de la leçon suffisent.</p>" + lien(lecon(code).href, "Revoir la leçon") + second("mes-acquis.html", "Travailler autre chose"));
      return;
    }
    carte(titre, "<p>" + texte + " Cinq questions pour vérifier.</p>" +
      '<div class="pari"><span id="pariTitre">Votre pari : combien de bonnes réponses ?</span><div class="paris" role="group" aria-labelledby="pariTitre">' +
      [0, 1, 2, 3, 4, 5].map(function (n) { return '<button type="button" data-n="' + n + '" aria-pressed="' + (n === pari) + '">' + n + "</button>"; }).join("") + "</div></div>" +
      '<button type="button" class="grand" id="commencer">Commencer, 4 minutes</button>' + second("mes-acquis.html", "Travailler autre chose"));
    $("etape").querySelector(".paris").onclick = function (e) {
      var b = e.target.closest("button"); if (!b) return; pari = +b.dataset.n;
      this.querySelectorAll("button").forEach(function (x) { x.setAttribute("aria-pressed", x === b); });
    };
    $("commencer").onclick = function () { rappel(code); };
  }
  function proposer(profil, diag, journal, pts) {
    if (!profil) {
      var consult = PROGRESSION.consultation();
      carte(consult ? "Le test diagnostic" : "Faites le test diagnostic", "<p>Il situe votre niveau, repère ce qui est acquis et ce qui reste à travailler, puis ouvre les leçons qui vous correspondent.</p>" +
        lien(consult ? "diagnostic.html" : "profil.html?retour=diagnostic.html", "Lancer mon test diagnostic") +
        '<p class="cta-meta">12 questions par palier, de A1 à C1. 10 à 30 minutes, reprise possible.' + (consult ? "" : " Vous choisirez d'abord un pseudo.") + "</p>" +
        (consult ? "" : second("profil.html", "J'ai déjà un profil")));
      return;
    }
    if (!diag) {
      carte("Faites le test diagnostic", "<p>Il situe votre niveau et ouvre les leçons qui vous correspondent.</p>" + lien("diagnostic.html", "Lancer mon test diagnostic") +
        '<p class="cta-meta">12 questions par palier, de A1 à C1. 10 à 30 minutes, reprise possible.</p>');
      return;
    }
    var l = Object.keys(pts).map(function (c) { return pts[c]; }), now = Date.now();
    var dejaVu = function (p) { return p.essai && S.jours(p.essai, now) === 0; };
    var reussis = l.filter(function (p) { return p.dernier; }).sort(function (a, b) { return a.dernier - b.dernier; });
    if (demande && PROGRESSION.ouvert(demande)) {
      var pd = pts[demande];
      vers(demande, "Est-ce que c'est resté ?", pd.dernier ? "Vous aviez réussi <strong>" + esc(S.nom(demande)) + "</strong> " + ilYA(pd.dernier) + "." : "Le point : <strong>" + esc(S.nom(demande)) + "</strong>.");
      return;
    }
    if (S.absent(journal, now)) {
      var pour = reussis.filter(function (p) { return PROGRESSION.ouvert(p.code) && RAPPEL.possible(p.code); }).slice(0, 5);
      if (pour.length) {
        carte("On regarde ce qui est resté ?", "<p>Cinq questions sur des points que vous aviez réussis. Vos sphères se mettent à jour ensuite.</p>" +
          '<button type="button" class="grand" id="point">Faire le point, 4 minutes</button>' + second("carnet.html", "Choisir une mission à la place"));
        $("point").onclick = function () { fairePoint(pour.map(function (p) { return p.code; })); };
        return;
      }
    }
    var aVerifier = l.filter(function (p) { return p.v && !dejaVu(p) && PROGRESSION.ouvert(p.code); }).sort(function (a, b) { return a.dernier - b.dernier; })[0];
    if (aVerifier) { vers(aVerifier.code, "Est-ce que c'est resté ?", "Vous aviez réussi <strong>" + esc(S.nom(aVerifier.code)) + "</strong> " + ilYA(aVerifier.dernier) + "."); return; }
    var presque = l.filter(function (p) { return p.e === "C" && p.premier && !dejaVu(p) && S.jours(p.premier, now) >= 1 && PROGRESSION.ouvert(p.code); }).sort(function (a, b) { return a.premier - b.premier; })[0];
    if (presque) { vers(presque.code, "Encore une fois, et c'est solide", "Vous avez réussi <strong>" + esc(S.nom(presque.code)) + "</strong> " + ilYA(presque.dernier) + "."); return; }
    var reco = RECO.pourDiagnostic(diag).filter(function (x) { return pts[x.code] && (pts[x.code].e === "P" || pts[x.code].e === "C") && !dejaVu(pts[x.code]); })[0];
    if (!reco) {
      carte("Tout est à jour", "<p>Rien à vérifier aujourd'hui. Choisissez un point à travailler, ou une mission pour vous servir de votre anglais.</p>" + lien("mes-acquis.html", "Choisir un point") + second("carnet.html", "Voir mes missions"));
      return;
    }
    var le = lecon(reco.code), vue = journal.some(function (e) { return e.s === "vue" && e.m === reco.code; });
    carte(esc(S.nom(reco.code)), "<p>" + (vue ? "Vous avez ouvert cette leçon. Une série d'exercices pour vous en servir." : "Une leçon courte, avec des questions à la fin.") + '</p><p class="cta-meta">Conseillé pour vous : ' + esc(reco.raisons.slice(0, 2).join(", ")) + ".</p>" +
      (vue ? lien("atelier.html#" + reco.code, "M'entraîner") : lien(le.href, "Ouvrir la leçon" + (le.duree ? ", " + le.duree + " minutes" : ""))) + second("mes-acquis.html", "Travailler autre chose"));
  }

  /* ---------- Rappel et résultat ---------- */
  function ouvrirQuestions() { enCours = true; $("etape").className = "etape-carte"; $("portes").hidden = true; }
  function rappel(code) {
    var l = RAPPEL.questions(code, 5), avant = S.actuels()[code].e;
    ouvrirQuestions();
    RAPPEL.lancer($("etape"), l.map(function (it) { return { code: code, it: it }; }), function (res) {
      var ok = res.filter(function (r) { return r.ok; }).length;
      STOCK.stats.noter({ s: "rappel", m: code, n: l[0].niv, ok: ok, tot: res.length });
      resultat(code, ok, res, avant, S.actuels()[code].e);
    });
  }
  function manquees(res) {
    var l = res.filter(function (r) { return !r.ok; });
    return l.length ? "<details><summary>" + (l.length > 1 ? "Les questions manquées" : "La question manquée") + "</summary><ul>" + l.map(function (r) {
      return '<li><span lang="en">' + esc(r.it.q) + '</span><br><strong lang="en">' + esc(r.it.a[0]) + "</strong><br>" + LANGUE.marquer(r.it.w || "", esc) + "</li>"; }).join("") + "</ul></details>" : "";
  }
  function fini(titre, corps, cls) {
    enCours = false; demande = null; carte(titre, corps, cls); portes(); salut();
    $("continuer").onclick = function () { if (location.search) history.replaceState(null, "", location.pathname); rendre(); $("etape").focus(); };
    $("etape").focus();
  }
  var CONTINUER = '<button type="button" class="second" id="continuer">Continuer</button>';
  function resultat(code, ok, res, avant, apres) {
    var bon = S.reussie(ok, res.length), n = res.length, court = "";
    FAMILLES.forEach(function (f) { f.points.forEach(function (p) { if (p[0] === code) court = p[2]; }); });
    var phrase = ok === pari ? "Vous aviez parié " + pari + " : vous vous connaissez bien sur ce point."
      : ok > pari ? "Vous aviez parié " + pari + " : vous en savez plus que vous ne le pensiez."
      : "Vous aviez parié " + pari + " : regardez " + (n - ok > 1 ? "les questions manquées, elles montrent" : "la question manquée, elle montre") + " ce qui reste à revoir.";
    var N = S.NOMS, passage = avant !== apres ? N[avant] + " devient " + minuscule(N[apres]) : bon ? (apres === "C" ? "Une série réussie. Encore une, un autre jour, et ce sera solide" : "Toujours " + minuscule(N[apres])) : "";
    fini(ok + " sur " + n + (bon ? " : c'est resté" : " : à revoir"), "<p>" + phrase + "</p>" +
      (passage ? '<div class="passage" aria-hidden="true">' + (avant !== apres ? '<span class="sph e-' + avant + '"></span><svg width="26" height="14" viewBox="0 0 26 14" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M1 7h23M18 1l6 6-6 6"></path></svg>' : "") +
        '<span class="sph grande e-' + apres + '"><span>' + esc(court) + '</span></span></div><p class="passage-t">' + passage + ".</p>" : "") + manquees(res) +
      (bon ? lien("mes-acquis.html#" + code, "Voir mes acquis") : lien(lecon(code).href, "Revoir la leçon")) + CONTINUER, bon ? "reussi" : "");
  }
  function fairePoint(codes) {
    var l = [], lots = {};
    codes.forEach(function (c) { lots[c] = RAPPEL.questions(c, 5); });
    for (var i = 0; l.length < 5; i++) { var c = codes[i % codes.length]; l.push({ code: c, it: lots[c].shift() }); }
    ouvrirQuestions();
    RAPPEL.lancer($("etape"), OUTILS.melanger(l), function (res) {
      var par = {}, ok = 0;
      res.forEach(function (r) { var x = par[r.code] || (par[r.code] = { ok: 0, tot: 0 }); x.tot++; if (r.ok) { x.ok++; ok++; } });
      STOCK.stats.noter(Object.keys(par).map(function (c) { return { s: "rappel", m: c, ok: par[c].ok, tot: par[c].tot }; }));
      var revoir = Object.keys(par).filter(function (c) { return par[c].ok < par[c].tot; });
      fini(ok + " sur " + res.length + (ok >= 4 ? " : c'est resté" : " : on reprend"), "<p>" + (revoir.length ? "À revoir : " + revoir.map(function (c) { return "<strong>" + esc(S.nom(c)) + "</strong>"; }).join(", ") + "." : "Tous ces points sont restés.") + "</p>" +
        manquees(res) + lien("mes-acquis.html", "Voir mes acquis") + CONTINUER, ok >= 4 ? "reussi" : "");
    });
  }

  /* ---------- En-tête et portes ---------- */
  function salut() {
    var p = STOCK.profils.actif(), j = S.journal();
    if (!p) { $("salut").textContent = APP.titre; $("sousSalut").textContent = "Comprendre ses erreurs à l'écrit et s'entraîner pour progresser, de A1 à C1, en autonomie."; return; }
    if (S.absent(j)) { $("salut").textContent = "Content de vous revoir"; $("sousSalut").textContent = "Vos acquis et vos missions vous attendent, rien n'est effacé."; return; }
    var n = S.seances(j), o = S.carnet().objectif;
    $("salut").textContent = "Bonjour " + p.pseudo;
    $("sousSalut").innerHTML = "Cette semaine : " + n + " séance" + (n > 1 ? "s" : "") + " faite" + (n > 1 ? "s" : "") + (o ? " sur les " : ". ") +
      '<label class="objectif' + (o ? " choisi" : "") + '">' + (o ? "" : "Mon objectif : ") + '<select id="objectif" aria-label="Nombre de séances par semaine"><option value="">à choisir</option>' +
      [1, 2, 3, 4, 5, 6, 7].map(function (k) { return "<option" + (k === o ? " selected" : "") + ">" + k + "</option>"; }).join("") + "</select></label>" + (o ? " que vous avez choisies." : "");
    $("objectif").onchange = function () { var c = S.carnet(); c.objectif = +this.value || null; S.ecrireCarnet(c); salut(); $("objectif").focus(); };
  }
  function portes() {
    var p = STOCK.profils.actif(); $("portes").hidden = !p; if (!p) return;
    var pts = S.actuels(), c = S.carnet(), ph = S.phrases().slice(-1)[0], nb = S.solides(pts), n = c.actives.length;
    function porte(href, titre, info, corps) { return '<a class="porte" href="' + href + '"><span class="porte-t"><strong>' + titre + "</strong><span>" + info + "</span></span>" + corps + "</a>"; }
    $("portes").innerHTML = porte("mes-acquis.html", "Mes acquis", nb + " point" + (nb > 1 ? "s" : "") + " solide" + (nb > 1 ? "s" : "") + " sur " + APP.lecons.length,
      '<span class="mini-points" aria-hidden="true">' + FAMILLES.map(function (f) { return f.points.map(function (x) { return '<span><i class="sph e-' + pts[x[0]].e + '"></i></span>'; }).join(""); }).join("") + "</span>") +
      porte("carnet.html", "Mon carnet", n ? n + " mission" + (n > 1 ? "s" : "") + " en cours" : "aucune mission en cours",
        '<span class="porte-c">' + (n ? c.actives.map(function (x) { var m = MISSIONS.liste.filter(function (y) { return y.id === x.id; })[0]; return '<strong class="mission-v" style="--m:' + MISSIONS.activites[m.verbe] + '">' + esc(m.verbe) + "</strong>"; }).join("") : "Écrire, parler, écouter, lire, relayer") + "</span>") +
      porte("bilan.html", "Mon bilan", "", '<span class="porte-c">' + (ph ? '<span lang="en">' + S.differences(ph.avant, ph.apres).map(function (d) { return d[1] ? "<s>" + esc(d[0]) + "</s>" : esc(d[0]); }).join(" ") + '<br><strong>' + esc(ph.apres) + "</strong></span>" : "Vos phrases d'avant, vos phrases de maintenant.") + "</span>");
  }
  function rendre() {
    if (enCours) return;
    var p = STOCK.profils.actif();
    salut(); portes();
    proposer(p, p ? STOCK.get("ga-diagnostic") : null, S.journal(), S.actuels());
  }
  rendre();
  /* Un autre onglet a changé le profil : on met à jour, sans interrompre un rappel ni effacer son résultat */
  STOCK.surChange(function () { if (!enCours && !$("continuer")) rendre(); });
})();
