/* ==========================================================================
   ÉCOUTE TAYLOR - DONNÉES PARTAGÉES (java/data.js)
   Tout le contenu éditorial vit ici : pas de base de données, pas de serveur.
   Pour ajouter une actu, un lien ou une question de quiz, modifiez ce fichier.
   ========================================================================== */

// --------------------------------------------------------------------------
// 0. POCHETTES (c'est ici qu'on change les images)
//    pochette : image affichée dans la frise, les actus, le kiosque et le classement
//    jeu      : image SANS le nom de l'album pour le jeu d'association
//               (laisser "" pour reprendre la pochette)
//    Valeur possible : un lien "https://..." ou un fichier "img/pochettes/red.jpg"
//    Les versions "-tv" sont les Taylor's Version.
// --------------------------------------------------------------------------
const COVERS = {
  "debut": {
    pochette: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT-x0NlwFE0FWNT_mG33qgYvTbYPojvsuZplPk96X9C3Q&s=10",
    jeu: "img/debut.jpeg"
  },
  "fearless": {
    pochette: "https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e027b25c072237f29ee50025fdc",
    jeu: "img/fearless.jpeg"
  },
  "speaknow": {
    pochette: "https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e02e11a75a2f2ff39cec788a015",
    jeu: "img/speaknow.jpeg"
  },
  "red": {
    pochette: "https://image-cdn-fa.spotifycdn.com/image/ab67616d00001e02254c8a09649551438b20f4c0",
    jeu: "img/red.jpeg"
  },
  "1989": {
    pochette: "https://image-cdn-fa.spotifycdn.com/image/ab67616d00001e0252b2a3824413eefe9e33817a",
    jeu: "img/1989.jpeg"
  },
  "reputation": {
    pochette: "https://image-cdn-fa.spotifycdn.com/image/ab67616d00001e02da5d5aeeabacacc1263c0f4b",
    jeu: "img/reputation.jpeg"
  },
  "lover": {
    pochette: "https://image-cdn-fa.spotifycdn.com/image/ab67616d00001e02e787cffec20aa2a396a61647",
    jeu: "img/lover.jpeg"
  },
  "folklore": {
    pochette: "https://image-cdn-fa.spotifycdn.com/image/ab67616d00001e02c288028c2592f400dd0b9233",
    jeu: "img/folklore.jpeg"
  },
  "evermore": {
    pochette: "https://image-cdn-fa.spotifycdn.com/image/ab67616d00001e0290fd9741e1838115cd90b3b6",
    jeu: "img/evermore.jpeg"
  },
  "fearless-tv": {
    pochette: "https://image-cdn-fa.spotifycdn.com/image/ab67616d00001e02a48964b5d9a3d6968ae3e0de",
    jeu: "img/fearless-tv.jpeg"
  },
  "red-tv": {
    pochette: "https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e02318443aab3531a0558e79a4d",
    jeu: "img/red-tv.jpeg"
  },
  "midnights": {
    pochette: "https://image-cdn-fa.spotifycdn.com/image/ab67616d00001e02fa747621a53c8e2cc436dee0",
    jeu: "img/midnight.jpeg"
  },
  "speaknow-tv": {
    pochette: "https://image-cdn-fa.spotifycdn.com/image/ab67616d00001e020b04da4f224b51ff86e0a481",
    jeu: "img/speaknow-tv.jpeg"
  },
  "1989-tv": {
    pochette: "https://image-cdn-fa.spotifycdn.com/image/ab67616d00001e024110bfab1185fdfc9dfc2cf0",
    jeu: "img/1989-tv.jpeg"
  },
  "ttpd": {
    pochette: "https://image-cdn-fa.spotifycdn.com/image/ab67616d00001e028ecc33f195df6aa257c39eaa",
    jeu: "img/TTPD.jpeg"
  },
  "showgirl": {
    pochette: "https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e02d7812467811a7da6e6a44902",
    jeu: "img/TLOAS.jpeg"
  },
  "encore": {
    pochette: "https://i.scdn.co/image/ab67616d0000b273cf3de6b538d8b1ed73a4d5d1",
    jeu: "img/theencore.jpeg"
  }
};

