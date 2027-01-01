// ============================================================================
// flashcard-engine.js — IELTS Interactive 3D Flashcard + Cambridge Multi-Meanings + SRS
//   (NO Vietnamese phonetic reading — pure Cambridge IPA + Polysemy senses!)
// ============================================================================
window.LuyenTuIELTS = window.LuyenTuIELTS || {};

(function (App) {
  let session = null;
  let lastContainer = null;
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
      new RegExp(`\\b(${escapedWord}[a-z]*)\\b`, 'ig'),
      '<mark style="padding:1px 5px;border-radius:6px;background:rgba(245,158,11,0.26);font-weight:900;">$1</mark>'
    );
  }

  function cambridgeLinkFor(card) {
    if (card.cambridgeUrl) return card.cambridgeUrl;
    const slug = encodeURIComponent(String(card.word || '').trim().toLowerCase().replace(/\s+/g, '-'));
    return `https://dictionary.cambridge.org/dictionary/english/${slug}`;
  }

  function cleanup() {
    if (keyHandler) {
      window.removeEventListener('keydown', keyHandler);
      keyHandler = null;
    }
    clearTimeout(sceneTimer);
  }

  function mount(container, opts) {
    lastContainer = container;
    cleanup();
    const mode = (opts && opts.mode) || 'deck';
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
          <div style="font-size:48px;">🎉🏆</div>
          <h2 style="margin:10px 0 6px;font-weight:900;">Bạn đã ôn sạch hàng đợi SRS hôm nay!</h2>
          <p style="color:var(--text-muted);margin:0 0 18px;">Hãy luyện thêm bằng 5 Mini Game IELTS hoặc nạp thêm bộ từ vựng Band 8.0+ từ skill <code>lam-flashcard-ielts</code>.</p>
          <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">
            <button class="btn btn-primary" id="btnBackDashEmpty">🏠 Về Trang Chủ</button>
            <button class="btn btn-secondary" id="btnPlayGamesEmpty">🎮 Chơi Mini Game IELTS</button>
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
      backTab: 'learn', // 'learn' | 'senses' | 'challenge'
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
      if (e.code === 'Space') { e.preventDefault(); toggleFlip(container); }
      else if (e.code === 'ArrowRight') goIndex(container, session.index + 1);
      else if (e.code === 'ArrowLeft') goIndex(container, session.index - 1);
      else if (e.key.toLowerCase() === 'a') App.Audio.speak(currentItem().card.word, false);
      else if (e.key.toLowerCase() === 's') App.Audio.speak(currentItem().card.word, true);
    };
    window.addEventListener('keydown', keyHandler);
  }

  function currentItem() { return session.items[session.index]; }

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
      reaction.textContent = currentItem().card.reactionText || '✨ Tư duy hình ảnh học thuật!';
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
      if (prev !== 'easy') { session.sessionXp += 12; session.sessionCoins += 6; }
      App.Audio.sfx.mastered();
      App.Audio.confetti(22);
      App.Audio.showToast('🌟 Nắm vững! +12⭐ & +6💰');
    } else if (rating === 'hard') {
      session.sessionXp += 5;
      session.sessionCoins += 3;
      App.Audio.sfx.flip();
      App.Audio.showToast('🤔 Đã đặt lịch ôn sớm sau 12 giờ! +5⭐');
    } else {
      App.Audio.sfx.wrong();
      App.Audio.showToast('😵 Đã đưa vào danh sách ôn lại ngay!');
    }

    App.Router.refreshTopbar();

    const allMastered = session.items.every(it => session.sessionRatings[`${it.deckId}::${it.card.id}`] === 'easy');
    if (allMastered) {
      session.completed = true;
      App.Audio.confetti(38);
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

  function buildSensesHtml(card) {
    const list = Array.isArray(card.otherMeanings) ? card.otherMeanings : [];
    const camUrl = cambridgeLinkFor(card);
    if (!list.length) {
      return `
        <div class="sense-item" style="flex-direction:column;gap:6px;">
          <strong style="font-size:13.5px;">📘 Từ này chủ yếu mang 1 lớp nghĩa học thuật chuyên sâu trong IELTS.</strong>
          <div style="font-size:12.8px;color:var(--text-muted);">
            Bạn có thể xem thêm các thành ngữ (idioms), phrasal verbs và ví dụ thực tế trên từ điển gốc:
          </div>
          <a href="${escapeHtml(camUrl)}" target="_blank" rel="noopener" class="cambridge-link" style="align-self:flex-start;">
            📖 Tra "${escapeHtml(card.word)}" trên Cambridge Dictionary ↗
          </a>
        </div>
      `;
    }

    return `
      <div class="sense-list">
        ${list.map((s, idx) => `
          <div class="sense-item">
            <div style="min-width:0;flex:1;">
              <div>
                <span class="sense-pos">${escapeHtml(s.pos || 'sense')}</span>
                ${s.context ? `<span class="sense-ctx">${escapeHtml(s.context)}</span>` : ''}
                <strong style="font-size:13.5px;margin-left:5px;">${escapeHtml(s.meaningVi)}</strong>
              </div>
              <div style="font-size:12.2px;color:var(--text-muted);margin-top:2px;">${escapeHtml(s.defEn || '')}</div>
              ${s.exampleEn ? `<div style="font-size:12.5px;font-style:italic;margin-top:3px;">"${highlightWord(s.exampleEn, card.word)}"</div>` : ''}
            </div>
            ${s.exampleEn ? `<button type="button" class="btn btn-outline btn-sm" data-speak-sense="${idx}" style="flex-shrink:0;" title="Nghe câu ví dụ">🔊</button>` : ''}
          </div>
        `).join('')}
      </div>
    `;
  }

  function buildChallengeHtml(card, key) {
    const ch = card.challenge;
    if (!ch) return '<p style="color:var(--text-muted);font-size:13px;">Thẻ này chưa có thử thách nhanh.</p>';
    const done = !!session.challengeDone[key];

    if (ch.type === 'spell') {
      if (!session.spellInputs[key]) {
        session.spellInputs[key] = done ? [...ch.answers] : ch.answers.map(() => null);
      }
      const filled = session.spellInputs[key];
      let blankIdx = 0;

      const slotsHtml = ch.template.map(char => {
        if (char !== null) return `<span class="spell-slot">${escapeHtml(char)}</span>`;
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
        <div style="display:flex;flex-wrap:wrap;gap:5px;margin:10px 0;">${slotsHtml}</div>
        <div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;">
          <span style="font-size:12.5px;font-weight:700;color:var(--text-muted);">Chọn chữ:</span>
          ${choicesHtml}
        </div>
        <div id="chFeedback" style="min-height:22px;margin-top:8px;font-size:13px;font-weight:800;color:${done ? 'var(--success)' : 'var(--text)'};">
          ${done ? '🎉 Xuất sắc! Đạt chuẩn chính tả IELTS (+12⭐ & +6💰)!' : ''}
        </div>
      `;
    }

    return `
      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
        <strong style="font-size:13.5px;">${escapeHtml(ch.prompt)}</strong>
        <button type="button" class="btn btn-outline btn-sm" id="btnResetCh">↺ Làm lại</button>
      </div>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(175px,1fr));gap:10px;margin-top:12px;">
        ${ch.options.map((opt, idx) => `
          <button type="button" class="btn ${done && opt.correct ? 'btn-success' : 'btn-outline'}" data-opt="${idx}" ${done ? 'disabled' : ''}>
            ${escapeHtml(opt.label)}
          </button>
        `).join('')}
      </div>
      <div id="chFeedback" style="min-height:22px;margin-top:10px;font-size:13px;font-weight:800;color:${done ? 'var(--success)' : 'var(--text)'};">
        ${done ? '🎉 Chính xác! Bạn nắm rất chắc từ vựng IELTS này (+12⭐ & +6💰)!' : ''}
      </div>
    `;
  }

  function render(container) {
    if (session.completed) {
      container.innerHTML = `
        <div class="card" style="padding:36px 24px;text-align:center;max-width:600px;margin:20px auto;">
          <div style="font-size:52px;">🏆🎓✨</div>
          <h2 style="margin:10px 0 6px;font-size:24px;font-weight:900;">Xuất sắc! Hoàn thành phiên học IELTS!</h2>
          <p style="color:var(--text-muted);margin:0 0 18px;font-size:14.5px;">
            Phần thưởng phiên học: <strong>+${session.sessionXp} ⭐ XP</strong> và <strong>+${session.sessionCoins} 💰 Xu</strong>.<br/>
            Chuyển ngay sang Đấu trường Mini Game để luyện phản xạ Paraphrase & chính tả IELTS Listening nhé!
          </p>
          <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">
            <button class="btn btn-primary" id="btnGoMiniGames">🎮 Chơi Mini Game bộ này</button>
            <button class="btn btn-outline" id="btnReplayDeck">🔄 Ôn lại từ đầu</button>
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
      ratingNow === 'hard' ? '🤔 Ôn sớm (12h)' :
      ratingNow === 'again' ? '😵 Cần học lại' : '✨ Từ mới';

    const syllablesHtml = (card.syllables || []).map((s, idx) => `
      <span class="syl-chip ${s.stress ? 'stress' : ''}" title="${s.stress ? 'Trọng âm chính' : 'Âm tiết phụ'}">${escapeHtml(s.text)}</span>
      ${idx < card.syllables.length - 1 ? '<span style="font-weight:900;color:var(--text-muted);">·</span>' : ''}
    `).join('');

    const mysteryHtml = card.word.split('').map((ch, idx) => `
      <span class="spell-slot">${idx === 0 ? escapeHtml(ch.toUpperCase()) : '?'}</span>
    `).join('');

    const dotsHtml = session.items.map((it, idx) => {
      const r = session.sessionRatings[`${it.deckId}::${it.card.id}`] || App.Store.getCardSRS(it.deckId, it.card.id).lastRating || '';
      return `<button type="button" class="p-dot ${r} ${idx === session.index ? 'active' : ''}" data-jump="${idx}" title="${escapeHtml(it.card.word)}"></button>`;
    }).join('');

    const synList = Array.isArray(card.synonyms) ? card.synonyms : [];
    const otherList = Array.isArray(card.otherMeanings) ? card.otherMeanings : [];
    const camUrl = cambridgeLinkFor(card);

    container.innerHTML = `
      <div class="study-wrap">
        <div class="study-toolbar">
          <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
            <button type="button" class="btn btn-outline btn-sm" id="btnBackDash">← Quay lại</button>
            <strong style="font-size:15px;">${escapeHtml(session.title)}</strong>
            <span class="pill">${session.index + 1} / ${session.items.length}</span>
            <div class="progress-dots">${dotsHtml}</div>
          </div>
          <div style="display:flex;align-items:center;gap:7px;flex-wrap:wrap;">
            <button type="button" class="btn btn-sm ${session.quizMode ? 'btn-primary' : 'btn-outline'}" id="btnQuizToggle">
              ${session.quizMode ? '🙈 Đang ẩn từ' : '👁️ Ẩn chữ thử trí nhớ'}
            </button>
            <button type="button" class="btn btn-outline btn-sm" id="btnSwitchGames">🎮 Mini Game bộ này</button>
          </div>
        </div>

        <div class="fc-scene">
          <div id="fcCardInner" class="fc-card-inner ${session.flipped ? 'is-flipped' : ''}">

            <!-- FRONT FACE -->
            <div id="fcFront" class="fc-face fc-face-front" style="border-color:${escapeHtml(card.accentBorder || '#1d4ed8')};">
              <div id="fcArtBox" class="fc-art-box" style="background:${card.artBg || '#eff6ff'};" title="Chạm sơ đồ để xem minh họa động!">
                <div class="fc-svg-mount">${card.svg}</div>
                <button type="button" id="btnPlayScene" class="fc-tap-btn">✨ Chạm minh họa!</button>
                <div id="fcReaction" class="fc-reaction-pill hidden"></div>
              </div>

              <div class="fc-front-info">
                <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
                  <div style="display:flex;gap:6px;flex-wrap:wrap;">
                    <span class="pill pill-band">${escapeHtml(card.level || 'IELTS Band 7.0+')}</span>
                    <span class="pill">${escapeHtml(card.pos || 'academic')}</span>
                    ${otherList.length ? `<span class="pill" style="background:rgba(13,148,136,0.14);border-color:rgba(13,148,136,0.4);">📚 +${otherList.length} nghĩa khác</span>` : ''}
                  </div>
                  <span style="font-size:12px;font-weight:700;color:var(--text-muted);">${statusLabel}</span>
                </div>

                <div style="margin:auto 0;padding:10px 0;">
                  ${hideWord ? `
                    <div style="display:flex;flex-wrap:wrap;gap:5px;">${mysteryHtml}</div>
                    <div style="margin-top:10px;display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
                      <span style="font-size:13px;color:var(--text-muted);font-weight:600;">🎧 Nghe loa & xem biểu đồ đoán từ IELTS!</span>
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
                    <button type="button" id="btnSpeakSlow" class="btn btn-outline btn-sm" title="Đọc chậm 0.65x để bắt trọng âm & âm cuối">🐢 Đọc chậm</button>
                    <button type="button" id="btnSyllableToggle" class="btn btn-outline btn-sm">✂️ ${settings.showSyllables ? 'Ẩn tách âm' : 'Hiện tách âm'}</button>
                  </div>
                  <div style="display:flex;align-items:center;justify-content:space-between;padding-top:10px;border-top:1px solid var(--border);font-size:12.5px;color:var(--text-muted);">
                    <span>Nhấn thẻ hoặc <kbd style="padding:2px 6px;border-radius:6px;background:var(--surface-soft);border:1px solid var(--border);font-family:var(--font-mono);">Space</kbd></span>
                    <button type="button" id="btnFlipToBack" style="border:none;background:transparent;color:var(--primary);font-weight:800;font-size:13px;">
                      Lật xem nghĩa, Nghĩa khác & Paraphrase ↻
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <!-- BACK FACE (CAMBRIDGE DICTIONARY IPA + MULTI-MEANINGS — NO VIETNAMESE PHONETICS!) -->
            <div id="fcBack" class="fc-face fc-face-back" style="border-color:${escapeHtml(card.accentBorder || '#1d4ed8')};">
              <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:10px;padding-bottom:9px;border-bottom:1px solid var(--border);">
                <div style="min-width:0;display:flex;flex-direction:column;gap:5px;">
                  <div style="display:flex;flex-wrap:wrap;align-items:baseline;gap:8px;">
                    <span style="font-size:20.5px;font-weight:900;line-height:1.18;">${escapeHtml(card.meaningVi)}</span>
                    <span class="pill" style="font-weight:900;">${escapeHtml(card.word)}</span>
                  </div>
                  <div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;">
                    <span style="font-family:var(--font-mono);font-size:13px;font-weight:700;color:var(--text-muted);">UK ${escapeHtml(card.ipaUK || '')}${card.ipaUS && card.ipaUS !== card.ipaUK ? ` · US ${escapeHtml(card.ipaUS)}` : ''}</span>
                    <button type="button" id="btnSpeakBack" class="btn btn-outline btn-sm" style="padding:3px 9px;font-size:12px;">🔊 Nghe</button>
                    <button type="button" id="btnSpeakBackSlow" class="btn btn-outline btn-sm" style="padding:3px 9px;font-size:12px;">🐢 Chậm</button>
                    <a href="${escapeHtml(camUrl)}" target="_blank" rel="noopener" class="cambridge-link" title="Mở mục từ trên Cambridge Dictionary">📖 Cambridge ↗</a>
                  </div>
                  <div style="font-size:12.6px;color:var(--text-muted);">${escapeHtml(card.defEn || '')}</div>
                </div>
                <button type="button" id="btnFlipToFront" class="btn btn-outline btn-sm" style="flex-shrink:0;">↻ Mặt trước</button>
              </div>

              <!-- 3 Clean Tabs: Main Usage | Cambridge Other Meanings | Quick Challenge -->
              <div class="fc-tabs" style="flex-wrap:wrap;">
                <button type="button" id="tabLearn" class="fc-tab-btn ${session.backTab === 'learn' ? 'active' : ''}">📖 Paraphrase & Ví dụ</button>
                <button type="button" id="tabSenses" class="fc-tab-btn ${session.backTab === 'senses' ? 'active' : ''}">
                  📚 Nghĩa khác (Cambridge)${otherList.length ? ` · ${otherList.length}` : ''}
                </button>
                <button type="button" id="tabChallenge" class="fc-tab-btn ${session.backTab === 'challenge' ? 'active' : ''}">
                  ⚡ Thử thách ${session.challengeDone[key] ? '✅' : '+12⭐'}
                </button>
              </div>

              <!-- Panel 1: Paraphrase, Collocation, Example & Examiner Tip -->
              <div id="panelLearn" class="${session.backTab === 'learn' ? '' : 'hidden'}" style="flex:1;display:flex;flex-direction:column;justify-content:center;gap:8px;">
                <div class="syn-row">
                  ${synList.length ? `
                    <strong style="color:var(--text-muted);">Paraphrase:</strong>
                    ${synList.map(s => `<span class="syn-chip">${escapeHtml(s)}</span>`).join('')}
                  ` : ''}
                  ${card.wordFamily ? `<span style="color:var(--text-muted);margin-left:4px;">· <strong>Họ từ:</strong> ${escapeHtml(card.wordFamily)}</span>` : ''}
                </div>

                ${card.collocationEn ? `
                  <div style="display:flex;flex-wrap:wrap;align-items:center;gap:7px;font-size:12.8px;">
                    <strong style="color:var(--text-muted);">Collocation Band 8+:</strong>
                    <span class="pill" style="background:rgba(13,148,136,0.13);border-color:rgba(13,148,136,0.4);font-weight:800;">${escapeHtml(card.collocationEn)}</span>
                    <span style="color:var(--text-muted);">${escapeHtml(card.collocationVi || '')}</span>
                  </div>
                ` : ''}

                <div class="fc-example-box">
                  <div style="min-width:0;">
                    <div style="font-size:13.8px;font-weight:700;line-height:1.38;">${highlightWord(card.exampleEn, card.word)}</div>
                    <div style="font-size:12.4px;color:var(--text-muted);margin-top:3px;">${escapeHtml(card.exampleVi || '')}</div>
                  </div>
                  <button type="button" id="btnSpeakSentence" class="btn btn-primary btn-sm" style="flex-shrink:0;">🔊 Câu</button>
                </div>

                <div class="fc-tip-box">
                  <strong>🎓 Mẹo Giám khảo IELTS: </strong>${card.tip || 'Ghi nhớ từ trong ngữ cảnh Collocation để tăng điểm Lexical Resource.'}
                  ${otherList.length ? ` <button type="button" id="btnJumpSenses" style="border:none;background:transparent;color:var(--primary);font-weight:900;text-decoration:underline;padding:0;margin-left:4px;">Xem ${otherList.length} nghĩa khác →</button>` : ''}
                </div>
              </div>

              <!-- Panel 2: Cambridge Dictionary Other Meanings / Polysemy -->
              <div id="panelSenses" class="${session.backTab === 'senses' ? '' : 'hidden'}" style="flex:1;display:flex;flex-direction:column;justify-content:center;">
                ${buildSensesHtml(card)}
              </div>

              <!-- Panel 3: Quick Challenge -->
              <div id="panelChallenge" class="${session.backTab === 'challenge' ? '' : 'hidden'}" style="flex:1;display:flex;flex-direction:column;justify-content:center;">
                ${buildChallengeHtml(card, key)}
              </div>
            </div>

          </div>
        </div>

        <div class="srs-bar">
          <button type="button" id="btnPrevCard" class="btn btn-outline">◀ Trước</button>
          <div class="srs-rate-group">
            <button type="button" class="btn btn-danger" data-rate="again">😵 Chưa nhớ</button>
            <button type="button" class="btn btn-warning" data-rate="hard">🤔 Hơi quên</button>
            <button type="button" class="btn btn-success" data-rate="easy">🌟 Nắm vững! (+12⭐)</button>
          </div>
          <button type="button" id="btnNextCard" class="btn btn-outline">Sau ▶</button>
        </div>
      </div>
    `;

    // Events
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
    container.querySelector('#btnSpeakBackSlow').onclick = (e) => { e.stopPropagation(); App.Audio.speak(card.word, true); };
    container.querySelector('#btnSpeakSentence').onclick = (e) => { e.stopPropagation(); App.Audio.speak(card.exampleEn, false); };

    container.querySelectorAll('[data-speak-sense]').forEach(btn => {
      btn.onclick = (e) => {
        e.stopPropagation();
        const s = otherList[Number(btn.dataset.speakSense)];
        if (s && s.exampleEn) App.Audio.speak(s.exampleEn, false);
      };
    });

    container.querySelector('#btnSyllableToggle').onclick = (e) => {
      e.stopPropagation();
      App.Store.updateSettings({ showSyllables: !App.Store.getSettings().showSyllables });
      App.Audio.sfx.flip();
      render(container);
    };

    const peekBtn = container.querySelector('#btnPeekOnce');
    if (peekBtn) peekBtn.onclick = (e) => { e.stopPropagation(); session.peeked = true; App.Audio.sfx.flip(); render(container); };

    container.querySelector('#tabLearn').onclick = (e) => { e.stopPropagation(); session.backTab = 'learn'; render(container); };
    container.querySelector('#tabSenses').onclick = (e) => { e.stopPropagation(); session.backTab = 'senses'; render(container); };
    container.querySelector('#tabChallenge').onclick = (e) => { e.stopPropagation(); session.backTab = 'challenge'; render(container); };
    const jumpSenses = container.querySelector('#btnJumpSenses');
    if (jumpSenses) jumpSenses.onclick = (e) => { e.stopPropagation(); session.backTab = 'senses'; render(container); };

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
            session.sessionXp += 12;
            session.sessionCoins += 6;
            App.Store.addRewards(12, 6, false);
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
          if (fb) { fb.textContent = `🙈 Chữ "${letter}" chưa đúng vị trí này, thử lại nhé!`; fb.style.color = 'var(--danger)'; }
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
          session.sessionXp += 12;
          session.sessionCoins += 6;
          App.Store.addRewards(12, 6, false);
          App.Router.refreshTopbar();
          App.Audio.sfx.correct();
          App.Audio.confetti(20);
          render(container);
        } else {
          App.Audio.sfx.wrong();
          btn.classList.add('btn-danger');
          const fb = container.querySelector('#chFeedback');
          if (fb) { fb.textContent = '🤔 Chưa chính xác, thử chọn đáp án khác nhé!'; fb.style.color = 'var(--danger)'; }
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
})(window.LuyenTuIELTS);
