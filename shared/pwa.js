/* Installation sur l'écran d'accueil et fonctionnement hors ligne.
   Quand une nouvelle version de l'application est prête, un bandeau propose de recharger :
   l'élève choisit le moment (pas au milieu d'un exercice). Styles : shared/style.css (.maj-dispo). */
(function () {
  if (!("serviceWorker" in navigator)) return;
  if (location.protocol !== "https:" && location.hostname !== "localhost" && location.hostname !== "127.0.0.1") return;
  var demande = false;
  function proposer(w) {
    if (!w || document.querySelector(".maj-dispo")) return;
    var b = document.createElement("div");
    b.className = "maj-dispo"; b.setAttribute("role", "status");
    b.innerHTML = "<b>Une nouvelle version de l'application est prête.</b><span>Terminez votre exercice, puis mettez à jour : la page se recharge.</span>";
    var ok = document.createElement("button"); ok.type = "button"; ok.textContent = "Mettre à jour";
    ok.addEventListener("click", function () { demande = true; ok.disabled = true; w.postMessage({ type: "SKIP_WAITING" }); });
    var plus = document.createElement("button"); plus.type = "button"; plus.className = "ghost"; plus.textContent = "Plus tard";
    plus.addEventListener("click", function () { b.remove(); });
    b.appendChild(ok); b.appendChild(plus);
    document.body.appendChild(b);
  }
  navigator.serviceWorker.addEventListener("controllerchange", function () { if (demande) location.reload(); });
  window.addEventListener("load", function () {
    navigator.serviceWorker.register("sw.js").then(function (reg) {
      if (reg.waiting && navigator.serviceWorker.controller) proposer(reg.waiting);
      reg.addEventListener("updatefound", function () {
        var w = reg.installing; if (!w) return;
        w.addEventListener("statechange", function () { if (w.state === "installed" && navigator.serviceWorker.controller) proposer(w); });
      });
      /* L'application installée peut rester ouverte des jours : on vérifie les mises à jour à chaque retour */
      document.addEventListener("visibilitychange", function () { if (document.visibilityState === "visible") reg.update().catch(function () {}); });
    }).catch(function () {});
  });
})();
