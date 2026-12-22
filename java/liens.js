/* ==========================================================================
   MODULE 4 : KIOSQUE DE LIENS (java/liens.js)
   ========================================================================== */
(function () {
  const grid = document.getElementById('kiosk-grid');
  const chips = document.getElementById('status-filters');
  const eraSelect = document.getElementById('kiosk-era');
  const shortcuts = document.getElementById('kiosk-shortcuts');
  if (!grid) return;

  const STATUS_LABELS = { officiel: 'Officiel', documentaire: 'Documentaire', fan: 'Projet de fan' };
  let statusFilter = 'tous';

  function domain(url) {
    try { return new URL(url).hostname.replace(/^www\./, ''); } catch (e) { return ''; }
  }

  function renderGrid() {
    const list = LINKS.filter((l) => statusFilter === 'tous' || l.status === statusFilter);
    grid.innerHTML = list.map((l) => `
      <a class="card kiosk-card" href="${esc(l.url)}" target="_blank" rel="noopener noreferrer">
        <div class="kiosk-top">
          <span class="pill status-${l.status}">${STATUS_LABELS[l.status] || l.status}</span>
          <span class="muted">${esc(l.kind)}</span>
        </div>
        <h3>${esc(l.title)}</h3>
        <p>${esc(l.note)}</p>
        <span class="kiosk-domain">${esc(domain(l.url))} ↗</span>
      </a>
    `).join('') || '<p class="feed-empty">Aucun lien pour ce filtre.</p>';
  }

  function renderShortcuts() {
    const era = ERAS.find((e) => e.id === eraSelect.value);
    if (!era) { shortcuts.innerHTML = ''; return; }
    const q = encodeURIComponent(`${era.title} Taylor Swift`);
    const album = ERA_TO_ALBUM[era.id] || '';
    shortcuts.innerHTML = `
      <div class="card today-card">
        <img src="${era.cover}" alt="">
        <div>
          <b>${esc(era.title)}</b>
          <p>
            <a href="index.html?album=${encodeURIComponent(album)}">▶ Écouter dans le lecteur CD</a> ·
            <a href="univers.html?era=${encodeURIComponent(era.id)}">Voir l'ère</a> ·
            <a href="https://fr.wikipedia.org/w/index.php?search=${q}" target="_blank" rel="noopener noreferrer">Wikipédia ↗</a> ·
            <a href="https://genius.com/search?q=${q}" target="_blank" rel="noopener noreferrer">Genius ↗</a>
          </p>
        </div>
      </div>`;
  }

  chips.querySelectorAll('.chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      chips.querySelectorAll('.chip').forEach((c) => c.classList.remove('active'));
      chip.classList.add('active');
      statusFilter = chip.dataset.status;
      renderGrid();
    });
  });

  eraSelect.innerHTML = '<option value="">Raccourcis liés à un album…</option>' +
    ERAS.map((e) => `<option value="${e.id}">${esc(e.title)}</option>`).join('');
  eraSelect.addEventListener('change', renderShortcuts);

  const wanted = new URLSearchParams(location.search).get('era');
  if (wanted && ERAS.some((e) => e.id === wanted)) eraSelect.value = wanted;

  renderGrid();
  renderShortcuts();
})();
