/* ==========================================================================
   MODULE 3 : JEUX & CRÉATIONS SWIFTIE (java/jeux.js)
   Tout reste dans le navigateur : localStorage, aucun envoi de données.
   ========================================================================== */
(function () {
  const tabs = document.querySelectorAll('[data-game-tab]');
  const panels = document.querySelectorAll('.game-panel');
  if (!tabs.length) return;

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  // ---------- Onglets ----------
  function showTab(name) {
    tabs.forEach((t) => t.classList.toggle('active', t.dataset.gameTab === name));
    panels.forEach((p) => p.classList.toggle('active', p.id === `game-${name}`));
    try { history.replaceState(null, '', `#${name}`); } catch (e) { /* ignoré */ }
  }
  tabs.forEach((t) => t.addEventListener('click', () => showTab(t.dataset.gameTab)));
  const hash = location.hash.replace('#', '');
  if (['holiday', 'quiz', 'match', 'bracelet', 'rank'].includes(hash)) showTab(hash);

  // ======================================================================
  // 1. QUIZ
  // ======================================================================
  const quizBox = document.getElementById('quiz-box');
  const BEST_KEY = 'et_quiz_best';

  let quizOrder = [];
  let quizIndex = 0;
  let quizScore = 0;

  function startQuiz() {
    quizOrder = shuffle(QUIZ);
    quizIndex = 0;
    quizScore = 0;
    renderQuestion();
  }

  function renderQuestion() {
    const item = quizOrder[quizIndex];
    quizBox.innerHTML = `
      <div class="quiz-progress">Question ${quizIndex + 1} / ${quizOrder.length} — Score : ${quizScore}</div>
      <h3 class="quiz-q">${esc(item.q)}</h3>
      <div class="quiz-options">
        ${item.options.map((o, i) => `<button type="button" class="quiz-opt" data-i="${i}">${esc(o)}</button>`).join('')}
      </div>
      <p class="quiz-feedback" id="quiz-feedback"></p>
    `;
    quizBox.querySelectorAll('.quiz-opt').forEach((btn) => {
      btn.addEventListener('click', () => answer(Number(btn.dataset.i)));
    });
  }

  function answer(choice) {
    const item = quizOrder[quizIndex];
    const buttons = quizBox.querySelectorAll('.quiz-opt');
    buttons.forEach((b, i) => {
      b.disabled = true;
      if (i === item.a) b.classList.add('right');
      else if (i === choice) b.classList.add('wrong');
    });
    const good = choice === item.a;
    if (good) quizScore++;
    const fb = document.getElementById('quiz-feedback');
    fb.innerHTML = `${good ? '✅ Bravo !' : '❌ Raté.'} ${esc(item.why)}
      <br><button type="button" class="btn" id="quiz-next" style="margin-top:12px">
      ${quizIndex + 1 < quizOrder.length ? 'Question suivante →' : 'Voir mon score'}</button>`;
    document.getElementById('quiz-next').addEventListener('click', () => {
      quizIndex++;
      if (quizIndex < quizOrder.length) renderQuestion(); else endQuiz();
    });
  }

  function endQuiz() {
    const best = store.get(BEST_KEY, 0);
    const isBest = quizScore > best;
    if (isBest) store.set(BEST_KEY, quizScore);
    const total = quizOrder.length;
    let msg = 'Continuez à explorer les ères !';
    if (quizScore === total) msg = 'Parfait : vous êtes une vraie Swiftie.';
    else if (quizScore >= total * 0.7) msg = 'Très bien joué !';
    quizBox.innerHTML = `
      <h3 class="quiz-q">Terminé !</h3>
      <p class="score-line">Votre score : <b>${quizScore} / ${total}</b> — ${msg}</p>
      <p class="quiz-best">${isBest ? '🏆 Nouveau meilleur score !' : `Meilleur score enregistré : ${best} / ${total}`}</p>
      <button type="button" class="btn" id="quiz-restart">Rejouer</button>
    `;
    document.getElementById('quiz-restart').addEventListener('click', startQuiz);
  }

  if (quizBox) startQuiz();

  // ======================================================================
  // 2. ASSOCIATION D'ÈRES (pochette ↔ nom)
  // ======================================================================
  const matchBox = document.getElementById('match-box');
  let matchState = null;

  function startMatch() {
    // Une Taylor's Version n'entre dans le jeu que si son image diffère de toutes les autres
    const playable = ERAS.filter((e) => !e.tv || !ERAS.some((o) => o !== e && o.gameCover === e.gameCover));
    const picked = shuffle(playable).slice(0, 6);
    matchState = { picked, covers: shuffle(picked), names: shuffle(picked), selected: null, done: 0, errors: 0 };
    renderMatch();
  }

  function renderMatch() {
    const s = matchState;
    matchBox.innerHTML = `
      <p class="muted">Cliquez sur une pochette, puis sur le nom de l'album qui lui correspond.</p>
      <div class="match-split">
        <div class="match-grid" id="match-covers">
          ${s.covers.map((e) => `<div class="match-card" data-id="${e.id}" data-side="cover">
            <img src="${e.gameCover}" alt="Pochette à identifier"></div>`).join('')}
        </div>
        <div class="match-grid" id="match-names" style="grid-template-columns:1fr">
          ${s.names.map((e) => `<div class="match-card" data-id="${e.id}" data-side="name">${esc(e.title)}</div>`).join('')}
        </div>
      </div>
      <p class="score-line" id="match-status">Erreurs : 0</p>
    `;

    matchBox.querySelectorAll('.match-card').forEach((card) => {
      card.addEventListener('click', () => onMatchClick(card));
    });
  }

  function onMatchClick(card) {
    const s = matchState;
    if (card.dataset.side === 'cover') {
      matchBox.querySelectorAll('.match-card[data-side="cover"]').forEach((c) => c.classList.remove('selected'));
      card.classList.add('selected');
      s.selected = card.dataset.id;
      return;
    }
    if (!s.selected) return;

    if (s.selected === card.dataset.id) {
      matchBox.querySelectorAll(`.match-card[data-id="${s.selected}"]`).forEach((c) => {
        c.classList.remove('selected');
        c.classList.add('done');
      });
      s.done++;
      s.selected = null;
      if (s.done === s.picked.length) finishMatch();
    } else {
      s.errors++;
      card.classList.add('bad');
      setTimeout(() => card.classList.remove('bad'), 350);
      document.getElementById('match-status').textContent = `Erreurs : ${s.errors}`;
    }
  }

  function finishMatch() {
    const s = matchState;
    const key = 'et_match_best';
    const best = store.get(key, null);
    const isBest = best === null || s.errors < best;
    if (isBest) store.set(key, s.errors);
    document.getElementById('match-status').innerHTML =
      `🎉 Bravo ! ${s.errors} erreur${s.errors > 1 ? 's' : ''}. ${isBest ? '🏆 Meilleur résultat !' : `Record : ${best} erreur${best > 1 ? 's' : ''}.`}
       <br><button type="button" class="btn" id="match-restart" style="margin-top:10px">Rejouer</button>`;
    document.getElementById('match-restart').addEventListener('click', startMatch);
  }

  if (matchBox) startMatch();

  // ======================================================================
  // 3. ATELIER FRIENDSHIP BRACELETS
  // ======================================================================
  const braceletPreview = document.getElementById('bracelet-preview');
  const palette = document.getElementById('bracelet-palette');
  const wordInput = document.getElementById('bracelet-word');
  const presetSelect = document.getElementById('bracelet-preset');
  const BRACELET_KEY = 'et_bracelet';

  const PALETTE = Array.from(new Set(ERAS.flatMap((e) => [e.colors.accent])))
    .concat(['#ffffff', '#ffd6f0', '#9be7ff', '#ffe66d']);
  let beads = store.get(BRACELET_KEY, []);
  let currentColor = PALETTE[0];

  function saveBeads() { store.set(BRACELET_KEY, beads); }

  function renderBracelet() {
    if (!braceletPreview) return;
    braceletPreview.innerHTML = beads.length
      ? beads.map((b, i) => `<span class="bead removable" data-i="${i}" title="Cliquer pour retirer"
          style="background:${b.c}">${esc(b.l || '')}</span>`).join('')
      : '<span class="muted">Votre bracelet est vide : ajoutez des perles ou un mot.</span>';
    braceletPreview.querySelectorAll('.bead').forEach((el) => {
      el.addEventListener('click', () => {
        beads.splice(Number(el.dataset.i), 1);
        saveBeads();
        renderBracelet();
      });
    });
  }

  function renderPalette() {
    if (!palette) return;
    palette.innerHTML = PALETTE.map((c) =>
      `<button type="button" class="palette-btn" data-c="${c}" style="background:${c}" aria-label="Couleur ${c}"></button>`
    ).join('');
    palette.querySelectorAll('.palette-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        currentColor = btn.dataset.c;
        beads.push({ c: currentColor, l: '' });
        saveBeads();
        renderBracelet();
      });
    });
  }

  function addWord() {
    const word = (wordInput.value || '').toUpperCase().replace(/[^A-Z0-9À-ÖØ-Ý!?&$]/g, '').slice(0, 24);
    if (!word) return;
    word.split('').forEach((ch) => beads.push({ c: currentColor, l: ch }));
    wordInput.value = '';
    saveBeads();
    renderBracelet();
  }

  function applyPreset(eraId) {
    const era = ERAS.find((e) => e.id === eraId);
    if (!era) return;
    const word = era.short.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 14);
    const cols = [era.colors.accent, '#ffffff'];
    beads = [];
    word.split('').forEach((ch, i) => {
      beads.push({ c: cols[i % 2], l: ch });
    });
    saveBeads();
    renderBracelet();
  }

  function exportBracelet() {
    if (!beads.length) { alert('Ajoutez d\'abord quelques perles.'); return; }
    const size = 56, pad = 24, perRow = 12;
    const rows = Math.ceil(beads.length / perRow);
    const canvas = document.createElement('canvas');
    canvas.width = pad * 2 + Math.min(beads.length, perRow) * size;
    canvas.height = pad * 2 + rows * size;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#14122a';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = 'bold 24px sans-serif';
    beads.forEach((b, i) => {
      const x = pad + (i % perRow) * size + size / 2;
      const y = pad + Math.floor(i / perRow) * size + size / 2;
      ctx.beginPath();
      ctx.arc(x, y, size / 2 - 4, 0, Math.PI * 2);
      ctx.fillStyle = b.c;
      ctx.fill();
      ctx.lineWidth = 3;
      ctx.strokeStyle = 'rgba(255,255,255,0.4)';
      ctx.stroke();
      if (b.l) { ctx.fillStyle = '#1a1030'; ctx.fillText(b.l, x, y + 1); }
    });
    canvas.toBlob((blob) => {
      if (!blob) return;
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'mon-bracelet-ecoute-taylor.png';
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    });
  }

  if (braceletPreview) {
    renderPalette();
    renderBracelet();
    presetSelect.innerHTML = '<option value="">Inspiré d\'une ère…</option>' +
      ERAS.map((e) => `<option value="${e.id}">${esc(e.short)}</option>`).join('');
    presetSelect.addEventListener('change', () => { applyPreset(presetSelect.value); presetSelect.value = ''; });
    document.getElementById('bracelet-add-word').addEventListener('click', addWord);
    wordInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') addWord(); });
    document.getElementById('bracelet-clear').addEventListener('click', () => { beads = []; saveBeads(); renderBracelet(); });
    document.getElementById('bracelet-export').addEventListener('click', exportBracelet);
  }

  // ======================================================================
  // 4. CLASSEMENT PERSONNEL DES ALBUMS
  // ======================================================================
  const rankList = document.getElementById('rank-list');
  const RANK_KEY = 'et_rank';
  let order = store.get(RANK_KEY, []);

  // Sécurise : conserve uniquement les ids connus et ajoute les nouveaux
  order = order.filter((id) => ERAS.some((e) => e.id === id));
  ERAS.forEach((e) => { if (!order.includes(e.id)) order.push(e.id); });

  function renderRank() {
    if (!rankList) return;
    rankList.innerHTML = order.map((id, i) => {
      const e = ERAS.find((x) => x.id === id);
      return `<li class="rank-item">
        <span class="rank-pos">${i + 1}</span>
        <img src="${e.cover}" alt="">
        <span>${esc(e.title)}</span>
        <span class="rank-btns">
          <button type="button" data-move="-1" data-i="${i}" aria-label="Monter" ${i === 0 ? 'disabled' : ''}>↑</button>
          <button type="button" data-move="1" data-i="${i}" aria-label="Descendre" ${i === order.length - 1 ? 'disabled' : ''}>↓</button>
        </span>
      </li>`;
    }).join('');

    rankList.querySelectorAll('button[data-move]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const i = Number(btn.dataset.i);
        const j = i + Number(btn.dataset.move);
        if (j < 0 || j >= order.length) return;
        [order[i], order[j]] = [order[j], order[i]];
        store.set(RANK_KEY, order);
        renderRank();
      });
    });
  }

  if (rankList) {
    renderRank();
    document.getElementById('rank-reset').addEventListener('click', () => {
      order = ERAS.map((e) => e.id);
      store.set(RANK_KEY, order);
      renderRank();
    });
    document.getElementById('rank-copy').addEventListener('click', async () => {
      const text = 'Mon classement Taylor Swift :\n' + order.map((id, i) => `${i + 1}. ${ERAS.find((e) => e.id === id).title}`).join('\n');
      const status = document.getElementById('rank-status');
      try {
        await navigator.clipboard.writeText(text);
        status.textContent = '✅ Classement copié dans le presse-papiers.';
      } catch (err) {
        status.textContent = 'Copie impossible ici : sélectionnez le texte manuellement.';
      }
    });
  }

  // ======================================================================
  // 5. JEU DU MOMENT : LA HOTTE DE MINUIT (Noël & fin d'année)
  // ======================================================================
  const holidayBox = document.getElementById('holiday-box');
  const HOLIDAY_BEST_KEY = 'et_holiday_best';
  const HOLIDAY_TOTAL = 6;

  let holidayDeck = [];
  let holidayIndex = 0;
  let holidayScore = 0;
  let holidayStreak = 0;
  let holidayBestStreak = 0;

  function startHoliday() {
    if (typeof HOLIDAY_GAME === 'undefined' || !HOLIDAY_GAME.length) return;
    holidayDeck = shuffle(HOLIDAY_GAME).slice(0, Math.min(HOLIDAY_TOTAL, HOLIDAY_GAME.length));
    holidayIndex = 0;
    holidayScore = 0;
    holidayStreak = 0;
    holidayBestStreak = 0;
    renderHolidayRound();
  }

  function renderHolidayRound() {
    const round = holidayDeck[holidayIndex];
    const best = store.get(HOLIDAY_BEST_KEY, 0);
    holidayBox.innerHTML = `
      <div class="holiday-header">
        <div>
          <h3 class="margin-top-0">🎄 La Hotte de Minuit</h3>
          <p class="muted" style="margin:0">Choisissez le bon paquet Swiftie pour chaque indice de Noël et de fin d'année.</p>
        </div>
        <div class="holiday-badges">
          <span class="pill">Manche ${holidayIndex + 1}/${holidayDeck.length}</span>
          <span class="pill">Points : ${holidayScore}</span>
          <span class="pill">Série : ${holidayStreak}</span>
          <span class="pill">Record : ${best}</span>
        </div>
      </div>
      <div class="holiday-clue">
        <span class="pill">${esc(round.tag)}</span>
        <p>${esc(round.clue)}</p>
      </div>
      <div class="holiday-grid">
        ${round.options.map((opt, i) => `
          <button type="button" class="holiday-gift" data-i="${i}">
            <span>🎁 Paquet ${i + 1}</span>
            <strong>${esc(opt)}</strong>
          </button>
        `).join('')}
      </div>
      <p class="quiz-feedback" id="holiday-feedback"></p>
    `;
    holidayBox.querySelectorAll('.holiday-gift').forEach((btn) => {
      btn.addEventListener('click', () => pickHolidayGift(Number(btn.dataset.i)));
    });
  }

  function pickHolidayGift(choice) {
    const round = holidayDeck[holidayIndex];
    const buttons = holidayBox.querySelectorAll('.holiday-gift');
    buttons.forEach((btn, i) => {
      btn.disabled = true;
      if (i === round.a) btn.classList.add('right');
      else if (i === choice) btn.classList.add('wrong');
    });

    const isRight = choice === round.a;
    if (isRight) {
      holidayStreak++;
      holidayBestStreak = Math.max(holidayBestStreak, holidayStreak);
      holidayScore += 100 + (holidayStreak - 1) * 25;
    } else {
      holidayStreak = 0;
    }

    const fb = document.getElementById('holiday-feedback');
    fb.innerHTML = `${isRight ? '✨ Paquet trouvé !' : '❄️ Mauvais ruban.'} ${esc(round.why)}
      <br><button type="button" class="btn" id="holiday-next" style="margin-top:12px">
      ${holidayIndex + 1 < holidayDeck.length ? 'Paquet suivant →' : 'Ouvrir mon bilan de fin d\'année'}</button>`;
    document.getElementById('holiday-next').addEventListener('click', () => {
      holidayIndex++;
      if (holidayIndex < holidayDeck.length) renderHolidayRound();
      else finishHoliday();
    });
  }

  function finishHoliday() {
    const prevBest = store.get(HOLIDAY_BEST_KEY, 0);
    const isRecord = holidayScore > prevBest;
    if (isRecord) store.set(HOLIDAY_BEST_KEY, holidayScore);

    let mention = 'Lutine du studio en rodage';
    if (holidayScore >= 750) mention = 'Étoile du sapin Eras Tour';
    else if (holidayScore >= 500) mention = 'Maîtresse des cadeaux de minuit';

    holidayBox.innerHTML = `
      <h3 class="quiz-q">🥂 Bilan de fin d'année</h3>
      <p class="score-line">Score final : <b>${holidayScore} pts</b> — Mention : <b>${esc(mention)}</b></p>
      <p class="muted">Meilleure série d'affilée : ${holidayBestStreak} / ${holidayDeck.length} • ${isRecord ? '🏆 Nouveau record local !' : `Record : ${Math.max(prevBest, holidayScore)} pts`}</p>
      <button type="button" class="btn" id="holiday-restart">Rejouer la hotte</button>
    `;
    document.getElementById('holiday-restart').addEventListener('click', startHoliday);
  }

  if (holidayBox) startHoliday();
})();
