/* ==========================================================================
   MODULE 1 : CHRONOLOGIE (java/univers.js)
   ========================================================================== */
(function () {
  const timelineEl = document.getElementById('timeline');
  const panelEl = document.getElementById('era-panel');
  const randomBtn = document.getElementById('btn-random-era');
  if (!timelineEl || !panelEl) return;

  let currentIndex = 0;

  function renderTimeline() {
    timelineEl.innerHTML = ERAS.map((era, i) => `
      <button type="button" class="tl-node" data-index="${i}" aria-label="${esc(era.title)}">
        <span class="tl-dot" style="background-image:url('${era.cover}')"></span>
        <span class="tl-name">${esc(era.short)}</span>
        <span class="tl-year">${era.release.slice(0, 4)}</span>
      </button>
    `).join('');

    timelineEl.querySelectorAll('.tl-node').forEach((btn) => {
      btn.addEventListener('click', () => selectEra(Number(btn.dataset.index)));
    });
  }

  function selectEra(index) {
    currentIndex = Math.max(0, Math.min(ERAS.length - 1, index));
    const era = ERAS[currentIndex];
    store.set('et_era', era.id);
    applyEraTheme(era);

    timelineEl.querySelectorAll('.tl-node').forEach((n, i) => {
      n.classList.toggle('active', i === currentIndex);
    });
    const active = timelineEl.querySelector('.tl-node.active');
    if (active && active.scrollIntoView && window.innerWidth < 1100) {
      active.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }

    panelEl.innerHTML = `
      <img class="era-cover" src="${era.cover}" alt="Pochette de ${esc(era.title)}">
      <div>
        <span class="pill">${formatDateLong(era.release)}</span>
        <h2>${esc(era.title)}</h2>
        <p class="era-tagline">${esc(era.tagline)}</p>
        <p class="era-context">${esc(era.context)}</p>
        <div class="era-cols">
          <div>
            <h3>Moments clés</h3>
            <ul>${era.moments.map((m) => `<li>${esc(m)}</li>`).join('')}</ul>
          </div>
          <div>
            <h3>Anecdotes</h3>
            <ul>${era.anecdotes.map((m) => `<li>${esc(m)}</li>`).join('')}</ul>
          </div>
        </div>
        <div class="era-actions">
          <a class="btn" href="index.html?album=${encodeURIComponent(ERA_TO_ALBUM[era.id] || '')}">▶ Écouter dans le lecteur CD</a>
          <a class="btn ghost" href="liens.html?era=${encodeURIComponent(era.id)}">Ressources liées</a>
        </div>
      </div>
    `;
  }

  // Navigation clavier
  document.addEventListener('keydown', (e) => {
    if (e.target.matches('input, textarea, select')) return;
    if (e.key === 'ArrowRight') selectEra(currentIndex + 1);
    if (e.key === 'ArrowLeft') selectEra(currentIndex - 1);
  });

  if (randomBtn) {
    randomBtn.addEventListener('click', () => {
      selectEra(Math.floor(Math.random() * ERAS.length));
    });
  }

  renderTimeline();

  // Ère de départ : paramètre d'URL, sinon dernière visitée, sinon la plus récente
  const params = new URLSearchParams(location.search);
  const wanted = params.get('era') || store.get('et_era', null);
  const startIndex = ERAS.findIndex((e) => e.id === wanted);
  selectEra(startIndex >= 0 ? startIndex : ERAS.length - 1);
})();
