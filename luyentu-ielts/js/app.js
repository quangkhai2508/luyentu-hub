// ============================================================================
// app.js — LuyệnTừ IELTS Router, Topbar & Dashboard
// ============================================================================
window.LuyenTuIELTS = window.LuyenTuIELTS || {};

(function (App) {
  let currentRoute = 'dashboard';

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
    if (logo) logo.textContent = p.avatar || '🎓';
    const sub = document.getElementById('navUserSub');
    if (sub) sub.textContent = `${p.name} · Target ${p.targetBand || '7.5'}`;
    const streak = document.getElementById('statStreak');
    if (streak) streak.textContent = p.streak || 1;
    const coins = document.getElementById('statCoins');
    if (coins) coins.textContent = p.coins || 0;
    const band = document.getElementById('statBand');
    if (band) band.textContent = `Band ${g.estBand}`;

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
    const decks = App.Store.getAllDecks();
    const dailyPct = Math.min(100, Math.round(((p.dailyReviewed || 0) / (p.dailyGoal || 15)) * 100));

    container.innerHTML = `
      <section class="hero-banner">
        <div style="z-index:1;">
          <div style="display:inline-flex;align-items:center;gap:6px;padding:4px 11px;border-radius:999px;background:rgba(255,255,255,0.16);font-size:12px;font-weight:800;">
            🎯 IELTS Academic & General · Lexical Resource Band 6.5 – 8.5+
          </div>
          <h1 class="hero-title">Chào ${escapeHtml(p.name)}! Bứt phá từ vựng IELTS Band ${escapeHtml(p.targetBand || '7.5')} hôm nay!</h1>
          <p class="hero-desc">
            Ghi nhớ sâu bằng <strong>Flashcard Động chuẩn Cambridge Dictionary</strong> kèm <strong>Các nghĩa khác (đa nghĩa), Paraphrase, Collocation Band 8+</strong>, ôn tập ngắt quãng SRS và 5 Mini Game chuẩn phòng thi!
          </p>
          <div class="hero-actions">
            <button type="button" class="hero-btn-white" id="btnStartSrs">
              🧠 Ôn Tập SRS Hôm Nay (${g.dueToday} từ)
            </button>
            <button type="button" class="hero-btn-glass" id="btnHeroStudio">
              ✨ Thêm Bộ Từ IELTS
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
              <span class="srs-kpi-lbl">Cần ôn SRS</span>
            </div>
            <div class="srs-kpi">
              <span class="srs-kpi-num">${g.mastered}/${g.totalCards}</span>
              <span class="srs-kpi-lbl">Từ đã nắm vững</span>
            </div>
            <div class="srs-kpi">
              <span class="srs-kpi-num">${g.estBand}</span>
              <span class="srs-kpi-lbl">Lexical Band</span>
            </div>
          </div>
          <div>
            <div style="display:flex;justify-content:space-between;font-size:12.5px;font-weight:800;">
              <span>🎯 Mục tiêu hằng ngày</span>
              <span>${p.dailyReviewed || 0} / ${p.dailyGoal || 15} lượt ôn (${dailyPct}%)</span>
            </div>
            <div class="daily-bar-track">
              <div class="daily-bar-fill" style="width:${dailyPct}%;"></div>
            </div>
          </div>
        </div>
      </section>

      <div class="section-head">
        <h2 class="section-title">📚 Kho Bộ Từ Vựng IELTS Trọng Tâm (Band 7.0 – 8.5)</h2>
        <button type="button" class="btn btn-primary btn-sm" id="btnAddDeckTop">➕ Thêm / Nhập Bộ Thẻ IELTS</button>
      </div>

      <div class="deck-grid">
        ${decks.map(deck => {
          const st = App.Store.getDeckStats(deck);
          const custom = App.Store.isCustomDeck(deck.id);
          return `
            <article class="deck-card" style="border-top:4px solid ${deck.accentColor || 'var(--primary)'};">
              <div>
                <div class="deck-top">
                  <div class="deck-emoji" style="background:${deck.accentColor || '#1d4ed8'}20;">
                    ${deck.topicEmoji || '📘'}
                  </div>
                  <div style="flex:1;min-width:0;">
                    <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:4px;">
                      <span class="pill pill-band">${escapeHtml(deck.level || 'IELTS 7.0+')}</span>
                      ${custom ? '<span class="pill" style="background:rgba(16,185,129,0.16);border-color:rgba(16,185,129,0.45);">✨ Tự thêm</span>' : ''}
                    </div>
                    <h3 class="deck-title">${escapeHtml(deck.title)}</h3>
                    <p class="deck-sub">${escapeHtml(deck.subtitle || '')}</p>
                  </div>
                </div>

                <div style="margin-top:14px;">
                  <div style="display:flex;justify-content:space-between;font-size:12.5px;font-weight:700;color:var(--text-muted);margin-bottom:6px;">
                    <span>🌟 Nắm vững: ${st.mastered}/${st.total} từ</span>
                    <span>${st.due > 0 ? `🔔 ${st.due} từ cần ôn` : '✅ Hoàn tất!'}</span>
                  </div>
                  <div class="progress-track">
                    <div class="progress-fill" style="width:${st.percent}%;"></div>
                  </div>
                </div>
              </div>

              <div class="deck-actions">
                <button type="button" class="btn btn-primary btn-sm" style="flex:1;" data-study-deck="${deck.id}">🃏 Học Flashcard</button>
                <button type="button" class="btn btn-outline btn-sm" style="flex:1;" data-play-deck="${deck.id}">🎮 Mini Game</button>
              </div>
            </article>
          `;
        }).join('')}
      </div>

      <div class="section-head">
        <h2 class="section-title">🎮 5 Mini Game Luyện Từ IELTS (Chuẩn Luyentu.com)</h2>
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
      App.Audio.showToast(next === 'UK' ? '🎧 Đã chuyển giọng Anh-Anh (UK — chuẩn Cambridge)' : '🎧 Đã chuyển giọng Anh-Mỹ (US)');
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
      if (window.location.port === '8766') {
        switchBtn.href = `${window.location.protocol}//${window.location.hostname}:8765/`;
      } else if (/\/luyentu-ielts(\/|$)/.test(window.location.pathname)) {
        switchBtn.href = window.location.pathname.replace(/\/luyentu-ielts(\/.*)?$/, '/luyentu-lop5/index.html');
      }
    }

    go('dashboard');
  }

  App.Router = { go, refreshTopbar, applyTheme };
  window.addEventListener('DOMContentLoaded', init);
})(window.LuyenTuIELTS);