// --------------------------------------------------------------------------
// 1. LES ÈRES (chronologie + anecdotes + jeux)
// --------------------------------------------------------------------------
// Les versions réenregistrées portent "tv: true" (exclues du jeu d'association).
const ERAS = [
  {
    id: "debut", title: "Taylor Swift", short: "Debut", release: "2006-10-24",
    colors: { bg: "#0e2a24", accent: "#3fc3a0", ink: "#e8fff7" },
    tagline: "Une guitare, une adolescente et Nashville.",
    context: "Premier album, country, sorti chez Big Machine Records alors que Taylor avait 16 ans. L'édition standard compte 11 titres.",
    moments: [
      "Sortie le 24 octobre 2006.",
      "Cinq singles : Tim McGraw, Teardrops on My Guitar, Our Song, Picture to Burn et Should've Said No.",
      "En 2006 et 2007, elle assure les premières parties de Rascal Flatts, George Strait, Brad Paisley, puis Tim McGraw et Faith Hill."
    ],
    anecdotes: [
      "Dans le livret, des majuscules glissées dans les paroles forment des messages secrets sur les chansons.",
      "Tim McGraw, son tout premier single, est sorti avant l'album, en juin 2006."
    ]
  },
  {
    id: "fearless", title: "Fearless", short: "Fearless", release: "2008-11-11",
    colors: { bg: "#2d2208", accent: "#e8c15a", ink: "#fff6dc" },
    tagline: "Robes dorées, contes de fées et premiers grands refrains.",
    context: "Deuxième album, porté par Love Story et You Belong with Me. L'édition standard compte 13 titres.",
    moments: [
      "Sortie le 11 novembre 2008.",
      "Grammy de l'album de l'année et du meilleur album country en 2010.",
      "Fearless Tour, sa première tournée en tête d'affiche, d'avril 2009 à juillet 2010."
    ],
    anecdotes: [
      "L'album a passé 11 semaines en tête du Billboard 200.",
      "C'est l'album le plus vendu de 2009 aux États-Unis."
    ]
  },
  {
    id: "speaknow", title: "Speak Now", short: "Speak Now", release: "2010-10-25",
    colors: { bg: "#2a1140", accent: "#b57bee", ink: "#f5ebff" },
    tagline: "Robe violette, plume en main : tout est écrit par elle.",
    context: "Troisième album, dont elle a écrit seule toutes les chansons, coproduit avec Nathan Chapman. L'édition standard compte 14 titres.",
    moments: [
      "Sortie le 25 octobre 2010.",
      "Mean remporte deux Grammys : meilleure chanson country et meilleure performance country solo.",
      "Speak Now World Tour : 110 concerts, de février 2011 à mars 2012."
    ],
    anecdotes: [
      "Plus d'un million d'exemplaires vendus aux États-Unis dès la première semaine.",
      "La tournée a commencé à Singapour et s'est achevée à Auckland."
    ]
  },
  {
    id: "red", title: "Red", short: "Red", release: "2012-10-22",
    colors: { bg: "#3a0c12", accent: "#e0364a", ink: "#ffe9ec" },
    tagline: "Écharpes, feuilles d'automne et émotions rouge vif.",
    context: "Quatrième album, entre country, pop et rock, que Taylor présente comme un album de rupture.",
    moments: [
      "Sortie le 22 octobre 2012.",
      "We Are Never Ever Getting Back Together devient son premier n°1 du Billboard Hot 100.",
      "Red Tour : de mars 2013 à juin 2014."
    ],
    anecdotes: [
      "All Too Well occupe la piste 5, une place que les fans associent aux chansons les plus intimes.",
      "L'écharpe évoquée dans All Too Well est devenue un symbole de l'ère."
    ]
  },
  {
    id: "1989", title: "1989", short: "1989", release: "2014-10-27",
    colors: { bg: "#0f2a3f", accent: "#6cc4f0", ink: "#eaf8ff" },
    tagline: "Pop synthétique, mouettes et polaroïds.",
    context: "Cinquième album et passage assumé à la pop. Le titre est son année de naissance. L'édition standard compte 13 titres.",
    moments: [
      "Sortie le 27 octobre 2014.",
      "Shake It Off, Blank Space et Bad Blood atteignent la première place du Hot 100.",
      "Grammy de l'album de l'année en 2016 et The 1989 World Tour (85 concerts en 2015)."
    ],
    anecdotes: [
      "Elle est la première artiste solo féminine à avoir remporté deux fois le Grammy de l'album de l'année.",
      "L'album est resté près de trois ans absent du streaming gratuit."
    ]
  },
  {
    id: "reputation", title: "reputation", short: "reputation", release: "2017-11-10",
    colors: { bg: "#0a0a0a", accent: "#9aa0a6", ink: "#f2f2f2" },
    tagline: "Serpents, noir et blanc, réinvention.",
    context: "Sixième album, plus sombre et électronique, venu après une période de forte pression médiatique. 15 titres.",
    moments: [
      "Sortie le 10 novembre 2017.",
      "Premier single : Look What You Made Me Do.",
      "Reputation Stadium Tour : 53 concerts en 2018."
    ],
    anecdotes: [
      "Le serpent, né d'une polémique, est devenu l'emblème de l'ère jusque sur scène.",
      "La pochette en noir et blanc couvre une partie de son visage de son nom, imprimé façon journal."
    ]
  },
  {
    id: "lover", title: "Lover", short: "Lover", release: "2019-08-23",
    colors: { bg: "#3a1230", accent: "#ff7ac8", ink: "#fff0f9" },
    tagline: "Pastels, ciel rose et couleurs retrouvées.",
    context: "Septième album et le premier chez Republic Records, lumineux et varié. 18 titres.",
    moments: [
      "Sortie le 23 août 2019.",
      "La tournée Lover Fest, prévue en 2020, est annulée à cause de la pandémie.",
      "Cruel Summer, sortie en radio en 2023, atteint la première place du Hot 100."
    ],
    anecdotes: [
      "ME! a bondi de la 100e à la 2e place du Hot 100, un record.",
      "Cruel Summer a connu son succès pendant l'Eras Tour, près de quatre ans après l'album."
    ]
  },
  {
    id: "folklore", title: "folklore", short: "folklore", release: "2020-07-24",
    colors: { bg: "#1d2327", accent: "#b9c2c7", ink: "#eef2f3" },
    tagline: "Forêt, cardigan et récits imaginaires.",
    context: "Huitième album, indie folk, publié par surprise pendant le confinement. 16 titres en édition standard.",
    moments: [
      "Annoncé quelques heures avant sa sortie, le 24 juillet 2020.",
      "Travail avec Aaron Dessner et Jack Antonoff, duo avec Bon Iver sur exile.",
      "Grammy de l'album de l'année : son troisième."
    ],
    anecdotes: [
      "cardigan, august et betty racontent un triangle amoureux sous trois points de vue.",
      "Le coauteur William Bowery était un pseudonyme de Joe Alwyn."
    ]
  },
  {
    id: "evermore", title: "evermore", short: "evermore", release: "2020-12-11",
    colors: { bg: "#2b1a0f", accent: "#d08a4e", ink: "#fff1e3" },
    tagline: "Manteaux d'hiver, bois et sœur jumelle de folklore.",
    context: "Neuvième album, présenté comme le disque sœur de folklore et publié par surprise. 15 titres en édition standard.",
    moments: [
      "Sorti le 11 décembre 2020.",
      "willow atteint la première place du Hot 100.",
      "Invités : HAIM, Matt Berninger (The National) et Bon Iver."
    ],
    anecdotes: [
      "marjorie rend hommage à sa grand-mère, chanteuse d'opéra, dont on entend la voix.",
      "L'album sort deux jours avant son anniversaire, le 13 décembre."
    ]
  },
  {
    id: "fearless-tv", title: "Fearless (Taylor's Version)", short: "Fearless TV", release: "2021-04-09", tv: true,
    colors: { bg: "#2d2208", accent: "#e8c15a", ink: "#fff6dc" },
    tagline: "Le premier album réenregistré.",
    context: "Premier réenregistrement, publié chez Republic Records pour reprendre le contrôle de sa musique. 26 titres en numérique, dont six From the Vault.",
    moments: [
      "Annoncé le 11 février 2021, sorti le 9 avril 2021.",
      "Premier album réenregistré à atteindre la première place du Billboard 200.",
      "Invités : Maren Morris, Keith Urban et Colbie Caillat."
    ],
    anecdotes: [
      "Titres From the Vault : You All Over Me, Mr. Perfectly Fine, We Were Happy, That's When, Don't You et Bye Bye Baby.",
      "L'édition physique ajoute un 27e titre : un remix de Love Story par Elvira."
    ]
  },
  {
    id: "red-tv", title: "Red (Taylor's Version)", short: "Red TV", release: "2021-11-12", tv: true,
    colors: { bg: "#3a0c12", accent: "#e0364a", ink: "#ffe9ec" },
    tagline: "30 titres et un All Too Well de 10 minutes.",
    context: "Deuxième réenregistrement : 30 titres, dont neuf From the Vault.",
    moments: [
      "Sorti le 12 novembre 2021, une semaine plus tôt que la date annoncée.",
      "All Too Well (10 Minute Version) devient la plus longue chanson classée n°1 du Hot 100.",
      "Le court-métrage All Too Well, qu'elle réalise, avec Sadie Sink et Dylan O'Brien, remporte le Grammy du meilleur clip."
    ],
    anecdotes: [
      "Invités : Phoebe Bridgers, Chris Stapleton, Ed Sheeran et Gary Lightbody.",
      "26 titres sont entrés au Hot 100 la même semaine."
    ]
  },
  {
    id: "midnights", title: "Midnights", short: "Midnights", release: "2022-10-21",
    colors: { bg: "#0f1030", accent: "#7f8cff", ink: "#eceeff" },
    tagline: "Treize nuits blanches, pour treize chansons.",
    context: "Dixième album, concept sur treize nuits sans sommeil de sa vie. 13 titres en édition standard.",
    moments: [
      "Sortie le 21 octobre 2022, puis sept titres surprise trois heures plus tard (3am Edition).",
      "Anti-Hero atteint la première place du Hot 100.",
      "Grammy de l'album de l'année en 2024, son quatrième."
    ],
    anecdotes: [
      "Ses titres ont occupé tout le top 10 du Hot 100 la même semaine, une première.",
      "Snow on the Beach est un duo avec Lana Del Rey."
    ]
  },
  {
    id: "speaknow-tv", title: "Speak Now (Taylor's Version)", short: "Speak Now TV", release: "2023-07-07", tv: true,
    colors: { bg: "#2a1140", accent: "#b57bee", ink: "#f5ebff" },
    tagline: "L'album violet, réenregistré.",
    context: "Troisième réenregistrement : 22 titres, dont six From the Vault.",
    moments: [
      "Annoncé le 5 mai 2023 à Nashville, pendant l'Eras Tour.",
      "Sorti le 7 juillet 2023, directement n°1 du Billboard 200.",
      "Invités : Hayley Williams et Fall Out Boy."
    ],
    anecdotes: [
      "Les 22 titres sont entrés au Hot 100.",
      "Une phrase du refrain de Better than Revenge a été réécrite."
    ]
  },
  {
    id: "1989-tv", title: "1989 (Taylor's Version)", short: "1989 TV", release: "2023-10-27", tv: true,
    colors: { bg: "#0f2a3f", accent: "#6cc4f0", ink: "#eaf8ff" },
    tagline: "1989, neuf ans plus tard, jour pour jour.",
    context: "Quatrième réenregistrement : 21 titres en édition standard, dont cinq From the Vault.",
    moments: [
      "Annoncé le 9 août 2023 à Los Angeles, pendant l'Eras Tour.",
      "Sorti le 27 octobre 2023, neuf ans après l'original.",
      "Is It Over Now? sort en single."
    ],
    anecdotes: [
      "Titres From the Vault : \"Slut!\", Say Don't Go, Now That We Don't Talk, Suburban Legends et Is It Over Now?.",
      "Sa première semaine aux États-Unis dépasse le million de ventes."
    ]
  },
  {
    id: "ttpd", title: "The Tortured Poets Department", short: "TTPD", release: "2024-04-19",
    colors: { bg: "#17140f", accent: "#d8cdb8", ink: "#f6f1e6" },
    tagline: "Machine à écrire, encre et poèmes.",
    context: "Onzième album, très écrit et sombre. 16 titres, portés à 31 par The Anthology, publiée deux heures après.",
    moments: [
      "Annoncé le 4 février 2024 aux Grammy Awards.",
      "Sorti le 19 avril 2024.",
      "Fortnight, avec Post Malone, débute à la première place du Hot 100."
    ],
    anecdotes: [
      "Florida!!! est un duo avec Florence Welch.",
      "Un poème de Stevie Nicks figure dans toutes les éditions physiques."
    ]
  },
  {
    id: "showgirl", title: "The Life of a Showgirl", short: "Showgirl", release: "2025-10-03",
    colors: { bg: "#3a1a05", accent: "#ff9b3d", ink: "#fff3e6" },
    tagline: "Paillettes, coulisses et rappels.",
    context: "Douzième album, 12 titres produits avec Max Martin et Shellback, enregistrés à Stockholm pendant l'Eras Tour.",
    moments: [
      "Annoncé le 12 août 2025, détails dévoilés le lendemain dans le podcast New Heights.",
      "Sorti le 3 octobre 2025, avec environ 4 millions d'unités la première semaine aux États-Unis.",
      "The Fate of Ophelia et Opalite atteignent la première place du Hot 100."
    ],
    anecdotes: [
      "La chanson-titre est un duo avec Sabrina Carpenter.",
      "Troisième single : Elizabeth Taylor, en mars 2026."
    ]
  },
  {
    id: "encore", title: "The Life of a Showgirl : The Encore", short: "The Encore", release: "2026-09-25",
    colors: { bg: "#2a0f2e", accent: "#f06bd0", ink: "#ffeefb" },
    tagline: "Le rappel : quatre nouvelles chansons.",
    context: "Réédition de Showgirl avec quatre nouveaux titres, enregistrés en Suède avec Max Martin et Shellback.",
    moments: [
      "Annoncée le 23 septembre 2026, publiée le 25 septembre 2026.",
      "Nouveaux titres : Patient Zero, Cleveland!, Pink Clouding et Babylon.",
      "L'album passe à 16 titres."
    ],
    anecdotes: [
      "Patient Zero, sorti en single, a atteint la première place aux États-Unis.",
      "Cleveland! fait un clin d'œil aux racines de Travis Kelce."
    ]
  }
];

