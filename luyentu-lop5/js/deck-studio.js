// ============================================================================
// deck-studio.js — Add/Import Dynamic Flashcards (JSON from lam-flashcard, Form Studio, CSV/Excel)
// ============================================================================
window.LuyenTuKids = window.LuyenTuKids || {};

(function (App) {
  let activeTab = 'json'; // 'json' | 'form' | 'csv'

  function slugify(str) {
    return String(str || 'card')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '') || ('item-' + Date.now());
  }

  function autoSpellingChallenge(word) {
    const clean = String(word || '').trim().toLowerCase();
    const letters = clean.split('');
    if (letters.length < 3) {
      return {
        type: 'spell',
        prompt: 'Điền chữ cái còn thiếu:',
        template: [null, ...letters.slice(1)],
        answers: [letters[0] || 'a'],
        choices: Array.from(new Set([letters[0] || 'a', 'e', 'i', 'o'])).slice(0, 4)
      };
    }
    const idx1 = Math.min(2, Math.floor(letters.length / 3));
    const idx2 = Math.max(idx1 + 1, letters.length - 2);
    const ans1 = letters[idx1];
    const ans2 = letters[idx2];
    const template = letters.map((ch, i) => (i === idx1 || i === idx2 ? null : ch));
    const distractors = ['a', 'e', 'i', 'o', 't', 'r', 'n', 's'].filter(x => x !== ans1 && x !== ans2);
    const choices = Array.from(new Set([ans1, ans2, distractors[0], distractors[1]])).sort(() => Math.random() - 0.5);
    return {
      type: 'spell',
      prompt: 'Điền 2 chữ cái còn thiếu để hoàn thiện từ:',
      template,
      answers: [ans1, ans2],
      choices
    };
  }

  function parseSyllablesText(raw, word) {
    if (!raw || !raw.trim()) {
      return [{ text: word.toUpperCase(), stress: true }];
    }
    return raw.split(/[·\-|]/).map(part => part.trim()).filter(Boolean).map(text => ({
      text,
      stress: text === text.toUpperCase() && /[A-Z]/.test(text)
    }));
  }

  function normalizeCard(raw, fallbackPresetKey) {
    const word = String(raw.word || '').trim();
    const preset = App.StudioSvgPresets[fallbackPresetKey || 'star'] || App.StudioSvgPresets.star;
    return {
      id: raw.id || slugify(word),
      word,
      pos: raw.pos || 'danh từ (n)',
      level: raw.level || 'Lớp 5 · Tự tạo',
      accentBorder: raw.accentBorder || preset.accent,
      artBg: raw.artBg || preset.bg,
      syllables: Array.isArray(raw.syllables) && raw.syllables.length ? raw.syllables : [{ text: word.toUpperCase(), stress: true }],
      ipaUK: raw.ipaUK || '',
      ipaUS: raw.ipaUS || raw.ipaUK || '',
      vietRead: raw.vietRead || word.toUpperCase(),
      meaningVi: raw.meaningVi || '',
      defEn: raw.defEn || `Learn and use the English word "${word}".`,
      collocationEn: raw.collocationEn || '',
      collocationVi: raw.collocationVi || '',
      exampleEn: raw.exampleEn || `I know the word ${word}.`,
      exampleVi: raw.exampleVi || `Mình biết từ "${raw.meaningVi || word}".`,
      tip: raw.tip || 'Bấm nút 🗣️ Đọc kiểu Việt để nghe giọng đọc chậm và đọc nhẩm theo 3 lần nhé!',
      reactionText: raw.reactionText || preset.reaction,
      challenge: raw.challenge || autoSpellingChallenge(word),
      svg: (raw.svg && raw.svg.includes('<svg')) ? raw.svg : preset.build(word.toUpperCase())
    };
  }

  const SAMPLE_JSON_DECK = {
    id: 'unit-14-fairy-tales',
    title: 'Unit 14: Fairy Tales (Mẫu từ skill lam-flashcard)',
    subtitle: 'Nhân vật & tính cách truyện cổ tích (Global Success 5)',
    topicEmoji: '👑',
    level: 'Global Success 5 · Unit 14',
    accentColor: '#8b5cf6',
    cards: [
      {
        id: 'brave',
        word: 'brave',
        pos: 'tính từ (adj)',
        level: 'Global Success 5 · Unit 14',
        accentBorder: '#f59e0b',
        artBg: 'linear-gradient(135deg, #fffbeb 0%, #fef3c7 100%)',
        syllables: [{ text: 'BRAVE', stress: true }],
        ipaUK: '/breɪv/',
        ipaUS: '/breɪv/',
        vietRead: 'BRÊV (bật nhẹ âm v)',
        meaningVi: 'Dũng cảm',
        defEn: 'Ready to face danger or difficult things without being afraid.',
        collocationEn: 'a brave prince',
        collocationVi: '(hoàng tử dũng cảm)',
        exampleEn: 'The brave prince rescued the princess from the dragon.',
        exampleVi: 'Chàng hoàng tử dũng cảm đã giải cứu công chúa khỏi con rồng.',
        tip: 'Nhớ bật nhẹ âm <b>/v/</b> ở cuối (cắn nhẹ môi dưới): <b>bra-ve</b> để không nhầm với <i>bray</i>!',
        reactionText: '🛡️ Khiên hiệp sĩ tỏa sáng đầy dũng cảm!',
        challenge: {
          type: 'spell',
          prompt: 'Điền 2 chữ cái còn thiếu để hoàn thiện từ:',
          template: ['b', 'r', null, 'v', null],
          answers: ['a', 'e'],
          choices: ['a', 'e', 'i', 'o']
        },
        svg: '<svg viewBox="0 0 220 175" class="w-full h-full"><rect x="6" y="6" width="208" height="163" rx="18" fill="#FFFBEB"/><g class="trig-zoom"><path d="M110 26 L160 46 L154 102 C150 128 130 144 110 152 C90 144 70 128 66 102 L60 46 Z" fill="#F59E0B" stroke="#B45309" stroke-width="4"/><polygon points="110,56 118,78 142,80 124,95 130,118 110,105 90,118 96,95 78,80 102,78" fill="#FEF08A"/></g><g class="trig-sparkle" opacity="0"><text x="36" y="54" font-size="18">✨</text><text x="168" y="54" font-size="18">⭐</text></g></svg>'
      },
      {
        id: 'generous',
        word: 'generous',
        pos: 'tính từ (adj)',
        level: 'Global Success 5 · Unit 14',
        accentBorder: '#ec4899',
        artBg: 'linear-gradient(135deg, #fdf2f8 0%, #fce7f3 100%)',
        syllables: [{ text: 'GEN', stress: true }, { text: 'er', stress: false }, { text: 'ous', stress: false }],
        ipaUK: '/ˈdʒen.ər.əs/',
        ipaUS: '/ˈdʒen.ər.əs/',
        vietRead: 'GIE-nơ-rớt',
        meaningVi: 'Hào phóng, rộng lượng',
        defEn: 'Happy to share toys, food, or help with other people.',
        collocationEn: 'kind and generous',
        collocationVi: '(tốt bụng và hào phóng)',
        exampleEn: 'The woodcutter was poor, but he was very generous.',
        exampleVi: 'Người tiều phu tuy nghèo nhưng rất rộng lượng.',
        tip: 'Chữ <b>g</b> đầu đọc là <b>/dʒ/</b> (giống chữ J), nhấn âm đầu: <b>GEN</b>-er-ous!',
        reactionText: '🎁 Hộp quà yêu thương mở bung thật rực rỡ!',
        challenge: {
          type: 'choice',
          prompt: 'Người có tính cách "generous" thường làm gì?',
          options: [
            { label: '🎁 Sẵn lòng chia sẻ & giúp đỡ', correct: true },
            { label: '😠 Chỉ giữ hết cho riêng mình', correct: false },
            { label: '😴 Ngủ cả ngày', correct: false }
          ]
        },
        svg: '<svg viewBox="0 0 220 175" class="w-full h-full"><rect x="6" y="6" width="208" height="163" rx="18" fill="#FDF2F8"/><g class="trig-bounce"><rect x="66" y="76" width="88" height="68" rx="10" fill="#EC4899"/><rect x="60" y="62" width="100" height="20" rx="6" fill="#DB2777"/><rect x="103" y="62" width="14" height="82" fill="#FDE047"/><circle cx="96" cy="52" r="11" fill="none" stroke="#FACC15" stroke-width="6"/><circle cx="124" cy="52" r="11" fill="none" stroke="#FACC15" stroke-width="6"/></g><g class="trig-sparkle" opacity="0"><text x="48" y="54" font-size="18">💖</text><text x="156" y="52" font-size="18">✨</text></g></svg>'
      }
    ]
  };

  function mount(container) {
    render(container);
  }

  function render(container) {
    const decks = App.Store.getAllDecks();
    const presetOptions = Object.entries(App.StudioSvgPresets)
      .map(([k, v]) => `<option value="${k}">${v.name}</option>`)
      .join('');

    container.innerHTML = `
      <div style="max-width:960px;margin:0 auto;">
        <div class="section-head" style="margin-top:0;">
          <div>
            <h2 class="section-title">✨ Studio Thêm Flashcard Động</h2>
            <p style="margin:4px 0 0;color:var(--text-muted);font-size:13.5px;">
              Nhập bộ thẻ động sinh ra từ skill <code>lam-flashcard</code>, tự thiết kế thẻ động mới, hoặc nhập nhanh kiểu Excel/CSV (giống Luyentu.com).
            </p>
          </div>
          <button class="btn btn-outline btn-sm" id="btnStudioBack">← Về Trang Chủ</button>
        </div>

        <div class="studio-tabs">
          <button class="btn ${activeTab === 'json' ? 'btn-primary' : 'btn-outline'}" data-stab="json">🤖 Nhập JSON (từ skill lam-flashcard)</button>
          <button class="btn ${activeTab === 'form' ? 'btn-primary' : 'btn-outline'}" data-stab="form">🎨 Tự tạo 1 thẻ động</button>
          <button class="btn ${activeTab === 'csv' ? 'btn-primary' : 'btn-outline'}" data-stab="csv">📋 Nhập nhanh danh sách (CSV)</button>
          <button class="btn ${activeTab === 'manage' ? 'btn-primary' : 'btn-outline'}" data-stab="manage">📦 Xuất / Quản lý bộ thẻ</button>
        </div>

        <div class="card" style="padding:22px;">
          ${activeTab === 'json' ? `
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:12px;">
              <div>
                <strong style="font-size:15px;">Dán mã JSON hoặc chọn file <code>.json</code> từ skill <code>lam-flashcard</code></strong>
                <div style="font-size:12.5px;color:var(--text-muted);margin-top:2px;">Hỗ trợ nhập cả 1 Bộ thẻ (Deck) hoặc 1 Thẻ lẻ (Card) có sẵn tranh SVG động, Đọc kiểu Việt và Thử thách nhanh!</div>
              </div>
              <div style="display:flex;gap:8px;flex-wrap:wrap;">
                <button type="button" class="btn btn-outline btn-sm" id="btnFillSampleJson">✨ Dán mẫu thử Unit 14</button>
                <label class="btn btn-outline btn-sm" style="cursor:pointer;">
                  📂 Tải file .json
                  <input type="file" id="jsonFileInput" accept=".json,application/json" style="display:none;" />
                </label>
              </div>
            </div>
            <div class="field">
              <textarea id="jsonTextarea" rows="11" placeholder='Dán JSON bộ thẻ tại đây (ví dụ: { "id": "unit-14", "title": "Unit 14...", "cards": [...] })' style="font-family:var(--font-mono);font-size:12.5px;"></textarea>
            </div>
            <div id="jsonError" style="color:var(--danger);font-size:13px;font-weight:700;margin-top:8px;"></div>
            <div style="display:flex;gap:10px;margin-top:14px;flex-wrap:wrap;">
              <button type="button" class="btn btn-primary" id="btnImportJson">🚀 Nạp Bộ Thẻ Động Vào Web</button>
            </div>
          ` : ''}

          ${activeTab === 'form' ? `
            <form id="singleCardForm" class="form-grid">
              <div class="field">
                <label>Thêm vào bộ thẻ *</label>
                <select id="fDeckId">
                  <option value="__new__">➕ Tạo/Lưu vào "Bộ Thẻ Của Bé"</option>
                  ${decks.map(d => `<option value="${d.id}">${d.topicEmoji || '📘'} ${d.title}</option>`).join('')}
                </select>
              </div>
              <div class="field">
                <label>Từ tiếng Anh *</label>
                <input id="fWord" required placeholder="vd: compass, architect, dolphin..." />
              </div>
              <div class="field">
                <label>Nghĩa tiếng Việt *</label>
                <input id="fMeaning" required placeholder="vd: La bàn, Kiến trúc sư..." />
              </div>
              <div class="field">
                <label>🗣️ Cách đọc kiểu Việt hóa (IN HOA trọng âm) *</label>
                <input id="fVietRead" required placeholder="vd: CƠM-pớt, A-ki-tếch..." />
              </div>
              <div class="field">
                <label>Phiên âm IPA (UK/US)</label>
                <input id="fIpa" placeholder="vd: /ˈkʌm.pəs/" />
              </div>
              <div class="field">
                <label>Tách âm tiết (ngăn cách bằng dấu gạch ngang)</label>
                <input id="fSyllables" placeholder="vd: COM-pass (âm nhấn viết HOA)" />
              </div>
              <div class="field">
                <label>Từ loại & Cụm từ đi kèm</label>
                <input id="fCollocation" placeholder="vd: use a compass" />
              </div>
              <div class="field">
                <label>Mẫu tranh SVG động có sẵn</label>
                <select id="fPreset">${presetOptions}</select>
              </div>
              <div class="field full">
                <label>Câu ví dụ tiếng Anh</label>
                <input id="fExEn" placeholder="vd: We use a compass when we go camping." />
              </div>
              <div class="field full">
                <label>Dịch nghĩa câu ví dụ</label>
                <input id="fExVi" placeholder="vd: Chúng mình dùng la bàn khi đi cắm trại." />
              </div>
              <div class="field full">
                <label>👩‍🏫 Mẹo cô giáo (ghi nhớ / phát âm)</label>
                <input id="fTip" placeholder="vd: Chữ o ở đây đọc là âm /ʌ/ (Ơ), nhấn mạnh âm đầu COM!" />
              </div>
              <div class="field full">
                <label>Mã SVG tương tác tùy chỉnh (không bắt buộc — để trống sẽ tự dùng mẫu ở trên)</label>
                <textarea id="fSvg" rows="3" placeholder='<svg viewBox="0 0 220 175">...</svg>' style="font-family:var(--font-mono);font-size:12px;"></textarea>
              </div>
              <div class="field full" style="flex-direction:row;gap:10px;flex-wrap:wrap;">
                <button type="submit" class="btn btn-primary">💾 Lưu Thẻ Động & Học Ngay</button>
              </div>
            </form>
          ` : ''}

          ${activeTab === 'csv' ? `
            <div class="form-grid" style="margin-bottom:12px;">
              <div class="field">
                <label>Tên bộ thẻ mới *</label>
                <input id="csvDeckTitle" placeholder="vd: Unit 16: Places in Town" value="Bộ Từ Vựng Tự Nhập" />
              </div>
              <div class="field">
                <label>Chủ đề tranh động cho bộ thẻ</label>
                <select id="csvPreset">${presetOptions}</select>
              </div>
            </div>
            <div class="field">
              <label>Nhập mỗi từ trên 1 dòng theo mẫu: <code>từ tiếng Anh | Đọc kiểu Việt | Nghĩa tiếng Việt | Câu ví dụ (tùy chọn)</code></label>
              <textarea id="csvInput" rows="8" style="font-family:var(--font-mono);font-size:13px;" placeholder="post office | PỐT-o-phít | Bưu điện | Where is the post office?
supermarket | XU-pơ-ma-kịt | Siêu thị | My mum buys fruit at the supermarket.
bookstore | BÚC-xto | Hiệu sách | I love reading comic books at the bookstore."></textarea>
            </div>
            <div style="display:flex;gap:10px;margin-top:14px;flex-wrap:wrap;">
              <button type="button" class="btn btn-outline btn-sm" id="btnFillCsvSample">✨ Điền thử 4 từ mẫu Unit 16</button>
              <button type="button" class="btn btn-primary" id="btnImportCsv">🚀 Tạo Bộ Thẻ Động Từ Danh Sách</button>
            </div>
          ` : ''}

          ${activeTab === 'manage' ? `
            <p style="margin:0 0 14px;font-size:13.5px;color:var(--text-muted);">
              Xuất file <code>.json</code> để lưu trữ hoặc chia sẻ cho bạn bè/giáo viên, hoặc xóa các bộ thẻ tự thêm.
            </p>
            <div style="display:flex;flex-direction:column;gap:10px;">
              ${decks.map(d => {
                const custom = App.Store.isCustomDeck(d.id);
                return `
                  <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;padding:12px 14px;border-radius:14px;border:1px solid var(--border);background:var(--surface-soft);">
                    <div>
                      <strong>${d.topicEmoji || '📘'} ${d.title}</strong>
                      <span class="pill" style="margin-left:6px;">${d.cards.length} thẻ</span>
                      ${custom ? '<span class="pill" style="margin-left:4px;background:rgba(16,185,129,0.15);">Tự thêm</span>' : ''}
                    </div>
                    <div style="display:flex;gap:8px;">
                      <button type="button" class="btn btn-outline btn-sm" data-export="${d.id}">⬇️ Xuất JSON</button>
                      ${custom ? `<button type="button" class="btn btn-danger btn-sm" data-del="${d.id}">🗑️ Xóa</button>` : ''}
                    </div>
                  </div>
                `;
              }).join('')}
            </div>
          ` : ''}
        </div>
      </div>
    `;

    container.querySelector('#btnStudioBack').onclick = () => App.Router.go('dashboard');
    container.querySelectorAll('[data-stab]').forEach(b => {
      b.onclick = () => { activeTab = b.dataset.stab; render(container); };
    });

    // Tab 1: JSON Import
    if (activeTab === 'json') {
      const ta = container.querySelector('#jsonTextarea');
      const errBox = container.querySelector('#jsonError');
      container.querySelector('#btnFillSampleJson').onclick = () => {
        ta.value = JSON.stringify(SAMPLE_JSON_DECK, null, 2);
        errBox.textContent = '';
      };
      container.querySelector('#jsonFileInput').onchange = (e) => {
        const file = e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => { ta.value = reader.result; errBox.textContent = ''; };
        reader.readAsText(file, 'utf-8');
      };
      container.querySelector('#btnImportJson').onclick = () => {
        errBox.textContent = '';
        try {
          const parsed = JSON.parse(ta.value.trim());
          if (parsed && Array.isArray(parsed.cards) && parsed.cards.length) {
            const deck = {
              id: parsed.id || slugify(parsed.title || 'bo-the-moi'),
              title: parsed.title || 'Bộ Thẻ Động Mới',
              subtitle: parsed.subtitle || 'Nhập từ skill lam-flashcard',
              topicEmoji: parsed.topicEmoji || '✨',
              level: parsed.level || 'Lớp 5 · Flashcard Động',
              accentColor: parsed.accentColor || '#6366f1',
              cards: parsed.cards.map(c => normalizeCard(c, 'star'))
            };
            App.Store.saveCustomDeck(deck);
            App.Audio.sfx.mastered();
            App.Audio.confetti(25);
            App.Audio.showToast(`🎉 Đã nạp bộ "${deck.title}" (${deck.cards.length} thẻ động)!`);
            App.Router.go('flashcard', { deckId: deck.id });
          } else if (parsed && parsed.word) {
            const card = normalizeCard(parsed, 'star');
            const deck = App.Store.addCardToDeck('bo-the-cua-be', card);
            App.Audio.sfx.mastered();
            App.Audio.showToast(`🎉 Đã thêm thẻ động "${card.word}"!`);
            App.Router.go('flashcard', { deckId: deck.id });
          } else {
            errBox.textContent = '⚠️ JSON cần có trường "cards": [...] (bộ thẻ) hoặc "word" (thẻ lẻ).';
          }
        } catch (err) {
          errBox.textContent = '⚠️ Lỗi cú pháp JSON: ' + err.message;
        }
      };
    }

    // Tab 2: Single Card Form
    if (activeTab === 'form') {
      container.querySelector('#singleCardForm').onsubmit = (e) => {
        e.preventDefault();
        const word = container.querySelector('#fWord').value.trim();
        const meaningVi = container.querySelector('#fMeaning').value.trim();
        const vietRead = container.querySelector('#fVietRead').value.trim();
        const presetKey = container.querySelector('#fPreset').value;
        const card = normalizeCard({
          word,
          meaningVi,
          vietRead,
          ipaUK: container.querySelector('#fIpa').value.trim(),
          ipaUS: container.querySelector('#fIpa').value.trim(),
          syllables: parseSyllablesText(container.querySelector('#fSyllables').value, word),
          collocationEn: container.querySelector('#fCollocation').value.trim(),
          exampleEn: container.querySelector('#fExEn').value.trim(),
          exampleVi: container.querySelector('#fExVi').value.trim(),
          tip: container.querySelector('#fTip').value.trim(),
          svg: container.querySelector('#fSvg').value.trim()
        }, presetKey);

        const targetDeck = container.querySelector('#fDeckId').value;
        const savedDeck = App.Store.addCardToDeck(targetDeck === '__new__' ? 'bo-the-cua-be' : targetDeck, card);
        App.Audio.sfx.mastered();
        App.Audio.confetti(20);
        App.Audio.showToast(`✨ Đã tạo thẻ động "${card.word}"!`);
        App.Router.go('flashcard', { deckId: savedDeck.id });
      };
    }

    // Tab 3: CSV Quick Import
    if (activeTab === 'csv') {
      container.querySelector('#btnFillCsvSample').onclick = () => {
        container.querySelector('#csvDeckTitle').value = 'Unit 16: Places In Town';
        container.querySelector('#csvInput').value =
          'post office | PỐT-o-phít | Bưu điện | Where is the post office?\n' +
          'supermarket | XU-pơ-ma-kịt | Siêu thị | My mum buys fruit at the supermarket.\n' +
          'bookstore | BÚC-xto | Hiệu sách | I love reading comic books at the bookstore.\n' +
          'cinema | XI-nơ-mơ | Rạp chiếu phim | Let us go to the cinema this weekend.';
      };
      container.querySelector('#btnImportCsv').onclick = () => {
        const title = container.querySelector('#csvDeckTitle').value.trim() || 'Bộ Thẻ Tự Nhập';
        const presetKey = container.querySelector('#csvPreset').value;
        const lines = container.querySelector('#csvInput').value.split(/\r?\n/).map(l => l.trim()).filter(Boolean);
        const cards = [];
        lines.forEach(line => {
          const parts = line.split(/[|,\t]/).map(s => s.trim());
          if (parts.length >= 2 && parts[0]) {
            const word = parts[0];
            const vietRead = parts.length >= 3 ? parts[1] : word.toUpperCase();
            const meaningVi = parts.length >= 3 ? parts[2] : parts[1];
            const exampleEn = parts[3] || `I am learning the word ${word}.`;
            cards.push(normalizeCard({ word, vietRead, meaningVi, exampleEn }, presetKey));
          }
        });
        if (!cards.length) {
          App.Audio.showToast('⚠️ Hãy nhập ít nhất 1 dòng từ vựng đúng định dạng nhé!');
          return;
        }
        const deck = {
          id: slugify(title) + '-' + Date.now().toString().slice(-4),
          title,
          subtitle: `Bộ từ tự nhập (${cards.length} thẻ động)`,
          topicEmoji: '📝',
          level: 'Lớp 5 · Tự nhập CSV',
          accentColor: (App.StudioSvgPresets[presetKey] || App.StudioSvgPresets.star).accent,
          cards
        };
        App.Store.saveCustomDeck(deck);
        App.Audio.sfx.mastered();
        App.Audio.confetti(24);
        App.Audio.showToast(`🎉 Đã tạo bộ "${title}" gồm ${cards.length} thẻ động!`);
        App.Router.go('flashcard', { deckId: deck.id });
      };
    }

    // Tab 4: Manage & Export
    if (activeTab === 'manage') {
      container.querySelectorAll('[data-export]').forEach(btn => {
        btn.onclick = () => {
          const d = App.Store.getDeckById(btn.dataset.export);
          const blob = new Blob([JSON.stringify(d, null, 2)], { type: 'application/json' });
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = `${d.id}.json`;
          a.click();
          URL.revokeObjectURL(url);
          App.Audio.showToast(`⬇️ Đã xuất file ${d.id}.json!`);
        };
      });
      container.querySelectorAll('[data-del]').forEach(btn => {
        btn.onclick = () => {
          App.Store.deleteCustomDeck(btn.dataset.del);
          App.Audio.showToast('🗑️ Đã xóa bộ thẻ tự thêm.');
          render(container);
        };
      });
    }
  }

  App.DeckStudio = { mount };
})(window.LuyenTuKids);
