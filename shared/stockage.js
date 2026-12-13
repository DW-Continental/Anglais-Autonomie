/* Mémoire de l'application, avec profils d'élèves (version Parcours).
   - Plusieurs élèves peuvent utiliser le même navigateur : chacun crée son profil (un pseudo,
     rien d'autre) et le choisit en arrivant. Résultat du test, progression et réglages d'affichage
     sont rangés dans le profil actif.
   - Le profil actif est retenu pour l'onglet en cours seulement : sur un poste partagé, l'élève
     suivant choisit le sien. Exception : un onglet ouvert depuis un lien de l'application (clic,
     clic molette, « ouvrir dans un nouvel onglet ») reprend le profil de l'onglet d'origine, grâce à
     un relais qui ne vaut que quelques secondes (RELAIS_MS).
   - Lieux de stockage : le navigateur (localStorage), à défaut le nom de l'onglet (window.name), et,
     dans l'application en ligne sur claude.ai, un espace privé par compte (capacité db).
   STOCK.get(cle) / STOCK.set(cle, valeur) lisent et écrivent dans le profil actif.
   STOCK.profils : liste(), actif(), choisir(id), creer(pseudo), renommer(id, pseudo), supprimer(id), quitter(),
                   exporter(id) et importer(sauvegarde) : sauvegarde d'un profil pour le garder ou le changer d'appareil.
   STOCK.stats : noter(entrée) ajoute une activité au journal du profil actif ; journal() le relit (page stats.html). */
