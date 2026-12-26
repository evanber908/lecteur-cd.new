# [🎵 Écoute Taylor](https://evanber908.github.io/lecteur-cd/)

Une application web immersive et **Progressive Web App (PWA)** dédiée à l'univers de **Taylor Swift** : lecteur de platine vinyle, web radio 24/7, chronologie des ères, radar d'actus, jeux et kiosque de liens.

> ✨ **Version 2 – "Nuit de concert"** : nouveau visuel sombre à accent dynamique, navigation commune à toutes les pages et quatre nouveaux modules pour mieux découvrir l'univers de Taylor Swift. Toujours **100 % statique** : compatible GitHub Pages, **aucune base de données, aucun PHP, aucun serveur**.

![Aperçu du site](./img/screenshot.png)
![20 years of Taylor Swift](./img/reduit_20years-of-taylor-swift.png)
---

## 🚀 Lancement rapide

> [!IMPORTANT]
> Le site doit être exécuté via un **serveur web local** (et non en ouvrant directement les fichiers avec `file://`) pour que le Service Worker et les fonctionnalités PWA fonctionnent correctement.

Utilisez par exemple l'extension **Live Server** de VS Code, ou :

```bash
npx serve .
```

Puis ouvrez [http://localhost:3000](http://localhost:3000) dans votre navigateur.

---

## 🆕 Nouveautés de la version 2

| Page | Module | Ce que voit le visiteur |
|---|---|---|
| `univers.html` | **Chronologie** | Une frise interactive des 13 ères (de *Taylor Swift* à *The Life of a Showgirl : The Encore*). Chaque ère change l'ambiance de la page et affiche contexte, moments clés et clins d'œil. |
| `actus.html` | **Radar actus & anniversaires** | Un fil « quoi de neuf » avec filtres (type, ère), prochain rendez-vous, anniversaires calculés automatiquement et archives. |
| `jeux.html` | **Jeux & créations Swiftie** |Un jeu du moment est disponible, en lien avec la saison... Quiz, association pochette ↔ album, atelier de friendship bracelets (export PNG) et classement personnel des albums. |
| `liens.html` | **Kiosque de liens** | Liens triés par statut (Officiel / Documentaire / Projet de fan), raccourcis liés à un album et rappel du statut du site. |
| `java/script.js` | **notification nouvelle version** | Désormais, lors d'une nouvelle version, il suffit de noter le n° de la version dans **const CURRENT_APP_VERSION = '2.0'**, une notification apparaitra et proposera d'ouvrir `nouveautes.html` qui sera rempli avec les nouveautés. |
| `java/popup.js` | **notification date importatnte** | quand on ouvre le site un jour anniversaire d'une date de data.js, il affiche la pochette, le titre, le texte et le nombre d'années écoulées. Il apparaît jusqu'à ce qu'on le ferme, puis plus de la journée. |

Les pages `index.html` (lecteur CD) et `radio.html` (web radio) sont conservées, avec la nouvelle navigation et le nouveau style. La page `nouveautes.html` a été créée pour présenter les mises à jour.
---

## ✨ Fonctionnalités

### 🗝️ Chronologie (`univers.html`)

- **Frise interactive** : 13 ères, de 2006 à 2026, navigables à la souris, au tactile ou avec les flèches ← → du clavier.
- **Ambiance par ère** : la couleur d'accent et le fond de la page s'adaptent à l'album sélectionné.
- **Fiche d'ère** : date de sortie, accroche, contexte, moments clés, références et clins d'œil.
- **Liens vers le lecteur** : « ▶ Écouter dans le lecteur CD » ouvre `index.html?album=…` directement sur la liste de pistes de l'album ; « Ressources liées » ouvre le kiosque.
- **Ère au hasard**

### 📡 Radar actus & anniversaires (`actus.html`)

- **Fil « À venir »** (12 prochaines échéances) et **archives** repliables pour les dates passées.
- **Filtres simples** : Tout / Sorties / Événements / Anniversaires, plus un filtre par ère.
- **Bandeau du jour** : met en avant l'événement du jour et le prochain rendez-vous (décompte en jours).
- **Anniversaires automatiques** : calculés à partir des dates de sortie de chaque album et de l'anniversaire de Taylor (13 décembre) : aucune mise à jour manuelle n'est nécessaire.
- **Sans serveur** : les actus sont une simple liste dans `java/data.js` (voir *Ajouter du contenu*).
- **Notification** : affichée lors de l'ouverture de l'appli le jour concerné.

### 🎮 Jeux & créations Swiftie (`jeux.html`)

- **jeu du moment** : Jeu en lien avec la saison qui change régulièrement.
- **Quiz** : 8 questions mélangées, explication après chaque réponse, meilleur score mémorisé.
- **Association d'ères** : relier 6 pochettes tirées au hasard à leur album, avec compteur d'erreurs et record.
- **Atelier friendship bracelets** : perles de couleur (palette tirée des ères), perles-lettres pour écrire un mot, préréglages inspirés d'une ère, **export en image PNG**.
- **Classement personnel** : classez les albums avec les flèches ↑ ↓, **copiez le classement** en texte pour le partager.
- Tout est enregistré **uniquement dans le navigateur** (`localStorage`).

### 🗞️ Kiosque de liens (`liens.html`)

- **Statuts clairs** : `Officiel`, `Documentaire`, `Projet de fan`.
- **Filtre par statut** et **raccourcis par album** (lecteur CD, fiche d'ère, recherche Wikipédia / Genius).
- **Encart de transparence** : projet de fan non lucratif, droits réservés aux ayants droit.
- Liens externes ouverts avec `rel="noopener noreferrer"`.

### 🔍 Recherche instantanée (`index.html`)

- **Barre de recherche en temps réel** de n'importe quelle chanson, sans ouvrir les albums un par un.
- **Tolérance aux accents et à la casse**.
- **Vinyles jouables directement** depuis les résultats (clic ou glisser-déposer).
- **Raccourci Échap / Bouton ✕** pour effacer la recherche.

### 🎛️ Lecteur Platine Vinyle (`index.html`)

- **Platine animée** : le vinyle tourne et le bras de lecture se positionne ; la pochette s'affiche au centre du disque.
- **Glisser-déposer** (PC) et **clic / tap** (mobile et PC).
- **Commandes** : ▶ Play, ⏸ Pause et ⏏ Éjecter le CD.
- **Bandeau d'information** : titre de la chanson et album en cours.
- **Lien direct vers un album** : `index.html?album=<id>` (ex. `?album=Midnights`).

### 📀 Rack de Vinyles & Albums

- **10 chansons les plus écoutées** : calculées à partir de l'historique de lectures (`localStorage`), en accordéon sur mobile.
- **Grille des albums** et **liste des pistes** avec bouton « ← Retour aux albums ».
- **Albums disponibles** (du plus récent au plus ancien) : The Life of a Showgirl : The Encore, The Life of a Showgirl, The Tortured Poets Department, Midnights, Evermore, Folklore, Lover, Reputation, 1989 (Taylor's Version), Red (Taylor's Version), Speak Now (Taylor's Version), Fearless (Taylor's Version), Taylor Swift.

### 📻 Web Radio Swiftie FM (`radio.html`)

- **Flux audio en direct 24/7** de la radio NRJ Taylor Swift (103.9 MHz).
- **Titre en cours** (titre, artiste, pochette) via un proxy Cloudflare Workers, avec **playlist de secours** en cas de problème réseau.
- **Cadran de fréquence animé**, **haut-parleur animé** avec notes flottantes, **bouton rotatif et glissière de volume** synchronisés.

### 🔔 Intégration Media Session API

- Métadonnées système (titre, artiste, album, pochette) et contrôle de la lecture depuis l'écran de verrouillage / le volet de notifications, pour le lecteur CD et la web radio.

### 📱 Progressive Web App (PWA)

- **Installation** sur mobile et bureau.
- **Service Worker** (`sw.js`, cache `ecoute-taylor-v2`) : toutes les pages et scripts sont mis en cache ; les pages et `data.js` sont servis **réseau d'abord** (contenu à jour), le reste **cache d'abord**.
- **Manifeste** (`manifest.json`) avec icônes 192×192 et 512×512 et thème sombre.

### 🪟 Fenêtre Modale

- Mentions légales, politique de confidentialité (mise à jour : elle mentionne désormais le stockage local) et contact, accessibles depuis le pied de page de **toutes** les pages. Fermeture avec ✕, un clic en dehors ou la touche Échap.

---

## ✏️ Ajouter du contenu (sans base de données)

Tout le contenu éditorial des nouveaux modules est dans **`java/data.js`** :

| Constante | Rôle |
|---|---|
| `ERAS` | Les ères : dates, pochette, couleurs, contexte, moments clés, easter eggs. Alimente la frise, les jeux et les anniversaires. |
| `NEWS` | Actus et événements du radar. Ajoutez une ligne `{ date: "AAAA-MM-JJ", type: "sortie" \| "evenement", era: "id", title, text }`. |
| `QUIZ` | Questions du quiz : `q`, `options`, `a` (index de la bonne réponse), `why`. |
| `LINKS` | Liens du kiosque, avec `status` : `officiel`, `documentaire` ou `fan`. |
| `ERA_TO_ALBUM` | Correspondance ère → identifiant d'album du lecteur CD (`java/script.js`). |

Il suffit de modifier le fichier, de commiter et de pousser : GitHub Pages republie le site.
Pensez à incrémenter `CACHE_NAME` dans `sw.js` si vous changez des fichiers statiques.

> ℹ️ Les dates et faits de `data.js` sont une base à relire et compléter

---

## 📂 Structure du projet

```text
lecteur-cd/
├── img/
│   ├── 20years-of-taylor-swift.png           # Image "20 Years" (en-tête, filigrane)
│   ├── favicon.svg                           # Icône du site (onglet navigateur)
│   ├── icon-192_20years-of-taylor-swift.png  # Icône PWA 192×192
│   ├── icon-512_20years-of-taylor-swift.png  # Icône PWA 512×512
│   ├── reduit_20years-of-taylor-swift.png    # Image réduite pour le README
│   └── screenshot.png                        # Aperçu du site pour le README
├── img attente/                              # Anciennes icônes (archivées)
├── java/
│   ├── popup.js                              #NOUVEAU : popup lors d'une date importante
│   ├── script.js                             # Lecteur CD, albums, top titres, recherche
│   ├── radio.js                              # Web radio et Media Session
│   ├── data.js                               # NOUVEAU : ères, actus, quiz, liens
│   ├── common.js                             # NOUVEAU : modale, localStorage, thème d'ère
│   ├── univers.js                            # NOUVEAU : chronologie & easter eggs
│   ├── actus.js                              # NOUVEAU : radar actus & anniversaires
│   ├── jeux.js                               # NOUVEAU : quiz, association, bracelets, classement
│   └── liens.js                              # NOUVEAU : kiosque de liens
├── index.html                                # Lecteur Platine Vinyle
├── radio.html                                # Web Radio en direct
├── univers.html                              # NOUVEAU : Chronologie & Easter Eggs
├── actus.html                                # NOUVEAU : Radar actus & anniversaires
├── jeux.html                                 # NOUVEAU : Jeux & créations
├── liens.html                                # NOUVEAU : Kiosque de liens
├── style.css                                 # Styles globaux (thème "Nuit de concert")
├── manifest.json                             # Configuration PWA
├── sw.js                                     # Service Worker
└── README.md                                 # Ce fichier
```

---

## 🛠️ Technologies utilisées

| Technologie | Usage |
|---|---|
| **HTML5 & CSS3** | Structure sémantique, variables CSS, thème dynamique par ère |
| **JavaScript (Vanilla)** | Lecteur, radio, frise, radar, jeux, kiosque |
| **YouTube IFrame API** | Lecture des clips et pistes |
| **Media Session API** | Écran de verrouillage et notifications |
| **Web Audio (HTML5 `<audio>`)** | Flux audio de la radio |
| **Canvas 2D** | Export PNG des bracelets |
| **Cloudflare Workers** | Proxy des métadonnées NRJ en direct |
| **localStorage** | Top titres, scores, easter eggs trouvés, bracelet, classement |
| **PWA (Manifeste + Service Worker)** | Installation sur l'appareil, mode hors-ligne partiel |
| **Google Fonts** | Police VT323 (bandeau du lecteur) |

> Aucune base de données ni PHP : tout tourne dans le navigateur, hébergé sur GitHub Pages.

---

## 🗑️ Réinitialiser les données locales

Les données sont dans le `localStorage` du navigateur. Pour tout remettre à zéro :

1. Ouvrez le site et appuyez sur **F12** (ou clic droit → *Inspecter*).
2. Onglet **Application** (Chrome/Brave) ou **Stockage** (Firefox) → **Local Storage** → adresse du site.
3. Supprimez les clés ou exécutez `localStorage.clear()` dans la console, puis actualisez (F5).

| Clé | Contenu |
|---|---|
| `taylorAlbums` | Compteurs de lectures (top 10) |
| `et_eggs_found` | Easter eggs trouvés |
| `et_era` | Dernière ère visitée |
| `et_quiz_best` / `et_match_best` | Meilleurs scores |
| `et_bracelet` | Bracelet en cours |
| `et_rank` | Classement personnel |

---

## 🔮 Améliorations futures

- [ ] Ajouter de nouveaux albums et clips vidéo.
- [ ] Intégrer un système de favoris ou de playlist personnalisée.
- [ ] Étoffer les questions du quiz et les actus.
- [ ] Mode « partage » du classement sous forme d'image.
- [x] Afficher les titres les plus écoutés sur le site.
- [x] Chronologie interactive et easter eggs.
- [x] Radar actus & anniversaires.
- [x] Jeux & créations Swiftie.
- [x] Kiosque de liens.

---

## 👤 Auteur

**evanber908** — Création et développement — [Profil GitHub](https://github.com/evanber908)

---

## 📜 Crédits & Mentions légales

Projet personnel de fan, **sans but lucratif**, non affilié à Taylor Swift ni à ses représentants. Les contenus musicaux, pochettes d'albums et visuels appartiennent exclusivement à **Taylor Swift** et à ses ayants droit (Universal Music Group / TAS Rights Management).

- Vidéos intégrées via l'**API YouTube** (Google LLC).
- Flux radio fourni par **NRJ — Taylor Swift** (`streaming.nrjaudio.fm`).