// Associe à chaque ère ses images définies dans COVERS
ERAS.forEach((era) => {
  const images = COVERS[era.id] || {};
  era.cover = images.pochette || '';
  era.gameCover = images.jeu || era.cover;
});

// --------------------------------------------------------------------------
// 2. RADAR ACTUS & ANNIVERSAIRES
//    type : "sortie" | "evenement" | "anniversaire"
//    Les anniversaires d'albums sont calculés automatiquement à partir de ERAS.
//    Pour ajouter une actu, ajoutez simplement une ligne ci-dessous.
// --------------------------------------------------------------------------
const NEWS = [
  { date: "2026-09-25", type: "sortie", era: "encore", title: "The Life of a Showgirl : The Encore", text: "Édition étendue avec quatre nouveaux titres : Patient Zero, Cleveland!, Pink Clouding et Babylon." },
  { date: "2026-09-23", type: "evenement", era: "encore", title: "Annonce de The Encore", text: "Taylor annonce l'édition étendue deux jours avant sa sortie." },
  { date: "2026-07-03", type: "evenement", era: "showgirl", title: "Mariage avec Travis Kelce", text: "Cérémonie privée au Madison Square Garden, à New York." },
  { date: "2026-06-11", type: "evenement", era: "showgirl", title: "Songwriters Hall of Fame", text: "Elle devient la plus jeune femme à y être intronisée." },
  { date: "2026-06-05", type: "sortie", era: "showgirl", title: "I Knew It, I Knew You", text: "Chanson originale pour le film Toy Story 5." },
  { date: "2025-12-12", type: "sortie", era: "showgirl", title: "The End of an Era sur Disney+", text: "Début de la série documentaire et sortie du film du dernier concert de l'Eras Tour." },
  { date: "2025-10-03", type: "sortie", era: "showgirl", title: "Sortie de The Life of a Showgirl", text: "12ᵉ album studio de Taylor Swift." },
  { date: "2025-08-26", type: "evenement", era: "showgirl", title: "Fiançailles avec Travis Kelce", text: "Le couple annonce ses fiançailles." },
  { date: "2025-08-12", type: "evenement", era: "showgirl", title: "Annonce de The Life of a Showgirl", text: "L'album est dévoilé avant sa sortie en octobre." },
  { date: "2025-05-30", type: "evenement", era: "showgirl", title: "Rachat de ses masters", text: "Elle annonce posséder les enregistrements de ses six premiers albums." },
  { date: "2024-12-08", type: "evenement", era: "ttpd", title: "Fin de l'Eras Tour", text: "Dernier concert de l'Eras Tour à Vancouver." },
  { date: "2024-04-19", type: "sortie", era: "ttpd", title: "Sortie de The Tortured Poets Department", text: "Album de 16 titres, suivi de l'Anthology à 31 titres." },
  { date: "2024-02-04", type: "evenement", era: "ttpd", title: "Annonce aux Grammy Awards", text: "TTPD est annoncé sur scène lors de la cérémonie." },
  { date: "2024-02-04", type: "evenement", era: "midnights", title: "Quatrième Grammy de l'album de l'année", text: "Midnights est sacré : un record." },
  { date: "2023-12-06", type: "evenement", era: "1989-tv", title: "Personnalité de l'année du Time", text: "Le magazine Time la désigne Personnalité de l'année." },
  { date: "2023-10-27", type: "sortie", era: "1989-tv", title: "1989 (Taylor's Version)", text: "Nouvelle version de l'album avec des titres From the Vault." },
  { date: "2023-10-13", type: "evenement", era: "midnights", title: "Sortie du film Eras Tour", text: "Le film de concert arrive dans les salles." },
  { date: "2023-07-07", type: "sortie", era: "speaknow-tv", title: "Speak Now (Taylor's Version)", text: "Réenregistrement de l'album de 2010." },
  { date: "2023-03-17", type: "evenement", era: "midnights", title: "Début de l'Eras Tour", text: "Premier concert à Glendale, Arizona." },
  { date: "2022-10-21", type: "sortie", era: "midnights", title: "Sortie de Midnights", text: "Dixième album, suivi de la 3am Edition." },
  { date: "2022-08-28", type: "evenement", era: "midnights", title: "Annonce de Midnights", text: "Elle dévoile l'album aux MTV Video Music Awards." },
  { date: "2022-05-18", type: "evenement", era: "red-tv", title: "Doctorat honorifique de NYU", text: "L'université de New York lui remet un doctorat en beaux-arts." },
  { date: "2021-11-12", type: "sortie", era: "red-tv", title: "Red (Taylor's Version)", text: "Avec All Too Well (10 Minute Version)." },
  { date: "2021-04-09", type: "sortie", era: "fearless-tv", title: "Fearless (Taylor's Version)", text: "Premier réenregistrement d\'un album complet." },
  { date: "2021-03-14", type: "evenement", era: "folklore", title: "Troisième Grammy de l'album de l'année", text: "folklore est sacré album de l'année." },
  { date: "2020-12-11", type: "sortie", era: "evermore", title: "Sortie surprise d'evermore", text: "Neuvième album, le disque sœur de folklore." },
  { date: "2020-07-24", type: "sortie", era: "folklore", title: "Sortie surprise de folklore", text: "Huitième album, annoncé quelques heures avant sa sortie." },
  { date: "2020-01-31", type: "sortie", era: "lover", title: "Documentaire Miss Americana", text: "Le documentaire sort sur Netflix." },
  { date: "2019-08-23", type: "sortie", era: "lover", title: "Sortie de Lover", text: "Septième album, le premier chez Republic Records." },
  { date: "2019-06-30", type: "evenement", era: "lover", title: "Rachat de Big Machine par Scooter Braun", text: "Les masters de ses six premiers albums changent de mains." },
  { date: "2018-11-19", type: "evenement", era: "reputation", title: "Signature chez Republic Records", text: "Elle quitte Big Machine et obtient la propriété de ses futurs masters." },
  { date: "2018-05-08", type: "evenement", era: "reputation", title: "Début du Reputation Stadium Tour", text: "La tournée des stades s'ouvre à Glendale." },
  { date: "2017-11-10", type: "sortie", era: "reputation", title: "Sortie de Reputation", text: "Il s'écoule à 1,2 million d'exemplaires aux États-Unis lors de sa première semaine." },
  { date: "2016-02-15", type: "evenement", era: "1989", title: "Deuxième Grammy de l'album de l'année", text: "1989 est sacré album de l'année." },
  { date: "2015-05-05", type: "evenement", era: "1989", title: "Début du 1989 World Tour", text: "La tournée s'ouvre à Tokyo." },
  { date: "2014-10-27", type: "sortie", era: "1989", title: "Sortie de 1989", text: "1989 a marqué sa transition officielle vers la musique pop et a dépassé 1,3 million de ventes dès sa première semaine."},
  { date: "2013-03-13", type: "evenement", era: "red", title: "Début du Red Tour", text: "La tournée s'ouvre à Omaha." },
  { date: "2012-10-22", type: "sortie", era: "red", title: "Sortie de Red", text: "Quatrième album, entre country, pop et rock." },
  { date: "2011-02-09", type: "evenement", era: "speaknow", title: "Début du Speak Now World Tour", text: "La tournée commence à Singapour." },
  { date: "2010-10-25", type: "sortie", era: "speaknow", title: "Sortie de Speak Now", text: "Troisième album, dont elle a écrit seule toutes les chansons." },
  { date: "2010-01-31", type: "evenement", era: "fearless", title: "Premier Grammy de l'album de l'année", text: "Fearless est sacré album de l'année." },
  { date: "2009-11-11", type: "evenement", era: "fearless", title: "Artiste de l'année aux CMA Awards", text: "Elle remporte le prix « Entertainer of the Year »." },
  { date: "2009-09-13", type: "evenement", era: "fearless", title: "MTV Video Music Awards", text: "Kanye West interrompt son discours de remerciement." },
  { date: "2009-04-23", type: "evenement", era: "fearless", title: "Début du Fearless Tour", text: "Sa première tournée en tête d'affiche démarre." },
  { date: "2008-11-11", type: "sortie", era: "fearless", title: "Sortie de Fearless", text: "Sortie de son deuxième album, Fearless, porté par des titres emblématiques qui lui valent ses premiers Grammy Awards."},
  { date: "2006-10-24", type: "sortie", era: "debut", title: "Sortie de Taylor Swift", text: "Parution de son premier album éponyme, Taylor Swift, qui lance officiellement sa carrière dans la musique country."},
  { date: "2006-06-19", type: "sortie", era: "debut", title: "Premier single : Tim McGraw", text: "Son tout premier single sort quelques mois avant l'album." },
  { date: "1989-12-13", type: "evenement", era: "debut", title: "Naissance de Taylor Swift", text: "Taylor Swift naît en Pennsylvanie, un 13 décembre." },
];

