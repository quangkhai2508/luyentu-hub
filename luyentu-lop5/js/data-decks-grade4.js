// ============================================================================
// data-decks-grade4.js — 4 Built-In Grade 4 Global Success Flashcard Decks
//   Extracted from SGK Tiếng Anh 4 Global Success (Units 1–20, Term 1 & Term 2)
//   Follows lam-flashcard skill: interactive SVG + UK/US IPA + vietRead + SRS
// ============================================================================
window.LuyenTuKids = window.LuyenTuKids || {};

(function (App) {
  const grade4Decks = [
    // ========================================================================
    // GRADE 4 — DECK 1: Units 1–3 (Friends, Time & Daily Routine)
    // ========================================================================
    {
      id: 'grade4-friends-routine',
      title: 'Lớp 4 · Unit 1–3: Bạn Bè & Giờ Giấc',
      subtitle: 'Từ vựng trọng tâm Tiếng Anh 4 Global Success (My Friends, Daily Routines & My Week)',
      topicEmoji: '⏰',
      level: 'Global Success 4 · Unit 1–3',
      accentColor: '#f59e0b',
      cards: [
        {
          id: 'g4-friendly',
          word: 'friendly',
          pos: 'tính từ (adj)',
          level: 'Global Success 4 · Unit 1',
          accentBorder: '#f59e0b',
          artBg: 'linear-gradient(135deg, #fffbeb 0%, #fef3c7 100%)',
          syllables: [{ text: 'FRIEND', stress: true }, { text: 'ly', stress: false }],
          ipaUK: '/ˈfrend.li/',
          ipaUS: '/ˈfrend.li/',
          vietRead: 'PHREN-li',
          meaningVi: 'Thân thiện, dễ mến',
          defEn: 'Kind and pleasant to other people; easy to make friends with.',
          collocationEn: 'friendly classmates',
          collocationVi: '(những bạn cùng lớp thân thiện)',
          exampleEn: 'My new friend from Australia is very kind and friendly.',
          exampleVi: 'Người bạn mới đến từ nước Úc của mình rất tốt bụng và thân thiện.',
          tip: 'Dù có đuôi <b>-ly</b> nhưng <b>friendly</b> là <b>tính từ</b> (không phải trạng từ)! Nhớ ghép từ: <b>friend</b> (bạn) + <b>-ly</b> = thân thiện.',
          reactionText: '🤝 Chào bạn mới! Nụ cười thật thân thiện!',
          challenge: {
            type: 'spell',
            prompt: 'Điền 2 chữ cái còn thiếu để hoàn thiện từ:',
            template: ['f', 'r', null, 'e', 'n', null, 'l', 'y'],
            answers: ['i', 'd'],
            choices: ['i', 'e', 'd', 't']
          },
          svg: `<svg viewBox="0 0 220 175" class="w-full h-full" role="img" aria-label="Thân thiện"><rect x="6" y="6" width="208" height="163" rx="18" fill="#FFFBEB"/><g class="trig-bounce"><circle cx="80" cy="86" r="24" fill="#FDE68A" stroke="#F59E0B" stroke-width="3"/><circle cx="72" cy="82" r="2.8" fill="#1E293B"/><circle cx="88" cy="82" r="2.8" fill="#1E293B"/><path d="M72 93 Q80 100 88 93" stroke="#1E293B" stroke-width="2.5" fill="none" stroke-linecap="round"/><circle cx="140" cy="86" r="24" fill="#BFDBFE" stroke="#3B82F6" stroke-width="3"/><circle cx="132" cy="82" r="2.8" fill="#1E293B"/><circle cx="148" cy="82" r="2.8" fill="#1E293B"/><path d="M132 93 Q140 100 148 93" stroke="#1E293B" stroke-width="2.5" fill="none" stroke-linecap="round"/></g><g class="trig-sparkle" opacity="0"><text x="98" y="54" font-size="22">💖</text><text x="46" y="56" font-size="16">✨</text><text x="158" y="56" font-size="16">✨</text></g><text x="110" y="146" text-anchor="middle" font-size="13" font-weight="800" fill="#B45309" font-family="sans-serif">HELLO FRIEND!</text></svg>`
        },
        {
          id: 'g4-australia',
          word: 'Australia',
          pos: 'danh từ riêng (n)',
          level: 'Global Success 4 · Unit 1',
          accentBorder: '#0284c7',
          artBg: 'linear-gradient(135deg, #e0f2fe 0%, #bae6fd 100%)',
          syllables: [{ text: 'Aus', stress: false }, { text: 'TRA', stress: true }, { text: 'lia', stress: false }],
          ipaUK: '/ɒˈstreɪ.li.ə/',
          ipaUS: '/ɑːˈstreɪl.jə/',
          vietRead: 'ó-XTRÂY-li-ơ',
          meaningVi: 'Nước Úc',
          defEn: 'A large country famous for kangaroos, koalas, and sunny beaches.',
          collocationEn: "I'm from Australia.",
          collocationVi: '(Mình đến từ nước Úc.)',
          exampleEn: 'Where are you from? — I am from Australia.',
          exampleVi: 'Bạn đến từ đâu? — Mình đến từ nước Úc.',
          tip: 'Tên quốc gia LUÔN viết hoa chữ cái đầu: <b>A</b>ustralia! Nhớ nhấn mạnh âm giữa: Aus-<b>TRA</b>-lia (âm <b>/eɪ/</b>).',
          reactionText: '🦘 Xin chào nước Úc xứ sở chuột túi!',
          challenge: {
            type: 'choice',
            prompt: 'Từ nào viết đúng chính tả tên "nước Úc"?',
            options: [
              { label: '🌏 Australia', correct: true },
              { label: '🌏 Austrelia', correct: false },
              { label: '🌏 Autralia', correct: false }
            ]
          },
          svg: `<svg viewBox="0 0 220 175" class="w-full h-full" role="img" aria-label="Nước Úc"><rect x="6" y="6" width="208" height="163" rx="18" fill="#E0F2FE"/><circle cx="176" cy="40" r="16" fill="#FACC15" class="anim-twinkle"/><g class="trig-zoom"><ellipse cx="110" cy="96" rx="60" ry="38" fill="#34D399" stroke="#059669" stroke-width="3"/><text x="110" y="102" text-anchor="middle" font-size="14" font-weight="900" fill="#064E3B" font-family="sans-serif">AUSTRALIA</text></g><g class="trig-bounce"><text x="48" y="62" font-size="22">🦘</text><text x="150" y="138" font-size="20">🐨</text></g></svg>`
        },
        {
          id: 'g4-get-up',
          word: 'get up',
          pos: 'cụm động từ (phr.v)',
          level: 'Global Success 4 · Unit 2',
          accentBorder: '#f97316',
          artBg: 'linear-gradient(135deg, #fff7ed 0%, #fed7aa 100%)',
          syllables: [{ text: 'get', stress: false }, { text: 'UP', stress: true }],
          ipaUK: '/ɡet ˈʌp/',
          ipaUS: '/ɡet ˈʌp/',
          vietRead: 'gét-ẮP',
          meaningVi: 'Thức dậy (ra khỏi giường)',
          defEn: 'To wake up and get out of bed in the morning.',
          collocationEn: 'get up at six o’clock',
          collocationVi: '(thức dậy lúc 6 giờ đúng)',
          exampleEn: 'What time do you get up? — I get up at six o’clock.',
          exampleVi: 'Bạn thức dậy lúc mấy giờ? — Mình thức dậy lúc 6 giờ đúng.',
          tip: 'Mẹo đọc nối âm tự nhiên: <b>get</b> + <b>up</b> nối liền nghe như <i>ge-TẮP</i>! Nhớ phân biệt: <b>wake up</b> (mở mắt) → <b>get up</b> (ra khỏi giường).',
          reactionText: '⏰ Reng reng! 6 giờ rồi, dậy thôi nào!',
          challenge: {
            type: 'choice',
            prompt: 'Khi muốn hỏi "Bạn thức dậy lúc mấy giờ?", câu nào đúng?',
            options: [
              { label: '🔹 What time do you get up?', correct: true },
              { label: '🔹 What time do you go to bed?', correct: false },
              { label: '🔹 What day is it today?', correct: false }
            ]
          },
          svg: `<svg viewBox="0 0 220 175" class="w-full h-full" role="img" aria-label="Thức dậy"><rect x="6" y="6" width="208" height="163" rx="18" fill="#FFF7ED"/><g class="trig-wiggle"><circle cx="110" cy="92" r="44" fill="#FFFFFF" stroke="#EA580C" stroke-width="6"/><circle cx="76" cy="52" r="13" fill="#F97316"/><circle cx="144" cy="52" r="13" fill="#F97316"/><line x1="110" y1="92" x2="110" y2="62" stroke="#0F172A" stroke-width="4.5" stroke-linecap="round"/><line x1="110" y1="92" x2="110" y2="116" stroke="#DC2626" stroke-width="4" stroke-linecap="round"/><circle cx="110" cy="92" r="5" fill="#0F172A"/></g><g class="trig-sparkle" opacity="0"><text x="40" y="64" font-size="16">☀️</text><text x="164" y="64" font-size="16">🔔</text></g><text x="110" y="156" text-anchor="middle" font-size="13" font-weight="800" fill="#C2410C" font-family="sans-serif">6:00 AM</text></svg>`
        },
        {
          id: 'g4-breakfast',
          word: 'breakfast',
          pos: 'danh từ (n)',
          level: 'Global Success 4 · Unit 2',
          accentBorder: '#ec4899',
          artBg: 'linear-gradient(135deg, #fdf2f8 0%, #fce7f3 100%)',
          syllables: [{ text: 'BREAK', stress: true }, { text: 'fast', stress: false }],
          ipaUK: '/ˈbrek.fəst/',
          ipaUS: '/ˈbrek.fəst/',
          vietRead: 'BRÉC-phớt',
          meaningVi: 'Bữa ăn sáng',
          defEn: 'The first meal of the day that you eat in the morning.',
          collocationEn: 'have breakfast',
          collocationVi: '(ăn sáng)',
          exampleEn: 'I have breakfast at six thirty before going to school.',
          exampleVi: 'Mình ăn sáng lúc 6 giờ rưỡi trước khi đi học.',
          tip: 'Cẩn thận bẫy phát âm! Phần đầu viết là <b>break</b> nhưng KHÔNG đọc là "brây-k" mà đọc ngắn là <b>BRÉC</b> (<b>/brek/</b>) — <b>BRÉC-phớt</b>!',
          reactionText: '🥞 Bữa sáng thơm ngon nạp năng lượng cả ngày!',
          challenge: {
            type: 'spell',
            prompt: 'Điền 2 chữ cái còn thiếu trong từ "breakfast":',
            template: ['b', 'r', null, 'a', 'k', 'f', null, 's', 't'],
            answers: ['e', 'a'],
            choices: ['e', 'a', 'i', 'o']
          },
          svg: `<svg viewBox="0 0 220 175" class="w-full h-full" role="img" aria-label="Bữa sáng"><rect x="6" y="6" width="208" height="163" rx="18" fill="#FDF2F8"/><g class="trig-zoom"><ellipse cx="110" cy="112" rx="68" ry="28" fill="#FFFFFF" stroke="#EC4899" stroke-width="4"/><ellipse cx="110" cy="108" rx="48" ry="18" fill="#FDE047"/><circle cx="110" cy="106" r="14" fill="#F97316"/><rect x="52" y="48" width="24" height="44" rx="5" fill="#FBBF24"/><rect x="148" y="46" width="22" height="42" rx="4" fill="#BAE6FD" stroke="#0284C7" stroke-width="2.5"/></g><g class="trig-sparkle" opacity="0"><text x="98" y="44" font-size="18">✨</text></g></svg>`
        },
        {
          id: 'g4-wednesday',
          word: 'Wednesday',
          pos: 'danh từ (n)',
          level: 'Global Success 4 · Unit 3',
          accentBorder: '#6366f1',
          artBg: 'linear-gradient(135deg, #eef2ff 0%, #e0e7ff 100%)',
          syllables: [{ text: 'WEDS', stress: true }, { text: 'day', stress: false }],
          ipaUK: '/ˈwenz.deɪ/',
          ipaUS: '/ˈwenz.deɪ/',
          vietRead: 'WEN-zđây',
          meaningVi: 'Thứ Tư',
          defEn: 'The day of the week between Tuesday and Thursday.',
          collocationEn: 'on Wednesday',
          collocationVi: '(vào thứ Tư)',
          exampleEn: 'What day is it today? — It is Wednesday.',
          exampleVi: 'Hôm nay là thứ mấy? — Hôm nay là thứ Tư.',
          tip: 'Siêu bẫy chính tả lớp 4! Viết đủ <b>Wed-nes-day</b> nhưng chữ <b>d</b> đầu tiên là <b>ÂM CÂM</b>! Chỉ đọc 2 nhịp: <b>WEN-zđây</b>!',
          reactionText: '📅 Đã đánh dấu lịch học thứ Tư!',
          challenge: {
            type: 'spell',
            prompt: 'Nhớ âm câm "d"! Điền 2 chữ cái còn thiếu:',
            template: ['W', 'e', null, 'n', 'e', null, 'd', 'a', 'y'],
            answers: ['d', 's'],
            choices: ['d', 't', 's', 'z']
          },
          svg: `<svg viewBox="0 0 220 175" class="w-full h-full" role="img" aria-label="Thứ Tư"><rect x="6" y="6" width="208" height="163" rx="18" fill="#EEF2FF"/><g class="trig-bounce"><rect x="46" y="34" width="128" height="112" rx="14" fill="#FFFFFF" stroke="#6366F1" stroke-width="4"/><rect x="46" y="34" width="128" height="32" rx="10" fill="#6366F1"/><text x="110" y="55" text-anchor="middle" font-size="13" font-weight="900" fill="#FFFFFF" font-family="sans-serif">WEDNESDAY</text><text x="110" y="114" text-anchor="middle" font-size="38" font-weight="900" fill="#312E81" font-family="sans-serif">4</text></g></svg>`
        },
        {
          id: 'g4-thursday',
          word: 'Thursday',
          pos: 'danh từ (n)',
          level: 'Global Success 4 · Unit 3',
          accentBorder: '#8b5cf6',
          artBg: 'linear-gradient(135deg, #f5f3ff 0%, #ede9fe 100%)',
          syllables: [{ text: 'THURS', stress: true }, { text: 'day', stress: false }],
          ipaUK: '/ˈθɜːz.deɪ/',
          ipaUS: '/ˈθɝːz.deɪ/',
          vietRead: 'THƠ-zđây',
          meaningVi: 'Thứ Năm',
          defEn: 'The day of the week between Wednesday and Friday.',
          collocationEn: 'on Thursday morning',
          collocationVi: '(vào sáng thứ Năm)',
          exampleEn: 'I study English on Thursday morning.',
          exampleVi: 'Mình học tiếng Anh vào sáng thứ Năm.',
          tip: 'Đừng nhầm <b>Tuesday</b> (Thứ Ba - /ˈtjuːz.deɪ/) với <b>Thursday</b> (Thứ Năm - /ˈθɜːz.deɪ/) nhé! Chữ <b>th</b> đặt nhẹ đầu lưỡi giữa hai răng.',
          reactionText: '📆 Thứ Năm tràn đầy năng lượng học tập!',
          challenge: {
            type: 'choice',
            prompt: 'Ngày nào là "Thứ Năm" trong tiếng Anh?',
            options: [
              { label: '🔹 Tuesday', correct: false },
              { label: '🔹 Thursday', correct: true },
              { label: '🔹 Sunday', correct: false }
            ]
          },
          svg: `<svg viewBox="0 0 220 175" class="w-full h-full" role="img" aria-label="Thứ Năm"><rect x="6" y="6" width="208" height="163" rx="18" fill="#F5F3FF"/><g class="trig-bounce"><rect x="46" y="34" width="128" height="112" rx="14" fill="#FFFFFF" stroke="#8B5CF6" stroke-width="4"/><rect x="46" y="34" width="128" height="32" rx="10" fill="#8B5CF6"/><text x="110" y="55" text-anchor="middle" font-size="13" font-weight="900" fill="#FFFFFF" font-family="sans-serif">THURSDAY</text><text x="110" y="114" text-anchor="middle" font-size="38" font-weight="900" fill="#4C1D95" font-family="sans-serif">5</text></g></svg>`
        }
      ]
    },

    // ========================================================================
    // GRADE 4 — DECK 2: Units 4–6 (Birthday, Abilities & School Facilities)
    // ========================================================================
    {
      id: 'grade4-school-abilities',
      title: 'Lớp 4 · Unit 4–6: Sinh Nhật, Năng Khiếu & Trường Học',
      subtitle: 'Từ vựng trọng tâm Tiếng Anh 4 Global Success (Birthday, Things We Can Do & School)',
      topicEmoji: '🎂',
      level: 'Global Success 4 · Unit 4–6',
      accentColor: '#ec4899',
      cards: [
        {
          id: 'g4-birthday',
          word: 'birthday',
          pos: 'danh từ (n)',
          level: 'Global Success 4 · Unit 4',
          accentBorder: '#ec4899',
          artBg: 'linear-gradient(135deg, #fdf2f8 0%, #fbcfe8 100%)',
          syllables: [{ text: 'BIRTH', stress: true }, { text: 'day', stress: false }],
          ipaUK: '/ˈbɜːθ.deɪ/',
          ipaUS: '/ˈbɝːθ.deɪ/',
          vietRead: 'BỚT-đây',
          meaningVi: 'Ngày sinh nhật',
          defEn: 'The special day each year when someone was born.',
          collocationEn: 'birthday party',
          collocationVi: '(bữa tiệc sinh nhật)',
          exampleEn: 'When is your birthday? — It is in April.',
          exampleVi: 'Sinh nhật bạn khi nào? — Vào tháng Tư.',
          tip: 'Ghép 2 từ: <b>birth</b> (sự ra đời) + <b>day</b> (ngày) = Ngày sinh nhật! Nhớ thổi hơi nhẹ âm <b>th</b> ở giữa từ.',
          reactionText: '🎂 Chúc mừng sinh nhật thật vui vẻ!',
          challenge: {
            type: 'spell',
            prompt: 'Điền 2 chữ cái còn thiếu trong từ "birthday":',
            template: ['b', null, 'r', 't', null, 'd', 'a', 'y'],
            answers: ['i', 'h'],
            choices: ['i', 'e', 'h', 'k']
          },
          svg: `<svg viewBox="0 0 220 175" class="w-full h-full" role="img" aria-label="Sinh nhật"><rect x="6" y="6" width="208" height="163" rx="18" fill="#FDF2F8"/><g class="trig-bounce"><rect x="58" y="88" width="104" height="54" rx="10" fill="#F472B6"/><rect x="58" y="88" width="104" height="16" rx="8" fill="#FFFFFF"/><rect x="82" y="60" width="8" height="28" rx="3" fill="#38BDF8"/><rect x="106" y="54" width="8" height="34" rx="3" fill="#FACC15"/><rect x="130" y="60" width="8" height="28" rx="3" fill="#34D399"/><circle cx="86" cy="54" r="5" fill="#F97316" class="anim-flame"/><circle cx="110" cy="48" r="5" fill="#F97316" class="anim-flame"/><circle cx="134" cy="54" r="5" fill="#F97316" class="anim-flame"/></g><g class="trig-sparkle" opacity="0"><text x="40" y="56" font-size="18">🎉</text><text x="164" y="56" font-size="18">🎈</text></g></svg>`
        },
        {
          id: 'g4-february',
          word: 'February',
          pos: 'danh từ (n)',
          level: 'Global Success 4 · Unit 4',
          accentBorder: '#db2777',
          artBg: 'linear-gradient(135deg, #fff1f2 0%, #ffe4e6 100%)',
          syllables: [{ text: 'FEB', stress: true }, { text: 'ru', stress: false }, { text: 'a', stress: false }, { text: 'ry', stress: false }],
          ipaUK: '/ˈfeb.ru.ər.i/',
          ipaUS: '/ˈfeb.ju.er.i/',
          vietRead: 'PHÉP-ru-ơ-ri',
          meaningVi: 'Tháng Hai',
          defEn: 'The second month of the year, after January and before March.',
          collocationEn: 'in February',
          collocationVi: '(vào tháng Hai)',
          exampleEn: 'My birthday is in February.',
          exampleVi: 'Sinh nhật của mình vào tháng Hai.',
          tip: 'Mẹo chính tả: rất nhiều bạn quên chữ <b>r</b> đầu tiên! Hãy nhớ đọc nhẩm trong đầu là <b>Feb-RU-a-ry</b> để viết không bao giờ sai!',
          reactionText: '📅 Tháng 2 mùa xuân hoa nở!',
          challenge: {
            type: 'choice',
            prompt: 'Chữ cái nào thường bị quên nhất trong từ "February"?',
            options: [
              { label: '🔹 Chữ r đầu tiên (Feb-r-uary)', correct: true },
              { label: '🔹 Chữ a cuối cùng', correct: false },
              { label: '🔹 Chữ y cuối cùng', correct: false }
            ]
          },
          svg: `<svg viewBox="0 0 220 175" class="w-full h-full" role="img" aria-label="Tháng Hai"><rect x="6" y="6" width="208" height="163" rx="18" fill="#FFF1F2"/><g class="trig-zoom"><rect x="46" y="34" width="128" height="112" rx="14" fill="#FFFFFF" stroke="#DB2777" stroke-width="4"/><rect x="46" y="34" width="128" height="32" rx="10" fill="#DB2777"/><text x="110" y="55" text-anchor="middle" font-size="13" font-weight="900" fill="#FFFFFF" font-family="sans-serif">FEBRUARY</text><text x="110" y="114" text-anchor="middle" font-size="38" font-weight="900" fill="#9D174D" font-family="sans-serif">02</text></g></svg>`
        },
        {
          id: 'g4-draw',
          word: 'draw',
          pos: 'động từ (v)',
          level: 'Global Success 4 · Unit 5',
          accentBorder: '#a855f7',
          artBg: 'linear-gradient(135deg, #faf5ff 0%, #e9d5ff 100%)',
          syllables: [{ text: 'DRAW', stress: true }],
          ipaUK: '/drɔː/',
          ipaUS: '/drɔː/',
          vietRead: 'ĐRO (tròn môi)',
          meaningVi: 'Vẽ (bằng bút chì, bút màu)',
          defEn: 'To make pictures using a pencil, pen, or crayon.',
          collocationEn: 'draw a picture',
          collocationVi: '(vẽ một bức tranh)',
          exampleEn: 'What can you do? — I can draw a cute cat.',
          exampleVi: 'Bạn có thể làm gì? — Mình có thể vẽ một chú mèo dễ thương.',
          tip: 'Âm <b>aw</b> đọc tròn môi kéo dài thành <b>/ɔː/</b>! Phân biệt: <b>draw</b> (vẽ nét) còn <b>paint</b> (tô màu bằng cọ sơn).',
          reactionText: '🎨 Bức tranh rực rỡ đang hiện ra!',
          challenge: {
            type: 'choice',
            prompt: 'Cụm từ nào đúng nghĩa "vẽ một bức tranh"?',
            options: [
              { label: '🔹 draw a picture', correct: true },
              { label: '🔹 cook a picture', correct: false },
              { label: '🔹 swim a picture', correct: false }
            ]
          },
          svg: `<svg viewBox="0 0 220 175" class="w-full h-full" role="img" aria-label="Vẽ tranh"><rect x="6" y="6" width="208" height="163" rx="18" fill="#FAF5FF"/><rect x="34" y="34" width="134" height="106" rx="12" fill="#FFFFFF" stroke="#C084FC" stroke-width="3"/><path d="M52 118 Q84 74 114 102 T154 80" stroke="#A855F7" stroke-width="5" fill="none" stroke-linecap="round"/><g class="trig-wiggle"><polygon points="154,84 186,42 198,52 166,94" fill="#FACC15"/><polygon points="154,84 148,98 166,94" fill="#FDE68A"/><polygon points="148,98 152,90 156,95" fill="#1E293B"/></g></svg>`
        },
        {
          id: 'g4-library',
          word: 'library',
          pos: 'danh từ (n)',
          level: 'Global Success 4 · Unit 6',
          accentBorder: '#3b82f6',
          artBg: 'linear-gradient(135deg, #eff6ff 0%, #dbeafe 100%)',
          syllables: [{ text: 'LI', stress: true }, { text: 'bra', stress: false }, { text: 'ry', stress: false }],
          ipaUK: '/ˈlaɪ.brər.i/',
          ipaUS: '/ˈlaɪ.brer.i/',
          vietRead: 'LAI-brơ-ri',
          meaningVi: 'Thư viện',
          defEn: 'A room or building full of books that you can read or borrow.',
          collocationEn: 'school library',
          collocationVi: '(thư viện trường học)',
          exampleEn: 'There is a big library at our school.',
          exampleVi: 'Ở trường mình có một thư viện lớn.',
          tip: 'Mẹo phát âm: âm đầu đọc là <b>LAI</b> (không đọc "li"), và nhớ có chữ <b>r</b> ở giữa: <b>lib-R-ary</b>!',
          reactionText: '📚 Suỵt! Mở sách đọc thật say mê nào!',
          challenge: {
            type: 'spell',
            prompt: 'Điền 2 chữ cái còn thiếu trong từ "library":',
            template: ['l', null, 'b', 'r', null, 'r', 'y'],
            answers: ['i', 'a'],
            choices: ['i', 'e', 'a', 'o']
          },
          svg: `<svg viewBox="0 0 220 175" class="w-full h-full" role="img" aria-label="Thư viện"><rect x="6" y="6" width="208" height="163" rx="18" fill="#EFF6FF"/><g class="trig-zoom"><rect x="42" y="34" width="136" height="112" rx="10" fill="#1D4ED8"/><rect x="54" y="48" width="112" height="36" rx="4" fill="#DBEAFE"/><rect x="54" y="96" width="112" height="36" rx="4" fill="#DBEAFE"/><rect x="62" y="54" width="14" height="30" fill="#EF4444"/><rect x="80" y="58" width="14" height="26" fill="#F59E0B"/><rect x="98" y="52" width="16" height="32" fill="#10B981"/><rect x="118" y="56" width="14" height="28" fill="#8B5CF6"/><rect x="62" y="102" width="18" height="30" fill="#0EA5E9"/><rect x="84" y="106" width="14" height="26" fill="#EC4899"/><rect x="102" y="100" width="16" height="32" fill="#F97316"/></g></svg>`
        },
        {
          id: 'g4-playground',
          word: 'playground',
          pos: 'danh từ (n)',
          level: 'Global Success 4 · Unit 6',
          accentBorder: '#10b981',
          artBg: 'linear-gradient(135deg, #ecfdf5 0%, #a7f3d0 100%)',
          syllables: [{ text: 'PLAY', stress: true }, { text: 'ground', stress: false }],
          ipaUK: '/ˈpleɪ.ɡraʊnd/',
          ipaUS: '/ˈpleɪ.ɡraʊnd/',
          vietRead: 'PLÂY-graun-đ',
          meaningVi: 'Sân chơi (ở trường học, công viên)',
          defEn: 'An outdoor area where children play games and run around.',
          collocationEn: 'in the playground',
          collocationVi: '(ở ngoài sân chơi)',
          exampleEn: 'The children are playing happily in the playground.',
          exampleVi: 'Các bạn nhỏ đang vui đùa rộn ràng ngoài sân chơi.',
          tip: 'Ghép 2 từ siêu dễ: <b>play</b> (chơi) + <b>ground</b> (mặt đất/sân) = Sân chơi! Nhớ nhấn mạnh âm đầu <b>PLAY</b>.',
          reactionText: '🛝 Giờ ra chơi rồi! Ra sân chơi thôi!',
          challenge: {
            type: 'choice',
            prompt: 'Từ "playground" được ghép từ 2 từ nào?',
            options: [
              { label: '🔹 play + ground', correct: true },
              { label: '🔹 book + ground', correct: false },
              { label: '🔹 play + room', correct: false }
            ]
          },
          svg: `<svg viewBox="0 0 220 175" class="w-full h-full" role="img" aria-label="Sân chơi"><rect x="6" y="6" width="208" height="163" rx="18" fill="#ECFDF5"/><circle cx="176" cy="36" r="16" fill="#FDE047" class="anim-twinkle"/><rect x="12" y="132" width="196" height="32" rx="10" fill="#34D399"/><g class="trig-bounce"><rect x="52" y="68" width="12" height="66" fill="#B45309"/><rect x="52" y="68" width="44" height="12" fill="#F59E0B"/><path d="M90 74 L148 134" stroke="#EF4444" stroke-width="10" stroke-linecap="round"/><circle cx="170" cy="118" r="14" fill="#3B82F6"/></g></svg>`
        },
        {
          id: 'g4-computer-room',
          word: 'computer room',
          pos: 'cụm danh từ (n)',
          level: 'Global Success 4 · Unit 6',
          accentBorder: '#0ea5e9',
          artBg: 'linear-gradient(135deg, #f0f9ff 0%, #bae6fd 100%)',
          syllables: [{ text: 'com', stress: false }, { text: 'PU', stress: true }, { text: 'ter', stress: false }, { text: 'ROOM', stress: true }],
          ipaUK: '/kəmˈpjuː.tə ruːm/',
          ipaUS: '/kəmˈpjuː.t̬ɚ ruːm/',
          vietRead: 'cơm-PIU-tơ rum',
          meaningVi: 'Phòng máy tính / phòng tin học',
          defEn: 'A room at school where students learn to use computers.',
          collocationEn: 'in the computer room',
          collocationVi: '(trong phòng máy tính)',
          exampleEn: 'How many computer rooms are there at your school? — Two.',
          exampleVi: 'Trường bạn có bao nhiêu phòng máy tính? — Có hai phòng.',
          tip: 'Âm <b>u</b> trong <b>computer</b> đọc là <b>/juː/</b> (PIU), không đọc "pu"! Số nhiều thêm <b>s</b> ở từ sau: <i>computer room<b>s</b></i>.',
          reactionText: '💻 Bật máy lên học Tin học thật thích!',
          challenge: {
            type: 'choice',
            prompt: 'Khi nói "hai phòng máy tính", dạng số nhiều nào đúng?',
            options: [
              { label: '🔹 two computer rooms', correct: true },
              { label: '🔹 two computers room', correct: false },
              { label: '🔹 two computer room', correct: false }
            ]
          },
          svg: `<svg viewBox="0 0 220 175" class="w-full h-full" role="img" aria-label="Phòng máy tính"><rect x="6" y="6" width="208" height="163" rx="18" fill="#F0F9FF"/><g class="trig-glow"><rect x="46" y="38" width="128" height="80" rx="10" fill="#1E293B"/><rect x="56" y="48" width="108" height="60" rx="5" fill="#38BDF8"/><text x="110" y="84" text-anchor="middle" font-size="18" font-weight="900" fill="#0F172A" font-family="sans-serif">&lt;/&gt;</text></g><rect x="96" y="118" width="28" height="14" fill="#64748B"/><rect x="74" y="132" width="72" height="10" rx="4" fill="#475569"/></svg>`
        }
      ]
    },

    // ========================================================================
    // GRADE 4 — DECK 3: Units 7–10 (Subjects, Sports Day & Summer Holiday)
    // ========================================================================
    {
      id: 'grade4-subjects-sports',
      title: 'Lớp 4 · Unit 7–10: Môn Học, Thể Thao & Nghỉ Hè',
      subtitle: 'Từ vựng trọng tâm Tiếng Anh 4 Global Success (Timetables, Subjects, Sports Day & Holiday)',
      topicEmoji: '🏸',
      level: 'Global Success 4 · Unit 7–10',
      accentColor: '#0ea5e9',
      cards: [
        {
          id: 'g4-timetable',
          word: 'timetable',
          pos: 'danh từ (n)',
          level: 'Global Success 4 · Unit 7',
          accentBorder: '#0284c7',
          artBg: 'linear-gradient(135deg, #e0f2fe 0%, #bae6fd 100%)',
          syllables: [{ text: 'TIME', stress: true }, { text: 'ta', stress: false }, { text: 'ble', stress: false }],
          ipaUK: '/ˈtaɪm.teɪ.bəl/',
          ipaUS: '/ˈtaɪm.teɪ.bəl/',
          vietRead: 'THAI-m-tây-bồ',
          meaningVi: 'Thời khóa biểu',
          defEn: 'A chart that shows the times and days of lessons at school.',
          collocationEn: 'check the timetable',
          collocationVi: '(xem thời khóa biểu)',
          exampleEn: 'Let me check my timetable to see when I have English.',
          exampleVi: 'Để mình xem thời khóa biểu khi nào mình có môn Tiếng Anh nhé.',
          tip: 'Ghép 2 từ: <b>time</b> (thời gian) + <b>table</b> (bảng) = Bảng giờ học / Thời khóa biểu!',
          reactionText: '🗓️ Xếp sách vở đúng theo thời khóa biểu!',
          challenge: {
            type: 'spell',
            prompt: 'Điền 2 chữ cái còn thiếu trong từ "timetable":',
            template: ['t', null, 'm', 'e', 't', null, 'b', 'l', 'e'],
            answers: ['i', 'a'],
            choices: ['i', 'a', 'e', 'o']
          },
          svg: `<svg viewBox="0 0 220 175" class="w-full h-full" role="img" aria-label="Thời khóa biểu"><rect x="6" y="6" width="208" height="163" rx="18" fill="#E0F2FE"/><g class="trig-zoom"><rect x="34" y="34" width="152" height="108" rx="12" fill="#FFFFFF" stroke="#0284C7" stroke-width="4"/><rect x="34" y="34" width="152" height="28" rx="8" fill="#0284C7"/><text x="110" y="53" text-anchor="middle" font-size="13" font-weight="900" fill="#FFFFFF" font-family="sans-serif">TIMETABLE</text><rect x="48" y="74" width="38" height="22" rx="4" fill="#FDE047"/><rect x="92" y="74" width="38" height="22" rx="4" fill="#86EFAC"/><rect x="136" y="74" width="38" height="22" rx="4" fill="#93C5FD"/><rect x="48" y="106" width="38" height="22" rx="4" fill="#FBCFE8"/><rect x="92" y="106" width="38" height="22" rx="4" fill="#FED7AA"/><rect x="136" y="106" width="38" height="22" rx="4" fill="#DDD6FE"/></g></svg>`
        },
        {
          id: 'g4-science',
          word: 'science',
          pos: 'danh từ (n)',
          level: 'Global Success 4 · Unit 7–8',
          accentBorder: '#10b981',
          artBg: 'linear-gradient(135deg, #ecfdf5 0%, #d1fae5 100%)',
          syllables: [{ text: 'SCI', stress: true }, { text: 'ence', stress: false }],
          ipaUK: '/ˈsaɪ.əns/',
          ipaUS: '/ˈsaɪ.əns/',
          vietRead: 'XAI-ờn-x',
          meaningVi: 'Môn Khoa học',
          defEn: 'The school subject about nature, animals, plants, and experiments.',
          collocationEn: 'have Science on Friday',
          collocationVi: '(có môn Khoa học vào thứ Sáu)',
          exampleEn: 'When do you have Science? — I have it on Friday.',
          exampleVi: 'Khi nào bạn có môn Khoa học? — Mình có vào thứ Sáu.',
          tip: 'Mẹo chính tả: có cả <b>s</b> và <b>c</b> đứng cạnh nhau ở đầu (<b>sc</b>ience), âm <b>c</b> bị câm nên chỉ đọc <b>XAI-ờn-x</b>!',
          reactionText: '🧪 Thí nghiệm khoa học sủi bọt thật kỳ thú!',
          challenge: {
            type: 'choice',
            prompt: 'Cách phát âm đúng của môn Khoa học "science" là?',
            options: [
              { label: '🔹 /ˈsaɪ.əns/ (XAI-ờn-x)', correct: true },
              { label: '🔹 /ˈskiː.əns/', correct: false },
              { label: '🔹 /ˈsaɪ.kəns/', correct: false }
            ]
          },
          svg: `<svg viewBox="0 0 220 175" class="w-full h-full" role="img" aria-label="Môn Khoa học"><rect x="6" y="6" width="208" height="163" rx="18" fill="#ECFDF5"/><g class="trig-wiggle"><path d="M92 38 L128 38 L128 72 L156 132 Q160 144 148 144 L72 144 Q60 144 64 132 L92 72 Z" fill="#FFFFFF" stroke="#059669" stroke-width="4"/><path d="M74 114 L146 114 L152 134 Q154 140 148 140 L72 140 Q66 140 68 134 Z" fill="#10B981"/><circle cx="102" cy="126" r="5" fill="#A7F3D0"/><circle cx="122" cy="128" r="4" fill="#A7F3D0"/></g><g class="trig-sparkle" opacity="0"><circle cx="102" cy="28" r="5" fill="#34D399"/><circle cx="118" cy="20" r="6" fill="#0EA5E9"/></g></svg>`
        },
        {
          id: 'g4-favourite',
          word: 'favourite',
          pos: 'tính từ (adj)',
          level: 'Global Success 4 · Unit 8',
          accentBorder: '#f43f5e',
          artBg: 'linear-gradient(135deg, #fff1f2 0%, #fecdd3 100%)',
          syllables: [{ text: 'FA', stress: true }, { text: 'vou', stress: false }, { text: 'rite', stress: false }],
          ipaUK: '/ˈfeɪ.vər.ɪt/',
          ipaUS: '/ˈfeɪ.vər.ɪt/',
          vietRead: 'PHÂY-vơ-rịt',
          meaningVi: 'Yêu thích nhất',
          defEn: 'Best liked or most enjoyed out of all others.',
          collocationEn: 'my favourite subject',
          collocationVi: '(môn học yêu thích nhất của mình)',
          exampleEn: "What is your favourite subject? — It's English.",
          exampleVi: 'Môn học yêu thích nhất của bạn là gì? — Là môn Tiếng Anh.',
          tip: 'Mẹo SGK: Anh–Anh viết <b>favo<u>u</u>rite</b> (có chữ u), còn Anh–Mỹ viết <b>favorite</b> (không có chữ u) — đều đọc là <b>PHÂY-vơ-rịt</b>!',
          reactionText: '❤️ Thả tim cho môn học yêu thích nhất!',
          challenge: {
            type: 'spell',
            prompt: 'Theo chuẩn Anh-Anh (SGK), điền 2 chữ cái thiếu:',
            template: ['f', 'a', 'v', null, 'u', 'r', null, 't', 'e'],
            answers: ['o', 'i'],
            choices: ['o', 'a', 'i', 'e']
          },
          svg: `<svg viewBox="0 0 220 175" class="w-full h-full" role="img" aria-label="Yêu thích nhất"><rect x="6" y="6" width="208" height="163" rx="18" fill="#FFF1F2"/><g class="trig-bounce"><path d="M110 138 C60 108 42 78 58 54 C72 34 98 38 110 58 C122 38 148 34 162 54 C178 78 160 108 110 138 Z" fill="#F43F5E"/></g><g class="trig-sparkle" opacity="0"><text x="52" y="44" font-size="18">⭐</text><text x="150" y="44" font-size="18">⭐</text></g></svg>`
        },
        {
          id: 'g4-badminton',
          word: 'badminton',
          pos: 'danh từ (n)',
          level: 'Global Success 4 · Unit 9',
          accentBorder: '#0ea5e9',
          artBg: 'linear-gradient(135deg, #f0f9ff 0%, #dbeafe 100%)',
          syllables: [{ text: 'BAD', stress: true }, { text: 'min', stress: false }, { text: 'ton', stress: false }],
          ipaUK: '/ˈbæd.mɪn.tən/',
          ipaUS: '/ˈbæd.mɪn.tən/',
          vietRead: 'BÁT-min-tơn',
          meaningVi: 'Môn cầu lông',
          defEn: 'A sport where two or four players hit a light shuttlecock over a net.',
          collocationEn: 'play badminton',
          collocationVi: '(chơi cầu lông)',
          exampleEn: 'I like playing badminton on Sports Day.',
          exampleVi: 'Mình thích chơi cầu lông vào Ngày hội Thể thao.',
          tip: 'Các môn dùng vợt/bóng luôn đi với động từ <b>play</b>: <i>play badminton, play basketball, play football</i>! Nhấn âm đầu <b>BAD</b>.',
          reactionText: '🏸 Vút! Quả cầu bay qua lưới siêu đẹp!',
          challenge: {
            type: 'choice',
            prompt: 'Động từ nào đi với môn thể thao "badminton"?',
            options: [
              { label: '🔹 play badminton', correct: true },
              { label: '🔹 go badminton', correct: false },
              { label: '🔹 do badminton', correct: false }
            ]
          },
          svg: `<svg viewBox="0 0 220 175" class="w-full h-full" role="img" aria-label="Cầu lông"><rect x="6" y="6" width="208" height="163" rx="18" fill="#F0F9FF"/><g class="trig-wiggle"><ellipse cx="88" cy="76" rx="28" ry="34" fill="none" stroke="#0284C7" stroke-width="5"/><line x1="68" y1="76" x2="108" y2="76" stroke="#93C5FD" stroke-width="2"/><line x1="88" y1="48" x2="88" y2="104" stroke="#93C5FD" stroke-width="2"/><rect x="84" y="110" width="8" height="36" rx="3" fill="#0F172A"/></g><g class="trig-fly"><polygon points="154,84 140,62 168,62" fill="#FFFFFF" stroke="#0EA5E9" stroke-width="2.5"/><circle cx="154" cy="88" r="8" fill="#F97316"/></g></svg>`
        },
        {
          id: 'g4-basketball',
          word: 'basketball',
          pos: 'danh từ (n)',
          level: 'Global Success 4 · Unit 9',
          accentBorder: '#ea580c',
          artBg: 'linear-gradient(135deg, #fff7ed 0%, #fed7aa 100%)',
          syllables: [{ text: 'BAS', stress: true }, { text: 'ket', stress: false }, { text: 'ball', stress: false }],
          ipaUK: '/ˈbɑː.skɪt.bɔːl/',
          ipaUS: '/ˈbæs.kət.bɑːl/',
          vietRead: 'BA-xkịt-bôn',
          meaningVi: 'Môn bóng rổ',
          defEn: 'A team game where players bounce an orange ball and throw it into a high hoop.',
          collocationEn: 'play basketball',
          collocationVi: '(chơi bóng rổ)',
          exampleEn: 'Our team plays basketball in the gym every Tuesday.',
          exampleVi: 'Đội mình chơi bóng rổ trong phòng thể chất mỗi thứ Ba.',
          tip: 'Ghép 2 từ rất hay: <b>basket</b> (cái rổ) + <b>ball</b> (quả bóng) = Bóng rổ! Trọng âm nhấn ngay đầu: <b>BAS</b>-ket-ball.',
          reactionText: '🏀 Bụp! Ném bóng vào rổ ghi 3 điểm!',
          challenge: {
            type: 'spell',
            prompt: 'Điền 2 chữ cái còn thiếu trong từ "basketball":',
            template: ['b', 'a', 's', 'k', null, 't', 'b', null, 'l', 'l'],
            answers: ['e', 'a'],
            choices: ['e', 'a', 'i', 'o']
          },
          svg: `<svg viewBox="0 0 220 175" class="w-full h-full" role="img" aria-label="Bóng rổ"><rect x="6" y="6" width="208" height="163" rx="18" fill="#FFF7ED"/><g class="trig-bounce"><circle cx="110" cy="88" r="44" fill="#F97316" stroke="#9A3412" stroke-width="4"/><line x1="66" y1="88" x2="154" y2="88" stroke="#9A3412" stroke-width="3"/><line x1="110" y1="44" x2="110" y2="132" stroke="#9A3412" stroke-width="3"/><path d="M80 56 Q104 88 80 120" stroke="#9A3412" stroke-width="3" fill="none"/><path d="M140 56 Q116 88 140 120" stroke="#9A3412" stroke-width="3" fill="none"/></g><text x="110" y="156" text-anchor="middle" font-size="12" font-weight="800" fill="#9A3412" font-family="sans-serif">SLAM DUNK!</text></svg>`
        },
        {
          id: 'g4-countryside',
          word: 'countryside',
          pos: 'danh từ (n)',
          level: 'Global Success 4 · Unit 10',
          accentBorder: '#16a34a',
          artBg: 'linear-gradient(135deg, #f0fdf4 0%, #bbf7d0 100%)',
          syllables: [{ text: 'COUN', stress: true }, { text: 'try', stress: false }, { text: 'side', stress: false }],
          ipaUK: '/ˈkʌn.tri.saɪd/',
          ipaUS: '/ˈkʌn.tri.saɪd/',
          vietRead: 'CĂN-tri-xai',
          meaningVi: 'Vùng nông thôn, miền quê',
          defEn: 'Quiet green land with farms, fields, and villages outside the city.',
          collocationEn: 'in the countryside',
          collocationVi: '(ở vùng nông thôn)',
          exampleEn: 'Last summer holiday, I was in the countryside with my grandparents.',
          exampleVi: 'Kỳ nghỉ hè năm ngoái, mình ở vùng nông thôn cùng ông bà.',
          tip: 'Mẹo phát âm: <b>ou</b> đọc ngắn là <b>/ʌ/</b> (CĂN), KHÔNG đọc "cao-tri"! Luôn dùng giới từ <b>in the countryside</b>.',
          reactionText: '🏡 Không khí miền quê xanh mát thật yên bình!',
          challenge: {
            type: 'choice',
            prompt: 'Giới từ nào đi đúng với "the countryside"?',
            options: [
              { label: '🔹 in the countryside', correct: true },
              { label: '🔹 at countryside', correct: false },
              { label: '🔹 on countryside', correct: false }
            ]
          },
          svg: `<svg viewBox="0 0 220 175" class="w-full h-full" role="img" aria-label="Nông thôn"><rect x="6" y="6" width="208" height="163" rx="18" fill="#F0FDF4"/><circle cx="174" cy="36" r="16" fill="#FDE047" class="anim-twinkle"/><path d="M12 128 Q74 96 142 128 T208 122 L208 166 L12 166 Z" fill="#4ADE80"/><g class="trig-zoom"><rect x="78" y="88" width="54" height="40" rx="4" fill="#FEF3C7" stroke="#B45309" stroke-width="2.5"/><polygon points="72,88 105,62 138,88" fill="#DC2626"/><rect x="98" y="104" width="14" height="24" fill="#92400E"/></g><g class="trig-wiggle"><rect x="44" y="96" width="10" height="26" fill="#92400E"/><circle cx="49" cy="84" r="16" fill="#16A34A"/></g></svg>`
        }
      ]
    },

    // ========================================================================
    // GRADE 4 — DECK 4: Units 11–20 (Term 2: Home, Jobs, City, Animals & Camp)
    // ========================================================================
    {
      id: 'grade4-term2-world',
      title: 'Lớp 4 · Unit 11–20: Thành Phố, Động Vật & Trại Hè',
      subtitle: 'Từ vựng Học kỳ 2 Tiếng Anh 4 Global Success (Home, Jobs, City, Shopping, Animals & Camp)',
      topicEmoji: '🏕️',
      level: 'Global Success 4 · Học kỳ 2',
      accentColor: '#10b981',
      cards: [
        {
          id: 'g4-noisy',
          word: 'noisy',
          pos: 'tính từ (adj)',
          level: 'Global Success 4 · Unit 11',
          accentBorder: '#ef4444',
          artBg: 'linear-gradient(135deg, #fef2f2 0%, #fee2e2 100%)',
          syllables: [{ text: 'NOI', stress: true }, { text: 'sy', stress: false }],
          ipaUK: '/ˈnɔɪ.zi/',
          ipaUS: '/ˈnɔɪ.zi/',
          vietRead: 'NOI-zi',
          meaningVi: 'Ồn ào, náo nhiệt',
          defEn: 'Making a lot of loud sounds; the opposite of quiet.',
          collocationEn: 'a noisy street',
          collocationVi: '(một con phố ồn ào)',
          exampleEn: 'I live on a big and noisy street in the city.',
          exampleVi: 'Mình sống trên một con phố lớn và ồn ào ở thành phố.',
          tip: 'Cặp từ trái nghĩa SGK Unit 11: <b>noisy</b> (ồn ào) ↔ <b>quiet</b> (yên tĩnh). Danh từ của nó là <b>noise</b> (tiếng ồn).',
          reactionText: '📢 Bíp bíp! Đường phố giờ tan tầm thật ồn ào!',
          challenge: {
            type: 'choice',
            prompt: 'Từ nào trái nghĩa với "noisy" (ồn ào)?',
            options: [
              { label: '🔹 quiet (yên tĩnh)', correct: true },
              { label: '🔹 loud (to tiếng)', correct: false },
              { label: '🔹 busy (nhộn nhịp)', correct: false }
            ]
          },
          svg: `<svg viewBox="0 0 220 175" class="w-full h-full" role="img" aria-label="Ồn ào"><rect x="6" y="6" width="208" height="163" rx="18" fill="#FEF2F2"/><g class="trig-wiggle"><polygon points="64,74 128,46 128,128 64,100" fill="#EF4444"/><rect x="44" y="76" width="22" height="22" rx="4" fill="#991B1B"/><rect x="68" y="104" width="14" height="32" rx="4" fill="#991B1B"/></g><g class="trig-glow"><path d="M142 66 Q160 87 142 108" stroke="#F97316" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M158 54 Q186 87 158 120" stroke="#F59E0B" stroke-width="5" fill="none" stroke-linecap="round"/></g></svg>`
        },
        {
          id: 'g4-hospital',
          word: 'hospital',
          pos: 'danh từ (n)',
          level: 'Global Success 4 · Unit 12',
          accentBorder: '#0ea5e9',
          artBg: 'linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%)',
          syllables: [{ text: 'HOS', stress: true }, { text: 'pi', stress: false }, { text: 'tal', stress: false }],
          ipaUK: '/ˈhɒs.pɪ.təl/',
          ipaUS: '/ˈhɑː.spɪ.t̬əl/',
          vietRead: 'HÓT-xpi-tồ',
          meaningVi: 'Bệnh viện',
          defEn: 'A place where doctors and nurses take care of sick people.',
          collocationEn: 'work in a hospital',
          collocationVi: '(làm việc ở bệnh viện)',
          exampleEn: 'My mother is a nurse. She works in a big hospital.',
          exampleVi: 'Mẹ mình là y tá. Mẹ làm việc ở một bệnh viện lớn.',
          tip: 'Mẹo Unit 12 (Nghề nghiệp + Nơi làm việc): <b>nurse/doctor → hospital</b>, <b>farmer → farm</b>, <b>worker → factory</b>!',
          reactionText: '🏥 Bác sĩ & y tá luôn sẵn sàng giúp đỡ mọi người!',
          challenge: {
            type: 'spell',
            prompt: 'Điền 2 chữ cái còn thiếu trong từ "hospital":',
            template: ['h', 'o', 's', 'p', null, 't', null, 'l'],
            answers: ['i', 'a'],
            choices: ['i', 'e', 'a', 'o']
          },
          svg: `<svg viewBox="0 0 220 175" class="w-full h-full" role="img" aria-label="Bệnh viện"><rect x="6" y="6" width="208" height="163" rx="18" fill="#F0F9FF"/><g class="trig-zoom"><rect x="52" y="38" width="116" height="108" rx="10" fill="#FFFFFF" stroke="#0EA5E9" stroke-width="4"/><rect x="98" y="54" width="24" height="54" rx="4" fill="#EF4444"/><rect x="83" y="69" width="54" height="24" rx="4" fill="#EF4444"/><rect x="94" y="118" width="32" height="28" rx="4" fill="#0284C7"/></g></svg>`
        },
        {
          id: 'g4-slim',
          word: 'slim',
          pos: 'tính từ (adj)',
          level: 'Global Success 4 · Unit 13',
          accentBorder: '#8b5cf6',
          artBg: 'linear-gradient(135deg, #f5f3ff 0%, #ede9fe 100%)',
          syllables: [{ text: 'SLIM', stress: true }],
          ipaUK: '/slɪm/',
          ipaUS: '/slɪm/',
          vietRead: 'XLIM',
          meaningVi: 'Mảnh mai, thon gọn',
          defEn: 'Thin in an attractive and healthy way.',
          collocationEn: 'tall and slim',
          collocationVi: '(cao và mảnh mai)',
          exampleEn: 'What does your sister look like? — She is tall and slim.',
          exampleVi: 'Chị bạn trông như thế nào? — Chị ấy cao và mảnh mai.',
          tip: 'Mẹo đọc: không đọc là "xờ-lim", nối liền cụm phụ âm <b>sl</b> gọn gàng thành <b>XLIM</b>!',
          reactionText: '✨ Dáng người cao ráo, thật năng động!',
          challenge: {
            type: 'choice',
            prompt: 'Từ "slim" thường dùng để miêu tả điều gì?',
            options: [
              { label: '🔹 Ngoại hình (mảnh mai, thon gọn)', correct: true },
              { label: '🔹 Thời tiết (mưa phùn)', correct: false },
              { label: '🔹 Vị thức ăn (chua cay)', correct: false }
            ]
          },
          svg: `<svg viewBox="0 0 220 175" class="w-full h-full" role="img" aria-label="Mảnh mai"><rect x="6" y="6" width="208" height="163" rx="18" fill="#F5F3FF"/><g class="trig-bounce"><circle cx="110" cy="48" r="18" fill="#FDE68A" stroke="#8B5CF6" stroke-width="3"/><rect x="96" y="70" width="28" height="50" rx="12" fill="#8B5CF6"/><line x1="102" y1="120" x2="100" y2="148" stroke="#4C1D95" stroke-width="7" stroke-linecap="round"/><line x1="118" y1="120" x2="120" y2="148" stroke="#4C1D95" stroke-width="7" stroke-linecap="round"/></g><g class="trig-sparkle" opacity="0"><text x="58" y="62" font-size="18">✨</text><text x="148" y="62" font-size="18">✨</text></g></svg>`
        },
        {
          id: 'g4-cinema',
          word: 'cinema',
          pos: 'danh từ (n)',
          level: 'Global Success 4 · Unit 15 & 17',
          accentBorder: '#db2777',
          artBg: 'linear-gradient(135deg, #fdf2f8 0%, #fce7f3 100%)',
          syllables: [{ text: 'CI', stress: true }, { text: 'ne', stress: false }, { text: 'ma', stress: false }],
          ipaUK: '/ˈsɪn.ə.mə/',
          ipaUS: '/ˈsɪn.ə.mə/',
          vietRead: 'XI-nơ-mơ',
          meaningVi: 'Rạp chiếu phim',
          defEn: 'A place where people go to watch films on a very big screen.',
          collocationEn: 'go to the cinema',
          collocationVi: '(đi xem phim ở rạp)',
          exampleEn: 'My family goes to the cinema on Saturdays.',
          exampleVi: 'Gia đình mình đi xem phim ở rạp vào các ngày thứ Bảy.',
          tip: 'Mẹo đọc: chữ <b>c</b> đứng trước <b>i</b> đọc là <b>/s/</b> (XI), nhấn mạnh âm đầu <b>CI</b>-ne-ma!',
          reactionText: '🍿 Bắp rang bơ sẵn sàng! Bắt đầu chiếu phim!',
          challenge: {
            type: 'spell',
            prompt: 'Điền 2 chữ cái còn thiếu trong từ "cinema":',
            template: ['c', null, 'n', 'e', null, 'a'],
            answers: ['i', 'm'],
            choices: ['i', 'e', 'm', 'n']
          },
          svg: `<svg viewBox="0 0 220 175" class="w-full h-full" role="img" aria-label="Rạp chiếu phim"><rect x="6" y="6" width="208" height="163" rx="18" fill="#1E1B4B"/><g class="trig-glow"><rect x="34" y="34" width="152" height="84" rx="10" fill="#FDF2F8" stroke="#EC4899" stroke-width="5"/><polygon points="98,58 98,94 132,76" fill="#DB2777"/></g><g class="trig-bounce"><text x="64" y="148" font-size="24">🍿</text><text x="132" y="148" font-size="24">🎟️</text></g></svg>`
        },
        {
          id: 'g4-bakery',
          word: 'bakery',
          pos: 'danh từ (n)',
          level: 'Global Success 4 · Unit 17',
          accentBorder: '#d97706',
          artBg: 'linear-gradient(135deg, #fffbeb 0%, #fde68a 100%)',
          syllables: [{ text: 'BA', stress: true }, { text: 'ker', stress: false }, { text: 'y', stress: false }],
          ipaUK: '/ˈbeɪ.kər.i/',
          ipaUS: '/ˈbeɪ.kɚ.i/',
          vietRead: 'BÂY-cơ-ri',
          meaningVi: 'Tiệm bánh mì, cửa hàng bánh',
          defEn: 'A shop where fresh bread and yummy cakes are baked and sold.',
          collocationEn: 'at the bakery',
          collocationVi: '(ở tiệm bánh)',
          exampleEn: 'Let us go to the bakery to buy some bread.',
          exampleVi: 'Chúng mình hãy đến tiệm bánh mua một ít bánh mì nhé.',
          tip: 'Họ từ siêu hay: <b>bake</b> (nướng bánh) → <b>baker</b> (thợ làm bánh) → <b>bakery</b> (tiệm bánh)!',
          reactionText: '🥐 Mùi bánh mì nóng hổi thơm lừng!',
          challenge: {
            type: 'choice',
            prompt: 'Bạn sẽ đến nơi nào để mua bánh mì và bánh ngọt?',
            options: [
              { label: '🔹 bakery (tiệm bánh)', correct: true },
              { label: '🔹 bookshop (hiệu sách)', correct: false },
              { label: '🔹 station (nhà ga)', correct: false }
            ]
          },
          svg: `<svg viewBox="0 0 220 175" class="w-full h-full" role="img" aria-label="Tiệm bánh"><rect x="6" y="6" width="208" height="163" rx="18" fill="#FFFBEB"/><g class="trig-zoom"><rect x="42" y="62" width="136" height="82" rx="10" fill="#FFFFFF" stroke="#D97706" stroke-width="4"/><path d="M36 66 L184 66 L172 40 L48 40 Z" fill="#F59E0B"/><text x="110" y="58" text-anchor="middle" font-size="13" font-weight="900" fill="#FFFFFF" font-family="sans-serif">BAKERY</text><text x="86" y="114" font-size="30">🥐</text><text x="122" y="114" font-size="30">🧁</text></g></svg>`
        },
        {
          id: 'g4-expensive',
          word: 'expensive',
          pos: 'tính từ (adj)',
          level: 'Global Success 4 · Unit 18',
          accentBorder: '#f59e0b',
          artBg: 'linear-gradient(135deg, #fffbeb 0%, #fef3c7 100%)',
          syllables: [{ text: 'ex', stress: false }, { text: 'PEN', stress: true }, { text: 'sive', stress: false }],
          ipaUK: '/ɪkˈspen.sɪv/',
          ipaUS: '/ɪkˈspen.sɪv/',
          vietRead: 'ích-XPEN-xịp',
          meaningVi: 'Đắt đỏ, tốn nhiều tiền',
          defEn: 'Costing a lot of money; the opposite of cheap.',
          collocationEn: 'too expensive',
          collocationVi: '(đắt quá)',
          exampleEn: 'How much are the shoes? — Oh, they are very expensive!',
          exampleVi: 'Đôi giày giá bao nhiêu? — Ồ, chúng đắt lắm!',
          tip: 'Cặp trái nghĩa Unit 18 (Mua sắm): <b>expensive</b> (đắt) ↔ <b>cheap</b> (rẻ). Trọng âm nhấn âm giữa: ex-<b>PEN</b>-sive!',
          reactionText: '🏷️ Ôi! Chiếc nhãn giá này cao quá!',
          challenge: {
            type: 'spell',
            prompt: 'Điền 2 chữ cái còn thiếu trong từ "expensive":',
            template: ['e', 'x', 'p', null, 'n', 's', null, 'v', 'e'],
            answers: ['e', 'i'],
            choices: ['e', 'a', 'i', 'y']
          },
          svg: `<svg viewBox="0 0 220 175" class="w-full h-full" role="img" aria-label="Đắt đỏ"><rect x="6" y="6" width="208" height="163" rx="18" fill="#FFFBEB"/><g class="trig-wiggle"><polygon points="62,48 158,48 178,88 158,128 62,128" fill="#FACC15" stroke="#B45309" stroke-width="4"/><circle cx="152" cy="88" r="8" fill="#FFFFFF"/><text x="104" y="96" text-anchor="middle" font-size="22" font-weight="900" fill="#78350F" font-family="sans-serif">$$$</text></g></svg>`
        },
        {
          id: 'g4-crocodile',
          word: 'crocodile',
          pos: 'danh từ (n)',
          level: 'Global Success 4 · Unit 19',
          accentBorder: '#15803d',
          artBg: 'linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%)',
          syllables: [{ text: 'CROC', stress: true }, { text: 'o', stress: false }, { text: 'dile', stress: false }],
          ipaUK: '/ˈkrɒk.ə.daɪl/',
          ipaUS: '/ˈkrɑː.kə.daɪl/',
          vietRead: 'CRÓC-ơ-đai',
          meaningVi: 'Con cá sấu',
          defEn: 'A large green reptile with sharp teeth that lives in rivers and lakes.',
          collocationEn: 'big crocodiles',
          collocationVi: '(những con cá sấu lớn)',
          exampleEn: 'What are these animals? — They are crocodiles.',
          exampleVi: 'Những con vật này là gì? — Chúng là cá sấu.',
          tip: 'Âm cuối <b>-dile</b> đọc là <b>/daɪl/</b> (đai-ồ), nhấn ngay âm đầu <b>CROC</b>-o-dile!',
          reactionText: '🐊 Cẩn thận hàm răng sắc nhọn của cá sấu!',
          challenge: {
            type: 'choice',
            prompt: 'Chú cá sấu "crocodile" có đặc điểm nào nổi bật?',
            options: [
              { label: '🔹 Thân xanh, sống ở sông, răng sắc', correct: true },
              { label: '🔹 Biết bay trên bầu trời', correct: false },
              { label: '🔹 Có lông vũ nhiều màu sắc', correct: false }
            ]
          },
          svg: `<svg viewBox="0 0 220 175" class="w-full h-full" role="img" aria-label="Cá sấu"><rect x="6" y="6" width="208" height="163" rx="18" fill="#DCFCE7"/><rect x="14" y="122" width="192" height="36" rx="12" fill="#38BDF8" opacity="0.65"/><g class="trig-wiggle"><rect x="44" y="88" width="128" height="36" rx="16" fill="#15803D"/><polygon points="28,108 54,96 54,116" fill="#166534"/><circle cx="144" cy="86" r="10" fill="#15803D"/><circle cx="146" cy="85" r="4" fill="#FEF08A"/><circle cx="147" cy="85" r="2" fill="#0F172A"/><polygon points="154,116 158,123 162,116" fill="#FFFFFF"/><polygon points="140,116 144,123 148,116" fill="#FFFFFF"/></g></svg>`
        },
        {
          id: 'g4-campfire',
          word: 'campfire',
          pos: 'danh từ (n)',
          level: 'Global Success 4 · Unit 20',
          accentBorder: '#f97316',
          artBg: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
          syllables: [{ text: 'CAMP', stress: true }, { text: 'fire', stress: false }],
          ipaUK: '/ˈkæmp.faɪər/',
          ipaUS: '/ˈkæmp.faɪr/',
          vietRead: 'KÉMP-phai-ơ',
          meaningVi: 'Lửa trại',
          defEn: 'A bright fire built outside at a campsite to keep warm and sing songs.',
          collocationEn: 'sit around the campfire',
          collocationVi: '(ngồi quây quần quanh lửa trại)',
          exampleEn: 'We are singing and dancing around the campfire.',
          exampleVi: 'Chúng mình đang ca hát và nhảy múa quanh lửa trại.',
          tip: 'Ghép 2 từ siêu dễ nhớ: <b>camp</b> (cắm trại) + <b>fire</b> (lửa) = Lửa trại! Cùng hát vang quanh lửa trại nhé!',
          reactionText: '🔥 Tí tách! Đêm lửa trại mùa hè thật ấm áp!',
          challenge: {
            type: 'spell',
            prompt: 'Điền 2 chữ cái còn thiếu trong từ "campfire":',
            template: ['c', 'a', 'm', null, 'f', null, 'r', 'e'],
            answers: ['p', 'i'],
            choices: ['p', 'b', 'i', 'e']
          },
          svg: `<svg viewBox="0 0 220 175" class="w-full h-full" role="img" aria-label="Lửa trại"><rect x="6" y="6" width="208" height="163" rx="18" fill="#0F172A"/><circle cx="38" cy="36" r="2.5" fill="#FDE047" class="anim-twinkle"/><circle cx="182" cy="40" r="2.5" fill="#FFFFFF" class="anim-twinkle"/><g class="trig-glow"><g class="anim-flame"><path d="M110 122 C74 122 72 82 96 64 C94 78 104 78 110 46 C134 68 144 92 134 114 C128 121 118 122 110 122 Z" fill="#F97316"/><path d="M110 122 C92 122 92 98 108 82 C124 96 126 114 110 122 Z" fill="#FACC15"/></g></g><rect x="68" y="122" width="84" height="12" rx="6" transform="rotate(-12 110 128)" fill="#92400E"/><rect x="68" y="122" width="84" height="12" rx="6" transform="rotate(12 110 128)" fill="#78350F"/></svg>`
        }
      ]
    }
  ];

  App.BuiltInDecks = (App.BuiltInDecks || []).concat(grade4Decks);
})(window.LuyenTuKids);
