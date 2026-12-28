/* Les sept familles de « Mes acquis » et le nom de chaque point.
   mini : nom sous une petite sphère ; points : [code, nom complet, nom court écrit dans la sphère].
   Les 34 codes du registre (shared/registre.js) doivent y figurer une fois : contrôlé par sources-test/test_suivi.js. */
(function (G) {
  G.FAMILLES = [
    { nom: "Le verbe", court: "Verbe", mini: "Verbe", points: [
      ["V-S", "Le -s de la 3e personne", "‑s à la 3e pers."], ["V-ED", "Le prétérit et le participe passé", "Prétérit"],
      ["V-T", "Choisir le temps", "Temps"], ["V-ASP", "L'aspect", "Aspect"], ["V-MOD", "Les modaux", "Modaux"],
      ["V-GV", "La construction du verbe", "listen to"], ["V-AUX", "L'auxiliaire do", "do / does"],
      ["V-PASS", "La voix passive", "Passif"], ["V-NF", "To + verbe ou -ing", "to ou ‑ing"], ["V-PART", "Les verbes à particule", "look up"]] },
    { nom: "Le groupe nominal", court: "Groupe nominal", mini: "Nom", points: [
      ["N-DET", "Les articles", "Articles"], ["N-NB", "Singulier et pluriel", "Pluriel"], ["N-GEN", "Le génitif", "Génitif"],
      ["N-ADJ", "L'adjectif", "Adjectif"], ["N-PRO", "Les pronoms", "Pronoms"], ["N-QT", "Les quantifieurs", "much / many"]] },
    { nom: "La phrase simple", court: "Phrase simple", mini: "Simple", points: [
      ["S-ORD", "L'ordre des mots", "Ordre des mots"], ["S-SUJ", "Le sujet obligatoire", "Sujet"], ["S-PREP", "Les prépositions", "at / in / on"]] },
    { nom: "La phrase complexe", court: "Phrase complexe", mini: "Complexe", points: [
      ["C-SUB", "Les subordonnées", "that / because"], ["C-REL", "Les relatives", "Relatives"], ["C-COND", "L'hypothèse en if", "if"],
      ["C-IND", "Le discours indirect", "Discours indirect"]] },
    { nom: "Le lexique", court: "Lexique", mini: "Lexique", points: [
      ["L-FA", "Les faux amis", "Faux amis"], ["L-CALQ", "Les calques du français", "Calques"], ["L-MOT", "Le mot juste", "Mot juste"],
      ["L-REG", "Le registre", "Registre"]] },
    { nom: "L'orthographe", court: "Ortho­graphe", mini: "Ortho.", points: [
      ["O-ORTH", "L'orthographe", "Ortho­graphe"], ["O-HOM", "Les homophones", "Homo­phones"], ["O-MAJ", "Les majuscules", "Majus­cules"],
      ["O-PONC", "La ponctuation", "Points et virgules"]] },
    { nom: "Le texte", court: "Texte", mini: "Texte", points: [
      ["T-LIEN", "Les connecteurs", "Liens"], ["T-REF", "La référence", "Référence"], ["T-REP", "Éviter les répétitions", "Sans répéter"]] }
  ];
})(typeof window !== "undefined" ? window : globalThis);
