/* « Travailler un marqueur » : chaque fiche est un fichier à part (marqueurs/v-t.html…),
   chargé seulement quand l'élève l'ouvre. marqueurs.html ne garde que les titres : la page
   reste légère sur téléphone, et le service worker garde toutes les fiches pour le hors-ligne.
   Une fiche verrouillée par progression.js n'est pas chargée ; elle le sera dès qu'elle s'ouvre.
   Les questions de vérification d'une fiche sont dans <script type="application/json" data-quiz="CODE">. */
(function () {
  function charger(art) {
    if (art.hidden || art.classList.contains("verrou") || art.dataset.etat) return;
    art.dataset.etat = "chargement";
    var attente = document.createElement("p");
    attente.className = "note fiche-attente"; attente.textContent = "Chargement de la fiche…";
    art.appendChild(attente);
    fetch(art.dataset.src).then(function (r) {
      if (!r.ok) throw new Error(r.status);
      return r.text();
    }).then(function (html) {
      attente.remove();
      art.insertAdjacentHTML("beforeend", html);
      art.querySelectorAll("script[data-quiz]").forEach(function (s) {
        window.QUIZ = window.QUIZ || {};
        try { window.QUIZ[s.dataset.quiz] = JSON.parse(s.textContent); } catch (e) {}
      });
      if (window.QUIZ_RENDRE) window.QUIZ_RENDRE(art);
      if (window.EXEMPLES) window.EXEMPLES.bloc(art, art.dataset.ancre);  /* « Dans les textes », s'il y a des exemples */
      art.dataset.etat = "pret";
    }).catch(function () {
      attente.textContent = "La fiche n'a pas pu être chargée. Vérifiez la connexion, puis rechargez la page.";
      delete art.dataset.etat;
    });
  }
  function verifier() { document.querySelectorAll("article.mk[data-src]").forEach(charger); }

  document.addEventListener("DOMContentLoaded", function () {
    var arts = document.querySelectorAll("article.mk[data-src]");
    if (!arts.length) return;
    /* Le sommaire (hidden) et les verrous (class) décident de ce qui s'affiche : on suit leurs changements. */
    var obs = new MutationObserver(verifier);
    arts.forEach(function (a) { obs.observe(a, { attributes: true, attributeFilter: ["hidden", "class"] }); });
    verifier();

    /* Menu de choix du marqueur */
    var sel = document.getElementById("sel");
    if (sel) {
      sel.insertAdjacentHTML("afterbegin", '<option value="">Choisir un marqueur…</option>');
      var sync = function () { var c = decodeURIComponent(location.hash.slice(1)); sel.value = document.getElementById("mk-" + c) ? c : ""; };
      sel.addEventListener("change", function () { if (sel.value) location.hash = sel.value; });
      window.addEventListener("hashchange", sync); sync();
    }
  });

  /* Boutons « Afficher / Masquer le corrigé » */
  document.addEventListener("click", function (e) {
    var b = e.target.closest(".tog"); if (!b) return;
    var k = b.parentElement.querySelector(".blk"); var on = k.classList.toggle("show");
    b.setAttribute("aria-pressed", on);
    b.textContent = on ? b.textContent.replace("Afficher", "Masquer") : b.textContent.replace("Masquer", "Afficher");
  });

  /* Production écrite non enregistrée : on prévient avant de quitter la page */
  window.addEventListener("beforeunload", function (e) {
    if ([].some.call(document.querySelectorAll("textarea[id^='wr-']"), function (t) { return t.value.trim(); })) { e.preventDefault(); e.returnValue = ""; }
  });
})();
