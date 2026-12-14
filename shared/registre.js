/* Catalogue de l'application.
   Pour ajouter un élément : créer la page, puis ajouter une ligne dans la liste qui convient.
   - modules : grandes rubriques (bases, entraînement…)
   - lecons  : une leçon par marqueur ; "code" relie la leçon à l'atelier d'exercices
   - duree : temps indicatif en minutes (lecture de la leçon à environ 130 mots par minute, plus 4 min pour les
     questions de vérification), affiché sur l'accueil ; à recalculer si une leçon change beaucoup
   - ressources : pages de référence ouvertes à tous (règles, bibliographie) */
window.APP = {
  titre: "Grammaire anglaise · Parcours",
  modules: [
    { id: "diagnostic", titre: "Test diagnostic", href: "diagnostic.html",
      desc: "À faire en premier : un questionnaire par paliers (A1 à C1) qui situe votre niveau et repère, marqueur par marqueur, ce qui est acquis et ce qui reste à travailler." },
    { id: "bases", titre: "Bases de la grammaire", href: "bases.html",
      desc: "Nature et fonction, classes de mots, groupes de mots, fonctions, groupe verbal, propositions." },
    { id: "acquis", titre: "Vérifier mes acquis", href: "acquis.html",
      desc: "Questions corrigées pour chaque partie des Bases, et un bilan de dix questions tirées au hasard." },
    { id: "atelier", titre: "S'entraîner", href: "atelier.html",
      desc: "Exercices par marqueur d'erreur et par niveau CECRL, nouvelles phrases à chaque série. Fiche personnalisée à partir des erreurs d'une copie." },
    { id: "marqueurs", titre: "Travailler un marqueur", href: "marqueurs.html",
      desc: "Pour chacun des 34 marqueurs : phrases fautives corrigées, exercices corrigés de A1 à C1, questions de vérification et un exercice de production écrite." },
    { id: "exemples", titre: "Exemples tirés des textes", href: "exemples.html",
      desc: "Des phrases authentiques tirées de romans en anglais, classées par marqueur et par niveau, avec le point de grammaire surligné. Un mode entraînement cache la partie surlignée." },
    { id: "regles", titre: "Toutes les règles", href: "regles.html",
      desc: "L'ensemble des règles classées par catégorie (verbal, nominal, syntaxe, phrase complexe, lexique, orthographe, texte), avec les termes français et anglais." }
  ],
  lecons: [
    {code: "V-S", titre: "Le -s de la 3e personne et l'accord sujet-verbe", niveau: "A1-C1", href: "lecon-v-s.html", duree: 8},
    {code: "V-ED", titre: "Le prétérit et le participe passé", niveau: "A1-B2", href: "lecon-v-ed.html", duree: 8},
    {code: "V-T", titre: "Choisir le temps : présent, prétérit, Have + EN", niveau: "A1-C1", href: "lecon-v-t.html", duree: 10},
    {code: "V-ASP", titre: "L'aspect : Be + ing et Have + EN", niveau: "A1-C1", href: "lecon-v-asp.html", duree: 8},
    {code: "V-MOD", titre: "Les modaux", niveau: "A1-C1", href: "lecon-v-mod.html", duree: 9},
    {code: "V-GV", titre: "La construction du verbe", niveau: "A1-B2", href: "lecon-v-gv.html", duree: 8},
    {code: "V-AUX", titre: "L'auxiliaire do : questions et négations", niveau: "A1-B2", href: "lecon-v-aux.html", duree: 8},
    {code: "V-PASS", titre: "La voix passive", niveau: "A1-C1", href: "lecon-v-pass.html", duree: 8},
    {code: "V-NF", titre: "Les formes non conjuguées : to + BV, -ing, BV", niveau: "A1-C1", href: "lecon-v-nf.html", duree: 9},
    {code: "V-PART", titre: "Verbes à particule et verbes prépositionnels", niveau: "A2-C1", href: "lecon-v-part.html", duree: 8},
    {code: "N-DET", titre: "Les articles et déterminants", niveau: "A1-B2", href: "lecon-n-det.html", duree: 11},
    {code: "N-NB", titre: "Dénombrables et indénombrables, singulier et pluriel", niveau: "A1-B2", href: "lecon-n-nb.html", duree: 7},
    {code: "N-GEN", titre: "Le génitif, of et le nom composé", niveau: "A1-B2", href: "lecon-n-gen.html", duree: 8},
    {code: "N-ADJ", titre: "L'adjectif : place, accord, ordre", niveau: "A1-C1", href: "lecon-n-adj.html", duree: 9},
    {code: "N-PRO", titre: "Les pronoms", niveau: "A1-C1", href: "lecon-n-pro.html", duree: 9},
    {code: "N-QT", titre: "Les quantifieurs", niveau: "A1-C1", href: "lecon-n-qt.html", duree: 8},
    {code: "S-ORD", titre: "L'ordre des mots", niveau: "A1-C1", href: "lecon-s-ord.html", duree: 8},
    {code: "S-SUJ", titre: "Le sujet obligatoire : it et there", niveau: "A1-B2", href: "lecon-s-suj.html", duree: 7},
    {code: "S-PREP", titre: "Les prépositions", niveau: "A1-C1", href: "lecon-s-prep.html", duree: 7},
    {code: "C-SUB", titre: "Les subordonnées conjonctives", niveau: "A2-C1", href: "lecon-c-sub.html", duree: 8},
    {code: "C-REL", titre: "Les propositions relatives", niveau: "A2-C1", href: "lecon-c-rel.html", duree: 8},
    {code: "C-COND", titre: "L'hypothèse en if", niveau: "A2-C1", href: "lecon-c-cond.html", duree: 8},
    {code: "C-IND", titre: "Le discours indirect", niveau: "A2-C1", href: "lecon-c-ind.html", duree: 9},
    {code: "L-FA", titre: "Les faux amis", niveau: "A2-C1", href: "lecon-l-fa.html", duree: 8},
    {code: "L-CALQ", titre: "Les calques du français", niveau: "A1-C1", href: "lecon-l-calq.html", duree: 7},
    {code: "L-MOT", titre: "Le mot juste et les collocations", niveau: "A2-C1", href: "lecon-l-mot.html", duree: 7},
    {code: "L-REG", titre: "Le registre", niveau: "B1-C1", href: "lecon-l-reg.html", duree: 7},
    {code: "O-ORTH", titre: "L'orthographe", niveau: "A1-C1", href: "lecon-o-orth.html", duree: 6},
    {code: "O-HOM", titre: "Les homophones", niveau: "A1-B2", href: "lecon-o-hom.html", duree: 6},
    {code: "O-MAJ", titre: "Les majuscules", niveau: "A1-B1", href: "lecon-o-maj.html", duree: 7},
    {code: "O-PONC", titre: "La ponctuation", niveau: "A2-C1", href: "lecon-o-ponc.html", duree: 7},
    {code: "T-LIEN", titre: "Les connecteurs logiques", niveau: "A2-C1", href: "lecon-t-lien.html", duree: 7},
    {code: "T-REF", titre: "La référence et la reprise", niveau: "B1-C1", href: "lecon-t-ref.html", duree: 8},
    {code: "T-REP", titre: "Éviter les répétitions", niveau: "B1-C1", href: "lecon-t-rep.html", duree: 6}
  ],
  ressources: [
    { titre: "Bibliographie", href: "bibliographie.html", desc: "Toutes les sources, avec éditeurs, années et ISBN." }
  ]
};
