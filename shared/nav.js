/* Barre de navigation commune, construite à partir du catalogue (registre.js).
   Sur téléphone (700 px et moins), les liens sont rangés derrière un bouton « Menu » :
   seuls le titre, le profil et ce bouton restent visibles. Styles : shared/style.css (.appnav). */
(function () {
  var A = window.APP; if (!A) return;
  var page = (location.pathname.split("/").pop() || "index.html");
  var links = [["index.html", "Accueil"], ["mes-acquis.html", "Mes acquis"]].concat(A.modules.map(function (m) { return [m.href, m.titre]; }));
  if (A.lecons.length) links.push(["lecons.html", "Leçons"]);
  var nav = document.createElement("nav");
  nav.className = "appnav"; nav.setAttribute("aria-label", "Navigation de l'application");
  var inner = document.createElement("div"); inner.className = "appnav-in";
  var brand = document.createElement("a"); brand.href = "index.html"; brand.className = "brand"; brand.textContent = A.titre;
  inner.appendChild(brand);

  var liens = document.createElement("div"); liens.className = "liens"; liens.id = "appnav-liens";
  links.forEach(function (l) {
    var a = document.createElement("a"); a.href = l[0]; a.textContent = l[1];
    if (l[0] === page || (page.indexOf("lecon-") === 0 && l[1] === "Leçons")) a.setAttribute("aria-current", "page");
    liens.appendChild(a);
  });
  if (document.querySelector(".prof") && !document.getElementById("profBtn")) {
    var pb = document.createElement("button"); pb.type = "button"; pb.className = "termes"; pb.setAttribute("aria-pressed", "false");
    pb.textContent = "Termes anglais";
    pb.addEventListener("click", function () { var on = document.body.classList.toggle("showprof"); pb.setAttribute("aria-pressed", on); });
    liens.appendChild(pb);
  }
  if (window.AFFICHAGE) liens.appendChild(window.AFFICHAGE.boutons());
  inner.appendChild(liens);

  if (window.STOCK && window.STOCK.profils) {
    var pr = window.STOCK.profils.actif();
    var pa = document.createElement("a"); pa.href = "profil.html"; pa.className = "profil-lien";
    pa.textContent = pr ? pr.pseudo : "Choisir mon profil";
    pa.insertAdjacentHTML("afterbegin", OUTILS.icone("profil") + " ");
    if (page === "profil.html") pa.setAttribute("aria-current", "page");
    inner.appendChild(pa);
  }

  var menu = document.createElement("button");
  menu.type = "button"; menu.className = "menu-btn";
  menu.setAttribute("aria-expanded", "false"); menu.setAttribute("aria-controls", "appnav-liens");
  menu.innerHTML = '<span aria-hidden="true">☰</span> Menu';
  menu.addEventListener("click", function () {
    var ouvert = nav.classList.toggle("ouvert");
    menu.setAttribute("aria-expanded", ouvert ? "true" : "false");
  });
  /* Échap referme le menu et rend la main au bouton */
  nav.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && nav.classList.contains("ouvert")) { nav.classList.remove("ouvert"); menu.setAttribute("aria-expanded", "false"); menu.focus(); }
  });
  inner.appendChild(menu);

  nav.appendChild(inner);
  document.body.insertBefore(nav, document.body.firstChild);
  /* Lien vers la leçon d'un marqueur, utilisable par toutes les pages */
  window.APP.leconPour = function (code) {
    for (var i = 0; i < A.lecons.length; i++) if (A.lecons[i].code === code) return A.lecons[i];
    return null;
  };
})();
