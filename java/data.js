/* ==========================================================================
   ÉCOUTE TAYLOR - DONNÉES PARTAGÉES (java/data.js)
   Tout le contenu éditorial vit ici : pas de base de données, pas de serveur.
   Pour ajouter une actu, un lien ou une question de quiz, modifiez ce fichier.
   ========================================================================== */

// --------------------------------------------------------------------------
// 1. LES ÈRES (chronologie + anecdotes + jeux)
// --------------------------------------------------------------------------
const ERAS = [
  {
    id: "debut", title: "Taylor Swift", short: "Debut", release: "2006-10-24",
    cover: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT-x0NlwFE0FWNT_mG33qgYvTbYPojvsuZplPk96X9C3Q&s=10",
    colors: { bg: "#0e2a24", accent: "#3fc3a0", ink: "#e8fff7" },
    tagline: "Une guitare, une adolescente et Nashville.",
    context: "Premier album, sorti quand Taylor avait 16 ans. Country sincère, écrit au plus près du quotidien d'une lycéenne.",
    moments: [
      "Album sorti le 24 octobre 2006.",
      "Premiers singles : Tim McGraw, puis Teardrops on My Guitar.",
      "Le début d'une relation très directe avec son public."
    ],
    anecdotes: [
      "Dans les livrets des premiers albums, des lettres en majuscules cachées dans les paroles forment des messages secrets.",
      "Le chiffre 13 commence déjà à apparaître : c'est son nombre fétiche (née un 13 décembre)."
    ]
  },
  {
    id: "fearless", title: "Fearless", short: "Fearless", release: "2008-11-11",
    cover: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRLzTIOV6nJwbsxhVVLc_gaYAwAwEEarS34VFr-2g6PZg&s=10",
    colors: { bg: "#2d2208", accent: "#e8c15a", ink: "#fff6dc" },
    tagline: "Robes dorées, contes de fées et premiers grands refrains.",
    context: "L'album qui la fait passer au rang de star avec Love Story et You Belong With Me.",
    moments: [
      "Sortie originale le 11 novembre 2008.",
      "Version Taylor's Version publiée le 9 avril 2021, avec des titres From the Vault.",
      "Premier Fearless Tour en 2009-2010."
    ],
    anecdotes: [
      "Fearless (Taylor's Version) enrichit l'album original de six titres 'From the Vault'.",
      "Le doré de la pochette réapparaît dans les clins d'œil visuels des ères suivantes."
    ]
  },
  {
    id: "speaknow", title: "Speak Now", short: "Speak Now", release: "2010-10-25",
    cover: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRI_DHIjsloyM10HKHQQNQAoIA4J_cf831rA4QQAiwP2A&s",
    colors: { bg: "#2a1140", accent: "#b57bee", ink: "#f5ebff" },
    tagline: "Robe violette, plume en main : tout est écrit par elle.",
    context: "Album entièrement écrit par Taylor seule, plus personnel et plus théâtral que les précédents.",
    moments: [
      "Sortie originale le 25 octobre 2010.",
      "Version Taylor's Version publiée le 7 juillet 2023.",
      "Des chansons-lettres : Dear John, Mean, Back to December."
    ],
    anecdotes: [
      "Les chansons s'adressent souvent directement à quelqu'un, comme des lettres ouvertes.",
      "Le violet de l'ère revient régulièrement dans les looks et les visuels."
    ]
  },
  {
    id: "red", title: "Red", short: "Red", release: "2012-10-22",
    cover: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQqJFFtXoomi_ZCLsmlHw0A6533zQyc1THOlroMCnP_sQ&s",
    colors: { bg: "#3a0c12", accent: "#e0364a", ink: "#ffe9ec" },
    tagline: "Écharpes, feuilles d'automne et émotions rouge vif.",
    context: "Album charnière entre country et pop, avec des collaborations variées et des chansons devenues cultes.",
    moments: [
      "Sortie originale le 22 octobre 2012.",
      "Version Taylor's Version publiée le 12 novembre 2021, avec All Too Well (10 Minute Version).",
      "Le morceau de 10 minutes a eu un court-métrage associé."
    ],
    anecdotes: [
      "L'écharpe rouge est devenue un symbole de l'ère et de All Too Well.",
      "La 5ᵉ piste d'un album est souvent la plus intime : c'est la 'track 5 tradition' des fans, qui commence à se dessiner ici avec All Too Well."
    ]
  },
  {
    id: "1989", title: "1989", short: "1989", release: "2014-10-27",
    cover: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT-ZfJN1Jps-05nwY1E2rHemrdMHPLYOQf-VbTEVtP0KA&s=10",
    colors: { bg: "#0f2a3f", accent: "#6cc4f0", ink: "#eaf8ff" },
    tagline: "Pop synthétique, mouettes et polaroïds.",
    context: "Passage assumé à la pop avec Max Martin et Shellback. Le titre est l'année de naissance de Taylor.",
    moments: [
      "Sortie originale le 27 octobre 2014.",
      "Version Taylor's Version publiée le 27 octobre 2023, avec des titres From the Vault.",
      "Singles majeurs : Shake It Off, Blank Space, Style, Bad Blood."
    ],
    anecdotes: [
      "1989 est son année de naissance : elle est née le 13 décembre 1989.",
      "Les mouettes et les polaroïds sont les motifs visuels de l'ère."
    ]
  },
  {
    id: "reputation", title: "reputation", short: "reputation", release: "2017-11-10",
    cover: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTge42Pfg5XFXXbNJv9Rpf-bmgpBMxcoFiGXn2Sq3tgjA&s=10",
    colors: { bg: "#0a0a0a", accent: "#9aa0a6", ink: "#f2f2f2" },
    tagline: "Serpents, noir et blanc, réinvention.",
    context: "Album plus sombre et électronique, venu après une période de forte pression médiatique.",
    moments: [
      "Sortie originale le 10 novembre 2017.",
      "Premier single : Look What You Made Me Do.",
      "Reputation Stadium Tour en 2018."
    ],
    anecdotes: [
      "Le serpent est l'emblème visuel de l'ère, jusque sur scène.",
      "Le livret et les visuels jouent sur des typographies de presse à scandale."
    ]
  },
  {
    id: "lover", title: "Lover", short: "Lover", release: "2019-08-23",
    cover: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTqS4K4pNb0uD_0CsOmaVpP05KJ0y0Ml21Y8Pq1vcdG1g&s=10",
    colors: { bg: "#3a1230", accent: "#ff7ac8", ink: "#fff0f9" },
    tagline: "Pastels, ciel rose et couleurs retrouvées.",
    context: "Album lumineux et très varié, de la pop sautillante aux ballades intimes.",
    moments: [
      "Sortie originale le 23 août 2019.",
      "Cruel Summer, simple album track à l'époque, devient un immense succès en 2023.",
      "La tournée prévue en 2020 est annulée par la pandémie."
    ],
    anecdotes: [
      "Les pastels rose et bleu du visuel servent de signature à toute l'ère.",
      "Cruel Summer en piste 2 : une fois de plus, la place des pistes est loin d'être un hasard pour les fans."
    ]
  },
  {
    id: "folklore", title: "folklore", short: "folklore", release: "2020-07-24",
    cover: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT_o6Vk1iHmGv5ULfC5RvSENjLdLlN9isI9Fo7P0kKO6A&s=10",
    colors: { bg: "#1d2327", accent: "#b9c2c7", ink: "#eef2f3" },
    tagline: "Forêt, cardigan et récits imaginaires.",
    context: "Album surprise de confinement, indie-folk, avec des histoires de personnages inventés.",
    moments: [
      "Annoncé et sorti le même jour : 24 juillet 2020.",
      "Collaborations avec Aaron Dessner et Bon Iver.",
      "Elle reçoit le Grammy de l'album de l'année pour cet album."
    ],
    anecdotes: [
      "cardigan, august et betty forment le 'triangle amoureux adolescent' vu sous trois points de vue.",
      "Le cardigan de la pochette est devenu un objet culte des fans."
    ]
  },
  {
    id: "evermore", title: "evermore", short: "evermore", release: "2020-12-11",
    cover: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRs829B8GwjLPkFBpPR6SprN6QhAObsZ7ybVZ4w5AOggA&s=10",
    colors: { bg: "#2b1a0f", accent: "#d08a4e", ink: "#fff1e3" },
    tagline: "Manteaux d'hiver, bois et sœur jumelle de folklore.",
    context: "Album 'sœur' de folklore, publié par surprise en décembre 2020, avec les mêmes complices.",
    moments: [
      "Sorti par surprise le 11 décembre 2020.",
      "Titres marquants : willow, champagne problems, no body, no crime.",
      "Collaborations avec HAIM et Bon Iver."
    ],
    anecdotes: [
      "folklore et evermore se répondent : mêmes atmosphères, saisons différentes.",
      "L'album sort deux jours avant son anniversaire, le 13 décembre."
    ]
  },
  {
    id: "midnights", title: "Midnights", short: "Midnights", release: "2022-10-21",
    cover: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRbftm-D0w1ZdzXvo40gOm5gsilbXSJVgLyykqqFQQKaA&s=10",
    colors: { bg: "#0f1030", accent: "#7f8cff", ink: "#eceeff" },
    tagline: "Treize nuits blanches, pour treize chansons.",
    context: "Concept album sur treize nuits sans sommeil de sa vie. Pop synthétique et confidences nocturnes.",
    moments: [
      "Sortie le 21 octobre 2022.",
      "Édition 3am avec sept titres supplémentaires.",
      "Anti-Hero devient un énorme succès mondial."
    ],
    anecdotes: [
      "Treize nuits, treize chansons dans l'édition standard : le 13 est partout.",
      "Mastermind, dernière piste de l'édition standard, est la treizième."
    ]
  },
  {
    id: "ttpd", title: "The Tortured Poets Department", short: "TTPD", release: "2024-04-19",
    cover: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQiVT7bjHriVgDbK_lXHgR7MEwqWiBL2ha8-HNeY2B3tw&s=10",
    colors: { bg: "#17140f", accent: "#d8cdb8", ink: "#f6f1e6" },
    tagline: "Machine à écrire, encre et poèmes.",
    context: "Album très écrit et sombre, annoncé aux Grammys 2024. Une 'Anthology' élargit le tout à 31 titres.",
    moments: [
      "Sortie le 19 avril 2024.",
      "Annoncé sur scène aux Grammy Awards en février 2024.",
      "Il sort avec 15 titres supplémentaires publiés deux heures après la première version."
    ],
    anecdotes: [
      "Le titre et l'univers visuel (machine à écrire, encre, papier) renvoient directement à l'écriture.",
      "Plusieurs fans ont relevé les références littéraires disséminées dans les titres."
    ]
  },
  {
    id: "showgirl", title: "The Life of a Showgirl", short: "Showgirl", release: "2025-10-03",
    cover: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR0jDSg1NvMW320Ma_jCwwNniKorfQb8eC0y9xtQL4Fdg&s=10",
    colors: { bg: "#3a1a05", accent: "#ff9b3d", ink: "#fff3e6" },
    tagline: "Paillettes, coulisses et rappels.",
    context: "12ᵉ album studio, pensé avec Max Martin et Shellback, inspiré de l'expérience de l'Eras Tour.",
    moments: [
      "Annoncé le 12 août 2025, sorti le 3 octobre 2025.",
      "Douze chansons au programme.",
      "Titre éponyme en duo avec Sabrina Carpenter."
    ],
    anecdotes: [
      "Un poème d'ouverture est glissé dans les éditions physiques.",
      "Les fans ont repéré des indices et anagrammes bien avant chaque annonce."
    ]
  },
  {
    id: "encore", title: "The Life of a Showgirl : The Encore", short: "The Encore", release: "2026-09-25",
    cover: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTGlyohCKLQNOPi37wNpWIaS920YWd9MdGQX8NZbtCZiQ&s=10",
    colors: { bg: "#2a0f2e", accent: "#f06bd0", ink: "#ffeefb" },
    tagline: "Le rappel : quatre nouvelles chansons.",
    context: "Édition étendue de Showgirl avec quatre nouveaux titres, écrits en Suède avec Max Martin et Shellback.",
    moments: [
      "Annoncée le 23 septembre 2026, publiée le 25 septembre 2026.",
      "Nouveaux titres : Patient Zero, Cleveland!, Pink Clouding et Babylon.",
      "L'album passe à 16 titres."
    ],
    anecdotes: [
      "Les fans avaient repéré un anagramme du mot 'encore' avant l'annonce.",
      "Cleveland! est la ville d'origine de Travis Kelce, selon la presse."
    ]
  }
];

