/* Barre de navigation commune, construite à partir du catalogue (registre.js). */
(function () {
  var A = window.APP; if (!A) return;
  var page = (location.pathname.split("/").pop() || "index.html");
  var css = document.createElement("style");
  css.textContent =
    ".appnav{display:block!important;margin:0!important;position:sticky;top:0;z-index:50;background:#151311;color:#ece8e2;font:600 15px/1.2 'Schibsted Grotesk',system-ui,sans-serif}" +
    ".appnav div{width:100%;max-width:1240px;margin:0 auto;padding:0 18px;display:flex;flex-wrap:wrap;align-items:center;gap:4px 18px;min-height:48px}" +
    ".appnav a{color:#ece8e2;text-decoration:none;padding:12px 0;border-bottom:3px solid transparent}" +
    ".appnav a:hover{color:#fff;border-bottom-color:#8a817a}" +
    ".appnav a[aria-current=page]{border-bottom-color:#ff8a70}" +
    ".appnav .brand{font-weight:700;margin-right:auto}" +
    ".appnav .profil-lien{border:2px solid #ff8a70;border-radius:18px;padding:6px 12px;margin:6px 0}" +
    "@media (max-width:700px){.appnav{position:static}}" +
    ".lessonlink{display:inline-block;margin-top:8px;font-weight:600;color:var(--acc)}";
  document.head.appendChild(css);
  var links = [["index.html", "Accueil"]].concat(A.modules.map(function (m) { return [m.href, m.titre]; }));
  if (A.lecons.length) links.push(["index.html#lecons", "Leçons"]);
  var nav = document.createElement("nav");
  nav.className = "appnav"; nav.setAttribute("aria-label", "Navigation de l'application");
  var inner = document.createElement("div");
  var brand = document.createElement("a"); brand.href = "index.html"; brand.className = "brand"; brand.textContent = A.titre;
  inner.appendChild(brand);
  links.forEach(function (l) {
    var a = document.createElement("a"); a.href = l[0]; a.textContent = l[1];
    if (l[0] === page || (page.indexOf("lecon-") === 0 && l[1] === "Leçons")) a.setAttribute("aria-current", "page");
    inner.appendChild(a);
  });
  if (document.querySelector(".prof") && !document.getElementById("profBtn")) {
    var pb = document.createElement("a"); pb.href = "#"; pb.setAttribute("role", "button"); pb.setAttribute("aria-pressed", "false");
    pb.textContent = "Termes anglais";
    pb.addEventListener("click", function (e) { e.preventDefault(); var on = document.body.classList.toggle("showprof"); pb.setAttribute("aria-pressed", on); });
    inner.appendChild(pb);
  }
  if (window.AFFICHAGE) inner.appendChild(window.AFFICHAGE.boutons());
  if (window.STOCK && window.STOCK.profils) {
    var pr = window.STOCK.profils.actif();
    var pa = document.createElement("a"); pa.href = "profil.html"; pa.className = "profil-lien";
    pa.textContent = pr ? "👤 " + pr.pseudo : "👤 Choisir mon profil";
    if (page === "profil.html") pa.setAttribute("aria-current", "page");
    inner.appendChild(pa);
  }
  nav.appendChild(inner);
  document.body.insertBefore(nav, document.body.firstChild);
  /* Lien vers la leçon d'un marqueur, utilisable par toutes les pages */
  window.APP.leconPour = function (code) {
    for (var i = 0; i < A.lecons.length; i++) if (A.lecons[i].code === code) return A.lecons[i];
    return null;
  };
})();
