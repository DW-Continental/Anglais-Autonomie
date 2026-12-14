/* Test des générateurs d'exercices de l'atelier (Node, sans dépendance).
   Lancer depuis la racine :  node sources-test/test_atelier.js
   Pour chaque marqueur du registre et chaque niveau, tire de nombreuses séries et vérifie que :
   - aucune valeur vide (undefined, NaN, [object …]) n'apparaît ;
   - un QCM contient sa bonne réponse, sans option en double ;
   - une phrase à corriger n'est pas déjà correcte (sauf réécriture libre) ;
   - une phrase à trou a bien son trou ___ et une réponse non vide ;
   - chaque marqueur a au moins un exercice à son niveau le plus haut (C1). */
"use strict";
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const RACINE = path.join(__dirname, "..");
const ctx = { console, Math, Set, Map, JSON, String, Number, Array, Object, RegExp, Error };
ctx.globalThis = ctx;
vm.createContext(ctx);
for (const f of ["shared/outils.js", "shared/registre.js", "shared/atelier-regles.js", "shared/atelier-generateurs.js"]) {
  const src = fs.readFileSync(path.join(RACINE, f), "utf8").replace(/^window\.APP\s*=/m, "globalThis.APP =");
  vm.runInContext(src, ctx, { filename: f });
}
const A = ctx.ATELIER, APP = ctx.APP;
const TOURS = Number(process.env.TOURS || 25);
const NIVEAUX = ["A1", "A2", "B1", "B2", "C1"];
const erreurs = new Map();
const noter = (code, niv, quoi, x) => { const k = `${code} ${niv} : ${quoi} : ${x.q}`; if (!erreurs.has(k)) erreurs.set(k, x); };

let total = 0;
for (const { code } of APP.lecons) {
  if (!A.R[code]) noter(code, "-", "règle absente de shared/atelier-regles.js", { q: "" });
  const cmp = A.STRICT.has(code) ? A.strict : A.norm;
  let auMax = 0;
  for (const niv of NIVEAUX) {
    for (let r = 0; r < TOURS; r++) {
      const serie = A.make(code, niv, "mix", 10);
      if (niv === "C1") auMax += serie.length;
      for (const x of serie) {
        total++;
        const s = JSON.stringify(x);
        if (/undefined|NaN|\[object /.test(s)) noter(code, niv, "valeur vide", x);
        if (!Array.isArray(x.a) || !x.a.length) { noter(code, niv, "pas de réponse", x); continue; }
        if (x.t === "mcq") {
          if (!x.o.includes(x.a[0])) noter(code, niv, "réponse absente des options", x);
          if (new Set(x.o).size !== x.o.length) noter(code, niv, "options en double", x);
        } else {
          if (x.a.some(a => !String(a).trim())) noter(code, niv, "réponse vide", x);
          if (x.t === "fix" && !x.open && x.a.some(a => cmp(a) === cmp(x.q))) noter(code, niv, "phrase à corriger déjà correcte", x);
          if (x.t === "gap" && !/___/.test(x.q)) noter(code, niv, "trou ___ absent", x);
        }
      }
    }
  }
  if (!auMax) noter(code, "C1", "aucun exercice au niveau le plus haut", { q: "" });
}

if (erreurs.size) {
  console.log(`Atelier : ${erreurs.size} problème(s) sur ${total} exercices tirés :`);
  for (const k of [...erreurs.keys()].slice(0, 60)) console.log("  -", k);
  process.exit(1);
}
console.log(`OK : ${total} exercices tirés pour ${APP.lecons.length} marqueurs, aucun défaut.`);
