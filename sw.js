/* Service worker : met toute l'application en cache pour l'usage hors ligne. */
const VERSION = "gp-9e9db1f220";
const FICHIERS = [
"acquis.html",
"atelier.html",
"bases.html",
"bibliographie.html",
"diagnostic.html",
"icons/apple-touch-icon.png",
"icons/favicon-32.png",
"icons/icon-192.png",
"icons/icon-512.png",
"icons/icon-maskable-512.png",
"index.html",
"lecon-c-cond.html",
"lecon-c-ind.html",
"lecon-c-rel.html",
"lecon-c-sub.html",
"lecon-l-calq.html",
"lecon-l-fa.html",
"lecon-l-mot.html",
"lecon-l-reg.html",
"lecon-n-adj.html",
"lecon-n-det.html",
"lecon-n-gen.html",
"lecon-n-nb.html",
"lecon-n-pro.html",
"lecon-n-qt.html",
"lecon-o-hom.html",
"lecon-o-maj.html",
"lecon-o-orth.html",
"lecon-o-ponc.html",
"lecon-s-ord.html",
"lecon-s-prep.html",
"lecon-s-suj.html",
"lecon-t-lien.html",
"lecon-t-ref.html",
"lecon-t-rep.html",
"lecon-v-asp.html",
"lecon-v-aux.html",
"lecon-v-ed.html",
"lecon-v-gv.html",
"lecon-v-mod.html",
"lecon-v-nf.html",
"lecon-v-part.html",
"lecon-v-pass.html",
"lecon-v-s.html",
"lecon-v-t.html",
"manifest.webmanifest",
"marqueurs.html",
"marqueurs/c-cond.html",
"marqueurs/c-ind.html",
"marqueurs/c-rel.html",
"marqueurs/c-sub.html",
"marqueurs/l-calq.html",
"marqueurs/l-fa.html",
"marqueurs/l-mot.html",
"marqueurs/l-reg.html",
"marqueurs/n-adj.html",
"marqueurs/n-det.html",
"marqueurs/n-gen.html",
"marqueurs/n-nb.html",
"marqueurs/n-pro.html",
"marqueurs/n-qt.html",
"marqueurs/o-hom.html",
"marqueurs/o-maj.html",
"marqueurs/o-orth.html",
"marqueurs/o-ponc.html",
"marqueurs/s-ord.html",
"marqueurs/s-prep.html",
"marqueurs/s-suj.html",
"marqueurs/t-lien.html",
"marqueurs/t-ref.html",
"marqueurs/t-rep.html",
"marqueurs/v-asp.html",
"marqueurs/v-aux.html",
"marqueurs/v-ed.html",
"marqueurs/v-gv.html",
"marqueurs/v-mod.html",
"marqueurs/v-nf.html",
"marqueurs/v-part.html",
"marqueurs/v-pass.html",
"marqueurs/v-s.html",
"marqueurs/v-t.html",
"profil.html",
"regles.html",
"shared/affichage.js",
"shared/atelier.js",
"shared/diagnostic-donnees.js",
"shared/diagnostic.js",
"shared/fiches.js",
"shared/nav.js",
"shared/polices/atkinson-hyperlegible-latin-400-normal.woff2",
"shared/polices/atkinson-hyperlegible-latin-700-normal.woff2",
"shared/progression.js",
"shared/pwa.js",
"shared/questions.js",
"shared/quiz.js",
"shared/registre.js",
"shared/sommaire.js",
"shared/stockage.js",
"shared/style.css"
];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(["./", ...FICHIERS])).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION && k !== "polices-web").map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.hostname === "fonts.googleapis.com" || url.hostname === "fonts.gstatic.com") {
    e.respondWith(caches.open("polices-web").then(c => c.match(req).then(r => r || fetch(req).then(n => { c.put(req, n.clone()); return n; }))));
    return;
  }
  if (url.origin !== location.origin) return;
  e.respondWith(caches.open(VERSION).then(c => c.match(req, { ignoreSearch: true }).then(r => {
    /* Stale-while-revalidate : on sert le cache tout de suite et on le rafraîchit en arrière-plan. */
    const reseau = fetch(req).then(n => { if (n.ok) c.put(req, n.clone()); return n; })
      /* Hors ligne et page absente du cache : on affiche l'accueil plutôt qu'une erreur du navigateur. */
      .catch(() => r || (req.mode === "navigate" ? c.match("index.html") : Response.error()));
    return r || reseau;
  })));
});