// --------------------------------------------------------------------------
// 3a. QUIZ
// --------------------------------------------------------------------------
const QUIZ = [
  { q: "Quel album porte l'année de naissance de Taylor ?", options: ["Red", "1989", "Lover", "Midnights"], a: 1, why: "Elle est née en 1989, le 13 décembre." },
  { q: "Quel est son chiffre porte-bonheur ?", options: ["7", "13", "22", "5"], a: 1, why: "Le 13 revient partout dans son univers." },
  { q: "Quel album est sorti par surprise le 24 juillet 2020 ?", options: ["evermore", "folklore", "Lover", "reputation"], a: 1, why: "folklore, annoncé et publié le même jour." },
  { q: "Quel animal est l'emblème visuel de reputation ?", options: ["Le loup", "Le serpent", "La mouette", "Le papillon"], a: 1, why: "Le serpent est omniprésent sur la pochette et sur scène." },
  { q: "Quel album est composé de 'treize nuits blanches' ?", options: ["Midnights", "Speak Now", "Fearless", "folklore"], a: 0, why: "Midnights raconte treize nuits sans sommeil." },
  { q: "Quel album a été entièrement écrit par Taylor seule ?", options: ["Fearless", "Speak Now", "Red", "1989"], a: 1, why: "Speak Now est un album écrit sans coauteur." },
  { q: "Combien de titres compte The Life of a Showgirl : The Encore ?", options: ["12", "14", "16", "31"], a: 2, why: "12 titres d'origine plus 4 nouveaux." },
  { q: "Quel album est la sœur jumelle de folklore ?", options: ["Lover", "evermore", "Red", "Midnights"], a: 1, why: "evermore est sorti en décembre 2020 avec la même équipe." }
];

