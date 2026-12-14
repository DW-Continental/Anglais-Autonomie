/* Service worker : met toute l'application en cache pour l'usage hors ligne.
   VERSION et FICHIERS sont écrits par sources-test/build_lecons.py : ne pas les modifier à la main.
   Une nouvelle version s'installe en arrière-plan, puis attend : shared/pwa.js propose à l'élève de
   recharger (bandeau « Nouvelle version »). Ainsi, une page ouverte ne reçoit jamais les scripts
   d'une autre version au milieu d'un exercice. */
const VERSION = "gp-74141b729f";
const FICHIERS = [
"acquis.html",
"atelier.html",
"bases.html",
"bibliographie.html",
"captures/accueil-mobile.webp",
"captures/lecon-large.webp",
"diagnostic.html",
"exemples.html",
"exemples/c-cond.json",
"exemples/c-ind.json",
"exemples/c-rel.json",
"exemples/c-sub.json",
"exemples/index.json",
"exemples/l-calq.json",
"exemples/l-fa.json",
"exemples/l-mot.json",
"exemples/l-reg.json",
"exemples/n-adj.json",
"exemples/n-det.json",
"exemples/n-gen.json",
"exemples/n-nb.json",
"exemples/n-pro.json",
"exemples/n-qt.json",
"exemples/o-hom.json",
"exemples/o-maj.json",
"exemples/o-orth.json",
"exemples/o-ponc.json",
"exemples/s-ord.json",
"exemples/s-prep.json",
"exemples/s-suj.json",
"exemples/t-lien.json",
"exemples/t-ref.json",
"exemples/t-rep.json",
"exemples/v-asp.json",
"exemples/v-aux.json",
"exemples/v-ed.json",
"exemples/v-gv.json",
"exemples/v-mod.json",
"exemples/v-nf.json",
"exemples/v-part.json",
"exemples/v-pass.json",
"exemples/v-s.json",
"exemples/v-t.json",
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
"shared/atelier-generateurs.js",
"shared/atelier-regles.js",
"shared/atelier.js",
"shared/correction.js",
"shared/diagnostic-donnees.js",
"shared/diagnostic.js",
"shared/exemples.js",
"shared/fiches.js",
"shared/nav.js",
"shared/outils.js",
"shared/polices/atkinson-hyperlegible-latin-400-normal.woff2",
"shared/polices/atkinson-hyperlegible-latin-700-normal.woff2",
"shared/polices/schibsted-grotesk-latin-variable.woff2",
"shared/progression.js",
"shared/pwa.js",
"shared/questions.js",
"shared/quiz.js",
"shared/registre.js",
"shared/sommaire.js",
"shared/stockage.js",
"shared/style.css",
"stats.html"
];
const BASE = new URL("./", self.location).pathname;
const LISTE = new Set(["", "index.html", ...FICHIERS]);
self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(["./", ...FICHIERS])));
});
self.addEventListener("message", e => {
  if (e.data && e.data.type === "SKIP_WAITING") self.skipWaiting();
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== location.origin || !url.pathname.startsWith(BASE)) return;
  /* Seuls les fichiers de l'application sont gardés : pas les outils ni le référentiel enseignant. */
  const garder = LISTE.has(url.pathname.slice(BASE.length));
  e.respondWith(caches.open(VERSION).then(c => c.match(req, { ignoreSearch: true }).then(r => {
    /* Stale-while-revalidate : on sert le cache tout de suite et on le rafraîchit en arrière-plan. */
    const reseau = fetch(req).then(n => { if (n.ok && garder) c.put(req, n.clone()); return n; })
      /* Hors ligne et page absente du cache : on affiche l'accueil plutôt qu'une erreur du navigateur. */
      .catch(() => r || (req.mode === "navigate" ? c.match("index.html") : Response.error()));
    return r || reseau;
  })));
});
