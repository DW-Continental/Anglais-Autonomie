/* Test de l'organisation pondérée (Node, sans dépendance).
   Lancer depuis la racine :  node sources-test/test_ponderation.js
   Vérifie shared/mesure.js (seuils des paliers, position sur l'échelle) et shared/recommandation.js
   (priorités, prérequis, marqueurs fermés ou acquis). */
"use strict";
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const RACINE = path.join(__dirname, "..");
const ctx = { console, Math, JSON, String, Number, Array, Object };
ctx.globalThis = ctx;
vm.createContext(ctx);
for (const f of ["shared/registre.js", "shared/ponderation.js", "shared/mesure.js", "shared/recommandation.js"]) {
  const src = fs.readFileSync(path.join(RACINE, f), "utf8").replace(/^window\.(APP|PONDERATION)\s*=/m, "globalThis.$1 =");
  vm.runInContext(src, ctx, { filename: f });
}
const { MESURE: M, RECO, APP, PONDERATION: P } = ctx;
let echecs = 0, n = 0;
const ok = (cond, msg) => { n++; if (!cond) { echecs++; console.log("ÉCHEC :", msg); } };
const proche = (a, b, e = 1e-6) => Math.abs(a - b) < e;

/* --- Mesure --- */
const douze = Array.from({ length: 12 }, () => ({}));
ok(proche(M.seuil(douze, "B1", M.SEUIL_REUSSI), 8, 0.01), "12 questions de la difficulté du palier : seuil de réussite 8");
ok(proche(M.seuil(douze, "B1", M.SEUIL_EN_COURS), 6, 0.01), "12 questions de la difficulté du palier : seuil « en cours » 6");
const dures = douze.map(() => ({ d: 0.5 })), faciles = douze.map(() => ({ d: -0.5 }));
ok(M.seuil(dures, "A2", M.SEUIL_REUSSI) < 8, "questions plus difficiles : seuil plus bas");
ok(M.seuil(faciles, "A2", M.SEUIL_REUSSI) > 8, "questions plus faciles : seuil plus haut");
/* Avec des questions de la difficulté du palier, la décision est celle de l'ancienne règle (8 et 6 sur 12) */
for (let k = 0; k <= 12; k++) {
  ok((k >= M.seuil(douze, "A1", M.SEUIL_REUSSI) - 1e-9) === (k >= 8), `réussite à ${k}/12 identique à l'ancienne règle`);
  ok((k >= M.seuil(douze, "A1", M.SEUIL_EN_COURS) - 1e-9) === (k >= 6), `« en cours » à ${k}/12 identique à l'ancienne règle`);
}
const rep = (pal, k, tot) => Array.from({ length: tot }, (_, i) => ({ palier: pal, ok: i < k }));
const tout = M.estimer(rep("A1", 12, 12).concat(rep("A2", 12, 12), rep("B1", 12, 12), rep("B2", 12, 12), rep("C1", 12, 12)));
ok(isFinite(tout.theta) && tout.theta > 2.5, "tout juste : position finie, au-dessus de C1");
const rien = M.estimer(rep("A1", 0, 12));
ok(isFinite(rien.theta) && rien.theta < -2, "tout faux en A1 : position finie, sous A1");
const moyen = M.estimer(rep("A1", 12, 12).concat(rep("A2", 10, 12), rep("B1", 5, 12)));
ok(moyen.theta > -1 && moyen.theta < 0.7, `parcours moyen : position entre A2 et B1 (${moyen.theta})`);
ok(M.estimer(rep("A1", 8, 12)).theta < M.estimer(rep("A1", 10, 12)).theta, "plus de bonnes réponses : position plus haute");
ok(M.estimer(rep("A1", 12, 12).concat(rep("A2", 12, 12))).se < M.estimer(rep("A1", 12, 12)).se, "plus de réponses : incertitude plus faible");
ok(M.niveauDe(-2 + Math.LN2 + 0.01) === "A1" && M.niveauDe(-3) === null && M.niveauDe(5) === "C1", "niveau d'une position");

/* --- Pondération : couverture --- */
const codes = APP.lecons.map(l => l.code);
ok(codes.every(c => P.marqueurs[c]), "chaque marqueur du registre a ses poids");

/* --- Recommandation --- */
const niv = {}; codes.forEach(c => { niv[c] = ["A1", "A2", "B1", "B2", "C1"].indexOf(APP.lecons.find(l => l.code === c).niveau.split("-")[0]); });
const base = { codes, niv, travail: 2, ouvert: c => niv[c] <= 2 };
const pos = (liste, c) => liste.findIndex(x => x.code === c);

let L = RECO.classer(Object.assign({}, base, { diag: {
  "V-PASS": { statut: "travailler", ok: 0, total: 2 }, "V-AUX": { statut: "consolider", ok: 1, total: 2 },
  "V-S": { statut: "acquis", ok: 3, total: 3 } } }));
ok(pos(L, "V-AUX") >= 0 && pos(L, "V-AUX") < pos(L, "V-PASS"), "prérequis fort à consolider : V-AUX avant V-PASS");
ok(L.find(x => x.code === "V-PASS").raisons.some(r => /après V-AUX/.test(r)), "V-PASS dit qu'il vient après V-AUX");
ok(pos(L, "V-S") < 0, "un marqueur acquis n'est pas recommandé");
ok(L.every(x => niv[x.code] <= 2), "aucun marqueur fermé n'est recommandé");
ok(L[0].besoin >= 0.5, "en tête : un marqueur en difficulté, pas un marqueur non évalué");

L = RECO.classer(Object.assign({}, base, { diag: { "V-PASS": { statut: "travailler", ok: 0, total: 2 }, "V-AUX": { statut: "acquis", ok: 2, total: 2 } } }));
ok(pos(L, "V-AUX") < 0 && pos(L, "V-PASS") === 0, "prérequis acquis : rien ne bloque V-PASS");

const sans = RECO.classer(Object.assign({}, base, { diag: {} })), avec = RECO.classer(Object.assign({}, base, { diag: {}, copies: { "T-LIEN": 4 } }));
ok(pos(avec, "T-LIEN") === 0 && pos(sans, "T-LIEN") > 0, "une erreur relevée dans les copies passe en tête");

/* Le graphe de prérequis est sans cycle */
const suivants = {}; P.prerequis.forEach(a => (suivants[a.de] = suivants[a.de] || []).push(a.vers));
const etat = {}; let cycle = false;
const visiter = c => { if (etat[c] === 1) { cycle = true; return; } if (etat[c] === 2) return; etat[c] = 1; (suivants[c] || []).forEach(visiter); etat[c] = 2; };
Object.keys(suivants).forEach(visiter);
ok(!cycle, "graphe de prérequis sans cycle");

console.log(echecs ? `${echecs} échec(s) sur ${n} vérifications.` : `OK : ${n} vérifications (mesure et recommandation).`);
process.exit(echecs ? 1 : 0);
