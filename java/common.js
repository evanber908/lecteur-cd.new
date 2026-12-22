/* ==========================================================================
   ÉCOUTE TAYLOR - OUTILS COMMUNS aux nouvelles pages (java/common.js)
   Service Worker, modale légale, helpers localStorage et thème d'ère.
   (index.html et radio.html gardent leur propre logique : script.js / radio.js)
   ========================================================================== */

if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('./sw.js')
    .catch((err) => console.error('Erreur Service Worker :', err));
}

// --- localStorage sécurisé (navigation privée, quota, etc.) ---
const store = {
  get(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw === null ? fallback : JSON.parse(raw);
    } catch (e) { return fallback; }
  },
  set(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* ignoré */ }
  }
};

// --- Échappement HTML pour tout texte injecté ---
function esc(str) {
  return String(str).replace(/[&<>"']/g, (c) => (
    { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]
  ));
}

// --- Dates ---
const MONTHS_FR = ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'];
function parseDate(iso) {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, m - 1, d);
}
function formatDateLong(iso) {
  const d = parseDate(iso);
  return `${d.getDate()} ${MONTHS_FR[d.getMonth()]} ${d.getFullYear()}`;
}

// --- Thème d'ère : colore la page selon l'album choisi ---
function applyEraTheme(era) {
  const root = document.documentElement;
  if (!era) {
    document.body.removeAttribute('data-era');
    root.style.removeProperty('--accent');
    root.style.removeProperty('--era-bg');
    return;
  }
  document.body.setAttribute('data-era', era.id);
  root.style.setProperty('--accent', era.colors.accent);
  root.style.setProperty('--era-bg', era.colors.bg);
}

// --- Modale (Mentions légales / Confidentialité / Contact) ---
const legalContent = {
  mentions: `
    <h2>Mentions légales</h2>
    <h3>1. Éditeur du site</h3>
    <p>Le site <strong>Écoute Taylor</strong> est un projet personnel sans but lucratif édité par un particulier.</p>
    <p><strong>Directeur de la publication :</strong> evanber908</p>
    <p><strong>Contact :</strong> evanber.pro@gmail.com</p>
    <h3>2. Hébergement</h3>
    <p>Le site est hébergé par :<br>
    <strong>GitHub, Inc.</strong><br>
    88 Colin P Kelly Jr St, San Francisco, CA 94107, États-Unis<br>
    Website : <a href="https://pages.github.com" target="_blank" rel="noopener">pages.github.com</a></p>
    <h3>3. Propriété intellectuelle</h3>
    <p>Les contenus vidéo et audio intégrés au lecteur proviennent de la plateforme YouTube via son API officielle. Les droits d'auteur restent la propriété exclusive de leurs ayants droit respectifs. Projet de fan : il n'est ni affilié ni approuvé par Taylor Swift ou ses représentants.</p>
  `,
  privacy: `
    <h2>Politique de confidentialité</h2>
    <h3>1. Collecte des données</h3>
    <p>Le site <strong>Écoute Taylor</strong> ne collecte, ne stocke et ne traite aucune donnée personnelle sur un serveur.</p>
    <h3>2. Stockage local</h3>
    <p>Certaines fonctions (top des titres écoutés, scores du quiz, easter eggs trouvés, bracelet, classement) enregistrent des données <strong>uniquement dans votre navigateur</strong> (localStorage). Elles ne sont jamais envoyées ailleurs et vous pouvez les effacer à tout moment.</p>
    <h3>3. Cookies et lecteurs tiers</h3>
    <p>Ce site intègre l'API du lecteur vidéo YouTube (Google LLC). L'utilisation de ce lecteur peut entraîner le dépôt de cookies de mesure d'audience par YouTube.</p>
    <p>Pour en savoir plus, consultez la <a href="https://policies.google.com/privacy" target="_blank" rel="noopener">Politique de confidentialité de Google</a>.</p>
  `,
  contact: `
    <h2>Contact & Support</h2>
    <p>Pour toute question ou signalement de bug concernant le projet Écoute Taylor :</p>
    <p>📧 <strong>Email :</strong> <a href="mailto:evanber.pro@gmail.com">evanber.pro@gmail.com</a></p>
    <p>🐙 <strong>GitHub :</strong> Ouvrir un ticket sur le <a href="https://github.com/evanber908/lecteur-cd/issues" target="_blank" rel="noopener">dépôt GitHub de Écoute Taylor</a></p>
  `
};

function setupCommonModal() {
  const modal = document.getElementById('modal-container');
  const modalText = document.getElementById('modal-text');
  const modalClose = document.getElementById('modal-close');
  if (!modal || !modalText) return;

  const open = (content) => { modalText.innerHTML = content; modal.style.display = 'flex'; };
  const bind = (id, key) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('click', (e) => { e.preventDefault(); open(legalContent[key]); });
  };
  bind('link-mentions', 'mentions');
  bind('link-privacy', 'privacy');
  bind('link-contact', 'contact');

  if (modalClose) modalClose.addEventListener('click', () => { modal.style.display = 'none'; });
  window.addEventListener('click', (e) => { if (e.target === modal) modal.style.display = 'none'; });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') modal.style.display = 'none'; });
}

document.addEventListener('DOMContentLoaded', setupCommonModal);