// --------------------------------------------------------------------------
// 2. RADAR ACTUS & ANNIVERSAIRES
//    type : "sortie" | "evenement" | "anniversaire"
//    Les anniversaires d'albums sont calculés automatiquement à partir de ERAS.
//    Pour ajouter une actu, ajoutez simplement une ligne ci-dessous.
// --------------------------------------------------------------------------
const NEWS = [
  { date: "2026-09-25", type: "sortie", era: "encore", title: "The Life of a Showgirl : The Encore", text: "Édition étendue avec quatre nouveaux titres : Patient Zero, Cleveland!, Pink Clouding et Babylon." },
  { date: "2026-09-23", type: "evenement", era: "encore", title: "Annonce de The Encore", text: "Taylor annonce l'édition étendue deux jours avant sa sortie." },
  { date: "2025-10-03", type: "sortie", era: "showgirl", title: "Sortie de The Life of a Showgirl", text: "12ᵉ album studio de Taylor Swift." },
  { date: "2025-08-12", type: "evenement", era: "showgirl", title: "Annonce de The Life of a Showgirl", text: "L'album est dévoilé avant sa sortie en octobre." },
  { date: "2024-12-08", type: "evenement", era: "ttpd", title: "Fin de l'Eras Tour", text: "Dernier concert de l'Eras Tour à Vancouver." },
  { date: "2024-04-19", type: "sortie", era: "ttpd", title: "Sortie de The Tortured Poets Department", text: "Album de 16 titres, suivi de l'Anthology à 31 titres." },
  { date: "2024-02-04", type: "evenement", era: "ttpd", title: "Annonce aux Grammy Awards", text: "TTPD est annoncé sur scène lors de la cérémonie." },
  { date: "2023-10-27", type: "sortie", era: "1989", title: "1989 (Taylor's Version)", text: "Nouvelle version de l'album avec des titres From the Vault." },
  { date: "2023-10-13", type: "evenement", era: "midnights", title: "Sortie du film Eras Tour", text: "Le film de concert arrive dans les salles." },
  { date: "2023-07-07", type: "sortie", era: "speaknow", title: "Speak Now (Taylor's Version)", text: "Réenregistrement de l'album de 2010." },
  { date: "2023-03-17", type: "evenement", era: "midnights", title: "Début de l'Eras Tour", text: "Premier concert à Glendale, Arizona." },
  { date: "2021-11-12", type: "sortie", era: "red", title: "Red (Taylor's Version)", text: "Avec All Too Well (10 Minute Version)." },
  { date: "2017-11-10", type: "sortie", era: "reputation", title: "Sortie de Reputation", text: "Il s'écoule à 1,2 million d'exemplaires aux États-Unis lors de sa première semaine." },
  { date: "2014-10-27", type: "sortie", era: "1989", title: "Sortie de 1989", text: "1989 a marqué sa transition officielle vers la musique pop et dépassant 1,3 million de ventes dès sa première semaine."},
  { date: "2008-11-11", type: "sortie", era: "fearless", title: "Sortie de Fearless", text: "Sortie de son deuxième album, Fearless, porté par des titres emblématiques qui lui valent ses premiers Grammy Awards."},
  { date: "2006-10-24", type: "sortie", era: "debut", title: "Sortie de Taylor Swift", text: "Parution de son premier album éponyme, Taylor Swift, qui lance officiellement sa carrière dans la musique country."},
];

// --------------------------------------------------------------------------
// 3. QUIZ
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
