/* Missions du carnet (carnet.html). Pour en ajouter une, copier une ligne et la compléter :
   - id : identifiant unique, à ne plus changer ensuite (il est gardé dans les profils) ;
   - verbe : une des activités de MISSIONS.activites ; - titre : ce que l'élève va faire ;
   - code : marqueur de la leçon conseillée ; - consigne : ce qu'il fait à l'étape « Je m'en sers pour de vrai ».
   Contrôlé par sources-test/test_suivi.js. */
(function (G) {
  G.MISSIONS = {
    activites: { "Écrire": "#5B3A8E", "Parler": "#A8430A", "Écouter": "#1D4E89", "Lire": "#0F6455", "Relayer": "#96204F" },
    liste: [
      { id: "ecrire-stage", verbe: "Écrire", titre: "Raconter mon stage à un correspondant, en dix lignes", code: "V-T", consigne: "Écrivez votre message, puis gardez-le." },
      { id: "parler-uniforme", verbe: "Parler", titre: "Donner mon avis sur l'uniforme en une minute", code: "N-DET", consigne: "Enregistrez-vous, puis réécoutez-vous." },
      { id: "ecouter-reportage", verbe: "Écouter", titre: "Suivre un court reportage et noter trois idées", code: "V-PASS", consigne: "Écoutez deux fois, puis notez vos trois idées." },
      { id: "lire-equipe", verbe: "Lire", titre: "Lire un article sur mon équipe et trouver l'idée principale", code: "C-REL", consigne: "Lisez l'article, puis résumez-le en une phrase." },
      { id: "relayer-film", verbe: "Relayer", titre: "Résumer un film à un ami qui ne l'a pas vu", code: "C-IND", consigne: "Racontez le film, puis répondez à ses questions." }
    ]
  };
})(typeof window !== "undefined" ? window : globalThis);
