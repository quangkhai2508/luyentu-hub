// ============================================================================
// data-decks-grade4-t2.js — Tiếng Anh 4 Global Success · HỌC KỲ 2 (Unit 11–20)
//   50 interactive flashcards following lam-flashcard skill (SVG + IPA + vietRead)
// ============================================================================
window.LuyenTuKids = window.LuyenTuKids || {};

(function (App) {
  function svgScene(emoji, bg, border, label, anim) {
    const cls = anim || 'trig-bounce';
    return `<svg viewBox="0 0 220 175" class="w-full h-full" role="img" aria-label="${label}"><rect x="6" y="6" width="208" height="163" rx="18" fill="${bg}"/><circle cx="110" cy="82" r="46" fill="#FFFFFF" opacity="0.88" stroke="${border}" stroke-width="4"/><g class="${cls}"><text x="110" y="98" text-anchor="middle" font-size="48">${emoji}</text></g><g class="trig-sparkle" opacity="0"><text x="42" y="54" font-size="18">✨</text><text x="160" y="54" font-size="18">⭐</text></g><text x="110" y="154" text-anchor="middle" font-size="12" font-weight="900" fill="${border}" font-family="sans-serif">${label.toUpperCase()}</text></svg>`;
  }

  function spellCh(word, idxA, idxB, extras) {
    const chars = word.toLowerCase().split('');
    const a = chars[idxA];
    const b = chars[idxB];
    const template = chars.map((ch, i) => (i === idxA || i === idxB ? null : ch));
    const choices = Array.from(new Set([a, b, ...(extras || ['e', 'a', 'i', 'o'])])).slice(0, 4);
    return {
      type: 'spell',
      prompt: 'Điền 2 chữ cái còn thiếu để hoàn thiện từ:',
      template,
      answers: [a, b],
      choices
    };
  }

  function choiceCh(prompt, options) {
    return { type: 'choice', prompt, options: options.map(([label, correct]) => ({ label, correct })) };
  }

  const term2Decks = [
    // UNIT 11: MY HOME
    {
      id: 'g4-u11-my-home',
      title: 'Lớp 4 · Unit 11: My Home',
      subtitle: 'Nhà cửa, đường phố & nơi sống (Global Success 4)',
      topicEmoji: '🏠',
      level: 'Lớp 4 · Unit 11',
      accentColor: '#ef4444',
      cards: [
        {
          id: 'g4-u11-road', word: 'road', pos: 'danh từ (n)', level: 'Lớp 4 · Unit 11',
          accentBorder: '#475569', artBg: 'linear-gradient(135deg,#f1f5f9,#e2e8f0)',
          syllables: [{ text: 'ROAD', stress: true }],
          ipaUK: '/rəʊd/', ipaUS: '/roʊd/', vietRead: 'RÂU-đ',
          meaningVi: 'Con đường', defEn: 'A long path for cars, buses, and bikes to travel on.',
          collocationEn: 'a quiet road', collocationVi: '(một con đường yên tĩnh)',
          exampleEn: 'I live in a house on a quiet road.', exampleVi: 'Mình sống ở một ngôi nhà trên con đường yên tĩnh.',
          tip: 'Âm <b>oa</b> đọc là <b>/əʊ/</b> (RÂU), bật nhẹ <b>/d/</b> cuối.',
          reactionText: '🛣️ Con đường rợp bóng cây!',
          challenge: spellCh('road', 1, 2, ['o', 'a', 'e', 'u']),
          svg: svgScene('🛣️', '#F1F5F9', '#475569', 'ROAD', 'trig-zoom')
        },
        {
          id: 'g4-u11-street', word: 'street', pos: 'danh từ (n)', level: 'Lớp 4 · Unit 11',
          accentBorder: '#0284c7', artBg: 'linear-gradient(135deg,#e0f2fe,#bae6fd)',
          syllables: [{ text: 'STREET', stress: true }],
          ipaUK: '/striːt/', ipaUS: '/striːt/', vietRead: 'XTRÍT',
          meaningVi: 'Đường phố (có nhà hai bên)', defEn: 'A road in a city or town with houses and shops on the sides.',
          collocationEn: 'a busy street', collocationVi: '(một con phố nhộn nhịp)',
          exampleEn: 'What is the street like? — It is busy.', exampleVi: 'Con phố như thế nào? — Nó rất nhộn nhịp.',
          tip: 'Âm <b>ee</b> đọc kéo dài <b>/iː/</b> (XTRÍT)!',
          reactionText: '🏙️ Đường phố nhộn nhịp sắc màu!',
          challenge: spellCh('street', 3, 4, ['e', 'i', 'a', 'o']),
          svg: svgScene('🏙️', '#E0F2FE', '#0284C7', 'STREET', 'trig-zoom')
        },
        {
          id: 'g4-u11-noisy', word: 'noisy', pos: 'tính từ (adj)', level: 'Lớp 4 · Unit 11',
          accentBorder: '#ef4444', artBg: 'linear-gradient(135deg,#fef2f2,#fee2e2)',
          syllables: [{ text: 'NOI', stress: true }, { text: 'sy', stress: false }],
          ipaUK: '/ˈnɔɪ.zi/', ipaUS: '/ˈnɔɪ.zi/', vietRead: 'NOI-zi',
          meaningVi: 'Ồn ào, náo nhiệt', defEn: 'Making a lot of loud sounds.',
          collocationEn: 'a noisy street', collocationVi: '(một con phố ồn ào)',
          exampleEn: 'I live on a big and noisy street.', exampleVi: 'Mình sống trên một con phố lớn và ồn ào.',
          tip: 'Trái nghĩa với <b>quiet</b> (yên tĩnh)!',
          reactionText: '📢 Bíp bíp! Đường phố thật ồn ào!',
          challenge: choiceCh('Từ nào trái nghĩa với "noisy"?', [['🔹 quiet (yên tĩnh)', true], ['🔹 loud (to tiếng)', false], ['🔹 busy (bận rộn)', false]]),
          svg: svgScene('📢', '#FEF2F2', '#DC2626', 'NOISY', 'trig-wiggle')
        },
        {
          id: 'g4-u11-quiet', word: 'quiet', pos: 'tính từ (adj)', level: 'Lớp 4 · Unit 11',
          accentBorder: '#10b981', artBg: 'linear-gradient(135deg,#ecfdf5,#d1fae5)',
          syllables: [{ text: 'QUI', stress: true }, { text: 'et', stress: false }],
          ipaUK: '/ˈkwaɪ.ət/', ipaUS: '/ˈkwaɪ.ət/', vietRead: 'QUAI-ợt',
          meaningVi: 'Yên tĩnh, êm ả', defEn: 'With very little or no noise.',
          collocationEn: 'a quiet village', collocationVi: '(một ngôi làng yên tĩnh)',
          exampleEn: 'My hometown is very quiet.', exampleVi: 'Quê mình rất yên tĩnh.',
          tip: 'Đừng nhầm <b>qui<u>et</u></b> (yên tĩnh) với <i>quite</i> (khá là)!',
          reactionText: '🤫 Suỵt! Không gian yên tĩnh quá!',
          challenge: spellCh('quiet', 2, 3, ['i', 'e', 'a', 'o']),
          svg: svgScene('🤫', '#ECFDF5', '#059669', 'QUIET', 'trig-bounce')
        },
        {
          id: 'g4-u11-village', word: 'village', pos: 'danh từ (n)', level: 'Lớp 4 · Unit 11',
          accentBorder: '#16a34a', artBg: 'linear-gradient(135deg,#f0fdf4,#bbf7d0)',
          syllables: [{ text: 'VIL', stress: true }, { text: 'lage', stress: false }],
          ipaUK: '/ˈvɪl.ɪdʒ/', ipaUS: '/ˈvɪl.ɪdʒ/', vietRead: 'VI-lịch',
          meaningVi: 'Ngôi làng', defEn: 'A small group of houses in the countryside.',
          collocationEn: 'in a small village', collocationVi: '(trong một ngôi làng nhỏ)',
          exampleEn: 'She lives in a small village.', exampleVi: 'Bạn ấy sống ở một ngôi làng nhỏ.',
          tip: 'Nhớ <b>2 chữ l</b>: <b>vi<u>ll</u>age</b>!',
          reactionText: '🏡 Ngôi làng nhỏ xinh bên cánh đồng!',
          challenge: spellCh('village', 2, 4, ['l', 'r', 'a', 'e']),
          svg: svgScene('🏡', '#F0FDF4', '#16A34A', 'VILLAGE', 'trig-zoom')
        }
      ]
    },

    // UNIT 12: JOBS
    {
      id: 'g4-u12-jobs',
      title: 'Lớp 4 · Unit 12: Jobs',
      subtitle: 'Nghề nghiệp quen thuộc & nơi làm việc (Global Success 4)',
      topicEmoji: '👨‍⚕️',
      level: 'Lớp 4 · Unit 12',
      accentColor: '#0ea5e9',
      cards: [
        {
          id: 'g4-u12-farmer', word: 'farmer', pos: 'danh từ (n)', level: 'Lớp 4 · Unit 12',
          accentBorder: '#16a34a', artBg: 'linear-gradient(135deg,#f0fdf4,#bbf7d0)',
          syllables: [{ text: 'FAR', stress: true }, { text: 'mer', stress: false }],
          ipaUK: '/ˈfɑː.mər/', ipaUS: '/ˈfɑːr.mɚ/', vietRead: 'PHA-mơ',
          meaningVi: 'Bác nông dân', defEn: 'A person who grows crops or raises animals on a farm.',
          collocationEn: 'work on a farm', collocationVi: '(làm việc trên trang trại)',
          exampleEn: 'My grandpa is a farmer. He works on a farm.', exampleVi: 'Ông mình là nông dân. Ông làm việc trên trang trại.',
          tip: 'Ghép <b>farm</b> (trang trại) + <b>-er</b> (người làm) = Nông dân!',
          reactionText: '🌾 Thu hoạch mùa màng bội thu!',
          challenge: choiceCh('Bác nông dân "farmer" làm việc ở đâu?', [['🔹 on a farm', true], ['🔹 in a hospital', false], ['🔹 in a factory', false]]),
          svg: svgScene('🧑‍🌾', '#F0FDF4', '#16A34A', 'FARMER', 'trig-bounce')
        },
        {
          id: 'g4-u12-nurse', word: 'nurse', pos: 'danh từ (n)', level: 'Lớp 4 · Unit 12',
          accentBorder: '#0ea5e9', artBg: 'linear-gradient(135deg,#f0f9ff,#e0f2fe)',
          syllables: [{ text: 'NURSE', stress: true }],
          ipaUK: '/nɜːs/', ipaUS: '/nɝːs/', vietRead: 'NƠ-x',
          meaningVi: 'Y tá', defEn: 'A person who cares for sick people in a hospital.',
          collocationEn: 'a kind nurse', collocationVi: '(một cô y tá tốt bụng)',
          exampleEn: 'My mother is a nurse at a big hospital.', exampleVi: 'Mẹ mình là y tá tại một bệnh viện lớn.',
          tip: 'Âm <b>ur</b> đọc dài là <b>/ɜː/</b> (NƠ), bật nhẹ âm /s/ cuối!',
          reactionText: '🩺 Chăm sóc bệnh nhân thật tận tâm!',
          challenge: spellCh('nurse', 1, 3, ['u', 'o', 's', 'z']),
          svg: svgScene('👩‍⚕️', '#F0F9FF', '#0284C7', 'NURSE', 'trig-bounce')
        },
        {
          id: 'g4-u12-actor', word: 'actor', pos: 'danh từ (n)', level: 'Lớp 4 · Unit 12',
          accentBorder: '#a855f7', artBg: 'linear-gradient(135deg,#faf5ff,#e9d5ff)',
          syllables: [{ text: 'AC', stress: true }, { text: 'tor', stress: false }],
          ipaUK: '/ˈæk.tər/', ipaUS: '/ˈæk.tɚ/', vietRead: 'ÁC-tơ',
          meaningVi: 'Diễn viên', defEn: 'A person who performs in films, plays, or TV shows.',
          collocationEn: 'a famous actor', collocationVi: '(một diễn viên nổi tiếng)',
          exampleEn: 'My uncle is an actor.', exampleVi: 'Chú của mình là một diễn viên.',
          tip: 'Bắt đầu bằng nguyên âm <b>a</b> nên dùng <b><u>an</u> actor</b> (không dùng <i>a actor</i>)!',
          reactionText: '🎬 Diễn xuất thật nhập tâm!',
          challenge: choiceCh('Mạo từ nào đứng trước "actor"?', [['🔹 an actor', true], ['🔹 a actor', false], ['🔹 some actor', false]]),
          svg: svgScene('🎭', '#FAF5FF', '#9333EA', 'ACTOR', 'trig-wiggle')
        },
        {
          id: 'g4-u12-policeman', word: 'policeman', pos: 'danh từ (n)', level: 'Lớp 4 · Unit 12',
          accentBorder: '#1d4ed8', artBg: 'linear-gradient(135deg,#eff6ff,#dbeafe)',
          syllables: [{ text: 'po', stress: false }, { text: 'LICE', stress: true }, { text: 'man', stress: false }],
          ipaUK: '/pəˈliːs.mən/', ipaUS: '/pəˈliːs.mən/', vietRead: 'pơ-LÍT-mần',
          meaningVi: 'Chú cảnh sát', defEn: 'A police officer who keeps people and streets safe.',
          collocationEn: 'a brave policeman', collocationVi: '(một chú cảnh sát dũng cảm)',
          exampleEn: 'He is a policeman. He helps keep the city safe.', exampleVi: 'Chú ấy là cảnh sát. Chú giúp giữ thành phố an toàn.',
          tip: 'Nhấn mạnh âm thứ 2: po-<b>LICE</b>-man (âm <b>/iː/</b> kéo dài)!',
          reactionText: '👮 Giữ gìn trật tự đường phố an toàn!',
          challenge: spellCh('policeman', 1, 3, ['o', 'u', 'i', 'e']),
          svg: svgScene('👮', '#EFF6FF', '#1D4ED8', 'POLICEMAN', 'trig-zoom')
        },
        {
          id: 'g4-u12-hospital', word: 'hospital', pos: 'danh từ (n)', level: 'Lớp 4 · Unit 12',
          accentBorder: '#ef4444', artBg: 'linear-gradient(135deg,#fef2f2,#fee2e2)',
          syllables: [{ text: 'HOS', stress: true }, { text: 'pi', stress: false }, { text: 'tal', stress: false }],
          ipaUK: '/ˈhɒs.pɪ.təl/', ipaUS: '/ˈhɑː.spɪ.t̬əl/', vietRead: 'HÓT-xpi-tồ',
          meaningVi: 'Bệnh viện', defEn: 'A building where doctors and nurses help sick people.',
          collocationEn: 'work in a hospital', collocationVi: '(làm việc ở bệnh viện)',
          exampleEn: 'Where does your dad work? — In a hospital.', exampleVi: 'Bố bạn làm việc ở đâu? — Ở bệnh viện.',
          tip: 'Nhớ cặp đôi SGK: <b>nurse/doctor → hospital</b>!',
          reactionText: '🏥 Bệnh viện luôn sẵn sàng cứu chữa!',
          challenge: spellCh('hospital', 4, 6, ['i', 'e', 'a', 'o']),
          svg: svgScene('🏥', '#FEF2F2', '#DC2626', 'HOSPITAL', 'trig-zoom')
        }
      ]
    },

    // UNIT 13: APPEARANCE
    {
      id: 'g4-u13-appearance',
      title: 'Lớp 4 · Unit 13: Appearance',
      subtitle: 'Miêu tả ngoại hình (Global Success 4)',
      topicEmoji: '🧍',
      level: 'Lớp 4 · Unit 13',
      accentColor: '#8b5cf6',
      cards: [
        {
          id: 'g4-u13-tall', word: 'tall', pos: 'tính từ (adj)', level: 'Lớp 4 · Unit 13',
          accentBorder: '#0284c7', artBg: 'linear-gradient(135deg,#e0f2fe,#bae6fd)',
          syllables: [{ text: 'TALL', stress: true }],
          ipaUK: '/tɔːl/', ipaUS: '/tɑːl/', vietRead: 'TÔN',
          meaningVi: 'Cao (chiều cao người, cây)', defEn: 'Having greater height than average.',
          collocationEn: 'tall and slim', collocationVi: '(cao và mảnh mai)',
          exampleEn: 'He is very tall.', exampleVi: 'Cậu ấy rất cao.',
          tip: 'Nhớ <b>2 chữ l</b>: <b>ta<u>ll</u></b>! Trái nghĩa với <b>short</b> (thấp).',
          reactionText: '📏 Cao lớn vượt trội!',
          challenge: choiceCh('Từ nào trái nghĩa với "tall"?', [['🔹 short (thấp)', true], ['🔹 big (to)', false], ['🔹 slim (mảnh mai)', false]]),
          svg: svgScene('🦒', '#E0F2FE', '#0284C7', 'TALL', 'trig-bounce')
        },
        {
          id: 'g4-u13-short', word: 'short', pos: 'tính từ (adj)', level: 'Lớp 4 · Unit 13',
          accentBorder: '#f59e0b', artBg: 'linear-gradient(135deg,#fffbeb,#fef3c7)',
          syllables: [{ text: 'SHORT', stress: true }],
          ipaUK: '/ʃɔːt/', ipaUS: '/ʃɔːrt/', vietRead: 'SHÓT',
          meaningVi: 'Thấp / ngắn', defEn: 'Not tall (for people) or not long (for hair).',
          collocationEn: 'short hair', collocationVi: '(tóc ngắn)',
          exampleEn: 'She has short black hair.', exampleVi: 'Bạn ấy có mái tóc đen ngắn.',
          tip: 'Có 2 nghĩa hay gặp: người <b>thấp</b> (<i>short boy</i>) và tóc <b>ngắn</b> (<i>short hair</i>)!',
          reactionText: '✂️ Kiểu tóc ngắn gọn gàng!',
          challenge: spellCh('short', 0, 2, ['s', 'c', 'o', 'a']),
          svg: svgScene('✂️', '#FFFBEB', '#D97706', 'SHORT', 'trig-wiggle')
        },
        {
          id: 'g4-u13-slim', word: 'slim', pos: 'tính từ (adj)', level: 'Lớp 4 · Unit 13',
          accentBorder: '#8b5cf6', artBg: 'linear-gradient(135deg,#f5f3ff,#ede9fe)',
          syllables: [{ text: 'SLIM', stress: true }],
          ipaUK: '/slɪm/', ipaUS: '/slɪm/', vietRead: 'XLIM',
          meaningVi: 'Mảnh mai, thon gọn', defEn: 'Thin in a healthy and nice way.',
          collocationEn: 'tall and slim', collocationVi: '(cao và mảnh mai)',
          exampleEn: 'What does your sister look like? — She is slim.', exampleVi: 'Chị bạn trông thế nào? — Chị ấy mảnh mai.',
          tip: 'Đọc liền cụm phụ âm <b>sl</b> gọn thành <b>XLIM</b>!',
          reactionText: '✨ Dáng người thật năng động!',
          challenge: choiceCh('"slim" dùng để miêu tả điều gì?', [['🔹 Ngoại hình mảnh mai', true], ['🔹 Thời tiết mưa gió', false], ['🔹 Mùi vị thức ăn', false]]),
          svg: svgScene('🧍', '#F5F3FF', '#7C3AED', 'SLIM', 'trig-bounce')
        },
        {
          id: 'g4-u13-hair', word: 'hair', pos: 'danh từ không đếm được (n)', level: 'Lớp 4 · Unit 13',
          accentBorder: '#d97706', artBg: 'linear-gradient(135deg,#fffbeb,#fde68a)',
          syllables: [{ text: 'HAIR', stress: true }],
          ipaUK: '/heər/', ipaUS: '/her/', vietRead: 'HE-ơ',
          meaningVi: 'Mái tóc', defEn: 'What grows on the top of your head.',
          collocationEn: 'long black hair', collocationVi: '(mái tóc đen dài)',
          exampleEn: 'She has long brown hair.', exampleVi: 'Cô ấy có mái tóc nâu dài.',
          tip: 'Trong câu miêu tả mái tóc, KHÔNG thêm "s": <i>She has long hair.</i> (không nói <i>hairs</i>)!',
          reactionText: '💇 Mái tóc óng mượt!',
          challenge: spellCh('hair', 1, 2, ['a', 'e', 'i', 'o']),
          svg: svgScene('💇', '#FFFBEB', '#B45309', 'HAIR', 'trig-wiggle')
        },
        {
          id: 'g4-u13-round', word: 'round', pos: 'tính từ (adj)', level: 'Lớp 4 · Unit 13',
          accentBorder: '#ec4899', artBg: 'linear-gradient(135deg,#fdf2f8,#fce7f3)',
          syllables: [{ text: 'ROUND', stress: true }],
          ipaUK: '/raʊnd/', ipaUS: '/raʊnd/', vietRead: 'RAO-đ',
          meaningVi: 'Tròn (khuôn mặt, đôi mắt)', defEn: 'Shaped like a circle or a ball.',
          collocationEn: 'a round face', collocationVi: '(khuôn mặt tròn)',
          exampleEn: 'He has a round face and big eyes.', exampleVi: 'Cậu ấy có khuôn mặt tròn và đôi mắt to.',
          tip: 'Âm <b>ou</b> đọc là <b>/aʊ/</b> (RAO)!',
          reactionText: '😊 Khuôn mặt tròn bầu bĩnh dễ thương!',
          challenge: choiceCh('Cụm từ nào nghĩa là "khuôn mặt tròn"?', [['🔹 a round face', true], ['🔹 a long face', false], ['🔹 a tall face', false]]),
          svg: svgScene('😊', '#FDF2F8', '#DB2777', 'ROUND', 'trig-zoom')
        }
      ]
    },

    // UNIT 14: DAILY ACTIVITIES
    {
      id: 'g4-u14-daily-activities',
      title: 'Lớp 4 · Unit 14: Daily Activities',
      subtitle: 'Việc nhà & các buổi trong ngày (Global Success 4)',
      topicEmoji: '🧹',
      level: 'Lớp 4 · Unit 14',
      accentColor: '#10b981',
      cards: [
        {
          id: 'g4-u14-morning', word: 'morning', pos: 'danh từ (n)', level: 'Lớp 4 · Unit 14',
          accentBorder: '#f59e0b', artBg: 'linear-gradient(135deg,#fffbeb,#fef3c7)',
          syllables: [{ text: 'MOR', stress: true }, { text: 'ning', stress: false }],
          ipaUK: '/ˈmɔː.nɪŋ/', ipaUS: '/ˈmɔːr.nɪŋ/', vietRead: 'MO-ninh',
          meaningVi: 'Buổi sáng', defEn: 'The early part of the day until noon.',
          collocationEn: 'in the morning', collocationVi: '(vào buổi sáng)',
          exampleEn: 'I do morning exercise in the morning.', exampleVi: 'Mình tập thể dục vào buổi sáng.',
          tip: 'Giới từ vàng: <b><u>in</u> the morning / afternoon / evening</b>, riêng trưa là <b><u>at</u> noon</b>!',
          reactionText: '🌄 Buổi sáng trong lành tràn đầy năng lượng!',
          challenge: choiceCh('Giới từ nào đi với "the morning"?', [['🔹 in the morning', true], ['🔹 at the morning', false], ['🔹 on the morning', false]]),
          svg: svgScene('🌄', '#FFFBEB', '#D97706', 'MORNING', 'trig-glow')
        },
        {
          id: 'g4-u14-noon', word: 'noon', pos: 'danh từ (n)', level: 'Lớp 4 · Unit 14',
          accentBorder: '#f97316', artBg: 'linear-gradient(135deg,#fff7ed,#fed7aa)',
          syllables: [{ text: 'NOON', stress: true }],
          ipaUK: '/nuːn/', ipaUS: '/nuːn/', vietRead: 'NUN (kéo dài)',
          meaningVi: 'Buổi trưa (12 giờ trưa)', defEn: 'Twelve o’clock in the middle of the day.',
          collocationEn: 'at noon', collocationVi: '(vào buổi trưa)',
          exampleEn: 'We have lunch at noon.', exampleVi: 'Chúng mình ăn trưa vào buổi trưa.',
          tip: 'Đặc biệt nhớ: luôn dùng <b><u>at</u> noon</b> (KHÔNG có chữ <i>the</i>)!',
          reactionText: '🕛 12 giờ trưa rồi!',
          challenge: choiceCh('Cụm từ nào đúng nghĩa "vào buổi trưa"?', [['🔹 at noon', true], ['🔹 in the noon', false], ['🔹 on noon', false]]),
          svg: svgScene('🕛', '#FFF7ED', '#EA580C', 'NOON', 'trig-zoom')
        },
        {
          id: 'g4-u14-clean-floor', word: 'clean the floor', pos: 'cụm động từ (phr)', level: 'Lớp 4 · Unit 14',
          accentBorder: '#10b981', artBg: 'linear-gradient(135deg,#ecfdf5,#d1fae5)',
          syllables: [{ text: 'clean', stress: false }, { text: 'the', stress: false }, { text: 'FLOOR', stress: true }],
          ipaUK: '/kliːn ðə flɔːr/', ipaUS: '/kliːn ðə flɔːr/', vietRead: 'clin đờ PHLO',
          meaningVi: 'Lau/quét sạch sàn nhà', defEn: 'To sweep or mop the floor so it is clean.',
          collocationEn: 'help clean the floor', collocationVi: '(phụ lau dọn sàn nhà)',
          exampleEn: 'I clean the floor in the afternoon.', exampleVi: 'Mình lau sàn nhà vào buổi chiều.',
          tip: 'Nhớ <b>2 chữ o</b> trong <b>fl<u>oo</u>r</b> (sàn nhà)!',
          reactionText: '🧹 Sàn nhà sạch bóng kin kít!',
          challenge: spellCh('floor', 2, 3, ['o', 'u', 'a', 'e']),
          svg: svgScene('🧹', '#ECFDF5', '#059669', 'CLEAN FLOOR', 'trig-wiggle')
        },
        {
          id: 'g4-u14-wash-dishes', word: 'wash dishes', pos: 'cụm động từ (phr)', level: 'Lớp 4 · Unit 14',
          accentBorder: '#0ea5e9', artBg: 'linear-gradient(135deg,#f0f9ff,#bae6fd)',
          syllables: [{ text: 'wash', stress: false }, { text: 'DISH', stress: true }, { text: 'es', stress: false }],
          ipaUK: '/wɒʃ ˈdɪʃ.ɪz/', ipaUS: '/wɑːʃ ˈdɪʃ.əz/', vietRead: 'wót-sh ĐÍ-shịz',
          meaningVi: 'Rửa bát đĩa', defEn: 'To clean plates, bowls, and spoons after a meal.',
          collocationEn: 'wash the dishes', collocationVi: '(rửa bát đĩa giúp mẹ)',
          exampleEn: 'After dinner, I wash the dishes.', exampleVi: 'Sau bữa tối, mình rửa bát đĩa.',
          tip: '<i>dish</i> kết thúc bằng <b>sh</b> nên thêm <b>-es</b> số nhiều: <b>dish<u>es</u></b>!',
          reactionText: '🍽️ Bát đĩa sạch bong, bé thật ngoan!',
          challenge: choiceCh('Số nhiều đúng của "dish" (cái bát/đĩa) là?', [['🔹 dishes', true], ['🔹 dishs', false], ['🔹 dishies', false]]),
          svg: svgScene('🍽️', '#F0F9FF', '#0284C7', 'WASH DISHES', 'trig-bounce')
        },
        {
          id: 'g4-u14-watch-tv', word: 'watch TV', pos: 'cụm động từ (phr)', level: 'Lớp 4 · Unit 14',
          accentBorder: '#6366f1', artBg: 'linear-gradient(135deg,#eef2ff,#e0e7ff)',
          syllables: [{ text: 'watch', stress: false }, { text: 'TV', stress: true }],
          ipaUK: '/wɒtʃ ˌtiːˈviː/', ipaUS: '/wɑːtʃ ˌtiːˈviː/', vietRead: 'wót-ch ti-VI',
          meaningVi: 'Xem ti vi', defEn: 'To look at cartoons, news, or shows on television.',
          collocationEn: 'watch TV in the evening', collocationVi: '(xem ti vi vào buổi tối)',
          exampleEn: 'We watch TV together in the evening.', exampleVi: 'Cả nhà mình cùng xem ti vi vào buổi tối.',
          tip: 'Dùng động từ <b>watch</b> cho màn hình chuyển động (<i>watch TV, watch a film</i>)!',
          reactionText: '📺 Đến giờ xem hoạt hình rồi!',
          challenge: choiceCh('Động từ nào đi đúng với "TV"?', [['🔹 watch TV', true], ['🔹 listen TV', false], ['🔹 read TV', false]]),
          svg: svgScene('📺', '#EEF2FF', '#4F46E5', 'WATCH TV', 'trig-glow')
        }
      ]
    },

    // UNIT 15: MY FAMILY'S WEEKENDS
    {
      id: 'g4-u15-weekends',
      title: 'Lớp 4 · Unit 15: Family Weekends',
      subtitle: 'Địa điểm vui chơi dịp cuối tuần (Global Success 4)',
      topicEmoji: '🍿',
      level: 'Lớp 4 · Unit 15',
      accentColor: '#db2777',
      cards: [
        {
          id: 'g4-u15-cinema', word: 'cinema', pos: 'danh từ (n)', level: 'Lớp 4 · Unit 15',
          accentBorder: '#db2777', artBg: 'linear-gradient(135deg,#fdf2f8,#fce7f3)',
          syllables: [{ text: 'CI', stress: true }, { text: 'ne', stress: false }, { text: 'ma', stress: false }],
          ipaUK: '/ˈsɪn.ə.mə/', ipaUS: '/ˈsɪn.ə.mə/', vietRead: 'XI-nơ-mơ',
          meaningVi: 'Rạp chiếu phim', defEn: 'A place where people watch films on a big screen.',
          collocationEn: 'go to the cinema', collocationVi: '(đi xem phim)',
          exampleEn: 'She goes to the cinema on Saturdays.', exampleVi: 'Bạn ấy đi rạp chiếu phim vào các ngày thứ Bảy.',
          tip: 'Chữ <b>c</b> đứng trước <b>i</b> đọc là <b>/s/</b> (XI)!',
          reactionText: '🍿 Bắp rang bơ sẵn sàng! Chiếu phim thôi!',
          challenge: spellCh('cinema', 1, 4, ['i', 'e', 'm', 'n']),
          svg: svgScene('🍿', '#FDF2F8', '#DB2777', 'CINEMA', 'trig-bounce')
        },
        {
          id: 'g4-u15-shopping-centre', word: 'shopping centre', pos: 'cụm danh từ (n)', level: 'Lớp 4 · Unit 15',
          accentBorder: '#8b5cf6', artBg: 'linear-gradient(135deg,#f5f3ff,#ede9fe)',
          syllables: [{ text: 'SHOP', stress: true }, { text: 'ping', stress: false }, { text: 'CEN', stress: true }, { text: 'tre', stress: false }],
          ipaUK: '/ˈʃɒp.ɪŋ ˌsen.tər/', ipaUS: '/ˈʃɑː.pɪŋ ˌsen.t̬ɚ/', vietRead: 'SHÓP-ping XEN-tơ',
          meaningVi: 'Trung tâm thương mại', defEn: 'A large building with many shops, cafes, and fun places.',
          collocationEn: 'at the shopping centre', collocationVi: '(ở trung tâm thương mại)',
          exampleEn: 'Where does he go on Sundays? — To the shopping centre.', exampleVi: 'Chủ nhật cậu ấy đi đâu? — Đến trung tâm thương mại.',
          tip: 'Anh–Anh viết <b>cent<u>re</u></b>, Anh–Mỹ viết <b>cent<u>er</u></b>!',
          reactionText: '🛍️ Đi mua sắm cuối tuần cùng cả nhà!',
          challenge: choiceCh('Nơi nào có rất nhiều cửa hàng trong 1 tòa nhà lớn?', [['🔹 shopping centre', true], ['🔹 swimming pool', false], ['🔹 hospital', false]]),
          svg: svgScene('🛍️', '#F5F3FF', '#7C3AED', 'SHOPPING CENTRE', 'trig-zoom')
        },
        {
          id: 'g4-u15-sports-centre', word: 'sports centre', pos: 'cụm danh từ (n)', level: 'Lớp 4 · Unit 15',
          accentBorder: '#f97316', artBg: 'linear-gradient(135deg,#fff7ed,#fed7aa)',
          syllables: [{ text: 'SPORTS', stress: true }, { text: 'CEN', stress: true }, { text: 'tre', stress: false }],
          ipaUK: '/spɔːts ˌsen.tər/', ipaUS: '/spɔːrts ˌsen.t̬ɚ/', vietRead: 'XPÓT-x XEN-tơ',
          meaningVi: 'Trung tâm thể thao', defEn: 'A building where people go to play sports and exercise.',
          collocationEn: 'at the sports centre', collocationVi: '(tại trung tâm thể thao)',
          exampleEn: 'My dad plays tennis at the sports centre.', exampleVi: 'Bố mình chơi quần vợt tại trung tâm thể thao.',
          tip: 'Đừng quên chữ <b>s</b> ở từ <b>sport<u>s</u></b>!',
          reactionText: '🏟️ Không khí thể thao cực kỳ sôi nổi!',
          challenge: choiceCh('Nơi nào thích hợp để tập yoga và chơi tennis?', [['🔹 sports centre', true], ['🔹 bakery', false], ['🔹 library', false]]),
          svg: svgScene('🏟️', '#FFF7ED', '#EA580C', 'SPORTS CENTRE', 'trig-bounce')
        },
        {
          id: 'g4-u15-swimming-pool', word: 'swimming pool', pos: 'cụm danh từ (n)', level: 'Lớp 4 · Unit 15',
          accentBorder: '#0ea5e9', artBg: 'linear-gradient(135deg,#e0f2fe,#bae6fd)',
          syllables: [{ text: 'SWIM', stress: true }, { text: 'ming', stress: false }, { text: 'POOL', stress: true }],
          ipaUK: '/ˈswɪm.ɪŋ puːl/', ipaUS: '/ˈswɪm.ɪŋ puːl/', vietRead: 'XUIM-minh PUL',
          meaningVi: 'Bể bơi, hồ bơi', defEn: 'An area of clean blue water built for swimming.',
          collocationEn: 'at the swimming pool', collocationVi: '(ở bể bơi)',
          exampleEn: 'They swim at the swimming pool on Sundays.', exampleVi: 'Họ đi bơi ở bể bơi vào Chủ nhật.',
          tip: 'Nhớ <b>2 chữ m</b> trong <i>swi<u>mm</u>ing</i> và <b>2 chữ o</b> trong <i>p<u>oo</u>l</i>!',
          reactionText: '🏊 Nước xanh mát rượi quá!',
          challenge: spellCh('pool', 1, 2, ['o', 'u', 'e', 'a']),
          svg: svgScene('🏊', '#E0F2FE', '#0284C7', 'SWIMMING POOL', 'trig-wiggle')
        },
        {
          id: 'g4-u15-play-tennis', word: 'play tennis', pos: 'cụm động từ (phr)', level: 'Lớp 4 · Unit 15',
          accentBorder: '#10b981', artBg: 'linear-gradient(135deg,#ecfdf5,#d1fae5)',
          syllables: [{ text: 'play', stress: false }, { text: 'TEN', stress: true }, { text: 'nis', stress: false }],
          ipaUK: '/pleɪ ˈten.ɪs/', ipaUS: '/pleɪ ˈten.ɪs/', vietRead: 'plây TEN-nít',
          meaningVi: 'Chơi quần vợt (tennis)', defEn: 'A sport where players hit a yellow ball over a net with rackets.',
          collocationEn: 'play tennis on Sunday', collocationVi: '(chơi tennis vào Chủ nhật)',
          exampleEn: 'He plays tennis with his friends.', exampleVi: 'Cậu ấy chơi quần vợt cùng bạn bè.',
          tip: 'Nhớ <b>2 chữ n</b> ở giữa: <b>te<u>nn</u>is</b>!',
          reactionText: '🎾 Cú giao bóng cực mạnh!',
          challenge: spellCh('tennis', 2, 3, ['n', 'm', 't', 's']),
          svg: svgScene('🎾', '#ECFDF5', '#059669', 'PLAY TENNIS', 'trig-fly')
        }
      ]
    },

    // UNIT 16: WEATHER
    {
      id: 'g4-u16-weather',
      title: 'Lớp 4 · Unit 16: Weather',
      subtitle: 'Các kiểu thời tiết quen thuộc (Global Success 4)',
      topicEmoji: '🌤️',
      level: 'Lớp 4 · Unit 16',
      accentColor: '#3b82f6',
      cards: [
        {
          id: 'g4-u16-sunny', word: 'sunny', pos: 'tính từ (adj)', level: 'Lớp 4 · Unit 16',
          accentBorder: '#f59e0b', artBg: 'linear-gradient(135deg,#fffbeb,#fef08a)',
          syllables: [{ text: 'SUN', stress: true }, { text: 'ny', stress: false }],
          ipaUK: '/ˈsʌn.i/', ipaUS: '/ˈsʌn.i/', vietRead: 'XĂN-ni',
          meaningVi: 'Có nắng, trời nắng', defEn: 'Bright with lots of sunlight.',
          collocationEn: 'sunny weather', collocationVi: '(thời tiết có nắng)',
          exampleEn: 'What was the weather like? — It was sunny.', exampleVi: 'Thời tiết thế nào? — Trời có nắng.',
          tip: 'Quy tắc gấp đôi phụ âm: <i>sun → su<u>nn</u>y</i>!',
          reactionText: '☀️ Nắng vàng rực rỡ!',
          challenge: spellCh('sunny', 2, 3, ['n', 'm', 'y', 'i']),
          svg: svgScene('☀️', '#FFFBEB', '#D97706', 'SUNNY', 'trig-glow')
        },
        {
          id: 'g4-u16-rainy', word: 'rainy', pos: 'tính từ (adj)', level: 'Lớp 4 · Unit 16',
          accentBorder: '#0284c7', artBg: 'linear-gradient(135deg,#e0f2fe,#bae6fd)',
          syllables: [{ text: 'RAIN', stress: true }, { text: 'y', stress: false }],
          ipaUK: '/ˈreɪ.ni/', ipaUS: '/ˈreɪ.ni/', vietRead: 'RÂY-ni',
          meaningVi: 'Có mưa, trời mưa', defEn: 'When a lot of rain falls from the sky.',
          collocationEn: 'a rainy day', collocationVi: '(một ngày mưa)',
          exampleEn: 'It is rainy today, take an umbrella!', exampleVi: 'Hôm nay trời mưa, nhớ mang ô nhé!',
          tip: 'Danh từ <b>rain</b> + đuôi <b>-y</b> = tính từ <b>rainy</b>!',
          reactionText: '🌧️ Lộp độp lộp độp trời đổ mưa!',
          challenge: choiceCh('Trời "rainy" thì bé cần mang theo gì?', [['🔹 An umbrella (chiếc ô)', true], ['🔹 Sunglasses (kính râm)', false], ['🔹 Ice cream (kem)', false]]),
          svg: svgScene('🌧️', '#E0F2FE', '#0284C7', 'RAINY', 'trig-bounce')
        },
        {
          id: 'g4-u16-cloudy', word: 'cloudy', pos: 'tính từ (adj)', level: 'Lớp 4 · Unit 16',
          accentBorder: '#64748b', artBg: 'linear-gradient(135deg,#f1f5f9,#e2e8f0)',
          syllables: [{ text: 'CLOU', stress: true }, { text: 'dy', stress: false }],
          ipaUK: '/ˈklaʊ.di/', ipaUS: '/ˈklaʊ.di/', vietRead: 'CLAO-đi',
          meaningVi: 'Có mây, nhiều mây', defEn: 'When the sky is full of clouds.',
          collocationEn: 'cloudy sky', collocationVi: '(bầu trời nhiều mây)',
          exampleEn: 'It was cloudy yesterday morning.', exampleVi: 'Sáng hôm qua trời nhiều mây.',
          tip: 'Âm <b>ou</b> đọc là <b>/aʊ/</b> (CLAO): <b>cloud → cloudy</b>!',
          reactionText: '☁️ Mây trắng bồng bềnh trên bầu trời!',
          challenge: spellCh('cloudy', 2, 5, ['o', 'u', 'y', 'i']),
          svg: svgScene('☁️', '#F1F5F9', '#475569', 'CLOUDY', 'trig-wiggle')
        },
        {
          id: 'g4-u16-windy', word: 'windy', pos: 'tính từ (adj)', level: 'Lớp 4 · Unit 16',
          accentBorder: '#14b8a6', artBg: 'linear-gradient(135deg,#f0fdfa,#ccfbf1)',
          syllables: [{ text: 'WIN', stress: true }, { text: 'dy', stress: false }],
          ipaUK: '/ˈwɪn.di/', ipaUS: '/ˈwɪn.di/', vietRead: 'WIN-đi',
          meaningVi: 'Có gió, lộng gió', defEn: 'With a lot of strong moving air.',
          collocationEn: 'a windy day', collocationVi: '(một ngày có gió)',
          exampleEn: 'Let us fly a kite! It is windy.', exampleVi: 'Đi thả diều thôi! Trời có gió rồi.',
          tip: 'Danh từ <b>wind</b> + <b>-y</b> = tính từ <b>windy</b>!',
          reactionText: '💨 Vù vù! Gió thổi mát rượi!',
          challenge: choiceCh('Thời tiết "windy" rất thích hợp để làm gì?', [['🔹 Fly a kite (thả diều)', true], ['🔹 Build a snowman', false], ['🔹 Sleep all day', false]]),
          svg: svgScene('💨', '#F0FDFA', '#0D9488', 'WINDY', 'trig-fly')
        },
        {
          id: 'g4-u16-cold', word: 'cold', pos: 'tính từ (adj)', level: 'Lớp 4 · Unit 16',
          accentBorder: '#38bdf8', artBg: 'linear-gradient(135deg,#f0f9ff,#bae6fd)',
          syllables: [{ text: 'COLD', stress: true }],
          ipaUK: '/kəʊld/', ipaUS: '/koʊld/', vietRead: 'CÂU-đ',
          meaningVi: 'Lạnh, giá lạnh', defEn: 'Having a low temperature; opposite of hot.',
          collocationEn: 'cold weather', collocationVi: '(thời tiết lạnh)',
          exampleEn: 'It is very cold in winter.', exampleVi: 'Trời rất lạnh vào mùa đông.',
          tip: 'Trái nghĩa với <b>hot</b> (nóng)! Bật nhẹ âm <b>/d/</b> cuối.',
          reactionText: '🥶 Lạnh quá! Mặc thêm áo ấm nào!',
          challenge: choiceCh('Từ nào trái nghĩa với "cold" (lạnh)?', [['🔹 hot (nóng)', true], ['🔹 snowy (có tuyết)', false], ['🔹 windy (có gió)', false]]),
          svg: svgScene('🥶', '#F0F9FF', '#0284C7', 'COLD', 'trig-wiggle')
        }
      ]
    },

    // UNIT 17: IN THE CITY
    {
      id: 'g4-u17-in-the-city',
      title: 'Lớp 4 · Unit 17: In The City',
      subtitle: 'Các địa điểm & cửa hàng trong thành phố (Global Success 4)',
      topicEmoji: '🏪',
      level: 'Lớp 4 · Unit 17',
      accentColor: '#d97706',
      cards: [
        {
          id: 'g4-u17-bookshop', word: 'bookshop', pos: 'danh từ (n)', level: 'Lớp 4 · Unit 17',
          accentBorder: '#4f46e5', artBg: 'linear-gradient(135deg,#eef2ff,#e0e7ff)',
          syllables: [{ text: 'BOOK', stress: true }, { text: 'shop', stress: false }],
          ipaUK: '/ˈbʊk.ʃɒp/', ipaUS: '/ˈbʊk.ʃɑːp/', vietRead: 'BÚC-shóp',
          meaningVi: 'Hiệu sách', defEn: 'A shop where you can buy books and notebooks.',
          collocationEn: 'at the bookshop', collocationVi: '(ở hiệu sách)',
          exampleEn: 'Go straight and turn left. The bookshop is there.', exampleVi: 'Đi thẳng rồi rẽ trái. Hiệu sách ở đó.',
          tip: 'Anh–Anh gọi <b>bookshop</b>, Anh–Mỹ gọi <b>bookstore</b>!',
          reactionText: '📖 Có bao nhiêu truyện tranh hay ở hiệu sách!',
          challenge: spellCh('bookshop', 2, 5, ['o', 'u', 'h', 'k']),
          svg: svgScene('📖', '#EEF2FF', '#4F46E5', 'BOOKSHOP', 'trig-zoom')
        },
        {
          id: 'g4-u17-supermarket', word: 'supermarket', pos: 'danh từ (n)', level: 'Lớp 4 · Unit 17',
          accentBorder: '#10b981', artBg: 'linear-gradient(135deg,#ecfdf5,#d1fae5)',
          syllables: [{ text: 'SU', stress: true }, { text: 'per', stress: false }, { text: 'mar', stress: false }, { text: 'ket', stress: false }],
          ipaUK: '/ˈsuː.pəˌmɑː.kɪt/', ipaUS: '/ˈsuː.pɚˌmɑːr.kɪt/', vietRead: 'XU-pơ-ma-kịt',
          meaningVi: 'Siêu thị', defEn: 'A large shop selling food, drinks, and household things.',
          collocationEn: 'go to the supermarket', collocationVi: '(đi siêu thị)',
          exampleEn: 'My mum buys fruit at the supermarket.', exampleVi: 'Mẹ mình mua trái cây ở siêu thị.',
          tip: 'Ghép <b>super</b> (siêu) + <b>market</b> (chợ) = Siêu thị!',
          reactionText: '🛒 Đẩy xe mua thật nhiều trái cây tươi!',
          challenge: spellCh('supermarket', 1, 6, ['u', 'o', 'a', 'e']),
          svg: svgScene('🛒', '#ECFDF5', '#059669', 'SUPERMARKET', 'trig-bounce')
        },
        {
          id: 'g4-u17-bakery', word: 'bakery', pos: 'danh từ (n)', level: 'Lớp 4 · Unit 17',
          accentBorder: '#d97706', artBg: 'linear-gradient(135deg,#fffbeb,#fde68a)',
          syllables: [{ text: 'BA', stress: true }, { text: 'ker', stress: false }, { text: 'y', stress: false }],
          ipaUK: '/ˈbeɪ.kər.i/', ipaUS: '/ˈbeɪ.kɚ.i/', vietRead: 'BÂY-cơ-ri',
          meaningVi: 'Tiệm bánh', defEn: 'A shop where bread and cakes are baked and sold.',
          collocationEn: 'at the bakery', collocationVi: '(ở tiệm bánh)',
          exampleEn: 'Let us buy some bread at the bakery.', exampleVi: 'Chúng mình mua ít bánh mì ở tiệm bánh nhé.',
          tip: 'Họ từ: <b>bake</b> (nướng bánh) → <b>baker</b> → <b>bakery</b>!',
          reactionText: '🥐 Bánh mì nóng hổi thơm phức!',
          challenge: choiceCh('Mua bánh mì và bánh ngọt ở đâu?', [['🔹 bakery', true], ['🔹 bookshop', false], ['🔹 cinema', false]]),
          svg: svgScene('🥐', '#FFFBEB', '#B45309', 'BAKERY', 'trig-zoom')
        },
        {
          id: 'g4-u17-sweet-shop', word: 'sweet shop', pos: 'cụm danh từ (n)', level: 'Lớp 4 · Unit 17',
          accentBorder: '#ec4899', artBg: 'linear-gradient(135deg,#fdf2f8,#fce7f3)',
          syllables: [{ text: 'SWEET', stress: true }, { text: 'shop', stress: false }],
          ipaUK: '/ˈswiːt ʃɒp/', ipaUS: '/ˈswiːt ʃɑːp/', vietRead: 'XUÍT shóp',
          meaningVi: 'Cửa hàng kẹo', defEn: 'A shop that sells sweets and chocolates.',
          collocationEn: 'next to the sweet shop', collocationVi: '(cạnh cửa hàng kẹo)',
          exampleEn: 'The sweet shop is next to the bakery.', exampleVi: 'Cửa hàng kẹo nằm cạnh tiệm bánh.',
          tip: 'Âm <b>ee</b> đọc kéo dài: <b>XUÍT</b> (<i>sweet</i>)!',
          reactionText: '🍬 Ôi! Đầy ắp kẹo ngọt sắc màu!',
          challenge: spellCh('sweet', 2, 3, ['e', 'i', 'a', 'o']),
          svg: svgScene('🍬', '#FDF2F8', '#DB2777', 'SWEET SHOP', 'trig-bounce')
        },
        {
          id: 'g4-u17-bridge', word: 'bridge', pos: 'danh từ (n)', level: 'Lớp 4 · Unit 17',
          accentBorder: '#0ea5e9', artBg: 'linear-gradient(135deg,#f0f9ff,#bae6fd)',
          syllables: [{ text: 'BRIDGE', stress: true }],
          ipaUK: '/brɪdʒ/', ipaUS: '/brɪdʒ/', vietRead: 'BRÍCH',
          meaningVi: 'Cây cầu', defEn: 'A structure built over a river or road so people can cross.',
          collocationEn: 'go over the bridge', collocationVi: '(đi qua cây cầu)',
          exampleEn: 'Go over the bridge and turn right.', exampleVi: 'Đi qua cầu rồi rẽ phải nhé.',
          tip: 'Cụm <b>dge</b> ở cuối đọc gọn là <b>/dʒ/</b>!',
          reactionText: '🌉 Cây cầu bắc qua dòng sông xanh!',
          challenge: spellCh('bridge', 2, 4, ['i', 'e', 'g', 'j']),
          svg: svgScene('🌉', '#F0F9FF', '#0284C7', 'BRIDGE', 'trig-zoom')
        }
      ]
    },

    // UNIT 18: AT THE SHOPPING CENTRE
    {
      id: 'g4-u18-shopping',
      title: 'Lớp 4 · Unit 18: Shopping Centre',
      subtitle: 'Trang phục, mua sắm & giá cả (Global Success 4)',
      topicEmoji: '👕',
      level: 'Lớp 4 · Unit 18',
      accentColor: '#f59e0b',
      cards: [
        {
          id: 'g4-u18-tshirt', word: 'T-shirt', pos: 'danh từ (n)', level: 'Lớp 4 · Unit 18',
          accentBorder: '#3b82f6', artBg: 'linear-gradient(135deg,#eff6ff,#dbeafe)',
          syllables: [{ text: 'T', stress: true }, { text: 'shirt', stress: false }],
          ipaUK: '/ˈtiː.ʃɜːt/', ipaUS: '/ˈtiː.ʃɝːt/', vietRead: 'TI-shớt',
          meaningVi: 'Áo phông (áo thun)', defEn: 'A soft casual shirt with short sleeves shaped like a letter T.',
          collocationEn: 'a blue T-shirt', collocationVi: '(một chiếc áo phông xanh)',
          exampleEn: 'How much is this T-shirt?', exampleVi: 'Chiếc áo phông này giá bao nhiêu?',
          tip: 'Luôn viết hoa chữ <b>T</b> và có gạch nối: <b>T-shirt</b>!',
          reactionText: '👕 Chiếc áo phông thật năng động!',
          challenge: spellCh('shirt', 0, 2, ['s', 'c', 'i', 'e']),
          svg: svgScene('👕', '#EFF6FF', '#2563EB', 'T-SHIRT', 'trig-bounce')
        },
        {
          id: 'g4-u18-skirt', word: 'skirt', pos: 'danh từ (n)', level: 'Lớp 4 · Unit 18',
          accentBorder: '#ec4899', artBg: 'linear-gradient(135deg,#fdf2f8,#fce7f3)',
          syllables: [{ text: 'SKIRT', stress: true }],
          ipaUK: '/skɜːt/', ipaUS: '/skɝːt/', vietRead: 'XKỚT',
          meaningVi: 'Chân váy', defEn: 'A piece of clothing worn around the waist that hangs down.',
          collocationEn: 'a pink skirt', collocationVi: '(một chiếc chân váy hồng)',
          exampleEn: 'I like that pink skirt.', exampleVi: 'Mình thích chiếc chân váy màu hồng kia.',
          tip: 'Đừng nhầm <b><u>sk</u>irt</b> (chân váy) với <b><u>sh</u>irt</b> (áo sơ mi)!',
          reactionText: '👗 Xoay nhẹ chiếc váy thật xinh!',
          challenge: choiceCh('Từ nào nghĩa là "chân váy"?', [['🔹 skirt', true], ['🔹 shirt', false], ['🔹 shoe', false]]),
          svg: svgScene('👗', '#FDF2F8', '#DB2777', 'SKIRT', 'trig-wiggle')
        },
        {
          id: 'g4-u18-shoes', word: 'shoes', pos: 'danh từ số nhiều (n)', level: 'Lớp 4 · Unit 18',
          accentBorder: '#6366f1', artBg: 'linear-gradient(135deg,#eef2ff,#e0e7ff)',
          syllables: [{ text: 'SHOES', stress: true }],
          ipaUK: '/ʃuːz/', ipaUS: '/ʃuːz/', vietRead: 'SHU-z',
          meaningVi: 'Đôi giày', defEn: 'Coverings that you wear on your feet.',
          collocationEn: 'How much are these shoes?', collocationVi: '(Đôi giày này giá bao nhiêu?)',
          exampleEn: 'How much are the shoes? — 80,000 dong.', exampleVi: 'Đôi giày giá bao nhiêu? — 80.000 đồng.',
          tip: 'Giày đi thành đôi nên hỏi giá dùng <b>are</b>: <i>How much <u>are</u> the shoes?</i>',
          reactionText: '👟 Sẵn sàng chạy nhảy cả ngày!',
          challenge: choiceCh('Hỏi giá "đôi giày" dùng câu nào?', [['🔹 How much are the shoes?', true], ['🔹 How much is the shoes?', false], ['🔹 What time are the shoes?', false]]),
          svg: svgScene('👟', '#EEF2FF', '#4F46E5', 'SHOES', 'trig-bounce')
        },
        {
          id: 'g4-u18-expensive', word: 'expensive', pos: 'tính từ (adj)', level: 'Lớp 4 · Unit 18',
          accentBorder: '#f59e0b', artBg: 'linear-gradient(135deg,#fffbeb,#fef3c7)',
          syllables: [{ text: 'ex', stress: false }, { text: 'PEN', stress: true }, { text: 'sive', stress: false }],
          ipaUK: '/ɪkˈspen.sɪv/', ipaUS: '/ɪkˈspen.sɪv/', vietRead: 'ích-XPEN-xịp',
          meaningVi: 'Đắt đỏ', defEn: 'Costing a lot of money.',
          collocationEn: 'too expensive', collocationVi: '(đắt quá)',
          exampleEn: 'The boots are very expensive.', exampleVi: 'Đôi ủng này rất đắt.',
          tip: 'Trái nghĩa với <b>cheap</b> (rẻ)! Nhấn âm giữa: ex-<b>PEN</b>-sive.',
          reactionText: '🏷️ Ôi, nhãn giá cao quá!',
          challenge: spellCh('expensive', 3, 6, ['e', 'a', 'i', 'y']),
          svg: svgScene('🏷️', '#FFFBEB', '#D97706', 'EXPENSIVE', 'trig-wiggle')
        },
        {
          id: 'g4-u18-cheap', word: 'cheap', pos: 'tính từ (adj)', level: 'Lớp 4 · Unit 18',
          accentBorder: '#10b981', artBg: 'linear-gradient(135deg,#ecfdf5,#d1fae5)',
          syllables: [{ text: 'CHEAP', stress: true }],
          ipaUK: '/tʃiːp/', ipaUS: '/tʃiːp/', vietRead: 'CHI-p (kéo dài)',
          meaningVi: 'Rẻ (giá tiền)', defEn: 'Not costing much money; opposite of expensive.',
          collocationEn: 'nice and cheap', collocationVi: '(đẹp mà rẻ)',
          exampleEn: 'This hat is nice and cheap.', exampleVi: 'Chiếc mũ này vừa đẹp vừa rẻ.',
          tip: 'Âm <b>ea</b> đọc dài <b>/iː/</b> (CHI-p), bật nhẹ /p/ cuối!',
          reactionText: '💰 Giá hời quá đi!',
          challenge: choiceCh('Từ nào trái nghĩa với "expensive"?', [['🔹 cheap (rẻ)', true], ['🔹 noisy (ồn ào)', false], ['🔹 tall (cao)', false]]),
          svg: svgScene('💰', '#ECFDF5', '#059669', 'CHEAP', 'trig-zoom')
        }
      ]
    },

    // UNIT 19: THE ANIMAL WORLD
    {
      id: 'g4-u19-animals',
      title: 'Lớp 4 · Unit 19: The Animal World',
      subtitle: 'Thế giới động vật hoang dã (Global Success 4)',
      topicEmoji: '🐘',
      level: 'Lớp 4 · Unit 19',
      accentColor: '#15803d',
      cards: [
        {
          id: 'g4-u19-elephant', word: 'elephant', pos: 'danh từ (n)', level: 'Lớp 4 · Unit 19',
          accentBorder: '#64748b', artBg: 'linear-gradient(135deg,#f1f5f9,#e2e8f0)',
          syllables: [{ text: 'EL', stress: true }, { text: 'e', stress: false }, { text: 'phant', stress: false }],
          ipaUK: '/ˈel.ɪ.fənt/', ipaUS: '/ˈel.ə.fənt/', vietRead: 'E-lơ-phần',
          meaningVi: 'Con voi', defEn: 'A very large grey animal with big ears and a long trunk.',
          collocationEn: 'an elephant', collocationVi: '(một con voi)',
          exampleEn: 'These animals are elephants. They are big.', exampleVi: 'Những con vật này là voi. Chúng rất to.',
          tip: 'Cụm <b>ph</b> đọc là âm <b>/f/</b> (ph)! Dùng mạo từ <b><u>an</u> elephant</b>.',
          reactionText: '🐘 Voi to lớn đang vẫy cái vòi dài!',
          challenge: spellCh('elephant', 2, 4, ['e', 'a', 'p', 'f']),
          svg: svgScene('🐘', '#F1F5F9', '#475569', 'ELEPHANT', 'trig-bounce')
        },
        {
          id: 'g4-u19-monkey', word: 'monkey', pos: 'danh từ (n)', level: 'Lớp 4 · Unit 19',
          accentBorder: '#d97706', artBg: 'linear-gradient(135deg,#fffbeb,#fef3c7)',
          syllables: [{ text: 'MON', stress: true }, { text: 'key', stress: false }],
          ipaUK: '/ˈmʌŋ.ki/', ipaUS: '/ˈmʌŋ.ki/', vietRead: 'MĂNG-ki',
          meaningVi: 'Con khỉ', defEn: 'A clever animal with a long tail that loves climbing trees.',
          collocationEn: 'funny monkeys', collocationVi: '(những chú khỉ tinh nghịch)',
          exampleEn: 'I like monkeys because they are funny.', exampleVi: 'Mình thích khỉ vì chúng rất ngộ nghĩnh.',
          tip: 'Âm <b>o</b> đầu đọc là <b>/ʌ/</b> (MĂNG), không đọc "môn-ki" nhé!',
          reactionText: '🐒 Khỉ con leo trèo thoăn thoắt!',
          challenge: spellCh('monkey', 1, 4, ['o', 'a', 'e', 'i']),
          svg: svgScene('🐒', '#FFFBEB', '#B45309', 'MONKEY', 'trig-wiggle')
        },
        {
          id: 'g4-u19-tiger', word: 'tiger', pos: 'danh từ (n)', level: 'Lớp 4 · Unit 19',
          accentBorder: '#ea580c', artBg: 'linear-gradient(135deg,#fff7ed,#fed7aa)',
          syllables: [{ text: 'TI', stress: true }, { text: 'ger', stress: false }],
          ipaUK: '/ˈtaɪ.ɡər/', ipaUS: '/ˈtaɪ.ɡɚ/', vietRead: 'THAI-gơ',
          meaningVi: 'Con hổ', defEn: 'A large wild orange cat with black stripes.',
          collocationEn: 'fast tigers', collocationVi: '(những con hổ chạy nhanh)',
          exampleEn: 'Look! The tigers are running very fast.', exampleVi: 'Nhìn kìa! Những con hổ đang chạy rất nhanh.',
          tip: 'Chữ <b>i</b> đọc là <b>/aɪ/</b> (THAI), nhấn âm đầu <b>TI</b>-ger!',
          reactionText: '🐯 Gầm vang uy dũng giữa rừng!',
          challenge: spellCh('tiger', 1, 3, ['i', 'a', 'e', 'o']),
          svg: svgScene('🐯', '#FFF7ED', '#EA580C', 'TIGER', 'trig-bounce')
        },
        {
          id: 'g4-u19-hippo', word: 'hippo', pos: 'danh từ (n)', level: 'Lớp 4 · Unit 19',
          accentBorder: '#6366f1', artBg: 'linear-gradient(135deg,#eef2ff,#e0e7ff)',
          syllables: [{ text: 'HIP', stress: true }, { text: 'po', stress: false }],
          ipaUK: '/ˈhɪp.əʊ/', ipaUS: '/ˈhɪp.oʊ/', vietRead: 'HÍP-pâu',
          meaningVi: 'Con hà mã', defEn: 'A large round African animal that loves spending time in rivers.',
          collocationEn: 'a big hippo', collocationVi: '(một chú hà mã to lớn)',
          exampleEn: 'Why do you like hippos? — They are cute!', exampleVi: 'Sao bạn thích hà mã? — Vì chúng dễ thương!',
          tip: 'Nhớ <b>2 chữ p</b>: <b>hi<u>pp</u>o</b> (viết tắt của <i>hippopotamus</i>)!',
          reactionText: '🦛 Ùm! Hà mã thích ngâm mình dưới sông!',
          challenge: spellCh('hippo', 2, 3, ['p', 'b', 'o', 'a']),
          svg: svgScene('🦛', '#EEF2FF', '#4F46E5', 'HIPPO', 'trig-zoom')
        },
        {
          id: 'g4-u19-crocodile', word: 'crocodile', pos: 'danh từ (n)', level: 'Lớp 4 · Unit 19',
          accentBorder: '#15803d', artBg: 'linear-gradient(135deg,#f0fdf4,#dcfce7)',
          syllables: [{ text: 'CROC', stress: true }, { text: 'o', stress: false }, { text: 'dile', stress: false }],
          ipaUK: '/ˈkrɒk.ə.daɪl/', ipaUS: '/ˈkrɑː.kə.daɪl/', vietRead: 'CRÓC-ơ-đai',
          meaningVi: 'Con cá sấu', defEn: 'A large green reptile with sharp teeth living in rivers.',
          collocationEn: 'big crocodiles', collocationVi: '(những con cá sấu lớn)',
          exampleEn: 'What are these animals? — They are crocodiles.', exampleVi: 'Những con vật này là gì? — Chúng là cá sấu.',
          tip: 'Đuôi <b>-dile</b> đọc là <b>/daɪl/</b>, nhấn ngay âm đầu <b>CROC</b>!',
          reactionText: '🐊 Cá sấu có hàm răng sắc nhọn!',
          challenge: choiceCh('Đặc điểm nào đúng về "crocodile"?', [['🔹 Thân xanh, sống ở sông', true], ['🔹 Biết bay trên trời', false], ['🔹 Có lông vũ rực rỡ', false]]),
          svg: svgScene('🐊', '#DCFCE7', '#15803D', 'CROCODILE', 'trig-wiggle')
        }
      ]
    },

    // UNIT 20: AT SUMMER CAMP
    {
      id: 'g4-u20-summer-camp',
      title: 'Lớp 4 · Unit 20: At Summer Camp',
      subtitle: 'Cắm trại mùa hè, lửa trại & ca hát (Global Success 4)',
      topicEmoji: '🏕️',
      level: 'Lớp 4 · Unit 20',
      accentColor: '#f97316',
      cards: [
        {
          id: 'g4-u20-camp', word: 'camp', pos: 'danh từ / động từ', level: 'Lớp 4 · Unit 20',
          accentBorder: '#10b981', artBg: 'linear-gradient(135deg,#ecfdf5,#d1fae5)',
          syllables: [{ text: 'CAMP', stress: true }],
          ipaUK: '/kæmp/', ipaUS: '/kæmp/', vietRead: 'KÉMP',
          meaningVi: 'Trại / cắm trại', defEn: 'A place where people stay in tents for fun outdoors.',
          collocationEn: 'at summer camp', collocationVi: '(ở trại hè)',
          exampleEn: 'We are having a great time at summer camp.', exampleVi: 'Chúng mình đang có khoảng thời gian tuyệt vời ở trại hè.',
          tip: 'Thêm <b>-ing</b> được từ <b>camping</b> (đi cắm trại)!',
          reactionText: '🏕️ Dựng trại giữa thiên nhiên xanh!',
          challenge: spellCh('camp', 1, 3, ['a', 'e', 'p', 'b']),
          svg: svgScene('🏕️', '#ECFDF5', '#059669', 'CAMP', 'trig-zoom')
        },
        {
          id: 'g4-u20-campfire', word: 'campfire', pos: 'danh từ (n)', level: 'Lớp 4 · Unit 20',
          accentBorder: '#f97316', artBg: 'linear-gradient(135deg,#0f172a,#1e293b)',
          syllables: [{ text: 'CAMP', stress: true }, { text: 'fire', stress: false }],
          ipaUK: '/ˈkæmp.faɪər/', ipaUS: '/ˈkæmp.faɪr/', vietRead: 'KÉMP-phai-ơ',
          meaningVi: 'Lửa trại', defEn: 'A bright fire built outside at a campsite.',
          collocationEn: 'around the campfire', collocationVi: '(quanh lửa trại)',
          exampleEn: 'We are dancing around the campfire.', exampleVi: 'Chúng mình đang nhảy múa quanh lửa trại.',
          tip: 'Ghép <b>camp</b> (trại) + <b>fire</b> (lửa) = Lửa trại!',
          reactionText: '🔥 Đêm lửa trại mùa hè thật ấm áp!',
          challenge: spellCh('campfire', 3, 5, ['p', 'b', 'i', 'e']),
          svg: svgScene('🔥', '#1E293B', '#F97316', 'CAMPFIRE', 'trig-glow')
        },
        {
          id: 'g4-u20-tent', word: 'tent', pos: 'danh từ (n)', level: 'Lớp 4 · Unit 20',
          accentBorder: '#0ea5e9', artBg: 'linear-gradient(135deg,#f0f9ff,#bae6fd)',
          syllables: [{ text: 'TENT', stress: true }],
          ipaUK: '/tent/', ipaUS: '/tent/', vietRead: 'TEN-t',
          meaningVi: 'Cái lều', defEn: 'A portable shelter made of cloth for camping.',
          collocationEn: 'put up a tent', collocationVi: '(dựng một chiếc lều)',
          exampleEn: 'They are putting up a big tent.', exampleVi: 'Các bạn ấy đang dựng một chiếc lều lớn.',
          tip: 'Cụm từ siêu hay cho trại hè: <b>put up a tent</b> (dựng lều)!',
          reactionText: '⛺ Chiếc lều ấm cúng đã dựng xong!',
          challenge: spellCh('tent', 1, 3, ['e', 'a', 't', 'd']),
          svg: svgScene('⛺', '#F0F9FF', '#0284C7', 'TENT', 'trig-bounce')
        },
        {
          id: 'g4-u20-song', word: 'song', pos: 'danh từ (n)', level: 'Lớp 4 · Unit 20',
          accentBorder: '#ec4899', artBg: 'linear-gradient(135deg,#fdf2f8,#fce7f3)',
          syllables: [{ text: 'SONG', stress: true }],
          ipaUK: '/sɒŋ/', ipaUS: '/sɔːŋ/', vietRead: 'XÓNG',
          meaningVi: 'Bài hát', defEn: 'Words set to music that you sing.',
          collocationEn: 'sing a song', collocationVi: '(hát một bài hát)',
          exampleEn: 'They are singing an English song.', exampleVi: 'Các bạn ấy đang hát một bài hát tiếng Anh.',
          tip: 'Phân biệt: <b>s<u>i</u>ng</b> (động từ: hát) vs <b>s<u>o</u>ng</b> (danh từ: bài hát)!',
          reactionText: '🎶 Cùng cất cao tiếng hát nào!',
          challenge: choiceCh('Cụm từ đúng nghĩa "hát một bài hát"?', [['🔹 sing a song', true], ['🔹 song a sing', false], ['🔹 read a song', false]]),
          svg: svgScene('🎶', '#FDF2F8', '#DB2777', 'SONG', 'trig-wiggle')
        },
        {
          id: 'g4-u20-fun', word: 'fun', pos: 'danh từ / tính từ', level: 'Lớp 4 · Unit 20',
          accentBorder: '#f59e0b', artBg: 'linear-gradient(135deg,#fffbeb,#fef3c7)',
          syllables: [{ text: 'FUN', stress: true }],
          ipaUK: '/fʌn/', ipaUS: '/fʌn/', vietRead: 'PHĂN',
          meaningVi: 'Niềm vui / vui vẻ', defEn: 'Enjoyment, pleasure, and playful happiness.',
          collocationEn: 'have fun', collocationVi: '(chơi thật vui)',
          exampleEn: 'We have a lot of fun at summer camp!', exampleVi: 'Chúng mình có rất nhiều niềm vui ở trại hè!',
          tip: 'Cụm từ giao tiếp cực hay: <b>Have fun!</b> (Chúc chơi vui vẻ nhé!).',
          reactionText: '🎉 Học mà chơi, vui hết cỡ!',
          challenge: choiceCh('"Have fun!" nghĩa là gì?', [['🔹 Chúc chơi vui vẻ nhé!', true], ['🔹 Mau đi ngủ đi!', false], ['🔹 Hôm nay trời mưa!', false]]),
          svg: svgScene('🎉', '#FFFBEB', '#D97706', 'FUN', 'trig-bounce')
        }
      ]
    }
  ];

  App.BuiltInDecks = (App.BuiltInDecks || []).concat(term2Decks);
})(window.LuyenTuKids);
