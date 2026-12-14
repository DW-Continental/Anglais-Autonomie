/* Test de l'organisation pondérée (Node, sans dépendance).
   Lancer depuis la racine :  node sources-test/test_ponderation.js
   Vérifie shared/mesure.js (seuils des paliers, position sur l'échelle, parcours du test, statut des marqueurs) et shared/recommandation.js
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

/* --- Parcours du test : départ, palier suivant, palier atteint --- */
const IDX = p => M.PALIERS.indexOf(p);
ok(M.depart(null) === 0 && M.depart("A1") === 0 && M.depart("B1") === IDX("A2") && M.depart("C1") === IDX("B2"), "départ un palier sous l'auto-évaluation");
/* Rejoue un parcours : resultats[palier] = état obtenu si le palier est posé ; renvoie les paliers posés et le bilan */
const parcours = (dep, resultats) => {
  const etat = {}, poses = []; let k = dep;
  while (k >= 0) { const p = M.PALIERS[k]; poses.push(p); etat[p] = resultats[p] || "echoue"; k = M.suite(etat, dep, k); if (poses.length > 10) break; }
  return Object.assign({ poses: poses.join(" ") }, M.bilan(etat));
};
let pc = parcours(0, { A1: "reussi", A2: "echoue" });
ok(pc.poses === "A1 A2" && pc.palierAtteint === "A1" && pc.palierEnCours === null, "départ A1 : arrêt au premier palier échoué");
pc = parcours(0, { A1: "reussi", A2: "en_cours", B1: "reussi", B2: "reussi", C1: "echoue" });
ok(pc.poses === "A1 A2 B1 B2 C1" && pc.palierAtteint === "B2", `étourderie en A2 rattrapée par B1 réussi : niveau B2 (${pc.poses} → ${pc.palierAtteint})`);
pc = parcours(0, { A1: "reussi", A2: "en_cours", B1: "en_cours" });
ok(pc.poses === "A1 A2 B1" && pc.palierAtteint === "A1" && pc.palierEnCours === "A2", "deux paliers en cours de suite : arrêt, niveau A1+");
pc = parcours(0, { A1: "en_cours", A2: "reussi", B1: "echoue" });
ok(pc.palierAtteint === "A2", "A1 en cours, A2 réussi : A1 et A2 validés");
pc = parcours(IDX("A2"), { A2: "reussi", B1: "reussi", B2: "echoue" });
ok(pc.poses === "A2 B1 B2" && pc.palierAtteint === "B1", "départ A2 réussi : A1 validé sans questions, niveau B1");
ok(M.valide({ A2: "reussi" }, IDX("A1")), "palier non posé sous un palier réussi : validé");
pc = parcours(IDX("B1"), { B1: "echoue", A2: "en_cours", A1: "reussi" });
ok(pc.poses === "B1 A2 A1" && pc.palierAtteint === "A1" && pc.palierEnCours === "A2", "départ B1 échoué : le test redescend jusqu'à un palier réussi");
pc = parcours(IDX("B1"), { B1: "echoue", A2: "echoue", A1: "echoue" });
ok(pc.poses === "B1 A2 A1" && pc.palierAtteint === null, "tout échoué en redescendant : arrêt en A1, aucun palier atteint");
pc = parcours(IDX("B1"), { B1: "en_cours", A2: "reussi" });
ok(pc.poses === "B1 A2" && pc.palierAtteint === "A2" && pc.palierEnCours === "B1", "départ B1 en cours : on vérifie A2, B1 reste en cours");
pc = parcours(0, { A1: "reussi", A2: "reussi", B1: "reussi", B2: "reussi", C1: "en_cours" });
ok(pc.poses === "A1 A2 B1 B2 C1" && pc.palierAtteint === "B2" && pc.palierEnCours === "C1", "C1 en cours : pas de palier au-dessus pour le valider");

/* --- Statut des marqueurs --- */
const st = (ok_, total, niveaux, echecs, banque, atteint) => M.statutMarqueur({ ok: ok_, total, niveaux, echecs }, banque, atteint);
ok(st(1, 1, ["A1"], [], ["A1", "B2", "C1"], "A1") === "partiel", "juste en A1, questions B2 et C1 non posées : partiel, pas acquis");
ok(st(3, 3, ["A1", "B2", "C1"], [], ["A1", "B2", "C1"], "C1") === "acquis", "juste jusqu'au palier le plus haut du marqueur : acquis");
ok(st(1, 1, ["B1"], [], ["A1", "B1"], "B2") === "acquis", "palier le plus bas validé sans questions : acquis quand même");
ok(st(0, 1, ["B2"], ["B2"], ["A1", "B2"], "B1") === "consolider", "seule erreur au-dessus du niveau atteint : à consolider");
ok(st(0, 1, ["A2"], ["A2"], ["A2", "B2"], "B1") === "travailler", "erreur à un palier atteint : à travailler");
ok(st(0, 2, ["A1", "B1"], ["A1", "B1"], ["A1", "B1"], "A2") === "travailler", "erreurs dont une sous le niveau atteint : à travailler");
ok(st(1, 2, ["A1", "B1"], ["B1"], ["A1", "B1"], "A2") === "consolider", "moitié juste : à consolider");
ok(st(0, 1, ["A1"], ["A1"], ["A1"], null) === "travailler", "aucun palier atteint, erreur en A1 : à travailler");

/* Un marqueur « partiel » compte comme non évalué dans les leçons conseillées */
const Lp = RECO.classer({ codes: ["S-ORD"], niv: { "S-ORD": 0 }, travail: 2, ouvert: () => true, diag: { "S-ORD": { statut: "partiel", ok: 1, total: 1 } } });
ok(Lp.length === 1 && Lp[0].besoin === P.formule.besoin.non_evalue, "partiel : besoin d'un marqueur non évalué");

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
