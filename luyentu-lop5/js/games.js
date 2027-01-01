// ============================================================================
// games.js — 5 Luyentu.com-Style Interactive Mini Games for Grade 5
//   1. Quiz (Trắc nghiệm 4 đáp án)
//   2. Matching (Ghép đôi Nối từ)
//   3. Typing (Đánh máy Gõ từ)
//   4. Listening (Nghe & Viết chính tả)
//   5. Blitz (Phản xạ tốc độ 45 giây Đúng/Sai)
// ============================================================================
window.LuyenTuKids = window.LuyenTuKids || {};

(function (App) {
  let activeTimer = null;
  let keyHandler = null;
  let currentDeckId = null;

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function shuffle(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function cleanup() {
    clearInterval(activeTimer);
    activeTimer = null;
    if (keyHandler) {
      window.removeEventListener('keydown', keyHandler);
      keyHandler = null;
    }
  }

  function getDistractorPool(deck) {
    const allCards = [];
    App.Store.getAllDecks().forEach(d => d.cards.forEach(c => allCards.push(c)));
    const seen = new Set();
    const unique = [];
    [...deck.cards, ...allCards].forEach(c => {
      const k = c.word.toLowerCase();
      if (!seen.has(k)) {
        seen.add(k);
        unique.push(c);
      }
    });
    return unique;
  }

  const GAME_META = [
    {
      id: 'quiz',
      icon: '🎯',
      bg: 'rgba(79,70,229,0.14)',
      title: 'Trắc Nghiệm Siêu Tốc',
      desc: 'Nhìn tranh động & nghe loa, chọn nhanh 1 trong 4 đáp án đúng để nhân chuỗi Combo!'
    },
    {
      id: 'matching',
      icon: '🧩',
      bg: 'rgba(16,185,129,0.15)',
      title: 'Ghép Đôi Nối Từ',
      desc: 'Nối từ tiếng Anh (có phát âm) với nghĩa tiếng Việt thật nhanh và chính xác.'
    },
    {
      id: 'typing',
      icon: '⌨️',
      bg: 'rgba(249,115,22,0.15)',
      title: 'Đánh Máy Gõ Từ',
      desc: 'Nhìn tranh & nghĩa tiếng Việt, tự gõ chính xác từ tiếng Anh (có gợi ý Đọc kiểu Việt).'
    },
    {
      id: 'listening',
      icon: '🎧',
      bg: 'rgba(14,165,233,0.15)',
      title: 'Nghe & Viết Chính Tả',
      desc: 'Luyện tai nghe chuẩn Cambridge Flyers: nghe đọc chuẩn/chậm rồi viết lại đúng từ.'
    },
    {
      id: 'blitz',
      icon: '⚡',
      bg: 'rgba(236,72,153,0.15)',
      title: 'Phản Xạ Tốc Độ 45s',
      desc: 'Thử thách siêu tốc: chọn ĐÚNG hay SAI liên hoàn trong 45 giây để lập kỷ lục mới!'
    }
  ];

  function mount(container, opts) {
    cleanup();
    const decks = App.Store.getAllDecks();
    currentDeckId = (opts && opts.deckId) || currentDeckId || decks[0].id;
    const gameType = opts && opts.game;

    if (gameType) {
      startGame(container, gameType, currentDeckId);
    } else {
      renderHub(container);
    }
  }

  function renderHub(container) {
    cleanup();
    const decks = App.Store.getAllDecks();
    const deck = App.Store.getDeckById(currentDeckId);
    const best = App.Store.getProfile().bestScores || {};

    container.innerHTML = `
      <div style="max-width:980px;margin:0 auto;">
        <div class="section-head" style="margin-top:0;">
          <div>
            <h2 class="section-title">🎮 Đấu Trường Mini Game (Kiểu Luyentu.com)</h2>
            <p style="margin:4px 0 0;color:var(--text-muted);font-size:13.5px;">
              Chọn bộ thẻ muốn luyện rồi chinh phục cả 5 trò chơi để săn ⭐ Sao và 💰 Xu thưởng!
            </p>
          </div>
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <label style="font-size:13px;font-weight:800;color:var(--text-muted);">Bộ từ đang chơi:</label>
            <select id="gameDeckSelect" style="padding:8px 12px;border-radius:11px;border:1.5px solid var(--border);background:var(--surface);font-weight:800;font-size:13.5px;">
              ${decks.map(d => `<option value="${d.id}" ${d.id === deck.id ? 'selected' : ''}>${d.topicEmoji || '📘'} ${escapeHtml(d.title)} (${d.cards.length} từ)</option>`).join('')}
            </select>
          </div>
        </div>

        <div class="game-hub-grid">
          ${GAME_META.map(g => `
            <button type="button" class="game-tile" data-start-game="${g.id}">
              <div style="display:flex;align-items:center;justify-content:space-between;width:100%;">
                <div class="game-tile-icon" style="background:${g.bg};">${g.icon}</div>
                <span class="pill">🏆 Kỷ lục: ${best[g.id] || 0}</span>
              </div>
              <h4>${g.title}</h4>
              <p>${g.desc}</p>
              <div style="margin-top:auto;padding-top:8px;font-size:13px;font-weight:900;color:var(--primary);">Chơi ngay →</div>
            </button>
          `).join('')}
        </div>

        <div class="card" style="margin-top:18px;padding:16px 20px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px;">
          <div>
            <strong>💡 Mẹo học hiệu quả của cô giáo:</strong>
            <span style="font-size:13.5px;color:var(--text-muted);"> Học 1 vòng Flashcard động trước → Chơi Trắc nghiệm & Nối từ → Thử sức Gõ từ & Nghe viết → Bứt tốc với Phản xạ 45s!</span>
          </div>
          <button type="button" class="btn btn-outline btn-sm" id="btnHubToFlashcard">🃏 Học lại Flashcard bộ này</button>
        </div>
      </div>
    `;

    container.querySelector('#gameDeckSelect').onchange = (e) => {
      currentDeckId = e.target.value;
    };
    container.querySelectorAll('[data-start-game]').forEach(btn => {
      btn.onclick = () => startGame(container, btn.dataset.startGame, currentDeckId);
    });
    container.querySelector('#btnHubToFlashcard').onclick = () => App.Router.go('flashcard', { deckId: currentDeckId });
  }

  function renderResultScreen(container, gameId, stats) {
    cleanup();
    const isRecord = App.Store.updateBestScore(gameId, stats.score);
    App.Store.addRewards(stats.xp, stats.coins, true);
    App.Router.refreshTopbar();
    App.Audio.sfx.mastered();
    App.Audio.confetti(34);

    const meta = GAME_META.find(g => g.id === gameId);
    container.innerHTML = `
      <div class="card" style="max-width:560px;margin:20px auto;padding:32px 24px;text-align:center;">
        <div style="font-size:50px;">${stats.accuracy >= 80 ? '🏆🎉' : stats.accuracy >= 50 ? '🌟👏' : '💪✨'}</div>
        <h2 style="margin:10px 0 4px;font-size:23px;font-weight:900;">Hoàn thành: ${meta.title}!</h2>
        ${isRecord ? '<div class="pill" style="background:rgba(245,158,11,0.2);border-color:rgba(245,158,11,0.55);margin:6px 0;">🔥 KỶ LỤC MỚI CỦA BÉ!</div>' : ''}
        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin:18px 0;">
          <div style="padding:12px;border-radius:14px;background:var(--surface-soft);border:1px solid var(--border);">
            <div style="font-size:22px;font-weight:900;color:var(--primary);">${stats.score}</div>
            <div style="font-size:12px;color:var(--text-muted);font-weight:700;">Điểm số</div>
          </div>
          <div style="padding:12px;border-radius:14px;background:var(--surface-soft);border:1px solid var(--border);">
            <div style="font-size:22px;font-weight:900;color:var(--success);">+${stats.xp} ⭐</div>
            <div style="font-size:12px;color:var(--text-muted);font-weight:700;">Sao XP</div>
          </div>
          <div style="padding:12px;border-radius:14px;background:var(--surface-soft);border:1px solid var(--border);">
            <div style="font-size:22px;font-weight:900;color:var(--warning);">+${stats.coins} 💰</div>
            <div style="font-size:12px;color:var(--text-muted);font-weight:700;">Xu thưởng</div>
          </div>
        </div>
        <p style="font-size:13.5px;color:var(--text-muted);margin:0 0 18px;">${escapeHtml(stats.summary)}</p>
        <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">
          <button type="button" class="btn btn-primary" id="btnReplayGame">🔄 Chơi lại</button>
          <button type="button" class="btn btn-outline" id="btnBackGameHub">🎮 Chọn game khác</button>
          <button type="button" class="btn btn-outline" id="btnResToDash">🏠 Trang chủ</button>
        </div>
      </div>
    `;
    container.querySelector('#btnReplayGame').onclick = () => startGame(container, gameId, currentDeckId);
    container.querySelector('#btnBackGameHub').onclick = () => renderHub(container);
    container.querySelector('#btnResToDash').onclick = () => App.Router.go('dashboard');
  }

  function startGame(container, gameType, deckId) {
    cleanup();
    currentDeckId = deckId;
    const deck = App.Store.getDeckById(deckId);
    if (gameType === 'quiz') runQuiz(container, deck);
    else if (gameType === 'matching') runMatching(container, deck);
    else if (gameType === 'typing') runTyping(container, deck);
    else if (gameType === 'listening') runListening(container, deck);
    else if (gameType === 'blitz') runBlitz(container, deck);
    else renderHub(container);
  }

  // ==========================================================================
  // GAME 1: QUIZ (TRẮC NGHIỆM 4 ĐÁP ÁN)
  // ==========================================================================
  function runQuiz(container, deck) {
    const pool = getDistractorPool(deck);
    const questions = shuffle(deck.cards).map((card, idx) => {
      const askEnglish = idx % 2 === 1;
      const distractors = shuffle(pool.filter(c => c.word.toLowerCase() !== card.word.toLowerCase())).slice(0, 3);
      const options = shuffle([card, ...distractors]);
      return { card, askEnglish, options };
    });

    let qIdx = 0;
    let score = 0;
    let correctCount = 0;
    let combo = 0;
    let answered = false;

    function draw() {
      const q = questions[qIdx];
      container.innerHTML = `
        <div class="game-stage">
          <div class="game-header">
            <div style="display:flex;align-items:center;gap:10px;">
              <button type="button" class="btn btn-outline btn-sm" id="btnQuitGame">← Đấu trường</button>
              <strong>🎯 Trắc Nghiệm · ${escapeHtml(deck.title)}</strong>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <span class="pill">Câu ${qIdx + 1}/${questions.length}</span>
              <span class="pill">🔥 Combo x${Math.max(1, combo)}</span>
              <span class="pill">⭐ ${score} điểm</span>
            </div>
          </div>

          <div class="game-card-panel">
            <div style="display:grid;grid-template-columns:160px 1fr;gap:18px;align-items:center;">
              <div style="background:${q.card.artBg || '#eef2ff'};border-radius:18px;padding:10px;border:2px solid ${q.card.accentBorder || 'var(--border)'};">
                ${q.card.svg}
              </div>
              <div>
                <div class="pill" style="margin-bottom:8px;">${q.askEnglish ? 'Chọn TỪ TIẾNG ANH đúng với nghĩa & tranh' : 'Chọn NGHĨA TIẾNG VIỆT đúng'}</div>
                <div style="font-size:28px;font-weight:900;line-height:1.2;">
                  ${q.askEnglish ? escapeHtml(q.card.meaningVi) : escapeHtml(q.card.word)}
                </div>
                ${!q.askEnglish ? `
                  <div style="margin-top:8px;display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
                    <button type="button" class="btn btn-primary btn-sm" id="btnQuizSpeak">🔊 Nghe phát âm</button>
                    <button type="button" class="btn btn-outline btn-sm" id="btnQuizSlow">🐢 Đọc chậm</button>
                  </div>
                ` : `<div style="margin-top:6px;font-size:13px;color:var(--text-muted);">${escapeHtml(q.card.defEn)}</div>`}
              </div>
            </div>

            <div class="quiz-options">
              ${q.options.map((opt, idx) => `
                <button type="button" class="quiz-opt" data-qopt="${idx}">
                  <span class="pill">${['A', 'B', 'C', 'D'][idx]}</span>
                  <span>${escapeHtml(q.askEnglish ? opt.word : opt.meaningVi)}</span>
                </button>
              `).join('')}
            </div>

            <div id="quizFeedback" style="min-height:44px;margin-top:16px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;"></div>
          </div>
        </div>
      `;

      container.querySelector('#btnQuitGame').onclick = () => renderHub(container);
      const spk = container.querySelector('#btnQuizSpeak');
      if (spk) spk.onclick = () => App.Audio.speak(q.card.word, false);
      const slw = container.querySelector('#btnQuizSlow');
      if (slw) slw.onclick = () => App.Audio.speak(q.card.word, true);
      if (!q.askEnglish) App.Audio.speak(q.card.word, false);

      container.querySelectorAll('[data-qopt]').forEach(btn => {
        btn.onclick = () => {
          if (answered) return;
          answered = true;
          const chosen = q.options[Number(btn.dataset.qopt)];
          const isCorrect = chosen.word.toLowerCase() === q.card.word.toLowerCase();

          container.querySelectorAll('[data-qopt]').forEach((b, i) => {
            b.disabled = true;
            if (q.options[i].word.toLowerCase() === q.card.word.toLowerCase()) b.classList.add('correct');
          });

          const fb = container.querySelector('#quizFeedback');
          if (isCorrect) {
            combo++;
            correctCount++;
            const pts = 20 + Math.min(combo, 5) * 5;
            score += pts;
            App.Audio.sfx.correct();
            App.Audio.speak(q.card.word, false);
            fb.innerHTML = `
              <div style="font-weight:800;color:var(--success);">
                🎉 Chính xác! +${pts} điểm · <strong>${escapeHtml(q.card.word)}</strong> (🗣️ ${escapeHtml(q.card.vietRead)}) = ${escapeHtml(q.card.meaningVi)}
              </div>
              <button type="button" class="btn btn-primary btn-sm" id="btnNextQ">${qIdx + 1 < questions.length ? 'Câu tiếp theo →' : 'Xem kết quả 🏆'}</button>
            `;
          } else {
            combo = 0;
            btn.classList.add('wrong');
            App.Audio.sfx.wrong();
            App.Audio.speak(q.card.word, true);
            fb.innerHTML = `
              <div style="font-weight:800;color:var(--danger);">
                🙈 Chưa đúng! Đáp án: <strong>${escapeHtml(q.card.word)}</strong> (🗣️ ${escapeHtml(q.card.vietRead)}) = ${escapeHtml(q.card.meaningVi)}
              </div>
              <button type="button" class="btn btn-primary btn-sm" id="btnNextQ">${qIdx + 1 < questions.length ? 'Câu tiếp theo →' : 'Xem kết quả 🏆'}</button>
            `;
          }

          container.querySelector('#btnNextQ').onclick = () => {
            answered = false;
            qIdx++;
            if (qIdx >= questions.length) {
              const acc = Math.round((correctCount / questions.length) * 100);
              renderResultScreen(container, 'quiz', {
                score,
                accuracy: acc,
                xp: correctCount * 10 + 10,
                coins: correctCount * 5 + 5,
                summary: `Bé trả lời đúng ${correctCount}/${questions.length} câu (${acc}%).`
              });
            } else {
              draw();
            }
          };
        };
      });
    }

    draw();
  }

  // ==========================================================================
  // GAME 2: MATCHING (NỐI TỪ GHÉP ĐÔI)
  // ==========================================================================
  function runMatching(container, deck) {
    const roundCards = shuffle(deck.cards).slice(0, 6);
    const leftList = shuffle(roundCards);
    const rightList = shuffle(roundCards);
    const matchedIds = new Set();
    let selectedLeft = null;
    let selectedRight = null;
    let mistakes = 0;
    let seconds = 0;

    function checkPair() {
      if (!selectedLeft || !selectedRight) return;
      if (selectedLeft === selectedRight) {
        matchedIds.add(selectedLeft);
        const card = roundCards.find(c => c.id === selectedLeft);
        App.Audio.sfx.correct();
        if (card) App.Audio.speak(card.word, false);
        selectedLeft = null;
        selectedRight = null;
        draw();

        if (matchedIds.size === roundCards.length) {
          clearInterval(activeTimer);
          const score = Math.max(40, roundCards.length * 30 - mistakes * 10 - Math.floor(seconds / 2));
          const acc = Math.max(20, Math.round((roundCards.length / (roundCards.length + mistakes)) * 100));
          setTimeout(() => {
            renderResultScreen(container, 'matching', {
              score,
              accuracy: acc,
              xp: 25 + roundCards.length * 5,
              coins: 15 + Math.max(0, 10 - mistakes * 2),
              summary: `Ghép xong ${roundCards.length} cặp trong ${seconds} giây (nhầm ${mistakes} lần).`
            });
          }, 420);
        }
      } else {
        mistakes++;
        App.Audio.sfx.wrong();
        const lEl = container.querySelector(`[data-mleft="${selectedLeft}"]`);
        const rEl = container.querySelector(`[data-mright="${selectedRight}"]`);
        if (lEl) lEl.classList.add('shake');
        if (rEl) rEl.classList.add('shake');
        setTimeout(() => {
          selectedLeft = null;
          selectedRight = null;
          draw();
        }, 380);
      }
    }

    function draw() {
      container.innerHTML = `
        <div class="game-stage">
          <div class="game-header">
            <div style="display:flex;align-items:center;gap:10px;">
              <button type="button" class="btn btn-outline btn-sm" id="btnQuitMatch">← Đấu trường</button>
              <strong>🧩 Ghép Đôi Nối Từ · ${escapeHtml(deck.title)}</strong>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <span class="pill">✅ ${matchedIds.size}/${roundCards.length} cặp</span>
              <span class="pill">⏱️ <span id="matchClock">${seconds}</span>s</span>
              <span class="pill">❌ Nhầm: ${mistakes}</span>
            </div>
          </div>

          <div class="game-card-panel">
            <p style="margin:0 0 14px;font-size:13.5px;color:var(--text-muted);font-weight:700;">
              Chọn 1 từ tiếng Anh ở cột trái và ghép với nghĩa tiếng Việt tương ứng ở cột phải!
            </p>
            <div class="match-grid">
              <div class="match-col">
                ${leftList.map(c => {
                  const isMatched = matchedIds.has(c.id);
                  const isSel = selectedLeft === c.id;
                  return `
                    <button type="button" class="match-item ${isMatched ? 'matched' : ''} ${isSel ? 'selected' : ''}" data-mleft="${c.id}" ${isMatched ? 'disabled' : ''}>
                      <span>${escapeHtml(c.word)}</span>
                      <span style="font-size:12px;color:var(--text-muted);font-weight:700;">🔊 ${escapeHtml(c.vietRead)}</span>
                    </button>
                  `;
                }).join('')}
              </div>
              <div class="match-col">
                ${rightList.map(c => {
                  const isMatched = matchedIds.has(c.id);
                  const isSel = selectedRight === c.id;
                  return `
                    <button type="button" class="match-item ${isMatched ? 'matched' : ''} ${isSel ? 'selected' : ''}" data-mright="${c.id}" ${isMatched ? 'disabled' : ''}>
                      <span>${escapeHtml(c.meaningVi)}</span>
                      <span style="font-size:12px;color:var(--text-muted);">${isMatched ? '✅' : '✨'}</span>
                    </button>
                  `;
                }).join('')}
              </div>
            </div>
          </div>
        </div>
      `;

      container.querySelector('#btnQuitMatch').onclick = () => renderHub(container);
      container.querySelectorAll('[data-mleft]').forEach(btn => {
        btn.onclick = () => {
          const id = btn.dataset.mleft;
          const card = roundCards.find(c => c.id === id);
          if (card) App.Audio.speak(card.word, false);
          selectedLeft = id;
          draw();
          checkPair();
        };
      });
      container.querySelectorAll('[data-mright]').forEach(btn => {
        btn.onclick = () => {
          selectedRight = btn.dataset.mright;
          draw();
          checkPair();
        };
      });
    }

    activeTimer = setInterval(() => {
      seconds++;
      const clk = container.querySelector('#matchClock');
      if (clk) clk.textContent = seconds;
    }, 1000);

    draw();
  }

  // ==========================================================================
  // GAME 3: TYPING (ĐÁNH MÁY GÕ TỪ)
  // ==========================================================================
  function runTyping(container, deck) {
    const cards = shuffle(deck.cards);
    let idx = 0;
    let score = 0;
    let correctCount = 0;
    let hintShown = false;
    let checked = false;

    function draw() {
      const card = cards[idx];
      const mask = card.word.split('').map((ch, i) => (ch === ' ' ? '  ' : (i === 0 && hintShown ? ch : '_'))).join(' ');

      container.innerHTML = `
        <div class="game-stage">
          <div class="game-header">
            <div style="display:flex;align-items:center;gap:10px;">
              <button type="button" class="btn btn-outline btn-sm" id="btnQuitType">← Đấu trường</button>
              <strong>⌨️ Đánh Máy Gõ Từ · ${escapeHtml(deck.title)}</strong>
            </div>
            <div style="display:flex;gap:8px;">
              <span class="pill">Từ ${idx + 1}/${cards.length}</span>
              <span class="pill">⭐ ${score} điểm</span>
            </div>
          </div>

          <div class="game-card-panel" style="text-align:center;">
            <div style="width:170px;margin:0 auto 12px;background:${card.artBg || '#eef2ff'};border-radius:18px;padding:10px;border:2px solid ${card.accentBorder || 'var(--border)'};">
              ${card.svg}
            </div>
            <div style="font-size:26px;font-weight:900;">${escapeHtml(card.meaningVi)}</div>
            <div style="font-size:13.5px;color:var(--text-muted);margin:4px 0 12px;">${escapeHtml(card.defEn)}</div>

            <div style="font-family:var(--font-mono);font-size:18px;font-weight:800;letter-spacing:0.12em;color:var(--primary);margin-bottom:12px;">
              ${mask} (${card.word.length} chữ cái)
            </div>

            ${hintShown ? `
              <div class="pill" style="margin-bottom:12px;background:rgba(13,148,136,0.14);border-color:rgba(13,148,136,0.45);">
                💡 Gợi ý: Bắt đầu bằng chữ <strong>"${card.word[0].toUpperCase()}"</strong> · 🗣️ Đọc kiểu Việt: <strong>${escapeHtml(card.vietRead)}</strong>
              </div>
            ` : ''}

            <form id="typingForm" style="display:flex;flex-direction:column;align-items:center;gap:12px;">
              <input id="typingInput" class="typing-input" autocomplete="off" spellcheck="false" placeholder="Gõ từ tiếng Anh vào đây..." ${checked ? 'disabled' : ''} />
              <div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center;">
                <button type="submit" class="btn btn-primary" ${checked ? 'disabled' : ''}>✅ Kiểm tra</button>
                <button type="button" class="btn btn-outline" id="btnTypeHint" ${checked ? 'disabled' : ''}>💡 Gợi ý Đọc kiểu Việt</button>
                <button type="button" class="btn btn-outline" id="btnTypeSpeak">🔊 Nghe âm</button>
              </div>
            </form>

            <div id="typingFeedback" style="min-height:42px;margin-top:16px;"></div>
          </div>
        </div>
      `;

      const inp = container.querySelector('#typingInput');
      if (inp && !checked) inp.focus();

      container.querySelector('#btnQuitType').onclick = () => renderHub(container);
      container.querySelector('#btnTypeSpeak').onclick = () => App.Audio.speak(card.word, false);
      container.querySelector('#btnTypeHint').onclick = () => {
        hintShown = true;
        App.Audio.speak(card.word, true);
        draw();
      };

      container.querySelector('#typingForm').onsubmit = (e) => {
        e.preventDefault();
        if (checked) return;
        const val = inp.value.trim().toLowerCase();
        if (!val) return;
        checked = true;
        const isOk = val === card.word.toLowerCase();
        const fb = container.querySelector('#typingFeedback');

        if (isOk) {
          correctCount++;
          const pts = hintShown ? 20 : 30;
          score += pts;
          App.Audio.sfx.correct();
          App.Audio.speak(card.word, false);
          fb.innerHTML = `
            <div style="font-weight:900;color:var(--success);margin-bottom:10px;">
              🎉 Chuẩn chính tả 100%! +${pts} điểm · <strong>${escapeHtml(card.word)}</strong> (🗣️ ${escapeHtml(card.vietRead)})
            </div>
            <button type="button" class="btn btn-primary" id="btnNextType">${idx + 1 < cards.length ? 'Từ tiếp theo →' : 'Xem kết quả 🏆'}</button>
          `;
        } else {
          App.Audio.sfx.wrong();
          App.Audio.speak(card.word, true);
          fb.innerHTML = `
            <div style="font-weight:800;color:var(--danger);margin-bottom:10px;">
              🙈 Bé gõ "${escapeHtml(val)}" — Đáp án đúng là: <strong>${escapeHtml(card.word)}</strong> (🗣️ ${escapeHtml(card.vietRead)})
            </div>
            <button type="button" class="btn btn-primary" id="btnNextType">${idx + 1 < cards.length ? 'Từ tiếp theo →' : 'Xem kết quả 🏆'}</button>
          `;
        }

        container.querySelector('#btnNextType').onclick = () => {
          idx++;
          hintShown = false;
          checked = false;
          if (idx >= cards.length) {
            const acc = Math.round((correctCount / cards.length) * 100);
            renderResultScreen(container, 'typing', {
              score,
              accuracy: acc,
              xp: correctCount * 12 + 10,
              coins: correctCount * 6 + 5,
              summary: `Bé gõ đúng chính tả ${correctCount}/${cards.length} từ (${acc}%).`
            });
          } else {
            draw();
          }
        };
      };
    }

    draw();
  }

  // ==========================================================================
  // GAME 4: LISTENING & DICTATION (NGHE VIẾT CHÍNH TẢ)
  // ==========================================================================
  function runListening(container, deck) {
    const cards = shuffle(deck.cards);
    let idx = 0;
    let score = 0;
    let correctCount = 0;
    let checked = false;

    function draw() {
      const card = cards[idx];
      container.innerHTML = `
        <div class="game-stage">
          <div class="game-header">
            <div style="display:flex;align-items:center;gap:10px;">
              <button type="button" class="btn btn-outline btn-sm" id="btnQuitListen">← Đấu trường</button>
              <strong>🎧 Nghe & Viết Chính Tả · ${escapeHtml(deck.title)}</strong>
            </div>
            <div style="display:flex;gap:8px;">
              <span class="pill">Câu ${idx + 1}/${cards.length}</span>
              <span class="pill">⭐ ${score} điểm</span>
            </div>
          </div>

          <div class="game-card-panel" style="text-align:center;">
            <p style="margin:0 0 14px;font-size:14px;color:var(--text-muted);font-weight:700;">
              Bấm nghe phát âm chuẩn rồi viết lại đúng từ tiếng Anh bé nghe được nhé!
            </p>
            <div style="display:flex;justify-content:center;gap:12px;flex-wrap:wrap;margin-bottom:18px;">
              <button type="button" class="btn btn-primary" id="btnListenNorm" style="padding:14px 24px;font-size:16px;">🔊 Nghe từ chuẩn</button>
              <button type="button" class="btn btn-secondary" id="btnListenSlow" style="padding:14px 20px;font-size:15px;">🐢 Nghe đọc chậm</button>
            </div>

            <form id="listenForm" style="display:flex;flex-direction:column;align-items:center;gap:12px;">
              <input id="listenInput" class="typing-input" autocomplete="off" spellcheck="false" placeholder="Viết từ bé vừa nghe..." ${checked ? 'disabled' : ''} />
              <button type="submit" class="btn btn-primary" ${checked ? 'disabled' : ''}>✅ Kiểm tra bài nghe</button>
            </form>

            <div id="listenFeedback" style="margin-top:18px;"></div>
          </div>
        </div>
      `;

      const inp = container.querySelector('#listenInput');
      if (inp && !checked) inp.focus();
      App.Audio.speak(card.word, false);

      container.querySelector('#btnQuitListen').onclick = () => renderHub(container);
      container.querySelector('#btnListenNorm').onclick = () => App.Audio.speak(card.word, false);
      container.querySelector('#btnListenSlow').onclick = () => App.Audio.speak(card.word, true);

      container.querySelector('#listenForm').onsubmit = (e) => {
        e.preventDefault();
        if (checked) return;
        const val = inp.value.trim().toLowerCase();
        if (!val) return;
        checked = true;
        const isOk = val === card.word.toLowerCase();
        const fb = container.querySelector('#listenFeedback');

        if (isOk) {
          correctCount++;
          score += 30;
          App.Audio.sfx.correct();
        } else {
          App.Audio.sfx.wrong();
        }

        fb.innerHTML = `
          <div style="display:flex;align-items:center;justify-content:center;gap:16px;flex-wrap:wrap;padding:14px;border-radius:16px;background:var(--surface-soft);border:1px solid var(--border);text-align:left;max-width:560px;margin:0 auto 14px;">
            <div style="width:110px;background:${card.artBg || '#eef2ff'};border-radius:14px;padding:6px;">${card.svg}</div>
            <div style="flex:1;min-width:180px;">
              <div style="font-weight:900;font-size:16px;color:${isOk ? 'var(--success)' : 'var(--danger)'};">
                ${isOk ? '🎉 Tuyệt vời! Tai nghe siêu thính (+30 điểm)!' : `🙈 Đáp án đúng: ${escapeHtml(card.word)}`}
              </div>
              <div style="font-weight:800;margin-top:4px;">${escapeHtml(card.word)} — ${escapeHtml(card.meaningVi)}</div>
              <div style="font-size:13px;color:var(--text-muted);margin-top:2px;">🗣️ Đọc kiểu Việt: <strong>${escapeHtml(card.vietRead)}</strong> · ${escapeHtml(card.ipaUK || '')}</div>
            </div>
          </div>
          <button type="button" class="btn btn-primary" id="btnNextListen">${idx + 1 < cards.length ? 'Câu nghe tiếp theo →' : 'Xem kết quả 🏆'}</button>
        `;

        container.querySelector('#btnNextListen').onclick = () => {
          idx++;
          checked = false;
          if (idx >= cards.length) {
            const acc = Math.round((correctCount / cards.length) * 100);
            renderResultScreen(container, 'listening', {
              score,
              accuracy: acc,
              xp: correctCount * 15 + 10,
              coins: correctCount * 7 + 5,
              summary: `Bé nghe và viết đúng ${correctCount}/${cards.length} từ (${acc}%).`
            });
          } else {
            draw();
          }
        };
      };
    }

    draw();
  }

  // ==========================================================================
  // GAME 5: REFLEX BLITZ 45s (PHẢN XẠ TỐC ĐỘ ĐÚNG / SAI)
  // ==========================================================================
  function runBlitz(container, deck) {
    const pool = getDistractorPool(deck);
    let timeLeft = 45;
    let score = 0;
    let combo = 0;
    let answered = 0;
    let rightCount = 0;
    let currentPrompt = null;

    function nextPrompt() {
      const card = deck.cards[Math.floor(Math.random() * deck.cards.length)];
      const isTrue = Math.random() < 0.5;
      let shownMeaning = card.meaningVi;
      if (!isTrue && pool.length > 1) {
        const others = pool.filter(c => c.word.toLowerCase() !== card.word.toLowerCase());
        shownMeaning = others[Math.floor(Math.random() * others.length)].meaningVi;
      }
      currentPrompt = { card, shownMeaning, isTrue };
      drawPrompt();
    }

    function submitChoice(userSaysTrue) {
      if (!currentPrompt || timeLeft <= 0) return;
      answered++;
      const ok = userSaysTrue === currentPrompt.isTrue;
      const flash = container.querySelector('#blitzFlash');
      if (ok) {
        combo++;
        rightCount++;
        const pts = 10 + Math.min(combo, 6) * 3;
        score += pts;
        App.Audio.sfx.correct();
        if (flash) {
          flash.textContent = `⚡ Chuẩn xác! +${pts} điểm (Combo x${combo})`;
          flash.style.color = 'var(--success)';
        }
      } else {
        combo = 0;
        App.Audio.sfx.wrong();
        if (flash) {
          flash.textContent = `🙈 Nhầm rồi! "${currentPrompt.card.word}" là "${currentPrompt.card.meaningVi}"`;
          flash.style.color = 'var(--danger)';
        }
      }
      const scEl = container.querySelector('#blitzScore');
      const cbEl = container.querySelector('#blitzCombo');
      if (scEl) scEl.textContent = score;
      if (cbEl) cbEl.textContent = `x${Math.max(1, combo)}`;
      nextPrompt();
    }

    function drawShell() {
      container.innerHTML = `
        <div class="game-stage">
          <div class="game-header">
            <div style="display:flex;align-items:center;gap:10px;">
              <button type="button" class="btn btn-outline btn-sm" id="btnQuitBlitz">← Đấu trường</button>
              <strong>⚡ Phản Xạ 45s · ${escapeHtml(deck.title)}</strong>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <span class="pill">⏱️ <span id="blitzSec">45</span>s</span>
              <span class="pill">🔥 <span id="blitzCombo">x1</span></span>
              <span class="pill">⭐ <span id="blitzScore">0</span> điểm</span>
            </div>
          </div>

          <div class="blitz-timer-track"><div id="blitzBar" class="blitz-timer-fill" style="width:100%;"></div></div>

          <div class="game-card-panel" style="text-align:center;">
            <div id="blitzCardArea"></div>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:14px;max-width:460px;margin:18px auto 0;">
              <button type="button" id="btnBlitzFalse" class="btn btn-danger" style="padding:16px;font-size:17px;">❌ SAI (←)</button>
              <button type="button" id="btnBlitzTrue" class="btn btn-success" style="padding:16px;font-size:17px;">✅ ĐÚNG (→)</button>
            </div>
            <div id="blitzFlash" style="min-height:26px;margin-top:14px;font-weight:800;font-size:14px;"></div>
          </div>
        </div>
      `;

      container.querySelector('#btnQuitBlitz').onclick = () => renderHub(container);
      container.querySelector('#btnBlitzFalse').onclick = () => submitChoice(false);
      container.querySelector('#btnBlitzTrue').onclick = () => submitChoice(true);

      keyHandler = (e) => {
        if (e.code === 'ArrowLeft') submitChoice(false);
        else if (e.code === 'ArrowRight') submitChoice(true);
      };
      window.addEventListener('keydown', keyHandler);
    }

    function drawPrompt() {
      const area = container.querySelector('#blitzCardArea');
      if (!area || !currentPrompt) return;
      area.innerHTML = `
        <div style="width:150px;margin:0 auto 10px;background:${currentPrompt.card.artBg || '#eef2ff'};border-radius:16px;padding:8px;">
          ${currentPrompt.card.svg}
        </div>
        <div style="font-size:30px;font-weight:900;">${escapeHtml(currentPrompt.card.word)}</div>
        <div style="font-size:13px;color:var(--text-muted);margin:2px 0 8px;">🗣️ ${escapeHtml(currentPrompt.card.vietRead)}</div>
        <div style="display:inline-block;padding:8px 18px;border-radius:14px;background:var(--surface-tint);border:2px solid var(--border);font-size:20px;font-weight:900;">
          = ${escapeHtml(currentPrompt.shownMeaning)} ?
        </div>
      `;
    }

    drawShell();
    nextPrompt();

    activeTimer = setInterval(() => {
      timeLeft--;
      const secEl = container.querySelector('#blitzSec');
      const barEl = container.querySelector('#blitzBar');
      if (secEl) secEl.textContent = timeLeft;
      if (barEl) barEl.style.width = ((timeLeft / 45) * 100) + '%';

      if (timeLeft <= 0) {
        clearInterval(activeTimer);
        const acc = answered ? Math.round((rightCount / answered) * 100) : 0;
        renderResultScreen(container, 'blitz', {
          score,
          accuracy: acc,
          xp: Math.max(10, Math.round(score / 4)),
          coins: Math.max(8, Math.round(score / 6)),
          summary: `Trong 45 giây, bé phản xạ đúng ${rightCount}/${answered} câu (${acc}%)!`
        });
      }
    }, 1000);
  }

  App.Games = { mount, cleanup, GAME_META };
})(window.LuyenTuKids);
