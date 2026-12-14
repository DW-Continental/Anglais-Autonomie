/* Progression par niveaux (version Parcours).
   Le dernier résultat du test diagnostic fixe le niveau de travail de l'élève.
   - Avant le premier test : tout est verrouillé sauf l'accueil, le test, la bibliographie et les leçons.
   - Les leçons restent toujours ouvertes, même sans profil (un élève arrive souvent avec le code noté
     par son professeur) : sans profil, un bandeau propose d'en choisir un pour garder ses réponses ;
     une partie au-delà du niveau de travail est signalée, sans être cachée.
   - Ensuite : sont ouverts les marqueurs et les parties de leçon dont le niveau est inférieur ou égal
     au niveau atteint + 1 palier ; le reste se débloque quand l'élève repasse le test et progresse.
   On garde le meilleur niveau jamais atteint : un test moins bon ne reverrouille rien.
   Les verrous se recalculent sans recharger la page quand le résultat arrive de l'espace en ligne.
   Chargé en « defer » après nav.js et avant sommaire.js ; s'appuie sur stockage.js. */
(function () {
  var PAL = ["A1", "A2", "B1", "B2", "C1"];
  var PALIER_SUIVANT_OUVERT = true;
  /* Niveau d'entrée de chaque marqueur : le niveau le plus bas affiché pour sa leçon (« A1-B2 » → A1),
     pour qu'un élève qui n'a pas encore A1 accède quand même aux premières activités.
     Lu dans APP.lecons (registre.js) ; la table ci-dessous sert de secours si le registre manque.
     Les parties de leçon de niveau plus élevé restent verrouillées séparément. */
  var NIV = {
    "V-S": 0, "V-ED": 0, "V-ASP": 0, "V-MOD": 0, "V-GV": 0, "V-AUX": 0, "N-DET": 0, "N-NB": 0, "N-GEN": 0, "N-ADJ": 0, "N-PRO": 0, "N-QT": 0,
    "S-ORD": 0, "S-SUJ": 0, "S-PREP": 0, "L-CALQ": 0, "O-ORTH": 0, "O-HOM": 0, "O-MAJ": 0,
    "V-T": 1, "V-PASS": 1, "V-NF": 1, "V-PART": 1, "C-SUB": 1, "C-REL": 1, "C-COND": 1, "L-FA": 1, "L-MOT": 1, "O-PONC": 1, "T-LIEN": 1,
    "C-IND": 2, "L-REG": 2, "T-REF": 2, "T-REP": 2
  };
  if (window.APP && Array.isArray(APP.lecons)) {
    APP.lecons.forEach(function (l) {
      var n = PAL.indexOf(String(l.niveau || "").split("-")[0].trim());
      if (l.code && n >= 0) NIV[l.code] = n;
    });
  }
  var LIBRES = ["index.html", "diagnostic.html", "bibliographie.html", "profil.html", "stats.html", ""];
  var page = (location.pathname.split("/").pop() || "index.html");
  var S = window.STOCK || { get: function () { return null; }, set: function () {}, surChange: function () {} };

  /* Mode consultation (enseignants, parents) : tout est ouvert dans cet onglet, sans profil, et rien n'est
     enregistré. Il se choisit sur la page de profil ou depuis l'écran « Choisissez d'abord votre profil ». */
  var CONSULT = "ga-consultation";
  function consultation() { try { return sessionStorage.getItem(CONSULT) === "1" && !(S.profils && S.profils.actif()); } catch (e) { return false; } }
  function changerConsultation(on) { try { if (on) sessionStorage.setItem(CONSULT, "1"); else sessionStorage.removeItem(CONSULT); } catch (e) {} reconstruire(); }

  var etat = {};
  function calculer() {
    if (consultation()) { etat = { consult: true, d: null, travail: PAL.length - 1 }; return; }
    var d = S.get("ga-diagnostic");
    var atteint = d ? PAL.indexOf(d.palierAtteint) : -1;
    var memo = S.get("ga-progression") || {};
    if (d) {
      if (typeof memo.meilleur !== "number" || atteint > memo.meilleur) {
        memo = { meilleur: atteint, date: d.date };
        S.set("ga-progression", memo);
      }
      atteint = Math.max(atteint, memo.meilleur);
    }
    etat = { d: d, travail: d ? Math.min(PAL.length - 1, Math.max(0, PALIER_SUIVANT_OUVERT ? atteint + 1 : atteint)) : -1 };
  }
  function ouvert(code) { return NIV[code] !== undefined && (etat.consult || (!!etat.d && NIV[code] <= etat.travail)); }
  function niveauDe(code) { return NIV[code] === undefined ? null : PAL[NIV[code]]; }
  function texteNiveau() { return etat.d ? "Vous travaillez jusqu'au niveau " + PAL[etat.travail] + " (test du " + new Date(etat.d.date).toLocaleDateString("fr-FR") + ")." : ""; }

  /* Styles des verrous : shared/style.css */

  function boite(titre, texte, cls) {
    var b = document.createElement("div");
    b.className = "verrou-box pv-ajout" + (cls ? " " + cls : "");
    b.innerHTML = "<b>🔒 " + titre + "</b>" + texte;
    return b;
  }
  function lienTest(t) { return ' <a href="diagnostic.html">' + (t || "Repasser le test diagnostic") + "</a>"; }

  /* Contenus mis de côté (jamais détruits), pour pouvoir les rendre sans recharger la page */
  var caches = [];
  function cacherEnfants(el, garder) {
    var frag = document.createDocumentFragment();
    [].slice.call(el.childNodes).forEach(function (n) {
      if (!(garder && n.nodeType === 1 && n.matches(garder))) frag.appendChild(n);
    });
    caches.push({ el: el, frag: frag });
  }
  function cacherApres(h3) {
    var noeuds = [], n = h3.nextSibling;
    while (n && !(n.nodeType === 1 && n.tagName === "H3")) { var s = n.nextSibling; noeuds.push(n); n.parentNode.removeChild(n); n = s; }
    caches.push({ apres: h3, noeuds: noeuds });
  }
  function toutRendre() {
    document.querySelectorAll(".pv-ajout").forEach(function (e) { e.remove(); });
    for (var i = caches.length - 1; i >= 0; i--) {
      var c = caches[i];
      if (c.apres) { var ref = c.apres.nextSibling; c.noeuds.forEach(function (n) { c.apres.parentNode.insertBefore(n, ref); }); }
      else c.el.appendChild(c.frag);
    }
    caches = [];
    document.querySelectorAll(".pv-cache").forEach(function (e) { e.classList.remove("pv-cache"); });
    document.querySelectorAll(".verrou").forEach(function (e) { e.classList.remove("verrou"); e.removeAttribute("data-verrou"); e.removeAttribute("aria-disabled"); if (e.hasAttribute("data-href")) { e.setAttribute("href", e.getAttribute("data-href")); e.removeAttribute("data-href"); e.removeAttribute("role"); e.removeAttribute("tabindex"); } });
    document.querySelectorAll("[data-pv-texte]").forEach(function (o) { o.textContent = o.getAttribute("data-pv-texte"); o.removeAttribute("data-pv-texte"); o.disabled = false; });
    document.querySelectorAll(".sommaire .lock").forEach(function (e) { e.remove(); });
  }
  function desactiver(o, suffixe) {
    if (!o.hasAttribute("data-pv-texte")) o.setAttribute("data-pv-texte", o.textContent);
    o.disabled = true; o.textContent = o.getAttribute("data-pv-texte") + suffixe;
  }
  function badgeSommaire(ancre, niv) {
    var a = document.querySelector('.sommaire a[href="#' + ancre + '"]');
    if (!a || a.querySelector(".lock")) return;
    var v = document.createElement("span"); v.className = "lock"; v.textContent = "🔒 " + niv; a.appendChild(v);
  }

  function appliquer() {
    toutRendre();
    calculer();
    var d = etat.d;
    var main = document.querySelector("main");

    if (etat.consult) {
      var hd = document.querySelector("header");
      if (hd) {
        var bc = document.createElement("p"); bc.className = "consultation pv-ajout";
        bc.innerHTML = "<span><b>Mode consultation</b> : tout est ouvert, rien n'est enregistré.</span>";
        var bq = document.createElement("button"); bq.type = "button"; bq.className = "ghost"; bq.textContent = "Quitter ce mode";
        bq.addEventListener("click", function () { changerConsultation(false); });
        bc.appendChild(bq); hd.appendChild(bc);
      }
      return;
    }
    /* Menu : rubriques verrouillées avant le premier test */
    if (!d) document.querySelectorAll(".appnav a").forEach(function (a) {
      var h = (a.getAttribute("href") || "").split("#")[0];
      if (h && LIBRES.indexOf(h) < 0 && !a.classList.contains("brand") && a.getAttribute("role") !== "button") a.classList.add("verrou");
    });

    function pageEntiere(titre, texte) {
      cacherEnfants(main);
      document.querySelectorAll("header .toc, header .bar, header nav, header .pick, header .filter, header .legend, header details").forEach(function (e) { e.classList.add("pv-cache"); });
      main.appendChild(boite(titre, texte, "pv-page-box"));
    }

    var profil = S.profils ? S.profils.actif() : { pseudo: "" };
    /* Leçon d'un marqueur : toujours ouverte */
    var mLecon = /^lecon-([a-z])-([a-z]+)\.html$/.exec(page);
    if (mLecon && main) {
      var hl = document.querySelector("header");
      if (hl && !profil) {
        var pn = document.createElement("p"); pn.className = "pv-note pv-ajout pv-lecon";
        pn.innerHTML = "Vous lisez sans profil : vos réponses aux questions ne sont pas enregistrées. <a href=\"profil.html?retour=" + encodeURIComponent(page + location.hash) + "\">Créer ou choisir mon profil</a>";
        hl.appendChild(pn);
      } else if (hl && !d) {
        var pt = document.createElement("p"); pt.className = "pv-note pv-ajout pv-lecon";
        pt.innerHTML = "Le test diagnostic vous dira quelles leçons travailler en priorité." + lienTest("Passer le test diagnostic");
        hl.appendChild(pt);
      }
      if (d) [].slice.call(main.children).filter(function (e) { return e.matches("section.s"); }).forEach(function (sec) {
        var lv = sec.querySelector(".lv");
        var m = lv && /([ABC][12])/.exec(lv.textContent);
        if (!m || PAL.indexOf(m[1]) <= etat.travail) return;
        var info = document.createElement("p"); info.className = "pv-note pv-ajout pv-au-dela";
        info.textContent = "Partie de niveau " + m[1] + ", au-delà de votre niveau de travail (" + PAL[etat.travail] + ") : vous pouvez la lire dès maintenant, elle vous servira surtout plus tard.";
        var h2 = sec.querySelector("h2");
        if (h2 && lv.parentNode === sec) lv.insertAdjacentElement("afterend", info);
        else if (h2) h2.insertAdjacentElement("afterend", info);
        else sec.insertBefore(info, sec.firstChild);
      });
      return;
    }

    if (!profil && main && (LIBRES.indexOf(page) < 0 || page === "diagnostic.html")) {
      pageEntiere("Choisissez d'abord votre profil", "Chaque élève a son profil : c'est lui qui garde le résultat du test et ce que vous avez débloqué. Les onglets ouverts depuis un lien de l'application le reprennent ; un onglet ouvert autrement demande de le choisir à nouveau : c'est voulu, pour que plusieurs élèves puissent utiliser le même ordinateur. <a href=\"profil.html?retour=" + encodeURIComponent(page + location.hash) + "\">Créer ou choisir mon profil</a>, puis vous reviendrez ici.<br><span class=\"pv-note\">Enseignant ou parent ? <a href=\"#\" data-consulter>Consulter sans profil</a> : tout est ouvert dans cet onglet, rien n'est enregistré.</span>");
      return;
    }
    if (!d && LIBRES.indexOf(page) < 0 && main) {
      pageEntiere("Commencez par le test diagnostic", "Cette partie s'ouvrira après le test. Il situe votre niveau et débloque les leçons, les exercices et les règles qui vous correspondent." + lienTest("Passer le test diagnostic"));
      return;
    }

    /* Travailler un marqueur */
    if (page === "marqueurs.html") {
      document.querySelectorAll("article.mk").forEach(function (art) {
        var c = art.getAttribute("data-ancre");
        if (ouvert(c)) return;
        cacherEnfants(art, "h2");
        art.classList.add("verrou"); art.setAttribute("data-verrou", niveauDe(c));
        art.appendChild(boite("Marqueur verrouillé", "Il se débloque au niveau " + niveauDe(c) + ". " + texteNiveau() + lienTest()));
        badgeSommaire(c, niveauDe(c));
      });
      var sel = document.getElementById("sel");
      if (sel) [].forEach.call(sel.options, function (o) { if (o.value && !ouvert(o.value)) desactiver(o, " 🔒"); });
    }

    /* Toutes les règles */
    if (page === "regles.html") {
      document.querySelectorAll(".regle h3[id]").forEach(function (h3) {
        var c = h3.id;
        if (NIV[c] === undefined || ouvert(c)) return;
        cacherApres(h3);
        h3.insertAdjacentElement("afterend", boite("Règle verrouillée", "Elle se débloque au niveau " + niveauDe(c) + ". " + texteNiveau() + lienTest()));
      });
    }

    /* Atelier */
    if (page === "atelier.html") {
      var mk = document.getElementById("mk");
      if (mk) {
        [].forEach.call(mk.options, function (o) { if (!ouvert(o.value)) desactiver(o, " 🔒 " + niveauDe(o.value)); });
        if (mk.selectedOptions[0] && mk.selectedOptions[0].disabled) {
          var premier = [].filter.call(mk.options, function (o) { return !o.disabled; })[0];
          if (premier) { mk.value = premier.value; mk.dispatchEvent(new Event("change")); }
        }
      }
      ["lv", "lv2"].forEach(function (id) {
        var s = document.getElementById(id); if (!s) return;
        [].forEach.call(s.options, function (o) { if (PAL.indexOf(o.value) > etat.travail) desactiver(o, " 🔒"); });
        if (PAL.indexOf(s.value) > etat.travail) { s.value = PAL[etat.travail]; s.dispatchEvent(new Event("change")); }
      });
      var h = document.querySelector("header");
      if (h) { var p = document.createElement("p"); p.className = "pv-note pv-ajout"; p.innerHTML = "🔒 " + texteNiveau() + " Les marqueurs et niveaux au-delà se débloquent en repassant le test." + lienTest(); h.appendChild(p); }
    }

    /* Accueil */
    if (page === "index.html" || page === "") {
      /* Les cartes de leçons (#leconsList) ne sont jamais verrouillées : les leçons sont toujours ouvertes. */
      if (!d) document.querySelectorAll("#modules .card, #etapes .card").forEach(function (a) {
        var h = (a.getAttribute("href") || "").split("#")[0];
        if (LIBRES.indexOf(h) < 0) { a.classList.add("verrou"); a.title = "Passez d'abord le test diagnostic"; }
      });
      /* Encadré d'état sous l'appel au test (#etatDepart) ; l'appel lui-même est tenu à jour par index.html */
      var box = document.getElementById("etatDepart");
      if (box && !profil) {
        var t0 = document.createElement("p"); t0.className = "pv-note pv-ajout";
        t0.innerHTML = "Chaque élève a son profil, un simple pseudo : il garde votre résultat et ce que vous avez débloqué. Plusieurs élèves peuvent utiliser le même ordinateur. <a href=\"profil.html\">Créer ou choisir mon profil</a>";
        box.appendChild(t0);
      }
      if (box && d) {
        var nb = Object.keys(NIV).filter(ouvert).length;
        var t = document.createElement("p"); t.className = "pv-note pv-ajout";
        t.innerHTML = texteNiveau() + " " + nb + " marqueurs sur 34 sont ouverts. <a href=\"diagnostic.html\">Voir le détail du test et les leçons conseillées</a>";
        box.appendChild(t);
      }
    }
  }

  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("[data-consulter]");
    if (a) { e.preventDefault(); changerConsultation(true); }
  });

  window.PROGRESSION = {
    appliquer: appliquer,
    ouvert: function (c) { return ouvert(c); },
    niveauDe: niveauDe,
    fait: function () { return !!etat.d; },
    consultation: function () { return !!etat.consult; },
    consulter: changerConsultation,
    niveauTravail: function () { return etat.d ? PAL[etat.travail] : null; },
    PAL: PAL, NIV: NIV
  };
  appliquer();
  function reconstruire() {
    appliquer();
    /* Les questionnaires d'une page verrouillée en entier n'avaient pas pu être construits
       (contenu mis de côté au chargement) : on les construit maintenant qu'ils sont dans la page. */
    if (window.QUIZ_RENDRE) window.QUIZ_RENDRE();
    /* La page était verrouillée en entier : son sommaire n'avait pas été construit */
    if (window.SOMMAIRE_INIT && !document.querySelector(".sommaire")) window.SOMMAIRE_INIT();
    else if (window.SOMMAIRE) window.SOMMAIRE.route();
  }
  /* Un résultat arrivé de l'espace en ligne ou d'un autre onglet : seulement s'il concerne le profil actif,
     et sans recharger la page (les réponses en cours d'un questionnaire sont gardées). */
  S.surChange(function (vues, cles) {
    var a = S.profils && S.profils.actif();
    var utile = (cles || vues).some(function (k) {
      var base = k.replace(/@.*$/, ""), qui = k.indexOf("@") > 0 ? k.slice(k.indexOf("@") + 1) : null;
      if (base === "ga-profils") return true;
      return (base === "ga-diagnostic" || base === "ga-progression") && (!qui || (a && qui === a.id));
    });
    if (utile) reconstruire();
  });
})();