// --------------------------------------------------------------------------
// 3b. JEU DU MOMENT (Noël & fin d'année)
// --------------------------------------------------------------------------
const HOLIDAY_GAME = [
  {
    tag: "Sapin & neige",
    clue: "Un chalet enneigé, des guirlandes et une chanson de Noël sortie en 2019 : à quelle ère rattacher l'esprit « Christmas Tree Farm » ?",
    options: ["Lover", "Fearless", "1989", "reputation"],
    a: 0,
    why: "Christmas Tree Farm est parue pendant l'ère Lover (décembre 2019)."
  },
  {
    tag: "11 décembre",
    clue: "Une sortie surprise en plein hiver, à deux jours de son anniversaire, avec des manteaux en forêt.",
    options: ["folklore", "evermore", "Midnights", "Speak Now"],
    a: 1,
    why: "evermore est sortie le 11 décembre 2020, juste avant le 13 décembre."
  },
  {
    tag: "Minuit & réveillon",
    clue: "Treize comptes à rebours nocturnes et un duo hivernal intitulé Snow on the Beach.",
    options: ["Red", "TTPD", "Midnights", "Debut"],
    a: 2,
    why: "Snow on the Beach (avec Lana Del Rey) appartient à l'ère Midnights."
  },
  {
    tag: "Écharpe d'hiver",
    clue: "Le souvenir d'un pull ou d'une écharpe oubliée à la fin de l'année, devenu un classique des playlists d'hiver.",
    options: ["Red", "Lover", "Showgirl", "evermore"],
    a: 0,
    why: "All Too Well et son écharpe sont l'un des symboles les plus célèbres de Red."
  },
  {
    tag: "31 décembre",
    clue: "Dans New Year's Day, quel moment de la nuit du réveillon est célébré après la fête ?",
    options: ["Le feu d'artifice", "Balayer les éclats de verre au petit matin", "Le compte à rebours TV", "L'ouverture des cadeaux"],
    a: 1,
    why: "La chanson met en scène le lendemain matin du réveillon, quand tout le monde est parti."
  },
  {
    tag: "Bilan de tournée",
    clue: "En décembre 2024, quelle étape marque la clôture historique de l'Eras Tour ?",
    options: ["Londres", "Tokyo", "Vancouver", "Paris"],
    a: 2,
    why: "L'Eras Tour s'est achevé le 8 décembre 2024 à Vancouver."
  },
  {
    tag: "Série documentaire",
    clue: "En décembre 2025, quel rendez-vous prolonge l'esprit de fin d'année autour du final de la tournée ?",
    options: ["The End of an Era", "Miss Americana", "Folklore Sessions", "Speak Now Live"],
    a: 0,
    why: "The End of an Era a débuté en décembre 2025 sur Disney+."
  },
  {
    tag: "Rappel de fin d'année",
    clue: "Quelle réédition de 2026 ajoute quatre titres supplémentaires (Patient Zero, Cleveland!, Pink Clouding, Babylon) ?",
    options: ["Red TV", "The Encore", "Fearless TV", "1989 TV"],
    a: 1,
    why: "The Life of a Showgirl : The Encore est sortie le 25 septembre 2026."
  }
];

