/* Petits outils communs à toutes les pages (et aux tests Node) :
   OUTILS.esc(texte)      → texte échappé pour du HTML (& < > " ')
   OUTILS.melanger(liste) → copie mélangée (Fisher-Yates : chaque ordre a la même probabilité).
   OUTILS.icone(nom, sens) → icône « cadenas » ou « profil » (dessins dans shared/style.css). Avec « sens », le lecteur
                            d'écran le lit ; sans, l'icône est décorative. */
(function (g) {
  var ENT = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return ENT[c]; }); }
  g.OUTILS = {
    esc: esc,
    icone: function (nom, sens) { return '<span class="ic ic-' + nom + '" ' + (sens ? 'role="img" aria-label="' + esc(sens) + '"' : 'aria-hidden="true"') + "></span>"; },
    melanger: function (a) {
      a = a.slice();
      for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; }
      return a;
    }
  };
})(typeof window !== "undefined" ? window : globalThis);
