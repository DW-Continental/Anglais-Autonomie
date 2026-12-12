/* Sommaire d'entrée commun.
   Une page qui porte <main data-sommaire> s'ouvre sur un sommaire épuré ; chaque partie
   (main > section.s, ou main > article.mk) s'affiche seule quand on la choisit.
   L'ancre de l'adresse (#s3, #V-ASP…) ouvre directement la partie qui la contient.
   Options sur une partie : data-titre (titre dans le sommaire), data-groupe (regroupement),
   data-ancre (ancre à utiliser à la place de l'id). */
(function () {
  function init() {
    var main = document.querySelector("main[data-sommaire]");
    if (!main || main.querySelector(":scope > .sommaire")) return;
    var parts = [].slice.call(main.children).filter(function (e) {
      return e.matches("section.s, article.mk");
    });
    if (!parts.length) return;
    parts.forEach(function (p, i) { if (!p.id) p.id = "partie-" + (i + 1); });
    function ancre(p) { return p.getAttribute("data-ancre") || p.id; }

    function titre(p) {
      if (p.getAttribute("data-titre")) return { num: "", txt: p.getAttribute("data-titre") };
      var h = p.querySelector("h2");
      if (!h) return { num: "", txt: "Vérifiez vos acquis" };
      var code = h.querySelector(".code");
      var t = h.textContent.replace(/\s+/g, " ").trim();
      if (code) return { num: code.textContent.trim(), txt: t.slice(code.textContent.trim().length).trim() };
      var m = /^(\d+)\.\s*(.*)$/.exec(t) || /^([A-Z]) · (.*)$/.exec(t);
      return m ? { num: m[1], txt: m[2] } : { num: "", txt: t };
    }

    var css = document.createElement("style");
    css.textContent =
      ".sommaire{margin:26px 0 40px}" +
      ".sommaire h2{font-size:30px;line-height:1.2;color:var(--ink);margin:0 0 14px;font-weight:700}" +
      ".sommaire h3{font-size:23px;line-height:1.25;color:var(--ink);margin:34px 0 10px;font-weight:700;padding:6px 0 6px 12px;border-left:5px solid var(--acc)}" +
      ".sommaire ol{list-style:none;margin:0;padding:0;border-top:1px solid var(--line)}" +
      ".sommaire li{border-bottom:1px solid var(--line)}" +
      ".sommaire li>a{display:flex;align-items:baseline;gap:16px;padding:13px 4px;color:var(--ink);text-decoration:none;font-size:20px;line-height:1.35}" +
      ".sommaire li>a:hover .t,.sommaire li>a:focus-visible .t{color:var(--acc)}" +
      ".sommaire .num{flex:0 0 auto;min-width:2.2em;color:var(--acc);font-weight:700;font-size:16px}" +
      ".sommaire .num.code{min-width:4.6em}" +
      ".sommaire .lock{margin-left:auto;font-size:14px;color:var(--mute);white-space:nowrap}" +
      ".sommaire .sub{display:flex;flex-wrap:wrap;gap:2px 14px;margin:-6px 0 12px 56px;font-size:14px}" +
      ".sommaire .sub a{color:var(--mute);text-decoration:none}.sommaire .sub a:hover{color:var(--acc);text-decoration:underline}" +
      ".retour{display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;margin:18px 0 0;font-size:15px}" +
      ".retour a,.suite a{color:var(--acc);font-weight:600;text-decoration:none}.retour a:hover,.suite a:hover{text-decoration:underline}" +
      ".retour .ou{color:var(--mute)}" +
      ".suite{display:flex;justify-content:space-between;gap:14px;flex-wrap:wrap;margin:10px 0 30px;padding-top:14px;border-top:1px solid var(--line);font-size:16px}" +
      ".suite .nx{margin-left:auto;text-align:right}" +
      "@media (max-width:600px){.sommaire li>a{font-size:18px;gap:10px}.sommaire .num.code{min-width:4.2em}.sommaire .sub{margin-left:0}}";
    document.head.appendChild(css);

    /* L'ancienne liste de liens de l'en-tête fait doublon */
    var vieux = document.querySelector("header .toc");
    if (vieux) vieux.remove();

    /* Construction du sommaire */
    var som = document.createElement("nav");
    som.className = "sommaire";
    som.setAttribute("aria-label", "Sommaire");
    som.innerHTML = "<h2>Sommaire</h2>";
    var groupeCourant = null, ol = null;
    parts.forEach(function (p) {
      var g = p.getAttribute("data-groupe");
      if (!ol || g !== groupeCourant) {
        if (g) { var hg = document.createElement("h3"); hg.textContent = g; som.appendChild(hg); }
        ol = document.createElement("ol"); som.appendChild(ol); groupeCourant = g;
      }
      var t = titre(p);
      var li = document.createElement("li");
      var a = document.createElement("a");
      a.href = "#" + ancre(p);
      var n = document.createElement("span");
      n.className = "num" + (/-/.test(t.num) ? " code" : "");
      n.textContent = t.num;
      var s = document.createElement("span");
      s.className = "t"; s.textContent = t.txt;
      a.appendChild(n); a.appendChild(s);
      if (p.getAttribute("data-verrou")) { var v = document.createElement("span"); v.className = "lock"; v.textContent = "🔒 " + p.getAttribute("data-verrou"); a.appendChild(v); }
      li.appendChild(a);
      /* Sous-parties identifiées (par exemple les marqueurs d'un domaine) */
      var subs = [].slice.call(p.querySelectorAll("h3[id]")).filter(function (h) { return /^[A-Z]-[A-Z]+$/.test(h.id); });
      if (subs.length) {
        var d = document.createElement("div"); d.className = "sub";
        subs.forEach(function (h) {
          var x = document.createElement("a"); x.href = "#" + h.id; x.textContent = h.id;
          x.title = h.textContent.replace(/\s+/g, " ").trim();
          d.appendChild(x);
        });
        li.appendChild(d);
      }
      ol.appendChild(li);
    });
    main.insertBefore(som, main.firstChild);

    /* Barre « retour au sommaire » et liens précédent / suivant */
    var retour = document.createElement("p");
    retour.className = "retour";
    main.insertBefore(retour, som.nextSibling);
    var suite = document.createElement("nav");
    suite.className = "suite";
    suite.setAttribute("aria-label", "Parties voisines");
    main.appendChild(suite);

    function lien(p, cls, prefixe) {
      var t = titre(p);
      return '<a class="' + cls + '" href="#' + ancre(p) + '">' + prefixe + (t.num ? t.num + " · " : "") + t.txt.replace(/</g, "&lt;") + "</a>";
    }

    function cible(h) {
      if (!h) return null;
      var el = document.getElementById(h) || document.getElementById("mk-" + h);
      if (!el) for (var i = 0; i < parts.length; i++) if (ancre(parts[i]) === h) el = parts[i];
      if (!el) return null;
      for (var j = 0; j < parts.length; j++) if (parts[j] === el || parts[j].contains(el)) return { part: parts[j], el: el, i: j };
      return null;
    }

    function route() {
      var h = decodeURIComponent(location.hash.slice(1));
      var c = cible(h);
      parts.forEach(function (p) { p.hidden = !c || p !== c.part; });
      som.hidden = !!c;
      retour.hidden = suite.hidden = !c;
      document.body.classList.toggle("en-partie", !!c);
      if (!c) { window.scrollTo(0, 0); return; }
      var t = titre(c.part);
      retour.innerHTML = '<a href="#">← Sommaire</a><span class="ou">' + (t.num ? t.num + " · " : "") + t.txt.replace(/</g, "&lt;") + "</span>";
      suite.innerHTML = (c.i > 0 ? lien(parts[c.i - 1], "pv", "← ") : "") +
        (c.i < parts.length - 1 ? lien(parts[c.i + 1], "nx", "").replace(/<\/a>$/, " →</a>") : "");
      if (c.el === c.part) window.scrollTo(0, 0);
      else requestAnimationFrame(function () { c.el.scrollIntoView(); });
      document.dispatchEvent(new CustomEvent("sommaire:partie", { detail: { id: c.part.id, ancre: h } }));
    }
    /* « ← Sommaire » : enlever l'ancre */
    retour.addEventListener("click", function (e) {
      if (e.target.closest('a[href="#"]')) {
        e.preventDefault();
        history.pushState(null, "", location.pathname + location.search);
        route();
      }
    });
    window.addEventListener("hashchange", route);
    window.addEventListener("popstate", route);
    window.SOMMAIRE = { route: route };
    route();
  }
  window.SOMMAIRE_INIT = init;
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
