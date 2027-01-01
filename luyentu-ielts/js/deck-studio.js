// ============================================================================
// deck-studio.js — IELTS Studio (Compatible with skill lam-flashcard-ielts)
//   Supports Cambridge Dictionary multi-meanings (otherMeanings), NO vietRead!
// ============================================================================
window.LuyenTuIELTS = window.LuyenTuIELTS || {};

(function (App) {
  let activeTab = 'json';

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
    const distractors = ['a', 'e', 'i', 'o', 't', 'r', 'n', 'c'].filter(x => x !== ans1 && x !== ans2);
    const choices = Array.from(new Set([ans1, ans2, distractors[0], distractors[1]])).sort(() => Math.random() - 0.5);
    return {
      type: 'spell',
      prompt: 'IELTS Spelling: Điền 2 chữ cái còn thiếu:',
      template,
      answers: [ans1, ans2],
      choices
    };
  }

  function parseSyllablesText(raw, word) {
    if (!raw || !raw.trim()) return [{ text: word.toUpperCase(), stress: true }];
    return raw.split(/[·\-|]/).map(p => p.trim()).filter(Boolean).map(text => ({
      text,
      stress: text === text.toUpperCase() && /[A-Z]/.test(text)
    }));
  }

  function parseOtherMeaningsLines(raw) {
    if (!raw || !raw.trim()) return [];
    return raw.split(/\r?\n/).map(l => l.trim()).filter(Boolean).map(line => {
      const p = line.split('|').map(s => s.trim());
      if (p.length >= 3) {
        return { pos: p[0], context: p[1], meaningVi: p[2], defEn: p[3] || '', exampleEn: p[4] || '' };
      }
      if (p.length === 2) {
        return { pos: p[0], context: 'Cambridge', meaningVi: p[1], defEn: '', exampleEn: '' };
      }
      return { pos: 'sense', context: 'Cambridge', meaningVi: p[0], defEn: '', exampleEn: '' };
    });
  }

  function normalizeCard(raw, fallbackPresetKey) {
    const word = String(raw.word || '').trim();
    const preset = App.StudioSvgPresets[fallbackPresetKey || 'chart'] || App.StudioSvgPresets.chart;
    const syns = Array.isArray(raw.synonyms)
      ? raw.synonyms
      : (typeof raw.synonyms === 'string' && raw.synonyms.trim() ? raw.synonyms.split(',').map(s => s.trim()).filter(Boolean) : []);
    const others = Array.isArray(raw.otherMeanings)
      ? raw.otherMeanings
      : (typeof raw.otherMeanings === 'string' ? parseOtherMeaningsLines(raw.otherMeanings) : []);

    return {
      id: raw.id || slugify(word),
      word,
      pos: raw.pos || 'academic',
      level: raw.level || 'IELTS Band 7.0+',
      accentBorder: raw.accentBorder || preset.accent,
      artBg: raw.artBg || preset.bg,
      cambridgeUrl: raw.cambridgeUrl || `https://dictionary.cambridge.org/dictionary/english/${encodeURIComponent(word.toLowerCase().replace(/\s+/g, '-'))}`,
      syllables: Array.isArray(raw.syllables) && raw.syllables.length ? raw.syllables : [{ text: word.toUpperCase(), stress: true }],
      ipaUK: raw.ipaUK || '',
      ipaUS: raw.ipaUS || raw.ipaUK || '',
      meaningVi: raw.meaningVi || '',
      defEn: raw.defEn || `Academic IELTS vocabulary item: "${word}".`,
      otherMeanings: others,
      synonyms: syns,
      wordFamily: raw.wordFamily || '',
      collocationEn: raw.collocationEn || '',
      collocationVi: raw.collocationVi || '',
      exampleEn: raw.exampleEn || `Understanding the term ${word} strengthens your IELTS Lexical Resource.`,
      exampleVi: raw.exampleVi || `Hiểu và dùng đúng từ "${raw.meaningVi || word}" giúp nâng điểm Lexical Resource.`,
      tip: raw.tip || 'Đối chiếu thêm các lớp nghĩa và collocation trên Cambridge Dictionary để dùng chuẩn văn phong học thuật.',
      reactionText: raw.reactionText || preset.reaction,
      challenge: raw.challenge || autoSpellingChallenge(word),
      svg: (raw.svg && raw.svg.includes('<svg')) ? raw.svg : preset.build(word.toUpperCase())
    };
  }

  const SAMPLE_IELTS_JSON = {
    id: 'ielts-crime-media',
    title: 'Crime, Media & Policy (Mẫu từ skill lam-flashcard-ielts)',
    subtitle: 'Chuẩn Cambridge Dictionary — có IPA UK/US và các nghĩa mở rộng',
    topicEmoji: '📰',
    level: 'IELTS Band 7.5 – 8.5',
    accentColor: '#0f766e',
    cards: [
      {
        id: 'deterrent',
        word: 'deterrent',
        pos: 'danh từ (n)',
        level: 'Band 8.0 · Law & Crime',
        accentBorder: '#0f766e',
        artBg: 'linear-gradient(135deg, #f0fdfa 0%, #ccfbf1 100%)',
        cambridgeUrl: 'https://dictionary.cambridge.org/dictionary/english/deterrent',
        syllables: [{ text: 'de', stress: false }, { text: 'TER', stress: true }, { text: 'rent', stress: false }],
        ipaUK: '/dɪˈter.ənt/',
        ipaUS: '/dɪˈtɝː.ənt/',
        meaningVi: 'Biện pháp răn đe, yếu tố ngăn chặn',
        defEn: 'Something that discourages people from committing a crime or harmful act.',
        otherMeanings: [
          {
            pos: 'n',
            context: 'Quốc phòng / Chính trị (Cambridge)',
            meaningVi: 'Vũ khí hoặc lực lượng răn đe chiến lược (vd: nuclear deterrent)',
            defEn: 'Military power or weapons maintained to discourage an attack by another country.',
            exampleEn: 'Diplomats debated the future of the nation\'s strategic deterrent.'
          }
        ],
        synonyms: ['disincentive', 'preventive measure'],
        wordFamily: 'deter (v), deterrence (n)',
        collocationEn: 'act as a strong deterrent to crime',
        collocationVi: '(đóng vai trò răn đe mạnh mẽ đối với tội phạm)',
        exampleEn: 'Strict fines can act as an effective deterrent to reckless driving.',
        exampleVi: 'Mức phạt nghiêm khắc có thể đóng vai trò răn đe hiệu quả đối với hành vi lái xe ẩu.',
        tip: 'Đi với giới từ <b>TO</b>: <i>a deterrent <b>to</b> crime</i>. Chú ý phụ âm đôi <b>rr</b>: dete<b>rr</b>ent!',
        reactionText: '⚖️ Rào chắn pháp lý răn đe vi phạm hiệu quả!',
        challenge: {
          type: 'choice',
          prompt: 'Cụm từ nào chuẩn Band 8.0 cho chủ đề Crime?',
          options: [
            { label: '🔹 make a deterrent with crime', correct: false },
            { label: '🔹 act as a deterrent to crime', correct: true },
            { label: '🔹 do a deterrent in crime', correct: false }
          ]
        },
        svg: '<svg viewBox="0 0 220 175" class="w-full h-full"><rect x="6" y="6" width="208" height="163" rx="18" fill="#F0FDFA"/><g class="trig-zoom"><path d="M110 26 L162 48 L154 106 C150 130 130 144 110 152 C90 144 70 130 66 106 L58 48 Z" fill="#0F766E"/><text x="110" y="98" text-anchor="middle" font-size="24" font-weight="900" fill="#FFFFFF" font-family="sans-serif">LAW</text></g></svg>'
      },
      {
        id: 'censorship',
        word: 'censorship',
        pos: 'danh từ không đếm được (u.n)',
        level: 'Band 7.5 · Media',
        accentBorder: '#1d4ed8',
        artBg: 'linear-gradient(135deg, #eff6ff 0%, #dbeafe 100%)',
        cambridgeUrl: 'https://dictionary.cambridge.org/dictionary/english/censorship',
        syllables: [{ text: 'CEN', stress: true }, { text: 'sor', stress: false }, { text: 'ship', stress: false }],
        ipaUK: '/ˈsen.sə.ʃɪp/',
        ipaUS: '/ˈsen.sɚ.ʃɪp/',
        meaningVi: 'Sự kiểm duyệt (nội dung, truyền thông)',
        defEn: 'The action of preventing part or the whole of a book, film, or digital post from being seen or made available to the public.',
        otherMeanings: [
          {
            pos: 'n',
            context: 'Tâm lý học (Cambridge)',
            meaningVi: 'Cơ chế tự kiểm duyệt / kìm nén suy nghĩ trong tiềm thức (self-censorship)',
            defEn: 'The suppression of unacceptable thoughts or expression by an individual themselves.',
            exampleEn: 'Fear of online backlash often leads to widespread self-censorship.'
          }
        ],
        synonyms: ['content moderation', 'restriction'],
        wordFamily: 'censor (v, n)',
        collocationEn: 'impose strict media censorship',
        collocationVi: '(áp đặt kiểm duyệt truyền thông nghiêm ngặt)',
        exampleEn: 'Many parents support online censorship to shield children from violent content.',
        exampleVi: 'Nhiều phụ huynh ủng hộ kiểm duyệt trực tuyến để bảo vệ trẻ em khỏi nội dung bạo lực.',
        tip: 'Phân biệt chính tả: <b>censor</b> (kiểm duyệt) ≠ <b>sensor</b> (cảm biến điện tử)! Trọng âm rơi vào âm đầu <b>CEN</b>.',
        reactionText: '🔍 Bộ lọc kiểm duyệt nội dung an toàn đã kích hoạt!',
        challenge: {
          type: 'spell',
          prompt: 'Đừng nhầm với "sensor"! Điền 2 chữ cái thiếu:',
          template: [null, 'e', 'n', 's', null, 'r', 's', 'h', 'i', 'p'],
          answers: ['c', 'o'],
          choices: ['c', 's', 'o', 'e']
        },
        svg: '<svg viewBox="0 0 220 175" class="w-full h-full"><rect x="6" y="6" width="208" height="163" rx="18" fill="#EFF6FF"/><rect x="42" y="34" width="136" height="108" rx="12" fill="#FFFFFF" stroke="#93C5FD" stroke-width="3"/><line x1="60" y1="62" x2="156" y2="62" stroke="#CBD5E1" stroke-width="6" stroke-linecap="round"/><g class="trig-glow"><rect x="58" y="80" width="96" height="16" rx="4" fill="#1E293B"/><text x="106" y="92" text-anchor="middle" font-size="11" font-weight="800" fill="#FFFFFF" font-family="sans-serif">FILTERED</text></g><line x1="60" y1="114" x2="142" y2="114" stroke="#CBD5E1" stroke-width="6" stroke-linecap="round"/></svg>'
      }
    ]
  };

  function mount(container) { render(container); }

  function render(container) {
    const decks = App.Store.getAllDecks();
    const presetOptions = Object.entries(App.StudioSvgPresets)
      .map(([k, v]) => `<option value="${k}">${v.name}</option>`)
      .join('');

    container.innerHTML = `
      <div style="max-width:980px;margin:0 auto;">
        <div class="section-head" style="margin-top:0;">
          <div>
            <h2 class="section-title">✨ Studio Thêm Flashcard Động IELTS</h2>
            <p style="margin:4px 0 0;color:var(--text-muted);font-size:13.5px;">
              Nhập bộ thẻ JSON sinh từ skill <code>lam-flashcard-ielts</code> (chuẩn Cambridge Dictionary, có mục Các nghĩa khác, không dùng đọc Việt hóa), tự tạo thẻ mới hoặc nhập CSV.
            </p>
          </div>
          <button class="btn btn-outline btn-sm" id="btnStudioBack">← Về Trang Chủ</button>
        </div>

        <div class="studio-tabs">
          <button class="btn ${activeTab === 'json' ? 'btn-primary' : 'btn-outline'}" data-stab="json">🤖 Nhập JSON (từ skill lam-flashcard-ielts)</button>
          <button class="btn ${activeTab === 'form' ? 'btn-primary' : 'btn-outline'}" data-stab="form">🎨 Tự tạo 1 thẻ IELTS</button>
          <button class="btn ${activeTab === 'csv' ? 'btn-primary' : 'btn-outline'}" data-stab="csv">📋 Nhập nhanh danh sách (CSV)</button>
          <button class="btn ${activeTab === 'manage' ? 'btn-primary' : 'btn-outline'}" data-stab="manage">📦 Xuất / Quản lý bộ thẻ</button>
        </div>

        <div class="card" style="padding:22px;">
          ${activeTab === 'json' ? `
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:12px;">
              <div>
                <strong style="font-size:15px;">Dán mã JSON hoặc tải file <code>.json</code> từ skill <code>lam-flashcard-ielts</code></strong>
                <div style="font-size:12.5px;color:var(--text-muted);margin-top:2px;">Hỗ trợ đầy đủ <code>otherMeanings</code> (các nghĩa khác Cambridge), <code>cambridgeUrl</code>, <code>synonyms</code>, <code>wordFamily</code> và sơ đồ SVG tương tác.</div>
              </div>
              <div style="display:flex;gap:8px;flex-wrap:wrap;">
                <button type="button" class="btn btn-outline btn-sm" id="btnFillSampleJson">✨ Dán mẫu thử Crime & Media</button>
                <label class="btn btn-outline btn-sm" style="cursor:pointer;">
                  📂 Tải file .json
                  <input type="file" id="jsonFileInput" accept=".json,application/json" style="display:none;" />
                </label>
              </div>
            </div>
            <div class="field">
              <textarea id="jsonTextarea" rows="11" placeholder='Dán JSON bộ thẻ chuẩn lam-flashcard-ielts tại đây...' style="font-family:var(--font-mono);font-size:12.5px;"></textarea>
            </div>
            <div id="jsonError" style="color:var(--danger);font-size:13px;font-weight:700;margin-top:8px;"></div>
            <div style="display:flex;gap:10px;margin-top:14px;">
              <button type="button" class="btn btn-primary" id="btnImportJson">🚀 Nạp Bộ Thẻ IELTS Vào Web</button>
            </div>
          ` : ''}

          ${activeTab === 'form' ? `
            <form id="singleCardForm" class="form-grid">
              <div class="field">
                <label>Thêm vào bộ thẻ *</label>
                <select id="fDeckId">
                  <option value="__new__">➕ Lưu vào "My IELTS Vocab Notebook"</option>
                  ${decks.map(d => `<option value="${d.id}">${d.topicEmoji || '📘'} ${d.title}</option>`).join('')}
                </select>
              </div>
              <div class="field">
                <label>Từ vựng IELTS *</label>
                <input id="fWord" required placeholder="vd: account, issue, reserve, detrimental..." />
              </div>
              <div class="field">
                <label>Nghĩa chính trong IELTS *</label>
                <input id="fMeaning" required placeholder="vd: Giải thích / chiếm tỷ lệ (account for)..." />
              </div>
              <div class="field">
                <label>Phiên âm IPA (UK / US chuẩn Cambridge) *</label>
                <input id="fIpa" required placeholder="vd: /əˈkaʊnt/" />
              </div>
              <div class="field">
                <label>Band mục tiêu & Từ loại</label>
                <input id="fLevel" placeholder="vd: Band 7.5 · Polysemy" value="Band 7.5 · Academic" />
              </div>
              <div class="field">
                <label>Tách âm tiết (âm nhấn viết HOA)</label>
                <input id="fSyllables" placeholder="vd: ac-COUNT" />
              </div>
              <div class="field">
                <label>Từ đồng nghĩa Paraphrase (cách nhau dấu phẩy)</label>
                <input id="fSyns" placeholder="vd: explain, represent, constitute" />
              </div>
              <div class="field">
                <label>Collocation ăn điểm</label>
                <input id="fCollocation" placeholder="vd: account for a large share of" />
              </div>
              <div class="field full">
                <label>📚 Các nghĩa khác theo Cambridge Dictionary (mỗi dòng 1 nghĩa: <code>từ loại | Ngữ cảnh | Nghĩa Việt | Định nghĩa Anh | Ví dụ</code>)</label>
                <textarea id="fOtherMeanings" rows="3" placeholder="n | Tài chính | Tài khoản ngân hàng | An arrangement with a bank to keep money | She opened a savings account.
n | Báo chí | Bản tường thuật, lời kể lại | A written or spoken description of an event | He gave a detailed account of the incident."></textarea>
              </div>
              <div class="field">
                <label>Mẫu sơ đồ SVG động có sẵn</label>
                <select id="fPreset">${presetOptions}</select>
              </div>
              <div class="field">
                <label>Họ từ (Word Family)</label>
                <input id="fWordFamily" placeholder="vd: accountable (adj), accountability (n)" />
              </div>
              <div class="field full">
                <label>Câu ví dụ IELTS Band 8.0</label>
                <input id="fExEn" placeholder="vd: Renewable sources now account for nearly half of the country's electricity." />
              </div>
              <div class="field full">
                <label>Dịch câu ví dụ</label>
                <input id="fExVi" placeholder="vd: Các nguồn năng lượng tái tạo hiện chiếm gần một nửa sản lượng điện quốc gia." />
              </div>
              <div class="field full">
                <label>🎓 Mẹo Giám khảo IELTS (giới từ, sắc thái, bẫy đa nghĩa)</label>
                <input id="fTip" placeholder="vd: Trong Task 1 dùng 'account for + %' để mô tả tỷ trọng cực kỳ tự nhiên!" />
              </div>
              <div class="field full">
                <label>Mã SVG động tùy chỉnh (tùy chọn — để trống sẽ dùng mẫu ở trên)</label>
                <textarea id="fSvg" rows="2" placeholder='<svg viewBox="0 0 220 175">...</svg>' style="font-family:var(--font-mono);font-size:12px;"></textarea>
              </div>
              <div class="field full" style="flex-direction:row;">
                <button type="submit" class="btn btn-primary">💾 Lưu Thẻ IELTS & Học Ngay</button>
              </div>
            </form>
          ` : ''}

          ${activeTab === 'csv' ? `
            <div class="form-grid" style="margin-bottom:12px;">
              <div class="field">
                <label>Tên bộ thẻ IELTS mới *</label>
                <input id="csvDeckTitle" value="IELTS Polysemy & Academic Pack" />
              </div>
              <div class="field">
                <label>Chủ đề sơ đồ SVG động</label>
                <select id="csvPreset">${presetOptions}</select>
              </div>
            </div>
            <div class="field">
              <label>Mỗi dòng 1 từ: <code>word | IPA | Nghĩa chính | Nghĩa khác (nếu có) | Đồng nghĩa (,) | Câu ví dụ</code></label>
              <textarea id="csvInput" rows="8" style="font-family:var(--font-mono);font-size:12.8px;" placeholder="account | /əˈkaʊnt/ | Chiếm tỷ lệ, giải thích (account for) | (n) Tài khoản ngân hàng; bản tường thuật | represent, explain | Transport accounts for 30% of emissions.
issue | /ˈɪʃ.uː/ | Vấn đề xã hội cần bàn luận | (v) Ban hành, phát hành (giấy phép/báo) | matter, publish | The government issued new safety guidelines."></textarea>
            </div>
            <div style="display:flex;gap:10px;margin-top:14px;flex-wrap:wrap;">
              <button type="button" class="btn btn-outline btn-sm" id="btnFillCsvSample">✨ Điền thử 4 từ đa nghĩa Cambridge</button>
              <button type="button" class="btn btn-primary" id="btnImportCsv">🚀 Tạo Bộ Thẻ IELTS Từ Danh Sách</button>
            </div>
          ` : ''}

          ${activeTab === 'manage' ? `
            <p style="margin:0 0 14px;font-size:13.5px;color:var(--text-muted);">
              Xuất file <code>.json</code> để sao lưu bộ từ IELTS của bạn hoặc xóa các bộ thẻ tự thêm.
            </p>
            <div style="display:flex;flex-direction:column;gap:10px;">
              ${decks.map(d => {
                const custom = App.Store.isCustomDeck(d.id);
                return `
                  <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;padding:12px 14px;border-radius:14px;border:1px solid var(--border);background:var(--surface-soft);">
                    <div>
                      <strong>${d.topicEmoji || '📘'} ${d.title}</strong>
                      <span class="pill" style="margin-left:6px;">${d.cards.length} từ</span>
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

    if (activeTab === 'json') {
      const ta = container.querySelector('#jsonTextarea');
      const errBox = container.querySelector('#jsonError');
      container.querySelector('#btnFillSampleJson').onclick = () => {
        ta.value = JSON.stringify(SAMPLE_IELTS_JSON, null, 2);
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
              id: parsed.id || slugify(parsed.title || 'ielts-deck'),
              title: parsed.title || 'Bộ Thẻ IELTS Mới',
              subtitle: parsed.subtitle || 'Nhập từ skill lam-flashcard-ielts',
              topicEmoji: parsed.topicEmoji || '📘',
              level: parsed.level || 'IELTS Band 7.0+',
              accentColor: parsed.accentColor || '#1d4ed8',
              cards: parsed.cards.map(c => normalizeCard(c, 'chart'))
            };
            App.Store.saveCustomDeck(deck);
            App.Audio.sfx.mastered();
            App.Audio.confetti(24);
            App.Audio.showToast(`🎉 Đã nạp bộ "${deck.title}" (${deck.cards.length} thẻ động)!`);
            App.Router.go('flashcard', { deckId: deck.id });
          } else if (parsed && parsed.word) {
            const card = normalizeCard(parsed, 'chart');
            const deck = App.Store.addCardToDeck('my-ielts-notebook', card);
            App.Audio.sfx.mastered();
            App.Audio.showToast(`🎉 Đã thêm thẻ "${card.word}"!`);
            App.Router.go('flashcard', { deckId: deck.id });
          } else {
            errBox.textContent = '⚠️ JSON cần chứa "cards": [...] (bộ thẻ) hoặc "word" (thẻ lẻ).';
          }
        } catch (err) {
          errBox.textContent = '⚠️ Lỗi cú pháp JSON: ' + err.message;
        }
      };
    }

    if (activeTab === 'form') {
      container.querySelector('#singleCardForm').onsubmit = (e) => {
        e.preventDefault();
        const word = container.querySelector('#fWord').value.trim();
        const meaningVi = container.querySelector('#fMeaning').value.trim();
        const ipa = container.querySelector('#fIpa').value.trim();
        const presetKey = container.querySelector('#fPreset').value;
        const card = normalizeCard({
          word, meaningVi,
          ipaUK: ipa,
          ipaUS: ipa,
          level: container.querySelector('#fLevel').value.trim() || 'IELTS Band 7.5',
          synonyms: container.querySelector('#fSyns').value.trim(),
          wordFamily: container.querySelector('#fWordFamily').value.trim(),
          collocationEn: container.querySelector('#fCollocation').value.trim(),
          otherMeanings: parseOtherMeaningsLines(container.querySelector('#fOtherMeanings').value),
          syllables: parseSyllablesText(container.querySelector('#fSyllables').value, word),
          exampleEn: container.querySelector('#fExEn').value.trim(),
          exampleVi: container.querySelector('#fExVi').value.trim(),
          tip: container.querySelector('#fTip').value.trim(),
          svg: container.querySelector('#fSvg').value.trim()
        }, presetKey);

        const targetDeck = container.querySelector('#fDeckId').value;
        const savedDeck = App.Store.addCardToDeck(targetDeck === '__new__' ? 'my-ielts-notebook' : targetDeck, card);
        App.Audio.sfx.mastered();
        App.Audio.confetti(20);
        App.Audio.showToast(`✨ Đã thêm thẻ IELTS "${card.word}"!`);
        App.Router.go('flashcard', { deckId: savedDeck.id });
      };
    }

    if (activeTab === 'csv') {
      container.querySelector('#btnFillCsvSample').onclick = () => {
        container.querySelector('#csvDeckTitle').value = 'IELTS Cambridge Multi-Meaning Set';
        container.querySelector('#csvInput').value =
          'account | /əˈkaʊnt/ | Chiếm tỷ lệ, giải thích (account for) | (n) Tài khoản ngân hàng; lời tường thuật | represent, explain | Transport accounts for 30% of emissions.\n' +
          'issue | /ˈɪʃ.uː/ | Vấn đề quan trọng cần tranh luận | (v) Ban hành chính thức; (n) số phát hành tạp chí | matter, publish | The ministry issued strict environmental rules.\n' +
          'reserve | /rɪˈzɜːv/ | Đặt trước; dự trữ (tài nguyên) | (n) Khu bảo tồn thiên nhiên (nature reserve) | conserve, book | The country expanded its marine nature reserves.\n' +
          'subject | /ˈsʌb.dʒekt/ | Môn học, chủ đề nghiên cứu | (v) Bắt chịu đựng (subject sb to); (adj) dễ bị ảnh hưởng | topic, expose | Coastal cities are subject to severe flooding.';
      };
      container.querySelector('#btnImportCsv').onclick = () => {
        const title = container.querySelector('#csvDeckTitle').value.trim() || 'Bộ IELTS Tự Nhập';
        const presetKey = container.querySelector('#csvPreset').value;
        const lines = container.querySelector('#csvInput').value.split(/\r?\n/).map(l => l.trim()).filter(Boolean);
        const cards = [];
        lines.forEach(line => {
          const parts = line.split(/[|\t]/).map(s => s.trim());
          if (parts.length >= 2 && parts[0]) {
            const word = parts[0];
            const ipaUK = parts.length >= 3 ? parts[1] : '';
            const meaningVi = parts.length >= 3 ? parts[2] : parts[1];
            const otherRaw = parts[3] || '';
            const otherMeanings = otherRaw ? [{ pos: 'nghĩa khác', context: 'Cambridge', meaningVi: otherRaw, defEn: '' }] : [];
            const synonyms = parts[4] || '';
            const exampleEn = parts[5] || `Mastering "${word}" improves IELTS Lexical Resource.`;
            cards.push(normalizeCard({ word, ipaUK, meaningVi, otherMeanings, synonyms, exampleEn }, presetKey));
          }
        });
        if (!cards.length) return App.Audio.showToast('⚠️ Hãy nhập ít nhất 1 dòng từ vựng hợp lệ!');
        const deck = {
          id: slugify(title) + '-' + Date.now().toString().slice(-4),
          title,
          subtitle: `Bộ IELTS tự nhập (${cards.length} thẻ động)`,
          topicEmoji: '📝',
          level: 'IELTS Tự Nhập',
          accentColor: (App.StudioSvgPresets[presetKey] || App.StudioSvgPresets.chart).accent,
          cards
        };
        App.Store.saveCustomDeck(deck);
        App.Audio.sfx.mastered();
        App.Audio.confetti(24);
        App.Audio.showToast(`🎉 Đã tạo bộ "${title}" (${cards.length} thẻ động)!`);
        App.Router.go('flashcard', { deckId: deck.id });
      };
    }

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
})(window.LuyenTuIELTS);
