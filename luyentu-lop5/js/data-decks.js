// ============================================================================
// data-decks.js — 3 Built-In Grade 5 Global Success + Cambridge Flyers Decks
// (15 bespoke interactive SVG animated cards + Studio SVG Preset Templates)
// ============================================================================
window.LuyenTuKids = window.LuyenTuKids || {};

(function (App) {
  App.BuiltInDecks = [
    // ========================================================================
    // DECK 1: Unit 5 — My Future Job (Approved Prototype Set)
    // ========================================================================
    {
      id: 'unit-5-my-future-job',
      title: 'Unit 5: My Future Job',
      subtitle: 'Nghề nghiệp mơ ước & lý do (Global Success 5 + A2 Flyers)',
      topicEmoji: '🚀',
      level: 'Global Success 5 · A2 Flyers',
      accentColor: '#f97316',
      cards: [
        {
          id: 'firefighter',
          word: 'firefighter',
          pos: 'danh từ (n)',
          level: 'Global Success 5 · Unit 5',
          accentBorder: '#f97316',
          artBg: 'linear-gradient(135deg, #fff3e0 0%, #ffedd5 55%, #fed7aa 100%)',
          syllables: [
            { text: 'FIRE', stress: true },
            { text: 'fight', stress: false },
            { text: 'er', stress: false }
          ],
          ipaUK: '/ˈfaɪə.faɪ.tər/',
          ipaUS: '/ˈfaɪr.faɪ.t̬ɚ/',
          vietRead: 'PHAI-ơ-phai-tơ',
          meaningVi: 'Lính cứu hỏa',
          defEn: 'A brave person whose job is to stop fires and help people.',
          collocationEn: 'put out fires',
          collocationVi: '(dập tắt các đám cháy)',
          exampleEn: "I'd like to be a firefighter because I'd like to put out fires.",
          exampleVi: 'Mình muốn làm lính cứu hỏa vì mình muốn dập tắt các đám cháy.',
          tip: 'Ghép 2 từ quen thuộc: <b>fire</b> (lửa) + <b>fighter</b> (chiến binh) = Chiến binh dập lửa! Nhớ bật rõ âm <b>/t/</b> nhé.',
          reactionText: '💦 Phụt! Dập tắt đám cháy rồi!',
          challenge: {
            type: 'spell',
            prompt: 'Điền 2 chữ cái còn thiếu để hoàn thiện từ:',
            template: ['f', 'i', 'r', 'e', 'f', null, 'g', 'h', null, 'e', 'r'],
            answers: ['i', 't'],
            choices: ['i', 'e', 't', 'd']
          },
          svg: `<svg viewBox="0 0 220 175" class="w-full h-full" role="img" aria-label="Lính cứu hỏa"><rect x="6" y="6" width="208" height="163" rx="18" fill="#FFF7ED"/><circle cx="48" cy="36" r="14" fill="#FED7AA" opacity="0.55"/><circle cx="62" cy="34" r="11" fill="#FED7AA" opacity="0.55"/><rect x="14" y="138" width="192" height="24" rx="10" fill="#FDBA74" opacity="0.45"/><g class="anim-float"><rect x="34" y="88" width="44" height="52" rx="12" fill="#DC2626"/><rect x="34" y="106" width="44" height="7" fill="#FACC15"/><rect x="34" y="124" width="44" height="6" fill="#FACC15"/><circle cx="56" cy="68" r="18" fill="#FDE68A"/><circle cx="50" cy="66" r="2.5" fill="#1E293B"/><circle cx="62" cy="66" r="2.5" fill="#1E293B"/><path d="M51 74 Q56 79 61 74" stroke="#1E293B" stroke-width="2.2" fill="none" stroke-linecap="round"/><path d="M35 61 C36 42 76 42 77 61 Z" fill="#EF4444"/><rect x="30" y="59" width="52" height="6" rx="3" fill="#B91C1C"/><circle cx="56" cy="52" r="5" fill="#FACC15"/><path d="M74 102 L98 100" stroke="#DC2626" stroke-width="11" stroke-linecap="round"/><rect x="94" y="94" width="16" height="12" rx="4" fill="#475569"/></g><path class="trig-water" d="M111 100 Q140 88 168 112" stroke="#38BDF8" stroke-width="8" stroke-linecap="round" fill="none" stroke-dasharray="90" stroke-dashoffset="90" opacity="0"/><path class="trig-water" d="M111 100 Q142 96 164 120" stroke="#BAE6FD" stroke-width="4" stroke-linecap="round" fill="none" stroke-dasharray="90" stroke-dashoffset="90" opacity="0"/><g class="trig-fire"><g class="anim-flame"><path d="M168 140 C145 140 144 114 159 102 C158 111 164 112 167 92 C184 104 190 120 183 134 C179 139 174 140 168 140 Z" fill="#F97316"/><path d="M168 140 C156 140 156 123 166 113 C175 122 178 134 168 140 Z" fill="#FACC15"/></g></g><g class="trig-steam" opacity="0"><circle cx="164" cy="112" r="10" fill="#E2E8F0"/><circle cx="177" cy="106" r="8" fill="#F1F5F9"/><circle cx="156" cy="102" r="6" fill="#FFFFFF"/></g></svg>`
        },
        {
          id: 'gardener',
          word: 'gardener',
          pos: 'danh từ (n)',
          level: 'Global Success 5 · Unit 5',
          accentBorder: '#10b981',
          artBg: 'linear-gradient(135deg, #ecfdf5 0%, #d1fae5 60%, #a7f3d0 100%)',
          syllables: [
            { text: 'GAR', stress: true },
            { text: 'den', stress: false },
            { text: 'er', stress: false }
          ],
          ipaUK: '/ˈɡɑː.dən.ər/',
          ipaUS: '/ˈɡɑːr.dən.ɚ/',
          vietRead: 'GA-đờ-nơ',
          meaningVi: 'Người làm vườn',
          defEn: 'Someone who takes care of a garden and grows flowers or plants.',
          collocationEn: 'grow flowers',
          collocationVi: '(trồng hoa)',
          exampleEn: "Why would you like to be a gardener? — Because I'd like to grow flowers.",
          exampleVi: 'Sao bạn muốn làm người làm vườn? — Vì mình muốn trồng hoa.',
          tip: 'Bí kíp siêu gọn: <b>garden</b> (khu vườn) + đuôi <b>-er</b> (người làm nghề) = Người làm vườn! Giọng Anh kéo dài âm <b>/ɑː/</b>.',
          reactionText: '🌸 Tưới nước xong, hoa nở rực rỡ!',
          challenge: {
            type: 'choice',
            prompt: 'Chọn cụm hành động đúng với nghề "gardener":',
            options: [
              { label: '🌷 grow flowers', correct: true },
              { label: '✈️ fly a plane', correct: false },
              { label: '🔥 put out fires', correct: false }
            ]
          },
          svg: `<svg viewBox="0 0 220 175" class="w-full h-full" role="img" aria-label="Người làm vườn"><rect x="6" y="6" width="208" height="163" rx="18" fill="#ECFDF5"/><circle cx="182" cy="36" r="16" fill="#FDE047"/><circle cx="182" cy="36" r="22" fill="#FEF08A" opacity="0.45"/><path d="M12 146 Q110 120 208 146 L208 164 Q208 169 200 169 L20 169 Q12 169 12 164 Z" fill="#34D399"/><ellipse cx="145" cy="148" rx="46" ry="10" fill="#92400E" opacity="0.3"/><g class="trig-can"><rect x="34" y="54" width="44" height="34" rx="8" fill="#0EA5E9"/><path d="M34 62 C20 62 20 82 34 82" stroke="#0284C7" stroke-width="5" fill="none"/><path d="M78 72 L106 56 L109 62 L78 82 Z" fill="#38BDF8"/><ellipse cx="108" cy="58" rx="5" ry="8" transform="rotate(-25 108 58)" fill="#0369A1"/></g><g class="trig-drop" opacity="0"><circle cx="118" cy="76" r="3.5" fill="#38BDF8"/><circle cx="128" cy="84" r="3" fill="#0EA5E9"/><circle cx="140" cy="78" r="3.5" fill="#38BDF8"/><circle cx="150" cy="86" r="3" fill="#0EA5E9"/></g><g class="trig-flower"><path d="M124 146 Q122 126 125 110" stroke="#059669" stroke-width="4.5" fill="none" stroke-linecap="round"/><ellipse cx="115" cy="130" rx="8" ry="4" transform="rotate(-25 115 130)" fill="#10B981"/><circle cx="125" cy="100" r="7" fill="#F472B6"/><circle cx="117" cy="106" r="7" fill="#F472B6"/><circle cx="133" cy="106" r="7" fill="#F472B6"/><circle cx="120" cy="114" r="7" fill="#F472B6"/><circle cx="130" cy="114" r="7" fill="#F472B6"/><circle cx="125" cy="107" r="6" fill="#FACC15"/><path d="M164 146 Q166 122 162 100" stroke="#059669" stroke-width="4.5" fill="none" stroke-linecap="round"/><ellipse cx="173" cy="126" rx="8" ry="4" transform="rotate(25 173 126)" fill="#10B981"/><circle cx="162" cy="88" r="7" fill="#FB923C"/><circle cx="153" cy="94" r="7" fill="#FB923C"/><circle cx="171" cy="94" r="7" fill="#FB923C"/><circle cx="156" cy="103" r="7" fill="#FB923C"/><circle cx="168" cy="103" r="7" fill="#FB923C"/><circle cx="162" cy="96" r="7" fill="#78350F"/></g></svg>`
        },
        {
          id: 'reporter',
          word: 'reporter',
          pos: 'danh từ (n)',
          level: 'Global Success 5 · Unit 5',
          accentBorder: '#6366f1',
          artBg: 'linear-gradient(135deg, #eef2ff 0%, #e0e7ff 60%, #c7d2fe 100%)',
          syllables: [
            { text: 're', stress: false },
            { text: 'POR', stress: true },
            { text: 'ter', stress: false }
          ],
          ipaUK: '/rɪˈpɔː.tər/',
          ipaUS: '/rɪˈpɔːr.t̬ɚ/',
          vietRead: 'ri-PO-tơ',
          meaningVi: 'Phóng viên',
          defEn: 'A person who finds news stories and reports them on TV or online.',
          collocationEn: 'report the news',
          collocationVi: '(đưa tin tức)',
          exampleEn: 'My sister would like to be a reporter to report the news.',
          exampleVi: 'Chị mình muốn trở thành phóng viên để đưa tin tức.',
          tip: 'Chú ý trọng âm rơi vào âm thứ 2: re-<b>POR</b>-ter (không nhấn âm đầu nhé!). Học cặp đôi <b>report</b> → <b>reporter</b>.',
          reactionText: '📡 ON AIR! Đang truyền hình trực tiếp!',
          challenge: {
            type: 'spell',
            prompt: 'Điền 2 chữ cái còn thiếu để hoàn thiện từ:',
            template: ['r', 'e', 'p', null, 'r', null, 'e', 'r'],
            answers: ['o', 't'],
            choices: ['o', 'a', 't', 'd']
          },
          svg: `<svg viewBox="0 0 220 175" class="w-full h-full" role="img" aria-label="Phóng viên"><rect x="6" y="6" width="208" height="163" rx="18" fill="#EEF2FF"/><rect x="18" y="20" width="184" height="106" rx="14" fill="#1E1B4B"/><g class="trig-onair"><rect x="30" y="30" width="64" height="22" rx="6" fill="#EF4444"/><circle cx="40" cy="41" r="4" fill="#FFFFFF"/><text x="48" y="45" font-size="12" font-weight="800" fill="#FFFFFF" font-family="sans-serif">LIVE</text></g><g class="trig-wave" opacity="0"><circle cx="110" cy="84" r="32" stroke="#818CF8" stroke-width="3" fill="none"/><circle cx="110" cy="84" r="48" stroke="#38BDF8" stroke-width="2.5" fill="none"/></g><g class="anim-float"><rect x="103" y="96" width="14" height="52" rx="5" fill="#334155"/><rect x="93" y="88" width="34" height="22" rx="5" fill="#6366F1"/><text x="97" y="103" font-size="12" font-weight="800" fill="#FFFFFF" font-family="sans-serif">NEWS</text><circle cx="110" cy="74" r="17" fill="#94A3B8"/><line x1="94" y1="74" x2="126" y2="74" stroke="#475569" stroke-width="3"/><circle cx="104" cy="68" r="2" fill="#E2E8F0"/><circle cx="116" cy="68" r="2" fill="#E2E8F0"/></g><rect x="18" y="134" width="184" height="24" rx="8" fill="#4338CA"/><text x="34" y="150" font-size="12" font-weight="700" fill="#E0E7FF" font-family="sans-serif">GRADE 5 DAILY NEWS</text></svg>`
        },
        {
          id: 'writer',
          word: 'writer',
          pos: 'danh từ (n)',
          level: 'Global Success 5 · Unit 5',
          accentBorder: '#a855f7',
          artBg: 'linear-gradient(135deg, #faf5ff 0%, #f3e8ff 60%, #e9d5ff 100%)',
          syllables: [
            { text: 'WRI', stress: true },
            { text: 'ter', stress: false }
          ],
          ipaUK: '/ˈraɪ.tər/',
          ipaUS: '/ˈraɪ.t̬ɚ/',
          vietRead: 'RAI-tơ',
          meaningVi: 'Nhà văn',
          defEn: 'A person who writes stories, books, or exciting adventures.',
          collocationEn: 'write stories',
          collocationVi: '(viết truyện)',
          exampleEn: "I'd like to be a writer because I'd like to write stories for children.",
          exampleVi: 'Mình muốn làm nhà văn vì mình muốn viết truyện cho thiếu nhi.',
          tip: 'Bẫy phát âm kinh điển: Chữ <b>W</b> ở đầu là <b>ÂM CÂM</b>! Đọc là <b>/ˈraɪ.tər/</b>, không đọc là "goai-tơ" bé nhé!',
          reactionText: '✨ Bút thần đang viết nên câu chuyện kỳ diệu!',
          challenge: {
            type: 'choice',
            prompt: 'Mẹo phát âm: Chữ cái nào bị CÂM (không đọc) trong từ "writer"?',
            options: [
              { label: '🤫 Chữ W', correct: true },
              { label: '🔤 Chữ R', correct: false },
              { label: '🔤 Chữ T', correct: false }
            ]
          },
          svg: `<svg viewBox="0 0 220 175" class="w-full h-full" role="img" aria-label="Nhà văn"><rect x="6" y="6" width="208" height="163" rx="18" fill="#FAF5FF"/><path d="M26 112 Q68 98 110 114 L110 154 Q68 140 26 152 Z" fill="#FFFFFF" stroke="#C084FC" stroke-width="3"/><path d="M194 112 Q152 98 110 114 L110 154 Q152 140 194 152 Z" fill="#FFFFFF" stroke="#C084FC" stroke-width="3"/><line x1="40" y1="122" x2="94" y2="125" stroke="#D8B4FE" stroke-width="3" stroke-linecap="round"/><line x1="40" y1="134" x2="88" y2="136" stroke="#D8B4FE" stroke-width="3" stroke-linecap="round"/><line x1="126" y1="125" x2="180" y2="122" stroke="#D8B4FE" stroke-width="3" stroke-linecap="round"/><line x1="126" y1="136" x2="174" y2="134" stroke="#D8B4FE" stroke-width="3" stroke-linecap="round"/><g class="trig-magic" opacity="0"><text x="54" y="80" font-size="18">⭐</text><text x="102" y="62" font-size="20">✨</text><text x="148" y="76" font-size="18">🌟</text></g><circle cx="52" cy="48" r="4" fill="#F59E0B" class="anim-twinkle"/><circle cx="172" cy="44" r="5" fill="#A855F7" class="anim-twinkle" style="animation-delay:0.8s"/><g class="trig-quill"><g class="anim-float"><path d="M112 114 C124 72 152 38 176 28 C166 56 148 86 118 114 Z" fill="#9333EA"/><path d="M114 114 C132 82 152 54 172 32" stroke="#FDE047" stroke-width="2.5" fill="none"/><polygon points="112,114 107,124 119,118" fill="#F59E0B"/></g></g></svg>`
        },
        {
          id: 'astronaut',
          word: 'astronaut',
          pos: 'danh từ (n)',
          level: 'Cambridge A2 Flyers',
          accentBorder: '#0ea5e9',
          artBg: 'linear-gradient(135deg, #0f172a 0%, #1e1b4b 60%, #1e3a8a 100%)',
          syllables: [
            { text: 'AS', stress: true },
            { text: 'tro', stress: false },
            { text: 'naut', stress: false }
          ],
          ipaUK: '/ˈæs.trə.nɔːt/',
          ipaUS: '/ˈæs.trə.nɑːt/',
          vietRead: 'ÁT-xtrơ-nót',
          meaningVi: 'Phi hành gia',
          defEn: 'A person who travels in a spaceship to explore space and planets.',
          collocationEn: 'explore space',
          collocationVi: '(khám phá vũ trụ)',
          exampleEn: 'Would you like to be an astronaut and explore space?',
          exampleVi: 'Bạn có muốn làm phi hành gia và khám phá vũ trụ không?',
          tip: 'Nhớ dùng <b>an</b> astronaut (bắt đầu bằng nguyên âm <b>a</b>)! Mẹo nhớ: <b>Astro</b> (ngôi sao) + <b>naut</b> (thủy thủ) = Người lái tàu giữa các vì sao!',
          reactionText: '🚀 3... 2... 1... Phóng vào vũ trụ!',
          challenge: {
            type: 'spell',
            prompt: 'Điền 2 chữ cái còn thiếu để hoàn thiện từ:',
            template: ['a', 's', 't', 'r', null, 'n', 'a', 'u', null],
            answers: ['o', 't'],
            choices: ['o', 'u', 't', 'k']
          },
          svg: `<svg viewBox="0 0 220 175" class="w-full h-full" role="img" aria-label="Phi hành gia"><rect x="6" y="6" width="208" height="163" rx="18" fill="#0F172A"/><circle cx="32" cy="34" r="2.5" fill="#FDE047" class="anim-twinkle"/><circle cx="190" cy="36" r="2.5" fill="#FFFFFF" class="anim-twinkle" style="animation-delay:0.5s"/><circle cx="176" cy="144" r="2" fill="#93C5FD" class="anim-twinkle" style="animation-delay:1s"/><circle cx="40" cy="142" r="2" fill="#FFFFFF" class="anim-twinkle" style="animation-delay:1.3s"/><g transform="translate(46, 54)"><circle cx="0" cy="0" r="16" fill="#38BDF8"/><ellipse cx="0" cy="2" rx="26" ry="6" transform="rotate(-18)" fill="none" stroke="#FACC15" stroke-width="3.5"/></g><g class="trig-astro"><g class="anim-float"><rect x="86" y="76" width="38" height="44" rx="10" fill="#CBD5E1"/><rect x="90" y="74" width="30" height="46" rx="12" fill="#F8FAFC"/><rect x="98" y="88" width="14" height="10" rx="3" fill="#38BDF8"/><circle cx="105" cy="56" r="20" fill="#F8FAFC"/><rect x="91" y="45" width="28" height="18" rx="9" fill="#0284C7"/><path d="M96 50 Q101 47 107 49" stroke="#BAE6FD" stroke-width="2.5" stroke-linecap="round" fill="none"/><line x1="90" y1="86" x2="76" y2="76" stroke="#F8FAFC" stroke-width="8" stroke-linecap="round"/><line x1="120" y1="86" x2="134" y2="76" stroke="#F8FAFC" stroke-width="8" stroke-linecap="round"/><line x1="98" y1="120" x2="94" y2="138" stroke="#E2E8F0" stroke-width="8" stroke-linecap="round"/><line x1="112" y1="120" x2="116" y2="138" stroke="#E2E8F0" stroke-width="8" stroke-linecap="round"/></g></g><g class="trig-rocket" transform="translate(154, 96)"><path d="M12 0 C22 14 22 30 20 42 L4 42 C2 30 2 14 12 0 Z" fill="#F8FAFC"/><path d="M12 0 C17 7 19 14 19 18 L5 18 C5 14 7 7 12 0 Z" fill="#EF4444"/><circle cx="12" cy="26" r="5" fill="#38BDF8"/><polygon points="4,32 -4,44 5,42" fill="#EF4444"/><polygon points="20,32 28,44 19,42" fill="#EF4444"/><polygon points="7,42 12,56 17,42" fill="#F97316"/></g></svg>`
        }
      ]
    },

    // ========================================================================
    // DECK 2: Unit 9 — What Did You See At The Zoo?
    // ========================================================================
    {
      id: 'unit-9-at-the-zoo',
      title: 'Unit 9: At The Zoo',
      subtitle: 'Động vật hoang dã & chuyến tham quan sở thú (Global Success 5)',
      topicEmoji: '🦁',
      level: 'Global Success 5 · Unit 9',
      accentColor: '#10b981',
      cards: [
        {
          id: 'peacock',
          word: 'peacock',
          pos: 'danh từ (n)',
          level: 'Global Success 5 · Unit 9',
          accentBorder: '#0ea5e9',
          artBg: 'linear-gradient(135deg, #e0f2fe 0%, #ccfbf1 60%, #a7f3d0 100%)',
          syllables: [
            { text: 'PEA', stress: true },
            { text: 'cock', stress: false }
          ],
          ipaUK: '/ˈpiː.kɒk/',
          ipaUS: '/ˈpiː.kɑːk/',
          vietRead: 'PI-cóc',
          meaningVi: 'Con công',
          defEn: 'A large colourful bird with a beautiful fan-like blue and green tail.',
          collocationEn: 'move beautifully',
          collocationVi: '(di chuyển uyển chuyển)',
          exampleEn: 'The peacocks moved beautifully when we visited the zoo.',
          exampleVi: 'Những chú công di chuyển thật uyển chuyển khi chúng mình thăm sở thú.',
          tip: 'Âm <b>ea</b> đọc kéo dài <b>/iː/</b> (như từ <b>pea</b> - hạt đậu) + <b>cock</b>. Nhớ bật nhẹ âm <b>/k/</b> ở cuối nhé!',
          reactionText: '🦚 Xòe đuôi rực rỡ như quạt cầu vồng!',
          challenge: {
            type: 'spell',
            prompt: 'Điền 2 chữ cái còn thiếu để hoàn thiện từ:',
            template: ['p', null, 'a', 'c', 'o', 'c', null],
            answers: ['e', 'k'],
            choices: ['e', 'i', 'k', 't']
          },
          svg: `<svg viewBox="0 0 220 175" class="w-full h-full" role="img" aria-label="Con công"><rect x="6" y="6" width="208" height="163" rx="18" fill="#ECFEFF"/><ellipse cx="110" cy="152" rx="76" ry="12" fill="#86EFAC"/><g class="trig-zoom"><ellipse cx="110" cy="96" rx="72" ry="54" fill="#0D9488"/><ellipse cx="110" cy="98" rx="58" ry="42" fill="#14B8A6"/><circle cx="62" cy="74" r="9" fill="#38BDF8"/><circle cx="62" cy="74" r="4" fill="#FACC15"/><circle cx="84" cy="58" r="9" fill="#38BDF8"/><circle cx="84" cy="58" r="4" fill="#FACC15"/><circle cx="110" cy="52" r="9" fill="#38BDF8"/><circle cx="110" cy="52" r="4" fill="#FACC15"/><circle cx="136" cy="58" r="9" fill="#38BDF8"/><circle cx="136" cy="58" r="4" fill="#FACC15"/><circle cx="158" cy="74" r="9" fill="#38BDF8"/><circle cx="158" cy="74" r="4" fill="#FACC15"/></g><g class="anim-float"><ellipse cx="110" cy="118" rx="18" ry="24" fill="#1D4ED8"/><circle cx="110" cy="84" r="13" fill="#2563EB"/><circle cx="106" cy="82" r="2.2" fill="#FFFFFF"/><circle cx="114" cy="82" r="2.2" fill="#FFFFFF"/><polygon points="107,88 113,88 110,94" fill="#F59E0B"/><line x1="106" y1="71" x2="103" y2="62" stroke="#1D4ED8" stroke-width="2"/><circle cx="103" cy="61" r="2.5" fill="#FACC15"/><line x1="114" y1="71" x2="117" y2="62" stroke="#1D4ED8" stroke-width="2"/><circle cx="117" cy="61" r="2.5" fill="#FACC15"/></g></svg>`
        },
        {
          id: 'gorilla',
          word: 'gorilla',
          pos: 'danh từ (n)',
          level: 'Global Success 5 · Unit 9',
          accentBorder: '#64748b',
          artBg: 'linear-gradient(135deg, #f0fdf4 0%, #dcfce7 60%, #bbf7d0 100%)',
          syllables: [
            { text: 'go', stress: false },
            { text: 'RIL', stress: true },
            { text: 'la', stress: false }
          ],
          ipaUK: '/ɡəˈrɪl.ə/',
          ipaUS: '/ɡəˈrɪl.ə/',
          vietRead: 'gơ-RI-lơ',
          meaningVi: 'Khỉ đột',
          defEn: 'A very large, strong ape with dark fur that lives in African forests.',
          collocationEn: 'move quickly',
          collocationVi: '(di chuyển nhanh nhẹn)',
          exampleEn: 'I saw two big gorillas at the zoo yesterday.',
          exampleVi: 'Hôm qua mình đã thấy hai chú khỉ đột to lớn ở sở thú.',
          tip: 'Trọng âm rơi vào âm thứ 2: gơ-<b>RI</b>-lơ (nhớ có <b>2 chữ L</b> ở giữa: go-ri-<b>ll</b>-a nhé!).',
          reactionText: '🦍 Bùm bùm! Chú khỉ đột đang vỗ ngực!',
          challenge: {
            type: 'choice',
            prompt: 'Từ "gorilla" nhấn trọng âm ở âm tiết nào?',
            options: [
              { label: '✨ Âm thứ 2: go-RIL-la', correct: true },
              { label: '🔤 Âm thứ 1: GO-ril-la', correct: false },
              { label: '🔤 Âm thứ 3: go-ril-LA', correct: false }
            ]
          },
          svg: `<svg viewBox="0 0 220 175" class="w-full h-full" role="img" aria-label="Khỉ đột"><rect x="6" y="6" width="208" height="163" rx="18" fill="#DCFCE7"/><path d="M18 148 Q110 128 202 148 L202 166 L18 166 Z" fill="#4ADE80"/><circle cx="38" cy="38" r="18" fill="#22C55E" opacity="0.4"/><circle cx="184" cy="40" r="20" fill="#16A34A" opacity="0.35"/><g class="trig-bounce"><ellipse cx="110" cy="118" rx="42" ry="34" fill="#334155"/><ellipse cx="110" cy="118" rx="24" ry="20" fill="#64748B"/><circle cx="110" cy="70" r="26" fill="#1E293B"/><circle cx="83" cy="70" r="7" fill="#334155"/><circle cx="137" cy="70" r="7" fill="#334155"/><ellipse cx="110" cy="76" rx="18" ry="14" fill="#94A3B8"/><circle cx="102" cy="70" r="3" fill="#0F172A"/><circle cx="118" cy="70" r="3" fill="#0F172A"/><path d="M103 82 Q110 87 117 82" stroke="#0F172A" stroke-width="2.5" fill="none" stroke-linecap="round"/><path d="M72 106 Q56 122 68 136" stroke="#1E293B" stroke-width="14" stroke-linecap="round" fill="none"/><path d="M148 106 Q164 122 152 136" stroke="#1E293B" stroke-width="14" stroke-linecap="round" fill="none"/></g><g class="trig-sparkle" opacity="0"><text x="42" y="96" font-size="18">💥</text><text x="160" y="96" font-size="18">💥</text></g></svg>`
        },
        {
          id: 'python',
          word: 'python',
          pos: 'danh từ (n)',
          level: 'Global Success 5 · Unit 9',
          accentBorder: '#84cc16',
          artBg: 'linear-gradient(135deg, #f7fee7 0%, #ecfccb 60%, #d9f99d 100%)',
          syllables: [
            { text: 'PY', stress: true },
            { text: 'thon', stress: false }
          ],
          ipaUK: '/ˈpaɪ.θən/',
          ipaUS: '/ˈpaɪ.θɑːn/',
          vietRead: 'PAI-thơn',
          meaningVi: 'Con trăn',
          defEn: 'A very long, heavy snake that moves slowly and quietly.',
          collocationEn: 'move quietly',
          collocationVi: '(di chuyển lặng lẽ)',
          exampleEn: 'The python moved quietly across the green grass.',
          exampleVi: 'Con trăn trườn thật khẽ qua bãi cỏ xanh.',
          tip: 'Âm <b>y</b> đọc là <b>/aɪ/</b> (PAI) và âm <b>th</b> thổi hơi nhẹ giữa hai hàm răng (đặt đầu lưỡi nhẹ ra ngoài nhé!).',
          reactionText: '🐍 Xì xì! Chú trăn uốn lượn nhẹ nhàng!',
          challenge: {
            type: 'spell',
            prompt: 'Điền 2 chữ cái còn thiếu để hoàn thiện từ:',
            template: ['p', null, 't', null, 'o', 'n'],
            answers: ['y', 'h'],
            choices: ['y', 'i', 'h', 'k']
          },
          svg: `<svg viewBox="0 0 220 175" class="w-full h-full" role="img" aria-label="Con trăn"><rect x="6" y="6" width="208" height="163" rx="18" fill="#F7FEE7"/><rect x="14" y="136" width="192" height="26" rx="10" fill="#BEF264"/><g class="trig-wiggle"><path d="M36 132 C54 88 94 148 118 106 C138 70 164 96 176 74" stroke="#65A30D" stroke-width="18" stroke-linecap="round" fill="none"/><path d="M36 132 C54 88 94 148 118 106 C138 70 164 96 176 74" stroke="#FACC15" stroke-width="6" stroke-dasharray="6 14" stroke-linecap="round" fill="none"/><ellipse cx="180" cy="70" rx="14" ry="10" fill="#4D7C0F"/><circle cx="183" cy="67" r="2.6" fill="#FEF08A"/><circle cx="184" cy="67" r="1.2" fill="#0F172A"/><path d="M194 72 L204 70 M200 71 L205 75" stroke="#EF4444" stroke-width="2.2" stroke-linecap="round"/></g></svg>`
        },
        {
          id: 'roar',
          word: 'roar',
          pos: 'động từ (v)',
          level: 'Global Success 5 · Unit 9',
          accentBorder: '#f59e0b',
          artBg: 'linear-gradient(135deg, #fffbeb 0%, #fef3c7 60%, #fde68a 100%)',
          syllables: [{ text: 'ROAR', stress: true }],
          ipaUK: '/rɔːr/',
          ipaUS: '/rɔːr/',
          vietRead: 'RO (kéo dài)',
          meaningVi: 'Gầm vang (hổ, sư tử)',
          defEn: 'To make a very loud, deep sound like a tiger or a lion.',
          collocationEn: 'roar loudly',
          collocationVi: '(gầm thật to)',
          exampleEn: 'The tigers roared loudly when they were hungry.',
          exampleVi: 'Những chú hổ gầm thật to khi chúng đói bụng.',
          tip: 'Mẹo đọc cực dễ: Tròn môi đọc kéo dài âm <b>/ɔː/</b> giống tiếng hổ gầm <b>ROOOAR</b>! Quá khứ thêm <b>-ed</b>: <b>roared</b>.',
          reactionText: '🐯 GÀOOOO! Tiếng gầm vang khắp khu rừng!',
          challenge: {
            type: 'choice',
            prompt: 'Con vật nào thường "roar loudly" trong sở thú?',
            options: [
              { label: '🐯 Tigers & Lions', correct: true },
              { label: '🐟 Goldfish', correct: false },
              { label: '🐢 Turtles', correct: false }
            ]
          },
          svg: `<svg viewBox="0 0 220 175" class="w-full h-full" role="img" aria-label="Sư tử gầm vang"><rect x="6" y="6" width="208" height="163" rx="18" fill="#FFFBEB"/><g class="trig-wave" opacity="0"><circle cx="148" cy="86" r="24" stroke="#F97316" stroke-width="3.5" fill="none"/><circle cx="148" cy="86" r="42" stroke="#EF4444" stroke-width="3" fill="none"/></g><g class="trig-bounce"><circle cx="94" cy="92" r="44" fill="#D97706"/><circle cx="94" cy="92" r="32" fill="#FBBF24"/><circle cx="70" cy="64" r="9" fill="#D97706"/><circle cx="118" cy="64" r="9" fill="#D97706"/><circle cx="83" cy="84" r="3.5" fill="#1E293B"/><circle cx="105" cy="84" r="3.5" fill="#1E293B"/><polygon points="90,94 98,94 94,99" fill="#78350F"/><ellipse cx="94" cy="108" rx="11" ry="9" fill="#991B1B"/><polygon points="87,102 90,102 88.5,107" fill="#FFFFFF"/><polygon points="98,102 101,102 99.5,107" fill="#FFFFFF"/></g><g class="trig-sparkle" opacity="0"><text x="144" y="68" font-size="14" font-weight="900" fill="#EA580C" font-family="sans-serif">ROAR!</text></g></svg>`
        },
        {
          id: 'clever',
          word: 'clever',
          pos: 'tính từ (adj)',
          level: 'Global Success 5 · A2 Flyers',
          accentBorder: '#eab308',
          artBg: 'linear-gradient(135deg, #fefce8 0%, #fef9c3 60%, #fef08a 100%)',
          syllables: [
            { text: 'CLEV', stress: true },
            { text: 'er', stress: false }
          ],
          ipaUK: '/ˈklev.ər/',
          ipaUS: '/ˈklev.ɚ/',
          vietRead: 'CLE-vơ',
          meaningVi: 'Thông minh, lanh lợi',
          defEn: 'Quick to learn, understand, and solve tricky problems.',
          collocationEn: 'clever monkeys',
          collocationVi: '(những chú khỉ thông minh)',
          exampleEn: 'The monkeys are very clever because they can do fun tricks.',
          exampleVi: 'Những chú khỉ rất thông minh vì chúng có thể làm trò vui nhộn.',
          tip: 'Mẹo phát âm: Ghép nhanh cụm phụ âm <b>cl</b> (không tách thành "cờ-le"), nhấn âm đầu <b>CLE-vơ</b>! Đồng nghĩa với <b>smart</b>.',
          reactionText: '💡 Ting! Nảy ra ý tưởng siêu thông minh!',
          challenge: {
            type: 'spell',
            prompt: 'Điền 2 chữ cái còn thiếu để hoàn thiện từ:',
            template: ['c', 'l', null, 'v', null, 'r'],
            answers: ['e', 'e'],
            choices: ['e', 'a', 'i', 'o']
          },
          svg: `<svg viewBox="0 0 220 175" class="w-full h-full" role="img" aria-label="Thông minh"><rect x="6" y="6" width="208" height="163" rx="18" fill="#FEFCE8"/><g class="trig-glow"><circle cx="154" cy="48" r="20" fill="#FDE047"/><rect x="148" y="66" width="12" height="10" rx="3" fill="#64748B"/><line x1="154" y1="16" x2="154" y2="23" stroke="#F59E0B" stroke-width="3" stroke-linecap="round"/><line x1="184" y1="48" x2="177" y2="48" stroke="#F59E0B" stroke-width="3" stroke-linecap="round"/><line x1="124" y1="48" x2="131" y2="48" stroke="#F59E0B" stroke-width="3" stroke-linecap="round"/></g><g class="trig-bounce"><polygon points="62,62 76,34 90,62" fill="#EA580C"/><polygon points="104,62 118,34 132,62" fill="#EA580C"/><ellipse cx="97" cy="94" rx="36" ry="30" fill="#F97316"/><path d="M62 98 Q97 126 132 98 Q97 118 62 98 Z" fill="#FFF7ED"/><circle cx="84" cy="88" r="4" fill="#1E293B"/><circle cx="110" cy="88" r="4" fill="#1E293B"/><circle cx="97" cy="100" r="4.5" fill="#1E293B"/><rect x="74" y="81" width="20" height="14" rx="4" fill="none" stroke="#1E293B" stroke-width="2.5"/><rect x="100" y="81" width="20" height="14" rx="4" fill="none" stroke="#1E293B" stroke-width="2.5"/><line x1="94" y1="88" x2="100" y2="88" stroke="#1E293B" stroke-width="2.5"/></g></svg>`
        }
      ]
    },

    // ========================================================================
    // DECK 3: Unit 18 — Weather & Seasons
    // ========================================================================
    {
      id: 'unit-18-weather',
      title: 'Unit 18: Weather & Seasons',
      subtitle: 'Thời tiết, các mùa & dự báo ngày mai (Global Success 5 + Flyers)',
      topicEmoji: '🌈',
      level: 'Global Success 5 · Unit 18',
      accentColor: '#3b82f6',
      cards: [
        {
          id: 'stormy',
          word: 'stormy',
          pos: 'tính từ (adj)',
          level: 'Global Success 5 · Unit 18',
          accentBorder: '#6366f1',
          artBg: 'linear-gradient(135deg, #1e293b 0%, #334155 60%, #475569 100%)',
          syllables: [
            { text: 'STOR', stress: true },
            { text: 'my', stress: false }
          ],
          ipaUK: '/ˈstɔː.mi/',
          ipaUS: '/ˈstɔːr.mi/',
          vietRead: 'XTO-mi',
          meaningVi: 'Có bão, giông tố',
          defEn: 'Weather with very strong winds, heavy rain, and bright lightning.',
          collocationEn: 'stormy weather',
          collocationVi: '(thời tiết có bão)',
          exampleEn: 'It will be windy and stormy tomorrow, so stay inside!',
          exampleVi: 'Ngày mai trời sẽ có gió và bão, nên hãy ở trong nhà nhé!',
          tip: 'Quy tắc đổi danh từ sang tính từ thời tiết: <b>storm</b> (cơn bão) + <b>-y</b> = <b>stormy</b> (có bão)! Giống <i>rain → rainy, wind → windy</i>.',
          reactionText: '⚡ Đùng đoàng! Tia chớp lóe sáng bầu trời!',
          challenge: {
            type: 'spell',
            prompt: 'Điền 2 chữ cái còn thiếu để hoàn thiện từ:',
            template: ['s', 't', null, 'r', 'm', null],
            answers: ['o', 'y'],
            choices: ['o', 'a', 'y', 'i']
          },
          svg: `<svg viewBox="0 0 220 175" class="w-full h-full" role="img" aria-label="Trời có bão"><rect x="6" y="6" width="208" height="163" rx="18" fill="#1E293B"/><g class="anim-float"><circle cx="82" cy="64" r="24" fill="#64748B"/><circle cx="114" cy="56" r="30" fill="#475569"/><circle cx="144" cy="66" r="22" fill="#64748B"/><rect x="74" y="64" width="76" height="24" rx="10" fill="#475569"/></g><g class="trig-glow"><polygon points="114,82 96,118 112,118 102,150 132,108 114,108" fill="#FACC15"/></g><g class="trig-drop" opacity="0"><line x1="68" y1="98" x2="60" y2="122" stroke="#38BDF8" stroke-width="3.5" stroke-linecap="round"/><line x1="146" y1="98" x2="138" y2="122" stroke="#38BDF8" stroke-width="3.5" stroke-linecap="round"/><line x1="164" y1="104" x2="156" y2="128" stroke="#38BDF8" stroke-width="3.5" stroke-linecap="round"/></g></svg>`
        },
        {
          id: 'rainbow',
          word: 'rainbow',
          pos: 'danh từ (n)',
          level: 'Cambridge A2 Flyers',
          accentBorder: '#ec4899',
          artBg: 'linear-gradient(135deg, #eff6ff 0%, #dbeafe 60%, #fce7f3 100%)',
          syllables: [
            { text: 'RAIN', stress: true },
            { text: 'bow', stress: false }
          ],
          ipaUK: '/ˈreɪn.bəʊ/',
          ipaUS: '/ˈreɪn.boʊ/',
          vietRead: 'RÊN-bâu',
          meaningVi: 'Cầu vồng',
          defEn: 'An arch of seven bright colours seen in the sky after rain.',
          collocationEn: 'a colourful rainbow',
          collocationVi: '(cầu vồng rực rỡ)',
          exampleEn: 'Look! There is a bright rainbow in the sky after the rain.',
          exampleVi: 'Nhìn kìa! Có một chiếc cầu vồng rực rỡ trên bầu trời sau cơn mưa.',
          tip: 'Ghép 2 từ siêu đẹp: <b>rain</b> (mưa) + <b>bow</b> (cánh cung) = Cánh cung sau mưa (Cầu vồng)!',
          reactionText: '🌈 7 sắc cầu vồng bừng sáng sau cơn mưa!',
          challenge: {
            type: 'choice',
            prompt: 'Từ "rainbow" được ghép từ 2 từ tiếng Anh nào?',
            options: [
              { label: '🌧️ rain + 🏹 bow', correct: true },
              { label: '☀️ sun + ☁️ cloud', correct: false },
              { label: '💨 wind + ❄️ snow', correct: false }
            ]
          },
          svg: `<svg viewBox="0 0 220 175" class="w-full h-full" role="img" aria-label="Cầu vồng"><rect x="6" y="6" width="208" height="163" rx="18" fill="#EFF6FF"/><g class="trig-zoom"><path d="M32 132 A78 78 0 0 1 188 132" fill="none" stroke="#EF4444" stroke-width="10"/><path d="M42 132 A68 68 0 0 1 178 132" fill="none" stroke="#F97316" stroke-width="10"/><path d="M52 132 A58 58 0 0 1 168 132" fill="none" stroke="#FACC15" stroke-width="10"/><path d="M62 132 A48 48 0 0 1 158 132" fill="none" stroke="#22C55E" stroke-width="10"/><path d="M72 132 A38 38 0 0 1 148 132" fill="none" stroke="#3B82F6" stroke-width="10"/><path d="M82 132 A28 28 0 0 1 138 132" fill="none" stroke="#A855F7" stroke-width="10"/></g><g class="anim-float"><circle cx="42" cy="134" r="16" fill="#FFFFFF"/><circle cx="58" cy="136" r="14" fill="#FFFFFF"/><circle cx="164" cy="136" r="14" fill="#FFFFFF"/><circle cx="180" cy="134" r="16" fill="#FFFFFF"/></g><g class="trig-sparkle" opacity="0"><text x="98" y="42" font-size="20">✨</text><text x="48" y="54" font-size="16">⭐</text><text x="162" y="54" font-size="16">⭐</text></g></svg>`
        },
        {
          id: 'snowy',
          word: 'snowy',
          pos: 'tính từ (adj)',
          level: 'Global Success 5 · Unit 18',
          accentBorder: '#38bdf8',
          artBg: 'linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 60%, #bae6fd 100%)',
          syllables: [
            { text: 'SNOW', stress: true },
            { text: 'y', stress: false }
          ],
          ipaUK: '/ˈsnəʊ.i/',
          ipaUS: '/ˈsnoʊ.i/',
          vietRead: 'XNÂU-i',
          meaningVi: 'Có tuyết rơi',
          defEn: 'Cold winter weather when soft white snow falls from the sky.',
          collocationEn: 'cold and snowy',
          collocationVi: '(lạnh và có tuyết)',
          exampleEn: 'In winter, it is often very cold and snowy in Japan.',
          exampleVi: 'Vào mùa đông, trời thường rất lạnh và có tuyết ở Nhật Bản.',
          tip: 'Âm <b>ow</b> đọc là <b>/əʊ/</b> (XNÂU), không đọc là "xnau" nhé! Thêm đuôi <b>-y</b>: <b>snow → snowy</b>.',
          reactionText: '❄️ Tuyết trắng rơi ngập trời mùa đông!',
          challenge: {
            type: 'spell',
            prompt: 'Điền 2 chữ cái còn thiếu để hoàn thiện từ:',
            template: ['s', 'n', null, 'w', null],
            answers: ['o', 'y'],
            choices: ['o', 'a', 'y', 'e']
          },
          svg: `<svg viewBox="0 0 220 175" class="w-full h-full" role="img" aria-label="Trời có tuyết"><rect x="6" y="6" width="208" height="163" rx="18" fill="#E0F2FE"/><path d="M12 142 Q110 124 208 142 L208 166 L12 166 Z" fill="#FFFFFF"/><g class="trig-bounce"><circle cx="110" cy="126" r="24" fill="#FFFFFF" stroke="#BAE6FD" stroke-width="2"/><circle cx="110" cy="92" r="17" fill="#FFFFFF" stroke="#BAE6FD" stroke-width="2"/><rect x="96" y="104" width="28" height="7" rx="3" fill="#EF4444"/><circle cx="104" cy="89" r="2.2" fill="#0F172A"/><circle cx="116" cy="89" r="2.2" fill="#0F172A"/><polygon points="110,92 122,95 110,97" fill="#F97316"/><rect x="98" y="66" width="24" height="12" rx="3" fill="#1E293B"/><rect x="92" y="75" width="36" height="4" rx="2" fill="#1E293B"/></g><g class="trig-drop" opacity="0"><text x="36" y="42" font-size="16">❄️</text><text x="164" y="46" font-size="16">❄️</text><text x="64" y="64" font-size="14">❄️</text><text x="144" y="72" font-size="14">❄️</text></g></svg>`
        },
        {
          id: 'foggy',
          word: 'foggy',
          pos: 'tính từ (adj)',
          level: 'Cambridge A2 Flyers',
          accentBorder: '#94a3b8',
          artBg: 'linear-gradient(135deg, #f1f5f9 0%, #e2e8f0 60%, #cbd5e1 100%)',
          syllables: [
            { text: 'FOG', stress: true },
            { text: 'gy', stress: false }
          ],
          ipaUK: '/ˈfɒɡ.i/',
          ipaUS: '/ˈfɑːɡ.i/',
          vietRead: 'PHO-ghi',
          meaningVi: 'Có sương mù',
          defEn: 'Weather filled with thick white fog so it is hard to see far.',
          collocationEn: 'a foggy morning',
          collocationVi: '(một buổi sáng sương mù)',
          exampleEn: 'It is very foggy in Sa Pa early in the morning.',
          exampleVi: 'Ở Sa Pa sáng sớm có rất nhiều sương mù.',
          tip: 'Mẹo chính tả lớp 5: <b>fog</b> (1 nguyên âm + 1 phụ âm cuối) nên khi thêm <b>-y</b> phải <b>gấp đôi chữ g</b> → <b>foGGy</b> (giống <i>sunny</i>)!',
          reactionText: '🌫️ Sương mù giăng kín đỉnh núi Sa Pa!',
          challenge: {
            type: 'choice',
            prompt: 'Chính tả nào viết ĐÚNG của từ "có sương mù"?',
            options: [
              { label: '🌫️ fogy (1 chữ g)', correct: false },
              { label: '🌫️ foggy (2 chữ g)', correct: true },
              { label: '🌫️ fogey', correct: false }
            ]
          },
          svg: `<svg viewBox="0 0 220 175" class="w-full h-full" role="img" aria-label="Trời có sương mù"><rect x="6" y="6" width="208" height="163" rx="18" fill="#E2E8F0"/><polygon points="24,148 82,58 140,148" fill="#64748B"/><polygon points="96,148 152,70 202,148" fill="#475569"/><g class="trig-shrink"><rect x="20" y="76" width="160" height="14" rx="7" fill="#FFFFFF" opacity="0.88"/><rect x="44" y="102" width="156" height="15" rx="7" fill="#F8FAFC" opacity="0.92"/><rect x="18" y="128" width="174" height="14" rx="7" fill="#FFFFFF" opacity="0.86"/></g><circle cx="170" cy="40" r="14" fill="#FDE047" class="anim-twinkle"/></svg>`
        },
        {
          id: 'temperature',
          word: 'temperature',
          pos: 'danh từ (n)',
          level: 'Global Success 5 · A2 Flyers',
          accentBorder: '#ef4444',
          artBg: 'linear-gradient(135deg, #fef2f2 0%, #fee2e2 60%, #fecaca 100%)',
          syllables: [
            { text: 'TEM', stress: true },
            { text: 'prə', stress: false },
            { text: 'tʃər', stress: false }
          ],
          ipaUK: '/ˈtem.prə.tʃər/',
          ipaUS: '/ˈtem.prə.tʃɚ/',
          vietRead: 'TEM-prơ-chơ',
          meaningVi: 'Nhiệt độ',
          defEn: 'How hot or cold the air, water, or your body is.',
          collocationEn: 'high temperature',
          collocationVi: '(nhiệt độ cao / sốt cao)',
          exampleEn: 'What will the temperature be in Ha Noi tomorrow? — About 28 degrees.',
          exampleVi: 'Ngày mai nhiệt độ ở Hà Nội sẽ là bao nhiêu? — Khoảng 28 độ.',
          tip: 'Tuy viết dài 11 chữ nhưng người bản xứ chỉ đọc gọn 3 nhịp: <b>TEM-prơ-chơ</b>! Nhớ đuôi <b>-ture</b> đọc là <b>/tʃər/</b> (chơ) giống <i>future, picture</i>.',
          reactionText: '🌡️ 35°C! Trời mùa hè nóng rực luôn!',
          challenge: {
            type: 'spell',
            prompt: 'Điền 2 chữ cái còn thiếu để hoàn thiện từ:',
            template: ['t', 'e', 'm', 'p', 'e', 'r', null, 't', 'u', 'r', null],
            answers: ['a', 'e'],
            choices: ['a', 'o', 'e', 'i']
          },
          svg: `<svg viewBox="0 0 220 175" class="w-full h-full" role="img" aria-label="Nhiệt độ"><rect x="6" y="6" width="208" height="163" rx="18" fill="#FEF2F2"/><circle cx="164" cy="48" r="20" fill="#FB923C" class="anim-twinkle"/><g class="trig-zoom"><rect x="86" y="24" width="26" height="96" rx="13" fill="#FFFFFF" stroke="#94A3B8" stroke-width="3"/><circle cx="99" cy="128" r="22" fill="#FFFFFF" stroke="#94A3B8" stroke-width="3"/><rect x="94" y="48" width="10" height="72" rx="5" fill="#EF4444"/><circle cx="99" cy="128" r="15" fill="#EF4444"/><line x1="118" y1="42" x2="128" y2="42" stroke="#64748B" stroke-width="2.5"/><line x1="118" y1="62" x2="126" y2="62" stroke="#64748B" stroke-width="2.5"/><line x1="118" y1="82" x2="128" y2="82" stroke="#64748B" stroke-width="2.5"/></g><text x="134" y="102" font-size="18" font-weight="900" fill="#DC2626" font-family="sans-serif">35°C</text></svg>`
        }
      ]
    }
  ];

  // Preset interactive SVG templates for the Deck Studio (when creating cards via Form or CSV)
  App.StudioSvgPresets = {
    star: {
      name: '⭐ Ngôi sao & Học giỏi',
      accent: '#f59e0b',
      bg: 'linear-gradient(135deg, #fffbeb 0%, #fef3c7 100%)',
      reaction: '🌟 Siêu tỏa sáng! Học thật vui!',
      build: (label) => `<svg viewBox="0 0 220 175" class="w-full h-full"><rect x="6" y="6" width="208" height="163" rx="18" fill="#FFFBEB"/><g class="trig-bounce"><g class="anim-float"><polygon points="110,24 126,64 168,68 136,96 146,138 110,115 74,138 84,96 52,68 94,64" fill="#FACC15" stroke="#D97706" stroke-width="3"/><circle cx="101" cy="84" r="3" fill="#1E293B"/><circle cx="119" cy="84" r="3" fill="#1E293B"/><path d="M103 94 Q110 100 117 94" stroke="#1E293B" stroke-width="2.5" fill="none" stroke-linecap="round"/></g></g><g class="trig-sparkle" opacity="0"><text x="36" y="54" font-size="18">✨</text><text x="166" y="54" font-size="18">✨</text></g><text x="110" y="158" text-anchor="middle" font-size="13" font-weight="800" fill="#92400E" font-family="sans-serif">${label || 'VOCABULARY'}</text></svg>`
    },
    rocket: {
      name: '🚀 Khám phá & Ước mơ',
      accent: '#0ea5e9',
      bg: 'linear-gradient(135deg, #0f172a 0%, #1e3a8a 100%)',
      reaction: '🚀 Phóng vút lên bầu trời kiến thức!',
      build: (label) => `<svg viewBox="0 0 220 175" class="w-full h-full"><rect x="6" y="6" width="208" height="163" rx="18" fill="#0F172A"/><circle cx="42" cy="36" r="2.5" fill="#FDE047" class="anim-twinkle"/><circle cx="180" cy="40" r="2.5" fill="#FFFFFF" class="anim-twinkle"/><g class="trig-fly"><g class="anim-float"><path d="M110 26 C132 52 132 88 128 112 L92 112 C88 88 88 52 110 26 Z" fill="#F8FAFC"/><path d="M110 26 C121 40 126 54 126 62 L94 62 C94 54 99 40 110 26 Z" fill="#EF4444"/><circle cx="110" cy="82" r="10" fill="#38BDF8"/><polygon points="92,94 74,118 94,112" fill="#EF4444"/><polygon points="128,94 146,118 126,112" fill="#EF4444"/><polygon points="100,112 110,136 120,112" fill="#F97316"/></g></g><text x="110" y="158" text-anchor="middle" font-size="13" font-weight="800" fill="#BAE6FD" font-family="sans-serif">${label || 'EXPLORE'}</text></svg>`
    },
    book: {
      name: '📚 Trường học & Sách vở',
      accent: '#6366f1',
      bg: 'linear-gradient(135deg, #eef2ff 0%, #e0e7ff 100%)',
      reaction: '📖 Mở trang sách hay, nhớ ngay từ mới!',
      build: (label) => `<svg viewBox="0 0 220 175" class="w-full h-full"><rect x="6" y="6" width="208" height="163" rx="18" fill="#EEF2FF"/><g class="trig-zoom"><path d="M34 62 Q72 48 110 64 L110 132 Q72 118 34 130 Z" fill="#FFFFFF" stroke="#6366F1" stroke-width="3"/><path d="M186 62 Q148 48 110 64 L110 132 Q148 118 186 130 Z" fill="#FFFFFF" stroke="#6366F1" stroke-width="3"/><line x1="48" y1="80" x2="96" y2="83" stroke="#A5B4FC" stroke-width="4" stroke-linecap="round"/><line x1="48" y1="96" x2="92" y2="98" stroke="#A5B4FC" stroke-width="4" stroke-linecap="round"/><line x1="124" y1="83" x2="172" y2="80" stroke="#A5B4FC" stroke-width="4" stroke-linecap="round"/><line x1="124" y1="98" x2="168" y2="96" stroke="#A5B4FC" stroke-width="4" stroke-linecap="round"/></g><g class="trig-sparkle" opacity="0"><text x="98" y="42" font-size="20">💡</text></g><text x="110" y="158" text-anchor="middle" font-size="13" font-weight="800" fill="#4338CA" font-family="sans-serif">${label || 'SCHOOL'}</text></svg>`
    },
    nature: {
      name: '🌿 Thiên nhiên & Du lịch',
      accent: '#10b981',
      bg: 'linear-gradient(135deg, #ecfdf5 0%, #d1fae5 100%)',
      reaction: '🌿 Gió mát trong lành thật thích!',
      build: (label) => `<svg viewBox="0 0 220 175" class="w-full h-full"><rect x="6" y="6" width="208" height="163" rx="18" fill="#ECFDF5"/><circle cx="172" cy="40" r="18" fill="#FDE047" class="anim-twinkle"/><path d="M12 138 Q110 112 208 138 L208 166 L12 166 Z" fill="#34D399"/><g class="trig-wiggle"><rect x="102" y="90" width="16" height="46" rx="4" fill="#92400E"/><circle cx="110" cy="68" r="28" fill="#10B981"/><circle cx="90" cy="78" r="18" fill="#059669"/><circle cx="130" cy="78" r="18" fill="#059669"/></g><text x="110" y="158" text-anchor="middle" font-size="13" font-weight="800" fill="#065F46" font-family="sans-serif">${label || 'NATURE'}</text></svg>`
    }
  };
})(window.LuyenTuKids);
