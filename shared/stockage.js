/* Mémoire de l'application, avec profils d'élèves (version Parcours).
   - Plusieurs élèves peuvent utiliser le même navigateur : chacun crée son profil (un pseudo,
     et s'il le souhaite un code à 4 chiffres) et le choisit en arrivant. Résultat du test, progression
     et réglages d'affichage sont rangés dans le profil actif.
   - Le profil actif est retenu pour l'onglet en cours seulement : sur un poste partagé, l'élève
     suivant choisit le sien. Exception : un onglet ouvert depuis un lien de l'application (clic,
     clic molette, « ouvrir dans un nouvel onglet ») reprend le profil de l'onglet d'origine, grâce à
     un relais qui ne vaut que quelques secondes (RELAIS_MS).
   - Plusieurs onglets ouverts en même temps : chaque lecture relit le navigateur (localStorage), et
     chaque écriture relit, modifie puis écrit dans le même temps ; l'événement « storage » tient à jour
     les autres onglets. Ainsi, un onglet n'efface plus ce qu'un autre vient d'écrire.
   - Lieux de stockage : le navigateur (localStorage) ; à défaut seulement, le nom de l'onglet
     (window.name) ; et, dans l'application en ligne sur claude.ai, un espace privé par compte (capacité db).
   - Un enregistrement refusé (stockage plein, navigation privée) est signalé à l'élève par un bandeau.
   STOCK.get(cle) / STOCK.set(cle, valeur) lisent et écrivent dans le profil actif ; set renvoie false si
   la valeur n'a pas pu être gardée durablement.
   STOCK.profils : liste(), actif(), choisir(id, code), creer(pseudo, code), renommer(id, pseudo), supprimer(id, code),
                   quitter(), aCode(id), definirCode(id, ancien, nouveau),
                   exporter(id) et importer(sauvegarde) : sauvegarde d'un profil pour le garder ou le changer d'appareil.
   STOCK.stats : noter(entrée) ajoute une activité au journal du profil actif ; journal() le relit (page stats.html).
   Le code d'un profil évite qu'un camarade ouvre ou supprime un profil par erreur ou par jeu sur un poste
   partagé. Ce n'est pas une protection forte : les données restent lisibles dans le navigateur. */
