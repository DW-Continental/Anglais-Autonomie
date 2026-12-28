/* Test du suivi de l'élève : sphères, copies, carnet, phrases (Node, sans dépendance).
   Lancer depuis la racine :  node sources-test/test_suivi.js */
"use strict";
const fs = require("fs"), path = require("path"), vm = require("vm"), assert = require("assert");
const RACINE = path.join(__dirname, "..");
const ctx = { console, Math, JSON, String, Number, Array, Object, RegExp, Date };
ctx.globalThis = ctx;
vm.createContext(ctx);
for (const f of ["shared/registre.js", "shared/familles.js", "shared/missions.js", "shared/suivi.js"]) {
  vm.runInContext(fs.readFileSync(path.join(RACINE, f), "utf8").replace(/^window\.APP\s*=/m, "globalThis.APP ="), ctx, { filename: f });
}
const { SUIVI: S, FAMILLES, MISSIONS, APP } = ctx;
const egal = (a, b, m) => assert.deepStrictEqual(JSON.parse(JSON.stringify(a)), b, m);

/* Données : chaque code du registre une fois, missions bien formées */
const codes = APP.lecons.map(l => l.code);
egal(FAMILLES.flatMap(f => f.points.map(p => p[0])).sort(), [...codes].sort(), "familles.js et registre.js");
assert.strictEqual(new Set(MISSIONS.liste.map(m => m.id)).size, MISSIONS.liste.length, "identifiants de mission en double");
for (const m of MISSIONS.liste) assert(MISSIONS.activites[m.verbe] && codes.includes(m.code) && m.titre && m.consigne, "mission incomplète : " + m.id);

const J0 = new Date(2026, 9, 5, 17).getTime(), J = n => { const d = new Date(J0); d.setDate(d.getDate() + n); return d.getTime(); };
const e = (n, s, ok, tot, m = "V-T") => ({ t: J(n), s, m, ok, tot });
const etat = (l, n) => { const p = S.points(["V-T"], l, J(n))["V-T"]; return p.e + (p.v ? "!" : ""); };

assert.strictEqual(etat([], 0), "P");
assert.strictEqual(etat([e(0, "vue")], 0), "C");
assert.strictEqual(etat([e(0, "diag", 3, 3), e(1, "diag", 3, 3)], 1), "C", "le test ne compte pas comme réussite");
assert.strictEqual(etat([e(0, "atelier", 4, 5), e(0, "lecon", 5, 5)], 0), "C", "deux réussites le même jour");
assert.strictEqual(etat([e(0, "atelier", 4, 5), e(1, "atelier", 3, 5)], 1), "C", "3 sur 5 n'est pas réussi");
assert.strictEqual(etat([e(0, "atelier", 3, 3), e(1, "atelier", 3, 3)], 1), "C", "série trop courte");
const solide = [e(0, "atelier", 4, 5), e(1, "rappel", 5, 5)];
assert.strictEqual(etat(solide, 1), "S");
assert.strictEqual(etat(solide, 7), "S", "6 jours après");
assert.strictEqual(etat(solide, 8), "S!", "7 jours après");
assert.strictEqual(etat([...solide, e(5, "atelier", 5, 5)], 5), "S", "trop tôt pour durable");
const durable = [...solide, e(8, "rappel", 4, 5)];
assert.strictEqual(etat(durable, 8), "D");
assert.strictEqual(etat(durable, 37), "D");
assert.strictEqual(etat(durable, 38), "D!");
assert.strictEqual(etat([...durable, e(9, "atelier", 1, 5)], 9), "D!", "un échec alerte sans faire redescendre");
assert.strictEqual(etat([...durable, e(9, "copie", undefined, 2)], 9), "D!");
assert.strictEqual(etat([...durable, e(9, "atelier", 1, 5), e(10, "atelier", 5, 5)], 10), "D");
assert.strictEqual(etat([...solide, e(20, "rappel", 1, 1)], 20), "S", "faire le point confirme sans faire grandir");
assert.strictEqual(etat([...solide, e(3, "rappel", 0, 1)], 3), "S!");

/* Semaine : le 5 octobre 2026 est un lundi */
assert.strictEqual(S.seances([e(-1, "atelier", 1, 5), e(0, "atelier", 1, 5), e(0, "lecon", 1, 5), e(2, "atelier", 1, 5), e(3, "vue")], J(4)), 2);
assert(!S.absent([], J(0)) && !S.absent([e(0, "vue")], J(13)) && S.absent([e(0, "vue")], J(14)));

/* Copies : V-S baisse, S-PREP résiste */
const cp = [e(-30, "copie", undefined, 4, "V-S"), e(-30, "copie", undefined, 1, "S-PREP"), e(0, "copie", undefined, 2, "S-PREP"), e(20, "copie", undefined, 1, "S-PREP")];
const ev = S.evolution(cp);
egal(ev.progres.map(x => [x.m, x.avant, x.apres]), [["V-S", 4, 0]]);
egal([ev.resiste.m, ev.resiste.suite], ["S-PREP", 3]);
egal(S.evolution([]), { progres: [], resiste: null, nb: 0 });

egal(S.differences("My brother play football.", "My brother plays football."), [["My", false], ["brother", false], ["play", true], ["football.", false]]);
egal(S.differences("I listen music", "I listen to music").map(x => x[1]), [false, false, false]);

/* Données venues d'une sauvegarde : seules les formes connues passent */
egal(S.carnetPropre({ objectif: "3", actives: [{ id: "ecrire-stage", e: 9 }, { id: "toString", e: 0 }, { id: "lire-equipe", e: 4, a: 2 }, { id: "lire-equipe", e: 1 }], finies: "x" }),
  { objectif: null, actives: [{ id: "lire-equipe", e: 4, a: 2 }], finies: [] });
egal(S.phrasesPropres({ l: [null, { t: 1, m: "V-S", avant: "a", apres: "b", x: 1 }, { t: 1, m: "<b>", avant: "a", apres: "b" }] }), [{ t: 1, m: "V-S", avant: "a", apres: "b" }]);
console.log("OK : suivi (sphères, semaine, copies, carnet, phrases).");
