/* ==========================================================================
   MODULE 2 : RADAR ACTUS & ANNIVERSAIRES (java/actus.js)
   Les actus viennent de data.js (NEWS). Les anniversaires sont calculés
   automatiquement à partir des dates de sortie des albums.
   ========================================================================== */
(function () {
  const todayEl = document.getElementById('today-strip');
  const feedEl = document.getElementById('feed');
  const archiveEl = document.getElementById('feed-archive');
  const archiveBtn = document.getElementById('btn-archive');
  const typeChips = document.getElementById('type-filters');
  const eraSelect = document.getElementById('era-filter');
  if (!feedEl || !archiveEl) return;

  const TYPE_LABELS = { sortie: 'Sortie', evenement: 'Événement', anniversaire: 'Anniversaire' };

  const now = new Date();
  const pad = (n) => String(n).padStart(2, '0');
  const todayIso = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
  const eraById = Object.fromEntries(ERAS.map((e) => [e.id, e]));

  // --- Construction de la liste complète ---
  function buildItems() {
    const items = NEWS.map((n) => ({ ...n }));
    const year = now.getFullYear();

    ERAS.forEach((era) => {
      const [ry, rm, rd] = era.release.split('-').map(Number);
      [year, year + 1].forEach((y) => {
        const years = y - ry;
        if (years <= 0) return;
        const date = `${y}-${pad(rm)}-${pad(rd)}`;
        // Cette année : on garde tout (passé = archives). L'an prochain : uniquement le futur.
        items.push({
          date, type: 'anniversaire', era: era.id,
          title: `${years} an${years > 1 ? 's' : ''} de ${era.title}`,
          text: `L'album est sorti le ${formatDateLong(era.release)}.`,
          auto: true
        });
      });
    });

    // Anniversaire de Taylor : 13 décembre 1989
    [year, year + 1].forEach((y) => {
      items.push({
        date: `${y}-12-13`, type: 'anniversaire', era: '1989',
        title: `Anniversaire de Taylor Swift (${y - 1989} ans)`,
        text: 'Née le 13 décembre 1989 : son nombre fétiche.',
        auto: true
      });
    });

    return items;
  }

  const allItems = buildItems();

  // --- Filtres ---
  let typeFilter = 'tout';
  let eraFilter = 'toutes';
  let archivesOpen = false;

  function matches(item) {
    if (typeFilter !== 'tout' && item.type !== typeFilter) return false;
    if (eraFilter !== 'toutes' && item.era !== eraFilter) return false;
    return true;
  }

  function daysUntil(iso) {
    const ms = parseDate(iso) - parseDate(todayIso);
    return Math.round(ms / 86400000);
  }

  function itemHtml(item) {
    const d = parseDate(item.date);
    const era = eraById[item.era];
    const delta = daysUntil(item.date);
    let when = '';
    if (delta === 0) when = "Aujourd'hui";
    else if (delta > 0) when = `Dans ${delta} jour${delta > 1 ? 's' : ''}`;
    else when = `Il y a ${-delta} jour${-delta > 1 ? 's' : ''}`;

    return `
      <article class="card feed-item">
        <div class="feed-date"><b>${d.getDate()}</b><span>${MONTHS_FR[d.getMonth()]} ${d.getFullYear()}</span></div>
        <div class="feed-body">
          <div class="feed-meta">
            <span class="pill">${TYPE_LABELS[item.type] || item.type}</span>
            ${era ? `<span>${esc(era.short)}</span>` : ''}
            <span>${when}</span>
          </div>
          <h3>${esc(item.title)}</h3>
          <p>${esc(item.text)}</p>
        </div>
      </article>`;
  }

  function render() {
    const filtered = allItems.filter(matches);
    const upcoming = filtered.filter((i) => i.date >= todayIso).sort((a, b) => a.date.localeCompare(b.date));
    const past = filtered.filter((i) => i.date < todayIso).sort((a, b) => b.date.localeCompare(a.date));

    // À venir : on limite aux 12 prochaines échéances pour rester lisible
    const upcomingShown = upcoming.slice(0, 12);
    feedEl.innerHTML = upcomingShown.length
      ? upcomingShown.map(itemHtml).join('')
      : '<p class="feed-empty">Rien à venir avec ces filtres. Ouvrez les archives pour voir le passé.</p>';

    archiveBtn.textContent = archivesOpen ? `Masquer les archives (${past.length})` : `Voir les archives (${past.length})`;
    archiveEl.hidden = !archivesOpen;
    archiveEl.innerHTML = archivesOpen
      ? (past.length ? past.map(itemHtml).join('') : '<p class="feed-empty">Aucune archive pour ces filtres.</p>')
      : '';
  }

  // --- Bandeau "aujourd'hui / prochain rendez-vous" ---
  function renderToday() {
    const todayItems = allItems.filter((i) => i.date === todayIso);
    const nextItem = allItems
      .filter((i) => i.date > todayIso)
      .sort((a, b) => a.date.localeCompare(b.date))[0];

    const cards = [];
    todayItems.forEach((i) => {
      const era = eraById[i.era];
      cards.push(`<div class="card today-card">
        ${era ? `<img src="${era.cover}" alt="">` : ''}
        <div><b>Aujourd'hui</b><p>${esc(i.title)}</p></div></div>`);
    });
    if (nextItem) {
      const era = eraById[nextItem.era];
      const n = daysUntil(nextItem.date);
      cards.push(`<div class="card today-card">
        ${era ? `<img src="${era.cover}" alt="">` : ''}
        <div><b>Prochain rendez-vous</b><p>${esc(nextItem.title)} — dans ${n} jour${n > 1 ? 's' : ''} (${formatDateLong(nextItem.date)})</p></div></div>`);
    }
    todayEl.innerHTML = cards.join('');
  }

  // --- Événements UI ---
  eraSelect.innerHTML = '<option value="toutes">Toutes les ères</option>' +
    ERAS.map((e) => `<option value="${e.id}">${esc(e.short)}</option>`).join('');
  eraSelect.addEventListener('change', () => { eraFilter = eraSelect.value; render(); });

  typeChips.querySelectorAll('.chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      typeChips.querySelectorAll('.chip').forEach((c) => c.classList.remove('active'));
      chip.classList.add('active');
      typeFilter = chip.dataset.type;
      render();
    });
  });

  archiveBtn.addEventListener('click', () => { archivesOpen = !archivesOpen; render(); });

  renderToday();
  render();
})();