(function () {
  var PAR_PROFIL = ["ga-diagnostic", "ga-progression", "ga-affichage", "ga-vus", "ga-stats", "ga-diag-encours", "ga-carnet", "ga-phrases"];
  /* Journal d'activité (« ga-stats ») : { v, majLe, j: [entrées] }, une entrée par série corrigée,
     leçon ou fiche ouverte, test passé ou copie analysée. t : date (ms) ; s : source ; m : marqueur ;
     k : précision (partie des Bases, page) ; n : niveau ; ok / tot : bonnes réponses / questions. */
  /* 1 500 entrées : environ 100 Ko par profil, pour que trente profils tiennent dans le
     stockage d'un navigateur partagé (5 Mo en général). */
  var MAX_JOURNAL = 1500;
  var SOURCES = ["atelier", "lecon", "fiche", "acquis", "vue", "test", "diag", "copie", "rappel"];
  function idEntree(e) { return [e.t, e.s, e.m || "", e.k || ""].join("|"); }
  /* Une entrée venue d'une sauvegarde importée ou de l'espace en ligne n'est pas sûre : on ne garde
     que des champs du bon type (la page de statistiques les affiche dans du HTML). */
  function entree(e) {
    if (!e || typeof e !== "object" || SOURCES.indexOf(e.s) < 0) return null;
    var t = Number(e.t); if (!isFinite(t) || t <= 0) return null;
    var o = { t: t, s: e.s };
    if (typeof e.m === "string" && /^[A-Z]-[A-Z]{1,6}$/.test(e.m)) o.m = e.m;
    ["k", "n", "niv", "st"].forEach(function (x) { if (typeof e[x] === "string" && /^[\w +.-]{1,20}$/.test(e[x])) o[x] = e[x]; });
    ["ok", "tot"].forEach(function (x) { var v = Number(e[x]); if (e[x] != null && isFinite(v) && v >= 0 && v <= 1000) o[x] = Math.floor(v); });
    if (o.ok > o.tot) o.ok = o.tot;
    return o;
  }
  function fusionStats(a, b) {
    var vu = {}, j = [];
    [a, b].forEach(function (x) {
      ((x && Array.isArray(x.j)) ? x.j : []).forEach(function (e) { e = entree(e); if (!e) return; var id = idEntree(e); if (!vu[id]) { vu[id] = 1; j.push(e); } });
    });
    j.sort(function (x, y) { return x.t - y.t; });
    if (j.length > MAX_JOURNAL) j = j.slice(j.length - MAX_JOURNAL);
    return { v: 1, majLe: new Date().toISOString(), j: j };
  }
  var mem = {};          /* toutes les clés « ga-… » connues */
  var LS = null, SS = null;
  try { localStorage.setItem("ga-test", "1"); localStorage.removeItem("ga-test"); LS = localStorage; } catch (e) {}
  try { sessionStorage.setItem("ga-test", "1"); sessionStorage.removeItem("ga-test"); SS = sessionStorage; } catch (e) {}

  /* Nom de l'onglet : seulement quand le navigateur refuse localStorage (ou sessionStorage pour le
     profil actif). Il suit l'onglet d'un site à l'autre : on n'y met rien quand on peut s'en passer. */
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
    if (v && k.indexOf("ga-diagnostic") === 0) return { v: v.v, date: v.date, niveau: v.niveau, phrase: v.phrase, palierAtteint: v.palierAtteint, palierEnCours: v.palierEnCours, paliers: v.paliers, depart: v.depart, autoEval: v.autoEval, marqueurs: v.marqueurs };
    if (v && k.indexOf("ga-stats") === 0) return v.j && v.j.length > 200 ? { v: v.v, majLe: v.majLe, j: v.j.slice(-200) } : v;
    return v;
  }
  function memoNom() {
    if (LS) return;
    var o = {}; Object.keys(mem).forEach(function (k) { var c = mem[k] != null ? court(k, mem[k]) : null; if (c != null) o[k] = c; }); ecrireNom("gst", o);
  }
  function memoActif(id) { if (!SS) ecrireNom("gpa", id); }

  /* Chargement */
  if (LS) {
    ecrireNom("gst", null); ecrireNom("gpa", null);   /* restes d'une ancienne version : plus nécessaires */
    for (var i = 0; i < LS.length; i++) {
      var k = LS.key(i);
      if (k && k.indexOf("ga-") === 0 && k !== "ga-test") { try { mem[k] = JSON.parse(LS.getItem(k)); } catch (e) {} }
    }
  } else {
    var nom = lireNom("gst") || {};
    Object.keys(nom).forEach(function (k) { mem[k] = nom[k]; });
  }
  /* Relit une clé dans le navigateur : un autre onglet a pu l'écrire depuis le chargement de la page. */
  function relire(k) {
    if (!LS || !k) return mem[k];
    try { var s = LS.getItem(k); if (s == null) delete mem[k]; else mem[k] = JSON.parse(s); } catch (e) {}
    return mem[k];
  }

  /* Profils : { id: {pseudo, cree, code?} | {supprime: date}, majLe }. Un profil supprimé garde une trace
     (supprime) pour que la synchronisation en ligne ne le fasse pas revenir depuis un autre appareil. */
  function brut() { var p = relire("ga-profils"); return p && typeof p === "object" ? p : {}; }
  function vivant(p, id) { return id !== "majLe" && p[id] && typeof p[id].pseudo === "string" && !p[id].supprime; }
  function profil(id) { var p = brut(); return vivant(p, id) ? p[id] : null; }

  /* Code d'un profil : empreinte du code et de l'identifiant, jamais le code lui-même. */
  function empreinte(id, code) {
    var s = "ga|" + id + "|" + code, h1 = 0x811c9dc5, h2 = 0x01000193;
    for (var n = 0; n < 3; n++) for (var i = 0; i < s.length; i++) { h1 = Math.imul(h1 ^ s.charCodeAt(i), 16777619) >>> 0; h2 = Math.imul(h2 + s.charCodeAt(i) + h1, 2654435761) >>> 0; }
    return "h1:" + h1.toString(16) + h2.toString(16);
  }
  function codeValide(c) { return /^\d{4}$/.test(String(c || "")); }
  function codeOk(id, code) { var p = profil(id); return !!p && (!p.code || p.code === empreinte(p.codeId || id, String(code || ""))); }

  /* Profil actif : pour cet onglet seulement */
  var actif = null;
  try { actif = SS ? SS.getItem("ga-actif") : null; } catch (e) {}
  if (!actif) actif = lireNom("gpa");
  if (actif && !profil(actif)) actif = null;

  /* Relais vers un nouvel onglet : au clic sur un lien interne, l'onglet d'origine note son profil
     actif avec l'heure ; un onglet qui s'ouvre sans profil le reprend si la note est toute récente.
     Un onglet ouvert plus tard, à la main, demande toujours de choisir son profil. */
  var RELAIS = "parcours-relais", RELAIS_MS = 30000;
  if (!actif && LS) {
    try {
      var rel = JSON.parse(LS.getItem(RELAIS) || "null");
      if (rel && profil(rel.id) && Date.now() - rel.t >= 0 && Date.now() - rel.t < RELAIS_MS) {
        actif = rel.id;
        if (SS) SS.setItem("ga-actif", actif);
        memoActif(actif);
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
  function prevenir(cles) {
    var vues = cles.map(function (k) { return k.replace(/@.*$/, ""); });
    abonnes.forEach(function (fn) { try { fn(vues, cles); } catch (e) {} });
  }
  var FORMAT_SAUVEGARDE = "grammaire-anglaise-profil";

  /* Enregistrement refusé : un bandeau, une seule fois par page */
  var echecSignale = false;
  function signalerEchec() {
    if (echecSignale) return; echecSignale = true;
    function montrer() {
      var b = document.createElement("div");
      b.className = "alerte-stockage"; b.setAttribute("role", "alert");
      b.innerHTML = "<b>Le navigateur n'a pas pu enregistrer votre travail.</b> Son espace de stockage est peut-être plein, ou la navigation est privée. Supprimez les profils qui ne servent plus (page <a href=\"profil.html\">Mon profil</a>), ou téléchargez une sauvegarde de votre profil.";
      var x = document.createElement("button"); x.type = "button"; x.className = "ghost"; x.textContent = "Fermer";
      x.addEventListener("click", function () { b.remove(); });
      b.appendChild(x); document.body.appendChild(b);
    }
    if (document.body) montrer(); else document.addEventListener("DOMContentLoaded", montrer);
  }

  /* Demande au navigateur de ne pas effacer ces données de lui-même (Safari les efface sinon après
     7 jours sans visite, si l'application n'est pas installée sur l'écran d'accueil). */
  try { if (LS && navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(function () {}); } catch (e) {}
  /* Écrit une clé ; renvoie false si le navigateur l'a refusée. */
  function ecrireUne(k, v) {
    if (v == null) { delete mem[k]; if (LS) { try { LS.removeItem(k); } catch (e) {} } return true; }
    mem[k] = v;
    if (!LS) return true;
    try { LS.setItem(k, JSON.stringify(v)); return true; } catch (e) { signalerEchec(); return false; }
  }
  function sauverEnLigne() {
    if (!docRef) return;
    var o = {}; Object.keys(mem).forEach(function (k) { if (mem[k] != null) o[k] = mem[k]; });
    try { docRef.set({ etat: JSON.stringify(o), majLe: new Date().toISOString() }).catch(function () {}); } catch (e) {}
  }

  /* Un autre onglet a écrit : on garde sa valeur et on prévient la page */
  window.addEventListener("storage", function (e) {
    if (!e.key || e.key.indexOf("ga-") !== 0 || e.storageArea !== LS) return;
    try { if (e.newValue == null) delete mem[e.key]; else mem[e.key] = JSON.parse(e.newValue); } catch (x) { return; }
    if (e.key === "ga-profils" && actif && !profil(actif)) { actif = null; try { if (SS) SS.removeItem("ga-actif"); } catch (x) {} }
    prevenir([e.key]);
  });

  function nouvelId() { return "p" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }
  /* Modifie la liste des profils à partir de sa version la plus récente, dans le même temps */
  function modifierProfils(fn) {
    var p = JSON.parse(JSON.stringify(brut()));
    var r = fn(p);
    if (r === false) return false;
    p.majLe = new Date().toISOString(); ecrireUne("ga-profils", p); memoNom(); sauverEnLigne();
    return r;
  }
  function pseudoPropre(s) { return String(s || "").replace(/\s+/g, " ").trim().slice(0, 30); }

  window.STOCK = {
    get: function (k) { var c = cle(k); return c ? relire(c) : null; },
    set: function (k, v) {
      var c = cle(k); if (!c) return false;
      var ok = ecrireUne(c, v); memoNom(); sauverEnLigne();
      return ok && (!!LS || !!docRef);
    },
    enLigne: function () { return !!docRef; },
    durable: function () { return !!LS || !!docRef; },
    surChange: function (fn) { abonnes.push(fn); },
    profils: {
      liste: function () {
        var p = brut();
        return Object.keys(p).filter(function (id) { return vivant(p, id); }).map(function (id) {
          var d = relire("ga-diagnostic@" + id), g = relire("ga-progression@" + id);
          var PALS = ["A1", "A2", "B1", "B2", "C1"], best = g && typeof g.meilleur === "number" && g.meilleur >= 0 ? PALS[g.meilleur] : null;
          var niv = d ? d.niveau : null;
          if (best && d && PALS.indexOf(d.palierAtteint) < g.meilleur) niv = best + " (meilleur résultat)";
          return { id: id, pseudo: p[id].pseudo, niveau: niv, date: d ? d.date : null, protege: !!p[id].code };
        }).sort(function (a, b) { return a.pseudo.localeCompare(b.pseudo, "fr"); });
      },
      actif: function () { var p = actif ? profil(actif) : null; return p ? { id: actif, pseudo: p.pseudo, protege: !!p.code } : null; },
      aCode: function (id) { var p = profil(id); return !!(p && p.code); },
      /* Choisir un profil protégé demande son code ; choisir(null) quitte le profil */
      choisir: function (id, code) {
        if (id && !profil(id)) return false;
        if (id && id !== actif && !codeOk(id, code)) return false;
        actif = id || null;
        try { if (SS) { if (actif) SS.setItem("ga-actif", actif); else SS.removeItem("ga-actif"); } } catch (e) {}
        memoActif(actif);
        return true;
      },
      creer: function (pseudo, code) {
        pseudo = pseudoPropre(pseudo);
        if (!pseudo) return null;
        if (code && !codeValide(code)) return { erreur: "code" };
        var res = null, premier = false;
        modifierProfils(function (p) {
          var deja = Object.keys(p).filter(function (id) { return vivant(p, id) && p[id].pseudo.toLowerCase() === pseudo.toLowerCase(); })[0];
          if (deja) { res = { id: deja, existe: true, protege: !!p[deja].code }; return false; }
          var id = nouvelId();
          premier = !Object.keys(p).some(function (x) { return vivant(p, x); }) && !Object.keys(mem).some(function (x) { return /@/.test(x); });
          p[id] = { pseudo: pseudo, cree: new Date().toISOString() };
          if (code) p[id].code = empreinte(id, code);
          res = { id: id, existe: false };
        });
        if (!res || res.existe) return res;
        /* Premier profil : il reprend un résultat passé avant l'arrivée des profils */
        if (premier) PAR_PROFIL.forEach(function (k) { var v = relire(k); if (v != null) { ecrireUne(k + "@" + res.id, v); if (k !== "ga-affichage") ecrireUne(k, null); } });
        memoNom(); sauverEnLigne();
        return res;
      },
      renommer: function (id, pseudo) {
        pseudo = pseudoPropre(pseudo); if (!pseudo) return false;
        return modifierProfils(function (p) { if (!vivant(p, id)) return false; p[id].pseudo = pseudo; return true; });
      },
      /* Ajoute, change (ancien code demandé) ou retire (nouveau vide) le code d'un profil */
      definirCode: function (id, ancien, nouveau) {
        if (nouveau && !codeValide(nouveau)) return false;
        if (!codeOk(id, ancien)) return false;
        return modifierProfils(function (p) { if (!vivant(p, id)) return false; delete p[id].codeId; if (nouveau) p[id].code = empreinte(id, nouveau); else delete p[id].code; return true; });
      },
      supprimer: function (id, code) {
        if (!profil(id) || !codeOk(id, code)) return false;
        modifierProfils(function (p) { p[id] = { supprime: new Date().toISOString() }; return true; });
        PAR_PROFIL.forEach(function (k) { ecrireUne(k + "@" + id, null); });
        if (actif === id) window.STOCK.profils.quitter();
        memoNom(); sauverEnLigne();
        return true;
      },
      quitter: function () { window.STOCK.profils.choisir(null); },
      /* Sauvegarde d'un profil : un objet JSON autonome (pseudo + données du profil). Le code n'y figure
         qu'en empreinte, liée à l'identifiant d'origine. */
      exporter: function (id) {
        var p = profil(id); if (!p) return null;
        var donnees = {};
        PAR_PROFIL.forEach(function (k) { var v = relire(k + "@" + id); if (v != null && k !== "ga-diag-encours") donnees[k] = v; });
        var sv = { format: FORMAT_SAUVEGARDE, version: 1, exporteLe: new Date().toISOString(), pseudo: p.pseudo, donnees: donnees };
        if (p.code) { sv.id = p.codeId || id; sv.code = p.code; }
        return sv;
      },
      /* Reprend une sauvegarde. Si un profil porte déjà ce pseudo, on fusionne en gardant le plus avancé :
         le test le plus récent, le meilleur niveau atteint, toutes les questions déjà vues. */
      importer: function (sv) {
        if (!sv || sv.format !== FORMAT_SAUVEGARDE || typeof sv.pseudo !== "string" || !sv.donnees || typeof sv.donnees !== "object") return null;
        var r = window.STOCK.profils.creer(sv.pseudo); if (!r || r.erreur) return null;
        /* Sauvegarde d'un profil protégé : le nouveau profil garde le même code. L'empreinte a été calculée avec
           l'identifiant d'origine (codeId), qu'on garde pour vérifier le code. */
        if (!r.existe && typeof sv.code === "string" && /^h1:[0-9a-f]{2,16}$/.test(sv.code) && typeof sv.id === "string") {
          modifierProfils(function (p) { if (!vivant(p, r.id)) return false; p[r.id].code = sv.code; p[r.id].codeId = sv.id; return true; });
        }
        PAR_PROFIL.forEach(function (k) {
          var v = sv.donnees[k], c = k + "@" + r.id, local = relire(c);
          if (v == null || k === "ga-diag-encours") return;
          if (k === "ga-stats") ecrireUne(c, fusionStats(local, v));
          else if (local == null) ecrireUne(c, v);
          else if (k === "ga-diagnostic") { if (date(v) > date(local)) ecrireUne(c, v); }
          else if (k === "ga-progression") { if ((v.meilleur == null ? -1 : v.meilleur) > (local.meilleur == null ? -1 : local.meilleur)) ecrireUne(c, v); }
          else if (k === "ga-carnet") {
            /* Missions en cours : le carnet modifié en dernier ; missions terminées : celles des deux côtés */
            var recent = date(v) > date(local) ? v : local, vues = {};
            ecrireUne(c, Object.assign({}, recent, { finies: [].concat(local.finies || [], v.finies || []).filter(function (x) {
              var id = x && x.id + "|" + x.t; return x && !vues[id] && (vues[id] = 1);
            }) }));
          }
          else if (k === "ga-phrases" && Array.isArray(v.l) && Array.isArray(local.l)) {
            var deja = {};
            ecrireUne(c, { majLe: new Date().toISOString(), l: local.l.concat(v.l).filter(function (x) {
              var id = x && [x.m, x.avant, x.apres].join("|"); return x && !deja[id] && (deja[id] = 1);
            }).sort(function (a, b) { return a.t - b.t; }) });
          }
          else if (k === "ga-vus" && Array.isArray(v) && Array.isArray(local)) ecrireUne(c, local.concat(v.filter(function (x) { return local.indexOf(x) < 0; })));
        });
        memoNom(); sauverEnLigne();
        var p = profil(r.id);
        return { id: r.id, pseudo: p ? p.pseudo : sv.pseudo, fusion: r.existe, protege: !!(p && p.code) };
      }
    },
    stats: {
      /* Ajoute une entrée (ou une liste d'entrées, en une seule écriture) au journal du profil actif.
         Rien sans profil. */
      noter: function (liste) {
        if (!actif || !liste) return false;
        var c = "ga-stats@" + actif, cur = relire(c), j = cur && Array.isArray(cur.j) ? cur.j.slice() : [], t = Date.now(), ajout = 0;
        [].concat(liste).forEach(function (e) {
          var o = entree(Object.assign({}, e, { t: t }));
          if (!o) return;
          /* Une leçon ou une fiche rouverte dans la demi-heure ne compte qu'une fois */
          if (o.s === "vue") for (var i = j.length - 1; i >= 0 && t - j[i].t < 1800000; i--) if (j[i].s === "vue" && j[i].m === o.m && j[i].k === o.k) return;
          j.push(o); ajout++;
        });
        if (!ajout) return false;
        if (j.length > MAX_JOURNAL) j = j.slice(j.length - MAX_JOURNAL);
        var v = { v: 1, majLe: new Date().toISOString(), j: j };
        mem[c] = v;
        /* Stockage plein (poste partagé par beaucoup d'élèves) : on garde la moitié la plus récente
           du journal plutôt que de ne plus rien enregistrer. */
        if (LS) {
          var ok = false;
          for (var essai = 0; essai < 4 && !ok; essai++) {
            try { LS.setItem(c, JSON.stringify(v)); ok = true; }
            catch (x) { v = { v: 1, majLe: v.majLe, j: v.j.slice(Math.floor(v.j.length / 2)) }; mem[c] = v; }
          }
          if (!ok) signalerEchec();
        }
        memoNom(); sauverEnLigne();
        return true;
      },
      /* Journal du profil actif, du plus ancien au plus récent. Un test diagnostic passé avant
         l'arrivée du journal y figure quand même, d'après le résultat gardé dans le profil. */
      journal: function () {
        if (!actif) return [];
        var j = fusionStats(relire("ga-stats@" + actif), null).j;
        var d = relire("ga-diagnostic@" + actif), td = d && Date.parse(d.date);
        if (td && !j.some(function (e) { return e.s === "test" && Math.abs(e.t - td) < 60000; })) {
          var e0 = entree({ t: td, s: "test", niv: d.niveau, n: d.palierAtteint }); if (e0) j.push(e0);
          Object.keys(d.marqueurs || {}).forEach(function (m) { var x = d.marqueurs[m] || {}, e = entree({ t: td, s: "diag", m: m, ok: x.ok, tot: x.total }); if (e) j.push(e); });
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
            var dv = distant[k], lv = relire(k);
            var plusRecent;
            if (k.indexOf("ga-stats") === 0) {
              plusRecent = false;
              var fs = fusionStats(lv, dv);
              if (fs.j.length !== ((lv && lv.j) || []).length) { ecrireUne(k, fs); change.push(k); }
            }
            else if (lv == null) plusRecent = true;
            else if (k.indexOf("ga-progression") === 0) plusRecent = (dv.meilleur == null ? -1 : dv.meilleur) > (lv.meilleur == null ? -1 : lv.meilleur);
            else if (k === "ga-profils") plusRecent = false; /* fusion ci-dessous */
            else plusRecent = date(dv) > date(lv);
            if (plusRecent) { ecrireUne(k, dv); change.push(k); }
          });
          /* Profils : on garde ceux des deux côtés ; une suppression, d'un côté ou de l'autre, l'emporte */
          var dp = distant["ga-profils"];
          if (dp && typeof dp === "object") {
            var fus = JSON.parse(JSON.stringify(brut())), modif = false;
            Object.keys(dp).forEach(function (id) {
              if (id === "majLe" || !dp[id] || typeof dp[id] !== "object") return;
              if (!fus[id] || (dp[id].supprime && !fus[id].supprime)) {
                fus[id] = dp[id]; modif = true;
                if (dp[id].supprime) PAR_PROFIL.forEach(function (k) { ecrireUne(k + "@" + id, null); });
              }
            });
            if (modif) { ecrireUne("ga-profils", fus); change.push("ga-profils"); if (actif && !profil(actif)) window.STOCK.profils.quitter(); }
          }
          Object.keys(mem).forEach(function (k) { if (mem[k] != null && JSON.stringify(mem[k]) !== JSON.stringify(distant[k])) aEnvoyer = true; });
          memoNom();
          if (aEnvoyer) sauverEnLigne();
          if (change.length) prevenir(change);
          fin(true);
        });
      });
    }).catch(function () { clearTimeout(minuteur); fin(false); });
  });
})();