// --------------------------------------------------------------------------
// 4. KIOSQUE DE LIENS
//    statut : "officiel" | "documentaire" | "fan"
// --------------------------------------------------------------------------
const LINKS = [
  { title: "Site officiel de Taylor Swift", url: "https://www.taylorswift.com", kind: "Officiel", status: "officiel", note: "Actualités, tournées, contenu officiel." },
  { title: "Boutique officielle", url: "https://store.taylorswift.com", kind: "Boutique", status: "officiel", note: "Vinyles, CD et merchandising." },
  { title: "Chaîne YouTube officielle", url: "https://www.youtube.com/@TaylorSwift", kind: "Vidéo", status: "officiel", note: "Clips et vidéos officielles." },
  { title: "Taylor Swift sur Wikipédia", url: "https://fr.wikipedia.org/wiki/Taylor_Swift", kind: "Encyclopédie", status: "documentaire", note: "Biographie et discographie détaillées." },
  { title: "Discographie sur Wikipédia", url: "https://fr.wikipedia.org/wiki/Discographie_de_Taylor_Swift", kind: "Encyclopédie", status: "documentaire", note: "Dates de sortie et classements." },
  { title: "Genius (paroles annotées)", url: "https://genius.com/artists/Taylor-swift", kind: "Paroles", status: "documentaire", note: "Annotations et références." },
  { title: "Official Charts (Royaume-Uni)", url: "https://www.officialcharts.com/artist/5387/taylor-swift/", kind: "Classements", status: "documentaire", note: "Historique des classements britanniques." },
  { title: "NRJ - Taylor Swift (webradio)", url: "https://www.nrj.fr/webradios/mur-des-radios/nrj-taylor-swift", kind: "Radio", status: "documentaire", note: "Flux utilisé sur la page Radio." },
  { title: "Dépôt GitHub du projet", url: "https://github.com/evanber908/lecteur-cd", kind: "Projet", status: "fan", note: "Code source, signalement de bugs." }
];

// --------------------------------------------------------------------------
// 5. LIAISON ÈRE → ALBUM DU LECTEUR CD (ids utilisés dans script.js)
// --------------------------------------------------------------------------
const ERA_TO_ALBUM = {
  debut: "TaylorSwift",
  "fearless-tv": "Fearless",
  "red-tv": "Red",
  "speaknow-tv": "SpeakNow",
  "1989-tv": "1989",
  fearless: "Fearless",
  speaknow: "SpeakNow",
  red: "Red",
  "1989": "1989",
  reputation: "Reputation",
  lover: "Lover",
  folklore: "Folklore",
  evermore: "Evermore",
  midnights: "Midnights",
  ttpd: "The-Tortured-Poets-Department",
  showgirl: "The-Life-of-a-Showgirl",
  encore: "The-life-of-a-Showgirl-The-Encore"
};
