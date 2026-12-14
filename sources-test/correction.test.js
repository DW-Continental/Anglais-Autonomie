/* Tests de shared/correction.js (node, sans dépendance) : node sources-test/correction.test.js */
"use strict";
const C = require("../shared/correction.js");
const tom = { t: "fix", q: "If Tom would have known, he would have eaten an apple.",
  a: ["If Tom had known, he would have eaten an apple.", "Had Tom known, he would have eaten an apple.", "Tom would have eaten an apple if he had known."] };
const job = { t: "gap", q: "If I ___ (take) that job last year, I would be rich now.", a: ["had taken"] };
const were = { t: "gap", q: "If I ___ (be) you, I would accept.", a: ["were"], av: [["was", "remarque"]] };
const pluie = { t: "gap", q: "If it ___ (rain) tomorrow, we will stay at home.", a: ["rains"] };
const had = { t: "gap", q: "___ ___ ___ (I, know) earlier, I would have come.", a: ["Had I known"] };
const chats = { t: "fix", q: "I like the cats.", a: ["I like cats."] };
const age = { t: "fix", q: "She has 12 years.", a: ["She is 12.", "She's 12."] };
const ortho = { t: "gap", q: "Yesterday I ___ (stop) the car near the station.", a: ["stopped"] };
const maj = { t: "fix", q: "we have english on monday.", a: ["We have English on Monday."] };
const cas = [
  // [item, réponse, marqueur, verdict attendu, précision attendue]
  [tom, "if tom had known he would have eaten an apple", "C-COND", "ok", "exact"],
  [tom, "If Tom had known, he'd have eaten an apple.", "C-COND", "ok", "exact"],
  [tom, "Had Tom known, he would have eaten an apple.", "C-COND", "ok", "exact"],
  [tom, "Tom would have eaten an apple if he'd known.", "C-COND", "ok", "exact"],
  [tom, "If Tom had known, he would have eaten an aple.", "C-COND", "presque"],
  [tom, "had known", "C-COND", "ok", "fragment"],
  [tom, "If Tom had known, he would have eaten a sandwich.", "C-COND", "ok", "ailleurs"],
  [tom, "If Tom would have known, he would have eaten an apple.", "C-COND", "bad"],
  [tom, "If Tom would had known, he would have eaten an apple.", "C-COND", "bad"],
  [tom, "If Tom has known, he would have eaten an apple.", "C-COND", "bad"],
  [tom, "If Tom hda known, he would have eaten an apple.", "C-COND", "bad"],
  [tom, "known", "C-COND", "bad"],
  [tom, "", "C-COND", "bad"],
  [job, "had taken", "C-COND", "ok", "exact"],
  [job, "I'd taken", "C-COND", "ok", "entier"],
  [job, "If I had taken", "C-COND", "ok", "entier"],
  [job, "If I had taken that job last year, I would be rich now.", "C-COND", "ok", "entier"],
  [job, "If I took that job last year", "C-COND", "bad"],
  [job, "taken", "C-COND", "bad"],
  [were, "were", "C-COND", "ok", "exact"],
  [were, "was", "C-COND", "variante"],
  [were, "If I was you", "C-COND", "variante"],
  [were, "am", "C-COND", "bad"],
  [pluie, "rains", "C-COND", "ok", "exact"],
  [pluie, "rain", "C-COND", "bad"],
  [pluie, "If it rain tomorrow", "C-COND", "bad"],
  [pluie, "will rain", "C-COND", "bad"],
  [had, "had I known", "C-COND", "ok", "exact"],
  [had, "Had I known earlier", "C-COND", "ok", "entier"],
  [had, "If I had known", "C-COND", "bad"],
  [chats, "I like cats", "N-DET", "ok", "exact"],
  [chats, "like cats", "N-DET", "ok", "fragment"],
  [chats, "cats", "N-DET", "bad"],
  [chats, "I like the cats.", "N-DET", "bad"],
  [age, "She is 12", "L-CALQ", "ok", "exact"],
  [age, "She's 12.", "L-CALQ", "ok", "exact"],
  [age, "She has 12.", "L-CALQ", "bad"],
  [age, "She has 12 years.", "L-CALQ", "bad"],
  [ortho, "stopped", "O-ORTH", "ok", "exact"],
  [ortho, "stoped", "O-ORTH", "bad"],
  [maj, "We have English on Monday.", "O-MAJ", "ok"],
  [maj, "we have English on Monday.", "O-MAJ", "bad"],
];
let echecs = 0;
cas.forEach(([it, v, code, verdict, comment]) => {
  const j = C.juger(it, v, code);
  if (j.verdict !== verdict || (comment && j.comment !== comment)) { echecs++; console.log(`ÉCHEC « ${v} » (${code}) : attendu ${verdict}${comment ? "/" + comment : ""}, obtenu ${JSON.stringify(j)}`); }
});
console.log(`${cas.length - echecs} / ${cas.length} cas conformes.`);
process.exit(echecs ? 1 : 0);
