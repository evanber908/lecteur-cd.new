/* ==========================================================================
   ÉCOUTE TAYLOR - POP-UP « DATE DU JOUR » (java/popup.js)
   À l'ouverture du site, affiche les dates de data.js qui tombent aujourd'hui.
   Aperçu d'un autre jour : ajouter ?popup=07-03 (mois-jour) à l'adresse.
   ========================================================================== */
(function () {
  const SEEN_KEY = 'ecoute_taylor_popup_vu';
  const pad = (n) => String(n).padStart(2, '0');
  const preview = new URLSearchParams(location.search).get('popup');
  let shownDay = null;

  const readSeen = () => { try { return localStorage.getItem(SEEN_KEY); } catch (e) { return null; } };
  const writeSeen = (v) => { try { localStorage.setItem(SEEN_KEY, v); } catch (e) { /* ignoré */ } };
  const escapeHtml = (s) => String(s).replace(/[&<>"']/g, (c) => (
    { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]
  ));

  // index.html et radio.html ne chargent pas data.js : on le charge au besoin
  function withData(callback) {
    if (typeof NEWS !== 'undefined') return callback();
    const script = document.createElement('script');
    script.src = 'java/data.js';
    script.onload = callback;
    document.head.appendChild(script);
  }

  function itemsFor(monthDay, year) {
    const items = NEWS.filter((n) => n.date.slice(5) === monthDay && Number(n.date.slice(0, 4)) <= year);
    // Anniversaires d'albums absents de NEWS
    ERAS.forEach((era) => {
      if (era.release.slice(5) !== monthDay || Number(era.release.slice(0, 4)) > year) return;
      if (items.some((i) => i.date === era.release && i.era === era.id)) return;
      items.push({ date: era.release, era: era.id, title: `Sortie de ${era.title}`, text: era.tagline });
    });
    return items.sort((a, b) => b.date.localeCompare(a.date));
  }

  function addStyle() {
    if (document.getElementById('date-popup-style')) return;
    const style = document.createElement('style');
    style.id = 'date-popup-style';
    style.textContent = `
      .date-popup { position: fixed; inset: 0; z-index: 10000; display: flex; align-items: center; justify-content: center; padding: 16px; background: rgba(0,0,0,.7); }
      .date-popup-box { width: 100%; max-width: 440px; max-height: 85vh; overflow-y: auto; box-sizing: border-box; padding: 22px; border-radius: 14px; background: #181627; color: #f3f1fb; border: 1px solid #2f2b4a; box-shadow: 0 10px 30px rgba(0,0,0,.45); font-family: system-ui, sans-serif; text-align: left; }
      .date-popup-box h2 { margin: 0 0 14px; font-size: 20px; color: #fff; }
      .date-popup-item { display: flex; gap: 12px; margin-bottom: 14px; }
      .date-popup-item img { width: 64px; height: 64px; border-radius: 8px; object-fit: cover; flex: none; }
      .date-popup-item small { color: #b3aecb; }
      .date-popup-item h3 { margin: 2px 0 4px; font-size: 16px; color: #fff; }
      .date-popup-item p { margin: 0; font-size: 14px; line-height: 1.4; }
      .date-popup-box button { width: 100%; padding: 11px; border: 0; border-radius: 10px; background: #c58bff; color: #0c0b14; font-weight: 700; cursor: pointer; }`;
    document.head.appendChild(style);
  }

  function show() {
    const now = new Date();
    const today = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
    if (document.querySelector('.date-popup')) return;
    if (!preview && (readSeen() === today || shownDay === today)) return;

    const items = itemsFor(preview || today.slice(5), now.getFullYear());
    if (!items.length) return;
    shownDay = today;
    addStyle();

    const rows = items.map((item) => {
      const era = ERAS.find((e) => e.id === item.era);
      const [year, month, day] = item.date.split('-').map(Number);
      const date = new Date(year, month - 1, day).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });
      const age = now.getFullYear() - year;
      return `<div class="date-popup-item">
        ${era && era.cover ? `<img src="${escapeHtml(era.cover)}" alt="">` : ''}
        <div><small>${date}${age > 0 ? ` · il y a ${age} an${age > 1 ? 's' : ''}` : ''}</small>
        <h3>${escapeHtml(item.title)}</h3><p>${escapeHtml(item.text)}</p></div></div>`;
    }).join('');

    const overlay = document.createElement('div');
    overlay.className = 'date-popup';
    overlay.innerHTML = `<div class="date-popup-box" role="dialog" aria-modal="true" aria-labelledby="date-popup-title">
      <h2 id="date-popup-title">✨ ${preview ? 'Ce jour-là' : "Aujourd'hui"} chez Taylor</h2>${rows}
      <button type="button">Fermer</button></div>`;

    const onKey = (e) => { if (e.key === 'Escape') close(); };
    function close() {
      overlay.remove();
      document.removeEventListener('keydown', onKey);
      if (!preview) writeSeen(today);
    }
    overlay.addEventListener('click', (e) => { if (e.target === overlay) close(); });
    overlay.querySelector('button').addEventListener('click', close);
    document.addEventListener('keydown', onKey);
    document.body.appendChild(overlay);
    overlay.querySelector('button').focus();
  }

  const run = () => withData(show);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run);
  else run();
  // Appli restée ouverte : on revérifie quand elle revient au premier plan
  document.addEventListener('visibilitychange', () => { if (!document.hidden) run(); });
})();