(function () {
  var PAR_PROFIL = ["ga-diagnostic", "ga-progression", "ga-affichage", "ga-vus", "ga-stats"];
  /* Journal d'activité (« ga-stats ») : { v, majLe, j: [entrées] }, une entrée par série corrigée,
     leçon ou fiche ouverte, test passé ou copie analysée. t : date (ms) ; s : source ; m : marqueur ;
     k : précision (partie des Bases, page) ; n : niveau ; ok / tot : bonnes réponses / questions. */
  var MAX_JOURNAL = 3000;
  function idEntree(e) { return [e.t, e.s, e.m || "", e.k || ""].join("|"); }
  function fusionStats(a, b) {
    var vu = {}, j = [];
    [a, b].forEach(function (x) {
      ((x && x.j) || []).forEach(function (e) { var id = idEntree(e); if (!vu[id]) { vu[id] = 1; j.push(e); } });
    });
    j.sort(function (x, y) { return x.t - y.t; });
    if (j.length > MAX_JOURNAL) j = j.slice(j.length - MAX_JOURNAL);
    return { v: 1, majLe: new Date().toISOString(), j: j };
  }
  var mem = {};          /* toutes les clés « ga-… » connues */
  var LS = null, SS = null;
  try { localStorage.setItem("ga-test", "1"); localStorage.removeItem("ga-test"); LS = localStorage; } catch (e) {}
  try { sessionStorage.setItem("ga-test", "1"); sessionStorage.removeItem("ga-test"); SS = sessionStorage; } catch (e) {}

  function lireNom(cle) {
    try { var m = new RegExp("(?:^|;)" + cle + "=([^;]*)").exec(window.name || ""); if (m) return JSON.parse(decodeURIComponent(m[1])); } catch (e) {}
    return null;
  }
  function ecrireNom(cle, valeur) {
    try {
      var autres = (window.name || "").split(";").filter(function (x) { return x && x.indexOf(cle + "=") !== 0; });
      if (valeur != null) autres.push(cle + "=" + encodeURIComponent(JSON.stringify(valeur)));
      window.name = autres.join(";");
    } catch (e) {}
  }
  function court(k, v) {
    if (v && k.indexOf("ga-diagnostic") === 0) return { v: v.v, date: v.date, niveau: v.niveau, phrase: v.phrase, palierAtteint: v.palierAtteint, palierEnCours: v.palierEnCours, paliers: v.paliers, autoEval: v.autoEval, marqueurs: v.marqueurs };
    /* Le nom de l'onglet (secours sans localStorage) ne garde que la fin du journal */
    if (v && k.indexOf("ga-stats") === 0 && v.j && v.j.length > 200) return { v: v.v, majLe: v.majLe, j: v.j.slice(-200) };
    return v;
  }
  function memoNom() { var o = {}; Object.keys(mem).forEach(function (k) { if (mem[k] != null) o[k] = court(k, mem[k]); }); ecrireNom("gst", o); }

  /* Chargement */
  var nom = lireNom("gst") || {};
  Object.keys(nom).forEach(function (k) { mem[k] = nom[k]; });
  if (LS) for (var i = 0; i < LS.length; i++) {
    var k = LS.key(i);
    if (k && k.indexOf("ga-") === 0 && k !== "ga-test") { try { mem[k] = JSON.parse(LS.getItem(k)); } catch (e) {} }
  }

  /* Profil actif : pour cet onglet seulement */
  var actif = null;
  try { actif = SS ? SS.getItem("ga-actif") : null; } catch (e) {}
  if (!actif) actif = lireNom("gpa");
  function profils() { var p = mem["ga-profils"]; return p && typeof p === "object" ? p : {}; }
  if (actif && !profils()[actif]) actif = null;

  /* Relais vers un nouvel onglet : au clic sur un lien interne, l'onglet d'origine note son profil
     actif avec l'heure ; un onglet qui s'ouvre sans profil le reprend si la note est toute récente.
     Un onglet ouvert plus tard, à la main, demande toujours de choisir son profil. */
  var RELAIS = "parcours-relais", RELAIS_MS = 30000;
  if (!actif && LS) {
    try {
      var rel = JSON.parse(LS.getItem(RELAIS) || "null");
      if (rel && profils()[rel.id] && Date.now() - rel.t >= 0 && Date.now() - rel.t < RELAIS_MS) {
        actif = rel.id;
        if (SS) SS.setItem("ga-actif", actif);
        ecrireNom("gpa", actif);
      }
    } catch (e) {}
  }
  function noterRelais(e) {
    if (!actif || !LS) return;
    var a = e.target && e.target.closest ? e.target.closest("a[href]") : null;
    if (!a || a.origin !== location.origin) return;
    try { LS.setItem(RELAIS, JSON.stringify({ id: actif, t: Date.now() })); } catch (x) {}
  }
  ["click", "auxclick", "contextmenu"].forEach(function (t) { document.addEventListener(t, noterRelais, true); });

  function cle(k) {
    if (PAR_PROFIL.indexOf(k) < 0) return k;
    if (actif) return k + "@" + actif;
    return k === "ga-affichage" ? k : null; /* sans profil : seul l'affichage est retenu */
  }
  function date(v) { return v && (v.date || v.majLe) ? Date.parse(v.date || v.majLe) || 0 : 0; }

  var abonnes = [], docRef = null;
  var FORMAT_SAUVEGARDE = "grammaire-anglaise-profil";

  /* Demande au navigateur de ne pas effacer ces données de lui-même (Safari les efface sinon après
     7 jours sans visite, si l'application n'est pas installée sur l'écran d'accueil). */
  try { if (LS && navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(function () {}); } catch (e) {}
  function ecrireUne(k, v) {
    if (v == null) { delete mem[k]; if (LS) { try { LS.removeItem(k); } catch (e) {} } }
    else { mem[k] = v; if (LS) { try { LS.setItem(k, JSON.stringify(v)); } catch (e) {} } }
  }
  function sauverEnLigne() {
    if (!docRef) return;
    var o = {}; Object.keys(mem).forEach(function (k) { if (mem[k] != null) o[k] = mem[k]; });
    try { docRef.set({ etat: JSON.stringify(o), majLe: new Date().toISOString() }).catch(function () {}); } catch (e) {}
  }

  function nouvelId() { return "p" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }
  function majProfils(p) { p.majLe = new Date().toISOString(); ecrireUne("ga-profils", p); memoNom(); sauverEnLigne(); }

  window.STOCK = {
    get: function (k) { var c = cle(k); return c ? mem[c] : null; },
    set: function (k, v) {
      var c = cle(k); if (!c) return false;
      ecrireUne(c, v); memoNom(); sauverEnLigne();
      return !!LS || !!docRef;
    },
    enLigne: function () { return !!docRef; },
    durable: function () { return !!LS || !!docRef; },
    surChange: function (fn) { abonnes.push(fn); },
    profils: {
      liste: function () {
        var p = profils();
        return Object.keys(p).filter(function (id) { return id !== "majLe" && p[id]; }).map(function (id) {
          var d = mem["ga-diagnostic@" + id], g = mem["ga-progression@" + id];
          var PALS = ["A1", "A2", "B1", "B2", "C1"], best = g && typeof g.meilleur === "number" && g.meilleur >= 0 ? PALS[g.meilleur] : null;
          var niv = d ? d.niveau : null;
          if (best && d && PALS.indexOf(d.palierAtteint) < g.meilleur) niv = best + " (meilleur résultat)";
          return { id: id, pseudo: p[id].pseudo, niveau: niv, date: d ? d.date : null };
        }).sort(function (a, b) { return a.pseudo.localeCompare(b.pseudo, "fr"); });
      },
      actif: function () { var p = profils(); return actif && p[actif] ? { id: actif, pseudo: p[actif].pseudo } : null; },
      choisir: function (id) {
        if (id && !profils()[id]) return false;
        actif = id || null;
        try { if (SS) { if (actif) SS.setItem("ga-actif", actif); else SS.removeItem("ga-actif"); } } catch (e) {}
        ecrireNom("gpa", actif);
        return true;
      },
      creer: function (pseudo) {
        pseudo = String(pseudo || "").replace(/\s+/g, " ").trim().slice(0, 30);
        if (!pseudo) return null;
        var p = JSON.parse(JSON.stringify(profils()));
        var deja = Object.keys(p).filter(function (id) { return id !== "majLe" && p[id] && p[id].pseudo.toLowerCase() === pseudo.toLowerCase(); })[0];
        if (deja) return { id: deja, existe: true };
        var id = nouvelId();
        var premier = !Object.keys(p).some(function (x) { return x !== "majLe"; });
        p[id] = { pseudo: pseudo, cree: new Date().toISOString() };
        majProfils(p);
        /* Premier profil : il reprend un résultat passé avant l'arrivée des profils */
        if (premier) PAR_PROFIL.forEach(function (k) { if (mem[k] != null && k !== "ga-affichage") { ecrireUne(k + "@" + id, mem[k]); ecrireUne(k, null); } });
        if (premier && mem["ga-affichage"] != null) ecrireUne("ga-affichage@" + id, mem["ga-affichage"]);
        memoNom(); sauverEnLigne();
        return { id: id, existe: false };
      },
      renommer: function (id, pseudo) {
        pseudo = String(pseudo || "").replace(/\s+/g, " ").trim().slice(0, 30);
        var p = JSON.parse(JSON.stringify(profils())); if (!p[id] || !pseudo) return false;
        p[id].pseudo = pseudo; majProfils(p); return true;
      },
      supprimer: function (id) {
        var p = JSON.parse(JSON.stringify(profils())); if (!p[id]) return false;
        delete p[id]; majProfils(p);
        PAR_PROFIL.forEach(function (k) { ecrireUne(k + "@" + id, null); });
        if (actif === id) window.STOCK.profils.quitter();
        memoNom(); sauverEnLigne();
        return true;
      },
      quitter: function () { window.STOCK.profils.choisir(null); },
      /* Sauvegarde d'un profil : un objet JSON autonome (pseudo + données du profil). */
      exporter: function (id) {
        var p = profils()[id]; if (!p) return null;
        var donnees = {};
        PAR_PROFIL.forEach(function (k) { if (mem[k + "@" + id] != null) donnees[k] = mem[k + "@" + id]; });
        return { format: FORMAT_SAUVEGARDE, version: 1, exporteLe: new Date().toISOString(), pseudo: p.pseudo, donnees: donnees };
      },
      /* Reprend une sauvegarde. Si un profil porte déjà ce pseudo, on fusionne en gardant le plus avancé :
         le test le plus récent, le meilleur niveau atteint, toutes les questions déjà vues. */
      importer: function (sv) {
        if (!sv || sv.format !== FORMAT_SAUVEGARDE || typeof sv.pseudo !== "string" || !sv.donnees || typeof sv.donnees !== "object") return null;
        var r = window.STOCK.profils.creer(sv.pseudo); if (!r) return null;
        PAR_PROFIL.forEach(function (k) {
          var v = sv.donnees[k], c = k + "@" + r.id, local = mem[c];
          if (v == null) return;
          if (local == null) ecrireUne(c, v);
          else if (k === "ga-diagnostic") { if (date(v) > date(local)) ecrireUne(c, v); }
          else if (k === "ga-progression") { if ((v.meilleur == null ? -1 : v.meilleur) > (local.meilleur == null ? -1 : local.meilleur)) ecrireUne(c, v); }
          else if (k === "ga-stats") ecrireUne(c, fusionStats(local, v));
          else if (k === "ga-vus" && Array.isArray(v) && Array.isArray(local)) ecrireUne(c, local.concat(v.filter(function (x) { return local.indexOf(x) < 0; })));
        });
        memoNom(); sauverEnLigne();
        return { id: r.id, pseudo: profils()[r.id].pseudo, fusion: r.existe };
      }
    },
    stats: {
      /* Ajoute une entrée au journal du profil actif (rien sans profil). */
      noter: function (e) {
        if (!actif || !e || !e.s) return false;
        var c = "ga-stats@" + actif, cur = mem[c] && Array.isArray(mem[c].j) ? mem[c].j : [];
        var o = { t: Date.now() };
        ["s", "m", "k", "n", "ok", "tot", "niv"].forEach(function (x) { if (e[x] != null && e[x] !== "") o[x] = e[x]; });
        /* Une leçon ou une fiche rouverte dans la demi-heure ne compte qu'une fois */
        if (o.s === "vue") for (var i = cur.length - 1; i >= 0 && o.t - cur[i].t < 1800000; i--) if (cur[i].s === "vue" && cur[i].m === o.m && cur[i].k === o.k) return false;
        var j = cur.concat([o]); if (j.length > MAX_JOURNAL) j = j.slice(j.length - MAX_JOURNAL);
        ecrireUne(c, { v: 1, majLe: new Date().toISOString(), j: j }); memoNom(); sauverEnLigne();
        return true;
      },
      /* Journal du profil actif, du plus ancien au plus récent. Un test diagnostic passé avant
         l'arrivée du journal y figure quand même, d'après le résultat gardé dans le profil. */
      journal: function () {
        if (!actif) return [];
        var s = mem["ga-stats@" + actif], j = s && Array.isArray(s.j) ? s.j.slice() : [];
        var d = mem["ga-diagnostic@" + actif], td = d && Date.parse(d.date);
        if (td && !j.some(function (e) { return e.s === "test" && Math.abs(e.t - td) < 60000; })) {
          j.push({ t: td, s: "test", niv: d.niveau, n: d.palierAtteint || "" });
          Object.keys(d.marqueurs || {}).forEach(function (m) { var x = d.marqueurs[m]; j.push({ t: td, s: "diag", m: m, ok: x.ok, tot: x.total }); });
          j.sort(function (a, b) { return a.t - b.t; });
        }
        return j;
      }
    },
    pret: null
  };

  /* Espace privé en ligne (seulement dans l'application sur claude.ai) */
  STOCK.pret = new Promise(function (fin) {
    if (!window.claude || typeof window.claude.use !== "function") { fin(false); return; }
    var minuteur = setTimeout(function () { fin(false); }, 15000);
    Promise.all([window.claude.use("db"), window.claude.use("user")]).then(function (r) {
      var db = r[0], user = r[1];
      if (!db || !user) { clearTimeout(minuteur); fin(false); return; }
      return user.id().then(function (id) {
        if (!id) { clearTimeout(minuteur); fin(false); return; }
        var ref = db.doc("data/users/" + id + "/etat");
        return ref.get().then(function (snap) {
          docRef = ref; clearTimeout(minuteur);
          var distant = {};
          var d = snap && snap.exists ? snap.data() : null;
          if (d && typeof d.etat === "string") { try { distant = JSON.parse(d.etat) || {}; } catch (e) {} }
          var change = [], aEnvoyer = false;
          Object.keys(distant).forEach(function (k) {
            var dv = distant[k], lv = mem[k];
            var plusRecent;
            if (lv == null) plusRecent = true;
            else if (k.indexOf("ga-progression") === 0) plusRecent = (dv.meilleur == null ? -1 : dv.meilleur) > (lv.meilleur == null ? -1 : lv.meilleur);
            else if (k === "ga-profils") plusRecent = false; /* fusion ci-dessous */
            else if (k.indexOf("ga-stats") === 0) {
              plusRecent = false;
              var fs = fusionStats(lv, dv);
              if (fs.j.length !== ((lv && lv.j) || []).length) { ecrireUne(k, fs); change.push(k); }
            }
            else plusRecent = date(dv) > date(lv);
            if (plusRecent) { ecrireUne(k, dv); change.push(k); }
          });
          /* Profils : on garde ceux des deux côtés */
          if (distant["ga-profils"] && mem["ga-profils"] !== distant["ga-profils"]) {
            var fus = JSON.parse(JSON.stringify(mem["ga-profils"] || {}));
            Object.keys(distant["ga-profils"]).forEach(function (id) { if (id !== "majLe" && !fus[id]) { fus[id] = distant["ga-profils"][id]; change.push("ga-profils"); } });
            ecrireUne("ga-profils", fus);
          }
          Object.keys(mem).forEach(function (k) { if (mem[k] != null && JSON.stringify(mem[k]) !== JSON.stringify(distant[k])) aEnvoyer = true; });
          memoNom();
          if (aEnvoyer) sauverEnLigne();
          if (change.length) {
            var vues = change.map(function (k) { return k.replace(/@.*$/, ""); });
            abonnes.forEach(function (fn) { try { fn(vues); } catch (e) {} });
          }
          fin(true);
        });
      });
    }).catch(function () { clearTimeout(minuteur); fin(false); });
  });
})();
