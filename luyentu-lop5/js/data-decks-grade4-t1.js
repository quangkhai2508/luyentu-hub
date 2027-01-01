// ============================================================================
// data-decks-grade4-t1.js — Tiếng Anh 4 Global Success · HỌC KỲ 1 (Unit 1–10)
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

  const term1Decks = [
    // UNIT 1: MY FRIENDS
    {
      id: 'g4-u1-my-friends',
      title: 'Lớp 4 · Unit 1: My Friends',
      subtitle: 'Các quốc gia & bạn bè thân thiện (Global Success 4)',
      topicEmoji: '🌏',
      level: 'Lớp 4 · Unit 1',
      accentColor: '#f59e0b',
      cards: [
        {
          id: 'g4-u1-america', word: 'America', pos: 'danh từ riêng (n)', level: 'Lớp 4 · Unit 1',
          accentBorder: '#ef4444', artBg: 'linear-gradient(135deg,#fef2f2,#fee2e2)',
          syllables: [{ text: 'A', stress: false }, { text: 'MER', stress: true }, { text: 'i', stress: false }, { text: 'ca', stress: false }],
          ipaUK: '/əˈmer.ɪ.kə/', ipaUS: '/əˈmer.ɪ.kə/', vietRead: 'ơ-ME-ri-cơ',
          meaningVi: 'Nước Mỹ', defEn: 'A large country in North America (the United States).',
          collocationEn: "I'm from America.", collocationVi: '(Mình đến từ nước Mỹ.)',
          exampleEn: 'Where are you from? — I am from America.', exampleVi: 'Bạn đến từ đâu? — Mình đến từ nước Mỹ.',
          tip: 'Tên nước luôn viết HOA chữ đầu <b>A</b>! Nhấn mạnh âm thứ 2: A-<b>MER</b>-i-ca.',
          reactionText: '🗽 Xin chào nước Mỹ!',
          challenge: spellCh('America', 2, 4, ['e', 'a', 'i', 'o']),
          svg: svgScene('🗽', '#FEF2F2', '#DC2626', 'AMERICA', 'trig-zoom')
        },
        {
          id: 'g4-u1-australia', word: 'Australia', pos: 'danh từ riêng (n)', level: 'Lớp 4 · Unit 1',
          accentBorder: '#0284c7', artBg: 'linear-gradient(135deg,#e0f2fe,#bae6fd)',
          syllables: [{ text: 'Aus', stress: false }, { text: 'TRA', stress: true }, { text: 'lia', stress: false }],
          ipaUK: '/ɒˈstreɪ.li.ə/', ipaUS: '/ɑːˈstreɪl.jə/', vietRead: 'ó-XTRÂY-li-ơ',
          meaningVi: 'Nước Úc', defEn: 'A sunny country famous for kangaroos and koalas.',
          collocationEn: "I'm from Australia.", collocationVi: '(Mình đến từ nước Úc.)',
          exampleEn: 'My new friend is from Australia.', exampleVi: 'Người bạn mới của mình đến từ nước Úc.',
          tip: 'Luôn viết HOA chữ <b>A</b> đầu! Nhấn âm giữa: Aus-<b>TRA</b>-lia (âm <b>/eɪ/</b>).',
          reactionText: '🦘 Xứ sở chuột túi dễ thương!',
          challenge: choiceCh('Cách viết đúng tên "nước Úc" là gì?', [['🔹 Australia', true], ['🔹 Austrelia', false], ['🔹 Autralia', false]]),
          svg: svgScene('🦘', '#E0F2FE', '#0284C7', 'AUSTRALIA', 'trig-bounce')
        },
        {
          id: 'g4-u1-britain', word: 'Britain', pos: 'danh từ riêng (n)', level: 'Lớp 4 · Unit 1',
          accentBorder: '#1d4ed8', artBg: 'linear-gradient(135deg,#eff6ff,#dbeafe)',
          syllables: [{ text: 'BRI', stress: true }, { text: 'tain', stress: false }],
          ipaUK: '/ˈbrɪt.ən/', ipaUS: '/ˈbrɪt.ən/', vietRead: 'BRI-tờn',
          meaningVi: 'Nước Anh', defEn: 'The island country consisting of England, Scotland, and Wales.',
          collocationEn: "I'm from Britain.", collocationVi: '(Mình đến từ nước Anh.)',
          exampleEn: 'She is from Britain and she speaks English.', exampleVi: 'Bạn ấy đến từ nước Anh và nói tiếng Anh.',
          tip: 'Mẹo nhớ chính tả: có cụm <b>-ain</b> ở cuối (Brit-<b>ain</b>), nhấn ngay âm đầu <b>BRI</b>-tain.',
          reactionText: '🎡 Chào tháp đồng hồ Big Ben ở nước Anh!',
          challenge: spellCh('Britain', 2, 5, ['i', 'e', 'a', 'o']),
          svg: svgScene('🎡', '#EFF6FF', '#1D4ED8', 'BRITAIN', 'trig-zoom')
        },
        {
          id: 'g4-u1-japan', word: 'Japan', pos: 'danh từ riêng (n)', level: 'Lớp 4 · Unit 1',
          accentBorder: '#ec4899', artBg: 'linear-gradient(135deg,#fdf2f8,#fce7f3)',
          syllables: [{ text: 'Ja', stress: false }, { text: 'PAN', stress: true }],
          ipaUK: '/dʒəˈpæn/', ipaUS: '/dʒəˈpæn/', vietRead: 'giơ-PEN',
          meaningVi: 'Nước Nhật Bản', defEn: 'An island country in East Asia famous for Mount Fuji and cherry blossoms.',
          collocationEn: "I'm from Japan.", collocationVi: '(Mình đến từ Nhật Bản.)',
          exampleEn: 'Where is he from? — He is from Japan.', exampleVi: 'Cậu ấy đến từ đâu? — Cậu ấy đến từ Nhật Bản.',
          tip: 'Nhấn mạnh âm thứ 2: Ja-<b>PAN</b>! Người Nhật là <i>Japanese</i>.',
          reactionText: '🌸 Mùa hoa anh đào ở Nhật Bản!',
          challenge: choiceCh('Trọng âm của từ "Japan" rơi vào âm nào?', [['🔹 Âm 2: Ja-PAN', true], ['🔹 Âm 1: JA-pan', false], ['🔹 Cả 2 đều không nhấn', false]]),
          svg: svgScene('🌸', '#FDF2F8', '#DB2777', 'JAPAN', 'trig-bounce')
        },
        {
          id: 'g4-u1-friendly', word: 'friendly', pos: 'tính từ (adj)', level: 'Lớp 4 · Unit 1',
          accentBorder: '#f59e0b', artBg: 'linear-gradient(135deg,#fffbeb,#fef3c7)',
          syllables: [{ text: 'FRIEND', stress: true }, { text: 'ly', stress: false }],
          ipaUK: '/ˈfrend.li/', ipaUS: '/ˈfrend.li/', vietRead: 'PHREN-li',
          meaningVi: 'Thân thiện, dễ mến', defEn: 'Kind and pleasant to other people.',
          collocationEn: 'friendly classmates', collocationVi: '(những bạn cùng lớp thân thiện)',
          exampleEn: 'My classmates are very kind and friendly.', exampleVi: 'Các bạn cùng lớp của mình rất tốt bụng và thân thiện.',
          tip: 'Ghép <b>friend</b> (bạn) + <b>-ly</b> = thân thiện (đây là <b>tính từ</b> nhé!).',
          reactionText: '🤝 Nụ cười thân thiện kết nối bạn bè!',
          challenge: spellCh('friendly', 2, 5, ['i', 'e', 'd', 't']),
          svg: svgScene('🤝', '#FFFBEB', '#D97706', 'FRIENDLY', 'trig-wiggle')
        }
      ]
    },

    // UNIT 2: TIME AND DAILY ROUTINES
    {
      id: 'g4-u2-daily-routines',
      title: 'Lớp 4 · Unit 2: Time & Daily Routines',
      subtitle: 'Hỏi giờ & sinh hoạt hằng ngày (Global Success 4)',
      topicEmoji: '⏰',
      level: 'Lớp 4 · Unit 2',
      accentColor: '#f97316',
      cards: [
        {
          id: 'g4-u2-clock', word: 'clock', pos: 'danh từ (n)', level: 'Lớp 4 · Unit 2',
          accentBorder: '#ea580c', artBg: 'linear-gradient(135deg,#fff7ed,#fed7aa)',
          syllables: [{ text: 'CLOCK', stress: true }],
          ipaUK: '/klɒk/', ipaUS: '/klɑːk/', vietRead: 'CLÓC',
          meaningVi: 'Đồng hồ (treo tường / để bàn)', defEn: 'A machine that shows the time of day.',
          collocationEn: "six o'clock", collocationVi: '(6 giờ đúng)',
          exampleEn: "What time is it? — It's seven o'clock.", exampleVi: 'Mấy giờ rồi? — Bây giờ là 7 giờ đúng.',
          tip: 'Nhớ bật âm <b>/k/</b> ở cuối: <b>clock</b>! Khác với <b>watch</b> (đồng hồ đeo tay).',
          reactionText: '⏰ Tích tắc tích tắc!',
          challenge: spellCh('clock', 1, 3, ['l', 'r', 'c', 'k']),
          svg: svgScene('⏰', '#FFF7ED', '#EA580C', 'CLOCK', 'trig-wiggle')
        },
        {
          id: 'g4-u2-get-up', word: 'get up', pos: 'cụm động từ (phr.v)', level: 'Lớp 4 · Unit 2',
          accentBorder: '#f97316', artBg: 'linear-gradient(135deg,#fff7ed,#ffedd5)',
          syllables: [{ text: 'get', stress: false }, { text: 'UP', stress: true }],
          ipaUK: '/ɡet ˈʌp/', ipaUS: '/ɡet ˈʌp/', vietRead: 'gét-ẮP',
          meaningVi: 'Thức dậy (ra khỏi giường)', defEn: 'To wake up and leave your bed in the morning.',
          collocationEn: "get up at six o'clock", collocationVi: '(thức dậy lúc 6 giờ đúng)',
          exampleEn: "I get up at six o'clock every morning.", exampleVi: 'Mình thức dậy lúc 6 giờ đúng mỗi sáng.',
          tip: 'Đọc nối âm tự nhiên: <b>get up</b> nghe liền như <i>ge-TẮP</i>!',
          reactionText: '🌅 Chào buổi sáng! Dậy thôi nào!',
          challenge: choiceCh('Câu nào hỏi "Bạn thức dậy lúc mấy giờ?"', [['🔹 What time do you get up?', true], ['🔹 What time do you go to bed?', false], ['🔹 What day is it today?', false]]),
          svg: svgScene('🌅', '#FFF7ED', '#F97316', 'GET UP', 'trig-bounce')
        },
        {
          id: 'g4-u2-breakfast', word: 'breakfast', pos: 'danh từ (n)', level: 'Lớp 4 · Unit 2',
          accentBorder: '#ec4899', artBg: 'linear-gradient(135deg,#fdf2f8,#fce7f3)',
          syllables: [{ text: 'BREAK', stress: true }, { text: 'fast', stress: false }],
          ipaUK: '/ˈbrek.fəst/', ipaUS: '/ˈbrek.fəst/', vietRead: 'BRÉC-phớt',
          meaningVi: 'Bữa ăn sáng', defEn: 'The first meal you eat in the morning.',
          collocationEn: 'have breakfast', collocationVi: '(ăn sáng)',
          exampleEn: 'I have breakfast at six thirty.', exampleVi: 'Mình ăn sáng lúc 6 giờ 30.',
          tip: 'Chữ <b>break</b> trong từ này đọc ngắn là <b>BRÉC</b> (<b>/brek/</b>), đừng đọc "brây-k" nhé!',
          reactionText: '🥞 Bữa sáng ngon lành nạp năng lượng!',
          challenge: spellCh('breakfast', 2, 6, ['e', 'a', 'i', 'o']),
          svg: svgScene('🥞', '#FDF2F8', '#EC4899', 'BREAKFAST', 'trig-zoom')
        },
        {
          id: 'g4-u2-have-lunch', word: 'have lunch', pos: 'cụm động từ (phr)', level: 'Lớp 4 · Unit 2',
          accentBorder: '#10b981', artBg: 'linear-gradient(135deg,#ecfdf5,#d1fae5)',
          syllables: [{ text: 'have', stress: false }, { text: 'LUNCH', stress: true }],
          ipaUK: '/hæv lʌntʃ/', ipaUS: '/hæv lʌntʃ/', vietRead: 'hév LĂN-ch',
          meaningVi: 'Ăn trưa', defEn: 'To eat a meal in the middle of the day.',
          collocationEn: 'have lunch at school', collocationVi: '(ăn trưa ở trường)',
          exampleEn: 'We have lunch at eleven thirty.', exampleVi: 'Chúng mình ăn trưa lúc 11 giờ 30.',
          tip: 'Luôn dùng <b>have</b> cho 3 bữa: <i>have breakfast / have lunch / have dinner</i> (không dùng <i>eat a lunch</i>).',
          reactionText: '🍱 Đến giờ ăn trưa rồi!',
          challenge: choiceCh('Cụm từ đúng nghĩa "ăn trưa" là gì?', [['🔹 have lunch', true], ['🔹 have bed', false], ['🔹 go lunch', false]]),
          svg: svgScene('🍱', '#ECFDF5', '#059669', 'HAVE LUNCH', 'trig-bounce')
        },
        {
          id: 'g4-u2-go-to-bed', word: 'go to bed', pos: 'cụm động từ (phr)', level: 'Lớp 4 · Unit 2',
          accentBorder: '#6366f1', artBg: 'linear-gradient(135deg,#1e1b4b,#312e81)',
          syllables: [{ text: 'go', stress: false }, { text: 'to', stress: false }, { text: 'BED', stress: true }],
          ipaUK: '/ɡəʊ tə bed/', ipaUS: '/ɡoʊ tə bed/', vietRead: 'gâu tơ BÉT',
          meaningVi: 'Đi ngủ', defEn: 'To get into bed at night to sleep.',
          collocationEn: 'go to bed at nine fifteen', collocationVi: '(đi ngủ lúc 9 giờ 15)',
          exampleEn: 'I go to bed at nine o’clock every night.', exampleVi: 'Mình đi ngủ lúc 9 giờ mỗi tối.',
          tip: 'Không có <i>the</i> trước <i>bed</i>: nói <b>go to bed</b> (tương tự <i>go to school</i>).',
          reactionText: '🌙 Chúc ngủ ngon và mơ đẹp nhé!',
          challenge: choiceCh('Câu nào nói đúng "Mình đi ngủ lúc 9 giờ"?', [['🔹 I go to bed at nine.', true], ['🔹 I go to the bed at nine.', false], ['🔹 I get up bed at nine.', false]]),
          svg: svgScene('🛏️', '#EEF2FF', '#4F46E5', 'GO TO BED', 'trig-zoom')
        }
      ]
    },

    // UNIT 3: MY WEEK
    {
      id: 'g4-u3-my-week',
      title: 'Lớp 4 · Unit 3: My Week',
      subtitle: 'Các thứ trong tuần & hoạt động (Global Success 4)',
      topicEmoji: '📅',
      level: 'Lớp 4 · Unit 3',
      accentColor: '#6366f1',
      cards: [
        {
          id: 'g4-u3-monday', word: 'Monday', pos: 'danh từ (n)', level: 'Lớp 4 · Unit 3',
          accentBorder: '#3b82f6', artBg: 'linear-gradient(135deg,#eff6ff,#dbeafe)',
          syllables: [{ text: 'MON', stress: true }, { text: 'day', stress: false }],
          ipaUK: '/ˈmʌn.deɪ/', ipaUS: '/ˈmʌn.deɪ/', vietRead: 'MĂN-đây',
          meaningVi: 'Thứ Hai', defEn: 'The first day of the school week.',
          collocationEn: 'on Monday', collocationVi: '(vào thứ Hai)',
          exampleEn: 'I study at school on Monday.', exampleVi: 'Mình học ở trường vào thứ Hai.',
          tip: 'Các thứ trong tuần LUÔN viết HOA chữ đầu và dùng giới từ <b>on</b>!',
          reactionText: '📅 Khởi đầu tuần mới thật vui!',
          challenge: spellCh('Monday', 1, 4, ['o', 'u', 'a', 'e']),
          svg: svgScene('2️⃣', '#EFF6FF', '#2563EB', 'MONDAY', 'trig-bounce')
        },
        {
          id: 'g4-u3-tuesday', word: 'Tuesday', pos: 'danh từ (n)', level: 'Lớp 4 · Unit 3',
          accentBorder: '#0ea5e9', artBg: 'linear-gradient(135deg,#f0f9ff,#bae6fd)',
          syllables: [{ text: 'TUES', stress: true }, { text: 'day', stress: false }],
          ipaUK: '/ˈtjuːz.deɪ/', ipaUS: '/ˈtuːz.deɪ/', vietRead: 'TIU-zđây',
          meaningVi: 'Thứ Ba', defEn: 'The day after Monday and before Wednesday.',
          collocationEn: 'on Tuesday afternoon', collocationVi: '(vào chiều thứ Ba)',
          exampleEn: 'We have Music on Tuesday.', exampleVi: 'Chúng mình có môn Âm nhạc vào thứ Ba.',
          tip: 'Phân biệt kỹ: <b>Tuesday</b> (Thứ Ba) vs <b>Thursday</b> (Thứ Năm)!',
          reactionText: '📅 Thứ Ba hăng hái học bài!',
          challenge: choiceCh('"Tuesday" là thứ mấy trong tuần?', [['🔹 Thứ Ba', true], ['🔹 Thứ Tư', false], ['🔹 Thứ Năm', false]]),
          svg: svgScene('3️⃣', '#F0F9FF', '#0284C7', 'TUESDAY', 'trig-bounce')
        },
        {
          id: 'g4-u3-wednesday', word: 'Wednesday', pos: 'danh từ (n)', level: 'Lớp 4 · Unit 3',
          accentBorder: '#6366f1', artBg: 'linear-gradient(135deg,#eef2ff,#e0e7ff)',
          syllables: [{ text: 'WEDS', stress: true }, { text: 'day', stress: false }],
          ipaUK: '/ˈwenz.deɪ/', ipaUS: '/ˈwenz.deɪ/', vietRead: 'WEN-zđây',
          meaningVi: 'Thứ Tư', defEn: 'The day between Tuesday and Thursday.',
          collocationEn: 'on Wednesday', collocationVi: '(vào thứ Tư)',
          exampleEn: 'What day is it today? — It is Wednesday.', exampleVi: 'Hôm nay là thứ mấy? — Hôm nay là thứ Tư.',
          tip: 'Chữ <b>d</b> đầu tiên trong <b>We<u>d</u>nesday</b> là âm câm! Chỉ đọc 2 nhịp: <b>WEN-zđây</b>.',
          reactionText: '📅 Đã qua giữa tuần rồi!',
          challenge: spellCh('Wednesday', 2, 5, ['d', 't', 's', 'z']),
          svg: svgScene('4️⃣', '#EEF2FF', '#4F46E5', 'WEDNESDAY', 'trig-zoom')
        },
        {
          id: 'g4-u3-thursday', word: 'Thursday', pos: 'danh từ (n)', level: 'Lớp 4 · Unit 3',
          accentBorder: '#8b5cf6', artBg: 'linear-gradient(135deg,#f5f3ff,#ede9fe)',
          syllables: [{ text: 'THURS', stress: true }, { text: 'day', stress: false }],
          ipaUK: '/ˈθɜːz.deɪ/', ipaUS: '/ˈθɝːz.deɪ/', vietRead: 'THƠ-zđây',
          meaningVi: 'Thứ Năm', defEn: 'The day between Wednesday and Friday.',
          collocationEn: 'on Thursday morning', collocationVi: '(vào sáng thứ Năm)',
          exampleEn: 'I study English on Thursday morning.', exampleVi: 'Mình học tiếng Anh vào sáng thứ Năm.',
          tip: 'Thổi nhẹ âm <b>th</b> (đầu lưỡi giữa 2 hàm răng): <b>THƠ-zđây</b>!',
          reactionText: '📅 Thứ Năm chăm ngoan!',
          challenge: choiceCh('Ngày nào là "Thứ Năm"?', [['🔹 Thursday', true], ['🔹 Tuesday', false], ['🔹 Sunday', false]]),
          svg: svgScene('5️⃣', '#F5F3FF', '#7C3AED', 'THURSDAY', 'trig-bounce')
        },
        {
          id: 'g4-u3-friday', word: 'Friday', pos: 'danh từ (n)', level: 'Lớp 4 · Unit 3',
          accentBorder: '#10b981', artBg: 'linear-gradient(135deg,#ecfdf5,#d1fae5)',
          syllables: [{ text: 'FRI', stress: true }, { text: 'day', stress: false }],
          ipaUK: '/ˈfraɪ.deɪ/', ipaUS: '/ˈfraɪ.deɪ/', vietRead: 'PHRAI-đây',
          meaningVi: 'Thứ Sáu', defEn: 'The last day of the school week before the weekend.',
          collocationEn: 'on Friday', collocationVi: '(vào thứ Sáu)',
          exampleEn: 'I listen to music on Friday evening.', exampleVi: 'Mình nghe nhạc vào tối thứ Sáu.',
          tip: 'Âm <b>i</b> đọc là <b>/aɪ/</b> (PHRAI), cuối tuần ngay sau thứ Sáu là <i>Saturday & Sunday</i>!',
          reactionText: '🎉 Sắp đến cuối tuần rồi!',
          challenge: spellCh('Friday', 2, 4, ['i', 'e', 'a', 'o']),
          svg: svgScene('6️⃣', '#ECFDF5', '#059669', 'FRIDAY', 'trig-glow')
        }
      ]
    },

    // UNIT 4: MY BIRTHDAY PARTY
    {
      id: 'g4-u4-birthday-party',
      title: 'Lớp 4 · Unit 4: My Birthday Party',
      subtitle: 'Sinh nhật & các tháng trong năm (Global Success 4)',
      topicEmoji: '🎂',
      level: 'Lớp 4 · Unit 4',
      accentColor: '#ec4899',
      cards: [
        {
          id: 'g4-u4-birthday', word: 'birthday', pos: 'danh từ (n)', level: 'Lớp 4 · Unit 4',
          accentBorder: '#ec4899', artBg: 'linear-gradient(135deg,#fdf2f8,#fbcfe8)',
          syllables: [{ text: 'BIRTH', stress: true }, { text: 'day', stress: false }],
          ipaUK: '/ˈbɜːθ.deɪ/', ipaUS: '/ˈbɝːθ.deɪ/', vietRead: 'BỚT-đây',
          meaningVi: 'Ngày sinh nhật', defEn: 'The special day each year when you were born.',
          collocationEn: 'birthday party', collocationVi: '(bữa tiệc sinh nhật)',
          exampleEn: 'When is your birthday? — It is in April.', exampleVi: 'Sinh nhật bạn khi nào? — Vào tháng Tư.',
          tip: 'Ghép <b>birth</b> + <b>day</b>! Nhớ thổi nhẹ hơi ở âm <b>th</b>.',
          reactionText: '🎂 Chúc mừng sinh nhật thật vui!',
          challenge: spellCh('birthday', 1, 4, ['i', 'e', 'h', 'k']),
          svg: svgScene('🎂', '#FDF2F8', '#DB2777', 'BIRTHDAY', 'trig-bounce')
        },
        {
          id: 'g4-u4-january', word: 'January', pos: 'danh từ (n)', level: 'Lớp 4 · Unit 4',
          accentBorder: '#0284c7', artBg: 'linear-gradient(135deg,#e0f2fe,#bae6fd)',
          syllables: [{ text: 'JAN', stress: true }, { text: 'u', stress: false }, { text: 'a', stress: false }, { text: 'ry', stress: false }],
          ipaUK: '/ˈdʒæn.ju.ər.i/', ipaUS: '/ˈdʒæn.ju.er.i/', vietRead: 'GIE-niu-ơ-ri',
          meaningVi: 'Tháng Một', defEn: 'The first month of the year.',
          collocationEn: 'in January', collocationVi: '(vào tháng Một)',
          exampleEn: 'My birthday is in January.', exampleVi: 'Sinh nhật mình vào tháng Một.',
          tip: 'Tháng dùng giới từ <b>in</b> (<i>in January</i>); viết HOA chữ đầu!',
          reactionText: '🎆 Chào năm mới tháng Một!',
          challenge: choiceCh('Giới từ nào đi với tháng "January"?', [['🔹 in January', true], ['🔹 on January', false], ['🔹 at January', false]]),
          svg: svgScene('🎆', '#E0F2FE', '#0284C7', 'JANUARY', 'trig-glow')
        },
        {
          id: 'g4-u4-february', word: 'February', pos: 'danh từ (n)', level: 'Lớp 4 · Unit 4',
          accentBorder: '#db2777', artBg: 'linear-gradient(135deg,#fff1f2,#ffe4e6)',
          syllables: [{ text: 'FEB', stress: true }, { text: 'ru', stress: false }, { text: 'a', stress: false }, { text: 'ry', stress: false }],
          ipaUK: '/ˈfeb.ru.ər.i/', ipaUS: '/ˈfeb.ju.er.i/', vietRead: 'PHÉP-ru-ơ-ri',
          meaningVi: 'Tháng Hai', defEn: 'The second month of the year.',
          collocationEn: 'in February', collocationVi: '(vào tháng Hai)',
          exampleEn: 'Her birthday is in February.', exampleVi: 'Sinh nhật của bạn ấy vào tháng Hai.',
          tip: 'Đừng quên chữ <b>r</b> đầu tiên: <b>Feb-RU-a-ry</b>!',
          reactionText: '🧧 Mùa xuân ấm áp tháng Hai!',
          challenge: choiceCh('Chữ cái nào hay bị viết thiếu trong "February"?', [['🔹 Chữ r đầu (Feb-r-uary)', true], ['🔹 Chữ a cuối', false], ['🔹 Chữ y cuối', false]]),
          svg: svgScene('🧧', '#FFF1F2', '#DB2777', 'FEBRUARY', 'trig-zoom')
        },
        {
          id: 'g4-u4-march', word: 'March', pos: 'danh từ (n)', level: 'Lớp 4 · Unit 4',
          accentBorder: '#10b981', artBg: 'linear-gradient(135deg,#ecfdf5,#d1fae5)',
          syllables: [{ text: 'MARCH', stress: true }],
          ipaUK: '/mɑːtʃ/', ipaUS: '/mɑːrtʃ/', vietRead: 'MA-ch',
          meaningVi: 'Tháng Ba', defEn: 'The third month of the year.',
          collocationEn: 'in March', collocationVi: '(vào tháng Ba)',
          exampleEn: 'We have a party in March.', exampleVi: 'Chúng mình có một bữa tiệc vào tháng Ba.',
          tip: 'Nhớ bật nhẹ âm <b>/tʃ/</b> (ch) ở cuối từ <b>March</b>!',
          reactionText: '🌱 Tháng Ba tươi xanh!',
          challenge: spellCh('March', 1, 4, ['a', 'e', 'h', 'k']),
          svg: svgScene('🌱', '#ECFDF5', '#059669', 'MARCH', 'trig-bounce')
        },
        {
          id: 'g4-u4-april', word: 'April', pos: 'danh từ (n)', level: 'Lớp 4 · Unit 4',
          accentBorder: '#8b5cf6', artBg: 'linear-gradient(135deg,#f5f3ff,#ede9fe)',
          syllables: [{ text: 'A', stress: true }, { text: 'pril', stress: false }],
          ipaUK: '/ˈeɪ.prəl/', ipaUS: '/ˈeɪ.prəl/', vietRead: 'ÂY-prồ',
          meaningVi: 'Tháng Tư', defEn: 'The fourth month of the year.',
          collocationEn: 'in April', collocationVi: '(vào tháng Tư)',
          exampleEn: 'My brother’s birthday is in April.', exampleVi: 'Sinh nhật anh trai mình vào tháng Tư.',
          tip: 'Âm <b>A</b> ở đầu đọc là <b>/eɪ/</b> (ÂY), nhấn âm đầu: <b>A</b>-pril!',
          reactionText: '🌷 Tháng Tư rực rỡ nắng xuân!',
          challenge: spellCh('April', 0, 3, ['A', 'E', 'i', 'y']),
          svg: svgScene('🌷', '#F5F3FF', '#7C3AED', 'APRIL', 'trig-zoom')
        }
      ]
    },

    // UNIT 5: THINGS WE CAN DO
    {
      id: 'g4-u5-things-we-can-do',
      title: 'Lớp 4 · Unit 5: Things We Can Do',
      subtitle: 'Các khả năng & hoạt động năng khiếu (Global Success 4)',
      topicEmoji: '🎨',
      level: 'Lớp 4 · Unit 5',
      accentColor: '#a855f7',
      cards: [
        {
          id: 'g4-u5-cook', word: 'cook', pos: 'động từ (v)', level: 'Lớp 4 · Unit 5',
          accentBorder: '#f97316', artBg: 'linear-gradient(135deg,#fff7ed,#ffedd5)',
          syllables: [{ text: 'COOK', stress: true }],
          ipaUK: '/kʊk/', ipaUS: '/kʊk/', vietRead: 'CÚC',
          meaningVi: 'Nấu ăn', defEn: 'To prepare food by heating it.',
          collocationEn: 'cook dinner', collocationVi: '(nấu bữa tối)',
          exampleEn: 'Can you cook? — Yes, I can.', exampleVi: 'Bạn biết nấu ăn không? — Có, mình biết.',
          tip: 'Đọc ngắn âm <b>/ʊ/</b> (như <i>book, look</i>). Đừng nhầm với <i>cooker</i> (cái nồi cơm/bếp)!',
          reactionText: '🍳 Món ăn thơm ngon đang sôi trên chảo!',
          challenge: spellCh('cook', 1, 3, ['o', 'u', 'k', 'c']),
          svg: svgScene('🍳', '#FFF7ED', '#EA580C', 'COOK', 'trig-wiggle')
        },
        {
          id: 'g4-u5-dance', word: 'dance', pos: 'động từ (v)', level: 'Lớp 4 · Unit 5',
          accentBorder: '#ec4899', artBg: 'linear-gradient(135deg,#fdf2f8,#fce7f3)',
          syllables: [{ text: 'DANCE', stress: true }],
          ipaUK: '/dɑːns/', ipaUS: '/dæns/', vietRead: 'ĐAN-x',
          meaningVi: 'Nhảy múa, khiêu vũ', defEn: 'To move your body to music.',
          collocationEn: 'sing and dance', collocationVi: '(hát và nhảy múa)',
          exampleEn: 'She can dance very well.', exampleVi: 'Bạn ấy nhảy rất giỏi.',
          tip: 'Nhớ bật nhẹ âm <b>/s/</b> ở cuối từ (vì có chữ <i>ce</i>)!',
          reactionText: '💃 Nhảy múa theo điệu nhạc sôi động!',
          challenge: choiceCh('Sau "I can...", động từ chia thế nào?', [['🔹 I can dance. (nguyên mẫu)', true], ['🔹 I can dancing.', false], ['🔹 I can dances.', false]]),
          svg: svgScene('💃', '#FDF2F8', '#DB2777', 'DANCE', 'trig-bounce')
        },
        {
          id: 'g4-u5-draw', word: 'draw', pos: 'động từ (v)', level: 'Lớp 4 · Unit 5',
          accentBorder: '#a855f7', artBg: 'linear-gradient(135deg,#faf5ff,#e9d5ff)',
          syllables: [{ text: 'DRAW', stress: true }],
          ipaUK: '/drɔː/', ipaUS: '/drɔː/', vietRead: 'ĐRO (tròn môi)',
          meaningVi: 'Vẽ (bằng bút chì, bút màu)', defEn: 'To make pictures with a pencil or pen.',
          collocationEn: 'draw a picture', collocationVi: '(vẽ một bức tranh)',
          exampleEn: 'I can draw a cute cat.', exampleVi: 'Mình có thể vẽ một chú mèo dễ thương.',
          tip: 'Âm <b>aw</b> đọc tròn môi <b>/ɔː/</b>! Phân biệt: <i>draw</i> (vẽ nét), <i>paint</i> (tô sơn).',
          reactionText: '🎨 Bức tranh rực rỡ đang hiện ra!',
          challenge: choiceCh('Cụm từ nào nghĩa là "vẽ một bức tranh"?', [['🔹 draw a picture', true], ['🔹 cook a picture', false], ['🔹 swim a picture', false]]),
          svg: svgScene('🎨', '#FAF5FF', '#9333EA', 'DRAW', 'trig-wiggle')
        },
        {
          id: 'g4-u5-swim', word: 'swim', pos: 'động từ (v)', level: 'Lớp 4 · Unit 5',
          accentBorder: '#0ea5e9', artBg: 'linear-gradient(135deg,#f0f9ff,#bae6fd)',
          syllables: [{ text: 'SWIM', stress: true }],
          ipaUK: '/swɪm/', ipaUS: '/swɪm/', vietRead: 'XUIM',
          meaningVi: 'Bơi lội', defEn: 'To move through water using your arms and legs.',
          collocationEn: 'go swimming', collocationVi: '(đi bơi)',
          exampleEn: 'Can he swim? — No, he can’t.', exampleVi: 'Cậu ấy biết bơi không? — Không.',
          tip: 'Thêm đuôi <b>-ing</b> phải gấp đôi chữ <b>m</b>: <b>swi<u>mm</u>ing</b>!',
          reactionText: '🏊 Bơi lội mát rượi ngày hè!',
          challenge: spellCh('swim', 1, 2, ['w', 'v', 'i', 'e']),
          svg: svgScene('🏊', '#F0F9FF', '#0284C7', 'SWIM', 'trig-bounce')
        },
        {
          id: 'g4-u5-play-chess', word: 'play chess', pos: 'cụm động từ (phr)', level: 'Lớp 4 · Unit 5',
          accentBorder: '#475569', artBg: 'linear-gradient(135deg,#f8fafc,#e2e8f0)',
          syllables: [{ text: 'play', stress: false }, { text: 'CHESS', stress: true }],
          ipaUK: '/pleɪ tʃes/', ipaUS: '/pleɪ tʃes/', vietRead: 'plây CHÉT-x',
          meaningVi: 'Chơi cờ vua', defEn: 'To play a board game with kings, queens, and pawns.',
          collocationEn: 'play chess with Dad', collocationVi: '(chơi cờ vua với bố)',
          exampleEn: 'My brother can play chess very well.', exampleVi: 'Anh trai mình chơi cờ vua rất giỏi.',
          tip: 'Nhớ <b>2 chữ s</b> ở cuối từ <b>che<u>ss</u></b>! Đọc rõ âm <b>/s/</b> cuối.',
          reactionText: '♟️ Chiếu tướng! Nước đi thông minh quá!',
          challenge: choiceCh('Từ nào viết đúng chính tả "cờ vua"?', [['🔹 chess (2 chữ s)', true], ['🔹 ches (1 chữ s)', false], ['🔹 chass', false]]),
          svg: svgScene('♟️', '#F8FAFC', '#334155', 'PLAY CHESS', 'trig-zoom')
        }
      ]
    },

    // UNIT 6: OUR SCHOOL FACILITIES
    {
      id: 'g4-u6-school-facilities',
      title: 'Lớp 4 · Unit 6: School Facilities',
      subtitle: 'Phòng chức năng & cơ sở vật chất trường học (Global Success 4)',
      topicEmoji: '🏫',
      level: 'Lớp 4 · Unit 6',
      accentColor: '#3b82f6',
      cards: [
        {
          id: 'g4-u6-library', word: 'library', pos: 'danh từ (n)', level: 'Lớp 4 · Unit 6',
          accentBorder: '#3b82f6', artBg: 'linear-gradient(135deg,#eff6ff,#dbeafe)',
          syllables: [{ text: 'LI', stress: true }, { text: 'bra', stress: false }, { text: 'ry', stress: false }],
          ipaUK: '/ˈlaɪ.brər.i/', ipaUS: '/ˈlaɪ.brer.i/', vietRead: 'LAI-brơ-ri',
          meaningVi: 'Thư viện', defEn: 'A room full of books that you can read or borrow.',
          collocationEn: 'school library', collocationVi: '(thư viện trường học)',
          exampleEn: 'There is a big library at our school.', exampleVi: 'Ở trường mình có một thư viện lớn.',
          tip: 'Âm đầu đọc là <b>LAI</b>, và nhớ chữ <b>r</b> ở giữa: <b>lib-R-ary</b>!',
          reactionText: '📚 Suỵt! Mở sách hay đọc nào!',
          challenge: spellCh('library', 1, 4, ['i', 'e', 'a', 'o']),
          svg: svgScene('📚', '#EFF6FF', '#2563EB', 'LIBRARY', 'trig-zoom')
        },
        {
          id: 'g4-u6-playground', word: 'playground', pos: 'danh từ (n)', level: 'Lớp 4 · Unit 6',
          accentBorder: '#10b981', artBg: 'linear-gradient(135deg,#ecfdf5,#a7f3d0)',
          syllables: [{ text: 'PLAY', stress: true }, { text: 'ground', stress: false }],
          ipaUK: '/ˈpleɪ.ɡraʊnd/', ipaUS: '/ˈpleɪ.ɡraʊnd/', vietRead: 'PLÂY-graun-đ',
          meaningVi: 'Sân chơi', defEn: 'An outdoor area where children play at school.',
          collocationEn: 'in the playground', collocationVi: '(ngoài sân chơi)',
          exampleEn: 'We play happily in the playground.', exampleVi: 'Chúng mình vui chơi rộn ràng ngoài sân chơi.',
          tip: 'Ghép <b>play</b> (chơi) + <b>ground</b> (sân/mặt đất) = Sân chơi!',
          reactionText: '🛝 Giờ ra chơi vui quá!',
          challenge: choiceCh('"playground" ghép từ 2 từ nào?', [['🔹 play + ground', true], ['🔹 book + ground', false], ['🔹 play + room', false]]),
          svg: svgScene('🛝', '#ECFDF5', '#059669', 'PLAYGROUND', 'trig-bounce')
        },
        {
          id: 'g4-u6-computer-room', word: 'computer room', pos: 'cụm danh từ (n)', level: 'Lớp 4 · Unit 6',
          accentBorder: '#0ea5e9', artBg: 'linear-gradient(135deg,#f0f9ff,#bae6fd)',
          syllables: [{ text: 'com', stress: false }, { text: 'PU', stress: true }, { text: 'ter', stress: false }, { text: 'ROOM', stress: true }],
          ipaUK: '/kəmˈpjuː.tə ruːm/', ipaUS: '/kəmˈpjuː.t̬ɚ ruːm/', vietRead: 'cơm-PIU-tơ rum',
          meaningVi: 'Phòng máy tính', defEn: 'A room where students learn to use computers.',
          collocationEn: 'in the computer room', collocationVi: '(trong phòng máy tính)',
          exampleEn: 'There are two computer rooms at our school.', exampleVi: 'Trường mình có hai phòng máy tính.',
          tip: 'Số nhiều thêm <b>s</b> ở từ sau: <i>computer room<b>s</b></i>!',
          reactionText: '💻 Bật máy lên học Tin học nào!',
          challenge: choiceCh('Dạng số nhiều đúng của "computer room" là?', [['🔹 two computer rooms', true], ['🔹 two computers room', false], ['🔹 two computer room', false]]),
          svg: svgScene('💻', '#F0F9FF', '#0284C7', 'COMPUTER ROOM', 'trig-glow')
        },
        {
          id: 'g4-u6-classroom', word: 'classroom', pos: 'danh từ (n)', level: 'Lớp 4 · Unit 6',
          accentBorder: '#6366f1', artBg: 'linear-gradient(135deg,#eef2ff,#e0e7ff)',
          syllables: [{ text: 'CLASS', stress: true }, { text: 'room', stress: false }],
          ipaUK: '/ˈklɑːs.ruːm/', ipaUS: '/ˈklæs.ruːm/', vietRead: 'CLÁT-x-rum',
          meaningVi: 'Phòng học, lớp học', defEn: 'A room in a school where lessons happen.',
          collocationEn: 'a clean classroom', collocationVi: '(một lớp học sạch đẹp)',
          exampleEn: 'Our classroom is on the second floor.', exampleVi: 'Lớp học của chúng mình ở tầng hai.',
          tip: 'Ghép <b>class</b> (lớp) + <b>room</b> (phòng). Nhớ 2 chữ <b>s</b>!',
          reactionText: '🧑‍🏫 Lớp học sạch đẹp, học thật chăm!',
          challenge: spellCh('classroom', 3, 6, ['s', 'z', 'o', 'u']),
          svg: svgScene('🏫', '#EEF2FF', '#4F46E5', 'CLASSROOM', 'trig-zoom')
        },
        {
          id: 'g4-u6-gym', word: 'gym', pos: 'danh từ (n)', level: 'Lớp 4 · Unit 6',
          accentBorder: '#ef4444', artBg: 'linear-gradient(135deg,#fef2f2,#fee2e2)',
          syllables: [{ text: 'GYM', stress: true }],
          ipaUK: '/dʒɪm/', ipaUS: '/dʒɪm/', vietRead: 'GIM',
          meaningVi: 'Phòng thể chất / nhà thi đấu', defEn: 'A large indoor room for sports and exercise.',
          collocationEn: 'in the gym', collocationVi: '(trong phòng thể chất)',
          exampleEn: 'We play basketball in the gym.', exampleVi: 'Chúng mình chơi bóng rổ trong phòng thể chất.',
          tip: 'Là viết tắt của <i>gymnasium</i>; chữ <b>g</b> đầu đọc là <b>/dʒ/</b> (nhẹ như J)!',
          reactionText: '🤸 Tập thể dục cho khỏe mạnh nào!',
          challenge: choiceCh('Phòng tập thể thao ở trường tiếng Anh gọi là?', [['🔹 gym', true], ['🔹 kitchen', false], ['🔹 bakery', false]]),
          svg: svgScene('🤸', '#FEF2F2', '#DC2626', 'GYM', 'trig-bounce')
        }
      ]
    },

    // UNIT 7: OUR TIMETABLES
    {
      id: 'g4-u7-timetables',
      title: 'Lớp 4 · Unit 7: Our Timetables',
      subtitle: 'Thời khóa biểu & các môn học cơ bản (Global Success 4)',
      topicEmoji: '🗓️',
      level: 'Lớp 4 · Unit 7',
      accentColor: '#0284c7',
      cards: [
        {
          id: 'g4-u7-timetable', word: 'timetable', pos: 'danh từ (n)', level: 'Lớp 4 · Unit 7',
          accentBorder: '#0284c7', artBg: 'linear-gradient(135deg,#e0f2fe,#bae6fd)',
          syllables: [{ text: 'TIME', stress: true }, { text: 'ta', stress: false }, { text: 'ble', stress: false }],
          ipaUK: '/ˈtaɪm.teɪ.bəl/', ipaUS: '/ˈtaɪm.teɪ.bəl/', vietRead: 'THAI-m-tây-bồ',
          meaningVi: 'Thời khóa biểu', defEn: 'A chart showing the days and times of school lessons.',
          collocationEn: 'check the timetable', collocationVi: '(xem thời khóa biểu)',
          exampleEn: 'Let me check my timetable for tomorrow.', exampleVi: 'Để mình xem thời khóa biểu ngày mai nhé.',
          tip: 'Ghép <b>time</b> (thời gian) + <b>table</b> (bảng) = Thời khóa biểu!',
          reactionText: '🗓️ Chuẩn bị đủ sách vở cho ngày mai!',
          challenge: spellCh('timetable', 1, 5, ['i', 'a', 'e', 'o']),
          svg: svgScene('🗓️', '#E0F2FE', '#0284C7', 'TIMETABLE', 'trig-zoom')
        },
        {
          id: 'g4-u7-lesson', word: 'lesson', pos: 'danh từ (n)', level: 'Lớp 4 · Unit 7',
          accentBorder: '#4f46e5', artBg: 'linear-gradient(135deg,#eef2ff,#e0e7ff)',
          syllables: [{ text: 'LES', stress: true }, { text: 'son', stress: false }],
          ipaUK: '/ˈles.ən/', ipaUS: '/ˈles.ən/', vietRead: 'LÉ-xần',
          meaningVi: 'Tiết học, bài học', defEn: 'A period of time when you learn a subject with a teacher.',
          collocationEn: 'an English lesson', collocationVi: '(một tiết học tiếng Anh)',
          exampleEn: 'We have four lessons every morning.', exampleVi: 'Chúng mình có bốn tiết học mỗi buổi sáng.',
          tip: 'Chú ý có <b>2 chữ s</b> ở giữa: <b>le<u>ss</u>on</b>!',
          reactionText: '📖 Bắt đầu tiết học mới thật hào hứng!',
          challenge: spellCh('lesson', 2, 4, ['s', 'z', 'o', 'e']),
          svg: svgScene('📝', '#EEF2FF', '#4F46E5', 'LESSON', 'trig-bounce')
        },
        {
          id: 'g4-u7-music', word: 'Music', pos: 'danh từ (n)', level: 'Lớp 4 · Unit 7',
          accentBorder: '#ec4899', artBg: 'linear-gradient(135deg,#fdf2f8,#fce7f3)',
          syllables: [{ text: 'MU', stress: true }, { text: 'sic', stress: false }],
          ipaUK: '/ˈmjuː.zɪk/', ipaUS: '/ˈmjuː.zɪk/', vietRead: 'MIU-zịch',
          meaningVi: 'Môn Âm nhạc', defEn: 'The school subject where you sing and play instruments.',
          collocationEn: 'have Music on Monday', collocationVi: '(có môn Âm nhạc vào thứ Hai)',
          exampleEn: 'When do you have Music? — On Monday.', exampleVi: 'Khi nào bạn có môn Âm nhạc? — Vào thứ Hai.',
          tip: 'Chữ <b>s</b> giữa 2 nguyên âm đọc rung là <b>/z/</b> (MIU-zịch)!',
          reactionText: '🎵 La la la! Giai điệu thật vui tai!',
          challenge: choiceCh('Khi nào bạn học hát và nghe giai điệu ở trường?', [['🔹 Music', true], ['🔹 Maths', false], ['🔹 Science', false]]),
          svg: svgScene('🎵', '#FDF2F8', '#DB2777', 'MUSIC', 'trig-wiggle')
        },
        {
          id: 'g4-u7-art', word: 'Art', pos: 'danh từ (n)', level: 'Lớp 4 · Unit 7',
          accentBorder: '#f59e0b', artBg: 'linear-gradient(135deg,#fffbeb,#fef3c7)',
          syllables: [{ text: 'ART', stress: true }],
          ipaUK: '/ɑːt/', ipaUS: '/ɑːrt/', vietRead: 'A-t',
          meaningVi: 'Môn Mỹ thuật', defEn: 'The school subject of drawing, painting, and making crafts.',
          collocationEn: 'have Art on Wednesday', collocationVi: '(có môn Mỹ thuật vào thứ Tư)',
          exampleEn: 'I love Art because I like painting.', exampleVi: 'Mình thích môn Mỹ thuật vì mình thích tô màu.',
          tip: 'Môn học ngắn gọn dễ nhớ nhất! Bật nhẹ âm <b>/t/</b> ở cuối.',
          reactionText: '🖌️ Sáng tạo sắc màu trong giờ Mỹ thuật!',
          challenge: choiceCh('Môn học nào dạy vẽ và tô màu?', [['🔹 Art', true], ['🔹 PE', false], ['🔹 IT', false]]),
          svg: svgScene('🖌️', '#FFFBEB', '#D97706', 'ART', 'trig-zoom')
        },
        {
          id: 'g4-u7-maths', word: 'Maths', pos: 'danh từ (n)', level: 'Lớp 4 · Unit 7',
          accentBorder: '#059669', artBg: 'linear-gradient(135deg,#ecfdf5,#d1fae5)',
          syllables: [{ text: 'MATHS', stress: true }],
          ipaUK: '/mæθs/', ipaUS: '/mæθs/', vietRead: 'MÁT-th-x',
          meaningVi: 'Môn Toán', defEn: 'The school subject about numbers, shapes, and counting.',
          collocationEn: 'study Maths', collocationVi: '(học môn Toán)',
          exampleEn: 'We have Maths every day.', exampleVi: 'Chúng mình học Toán mỗi ngày.',
          tip: 'Dù có chữ <b>s</b> ở cuối nhưng <b>Maths</b> luôn đi với động từ <b>số ít</b> (<i>Maths <u>is</u> fun!</i>).',
          reactionText: '🔢 1 + 1 = 2! Tính nhẩm siêu nhanh!',
          challenge: spellCh('Maths', 1, 3, ['a', 'e', 'h', 't']),
          svg: svgScene('🔢', '#ECFDF5', '#059669', 'MATHS', 'trig-bounce')
        }
      ]
    },

    // UNIT 8: MY FAVOURITE SUBJECTS
    {
      id: 'g4-u8-favourite-subjects',
      title: 'Lớp 4 · Unit 8: Favourite Subjects',
      subtitle: 'Môn học yêu thích & lý do (Global Success 4)',
      topicEmoji: '❤️',
      level: 'Lớp 4 · Unit 8',
      accentColor: '#f43f5e',
      cards: [
        {
          id: 'g4-u8-subject', word: 'subject', pos: 'danh từ (n)', level: 'Lớp 4 · Unit 8',
          accentBorder: '#6366f1', artBg: 'linear-gradient(135deg,#eef2ff,#e0e7ff)',
          syllables: [{ text: 'SUB', stress: true }, { text: 'ject', stress: false }],
          ipaUK: '/ˈsʌb.dʒekt/', ipaUS: '/ˈsʌb.dʒekt/', vietRead: 'XẮP-giệch',
          meaningVi: 'Môn học', defEn: 'An area of knowledge you study at school like Maths or English.',
          collocationEn: 'favourite subject', collocationVi: '(môn học yêu thích nhất)',
          exampleEn: 'What is your favourite subject?', exampleVi: 'Môn học yêu thích nhất của bạn là gì?',
          tip: 'Nhấn mạnh âm đầu <b>SUB</b>-ject! Bật nhẹ âm cuối /kt/.',
          reactionText: '📘 Hôm nay học môn gì nào?',
          challenge: spellCh('subject', 1, 5, ['u', 'o', 'c', 'k']),
          svg: svgScene('📘', '#EEF2FF', '#4F46E5', 'SUBJECT', 'trig-zoom')
        },
        {
          id: 'g4-u8-favourite', word: 'favourite', pos: 'tính từ (adj)', level: 'Lớp 4 · Unit 8',
          accentBorder: '#f43f5e', artBg: 'linear-gradient(135deg,#fff1f2,#fecdd3)',
          syllables: [{ text: 'FA', stress: true }, { text: 'vou', stress: false }, { text: 'rite', stress: false }],
          ipaUK: '/ˈfeɪ.vər.ɪt/', ipaUS: '/ˈfeɪ.vər.ɪt/', vietRead: 'PHÂY-vơ-rịt',
          meaningVi: 'Yêu thích nhất', defEn: 'Best liked out of all others.',
          collocationEn: 'my favourite subject', collocationVi: '(môn học yêu thích của mình)',
          exampleEn: "It's English because I like singing songs.", exampleVi: 'Đó là Tiếng Anh vì mình thích hát bài hát.',
          tip: 'Anh–Anh viết <b>favo<u>u</u>rite</b> (có chữ u), Anh–Mỹ viết <b>favorite</b>.',
          reactionText: '❤️ Thả tim cho môn yêu thích nhất!',
          challenge: spellCh('favourite', 3, 6, ['o', 'a', 'i', 'e']),
          svg: svgScene('❤️', '#FFF1F2', '#E11D48', 'FAVOURITE', 'trig-bounce')
        },
        {
          id: 'g4-u8-science', word: 'science', pos: 'danh từ (n)', level: 'Lớp 4 · Unit 8',
          accentBorder: '#10b981', artBg: 'linear-gradient(135deg,#ecfdf5,#d1fae5)',
          syllables: [{ text: 'SCI', stress: true }, { text: 'ence', stress: false }],
          ipaUK: '/ˈsaɪ.əns/', ipaUS: '/ˈsaɪ.əns/', vietRead: 'XAI-ờn-x',
          meaningVi: 'Môn Khoa học', defEn: 'The school subject about nature and experiments.',
          collocationEn: 'love Science', collocationVi: '(yêu thích môn Khoa học)',
          exampleEn: 'I like Science because it is interesting.', exampleVi: 'Mình thích môn Khoa học vì nó thú vị.',
          tip: 'Chữ <b>c</b> ngay sau <b>s</b> là âm câm: đọc <b>XAI-ờn-x</b>!',
          reactionText: '🧪 Thí nghiệm sủi bọt siêu thú vị!',
          challenge: choiceCh('Phát âm chuẩn của "science" là?', [['🔹 /ˈsaɪ.əns/ (XAI-ờn-x)', true], ['🔹 /ˈskiː.əns/', false], ['🔹 /ˈsaɪ.kəns/', false]]),
          svg: svgScene('🧪', '#ECFDF5', '#059669', 'SCIENCE', 'trig-wiggle')
        },
        {
          id: 'g4-u8-difficult', word: 'difficult', pos: 'tính từ (adj)', level: 'Lớp 4 · Unit 8',
          accentBorder: '#f97316', artBg: 'linear-gradient(135deg,#fff7ed,#fed7aa)',
          syllables: [{ text: 'DIF', stress: true }, { text: 'fi', stress: false }, { text: 'cult', stress: false }],
          ipaUK: '/ˈdɪf.ɪ.kəlt/', ipaUS: '/ˈdɪf.ə.kəlt/', vietRead: 'ĐÍP-phi-cồt',
          meaningVi: 'Khó (bài tập, môn học)', defEn: 'Hard to do or understand; not easy.',
          collocationEn: 'difficult homework', collocationVi: '(bài tập về nhà khó)',
          exampleEn: 'Maths is a bit difficult, but fun.', exampleVi: 'Môn Toán hơi khó nhưng mà vui.',
          tip: 'Nhớ <b>2 chữ f</b>: <b>di<u>ff</u>icult</b>! Trái nghĩa với <b>easy</b> (dễ).',
          reactionText: '🤔 Nghĩ kỹ một chút là giải ra ngay!',
          challenge: choiceCh('Từ nào trái nghĩa với "difficult"?', [['🔹 easy (dễ)', true], ['🔹 hard (khó)', false], ['🔹 noisy (ồn ào)', false]]),
          svg: svgScene('🧩', '#FFF7ED', '#EA580C', 'DIFFICULT', 'trig-zoom')
        },
        {
          id: 'g4-u8-interesting', word: 'interesting', pos: 'tính từ (adj)', level: 'Lớp 4 · Unit 8',
          accentBorder: '#0ea5e9', artBg: 'linear-gradient(135deg,#f0f9ff,#bae6fd)',
          syllables: [{ text: 'IN', stress: true }, { text: 'tres', stress: false }, { text: 'ting', stress: false }],
          ipaUK: '/ˈɪn.trəs.tɪŋ/', ipaUS: '/ˈɪn.trə.stɪŋ/', vietRead: 'IN-trớt-ting',
          meaningVi: 'Thú vị, hấp dẫn', defEn: 'Exciting and enjoyable to learn or watch.',
          collocationEn: 'an interesting lesson', collocationVi: '(một tiết học thú vị)',
          exampleEn: 'English is very interesting!', exampleVi: 'Tiếng Anh rất thú vị!',
          tip: 'Người bản xứ thường đọc gọn 3 nhịp <b>IN-trớt-ting</b> (nhấn mạnh âm đầu!).',
          reactionText: '🌟 Ồ! Kiến thức mới thật hấp dẫn!',
          challenge: spellCh('interesting', 3, 6, ['e', 'a', 's', 't']),
          svg: svgScene('💡', '#F0F9FF', '#0284C7', 'INTERESTING', 'trig-glow')
        }
      ]
    },

    // UNIT 9: OUR SPORTS DAY
    {
      id: 'g4-u9-sports-day',
      title: 'Lớp 4 · Unit 9: Our Sports Day',
      subtitle: 'Ngày hội thể thao & các môn thi đấu (Global Success 4)',
      topicEmoji: '🏆',
      level: 'Lớp 4 · Unit 9',
      accentColor: '#0ea5e9',
      cards: [
        {
          id: 'g4-u9-sports-day', word: 'sports day', pos: 'cụm danh từ (n)', level: 'Lớp 4 · Unit 9',
          accentBorder: '#f59e0b', artBg: 'linear-gradient(135deg,#fffbeb,#fef3c7)',
          syllables: [{ text: 'SPORTS', stress: true }, { text: 'day', stress: false }],
          ipaUK: '/spɔːts deɪ/', ipaUS: '/spɔːrts deɪ/', vietRead: 'XPÓT-x đây',
          meaningVi: 'Ngày hội thể thao', defEn: 'A special day at school when students play sports games.',
          collocationEn: 'When is Sports Day?', collocationVi: '(Ngày hội thể thao khi nào?)',
          exampleEn: 'Is your sports day in November? — Yes, it is.', exampleVi: 'Ngày hội thể thao của bạn vào tháng 11 phải không? — Đúng rồi.',
          tip: 'Nhớ có chữ <b>s</b> sau từ <b>sport<u>s</u></b>!',
          reactionText: '🏆 Cố lên! Về đích nhận huy chương!',
          challenge: choiceCh('Câu nào hỏi đúng về "Ngày hội thể thao"?', [['🔹 When is your sports day?', true], ['🔹 When is your sport day?', false], ['🔹 What colour is sports day?', false]]),
          svg: svgScene('🏆', '#FFFBEB', '#D97706', 'SPORTS DAY', 'trig-bounce')
        },
        {
          id: 'g4-u9-badminton', word: 'badminton', pos: 'danh từ (n)', level: 'Lớp 4 · Unit 9',
          accentBorder: '#0ea5e9', artBg: 'linear-gradient(135deg,#f0f9ff,#dbeafe)',
          syllables: [{ text: 'BAD', stress: true }, { text: 'min', stress: false }, { text: 'ton', stress: false }],
          ipaUK: '/ˈbæd.mɪn.tən/', ipaUS: '/ˈbæd.mɪn.tən/', vietRead: 'BÁT-min-tơn',
          meaningVi: 'Môn cầu lông', defEn: 'A sport where players hit a shuttlecock over a net.',
          collocationEn: 'play badminton', collocationVi: '(chơi cầu lông)',
          exampleEn: 'I play badminton on Sports Day.', exampleVi: 'Mình chơi cầu lông vào Ngày hội Thể thao.',
          tip: 'Môn dùng vợt luôn đi với <b>play</b>: <i>play badminton</i>!',
          reactionText: '🏸 Đập cầu siêu đỉnh!',
          challenge: choiceCh('Động từ nào đi với "badminton"?', [['🔹 play badminton', true], ['🔹 go badminton', false], ['🔹 do badminton', false]]),
          svg: svgScene('🏸', '#F0F9FF', '#0284C7', 'BADMINTON', 'trig-wiggle')
        },
        {
          id: 'g4-u9-basketball', word: 'basketball', pos: 'danh từ (n)', level: 'Lớp 4 · Unit 9',
          accentBorder: '#ea580c', artBg: 'linear-gradient(135deg,#fff7ed,#fed7aa)',
          syllables: [{ text: 'BAS', stress: true }, { text: 'ket', stress: false }, { text: 'ball', stress: false }],
          ipaUK: '/ˈbɑː.skɪt.bɔːl/', ipaUS: '/ˈbæs.kət.bɑːl/', vietRead: 'BA-xkịt-bôn',
          meaningVi: 'Môn bóng rổ', defEn: 'A game where you throw an orange ball into a high hoop.',
          collocationEn: 'play basketball', collocationVi: '(chơi bóng rổ)',
          exampleEn: 'They play basketball in the gym.', exampleVi: 'Các bạn ấy chơi bóng rổ trong phòng thể chất.',
          tip: 'Ghép <b>basket</b> (cái rổ) + <b>ball</b> (quả bóng) = Bóng rổ!',
          reactionText: '🏀 Bụp! Vào rổ rồi!',
          challenge: spellCh('basketball', 4, 7, ['e', 'a', 'i', 'o']),
          svg: svgScene('🏀', '#FFF7ED', '#EA580C', 'BASKETBALL', 'trig-bounce')
        },
        {
          id: 'g4-u9-football', word: 'football', pos: 'danh từ (n)', level: 'Lớp 4 · Unit 9',
          accentBorder: '#16a34a', artBg: 'linear-gradient(135deg,#f0fdf4,#bbf7d0)',
          syllables: [{ text: 'FOOT', stress: true }, { text: 'ball', stress: false }],
          ipaUK: '/ˈfʊt.bɔːl/', ipaUS: '/ˈfʊt.bɑːl/', vietRead: 'PHÚT-bôn',
          meaningVi: 'Môn bóng đá', defEn: 'A popular game played by kicking a ball with your feet.',
          collocationEn: 'play football', collocationVi: '(chơi bóng đá)',
          exampleEn: 'Let us play football in the playground.', exampleVi: 'Chúng mình cùng đá bóng ngoài sân chơi nhé.',
          tip: 'Ghép <b>foot</b> (bàn chân) + <b>ball</b> (bóng) = Bóng đá (Mỹ gọi là <i>soccer</i>).',
          reactionText: '⚽ VÀO!! Cú sút tuyệt đẹp!',
          challenge: spellCh('football', 1, 5, ['o', 'a', 'u', 'e']),
          svg: svgScene('⚽', '#F0FDF4', '#16A34A', 'FOOTBALL', 'trig-bounce')
        },
        {
          id: 'g4-u9-table-tennis', word: 'table tennis', pos: 'cụm danh từ (n)', level: 'Lớp 4 · Unit 9',
          accentBorder: '#db2777', artBg: 'linear-gradient(135deg,#fdf2f8,#fce7f3)',
          syllables: [{ text: 'TA', stress: true }, { text: 'ble', stress: false }, { text: 'TEN', stress: true }, { text: 'nis', stress: false }],
          ipaUK: '/ˈteɪ.bəl ˌten.ɪs/', ipaUS: '/ˈteɪ.bəl ˌten.ɪs/', vietRead: 'TÂY-bồ TEN-nít',
          meaningVi: 'Môn bóng bàn', defEn: 'A fast game played on a table with small paddles and a light ball.',
          collocationEn: 'play table tennis', collocationVi: '(chơi bóng bàn)',
          exampleEn: 'My dad loves playing table tennis.', exampleVi: 'Bố mình rất thích chơi bóng bàn.',
          tip: 'Nhớ <b>2 chữ n</b> trong <b>te<u>nn</u>is</b>!',
          reactionText: '🏓 Póc póc! Pha bóng siêu nhanh!',
          challenge: choiceCh('Từ "table tennis" là môn thể thao nào?', [['🔹 Bóng bàn', true], ['🔹 Bóng rổ', false], ['🔹 Bơi lội', false]]),
          svg: svgScene('🏓', '#FDF2F8', '#DB2777', 'TABLE TENNIS', 'trig-wiggle')
        }
      ]
    },

    // UNIT 10: OUR SUMMER HOLIDAYS
    {
      id: 'g4-u10-summer-holidays',
      title: 'Lớp 4 · Unit 10: Summer Holidays',
      subtitle: 'Kỳ nghỉ hè, biển xanh & miền quê (Global Success 4)',
      topicEmoji: '🏖️',
      level: 'Lớp 4 · Unit 10',
      accentColor: '#14b8a6',
      cards: [
        {
          id: 'g4-u10-summer', word: 'summer', pos: 'danh từ (n)', level: 'Lớp 4 · Unit 10',
          accentBorder: '#f59e0b', artBg: 'linear-gradient(135deg,#fffbeb,#fef08a)',
          syllables: [{ text: 'SUM', stress: true }, { text: 'mer', stress: false }],
          ipaUK: '/ˈsʌm.ər/', ipaUS: '/ˈsʌm.ɚ/', vietRead: 'XĂM-mơ',
          meaningVi: 'Mùa hè', defEn: 'The warmest season of the year when students have long holidays.',
          collocationEn: 'in the summer', collocationVi: '(vào mùa hè)',
          exampleEn: 'It is hot and sunny in the summer.', exampleVi: 'Trời nóng và nhiều nắng vào mùa hè.',
          tip: 'Nhớ <b>2 chữ m</b>: <b>su<u>mm</u>er</b>!',
          reactionText: '☀️ Mùa hè rực nắng đã về!',
          challenge: spellCh('summer', 2, 4, ['m', 'n', 'e', 'a']),
          svg: svgScene('☀️', '#FFFBEB', '#D97706', 'SUMMER', 'trig-glow')
        },
        {
          id: 'g4-u10-holiday', word: 'holiday', pos: 'danh từ (n)', level: 'Lớp 4 · Unit 10',
          accentBorder: '#0ea5e9', artBg: 'linear-gradient(135deg,#e0f2fe,#bae6fd)',
          syllables: [{ text: 'HOL', stress: true }, { text: 'i', stress: false }, { text: 'day', stress: false }],
          ipaUK: '/ˈhɒl.ə.deɪ/', ipaUS: '/ˈhɑː.lə.deɪ/', vietRead: 'HÓ-li-đây',
          meaningVi: 'Kỳ nghỉ, ngày lễ', defEn: 'A special time when you rest, travel, and do not go to school.',
          collocationEn: 'summer holiday', collocationVi: '(kỳ nghỉ hè)',
          exampleEn: 'Where were you on your summer holiday?', exampleVi: 'Bạn đã ở đâu vào kỳ nghỉ hè?',
          tip: 'Nhấn âm đầu <b>HOL</b>-i-day!',
          reactionText: '✈️ Xách ba lô đi nghỉ hè thôi!',
          challenge: spellCh('holiday', 1, 3, ['o', 'a', 'i', 'e']),
          svg: svgScene('✈️', '#E0F2FE', '#0284C7', 'HOLIDAY', 'trig-fly')
        },
        {
          id: 'g4-u10-beach', word: 'beach', pos: 'danh từ (n)', level: 'Lớp 4 · Unit 10',
          accentBorder: '#06b6d4', artBg: 'linear-gradient(135deg,#ecfeff,#a5f3fc)',
          syllables: [{ text: 'BEACH', stress: true }],
          ipaUK: '/biːtʃ/', ipaUS: '/biːtʃ/', vietRead: 'BI-ch (kéo dài)',
          meaningVi: 'Bãi biển', defEn: 'An area of sand or small stones next to the sea.',
          collocationEn: 'on the beach', collocationVi: '(trên bãi biển)',
          exampleEn: 'I was on the beach with my family.', exampleVi: 'Mình đã ở bãi biển cùng gia đình.',
          tip: 'Đọc kéo dài âm <b>/iː/</b> và bật âm <b>ch</b> ở cuối: <b>biːtʃ</b>!',
          reactionText: '🏖️ Sóng vỗ rì rào trên bãi cát vàng!',
          challenge: choiceCh('Giới từ đúng khi nói "trên bãi biển"?', [['🔹 on the beach', true], ['🔹 in beach', false], ['🔹 under the beach', false]]),
          svg: svgScene('🏖️', '#ECFEFF', '#0891B2', 'BEACH', 'trig-zoom')
        },
        {
          id: 'g4-u10-countryside', word: 'countryside', pos: 'danh từ (n)', level: 'Lớp 4 · Unit 10',
          accentBorder: '#16a34a', artBg: 'linear-gradient(135deg,#f0fdf4,#bbf7d0)',
          syllables: [{ text: 'COUN', stress: true }, { text: 'try', stress: false }, { text: 'side', stress: false }],
          ipaUK: '/ˈkʌn.tri.saɪd/', ipaUS: '/ˈkʌn.tri.saɪd/', vietRead: 'CĂN-tri-xai',
          meaningVi: 'Vùng nông thôn, miền quê', defEn: 'Quiet green land with farms and villages outside the city.',
          collocationEn: 'in the countryside', collocationVi: '(ở miền quê)',
          exampleEn: 'We were in the countryside last weekend.', exampleVi: 'Chúng mình đã ở miền quê cuối tuần trước.',
          tip: 'Âm <b>ou</b> đọc ngắn là <b>/ʌ/</b> (CĂN). Luôn đi với <b>in the</b>!',
          reactionText: '🏡 Miền quê xanh mát thật bình yên!',
          challenge: choiceCh('Giới từ nào đi đúng với "the countryside"?', [['🔹 in the countryside', true], ['🔹 at countryside', false], ['🔹 on countryside', false]]),
          svg: svgScene('🏡', '#F0FDF4', '#16A34A', 'COUNTRYSIDE', 'trig-zoom')
        },
        {
          id: 'g4-u10-mountain', word: 'mountain', pos: 'danh từ (n)', level: 'Lớp 4 · Unit 10',
          accentBorder: '#64748b', artBg: 'linear-gradient(135deg,#f1f5f9,#e2e8f0)',
          syllables: [{ text: 'MOUN', stress: true }, { text: 'tain', stress: false }],
          ipaUK: '/ˈmaʊn.tən/', ipaUS: '/ˈmaʊn.tən/', vietRead: 'MAO-tần',
          meaningVi: 'Ngọn núi', defEn: 'A very high hill, often with rocks or snow at the top.',
          collocationEn: 'in the mountains', collocationVi: '(ở vùng núi)',
          exampleEn: 'They were in the mountains yesterday.', exampleVi: 'Hôm qua họ đã ở trên vùng núi.',
          tip: 'Nhấn mạnh âm đầu <b>MOUN</b>-tain (âm <b>/aʊ/</b>)!',
          reactionText: '⛰️ Không khí trên đỉnh núi thật mát lành!',
          challenge: spellCh('mountain', 1, 5, ['o', 'u', 'a', 'i']),
          svg: svgScene('⛰️', '#F1F5F9', '#475569', 'MOUNTAIN', 'trig-zoom')
        }
      ]
    }
  ];

  App.BuiltInDecks = (App.BuiltInDecks || []).concat(term1Decks);
})(window.LuyenTuKids);
