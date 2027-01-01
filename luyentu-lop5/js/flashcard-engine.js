// ============================================================================
// flashcard-engine.js — Approved Interactive Grade 5 Flashcard + SRS Session
// ============================================================================
window.LuyenTuKids = window.LuyenTuKids || {};

(function (App) {
  let session = null;
  let sceneTimer = null;
  let keyHandler = null;

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function highlightWord(sentence, word) {
    const safe = escapeHtml(sentence);
    if (!word) return safe;
    const escapedWord = word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return safe.replace(
      new RegExp(`\\b(${escapedWord})\\b`, 'ig'),
      '<mark style="padding:1px 5px;border-radius:6px;background:rgba(245,158,11,0.28);font-weight:900;">$1</mark>'
    );
  }

  function cleanup() {
    if (keyHandler) {
      window.removeEventListener('keydown', keyHandler);
      keyHandler = null;
    }
    clearTimeout(sceneTimer);
  }

  let lastContainer = null;

  function mount(container, opts) {
    lastContainer = container;
    cleanup();
    const mode = (opts && opts.mode) || 'deck'; // 'deck' | 'srs'
    let items = [];
    let title = '';
    let deckIdForGames = null;

    if (mode === 'srs') {
      const due = App.Store.getDueCardsAllDecks();
      items = due.slice(0, 15).map(d => ({ deckId: d.deckId, deckTitle: d.deckTitle, card: d.card }));
      title = '🧠 Ôn Tập SRS Hôm Nay';
      deckIdForGames = items[0] ? items[0].deckId : App.Store.getAllDecks()[0].id;
    } else {
      const deck = App.Store.getDeckById(opts && opts.deckId);
      items = deck.cards.map(c => ({ deckId: deck.id, deckTitle: deck.title, card: c }));
      title = `${deck.topicEmoji || '📘'} ${deck.title}`;
      deckIdForGames = deck.id;
    }

    if (!items.length) {
      container.innerHTML = `
        <div class="card" style="padding:36px;text-align:center;max-width:560px;margin:24px auto;">
          <div style="font-size:48px;">🎉🌟</div>
          <h2 style="margin:10px 0 6px;font-weight:900;">Bé đã hoàn thành hết từ cần ôn hôm nay!</h2>
          <p style="color:var(--text-muted);margin:0 0 18px;">Hãy chọn một bộ thẻ để ôn thêm hoặc vào khu Mini Game kiếm thêm xu thưởng nhé.</p>
          <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">
            <button class="btn btn-primary" id="btnBackDashEmpty">🏠 Về Trang Chủ</button>
            <button class="btn btn-secondary" id="btnPlayGamesEmpty">🎮 Chơi Mini Game</button>
          </div>
        </div>
      `;
      container.querySelector('#btnBackDashEmpty').onclick = () => App.Router.go('dashboard');
      container.querySelector('#btnPlayGamesEmpty').onclick = () => App.Router.go('games', { deckId: App.Store.getAllDecks()[0].id });
      return;
    }

    session = {
      title,
      mode,
      deckIdForGames,
      items,
      index: 0,
      flipped: false,
      quizMode: false,
      peeked: false,
      backTab: 'learn',
      sessionRatings: {},
      challengeDone: {},
      spellInputs: {},
      sessionXp: 0,
      sessionCoins: 0,
      completed: false
    };

    render(container);

    keyHandler = (e) => {
      if (!session || session.completed) return;
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)) return;
      if (e.code === 'Space') {
        e.preventDefault();
        toggleFlip(container);
      } else if (e.code === 'ArrowRight') {
        goIndex(container, session.index + 1);
      } else if (e.code === 'ArrowLeft') {
        goIndex(container, session.index - 1);
      } else if (e.key.toLowerCase() === 'a') {
        App.Audio.speak(currentItem().card.word, false);
      } else if (e.key.toLowerCase() === 's') {
        App.Audio.speak(currentItem().card.word, true);
      }
    };
    window.addEventListener('keydown', keyHandler);
  }

  function currentItem() {
    return session.items[session.index];
  }

  function toggleFlip(container, forceVal) {
    session.flipped = forceVal !== undefined ? forceVal : !session.flipped;
    App.Audio.sfx.flip();
    const inner = container.querySelector('#fcCardInner');
    if (inner) inner.classList.toggle('is-flipped', session.flipped);
  }

  function goIndex(container, idx) {
    session.index = (idx + session.items.length) % session.items.length;
    session.flipped = false;
    session.peeked = false;
    session.backTab = 'learn';
    render(container);
  }

  function triggerScene(container, e) {
    if (e) e.stopPropagation();
    const artBox = container.querySelector('#fcArtBox');
    const reaction = container.querySelector('#fcReaction');
    if (!artBox) return;
    artBox.classList.remove('scene-playing');
    void artBox.offsetWidth;
    artBox.classList.add('scene-playing');
    if (reaction) {
      reaction.textContent = currentItem().card.reactionText || '✨ Tuyệt vời!';
      reaction.classList.remove('hidden');
    }
    App.Audio.sfx.scene();
    clearTimeout(sceneTimer);
    sceneTimer = setTimeout(() => {
      artBox.classList.remove('scene-playing');
      if (reaction) reaction.classList.add('hidden');
    }, 1550);
  }

  function rateCard(container, rating) {
    const item = currentItem();
    const key = `${item.deckId}::${item.card.id}`;
    const prev = session.sessionRatings[key];
    session.sessionRatings[key] = rating;
    App.Store.recordSRS(item.deckId, item.card.id, rating);

    if (rating === 'easy') {
      if (prev !== 'easy') {
        session.sessionXp += 10;
        session.sessionCoins += 5;
      }
      App.Audio.sfx.mastered();
      App.Audio.confetti(24);
      App.Audio.showToast('🌟 Thuộc rồi! +10⭐ & +5💰');
    } else if (rating === 'hard') {
      session.sessionXp += 5;
      session.sessionCoins += 3;
      App.Audio.sfx.flip();
      App.Audio.showToast('🤔 Đã hẹn ôn sớm hơn! +5⭐');
    } else {
      App.Audio.sfx.wrong();
      App.Audio.showToast('😵 Đã đưa vào danh sách học lại ngay!');
    }

    App.Router.refreshTopbar();

    const allMastered = session.items.every(it => session.sessionRatings[`${it.deckId}::${it.card.id}`] === 'easy');
    if (allMastered) {
      session.completed = true;
      App.Audio.confetti(40);
      render(container);
      return;
    }

    setTimeout(() => {
      let nextIdx = (session.index + 1) % session.items.length;
      for (let step = 1; step <= session.items.length; step++) {
        const cand = (session.index + step) % session.items.length;
        const cItem = session.items[cand];
        if (session.sessionRatings[`${cItem.deckId}::${cItem.card.id}`] !== 'easy') {
          nextIdx = cand;
          break;
        }
      }
      goIndex(container, nextIdx);
    }, 340);
  }

  function buildChallengeHtml(card, key) {
    const ch = card.challenge;
    if (!ch) {
      return '<p style="color:var(--text-muted);font-size:13px;">Thẻ này chưa có thử thách nhanh.</p>';
    }
    const done = !!session.challengeDone[key];

    if (ch.type === 'spell') {
      if (!session.spellInputs[key]) {
        session.spellInputs[key] = done ? [...ch.answers] : ch.answers.map(() => null);
      }
      const filled = session.spellInputs[key];
      let blankIdx = 0;

      const slotsHtml = ch.template.map(char => {
        if (char !== null) {
          return `<span class="spell-slot">${escapeHtml(char)}</span>`;
        }
        const val = filled[blankIdx++];
        return `<span class="spell-slot ${val ? 'filled' : 'blank'}">${val ? escapeHtml(val) : '?'}</span>`;
      }).join('');

      const choicesHtml = ch.choices.map(letter => `
        <button type="button" class="letter-tile" data-letter="${escapeHtml(letter)}" ${done ? 'disabled' : ''}>${escapeHtml(letter)}</button>
      `).join('');

      return `
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
          <strong style="font-size:13.5px;">${escapeHtml(ch.prompt)}</strong>
          <button type="button" class="btn btn-outline btn-sm" id="btnResetCh">↺ Làm lại</button>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:6px;margin:10px 0;">${slotsHtml}</div>
        <div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;">
          <span style="font-size:12.5px;font-weight:700;color:var(--text-muted);">Chọn chữ:</span>
          ${choicesHtml}
        </div>
        <div id="chFeedback" style="min-height:22px;margin-top:8px;font-size:13px;font-weight:800;color:${done ? 'var(--success)' : 'var(--text)'};">
          ${done ? '🎉 Xuất sắc! Bé đã hoàn thành thử thách (+10⭐ & +5💰)!' : ''}
        </div>
      `;
    }

    // Choice type
    return `
      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
        <strong style="font-size:13.5px;">${escapeHtml(ch.prompt)}</strong>
        <button type="button" class="btn btn-outline btn-sm" id="btnResetCh">↺ Làm lại</button>
      </div>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:10px;margin-top:12px;">
        ${ch.options.map((opt, idx) => `
          <button type="button" class="btn ${done && opt.correct ? 'btn-success' : 'btn-outline'}" data-opt="${idx}" ${done ? 'disabled' : ''}>
            ${escapeHtml(opt.label)}
          </button>
        `).join('')}
      </div>
      <div id="chFeedback" style="min-height:22px;margin-top:10px;font-size:13px;font-weight:800;color:${done ? 'var(--success)' : 'var(--text)'};">
        ${done ? '🎉 Xuất sắc! Bé đã hoàn thành thử thách (+10⭐ & +5🪙)!' : ''}
      </div>
    `;
  }

  function render(container) {
    if (session.completed) {
      container.innerHTML = `
        <div class="card" style="padding:36px 24px;text-align:center;max-width:600px;margin:20px auto;">
          <div style="font-size:52px;">🏆✨🎉</div>
          <h2 style="margin:10px 0 6px;font-size:24px;font-weight:900;">Siêu đỉnh! Bé đã chinh phục xong phiên học!</h2>
          <p style="color:var(--text-muted);margin:0 0 18px;font-size:14.5px;">
            Tổng thưởng nhận được: <strong>+${session.sessionXp} ⭐ Sao</strong> và <strong>+${session.sessionCoins} 💰 Xu</strong>.<br/>
            Bây giờ vào chơi Mini Game để ghi nhớ vĩnh viễn bộ từ này nhé!
          </p>
          <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">
            <button class="btn btn-primary" id="btnGoMiniGames">🎮 Chơi Mini Game bộ này</button>
            <button class="btn btn-outline" id="btnReplayDeck">🔄 Học lại từ đầu</button>
            <button class="btn btn-outline" id="btnBackHome">🏠 Về Trang Chủ</button>
          </div>
        </div>
      `;
      container.querySelector('#btnGoMiniGames').onclick = () => App.Router.go('games', { deckId: session.deckIdForGames });
      container.querySelector('#btnReplayDeck').onclick = () => {
        session.completed = false;
        session.sessionRatings = {};
        session.index = 0;
        session.flipped = false;
        render(container);
      };
      container.querySelector('#btnBackHome').onclick = () => App.Router.go('dashboard');
      return;
    }

    const item = currentItem();
    const card = item.card;
    const key = `${item.deckId}::${card.id}`;
    const settings = App.Store.getSettings();
    const srs = App.Store.getCardSRS(item.deckId, card.id);
    const hideWord = session.quizMode && !session.peeked;
    const ipaText = settings.accent === 'UK' ? card.ipaUK : card.ipaUS;
    const ratingNow = session.sessionRatings[key] || srs.lastRating;
    const statusLabel =
      ratingNow === 'easy' ? `🌟 Đã thuộc (ôn sau ${srs.intervalDays || 1} ngày)` :
      ratingNow === 'hard' ? '🤔 Ôn sớm' :
      ratingNow === 'again' ? '😵 Học lại ngay' : '✨ Thẻ mới';

    const syllablesHtml = (card.syllables || []).map((s, idx) => `
      <span class="syl-chip ${s.stress ? 'stress' : ''}" title="${s.stress ? 'Âm tiết nhấn trọng âm' : 'Âm tiết không nhấn'}">${escapeHtml(s.text)}</span>
      ${idx < card.syllables.length - 1 ? '<span style="font-weight:900;color:var(--text-muted);">·</span>' : ''}
    `).join('');

    const mysteryHtml = card.word.split('').map((ch, idx) => `
      <span class="spell-slot">${idx === 0 ? escapeHtml(ch.toUpperCase()) : '?'}</span>
    `).join('');

    const dotsHtml = session.items.map((it, idx) => {
      const r = session.sessionRatings[`${it.deckId}::${it.card.id}`] || App.Store.getCardSRS(it.deckId, it.card.id).lastRating || '';
      return `<button type="button" class="p-dot ${r} ${idx === session.index ? 'active' : ''}" data-jump="${idx}" title="${escapeHtml(it.card.word)}"></button>`;
    }).join('');

    container.innerHTML = `
      <div class="study-wrap">
        <!-- Study Top Toolbar -->
        <div class="study-toolbar">
          <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
            <button type="button" class="btn btn-outline btn-sm" id="btnBackDash">← Quay lại</button>
            <strong style="font-size:15px;">${escapeHtml(session.title)}</strong>
            <span class="pill">${session.index + 1} / ${session.items.length}</span>
            <div class="progress-dots">${dotsHtml}</div>
          </div>
          <div style="display:flex;align-items:center;gap:7px;flex-wrap:wrap;">
            <button type="button" class="btn btn-sm ${session.quizMode ? 'btn-primary' : 'btn-outline'}" id="btnQuizToggle">
              ${session.quizMode ? '🙈 Đang ẩn chữ' : '👁️ Ẩn chữ thử trí nhớ'}
            </button>
            <button type="button" class="btn btn-outline btn-sm" id="btnSwitchGames">🎮 Chơi Game bộ này</button>
          </div>
        </div>

        <!-- 3D Flip Flashcard (Exact Approved Design) -->
        <div class="fc-scene">
          <div id="fcCardInner" class="fc-card-inner ${session.flipped ? 'is-flipped' : ''}">

            <!-- FRONT FACE -->
            <div id="fcFront" class="fc-face fc-face-front" style="border-color:${escapeHtml(card.accentBorder || '#4f46e5')};">
              <div id="fcArtBox" class="fc-art-box" style="background:${card.artBg || '#eef2ff'};" title="Chạm vào tranh để xem hoạt ảnh!">
                <div class="fc-svg-mount">${card.svg}</div>
                <button type="button" id="btnPlayScene" class="fc-tap-btn">✨ Chạm tranh!</button>
                <div id="fcReaction" class="fc-reaction-pill hidden"></div>
              </div>

              <div class="fc-front-info">
                <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
                  <div style="display:flex;gap:6px;flex-wrap:wrap;">
                    <span class="pill">${escapeHtml(card.pos || 'từ vựng')}</span>
                    <span class="pill">${escapeHtml(card.level || 'Lớp 5')}</span>
                  </div>
                  <span style="font-size:12px;font-weight:700;color:var(--text-muted);">${statusLabel}</span>
                </div>

                <div style="margin:auto 0;padding:10px 0;">
                  ${hideWord ? `
                    <div style="display:flex;flex-wrap:wrap;gap:6px;">${mysteryHtml}</div>
                    <div style="margin-top:10px;display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
                      <span style="font-size:13px;color:var(--text-muted);font-weight:600;">🎧 Nghe loa & nhìn tranh tự đoán từ nhé!</span>
                      <button type="button" id="btnPeekOnce" class="btn btn-outline btn-sm">Hé lộ chữ</button>
                    </div>
                  ` : `
                    <h2 class="fc-word-main">${escapeHtml(card.word)}</h2>
                    ${settings.showSyllables && card.syllables && card.syllables.length ? `<div class="fc-syllables">${syllablesHtml}</div>` : ''}
                    <div class="fc-ipa">${settings.accent === 'UK' ? 'UK' : 'US'} · ${escapeHtml(ipaText || '')}</div>
                  `}
                </div>

                <div>
                  <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:12px;">
                    <button type="button" id="btnSpeakNorm" class="btn btn-primary btn-sm">🔊 Nghe chuẩn</button>
                    <button type="button" id="btnSpeakSlow" class="btn btn-outline btn-sm" title="Đọc chậm 0.65x giúp nghe rõ âm cuối">🐢 Đọc chậm</button>
                    <button type="button" id="btnSyllableToggle" class="btn btn-outline btn-sm">✂️ ${settings.showSyllables ? 'Ẩn tách âm' : 'Hiện tách âm'}</button>
                  </div>
                  <div style="display:flex;align-items:center;justify-content:space-between;padding-top:10px;border-top:1px solid var(--border);font-size:12.5px;color:var(--text-muted);">
                    <span>Nhấn thẻ hoặc phím <kbd style="padding:2px 6px;border-radius:6px;background:var(--surface-soft);border:1px solid var(--border);font-family:var(--font-mono);">Space</kbd></span>
                    <button type="button" id="btnFlipToBack" style="border:none;background:transparent;color:var(--primary);font-weight:800;font-size:13px;">
                      Lật xem nghĩa & Đọc kiểu Việt ↻
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <!-- BACK FACE (WITH VIETNAMESE PRONUNCIATION GUIDE!) -->
            <div id="fcBack" class="fc-face fc-face-back" style="border-color:${escapeHtml(card.accentBorder || '#4f46e5')};">
              <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:10px;padding-bottom:10px;border-bottom:1px solid var(--border);">
                <div style="min-width:0;display:flex;flex-direction:column;gap:6px;">
                  <div style="display:flex;flex-wrap:wrap;align-items:baseline;gap:8px;">
                    <span style="font-size:24px;font-weight:900;line-height:1.15;">${escapeHtml(card.meaningVi)}</span>
                    <span class="pill" style="font-weight:900;">${escapeHtml(card.word)}</span>
                    <button type="button" id="btnSpeakBack" style="border:none;background:transparent;color:var(--primary);font-weight:800;font-size:13px;">🔊 Nghe</button>
                  </div>
                  <div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;">
                    <button type="button" id="btnVietRead" class="fc-viet-btn" title="Cách đọc kiểu Việt hóa (chữ IN HOA là trọng âm). Bấm để nghe đọc chậm đối chiếu!">
                      <span>🗣️ Đọc kiểu Việt:</span>
                      <span style="font-weight:900;letter-spacing:0.02em;">${escapeHtml(card.vietRead || 'Đang cập nhật')}</span>
                      <span>🐢</span>
                    </button>
                    <span style="font-family:var(--font-mono);font-size:13px;color:var(--text-muted);">${escapeHtml(ipaText || '')}</span>
                  </div>
                  <div style="font-size:13px;color:var(--text-muted);">${escapeHtml(card.defEn || '')}</div>
                </div>
                <button type="button" id="btnFlipToFront" class="btn btn-outline btn-sm" style="flex-shrink:0;">↻ Mặt trước</button>
              </div>

              <!-- Back Inner Tabs -->
              <div class="fc-tabs">
                <button type="button" id="tabLearn" class="fc-tab-btn ${session.backTab === 'learn' ? 'active' : ''}">📖 Ví dụ & Mẹo cô giáo</button>
                <button type="button" id="tabChallenge" class="fc-tab-btn ${session.backTab === 'challenge' ? 'active' : ''}">
                  ⚡ Thử thách nhanh ${session.challengeDone[key] ? '✅' : '+10⭐'}
                </button>
              </div>

              <!-- Panel Learn -->
              <div id="panelLearn" class="${session.backTab === 'learn' ? '' : 'hidden'}" style="flex:1;display:flex;flex-direction:column;justify-content:center;gap:10px;">
                ${card.collocationEn ? `
                  <div style="display:flex;flex-wrap:wrap;align-items:center;gap:7px;font-size:13px;">
                    <span style="font-weight:800;color:var(--text-muted);">Cụm từ SGK:</span>
                    <span class="pill" style="background:rgba(79,70,229,0.12);border-color:rgba(79,70,229,0.35);font-weight:800;">${escapeHtml(card.collocationEn)}</span>
                    <span style="color:var(--text-muted);">${escapeHtml(card.collocationVi || '')}</span>
                  </div>
                ` : ''}

                <div class="fc-example-box">
                  <div style="min-width:0;">
                    <div style="font-size:15px;font-weight:700;line-height:1.4;">${highlightWord(card.exampleEn, card.word)}</div>
                    <div style="font-size:13px;color:var(--text-muted);margin-top:3px;">${escapeHtml(card.exampleVi || '')}</div>
                  </div>
                  <button type="button" id="btnSpeakSentence" class="btn btn-primary btn-sm" style="flex-shrink:0;">🔊 Nghe câu</button>
                </div>

                <div class="fc-tip-box">
                  <strong>👩‍🏫 Mẹo cô giáo: </strong>${card.tip || 'Hãy nghe loa đọc chậm và lặp lại to 3 lần để nhớ sâu nhé!'}
                </div>
              </div>

              <!-- Panel Challenge -->
              <div id="panelChallenge" class="${session.backTab === 'challenge' ? '' : 'hidden'}" style="flex:1;display:flex;flex-direction:column;justify-content:center;">
                ${buildChallengeHtml(card, key)}
              </div>
            </div>

          </div>
        </div>

        <!-- Bottom SRS Rating Bar -->
        <div class="srs-bar">
          <button type="button" id="btnPrevCard" class="btn btn-outline">◀ Trước</button>
          <div class="srs-rate-group">
            <button type="button" class="btn btn-danger" data-rate="again">😵 Chưa nhớ</button>
            <button type="button" class="btn btn-warning" data-rate="hard">🤔 Hơi quên</button>
            <button type="button" class="btn btn-success" data-rate="easy">🌟 Thuộc rồi! (+10⭐)</button>
          </div>
          <button type="button" id="btnNextCard" class="btn btn-outline">Sau ▶</button>
        </div>
      </div>
    `;

    // Bind events
    container.querySelector('#btnBackDash').onclick = () => App.Router.go('dashboard');
    container.querySelector('#btnSwitchGames').onclick = () => App.Router.go('games', { deckId: session.deckIdForGames });
    container.querySelector('#btnQuizToggle').onclick = () => {
      session.quizMode = !session.quizMode;
      session.peeked = false;
      App.Audio.sfx.flip();
      render(container);
    };

    container.querySelectorAll('[data-jump]').forEach(dot => {
      dot.onclick = () => goIndex(container, Number(dot.dataset.jump));
    });

    container.querySelector('#fcFront').onclick = () => toggleFlip(container, true);
    container.querySelector('#btnFlipToBack').onclick = (e) => { e.stopPropagation(); toggleFlip(container, true); };
    container.querySelector('#btnFlipToFront').onclick = (e) => { e.stopPropagation(); toggleFlip(container, false); };

    container.querySelector('#fcArtBox').onclick = (e) => triggerScene(container, e);
    container.querySelector('#btnPlayScene').onclick = (e) => triggerScene(container, e);

    container.querySelector('#btnSpeakNorm').onclick = (e) => { e.stopPropagation(); App.Audio.speak(card.word, false); };
    container.querySelector('#btnSpeakSlow').onclick = (e) => { e.stopPropagation(); App.Audio.speak(card.word, true); };
    container.querySelector('#btnSpeakBack').onclick = (e) => { e.stopPropagation(); App.Audio.speak(card.word, false); };
    container.querySelector('#btnVietRead').onclick = (e) => { e.stopPropagation(); App.Audio.speak(card.word, true); };
    container.querySelector('#btnSpeakSentence').onclick = (e) => { e.stopPropagation(); App.Audio.speak(card.exampleEn, false); };

    container.querySelector('#btnSyllableToggle').onclick = (e) => {
      e.stopPropagation();
      App.Store.updateSettings({ showSyllables: !App.Store.getSettings().showSyllables });
      App.Audio.sfx.flip();
      render(container);
    };

    const peekBtn = container.querySelector('#btnPeekOnce');
    if (peekBtn) {
      peekBtn.onclick = (e) => { e.stopPropagation(); session.peeked = true; App.Audio.sfx.flip(); render(container); };
    }

    container.querySelector('#tabLearn').onclick = (e) => { e.stopPropagation(); session.backTab = 'learn'; render(container); };
    container.querySelector('#tabChallenge').onclick = (e) => { e.stopPropagation(); session.backTab = 'challenge'; render(container); };

    // Bind Micro-challenge events
    const btnResetCh = container.querySelector('#btnResetCh');
    if (btnResetCh) {
      btnResetCh.onclick = (e) => {
        e.stopPropagation();
        delete session.challengeDone[key];
        delete session.spellInputs[key];
        render(container);
      };
    }

    container.querySelectorAll('[data-letter]').forEach(btn => {
      btn.onclick = (e) => {
        e.stopPropagation();
        if (session.challengeDone[key]) return;
        const ch = card.challenge;
        const filled = session.spellInputs[key];
        const nextEmpty = filled.indexOf(null);
        if (nextEmpty === -1) return;
        const letter = btn.dataset.letter;
        if (letter === ch.answers[nextEmpty]) {
          filled[nextEmpty] = letter;
          if (filled.every(v => v !== null)) {
            session.challengeDone[key] = true;
            session.sessionXp += 10;
            session.sessionCoins += 5;
            App.Store.addRewards(10, 5, false);
            App.Router.refreshTopbar();
            App.Audio.sfx.correct();
            App.Audio.confetti(20);
            App.Audio.speak(card.word, false);
          } else {
            App.Audio.sfx.flip();
          }
          render(container);
        } else {
          App.Audio.sfx.wrong();
          const fb = container.querySelector('#chFeedback');
          if (fb) {
            fb.textContent = `🙈 Chữ "${letter}" chưa đúng vị trí này, thử chữ khác nhé!`;
            fb.style.color = 'var(--danger)';
          }
        }
      };
    });

    container.querySelectorAll('[data-opt]').forEach(btn => {
      btn.onclick = (e) => {
        e.stopPropagation();
        if (session.challengeDone[key]) return;
        const opt = card.challenge.options[Number(btn.dataset.opt)];
        if (opt.correct) {
          session.challengeDone[key] = true;
          session.sessionXp += 10;
          session.sessionCoins += 5;
          App.Store.addRewards(10, 5, false);
          App.Router.refreshTopbar();
          App.Audio.sfx.correct();
          App.Audio.confetti(20);
          render(container);
        } else {
          App.Audio.sfx.wrong();
          btn.classList.add('btn-danger');
          const fb = container.querySelector('#chFeedback');
          if (fb) {
            fb.textContent = '🤔 Chưa đúng lắm, bé thử chọn đáp án khác nha!';
            fb.style.color = 'var(--danger)';
          }
        }
      };
    });

    container.querySelector('#btnPrevCard').onclick = () => goIndex(container, session.index - 1);
    container.querySelector('#btnNextCard').onclick = () => goIndex(container, session.index + 1);
    container.querySelectorAll('[data-rate]').forEach(btn => {
      btn.onclick = () => rateCard(container, btn.dataset.rate);
    });
  }

  function rerender() {
    if (session && lastContainer) render(lastContainer);
  }

  App.FlashcardEngine = { mount, cleanup, rerender };
})(window.LuyenTuKids);
