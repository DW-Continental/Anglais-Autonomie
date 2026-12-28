/* Mes acquis (mes-acquis.html) : les 34 points en sphères (sept familles à ouvrir) ou en arbre.
   mes-acquis.html#V-T ouvre la famille et la fiche du point. États et règles : shared/suivi.js. */
(function () {
  var $ = function (id) { return document.getElementById(id); }, esc = OUTILS.esc, S = SUIVI;
  var X = 195, Y = 205, HAUT = 470, DS = { P: 60, C: 66, S: 76, D: 84 }, DA = { P: 14, C: 20, S: 26, D: 32 };
  var pts, ouverte = null, plis = [], sel = null, vue = "spheres";
  function px(n) { return Math.round(n * 10) / 10 + "px"; }
  function place(n, i, r) { var a = -Math.PI / 2 + i * 2 * Math.PI / n; return { a: a, x: X + r * Math.cos(a), y: Y + r * Math.sin(a) }; }
  function etat(p) { return p.v ? "À vérifier" : S.NOMS[p.e]; }
  function poser(el, st) { Object.keys(st).forEach(function (k) { if (k.slice(0, 2) === "--") el.style.setProperty(k, st[k]); else el.style[k] = st[k]; }); }
  function solides(f) { return f.points.filter(function (x) { var e = pts[x[0]].e; return e === "S" || e === "D"; }).length; }

  /* ---------- Sphères : les éléments sont créés une fois, puis déplacés (transitions CSS) ---------- */
  var EL = { liens: [], fam: [], racine: null, aide: null };
  function creer() {
    var sc = $("scene");
    function ajout(tag, cls) { var e = document.createElement(tag); e.className = cls; if (tag === "button") e.type = "button"; sc.appendChild(e); return e; }
    FAMILLES.forEach(function (f) { EL.liens.push({ f: ajout("span", "lien-sph bouge"), p: f.points.map(function () { return ajout("span", "lien-sph bouge"); }) }); });
    EL.racine = ajout("div", "racine bouge");
    FAMILLES.forEach(function (f, i) {
      var ps = f.points.map(function (x) { var b = ajout("button", "sph bouge"); b.dataset.code = x[0]; b.innerHTML = '<span class="halo" aria-hidden="true"></span><span>' + esc(x[2]) + "</span>"; return b; });
      EL.fam.push({ p: ps, b: null, i: i });
    });
    FAMILLES.forEach(function (f, i) {
      var b = ajout("button", "famille bouge"); b.dataset.f = i;
      b.innerHTML = '<span class="dedans">' + esc(f.court).replace(" ", "<br>") + '<br><span class="compte"></span><span class="refermer"><br>Refermer</span></span><span class="dessous">' + esc(f.mini) + "</span>";
      EL.fam[i].b = b;
    });
    EL.aide = ajout("p", "scene-aide"); EL.aide.textContent = "Touchez une sphère pour l'ouvrir.";
  }
  function lien(el, a, long, vu) { poser(el, { width: px(long), opacity: vu ? 1 : 0, transform: "rotate(" + a + "rad)" }); }
  function dessiner() {
    var d0 = ouverte === null ? 112 : 0;
    poser(EL.racine, { left: px(X - d0 / 2), top: px(Y - d0 / 2), width: px(d0), height: px(d0), opacity: d0 ? 1 : 0 });
    EL.racine.innerHTML = "<strong>" + S.solides(pts) + "</strong><span>solides<br>sur " + APP.lecons.length + "</span>";
    EL.aide.hidden = ouverte !== null;
    FAMILLES.forEach(function (f, i) {
      var ici = ouverte === i, c0 = place(FAMILLES.length, i, 142), n = f.points.length, grand = n <= 6, r = grand ? 132 : 145;
      f.points.forEach(function (x, j) {
        var p = pts[x[0]], c = place(n, j, r), t = (p.v ? 64 : DS[p.e]) * (grand ? 1.25 : 1), d = ici ? t : 0, cx = ici ? c.x : c0.x, cy = ici ? c.y : c0.y, b = EL.fam[i].p[j];
        b.className = "sph bouge e-" + p.e + (p.v ? " verifier" : "") + (sel === x[0] ? " choisi" : "");
        b.setAttribute("aria-label", x[1] + " : " + etat(p)); b.setAttribute("aria-pressed", sel === x[0]);
        poser(b, { left: px(cx - d / 2), top: px(cy - d / 2), width: px(d), height: px(d), opacity: ici ? 1 : 0, visibility: ici ? "visible" : "hidden" });
        lien(EL.liens[i].p[j], c.a, ici ? r - t / 2 - (p.v ? 9 : 0) : 0, ici);
      });
      var nb = solides(f), part = nb / n, d = 82 + 20 * part, x = c0.x, y = c0.y;
      if (ici) { x = X; y = Y; d = 112; } else if (ouverte !== null) { x = 36 + (i > ouverte ? i - 1 : i) * 63.6; y = 426; d = 40; }
      var b = EL.fam[i].b;
      b.className = "famille bouge" + (ici ? " centre" : ouverte !== null ? " mini" : "");
      b.querySelector(".compte").textContent = nb + " sur " + n;
      b.setAttribute("aria-expanded", ici); b.setAttribute("aria-label", f.nom + ", " + nb + " points solides sur " + n + (ici ? ", refermer" : ", ouvrir"));
      poser(b, { left: px(x - d / 2), top: px(y - d / 2), width: px(d), height: px(d), "--part": Math.round(part * 100) + "%" });
      lien(EL.liens[i].f, c0.a, ouverte === null ? 142 - d / 2 : 0, ouverte === null);
    });
  }
  /* La scène est dessinée pour 390 px : on l'agrandit ou on la réduit d'un bloc selon la place */
  function echelle() { var c = $("cadre"), k = Math.min(1.35, c.clientWidth / 390); if (!k) return; $("scene").style.transform = "translateX(-50%) scale(" + k + ")"; c.style.height = px(HAUT * k); }

  /* ---------- Fiche d'un point ---------- */
  function fiche(code) {
    var p = pts[code], l = APP.leconPour(code), P = PROGRESSION, texte, act = [], niv = P.niveauTravail();
    var profil = STOCK.profils.actif();
    if (!P.ouvert(code)) {
      texte = P.fait() ? "Ce point s'ouvre au niveau " + P.niveauDe(code) + ". Repassez le test quand vous avez progressé." : "Ce point s'ouvre après le test diagnostic.";
      act = [["diagnostic.html", P.fait() ? "Repasser le test" : "Passer le test"]];
    } else if (p.v) {
      texte = p.echec ? "La sphère s'est un peu contractée : une erreur est revenue depuis. Le pointillé garde la taille atteinte, cinq questions suffisent pour la retrouver."
        : "La sphère s'est un peu contractée : cela fait plusieurs jours. Le pointillé garde la taille atteinte, cinq questions suffisent pour la retrouver.";
      act = [["index.html?verifier=" + code, "Vérifier maintenant"], [l.href, "Revoir la leçon"]];
    } else if (p.e === "P") {
      texte = "Vous ne l'avez pas encore travaillé. Rien ne presse."; act = [[l.href, "Découvrir la leçon"]];
    } else {
      texte = p.e === "C" ? (p.premier ? "Il manque une série réussie, un autre jour, pour que ce point soit solide." : "Vous avez commencé. Une série réussie deux jours différents, et ce point sera solide.")
        : p.e === "S" ? "Réussi deux jours différents. On vérifiera dans quelques jours que c'est resté." : "Toujours juste plus d'une semaine après. C'est acquis pour longtemps.";
      /* Un point durable se travaille au niveau en cours, si la leçon va jusque-là */
      var haut = l.niveau.split("-").pop(), monte = p.e === "D" && niv && P.PAL.indexOf(niv) > 0 && P.PAL.indexOf(niv) <= P.PAL.indexOf(haut);
      act = [["atelier.html#" + code + (niv ? "@" + niv : ""), monte ? "Essayer le niveau " + niv : "M'entraîner"], [l.href, "Revoir la leçon"]];
    }
    if (!profil && !P.consultation()) act = [["profil.html?retour=mes-acquis.html", "Choisir mon profil"]];
    return "<span>" + texte + "</span>" + act.map(function (a, i) { return '<a class="' + (i ? "second" : "grand") + '" href="' + esc(a[0]) + '">' + esc(a[1]) + "</a>"; }).join("");
  }
  function montrerFiche() { $("fiche").hidden = !sel; $("fiche").innerHTML = sel ? "<strong>" + esc(S.nom(sel)) + ' <span class="fiche-e">' + etat(pts[sel]) + "</span></strong>" + fiche(sel) : ""; }

  /* ---------- Arbre ---------- */
  function arbre() {
    var tout = plis.length === FAMILLES.length;
    $("arbre").innerHTML = '<button type="button" class="second" id="toutPlier">' + (tout ? "Tout replier" : "Tout déployer") + "</button>" + FAMILLES.map(function (f, i) {
      var dep = plis.indexOf(i) >= 0, nb = solides(f), n = f.points.length;
      return '<div class="branche' + (dep ? " depliee" : "") + '"><button type="button" class="branche-t" data-pli="' + i + '" aria-expanded="' + dep + '"><span class="rond" aria-hidden="true"><i class="anneau" style="--part:' + Math.round(100 * nb / n) + "%;width:" + px(28 + 20 * nb / n) + ";height:" + px(28 + 20 * nb / n) + '"></i></span><span class="branche-n">' + esc(f.nom) + '</span><span class="branche-c">' + nb + " sur " + n + '</span><span class="plus" aria-hidden="true"></span></button>' +
        '<div class="deplie"><div>' + f.points.map(function (x) {
          var p = pts[x[0]], d = p.v ? 20 : DA[p.e];
          return '<div class="feuille"><span class="tige" aria-hidden="true" style="width:' + px(50 - (p.v ? 16 : d / 2)) + '"></span><button type="button" data-code="' + x[0] + '" aria-pressed="' + (sel === x[0]) + '"><span class="rond" aria-hidden="true"><i class="sph e-' + p.e + (p.v ? " verifier" : "") + '" style="width:' + px(d) + ";height:" + px(d) + '"><span class="halo"></span></i></span><span><span class="feuille-n">' + esc(x[1]) + '</span><span class="feuille-e">' + etat(p) + "</span></span></button>" +
            (sel === x[0] ? '<div class="fiche-point">' + fiche(x[0]) + "</div>" : "") + "</div>";
        }).join("") + "</div></div></div>";
    }).join("");
  }
  function rendre() {
    pts = S.actuels();
    $("sansProfil").hidden = !!STOCK.profils.actif() || PROGRESSION.consultation();
    $("spheres").hidden = vue !== "spheres"; $("arbre").hidden = vue !== "arbre";
    $("vueSpheres").setAttribute("aria-pressed", vue === "spheres"); $("vueArbre").setAttribute("aria-pressed", vue === "arbre");
    if (vue === "spheres") { dessiner(); montrerFiche(); echelle(); } else arbre();
  }

  $("scene").addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b) return;
    if (b.dataset.code) { sel = sel === b.dataset.code ? null : b.dataset.code; dessiner(); montrerFiche(); if (sel) $("fiche").scrollIntoView({ block: "nearest" }); return; }
    var i = +b.dataset.f; ouverte = ouverte === i ? null : i; sel = null; dessiner(); montrerFiche();
  });
  $("arbre").addEventListener("click", function (e) {
    var b = e.target.closest("button"), cible; if (!b) return;
    if (b.id === "toutPlier") { plis = plis.length === FAMILLES.length ? [] : FAMILLES.map(function (f, i) { return i; }); sel = null; cible = "#toutPlier"; }
    else if (b.dataset.pli) { var i = +b.dataset.pli, k = plis.indexOf(i); if (k >= 0) plis.splice(k, 1); else plis.push(i); sel = null; cible = '[data-pli="' + i + '"]';
      /* Animation : on change la classe avant de redessiner */
      b.parentNode.classList.toggle("depliee"); b.setAttribute("aria-expanded", k < 0); $("toutPlier").textContent = plis.length === FAMILLES.length ? "Tout replier" : "Tout déployer";
      $("arbre").querySelectorAll(".feuille .fiche-point").forEach(function (x) { x.remove(); }); $("arbre").querySelectorAll("[aria-pressed=true]").forEach(function (x) { x.setAttribute("aria-pressed", "false"); }); return; }
    else { sel = sel === b.dataset.code ? null : b.dataset.code; cible = '[data-code="' + b.dataset.code + '"]'; }
    arbre(); $("arbre").querySelector(cible).focus();
  });
  function changer(v) { vue = v; if (v === "arbre" && ouverte !== null && plis.indexOf(ouverte) < 0) plis.push(ouverte); sel = null; rendre(); }
  $("vueSpheres").onclick = function () { changer("spheres"); };
  $("vueArbre").onclick = function () { changer("arbre"); };
  function ancre() {
    var h = decodeURIComponent(location.hash.slice(1));
    FAMILLES.forEach(function (f, i) { f.points.forEach(function (x) { if (x[0] === h) { ouverte = i; sel = h; vue = "spheres"; } }); });
  }
  $("legende").innerHTML = ["P", "C", "S", "D"].map(function (e) { return '<span><span class="rond" aria-hidden="true"><i class="sph e-' + e + '" style="width:' + DA[e] + "px;height:" + DA[e] + 'px"></i></span>' + S.NOMS[e] + "</span>"; }).join("") +
    '<span><span class="rond" aria-hidden="true"><i class="sph e-S verifier" style="width:20px;height:20px"><span class="halo"></span></i></span>À vérifier</span>';
  creer(); ancre(); rendre();
  window.addEventListener("resize", echelle);
  window.addEventListener("hashchange", function () { ancre(); rendre(); });
  STOCK.surChange(rendre);
})();
