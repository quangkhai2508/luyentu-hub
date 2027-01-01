// ============================================================================
// data-decks.js — 5 Core IELTS Academic Decks (25 Interactive Concept Cards)
//   Aligned with Cambridge Dictionary: UK/US IPA + Multiple Senses (otherMeanings)
//   NO Vietnamese phonetic spelling (vietRead)
// ============================================================================
window.LuyenTuIELTS = window.LuyenTuIELTS || {};

(function (App) {
  App.BuiltInDecks = [
    // ========================================================================
    // TOPIC 1: IELTS POLYSEMY — CAMBRIDGE MULTI-MEANING WORDS (FEATURED!)
    // ========================================================================
    {
      id: 'ielts-polysemy-cambridge',
      title: 'Polysemy: Từ Đa Nghĩa (Cambridge)',
      subtitle: '5 từ nhiều nghĩa rất hay bẫy trong IELTS Reading & Listening — đối chiếu Cambridge Dictionary',
      topicEmoji: '📖',
      level: 'IELTS Band 7.0 – 8.5',
      accentColor: '#0f766e',
      cards: [
        {
          id: 'address',
          word: 'address',
          pos: 'động từ (v) · danh từ (n)',
          level: 'Band 7.5 · Polysemy',
          accentBorder: '#1d4ed8',
          artBg: 'linear-gradient(135deg, #eff6ff 0%, #dbeafe 100%)',
          cambridgeUrl: 'https://dictionary.cambridge.org/dictionary/english/address',
          syllables: [{ text: 'ad', stress: false }, { text: 'DRESS', stress: true }],
          ipaUK: '/əˈdres/',
          ipaUS: '/əˈdres/ (v) · /ˈæd.res/ (n)',
          meaningVi: 'Giải quyết, xử lý (vấn đề, thách thức)',
          defEn: 'To give attention to or deal with a matter, problem, or issue.',
          otherMeanings: [
            {
              pos: 'v',
              context: 'Trang trọng / Diễn thuyết',
              meaningVi: 'Phát biểu trước đám đông, xưng hô trực tiếp với ai',
              defEn: 'To speak or write to someone; to give a formal speech to an audience.',
              exampleEn: 'The minister will address the conference on climate policy.'
            },
            {
              pos: 'n',
              context: 'Đời sống / Công nghệ',
              meaningVi: 'Địa chỉ nhà ở, địa chỉ email hoặc trang web',
              defEn: 'Details of where a building is, or an electronic email/web address.',
              exampleEn: 'Please confirm your current email address.'
            },
            {
              pos: 'n',
              context: 'Trang trọng',
              meaningVi: 'Bài diễn văn chính thức',
              defEn: 'A formal speech given to a group of people.',
              exampleEn: 'She delivered the keynote address at the summit.'
            }
          ],
          synonyms: ['tackle', 'handle', 'confront'],
          wordFamily: 'addressable (adj), addressee (n)',
          collocationEn: 'address the root causes of',
          collocationVi: '(giải quyết tận gốc nguyên nhân của...)',
          exampleEn: 'Policymakers must take urgent steps to address the root causes of youth unemployment.',
          exampleVi: 'Các nhà hoạch định chính sách cần hành động khẩn cấp để giải quyết tận gốc nguyên nhân thất nghiệp ở giới trẻ.',
          tip: 'Trong Writing Task 2, <b>address an issue/problem</b> ăn điểm hơn nhiều so với <i>solve a problem</i>! Chú ý giọng Mỹ danh từ nhấn âm đầu <b>/ˈæd.res/</b>, động từ nhấn âm hai <b>/əˈdres/</b>.',
          reactionText: '🎯 Giải quyết thẳng vào gốc rễ vấn đề!',
          challenge: {
            type: 'choice',
            prompt: 'Trong câu "The prime minister addressed the nation", từ "addressed" mang nghĩa nào theo Cambridge?',
            options: [
              { label: '🔹 Ghi địa chỉ gửi thư cho cả nước', correct: false },
              { label: '🔹 Phát biểu trang trọng trước toàn quốc', correct: true },
              { label: '🔹 Thay đổi chỗ ở của mình', correct: false }
            ]
          },
          svg: `<svg viewBox="0 0 220 175" class="w-full h-full"><rect x="6" y="6" width="208" height="163" rx="18" fill="#EFF6FF"/><g class="trig-zoom"><circle cx="110" cy="84" r="46" fill="#DBEAFE"/><circle cx="110" cy="84" r="30" fill="#3B82F6"/><circle cx="110" cy="84" r="14" fill="#1E3A8A"/></g><g class="trig-fly"><line x1="166" y1="34" x2="114" y2="80" stroke="#0F172A" stroke-width="4" stroke-linecap="round"/><polygon points="110,84 123,80 115,72" fill="#0F172A"/></g><text x="110" y="154" text-anchor="middle" font-size="12" font-weight="800" fill="#1E3A8A" font-family="sans-serif">4 SENSES · CAMBRIDGE</text></svg>`
        },
        {
          id: 'yield',
          word: 'yield',
          pos: 'động từ (v) · danh từ (n)',
          level: 'Band 8.0 · Polysemy',
          accentBorder: '#059669',
          artBg: 'linear-gradient(135deg, #ecfdf5 0%, #d1fae5 100%)',
          cambridgeUrl: 'https://dictionary.cambridge.org/dictionary/english/yield',
          syllables: [{ text: 'YIELD', stress: true }],
          ipaUK: '/jiːld/',
          ipaUS: '/jiːld/',
          meaningVi: 'Tạo ra, mang lại (kết quả, lợi nhuận, sản lượng)',
          defEn: 'To supply or produce something positive such as a profit, food, or information.',
          otherMeanings: [
            {
              pos: 'v',
              context: 'Tâm lý / Chính trị',
              meaningVi: 'Nhượng bộ, khuất phục trước áp lực hoặc cám dỗ',
              defEn: 'To agree to do something that you do not want to do or should not do.',
              exampleEn: 'The committee refused to yield to public pressure.'
            },
            {
              pos: 'n',
              context: 'Nông nghiệp / Tài chính',
              meaningVi: 'Sản lượng mùa màng hoặc tỷ suất sinh lời',
              defEn: 'An amount of something positive, such as food or profit, that is produced.',
              exampleEn: 'Modern irrigation significantly increased crop yields.'
            },
            {
              pos: 'v',
              context: 'Giao thông (US)',
              meaningVi: 'Nhường đường cho phương tiện khác (UK: give way)',
              defEn: 'To stop a vehicle in order to allow other traffic to go past.',
              exampleEn: 'Drivers must yield to pedestrians at crossings.'
            }
          ],
          synonyms: ['produce', 'generate', 'give in'],
          wordFamily: 'yielding (adj), unyielding (adj)',
          collocationEn: 'yield promising results',
          collocationVi: '(mang lại những kết quả đầy hứa hẹn)',
          exampleEn: 'Long-term investment in early education tends to yield substantial social returns.',
          exampleVi: 'Đầu tư dài hạn vào giáo dục sớm thường mang lại những thành quả xã hội to lớn.',
          tip: 'Siêu bẫy IELTS Reading: <i>yield results / crop yield</i> = <b>mang lại / sản lượng</b>, nhưng <i>yield <b>to</b> pressure</i> lại = <b>nhượng bộ / khuất phục</b>!',
          reactionText: '🌾 Thu hoạch sản lượng & kết quả vượt trội!',
          challenge: {
            type: 'choice',
            prompt: 'Trong câu "They refused to yield to external pressure", từ "yield" mang nghĩa nào?',
            options: [
              { label: '🔹 Thu hoạch sản lượng nông nghiệp', correct: false },
              { label: '🔹 Tạo ra lợi nhuận đầu tư', correct: false },
              { label: '🔹 Nhượng bộ / khuất phục', correct: true }
            ]
          },
          svg: `<svg viewBox="0 0 220 175" class="w-full h-full"><rect x="6" y="6" width="208" height="163" rx="18" fill="#ECFDF5"/><g class="trig-rise"><rect x="48" y="100" width="26" height="36" rx="5" fill="#6EE7B7"/><rect x="96" y="74" width="26" height="62" rx="5" fill="#10B981"/><rect x="144" y="46" width="26" height="90" rx="5" fill="#047857"/></g><g class="trig-sparkle" opacity="0"><text x="148" y="38" font-size="18">🌾</text></g><text x="110" y="156" text-anchor="middle" font-size="12" font-weight="800" fill="#065F46" font-family="sans-serif">OUTPUT · YIELD</text></svg>`
        },
        {
          id: 'exploit',
          word: 'exploit',
          pos: 'động từ (v) · danh từ (n)',
          level: 'Band 7.5 · Polysemy',
          accentBorder: '#d97706',
          artBg: 'linear-gradient(135deg, #fffbeb 0%, #fef3c7 100%)',
          cambridgeUrl: 'https://dictionary.cambridge.org/dictionary/english/exploit',
          syllables: [{ text: 'ex', stress: false }, { text: 'PLOIT', stress: true }],
          ipaUK: '/ɪkˈsplɔɪt/ (v) · /ˈek.splɔɪt/ (n)',
          ipaUS: '/ɪkˈsplɔɪt/ (v) · /ˈek.splɔɪt/ (n)',
          meaningVi: 'Khai thác, tận dụng tối đa (tài nguyên, cơ hội, tiềm năng)',
          defEn: 'To use or develop something effectively in order to gain maximum advantage.',
          otherMeanings: [
            {
              pos: 'v',
              context: 'Tiêu cực / Lao động',
              meaningVi: 'Bóc lột, lợi dụng ai đó một cách bất công',
              defEn: 'To use someone or something unfairly for your own advantage.',
              exampleEn: 'Strict laws are needed to stop factories from exploiting migrant workers.'
            },
            {
              pos: 'n',
              context: 'Số nhiều: exploits',
              meaningVi: 'Chiến công, kỳ tích mạo hiểm (nhấn âm 1: /ˈek.splɔɪt/)',
              defEn: 'Something unusual, brave, or daring that someone has done.',
              exampleEn: 'The documentary celebrated her daring mountaineering exploits.'
            }
          ],
          synonyms: ['utilize', 'harness', 'take advantage of'],
          wordFamily: 'exploitation (n), exploitative (adj)',
          collocationEn: 'exploit renewable resources',
          collocationVi: '(khai thác các nguồn tài nguyên tái tạo)',
          exampleEn: 'Coastal regions can exploit offshore wind potential to generate clean electricity.',
          exampleVi: 'Các vùng ven biển có thể khai thác tiềm năng điện gió ngoài khơi để tạo ra điện sạch.',
          tip: 'Phân biệt sắc thái: với <b>con người</b> (<i>exploit workers</i>) là nghĩa xấu (bóc lột); với <b>cơ hội/tài nguyên</b> (<i>exploit a gap in the market</i>) là tận dụng. Đổi trọng âm khi làm danh từ: <b>/ˈek.splɔɪt/</b>!',
          reactionText: '⚡ Hai sắc thái: Tận dụng tiềm năng vs Bóc lột!',
          challenge: {
            type: 'choice',
            prompt: 'Khi "exploit" là DANH TỪ (kỳ tích/chiến công), trọng âm rơi vào đâu theo Cambridge?',
            options: [
              { label: '🔹 Âm đầu: /ˈek.splɔɪt/', correct: true },
              { label: '🔹 Âm hai: /ɪkˈsplɔɪt/', correct: false },
              { label: '🔹 Không có dạng danh từ', correct: false }
            ]
          },
          svg: `<svg viewBox="0 0 220 175" class="w-full h-full"><rect x="6" y="6" width="208" height="163" rx="18" fill="#FFFBEB"/><g class="trig-zoom"><rect x="26" y="42" width="78" height="90" rx="12" fill="#10B981" opacity="0.18" stroke="#059669" stroke-width="2.5"/><text x="65" y="78" text-anchor="middle" font-size="22">⚡</text><text x="65" y="108" text-anchor="middle" font-size="12" font-weight="800" fill="#065F46" font-family="sans-serif">HARNESS</text><rect x="116" y="42" width="78" height="90" rx="12" fill="#EF4444" opacity="0.15" stroke="#DC2626" stroke-width="2.5"/><text x="155" y="78" text-anchor="middle" font-size="22">⚠️</text><text x="155" y="108" text-anchor="middle" font-size="12" font-weight="800" fill="#991B1B" font-family="sans-serif">MISUSE</text></g></svg>`
        },
        {
          id: 'decline',
          word: 'decline',
          pos: 'động từ (v) · danh từ (n)',
          level: 'Band 7.0 · Task 1 & Polysemy',
          accentBorder: '#dc2626',
          artBg: 'linear-gradient(135deg, #fef2f2 0%, #fee2e2 100%)',
          cambridgeUrl: 'https://dictionary.cambridge.org/dictionary/english/decline',
          syllables: [{ text: 'de', stress: false }, { text: 'CLINE', stress: true }],
          ipaUK: '/dɪˈklaɪn/',
          ipaUS: '/dɪˈklaɪn/',
          meaningVi: 'Suy giảm dần (về số lượng, chất lượng, sức mạnh)',
          defEn: 'To gradually become less, worse, or lower in amount, importance, or quality.',
          otherMeanings: [
            {
              pos: 'v',
              context: 'Giao tiếp lịch sự',
              meaningVi: 'Từ chối một cách lịch sự (lời mời, đề nghị)',
              defEn: 'To refuse an invitation, offer, or request politely.',
              exampleEn: 'He politely declined the offer to relocate abroad.'
            },
            {
              pos: 'n',
              context: 'Writing Task 1 / Kinh tế',
              meaningVi: 'Đà suy giảm, sự suy thoái',
              defEn: 'A gradual decrease or worsening in the standard or quantity of something.',
              exampleEn: 'There was a steady decline in print newspaper sales.'
            }
          ],
          synonyms: ['decrease', 'dwindle', 'turn down'],
          wordFamily: 'declining (adj)',
          collocationEn: 'experience a sharp decline in',
          collocationVi: '(trải qua sự sụt giảm mạnh về...)',
          exampleEn: 'Print newspaper readership has experienced a sharp decline since the rise of digital news.',
          exampleVi: 'Lượng độc giả báo in đã sụt giảm mạnh kể từ khi tin tức số lên ngôi.',
          tip: 'Bẫy Writing Task 1: nghĩa <i>suy giảm</i> là <b>nội động từ</b> (KHÔNG chia bị động <i>was declined</i>); bị động <i>was declined</i> chỉ mang nghĩa <b>bị từ chối</b>!',
          reactionText: '📉 Phân biệt ngay: Suy giảm vs Từ chối lịch sự!',
          challenge: {
            type: 'choice',
            prompt: 'Câu nào dùng ĐÚNG ngữ pháp cho biểu đồ IELTS Writing Task 1?',
            options: [
              { label: '🔹 Sales were declined sharply in 2020.', correct: false },
              { label: '🔹 Sales declined sharply in 2020.', correct: true },
              { label: '🔹 Sales declined the invitation in 2020.', correct: false }
            ]
          },
          svg: `<svg viewBox="0 0 220 175" class="w-full h-full"><rect x="6" y="6" width="208" height="163" rx="18" fill="#FEF2F2"/><rect x="28" y="28" width="164" height="118" rx="14" fill="#FFFFFF" stroke="#FECACA" stroke-width="2.5"/><g class="trig-shrink"><path d="M46 54 L94 74 L132 102 L174 128" stroke="#DC2626" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><polygon points="176,129 162,129 171,117" fill="#DC2626"/></g><text x="110" y="48" text-anchor="middle" font-size="12" font-weight="800" fill="#991B1B" font-family="sans-serif">SHARP DECLINE</text></svg>`
        },
        {
          id: 'facility',
          word: 'facility',
          pos: 'danh từ (n)',
          level: 'Band 7.5 · Polysemy',
          accentBorder: '#0284c7',
          artBg: 'linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%)',
          cambridgeUrl: 'https://dictionary.cambridge.org/dictionary/english/facility',
          syllables: [{ text: 'fa', stress: false }, { text: 'CI', stress: true }, { text: 'li', stress: false }, { text: 'ty', stress: false }],
          ipaUK: '/fəˈsɪl.ə.ti/',
          ipaUS: '/fəˈsɪl.ə.t̬i/',
          meaningVi: 'Cơ sở vật chất, công trình / trang thiết bị chuyên dụng',
          defEn: 'A place, especially including buildings, where a particular activity happens (often plural: facilities).',
          otherMeanings: [
            {
              pos: 'n',
              context: 'Năng lực cá nhân (Formal)',
              meaningVi: 'Khiếu, khả năng học hoặc làm việc gì rất thuần thục',
              defEn: 'An ability to do or learn something easily and well.',
              exampleEn: 'She has a remarkable facility for foreign languages.'
            },
            {
              pos: 'n',
              context: 'Công nghệ / Phần mềm',
              meaningVi: 'Tính năng, chức năng hỗ trợ tích hợp trên thiết bị',
              defEn: 'A special feature of a machine, tool, or software system.',
              exampleEn: 'The app includes a built-in voice recording facility.'
            },
            {
              pos: 'n',
              context: 'Ngân hàng / Tài chính',
              meaningVi: 'Hạn mức vay / tiện ích tín dụng ngân hàng',
              defEn: 'An arrangement with a bank allowing someone to borrow money.',
              exampleEn: 'The firm secured a new credit facility to expand operations.'
            }
          ],
          synonyms: ['amenities', 'aptitude', 'feature'],
          wordFamily: 'facilitate (v), facilitator (n)',
          collocationEn: 'state-of-the-art sports facilities',
          collocationVi: '(cơ sở vật chất thể thao tối tân)',
          exampleEn: 'Rural areas often lack adequate healthcare facilities compared with major cities.',
          exampleVi: 'Các vùng nông thôn thường thiếu cơ sở vật chất y tế đầy đủ so với các thành phố lớn.',
          tip: 'Bẫy Reading Band 8.0: cụm <i>a natural <b>facility for</b> languages</i> không phải "cơ sở vật chất", mà là <b>năng khiếu bẩm sinh về ngôn ngữ</b> (= aptitude)!',
          reactionText: '🏛️ Từ cơ sở vật chất đến năng khiếu & tính năng số!',
          challenge: {
            type: 'spell',
            prompt: 'Điền 2 chữ cái còn thiếu trong từ "facility":',
            template: ['f', 'a', null, 'i', 'l', null, 't', 'y'],
            answers: ['c', 'i'],
            choices: ['c', 's', 'i', 'e']
          },
          svg: `<svg viewBox="0 0 220 175" class="w-full h-full"><rect x="6" y="6" width="208" height="163" rx="18" fill="#F0F9FF"/><g class="trig-zoom"><rect x="42" y="52" width="136" height="82" rx="10" fill="#0284C7"/><rect x="60" y="70" width="24" height="24" rx="4" fill="#BAE6FD"/><rect x="98" y="70" width="24" height="24" rx="4" fill="#BAE6FD"/><rect x="136" y="70" width="24" height="24" rx="4" fill="#BAE6FD"/><rect x="96" y="106" width="28" height="28" rx="4" fill="#0F172A"/></g><g class="trig-sparkle" opacity="0"><text x="164" y="42" font-size="18">✨</text></g></svg>`
        }
      ]
    },

    // ========================================================================
    // TOPIC 2: ENVIRONMENT & CLIMATE CHANGE
    // ========================================================================
    {
      id: 'ielts-environment',
      title: 'Environment & Climate Change',
      subtitle: 'Từ vựng ăn điểm Writing Task 2 & Reading chủ đề Môi trường',
      topicEmoji: '🌍',
      level: 'IELTS Band 7.0 – 8.0',
      accentColor: '#059669',
      cards: [
        {
          id: 'mitigate',
          word: 'mitigate',
          pos: 'động từ (v)',
          level: 'Band 7.5 · Writing/Reading',
          accentBorder: '#059669',
          artBg: 'linear-gradient(135deg, #ecfdf5 0%, #d1fae5 100%)',
          cambridgeUrl: 'https://dictionary.cambridge.org/dictionary/english/mitigate',
          syllables: [{ text: 'MI', stress: true }, { text: 'ti', stress: false }, { text: 'gate', stress: false }],
          ipaUK: '/ˈmɪt.ɪ.ɡeɪt/',
          ipaUS: '/ˈmɪt̬.ə.ɡeɪt/',
          meaningVi: 'Giảm nhẹ, làm dịu bớt (tác hại/rủi ro)',
          defEn: 'To make something harmful, unpleasant, or bad less severe or serious.',
          otherMeanings: [
            {
              pos: 'v',
              context: 'Pháp lý (Cambridge Formal)',
              meaningVi: 'Giảm nhẹ tình tiết phạm tội hoặc mức hình phạt',
              defEn: 'To cause a crime to be judged as less serious or a punishment less severe.',
              exampleEn: 'The lawyer presented mitigating circumstances to reduce the sentence.'
            }
          ],
          synonyms: ['alleviate', 'reduce', 'lessen'],
          wordFamily: 'mitigation (n), mitigating (adj)',
          collocationEn: 'mitigate the adverse effects of',
          collocationVi: '(giảm nhẹ tác động bất lợi của...)',
          exampleEn: 'Governments must invest in green transit to mitigate the adverse effects of climate change.',
          exampleVi: 'Chính phủ cần đầu tư vào giao thông xanh để giảm nhẹ tác động bất lợi của biến đổi khí hậu.',
          tip: '<b>Ngoại động từ</b> đi thẳng với tân ngữ (<i>mitigate risks / impacts</i>), KHÔNG dùng <i>mitigate with</i>! Trong pháp lý thường gặp cụm <i>mitigating circumstances</i>.',
          reactionText: '🛡️ Đã hạ mức rủi ro khí hậu về vùng xanh an toàn!',
          challenge: {
            type: 'choice',
            prompt: 'IELTS Paraphrase: Từ nào đồng nghĩa học thuật nhất với "mitigate"?',
            options: [
              { label: '🔹 intensify / worsen', correct: false },
              { label: '🔹 alleviate / reduce', correct: true },
              { label: '🔹 abandon / ignore', correct: false }
            ]
          },
          svg: `<svg viewBox="0 0 220 175" class="w-full h-full"><rect x="6" y="6" width="208" height="163" rx="18" fill="#ECFDF5"/><rect x="34" y="34" width="152" height="108" rx="14" fill="#FFFFFF" stroke="#A7F3D0" stroke-width="2.5"/><text x="110" y="56" text-anchor="middle" font-size="12" font-weight="800" fill="#065F46" font-family="sans-serif">RISK LEVEL</text><g class="trig-shrink"><rect x="52" y="68" width="24" height="54" rx="5" fill="#EF4444"/><rect x="86" y="80" width="24" height="42" rx="5" fill="#F97316"/></g><g class="trig-zoom"><rect x="120" y="96" width="24" height="26" rx="5" fill="#10B981"/><rect x="154" y="106" width="20" height="16" rx="5" fill="#059669"/></g><path d="M56 64 L164 98" stroke="#047857" stroke-width="3" stroke-dasharray="5 4"/><polygon points="164,98 154,91 157,102" fill="#047857"/><g class="trig-sparkle" opacity="0"><text x="148" y="84" font-size="16">🛡️</text></g></svg>`
        },
        {
          id: 'sustainable',
          word: 'sustainable',
          pos: 'tính từ (adj)',
          level: 'Band 7.0 · AWL Core',
          accentBorder: '#0d9488',
          artBg: 'linear-gradient(135deg, #f0fdfa 0%, #ccfbf1 100%)',
          cambridgeUrl: 'https://dictionary.cambridge.org/dictionary/english/sustainable',
          syllables: [{ text: 'sus', stress: false }, { text: 'TAIN', stress: true }, { text: 'a', stress: false }, { text: 'ble', stress: false }],
          ipaUK: '/səˈsteɪ.nə.bəl/',
          ipaUS: '/səˈsteɪ.nə.bəl/',
          meaningVi: 'Bền vững (môi trường), không làm cạn kiệt tài nguyên',
          defEn: 'Causing little or no damage to the environment and therefore able to continue for a long time.',
          otherMeanings: [
            {
              pos: 'adj',
              context: 'Kinh tế / Chung (Cambridge)',
              meaningVi: 'Có thể duy trì ổn định trong thời gian dài',
              defEn: 'Able to continue at the same level over a period of time.',
              exampleEn: 'The company aims for sustainable economic growth rather than quick profits.'
            }
          ],
          synonyms: ['eco-friendly', 'viable', 'long-term'],
          wordFamily: 'sustain (v), sustainability (n), unsustainable (adj)',
          collocationEn: 'sustainable development',
          collocationVi: '(phát triển bền vững)',
          exampleEn: 'Adopting sustainable energy sources is vital for long-term economic stability.',
          exampleVi: 'Áp dụng các nguồn năng lượng bền vững là điều sống còn cho sự ổn định kinh tế lâu dài.',
          tip: 'Trọng âm rơi vào âm tiết 2: sus-<b>TAIN</b>-able (âm <b>/eɪ/</b> rõ nét). Danh từ <i>sustainability</i> cực kỳ đắt giá trong Writing Task 2!',
          reactionText: '♻️ Tua-bin gió quay đều, năng lượng xanh bền vững!',
          challenge: {
            type: 'spell',
            prompt: 'IELTS Spelling: Điền 2 chữ cái còn thiếu:',
            template: ['s', 'u', 's', 't', null, 'i', 'n', null, 'b', 'l', 'e'],
            answers: ['a', 'a'],
            choices: ['a', 'e', 'i', 'o']
          },
          svg: `<svg viewBox="0 0 220 175" class="w-full h-full"><rect x="6" y="6" width="208" height="163" rx="18" fill="#F0FDFA"/><path d="M12 142 Q110 120 208 142 L208 166 L12 166 Z" fill="#34D399"/><rect x="106" y="76" width="8" height="68" rx="3" fill="#CBD5E1"/><g class="trig-spin"><g class="anim-spin-slow"><path d="M110 76 L110 34 L118 72 Z" fill="#0F766E"/><path d="M110 76 L146 96 L114 82 Z" fill="#0D9488"/><path d="M110 76 L74 96 L106 82 Z" fill="#14B8A6"/></g></g><circle cx="110" cy="76" r="6" fill="#0F172A"/><circle cx="172" cy="40" r="15" fill="#FDE047" class="anim-twinkle"/><g class="trig-sparkle" opacity="0"><text x="38" y="64" font-size="18">🌿</text><text x="162" y="96" font-size="18">♻️</text></g></svg>`
        },
        {
          id: 'exacerbate',
          word: 'exacerbate',
          pos: 'động từ (v)',
          level: 'Band 8.0 · High-Impact',
          accentBorder: '#dc2626',
          artBg: 'linear-gradient(135deg, #fef2f2 0%, #fee2e2 100%)',
          cambridgeUrl: 'https://dictionary.cambridge.org/dictionary/english/exacerbate',
          syllables: [{ text: 'ex', stress: false }, { text: 'AC', stress: true }, { text: 'er', stress: false }, { text: 'bate', stress: false }],
          ipaUK: '/ɪɡˈzæs.ə.beɪt/',
          ipaUS: '/ɪɡˈzæs.ɚ.beɪt/',
          meaningVi: 'Làm trầm trọng thêm (vấn đề, xung đột, cơn đau)',
          defEn: 'To make an existing problem, bad situation, or negative feeling worse.',
          otherMeanings: [
            {
              pos: 'v',
              context: 'Y khoa (Cambridge)',
              meaningVi: 'Làm triệu chứng bệnh hoặc cơn đau bùng phát nặng hơn',
              defEn: 'To make an illness, pain, or medical symptom become more severe.',
              exampleEn: 'Cold, dry air can exacerbate asthma symptoms.'
            }
          ],
          synonyms: ['aggravate', 'worsen', 'intensify'],
          wordFamily: 'exacerbation (n)',
          collocationEn: 'exacerbate global warming',
          collocationVi: '(làm trầm trọng thêm sự nóng lên toàn cầu)',
          exampleEn: 'Rapid deforestation continues to exacerbate air pollution and extreme weather events.',
          exampleVi: 'Nạn phá rừng nhanh chóng tiếp tục làm trầm trọng thêm ô nhiễm không khí và thời tiết cực đoan.',
          tip: 'Từ ăn điểm <b>Band 8.0+</b> thay cho <i>make worse</i>! Chỉ dùng cho điều <b>tiêu cực</b> (vấn đề, bất bình đẳng, triệu chứng bệnh), không dùng cho điều tích cực.',
          reactionText: '📈 Cảnh báo! Chỉ số khủng hoảng tăng vọt!',
          challenge: {
            type: 'choice',
            prompt: 'Từ trái nghĩa (Antonym) trực tiếp với "exacerbate" là gì?',
            options: [
              { label: '🔹 aggravate', correct: false },
              { label: '🔹 worsen', correct: false },
              { label: '🔹 mitigate / alleviate', correct: true }
            ]
          },
          svg: `<svg viewBox="0 0 220 175" class="w-full h-full"><rect x="6" y="6" width="208" height="163" rx="18" fill="#FEF2F2"/><rect x="28" y="28" width="164" height="118" rx="14" fill="#FFFFFF" stroke="#FECACA" stroke-width="2.5"/><g class="trig-rise"><rect x="46" y="106" width="22" height="26" rx="4" fill="#FCA5A5"/><rect x="82" y="90" width="22" height="42" rx="4" fill="#F87171"/><rect x="118" y="70" width="22" height="62" rx="4" fill="#EF4444"/><rect x="154" y="48" width="22" height="84" rx="4" fill="#B91C1C"/></g><g class="trig-glow"><text x="165" y="42" text-anchor="middle" font-size="16">⚠️</text></g></svg>`
        },
        {
          id: 'biodiversity',
          word: 'biodiversity',
          pos: 'danh từ không đếm được (u.n)',
          level: 'Band 7.5 · Reading/Writing',
          accentBorder: '#10b981',
          artBg: 'linear-gradient(135deg, #ecfdf5 0%, #cffafe 100%)',
          cambridgeUrl: 'https://dictionary.cambridge.org/dictionary/english/biodiversity',
          syllables: [{ text: 'bi', stress: false }, { text: 'o', stress: false }, { text: 'di', stress: false }, { text: 'VER', stress: true }, { text: 'si', stress: false }, { text: 'ty', stress: false }],
          ipaUK: '/ˌbaɪ.əʊ.daɪˈvɜː.sə.ti/',
          ipaUS: '/ˌbaɪ.oʊ.daɪˈvɝː.sə.t̬i/',
          meaningVi: 'Đa dạng sinh học',
          defEn: 'The number and types of plants and animals that exist in a particular area or in the world generally.',
          otherMeanings: [],
          synonyms: ['ecological variety', 'ecosystem richness'],
          wordFamily: 'biodiverse (adj), diverse (adj)',
          collocationEn: 'loss of biodiversity',
          collocationVi: '(sự suy giảm đa dạng sinh học)',
          exampleEn: 'Protecting rainforests is crucial to prevent the irreversible loss of biodiversity.',
          exampleVi: 'Bảo vệ rừng mưa nhiệt đới là yếu tố then chốt để ngăn chặn sự mất mát đa dạng sinh học không thể đảo ngược.',
          tip: 'Quy tắc trọng âm đuôi <b>-ity</b>: Trọng âm LUÔN rơi ngay trước <b>-ity</b> → bio-di-<b>VER</b>-sity! Đây là danh từ không đếm được.',
          reactionText: '🦋 Hệ sinh thái rừng & biển cùng nhau bừng nở!',
          challenge: {
            type: 'spell',
            prompt: 'Điền 2 chữ cái còn thiếu trong từ học thuật này:',
            template: ['b', 'i', 'o', 'd', null, 'v', 'e', 'r', 's', 'i', null, 'y'],
            answers: ['i', 't'],
            choices: ['i', 'e', 't', 'd']
          },
          svg: `<svg viewBox="0 0 220 175" class="w-full h-full"><rect x="6" y="6" width="208" height="163" rx="18" fill="#ECFEFF"/><g class="trig-zoom"><circle cx="110" cy="88" r="54" fill="#38BDF8" opacity="0.22"/><circle cx="110" cy="88" r="38" fill="#10B981"/><path d="M90 76 Q110 62 128 80 Q114 96 90 92 Z" fill="#059669"/></g><g class="trig-bounce"><text x="48" y="60" font-size="22">🦋</text><text x="150" y="62" font-size="22">🌿</text><text x="46" y="132" font-size="22">🐠</text><text x="150" y="132" font-size="22">🦊</text></g></svg>`
        },
        {
          id: 'renewable',
          word: 'renewable',
          pos: 'tính từ (adj)',
          level: 'Band 7.0 · Core Topic',
          accentBorder: '#0284c7',
          artBg: 'linear-gradient(135deg, #e0f2fe 0%, #fef9c3 100%)',
          cambridgeUrl: 'https://dictionary.cambridge.org/dictionary/english/renewable',
          syllables: [{ text: 're', stress: false }, { text: 'NEW', stress: true }, { text: 'a', stress: false }, { text: 'ble', stress: false }],
          ipaUK: '/rɪˈnjuː.ə.bəl/',
          ipaUS: '/rɪˈnuː.ə.bəl/',
          meaningVi: 'Có thể tái tạo (năng lượng mặt trời, gió...)',
          defEn: 'Replaced naturally and never running out, such as solar or wind power.',
          otherMeanings: [
            {
              pos: 'adj',
              context: 'Hợp đồng / Pháp lý (Cambridge)',
              meaningVi: 'Có thể gia hạn thêm (hợp đồng, giấy phép, vé thuê bao)',
              defEn: 'Of an official document, contract, or agreement: able to be extended for a further period.',
              exampleEn: 'The position comes with a one-year renewable contract.'
            }
          ],
          synonyms: ['inexhaustible', 'clean', 'extendable'],
          wordFamily: 'renew (v), non-renewable (adj), renewables (n.pl)',
          collocationEn: 'transition to renewable energy',
          collocationVi: '(chuyển dịch sang năng lượng tái tạo)',
          exampleEn: 'Many European nations are accelerating the transition to renewable energy.',
          exampleVi: 'Nhiều quốc gia châu Âu đang đẩy nhanh quá trình chuyển dịch sang năng lượng tái tạo.',
          tip: 'Cặp đối lập vàng trong Writing Task 2: <b>renewable energy</b> ↔ <b>fossil fuels</b>. Trong Listening Phần 1/3 còn hay gặp <i>a renewable contract/membership</i> (có thể gia hạn)!',
          reactionText: '☀️ Tấm pin mặt trời nạp đầy 100% năng lượng sạch!',
          challenge: {
            type: 'choice',
            prompt: 'Cụm từ nào trái nghĩa với "renewable energy"?',
            options: [
              { label: '🔹 solar power', correct: false },
              { label: '🔹 fossil fuels / non-renewable', correct: true },
              { label: '🔹 wind turbines', correct: false }
            ]
          },
          svg: `<svg viewBox="0 0 220 175" class="w-full h-full"><rect x="6" y="6" width="208" height="163" rx="18" fill="#F0F9FF"/><g class="trig-glow"><circle cx="164" cy="44" r="20" fill="#FACC15"/><circle cx="164" cy="44" r="28" fill="#FEF08A" opacity="0.45"/></g><g class="trig-zoom"><polygon points="44,132 70,84 156,84 134,132" fill="#0369A1" stroke="#38BDF8" stroke-width="3"/><line x1="72" y1="108" x2="145" y2="108" stroke="#BAE6FD" stroke-width="2"/><line x1="94" y1="84" x2="78" y2="132" stroke="#BAE6FD" stroke-width="2"/><line x1="124" y1="84" x2="108" y2="132" stroke="#BAE6FD" stroke-width="2"/><rect x="92" y="132" width="12" height="22" fill="#475569"/></g><g class="trig-sparkle" opacity="0"><text x="90" y="68" font-size="18">⚡</text></g></svg>`
        }
      ]
    },

    // ========================================================================
    // TOPIC 3: TECHNOLOGY & MODERN SOCIETY
    // ========================================================================
    {
      id: 'ielts-technology',
      title: 'Technology & Modern Society',
      subtitle: 'Từ vựng Band 7.5–8.5 về AI, Tự động hóa & Đời sống số',
      topicEmoji: '💻',
      level: 'IELTS Band 7.0 – 8.5',
      accentColor: '#1d4ed8',
      cards: [
        {
          id: 'ubiquitous',
          word: 'ubiquitous',
          pos: 'tính từ (adj)',
          level: 'Band 8.5 · Lexical Gem',
          accentBorder: '#2563eb',
          artBg: 'linear-gradient(135deg, #eff6ff 0%, #dbeafe 100%)',
          cambridgeUrl: 'https://dictionary.cambridge.org/dictionary/english/ubiquitous',
          syllables: [{ text: 'u', stress: false }, { text: 'BI', stress: true }, { text: 'qui', stress: false }, { text: 'tous', stress: false }],
          ipaUK: '/juːˈbɪk.wɪ.təs/',
          ipaUS: '/juːˈbɪk.wə.t̬əs/',
          meaningVi: 'Có mặt ở khắp mọi nơi, phổ biến rộng khắp',
          defEn: 'Seeming to be everywhere or in several places at the same time; very common.',
          otherMeanings: [],
          synonyms: ['omnipresent', 'pervasive', 'widespread'],
          wordFamily: 'ubiquity (n)',
          collocationEn: 'become increasingly ubiquitous',
          collocationVi: '(ngày càng hiện diện khắp nơi)',
          exampleEn: 'Smartphones have become increasingly ubiquitous in both urban and rural communities.',
          exampleVi: 'Điện thoại thông minh ngày càng có mặt ở khắp nơi tại cả khu vực thành thị lẫn nông thôn.',
          tip: 'Mở bài Writing Task 2 cực sang khi paraphrase <i>everywhere / very common</i>! Nhớ nhấn âm thứ 2: u-<b>BI</b>-quitous.',
          reactionText: '🌐 Tín hiệu phủ sóng khắp toàn cầu!',
          challenge: {
            type: 'choice',
            prompt: 'Từ "ubiquitous" thay thế chuẩn Band 8.5 cho cụm từ nào?',
            options: [
              { label: '🔹 very rare / unusual', correct: false },
              { label: '🔹 found everywhere / omnipresent', correct: true },
              { label: '🔹 extremely expensive', correct: false }
            ]
          },
          svg: `<svg viewBox="0 0 220 175" class="w-full h-full"><rect x="6" y="6" width="208" height="163" rx="18" fill="#0F172A"/><g class="trig-wave" opacity="0"><circle cx="110" cy="88" r="36" stroke="#38BDF8" stroke-width="3" fill="none"/><circle cx="110" cy="88" r="58" stroke="#818CF8" stroke-width="2.5" fill="none"/></g><circle cx="110" cy="88" r="40" fill="#1E3A8A" stroke="#60A5FA" stroke-width="2.5"/><ellipse cx="110" cy="88" rx="18" ry="40" fill="none" stroke="#60A5FA" stroke-width="1.8"/><line x1="70" y1="88" x2="150" y2="88" stroke="#60A5FA" stroke-width="1.8"/><g class="trig-glow"><circle cx="76" cy="60" r="6" fill="#FACC15"/><circle cx="148" cy="64" r="6" fill="#34D399"/><circle cx="142" cy="118" r="6" fill="#F472B6"/><circle cx="72" cy="114" r="6" fill="#38BDF8"/></g></svg>`
        },
        {
          id: 'obsolete',
          word: 'obsolete',
          pos: 'tính từ (adj)',
          level: 'Band 7.5 · Tech & Work',
          accentBorder: '#64748b',
          artBg: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)',
          cambridgeUrl: 'https://dictionary.cambridge.org/dictionary/english/obsolete',
          syllables: [{ text: 'ob', stress: false }, { text: 'so', stress: false }, { text: 'LETE', stress: true }],
          ipaUK: '/ˌɒb.səlˈiːt/',
          ipaUS: '/ˌɑːb.səlˈiːt/',
          meaningVi: 'Lỗi thời, không còn được sử dụng nữa',
          defEn: 'Not in use any more, having been replaced by something newer and better or more fashionable.',
          otherMeanings: [
            {
              pos: 'adj',
              context: 'Ngôn ngữ học (Cambridge)',
              meaningVi: 'Từ cổ không còn xuất hiện trong ngôn ngữ hiện đại',
              defEn: 'Of a word or expression: no longer used in modern speech or writing.',
              exampleEn: 'Many Victorian slang terms are now completely obsolete.'
            }
          ],
          synonyms: ['outdated', 'antiquated', 'outmoded'],
          wordFamily: 'obsolescence (n)',
          collocationEn: 'render traditional jobs obsolete',
          collocationVi: '(khiến các công việc truyền thống trở nên lỗi thời)',
          exampleEn: 'Advancements in artificial intelligence may render certain clerical roles obsolete.',
          exampleVi: 'Những tiến bộ của trí tuệ nhân tạo có thể khiến một số công việc văn phòng trở nên lỗi thời.',
          tip: 'Cấu trúc ăn điểm Band 8.0: <b>render + N + obsolete</b> (= khiến cái gì trở nên lỗi thời). Trọng âm chính rơi vào âm cuối: ob-so-<b>LETE</b>!',
          reactionText: '💾 Đĩa mềm cổ điển đã nhường chỗ cho công nghệ mới!',
          challenge: {
            type: 'spell',
            prompt: 'Điền 2 chữ cái còn thiếu trong từ "obsolete":',
            template: ['o', 'b', 's', null, 'l', 'e', null, 'e'],
            answers: ['o', 't'],
            choices: ['o', 'a', 't', 'd']
          },
          svg: `<svg viewBox="0 0 220 175" class="w-full h-full"><rect x="6" y="6" width="208" height="163" rx="18" fill="#F1F5F9"/><g class="trig-shrink"><rect x="64" y="38" width="92" height="96" rx="10" fill="#475569"/><rect x="82" y="38" width="56" height="32" rx="4" fill="#CBD5E1"/><rect x="116" y="44" width="12" height="20" rx="2" fill="#475569"/><rect x="78" y="84" width="64" height="38" rx="4" fill="#F8FAFC"/><text x="110" y="108" text-anchor="middle" font-size="12" font-weight="800" fill="#64748B" font-family="sans-serif">1995 DISK</text></g><g class="trig-sparkle" opacity="0"><text x="150" y="54" font-size="20">☁️</text></g></svg>`
        },
        {
          id: 'proliferate',
          word: 'proliferate',
          pos: 'động từ (v)',
          level: 'Band 8.0 · Academic',
          accentBorder: '#7c3aed',
          artBg: 'linear-gradient(135deg, #f5f3ff 0%, #ede9fe 100%)',
          cambridgeUrl: 'https://dictionary.cambridge.org/dictionary/english/proliferate',
          syllables: [{ text: 'pro', stress: false }, { text: 'LI', stress: true }, { text: 'fe', stress: false }, { text: 'rate', stress: false }],
          ipaUK: '/prəˈlɪf.ər.eɪt/',
          ipaUS: '/prəˈlɪf.ə.reɪt/',
          meaningVi: 'Gia tăng nhanh chóng, phát triển bùng nổ về số lượng',
          defEn: 'To increase a lot and suddenly in number.',
          otherMeanings: [
            {
              pos: 'v',
              context: 'Sinh học (Cambridge)',
              meaningVi: 'Sinh sôi, phân bào nhân lên rất nhanh (tế bào, vi sinh vật)',
              defEn: 'Of cells or organisms: to reproduce or multiply rapidly.',
              exampleEn: 'Bacteria can proliferate rapidly in warm, moist environments.'
            }
          ],
          synonyms: ['multiply', 'mushroom', 'surge'],
          wordFamily: 'proliferation (n)',
          collocationEn: 'the proliferation of social media',
          collocationVi: '(sự bùng nổ nhanh chóng của mạng xã hội)',
          exampleEn: 'Online learning platforms have proliferated rapidly over the past decade.',
          exampleVi: 'Các nền tảng học trực tuyến đã phát triển bùng nổ trong thập kỷ qua.',
          tip: 'Đây là <b>nội động từ</b> (không có tân ngữ sau nó)! Dùng <i>Apps have proliferated</i> hoặc danh từ <i>the proliferation of + N</i>.',
          reactionText: '🚀 Các nút mạng nhân rộng theo cấp số nhân!',
          challenge: {
            type: 'choice',
            prompt: 'Danh từ của "proliferate" thường dùng trong IELTS Writing là gì?',
            options: [
              { label: '🔹 proliferment', correct: false },
              { label: '🔹 proliferity', correct: false },
              { label: '🔹 proliferation', correct: true }
            ]
          },
          svg: `<svg viewBox="0 0 220 175" class="w-full h-full"><rect x="6" y="6" width="208" height="163" rx="18" fill="#F5F3FF"/><path d="M32 138 Q110 132 182 38" stroke="#7C3AED" stroke-width="4" fill="none" stroke-linecap="round"/><g class="trig-zoom"><circle cx="48" cy="134" r="7" fill="#A78BFA"/><circle cx="96" cy="118" r="9" fill="#8B5CF6"/><circle cx="140" cy="84" r="11" fill="#7C3AED"/><circle cx="176" cy="44" r="14" fill="#5B21B6"/></g><g class="trig-sparkle" opacity="0"><circle cx="152" cy="48" r="6" fill="#C4B5FD"/><circle cx="182" cy="78" r="6" fill="#C4B5FD"/><circle cx="114" cy="70" r="6" fill="#DDD6FE"/></g></svg>`
        },
        {
          id: 'indispensable',
          word: 'indispensable',
          pos: 'tính từ (adj)',
          level: 'Band 7.5 · Speaking/Writing',
          accentBorder: '#0ea5e9',
          artBg: 'linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%)',
          cambridgeUrl: 'https://dictionary.cambridge.org/dictionary/english/indispensable',
          syllables: [{ text: 'in', stress: false }, { text: 'di', stress: false }, { text: 'SPEN', stress: true }, { text: 'sa', stress: false }, { text: 'ble', stress: false }],
          ipaUK: '/ˌɪn.dɪˈspen.sə.bəl/',
          ipaUS: '/ˌɪn.dɪˈspen.sə.bəl/',
          meaningVi: 'Không thể thiếu được, cực kỳ thiết yếu',
          defEn: 'Something or someone that is indispensable is so good or important that you could not manage without it.',
          otherMeanings: [],
          synonyms: ['essential', 'vital', 'crucial'],
          wordFamily: 'dispensable (adj)',
          collocationEn: 'an indispensable part of modern life',
          collocationVi: '(một phần không thể thiếu của cuộc sống hiện đại)',
          exampleEn: 'High-speed internet has become an indispensable tool for remote education.',
          exampleVi: 'Internet tốc độ cao đã trở thành công cụ không thể thiếu cho giáo dục từ xa.',
          tip: 'Cẩn thận bẫy chính tả kinh điển IELTS: đuôi là <b>-able</b> (<i>indispens<b>a</b>ble</i>), KHÔNG phải <i>-ible</i>!',
          reactionText: '🧩 Mảnh ghép không thể thiếu đã khớp hoàn hảo!',
          challenge: {
            type: 'spell',
            prompt: 'Bẫy chính tả IELTS! Điền 2 chữ cái còn thiếu:',
            template: ['i', 'n', 'd', 'i', 's', 'p', null, 'n', 's', null, 'b', 'l', 'e'],
            answers: ['e', 'a'],
            choices: ['e', 'a', 'i', 'o']
          },
          svg: `<svg viewBox="0 0 220 175" class="w-full h-full"><rect x="6" y="6" width="208" height="163" rx="18" fill="#F0F9FF"/><rect x="44" y="42" width="60" height="60" rx="10" fill="#CBD5E1"/><rect x="112" y="42" width="60" height="60" rx="10" fill="#CBD5E1"/><rect x="44" y="108" width="60" height="44" rx="10" fill="#CBD5E1"/><g class="trig-bounce"><rect x="112" y="108" width="60" height="44" rx="10" fill="#0284C7"/><text x="142" y="136" text-anchor="middle" font-size="16" font-weight="900" fill="#FFFFFF" font-family="sans-serif">KEY</text></g></svg>`
        },
        {
          id: 'automation',
          word: 'automation',
          pos: 'danh từ không đếm được (u.n)',
          level: 'Band 7.0 · Future of Work',
          accentBorder: '#4f46e5',
          artBg: 'linear-gradient(135deg, #eef2ff 0%, #e0e7ff 100%)',
          cambridgeUrl: 'https://dictionary.cambridge.org/dictionary/english/automation',
          syllables: [{ text: 'au', stress: false }, { text: 'to', stress: false }, { text: 'MA', stress: true }, { text: 'tion', stress: false }],
          ipaUK: '/ˌɔː.təˈmeɪ.ʃən/',
          ipaUS: '/ˌɑː.t̬əˈmeɪ.ʃən/',
          meaningVi: 'Sự tự động hóa',
          defEn: 'The use of machines and computers that can operate without needing human control.',
          otherMeanings: [],
          synonyms: ['mechanisation', 'robotisation'],
          wordFamily: 'automate (v), automated (adj), automatic (adj)',
          collocationEn: 'workplace automation',
          collocationVi: '(tự động hóa nơi làm việc)',
          exampleEn: 'While workplace automation boosts productivity, it raises concerns about unemployment.',
          exampleVi: 'Dù tự động hóa nơi làm việc tăng năng suất, nó cũng gây lo ngại về tình trạng thất nghiệp.',
          tip: 'Mọi từ kết thúc bằng <b>-tion</b> đều có trọng âm rơi ngay trước nó: auto-<b>MA</b>-tion! Phân biệt <i>automated</i> (được tự động hóa) và <i>automatic</i>.',
          reactionText: '⚙️ Hệ thống bánh răng tự động vận hành trơn tru!',
          challenge: {
            type: 'choice',
            prompt: 'Từ "automation" nhấn trọng âm chính ở âm tiết nào?',
            options: [
              { label: '🔹 Âm 1: AU-to-ma-tion', correct: false },
              { label: '🔹 Âm 3: au-to-MA-tion', correct: true },
              { label: '🔹 Âm 2: au-TO-ma-tion', correct: false }
            ]
          },
          svg: `<svg viewBox="0 0 220 175" class="w-full h-full"><rect x="6" y="6" width="208" height="163" rx="18" fill="#EEF2FF"/><g class="trig-spin"><g class="anim-spin-slow"><circle cx="88" cy="92" r="32" fill="none" stroke="#4F46E5" stroke-width="12" stroke-dasharray="14 8"/><circle cx="88" cy="92" r="14" fill="#4F46E5"/></g></g><g class="trig-spin"><circle cx="148" cy="70" r="20" fill="none" stroke="#0EA5E9" stroke-width="9" stroke-dasharray="10 6"/><circle cx="148" cy="70" r="8" fill="#0EA5E9"/></g><text x="110" y="152" text-anchor="middle" font-size="12" font-weight="800" fill="#3730A3" font-family="sans-serif">AUTO SYSTEM</text></svg>`
        }
      ]
    },

    // ========================================================================
    // TOPIC 4: EDUCATION & CAREER
    // ========================================================================
    {
      id: 'ielts-education',
      title: 'Education & Career',
      subtitle: 'Từ vựng học thuật chủ đề Giáo dục, Kỹ năng & Nghề nghiệp',
      topicEmoji: '🎓',
      level: 'IELTS Band 6.5 – 8.0',
      accentColor: '#7c3aed',
      cards: [
        {
          id: 'curriculum',
          word: 'curriculum',
          pos: 'danh từ (n)',
          level: 'Band 7.0 · Education',
          accentBorder: '#7c3aed',
          artBg: 'linear-gradient(135deg, #f5f3ff 0%, #ede9fe 100%)',
          cambridgeUrl: 'https://dictionary.cambridge.org/dictionary/english/curriculum',
          syllables: [{ text: 'cur', stress: false }, { text: 'RI', stress: true }, { text: 'cu', stress: false }, { text: 'lum', stress: false }],
          ipaUK: '/kəˈrɪk.jə.ləm/',
          ipaUS: '/kəˈrɪk.jə.ləm/',
          meaningVi: 'Chương trình giảng dạy (toàn bộ các môn học)',
          defEn: 'The group of subjects studied in a school, college, etc.',
          otherMeanings: [
            {
              pos: 'n',
              context: 'Cụm từ học thuật (Cambridge)',
              meaningVi: 'Lý lịch cá nhân / hồ sơ ứng tuyển (curriculum vitae — CV)',
              defEn: 'Used in "curriculum vitae": a short written description of your education and qualifications.',
              exampleEn: 'Please attach your updated curriculum vitae to the application.'
            }
          ],
          synonyms: ['syllabus', 'educational programme'],
          wordFamily: 'curricular (adj), extracurricular (adj)',
          collocationEn: 'integrate into the school curriculum',
          collocationVi: '(tích hợp vào chương trình học)',
          exampleEn: 'Financial literacy should be integrated into the national school curriculum.',
          exampleVi: 'Kiến thức tài chính nên được tích hợp vào chương trình giảng dạy quốc gia.',
          tip: 'Phân biệt hay ra thi: <b>curriculum</b> (toàn bộ chương trình học của trường) vs <b>syllabus</b> (đề cương chi tiết 1 môn). Số nhiều học thuật: <i>curricula</i>.',
          reactionText: '📚 Chương trình học chuẩn học thuật đã sẵn sàng!',
          challenge: {
            type: 'spell',
            prompt: 'Chính tả khó trong IELTS Listening! Điền 2 chữ cái thiếu:',
            template: ['c', 'u', null, 'r', 'i', 'c', 'u', null, 'u', 'm'],
            answers: ['r', 'l'],
            choices: ['r', 'l', 'c', 't']
          },
          svg: `<svg viewBox="0 0 220 175" class="w-full h-full"><rect x="6" y="6" width="208" height="163" rx="18" fill="#F5F3FF"/><g class="trig-bounce"><rect x="44" y="106" width="132" height="24" rx="6" fill="#6D28D9"/><rect x="52" y="80" width="116" height="24" rx="6" fill="#8B5CF6"/><rect x="60" y="54" width="100" height="24" rx="6" fill="#A78BFA"/><text x="110" y="70" text-anchor="middle" font-size="12" font-weight="800" fill="#FFFFFF" font-family="sans-serif">MODULES</text></g><g class="trig-sparkle" opacity="0"><text x="98" y="42" font-size="22">🎓</text></g></svg>`
        },
        {
          id: 'proficiency',
          word: 'proficiency',
          pos: 'danh từ (n)',
          level: 'Band 7.5 · Skills',
          accentBorder: '#0284c7',
          artBg: 'linear-gradient(135deg, #eff6ff 0%, #e0f2fe 100%)',
          cambridgeUrl: 'https://dictionary.cambridge.org/dictionary/english/proficiency',
          syllables: [{ text: 'pro', stress: false }, { text: 'FI', stress: true }, { text: 'cien', stress: false }, { text: 'cy', stress: false }],
          ipaUK: '/prəˈfɪʃ.ən.si/',
          ipaUS: '/prəˈfɪʃ.ən.si/',
          meaningVi: 'Sự thành thạo, trình độ chuyên môn cao',
          defEn: 'The fact of having the skill and experience for doing something well.',
          otherMeanings: [],
          synonyms: ['competence', 'mastery', 'fluency'],
          wordFamily: 'proficient (adj), proficiently (adv)',
          collocationEn: 'achieve proficiency in English',
          collocationVi: '(đạt trình độ thành thạo tiếng Anh)',
          exampleEn: 'Employers increasingly value digital proficiency alongside academic qualifications.',
          exampleVi: 'Nhà tuyển dụng ngày càng coi trọng sự thành thạo kỹ năng số bên cạnh bằng cấp học thuật.',
          tip: 'Giới từ chuẩn đi kèm: <b>proficiency IN + N/V-ing</b> (<i>proficient in coding</i>). Tuyệt đối không dùng <i>proficiency of</i>!',
          reactionText: '🏆 Đạt mốc thành thạo chuyên gia Band 8.5!',
          challenge: {
            type: 'choice',
            prompt: 'Giới từ nào đi chuẩn nhất với "proficiency" và "proficient"?',
            options: [
              { label: '🔹 at (proficiency at)', correct: false },
              { label: '🔹 with (proficiency with)', correct: false },
              { label: '🔹 in (proficiency in English)', correct: true }
            ]
          },
          svg: `<svg viewBox="0 0 220 175" class="w-full h-full"><rect x="6" y="6" width="208" height="163" rx="18" fill="#EFF6FF"/><g class="trig-zoom"><circle cx="110" cy="84" r="44" fill="#FFFFFF" stroke="#0284C7" stroke-width="5"/><circle cx="110" cy="84" r="32" fill="#0EA5E9" opacity="0.18"/><text x="110" y="92" text-anchor="middle" font-size="24" font-weight="900" fill="#0369A1" font-family="sans-serif">8.5</text></g><text x="110" y="150" text-anchor="middle" font-size="12" font-weight="800" fill="#1E40AF" font-family="sans-serif">MASTERY LEVEL</text></svg>`
        },
        {
          id: 'incentive',
          word: 'incentive',
          pos: 'danh từ (n)',
          level: 'Band 7.5 · Policy/Work',
          accentBorder: '#f59e0b',
          artBg: 'linear-gradient(135deg, #fffbeb 0%, #fef3c7 100%)',
          cambridgeUrl: 'https://dictionary.cambridge.org/dictionary/english/incentive',
          syllables: [{ text: 'in', stress: false }, { text: 'CEN', stress: true }, { text: 'tive', stress: false }],
          ipaUK: '/ɪnˈsen.tɪv/',
          ipaUS: '/ɪnˈsen.t̬ɪv/',
          meaningVi: 'Động lực thúc đẩy, ưu đãi khuyến khích',
          defEn: 'Something that encourages a person to do something, often by offering a reward or advantage.',
          otherMeanings: [
            {
              pos: 'n',
              context: 'Kinh tế / Thuế (Cambridge)',
              meaningVi: 'Khoản thưởng, miễn giảm thuế để kích cầu hoặc đầu tư',
              defEn: 'A financial reward such as a bonus or tax break offered to motivate performance or investment.',
              exampleEn: 'Tax incentives attracted foreign tech investors to the region.'
            }
          ],
          synonyms: ['motivation', 'stimulus', 'inducement'],
          wordFamily: 'incentivise (v)',
          collocationEn: 'provide financial incentives',
          collocationVi: '(cung cấp các ưu đãi tài chính)',
          exampleEn: 'Governments can provide financial incentives to encourage firms to cut emissions.',
          exampleVi: 'Chính phủ có thể cung cấp các ưu đãi tài chính để khuyến khích doanh nghiệp giảm khí thải.',
          tip: 'Cụm từ vàng cho đoạn Giải pháp Writing Task 2: <b>offer/provide financial incentives to + V</b>!',
          reactionText: '🎯 Động lực bật tăng — hiệu suất bứt phá!',
          challenge: {
            type: 'spell',
            prompt: 'Điền 2 chữ cái còn thiếu để hoàn thiện từ:',
            template: ['i', 'n', null, 'e', 'n', 't', null, 'v', 'e'],
            answers: ['c', 'i'],
            choices: ['c', 's', 'i', 'e']
          },
          svg: `<svg viewBox="0 0 220 175" class="w-full h-full"><rect x="6" y="6" width="208" height="163" rx="18" fill="#FFFBEB"/><g class="trig-zoom"><circle cx="110" cy="88" r="46" fill="#FDE68A"/><circle cx="110" cy="88" r="30" fill="#F59E0B"/><circle cx="110" cy="88" r="14" fill="#B45309"/></g><g class="trig-fly"><line x1="158" y1="40" x2="112" y2="86" stroke="#1E293B" stroke-width="4" stroke-linecap="round"/><polygon points="110,88 122,84 114,76" fill="#1E293B"/></g></svg>`
        },
        {
          id: 'lucrative',
          word: 'lucrative',
          pos: 'tính từ (adj)',
          level: 'Band 8.0 · Career/Business',
          accentBorder: '#059669',
          artBg: 'linear-gradient(135deg, #ecfdf5 0%, #d1fae5 100%)',
          cambridgeUrl: 'https://dictionary.cambridge.org/dictionary/english/lucrative',
          syllables: [{ text: 'LU', stress: true }, { text: 'cra', stress: false }, { text: 'tive', stress: false }],
          ipaUK: '/ˈluː.krə.tɪv/',
          ipaUS: '/ˈluː.krə.t̬ɪv/',
          meaningVi: 'Sinh lời cao, đem lại thu nhập hậu hĩnh',
          defEn: '(Especially of a business, job, or activity) producing a lot of money.',
          otherMeanings: [],
          synonyms: ['profitable', 'well-paid', 'remunerative'],
          wordFamily: 'lucratively (adv)',
          collocationEn: 'a lucrative career',
          collocationVi: '(một sự nghiệp thu nhập cao)',
          exampleEn: 'Many graduates pursue software engineering because it offers a lucrative career path.',
          exampleVi: 'Nhiều sinh viên tốt nghiệp theo đuổi ngành kỹ thuật phần mềm vì nó mang lại lộ trình sự nghiệp thu nhập cao.',
          tip: 'Thay thế đẳng cấp cho <i>high-paying / makes a lot of money</i> trong Speaking Part 1 & 3 về chủ đề Work! Nhấn mạnh âm đầu <b>LU</b>.',
          reactionText: '💼 Sự nghiệp bứt phá, tăng trưởng vượt bậc!',
          challenge: {
            type: 'choice',
            prompt: 'Trong IELTS Speaking, "a lucrative job" mang nghĩa gì?',
            options: [
              { label: '🔹 Công việc rất nhàm chán', correct: false },
              { label: '🔹 Công việc thu nhập rất cao', correct: true },
              { label: '🔹 Công việc tình nguyện không lương', correct: false }
            ]
          },
          svg: `<svg viewBox="0 0 220 175" class="w-full h-full"><rect x="6" y="6" width="208" height="163" rx="18" fill="#ECFDF5"/><g class="trig-bounce"><rect x="54" y="66" width="112" height="74" rx="12" fill="#047857"/><path d="M88 66 L88 52 Q110 42 132 52 L132 66" fill="none" stroke="#065F46" stroke-width="6"/><rect x="96" y="94" width="28" height="18" rx="4" fill="#FACC15"/></g><g class="trig-sparkle" opacity="0"><text x="58" y="52" font-size="18">✨</text><text x="148" y="52" font-size="18">📈</text></g></svg>`
        },
        {
          id: 'resilience',
          word: 'resilience',
          pos: 'danh từ không đếm được (u.n)',
          level: 'Band 8.0 · Mindset/Science',
          accentBorder: '#db2777',
          artBg: 'linear-gradient(135deg, #fdf2f8 0%, #fce7f3 100%)',
          cambridgeUrl: 'https://dictionary.cambridge.org/dictionary/english/resilience',
          syllables: [{ text: 're', stress: false }, { text: 'ZI', stress: true }, { text: 'lience', stress: false }],
          ipaUK: '/rɪˈzɪl.jəns/',
          ipaUS: '/rɪˈzɪl.jəns/',
          meaningVi: 'Sự kiên cường, khả năng bật dậy phục hồi',
          defEn: 'The ability to be happy, successful, etc. again after something difficult or bad has happened.',
          otherMeanings: [
            {
              pos: 'n',
              context: 'Vật lý / Vật liệu (Cambridge)',
              meaningVi: 'Tính đàn hồi — khả năng trở lại hình dạng ban đầu sau khi bị uốn/nén',
              defEn: 'The ability of a substance to return to its usual shape after being bent, stretched, or pressed.',
              exampleEn: 'Rubber is valued in engineering for its high resilience.'
            }
          ],
          synonyms: ['toughness', 'adaptability', 'elasticity'],
          wordFamily: 'resilient (adj)',
          collocationEn: 'build emotional resilience',
          collocationVi: '(xây dựng bản lĩnh / sự kiên cường về cảm xúc)',
          exampleEn: 'Overcoming early failures helps young learners build remarkable emotional resilience.',
          exampleVi: 'Vượt qua những thất bại ban đầu giúp người học trẻ xây dựng sự kiên cường đáng nể về mặt cảm xúc.',
          tip: 'Rất đa nghĩa trong IELTS Reading: bài Tâm lý là <b>bản lĩnh vượt khó</b>, còn bài Khoa học vật liệu lại là <b>tính đàn hồi vật chất</b>!',
          reactionText: '💎 Bật dậy mạnh mẽ hơn sau mọi thử thách!',
          challenge: {
            type: 'spell',
            prompt: 'Điền 2 chữ cái còn thiếu trong từ "resilience":',
            template: ['r', 'e', 's', null, 'l', 'i', null, 'n', 'c', 'e'],
            answers: ['i', 'e'],
            choices: ['i', 'e', 'a', 'y']
          },
          svg: `<svg viewBox="0 0 220 175" class="w-full h-full"><rect x="6" y="6" width="208" height="163" rx="18" fill="#FDF2F8"/><g class="trig-bounce"><polygon points="110,30 154,74 110,146 66,74" fill="#DB2777"/><polygon points="110,30 132,74 110,146 88,74" fill="#F472B6"/><polygon points="66,74 154,74 110,30" fill="#FBCFE8" opacity="0.55"/></g><g class="trig-sparkle" opacity="0"><text x="42" y="62" font-size="18">✨</text><text x="160" y="62" font-size="18">✨</text></g></svg>`
        }
      ]
    },

    // ========================================================================
    // TOPIC 5: URBANIZATION, HEALTH & POLICY
    // ========================================================================
    {
      id: 'ielts-urban-health',
      title: 'Urbanization, Health & Policy',
      subtitle: 'Từ vựng cốt lõi về Đô thị hóa, Sức khỏe & Chính sách công',
      topicEmoji: '🏙️',
      level: 'IELTS Band 7.0 – 8.5',
      accentColor: '#ea580c',
      cards: [
        {
          id: 'infrastructure',
          word: 'infrastructure',
          pos: 'danh từ không đếm được (u.n)',
          level: 'Band 7.0 · Urbanization',
          accentBorder: '#0f766e',
          artBg: 'linear-gradient(135deg, #f0fdfa 0%, #ccfbf1 100%)',
          cambridgeUrl: 'https://dictionary.cambridge.org/dictionary/english/infrastructure',
          syllables: [{ text: 'IN', stress: true }, { text: 'fra', stress: false }, { text: 'struc', stress: false }, { text: 'ture', stress: false }],
          ipaUK: '/ˈɪn.frə.strʌk.tʃər/',
          ipaUS: '/ˈɪn.frə.strʌk.tʃɚ/',
          meaningVi: 'Cơ sở hạ tầng (cầu đường, điện, mạng lưới công cộng)',
          defEn: 'The basic systems and services, such as transport and power supplies, that a country uses to work effectively.',
          otherMeanings: [
            {
              pos: 'n',
              context: 'Công nghệ / Doanh nghiệp (Cambridge)',
              meaningVi: 'Hệ thống nền tảng tổ chức hoặc hạ tầng CNTT (IT infrastructure)',
              defEn: 'The core organizational or digital hardware/software systems a company relies on.',
              exampleEn: 'The bank upgraded its cloud infrastructure to prevent outages.'
            }
          ],
          synonyms: ['public utilities', 'transport network'],
          wordFamily: 'infrastructural (adj)',
          collocationEn: 'upgrade public infrastructure',
          collocationVi: '(nâng cấp cơ sở hạ tầng công cộng)',
          exampleEn: 'Rapid population growth puts immense strain on urban transport infrastructure.',
          exampleVi: 'Tăng trưởng dân số nhanh tạo áp lực khổng lồ lên cơ sở hạ tầng giao thông đô thị.',
          tip: 'Cụm ăn điểm Band 8.0: <b>put a strain on infrastructure</b> (gây áp lực lên hạ tầng). Lưu ý: thường dùng ở dạng <b>số ít không đếm được</b>!',
          reactionText: '🌉 Mạng lưới cầu đường & đô thị hiện đại bừng sáng!',
          challenge: {
            type: 'spell',
            prompt: 'Điền 2 chữ cái còn thiếu trong từ "infrastructure":',
            template: ['i', 'n', 'f', 'r', null, 's', 't', 'r', 'u', 'c', 't', null, 'r', 'e'],
            answers: ['a', 'u'],
            choices: ['a', 'e', 'u', 'o']
          },
          svg: `<svg viewBox="0 0 220 175" class="w-full h-full"><rect x="6" y="6" width="208" height="163" rx="18" fill="#F0FDFA"/><g class="trig-rise"><rect x="28" y="68" width="30" height="74" rx="4" fill="#0F766E"/><rect x="66" y="44" width="34" height="98" rx="4" fill="#0D9488"/><rect x="110" y="58" width="30" height="84" rx="4" fill="#14B8A6"/><rect x="150" y="76" width="38" height="66" rx="4" fill="#0F766E"/></g><path d="M18 142 L202 142" stroke="#1E293B" stroke-width="6" stroke-linecap="round"/><path d="M24 142 L196 142" stroke="#FACC15" stroke-width="2" stroke-dasharray="10 8"/></svg>`
        },
        {
          id: 'congestion',
          word: 'congestion',
          pos: 'danh từ không đếm được (u.n)',
          level: 'Band 7.0 · Transport & Medical',
          accentBorder: '#ea580c',
          artBg: 'linear-gradient(135deg, #fff7ed 0%, #ffedd5 100%)',
          cambridgeUrl: 'https://dictionary.cambridge.org/dictionary/english/congestion',
          syllables: [{ text: 'con', stress: false }, { text: 'GES', stress: true }, { text: 'tion', stress: false }],
          ipaUK: '/kənˈdʒes.tʃən/',
          ipaUS: '/kənˈdʒes.tʃən/',
          meaningVi: 'Sự tắc nghẽn (giao thông), tình trạng quá tải',
          defEn: 'A situation in which a place is crowded with people or vehicles so it is difficult to move.',
          otherMeanings: [
            {
              pos: 'n',
              context: 'Y khoa (Cambridge Medical)',
              meaningVi: 'Tình trạng nghẹt mũi hoặc sung huyết (tắc nghẽn dịch/máu ở cơ quan)',
              defEn: 'A medical condition in which part of the body becomes blocked with blood or mucus.',
              exampleEn: 'Steam inhalation helps relieve severe nasal congestion.'
            }
          ],
          synonyms: ['gridlock', 'traffic jam', 'overcrowding'],
          wordFamily: 'congested (adj)',
          collocationEn: 'ease traffic congestion',
          collocationVi: '(giảm bớt tắc nghẽn giao thông)',
          exampleEn: 'Expanding metro lines is the most effective way to ease traffic congestion.',
          exampleVi: 'Mở rộng các tuyến tàu điện ngầm là cách hiệu quả nhất để giảm ùn tắc giao thông.',
          tip: 'Đuôi <b>-stion</b> đọc là <b>/stʃən/</b> (giống <i>question</i>)! Ngoài giao thông, trong IELTS Reading chủ đề Y khoa còn hay gặp <b>nasal congestion</b> (nghẹt mũi)!',
          reactionText: '🚦 Đèn xanh bật sáng — giải tỏa ùn tắc giao thông!',
          challenge: {
            type: 'choice',
            prompt: 'Động từ nào kết hợp tự nhiên nhất với "traffic congestion"?',
            options: [
              { label: '🔹 repair traffic congestion', correct: false },
              { label: '🔹 cure traffic congestion', correct: false },
              { label: '🔹 ease / alleviate traffic congestion', correct: true }
            ]
          },
          svg: `<svg viewBox="0 0 220 175" class="w-full h-full"><rect x="6" y="6" width="208" height="163" rx="18" fill="#FFF7ED"/><rect x="16" y="102" width="188" height="44" rx="10" fill="#475569"/><g class="trig-wiggle"><rect x="30" y="92" width="44" height="22" rx="6" fill="#EF4444"/><rect x="86" y="92" width="44" height="22" rx="6" fill="#F59E0B"/><rect x="142" y="92" width="44" height="22" rx="6" fill="#3B82F6"/></g><rect x="96" y="24" width="28" height="58" rx="8" fill="#1E293B"/><circle cx="110" cy="38" r="6" fill="#EF4444"/><circle cx="110" cy="53" r="6" fill="#FACC15"/><g class="trig-glow"><circle cx="110" cy="68" r="6" fill="#22C55E"/></g></svg>`
        },
        {
          id: 'sedentary',
          word: 'sedentary',
          pos: 'tính từ (adj)',
          level: 'Band 8.0 · Health & Biology',
          accentBorder: '#6366f1',
          artBg: 'linear-gradient(135deg, #eef2ff 0%, #e0e7ff 100%)',
          cambridgeUrl: 'https://dictionary.cambridge.org/dictionary/english/sedentary',
          syllables: [{ text: 'SE', stress: true }, { text: 'den', stress: false }, { text: 'ta', stress: false }, { text: 'ry', stress: false }],
          ipaUK: '/ˈsed.ən.tər.i/',
          ipaUS: '/ˈsed.ən.ter.i/',
          meaningVi: 'Ít vận động, ngồi nhiều một chỗ',
          defEn: 'Involving little exercise or physical activity (e.g., a sedentary job or lifestyle).',
          otherMeanings: [
            {
              pos: 'adj',
              context: 'Sinh học / Nhân học (Cambridge)',
              meaningVi: 'Sống định cư cố định một chỗ, không di cư (loài vật / bộ lạc nông nghiệp)',
              defEn: 'Living in one place and not moving to different areas or migrating.',
              exampleEn: 'Early humans gradually shifted from nomadic hunting to sedentary farming.'
            }
          ],
          synonyms: ['inactive', 'desk-bound', 'stationary'],
          wordFamily: 'sedentariness (n)',
          collocationEn: 'lead a sedentary lifestyle',
          collocationVi: '(sống lối sống ít vận động)',
          exampleEn: 'Leading a sedentary lifestyle significantly increases the risk of obesity and heart disease.',
          exampleVi: 'Duy trì lối sống ít vận động làm tăng đáng kể nguy cơ béo phì và bệnh tim mạch.',
          tip: 'Cực kỳ đáng chú ý trong Reading Lịch sử/Sinh học: <b>sedentary farming</b> nghĩa là <b>canh tác định cư</b> (đối lập với <i>nomadic</i> — du mục)!',
          reactionText: '🏃 Đứng dậy vận động để phá vỡ lối sống ngồi nhiều!',
          challenge: {
            type: 'choice',
            prompt: 'Cụm từ cố định (Collocation) chuẩn nhất với "sedentary" trong bài Health là gì?',
            options: [
              { label: '🔹 do a sedentary weather', correct: false },
              { label: '🔹 lead a sedentary lifestyle', correct: true },
              { label: '🔹 make a sedentary exam', correct: false }
            ]
          },
          svg: `<svg viewBox="0 0 220 175" class="w-full h-full"><rect x="6" y="6" width="208" height="163" rx="18" fill="#EEF2FF"/><rect x="46" y="98" width="128" height="10" rx="4" fill="#64748B"/><rect x="64" y="54" width="52" height="36" rx="6" fill="#1E293B"/><rect x="70" y="60" width="40" height="24" rx="3" fill="#38BDF8"/><g class="trig-bounce"><circle cx="146" cy="58" r="14" fill="#4F46E5"/><path d="M146 74 L146 104 L126 116 M146 84 L122 86" stroke="#4F46E5" stroke-width="8" stroke-linecap="round" fill="none"/></g><g class="trig-sparkle" opacity="0"><text x="162" y="48" font-size="18">🏃</text></g></svg>`
        },
        {
          id: 'alleviate',
          word: 'alleviate',
          pos: 'động từ (v)',
          level: 'Band 8.0 · Policy/Health',
          accentBorder: '#0d9488',
          artBg: 'linear-gradient(135deg, #f0fdfa 0%, #ccfbf1 100%)',
          cambridgeUrl: 'https://dictionary.cambridge.org/dictionary/english/alleviate',
          syllables: [{ text: 'al', stress: false }, { text: 'LE', stress: true }, { text: 'vi', stress: false }, { text: 'ate', stress: false }],
          ipaUK: '/əˈliː.vi.eɪt/',
          ipaUS: '/əˈliː.vi.eɪt/',
          meaningVi: 'Xoa dịu, làm giảm bớt (đói nghèo, đau đớn, áp lực)',
          defEn: 'To make something bad such as pain or problems less severe.',
          otherMeanings: [],
          synonyms: ['relieve', 'ease', 'mitigate'],
          wordFamily: 'alleviation (n)',
          collocationEn: 'alleviate poverty / stress',
          collocationVi: '(giảm nghèo đói / xoa dịu căng thẳng)',
          exampleEn: 'Targeted welfare programmes play a key role in alleviating extreme poverty.',
          exampleVi: 'Các chương trình phúc lợi có mục tiêu đóng vai trò then chốt trong việc giảm nghèo đói cùng cực.',
          tip: 'Dùng chuẩn nhất với <b>poverty, suffering, pain, pressure, congestion</b>! Chú ý có <b>2 chữ L</b>: a-<b>ll</b>-eviate.',
          reactionText: '💚 Áp lực dịu xuống, không khí trở nên nhẹ nhõm!',
          challenge: {
            type: 'spell',
            prompt: 'Chú ý phụ âm đôi! Điền 2 chữ cái còn thiếu:',
            template: ['a', 'l', null, 'e', 'v', null, 'a', 't', 'e'],
            answers: ['l', 'i'],
            choices: ['l', 'e', 'i', 'y']
          },
          svg: `<svg viewBox="0 0 220 175" class="w-full h-full"><rect x="6" y="6" width="208" height="163" rx="18" fill="#F0FDFA"/><g class="trig-wave" opacity="0"><circle cx="110" cy="88" r="46" stroke="#14B8A6" stroke-width="3" fill="none"/></g><g class="trig-zoom"><circle cx="110" cy="88" r="38" fill="#0D9488"/><rect x="103" y="66" width="14" height="44" rx="4" fill="#FFFFFF"/><rect x="88" y="81" width="44" height="14" rx="4" fill="#FFFFFF"/></g></svg>`
        },
        {
          id: 'allocate',
          word: 'allocate',
          pos: 'động từ (v)',
          level: 'Band 7.5 · Government/Budget',
          accentBorder: '#1d4ed8',
          artBg: 'linear-gradient(135deg, #eff6ff 0%, #dbeafe 100%)',
          cambridgeUrl: 'https://dictionary.cambridge.org/dictionary/english/allocate',
          syllables: [{ text: 'AL', stress: true }, { text: 'lo', stress: false }, { text: 'cate', stress: false }],
          ipaUK: '/ˈæl.ə.keɪt/',
          ipaUS: '/ˈæl.ə.keɪt/',
          meaningVi: 'Phân bổ (ngân sách, nguồn lực)',
          defEn: 'To give something to someone as their share of a total amount, to use in a particular way.',
          otherMeanings: [
            {
              pos: 'v',
              context: 'Quản lý thời gian / Không gian (Cambridge)',
              meaningVi: 'Dành riêng thời gian, phòng ốc hoặc chỗ ngồi cho một mục đích cụ thể',
              defEn: 'To officially reserve time, seats, or space for a specific person or task.',
              exampleEn: 'Candidates are allocated 40 minutes to complete Writing Task 2.'
            }
          ],
          synonyms: ['distribute', 'assign', 'allot'],
          wordFamily: 'allocation (n)',
          collocationEn: 'allocate public funds to healthcare',
          collocationVi: '(phân bổ ngân sách công cho y tế)',
          exampleEn: 'Authorities should allocate a greater proportion of the budget to preventive healthcare.',
          exampleVi: 'Nhà chức trách nên phân bổ tỷ trọng ngân sách lớn hơn cho y tế dự phòng.',
          tip: 'Cấu trúc chuẩn Writing Task 2 chủ đề Government Spending: <b>allocate + funds/resources + TO + N/V-ing</b> (thay thế xịn hơn hẳn <i>spend money on</i>!).',
          reactionText: '📊 Ngân sách đã được phân bổ hợp lý cho Y tế & Giáo dục!',
          challenge: {
            type: 'choice',
            prompt: 'Cấu trúc giới từ chuẩn nhất với "allocate" là gì?',
            options: [
              { label: '🔹 allocate funds AT education', correct: false },
              { label: '🔹 allocate funds WITH education', correct: false },
              { label: '🔹 allocate funds TO education', correct: true }
            ]
          },
          svg: `<svg viewBox="0 0 220 175" class="w-full h-full"><rect x="6" y="6" width="208" height="163" rx="18" fill="#EFF6FF"/><g class="trig-zoom"><circle cx="110" cy="88" r="46" fill="#DBEAFE"/><path d="M110 88 L110 42 A46 46 0 0 1 156 88 Z" fill="#1D4ED8"/><path d="M110 88 L156 88 A46 46 0 0 1 82 124 Z" fill="#0D9488"/><path d="M110 88 L82 124 A46 46 0 0 1 110 42 Z" fill="#F59E0B"/></g><text x="110" y="156" text-anchor="middle" font-size="12" font-weight="800" fill="#1E3A8A" font-family="sans-serif">BUDGET ALLOCATION</text></svg>`
        }
      ]
    }
  ];

  App.StudioSvgPresets = {
    chart: {
      name: '📊 Biểu đồ học thuật & Xu hướng',
      accent: '#1d4ed8',
      bg: 'linear-gradient(135deg, #eff6ff 0%, #dbeafe 100%)',
      reaction: '📈 Số liệu tăng trưởng rõ nét!',
      build: (label) => `<svg viewBox="0 0 220 175" class="w-full h-full"><rect x="6" y="6" width="208" height="163" rx="18" fill="#EFF6FF"/><g class="trig-rise"><rect x="44" y="98" width="24" height="36" rx="5" fill="#93C5FD"/><rect x="82" y="78" width="24" height="56" rx="5" fill="#60A5FA"/><rect x="120" y="56" width="24" height="78" rx="5" fill="#2563EB"/><rect x="158" y="38" width="24" height="96" rx="5" fill="#1E3A8A"/></g><text x="110" y="156" text-anchor="middle" font-size="12" font-weight="800" fill="#1E3A8A" font-family="sans-serif">${label || 'IELTS DATA'}</text></svg>`
    },
    globe: {
      name: '🌍 Toàn cầu hóa & Môi trường',
      accent: '#059669',
      bg: 'linear-gradient(135deg, #ecfdf5 0%, #d1fae5 100%)',
      reaction: '🌍 Tác động tích cực trên quy mô toàn cầu!',
      build: (label) => `<svg viewBox="0 0 220 175" class="w-full h-full"><rect x="6" y="6" width="208" height="163" rx="18" fill="#ECFDF5"/><g class="trig-zoom"><circle cx="110" cy="80" r="42" fill="#059669"/><ellipse cx="110" cy="80" rx="18" ry="42" fill="none" stroke="#A7F3D0" stroke-width="2"/><line x1="68" y1="80" x2="152" y2="80" stroke="#A7F3D0" stroke-width="2"/></g><text x="110" y="152" text-anchor="middle" font-size="12" font-weight="800" fill="#065F46" font-family="sans-serif">${label || 'GLOBAL ISSUE'}</text></svg>`
    },
    brain: {
      name: '🧠 Tư duy & Giáo dục',
      accent: '#7c3aed',
      bg: 'linear-gradient(135deg, #f5f3ff 0%, #ede9fe 100%)',
      reaction: '💡 Kết nối tư duy học thuật Band 8.0!',
      build: (label) => `<svg viewBox="0 0 220 175" class="w-full h-full"><rect x="6" y="6" width="208" height="163" rx="18" fill="#F5F3FF"/><g class="trig-glow"><circle cx="110" cy="76" r="36" fill="#7C3AED"/><text x="110" y="86" text-anchor="middle" font-size="28">💡</text></g><text x="110" y="148" text-anchor="middle" font-size="12" font-weight="800" fill="#5B21B6" font-family="sans-serif">${label || 'ACADEMIC'}</text></svg>`
    },
    policy: {
      name: '🏛️ Chính sách & Xã hội',
      accent: '#0f766e',
      bg: 'linear-gradient(135deg, #f0fdfa 0%, #ccfbf1 100%)',
      reaction: '⚖️ Chính sách công hiệu quả và cân bằng!',
      build: (label) => `<svg viewBox="0 0 220 175" class="w-full h-full"><rect x="6" y="6" width="208" height="163" rx="18" fill="#F0FDFA"/><g class="trig-bounce"><polygon points="110,32 164,62 56,62" fill="#0F766E"/><rect x="66" y="66" width="14" height="54" fill="#14B8A6"/><rect x="103" y="66" width="14" height="54" fill="#14B8A6"/><rect x="140" y="66" width="14" height="54" fill="#14B8A6"/><rect x="52" y="120" width="116" height="12" rx="4" fill="#0F766E"/></g><text x="110" y="156" text-anchor="middle" font-size="12" font-weight="800" fill="#115E59" font-family="sans-serif">${label || 'POLICY'}</text></svg>`
    }
  };
})(window.LuyenTuIELTS);
