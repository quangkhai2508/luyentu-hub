// ============================================================================
// app.js — Main Router, Topbar, Theme Manager & Luyentu.com-Style Dashboard
// ============================================================================
window.LuyenTuKids = window.LuyenTuKids || {};

(function (App) {
  let currentRoute = 'dashboard';
  let deckFilter = 'all'; // 'all' | 'g4-t1' | 'g4-t2' | 'g5' | 'custom'

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function applyTheme() {
    const theme = App.Store.getProfile().theme || 'default';
    if (theme === 'default') document.body.removeAttribute('data-theme');
    else document.body.setAttribute('data-theme', theme);
  }

  function refreshTopbar() {
    const p = App.Store.getProfile();
    const s = App.Store.getSettings();
    const g = App.Store.getGlobalStats();

    const logo = document.getElementById('navAvatar');
    if (logo) {
      if (String(p.avatar || '').startsWith('http')) {
        logo.innerHTML = `<img src="${p.avatar}" alt="Avatar" referrerpolicy="no-referrer" style="width:100%;height:100%;object-fit:cover;border-radius:14px;" />`;
        logo.style.overflow = 'hidden';
      } else {
        logo.textContent = p.avatar || '🚀';
      }
    }
    const sub = document.getElementById('navUserSub');
    if (sub) sub.textContent = `${p.name} · Cấp ${g.level}`;
    const streak = document.getElementById('statStreak');
    if (streak) streak.textContent = p.streak || 1;
    const coins = document.getElementById('statCoins');
    if (coins) coins.textContent = p.coins || 0;
    const xp = document.getElementById('statXp');
    if (xp) xp.textContent = p.xp || 0;

    const btnAcc = document.getElementById('btnGlobalAccent');
    if (btnAcc) btnAcc.textContent = s.accent === 'UK' ? '🎧 UK' : '🎧 US';
    const btnSfx = document.getElementById('btnGlobalSfx');
    if (btnSfx) btnSfx.textContent = s.sfxEnabled ? '🔊' : '🔇';

    document.querySelectorAll('[data-nav]').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.nav === currentRoute);
    });
  }

  function renderDashboard(container) {
    const p = App.Store.getProfile();
    const g = App.Store.getGlobalStats();
    const allDecks = App.Store.getAllDecks();
    const g4T1Count = allDecks.filter(d => /^g4-u([1-9]|10)-/.test(d.id)).length;
    const g4T2Count = allDecks.filter(d => /^g4-u(1[1-9]|20)-/.test(d.id)).length;
    const g5Count = allDecks.filter(d => !d.id.startsWith('g4-u') && !App.Store.isCustomDeck(d.id)).length;
    const customCount = allDecks.filter(d => App.Store.isCustomDeck(d.id)).length;

    const decks = allDecks.filter(d => {
      if (deckFilter === 'g4-t1') return /^g4-u([1-9]|10)-/.test(d.id);
      if (deckFilter === 'g4-t2') return /^g4-u(1[1-9]|20)-/.test(d.id);
      if (deckFilter === 'g5') return !d.id.startsWith('g4-u') && !App.Store.isCustomDeck(d.id);
      if (deckFilter === 'custom') return App.Store.isCustomDeck(d.id);
      return true;
    });
    const dailyPct = Math.min(100, Math.round(((p.dailyReviewed || 0) / (p.dailyGoal || 10)) * 100));

    container.innerHTML = `
      <!-- Hero Banner + SRS Summary (Luyentu.com inspired) -->
      <section class="hero-banner">
        <div style="z-index:1;">
          <div style="display:inline-flex;align-items:center;gap:6px;padding:4px 11px;border-radius:999px;background:rgba(255,255,255,0.2);font-size:12px;font-weight:800;">
            ✨ Tiếng Anh Tiểu Học
          </div>
          <h1 class="hero-title">Chào ${escapeHtml(p.name)}! Hôm nay mình chinh phục từ vựng nào?</h1>
          <p class="hero-desc">
            Học bằng <strong>Flashcard Động tương tác</strong> có tranh chạm cực vui, <strong>Đọc kiểu Việt</strong> dễ nhớ, lịch ôn thông minh SRS và 5 Mini Game kiếm xu đổi thưởng!
          </p>
          <div class="hero-actions">
            <button type="button" class="hero-btn-white" id="btnStartSrs">
              🧠 Ôn Tập SRS Hôm Nay (${g.dueToday} từ)
            </button>
            <button type="button" class="hero-btn-glass" id="btnHeroStudio">
              ✨ Thêm Flashcard Động
            </button>
            <button type="button" class="hero-btn-glass" id="btnHeroGames">
              🎮 Đấu Trường Mini Game
            </button>
          </div>
        </div>

        <div class="hero-srs-box">
          <div class="srs-kpi-grid">
            <div class="srs-kpi">
              <span class="srs-kpi-num">${g.dueToday}</span>
              <span class="srs-kpi-lbl">Cần ôn hôm nay</span>
            </div>
            <div class="srs-kpi">
              <span class="srs-kpi-num">${g.mastered}/${g.totalCards}</span>
              <span class="srs-kpi-lbl">Từ đã thuộc</span>
            </div>
            <div class="srs-kpi">
              <span class="srs-kpi-num">Lv.${g.level}</span>
              <span class="srs-kpi-lbl">${escapeHtml(p.title)}</span>
            </div>
          </div>
          <div>
            <div style="display:flex;justify-content:space-between;font-size:12.5px;font-weight:800;">
              <span>🎯 Mục tiêu hôm nay</span>
              <span>${p.dailyReviewed || 0} / ${p.dailyGoal || 10} lượt ôn (${dailyPct}%)</span>
            </div>
            <div class="daily-bar-track">
              <div class="daily-bar-fill" style="width:${dailyPct}%;"></div>
            </div>
          </div>
        </div>
      </section>

      <!-- Vocabulary Decks Library -->
      <div class="section-head">
        <h2 class="section-title">📚 Kho Bộ Thẻ Flashcard Động (${allDecks.length} bộ · ${g.totalCards} từ)</h2>
        <button type="button" class="btn btn-primary btn-sm" id="btnAddDeckTop">➕ Thêm / Nhập Bộ Thẻ Động</button>
      </div>

      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px;">
        <button type="button" class="btn btn-sm ${deckFilter === 'all' ? 'btn-primary' : 'btn-outline'}" data-filter="all">Tất cả (${allDecks.length})</button>
        <button type="button" class="btn btn-sm ${deckFilter === 'g4-t1' ? 'btn-primary' : 'btn-outline'}" data-filter="g4-t1">📗 Lớp 4 · HK1 (Unit 1–10 · ${g4T1Count})</button>
        <button type="button" class="btn btn-sm ${deckFilter === 'g4-t2' ? 'btn-primary' : 'btn-outline'}" data-filter="g4-t2">📘 Lớp 4 · HK2 (Unit 11–20 · ${g4T2Count})</button>
        <button type="button" class="btn btn-sm ${deckFilter === 'g5' ? 'btn-primary' : 'btn-outline'}" data-filter="g5">🚀 Lớp 5 (${g5Count})</button>
        ${customCount ? `<button type="button" class="btn btn-sm ${deckFilter === 'custom' ? 'btn-primary' : 'btn-outline'}" data-filter="custom">✨ Tự thêm (${customCount})</button>` : ''}
      </div>

      <div class="deck-grid">
        ${decks.map(deck => {
          const st = App.Store.getDeckStats(deck);
          const custom = App.Store.isCustomDeck(deck.id);
          return `
            <article class="deck-card" style="border-top:4px solid ${deck.accentColor || 'var(--primary)'};">
              <div>
                <div class="deck-top">
                  <div class="deck-emoji" style="background:${deck.accentColor || '#4f46e5'}22;">
                    ${deck.topicEmoji || '📘'}
                  </div>
                  <div style="flex:1;min-width:0;">
                    <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:3px;">
                      <span class="pill">${escapeHtml(deck.level || 'Lớp 5')}</span>
                      ${custom ? '<span class="pill" style="background:rgba(16,185,129,0.16);border-color:rgba(16,185,129,0.45);">✨ Tự thêm</span>' : ''}
                    </div>
                    <h3 class="deck-title">${escapeHtml(deck.title)}</h3>
                    <p class="deck-sub">${escapeHtml(deck.subtitle || '')}</p>
                  </div>
                </div>

                <div style="margin-top:14px;">
                  <div style="display:flex;justify-content:space-between;font-size:12.5px;font-weight:700;color:var(--text-muted);margin-bottom:6px;">
                    <span>🌟 Đã thuộc: ${st.mastered}/${st.total} từ</span>
                    <span>${st.due > 0 ? `🔔 ${st.due} từ cần ôn` : '✅ Hoàn thành!'}</span>
                  </div>
                  <div class="progress-track">
                    <div class="progress-fill" style="width:${st.percent}%;"></div>
                  </div>
                </div>
              </div>

              <div class="deck-actions">
                <button type="button" class="btn btn-primary btn-sm" style="flex:1;" data-study-deck="${deck.id}">🃏 Học Flashcard</button>
                <button type="button" class="btn btn-outline btn-sm" style="flex:1;" data-play-deck="${deck.id}">🎮 Chơi Mini Game</button>
              </div>
            </article>
          `;
        }).join('')}
      </div>

      <!-- Quick 5 Mini Games Row -->
      <div class="section-head">
        <h2 class="section-title">🎮 5 Mini Game Luyện Phản Xạ (Như Luyentu.com)</h2>
        <button type="button" class="btn btn-outline btn-sm" id="btnViewAllGames">Mở Đấu Trường →</button>
      </div>

      <div class="game-hub-grid">
        ${App.Games.GAME_META.map(gm => `
          <button type="button" class="game-tile" data-quick-game="${gm.id}">
            <div class="game-tile-icon" style="background:${gm.bg};">${gm.icon}</div>
            <h4>${gm.title}</h4>
            <p>${gm.desc}</p>
          </button>
        `).join('')}
      </div>
    `;

    container.querySelector('#btnStartSrs').onclick = () => go('flashcard', { mode: 'srs' });
    container.querySelector('#btnHeroStudio').onclick = () => go('studio');
    container.querySelector('#btnHeroGames').onclick = () => go('games');
    container.querySelector('#btnAddDeckTop').onclick = () => go('studio');
    container.querySelector('#btnViewAllGames').onclick = () => go('games');

    container.querySelectorAll('[data-filter]').forEach(btn => {
      btn.onclick = () => {
        deckFilter = btn.dataset.filter;
        renderDashboard(container);
      };
    });

    container.querySelectorAll('[data-study-deck]').forEach(btn => {
      btn.onclick = () => go('flashcard', { mode: 'deck', deckId: btn.dataset.studyDeck });
    });
    container.querySelectorAll('[data-play-deck]').forEach(btn => {
      btn.onclick = () => go('games', { deckId: btn.dataset.playDeck });
    });
    container.querySelectorAll('[data-quick-game]').forEach(btn => {
      btn.onclick = () => go('games', { deckId: decks[0].id, game: btn.dataset.quickGame });
    });
  }

  function go(route, opts) {
    if (App.FlashcardEngine) App.FlashcardEngine.cleanup();
    if (App.Games) App.Games.cleanup();

    currentRoute = route;
    refreshTopbar();

    const main = document.getElementById('mainView');
    if (!main) return;
    window.scrollTo({ top: 0, behavior: 'instant' });

    if (route === 'dashboard') renderDashboard(main);
    else if (route === 'flashcard') App.FlashcardEngine.mount(main, opts || {});
    else if (route === 'games') App.Games.mount(main, opts || {});
    else if (route === 'studio') App.DeckStudio.mount(main);
    else if (route === 'shop') App.Shop.mount(main);
    else renderDashboard(main);
  }

  function init() {
    applyTheme();
    refreshTopbar();

    document.getElementById('btnBrandHome').onclick = () => go('dashboard');
    document.querySelectorAll('[data-nav]').forEach(btn => {
      btn.onclick = () => go(btn.dataset.nav);
    });

    document.getElementById('btnGlobalAccent').onclick = () => {
      const next = App.Store.getSettings().accent === 'UK' ? 'US' : 'UK';
      App.Store.updateSettings({ accent: next });
      App.Audio.sfx.flip();
      refreshTopbar();
      App.Audio.showToast(next === 'UK' ? '🎧 Đã chuyển sang giọng Anh-Anh (UK)' : '🎧 Đã chuyển sang giọng Anh-Mỹ (US)');
      if (currentRoute === 'flashcard' && App.FlashcardEngine.rerender) {
        App.FlashcardEngine.rerender();
      }
    };

    document.getElementById('btnGlobalSfx').onclick = () => {
      const next = !App.Store.getSettings().sfxEnabled;
      App.Store.updateSettings({ sfxEnabled: next });
      refreshTopbar();
      App.Audio.showToast(next ? '🔊 Đã bật hiệu ứng âm thanh' : '🔇 Đã tắt hiệu ứng âm thanh');
    };

    const switchBtn = document.getElementById('btnSwitchApp');
    if (switchBtn) {
      if (window.location.port === '8765') {
        switchBtn.href = `${window.location.protocol}//${window.location.hostname}:8766/`;
      } else if (/\/luyentu-lop5(\/|$)/.test(window.location.pathname)) {
        switchBtn.href = window.location.pathname.replace(/\/luyentu-lop5(\/.*)?$/, '/luyentu-ielts/index.html');
      }
    }

    go('dashboard');
  }

  App.Router = { go, refreshTopbar, applyTheme };
  window.addEventListener('DOMContentLoaded', init);
})(window.LuyenTuKids);
