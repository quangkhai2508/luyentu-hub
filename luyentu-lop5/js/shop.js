// ============================================================================
// shop.js — Kid-Friendly Shop (Rare Meme Rewards, Achievements, Avatars, Themes, Titles)
// ============================================================================
window.LuyenTuKids = window.LuyenTuKids || {};

(function (App) {
  // 8 Classic Kid-Friendly Legendary Memes (sourced from Imgflip CDN, high prices for challenge!)
  const MEMES = [
    {
      id: 'doge',
      name: 'Doge "Much Wow!"',
      caption: 'Such English! Very Smart! Much Wow! 🐕',
      rarity: 'Hiếm',
      rarityCls: 'rarity-rare',
      price: 200,
      emoji: '🐕',
      url: 'https://imgflip.com/s/meme/Doge.jpg'
    },
    {
      id: 'success-kid',
      name: 'Success Kid (Chiến Thắng!)',
      caption: 'Thuộc sạch 100% từ vựng trong ngày! ✊',
      rarity: 'Hiếm',
      rarityCls: 'rarity-rare',
      price: 250,
      emoji: '✊',
      url: 'https://imgflip.com/s/meme/Success-Kid.jpg'
    },
    {
      id: 'grumpy-cat',
      name: 'Grumpy Cat (Mèo Khó Ở)',
      caption: 'Chưa ôn bài hôm nay à? Meo không vui đâu! 😾',
      rarity: 'Sử thi',
      rarityCls: 'rarity-epic',
      price: 320,
      emoji: '😾',
      url: 'https://imgflip.com/s/meme/Grumpy-Cat.jpg'
    },
    {
      id: 'surprised-pikachu',
      name: 'Surprised Pikachu',
      caption: 'Khi Ca làm đúng hết 10 câu Mini Game liên tiếp! ⚡',
      rarity: 'Sử thi',
      rarityCls: 'rarity-epic',
      price: 400,
      emoji: '⚡',
      url: 'https://imgflip.com/s/meme/Surprised-Pikachu.jpg'
    },
    {
      id: 'imagination-spongebob',
      name: 'Imagination SpongeBob',
      caption: 'Trí tưởng tượng bay xa khi học Flashcard động! 🌈',
      rarity: 'Siêu hiếm',
      rarityCls: 'rarity-legendary',
      price: 500,
      emoji: '🌈',
      url: 'https://imgflip.com/s/meme/Imagination-Spongebob.jpg'
    },
    {
      id: 'roll-safe',
      name: 'Roll Safe (Não To Đỉnh Cao)',
      caption: 'Không thể quên từ mới nếu ôn SRS mỗi ngày! 🧠',
      rarity: 'Siêu hiếm',
      rarityCls: 'rarity-legendary',
      price: 620,
      emoji: '🧠',
      url: 'https://imgflip.com/s/meme/Roll-Safe-Think-About-It.jpg'
    },
    {
      id: 'smudge-cat',
      name: 'Mèo Ngơ Ngác (Table Cat)',
      caption: 'Mặt ngơ ngác khi gặp từ có âm câm Wednesday! 😹',
      rarity: 'Thần thoại',
      rarityCls: 'rarity-mythic',
      price: 780,
      emoji: '😹',
      url: 'https://imgflip.com/s/meme/Woman-Yelling-At-Cat.jpg'
    },
    {
      id: 'buff-doge',
      name: 'Buff Doge vs Cheems',
      caption: 'Ngày 1 vs Ngày 30 học tiếng Anh cùng Ca! 💪',
      rarity: 'Tối thượng',
      rarityCls: 'rarity-mythic',
      price: 1000,
      emoji: '💪',
      url: 'https://imgflip.com/s/meme/Buff-Doge-vs-Cheems.png'
    }
  ];

  // 11 Achievements with Bonus Xu Rewards to help grind for rare Memes!
  const ACHIEVEMENTS = [
    {
      id: 'first-word', icon: '🌱', title: 'Bước Đầu Chinh Phục',
      desc: 'Thuộc ít nhất 1 từ vựng đầu tiên', reward: 15, target: 1,
      progress: (p, g) => g.mastered
    },
    {
      id: 'ten-words', icon: '📘', title: 'Học Giả Nhí Chăm Chỉ',
      desc: 'Thuộc 10 từ vựng bất kỳ', reward: 30, target: 10,
      progress: (p, g) => g.mastered
    },
    {
      id: 'twentyfive-words', icon: '🎯', title: 'Bậc Thầy Nhớ Từ',
      desc: 'Thuộc 25 từ vựng (vượt nửa HK1 Lớp 4!)', reward: 60, target: 25,
      progress: (p, g) => g.mastered
    },
    {
      id: 'fifty-words', icon: '🔥', title: 'Siêu Nhân Từ Vựng',
      desc: 'Thuộc 50 từ vựng (trọn 1 học kỳ!)', reward: 100, target: 50,
      progress: (p, g) => g.mastered
    },
    {
      id: 'hundred-words', icon: '👑', title: 'Huyền Thoại Lớp 4–5',
      desc: 'Thuộc 100 từ vựng trong kho', reward: 200, target: 100,
      progress: (p, g) => g.mastered
    },
    {
      id: 'streak-3', icon: '🗓️', title: 'Giữ Lửa 3 Ngày',
      desc: 'Duy trì chuỗi học 3 ngày liên tiếp', reward: 40, target: 3,
      progress: (p) => p.streak || 1
    },
    {
      id: 'streak-7', icon: '⚡', title: 'Chiến Thần Tuần Lễ',
      desc: 'Duy trì chuỗi học 7 ngày liên tiếp', reward: 100, target: 7,
      progress: (p) => p.streak || 1
    },
    {
      id: 'all-games', icon: '🎮', title: 'Nhà Vô Địch 5 Trò',
      desc: 'Chơi và ghi điểm ở cả 5 Mini Game', reward: 75, target: 5,
      progress: (p) => Object.values(p.bestScores || {}).filter(s => s > 0).length
    },
    {
      id: 'high-scorer', icon: '🏅', title: 'Tay Chơi Siêu Tốc',
      desc: 'Đạt tối thiểu 150 điểm ở 1 Mini Game', reward: 50, target: 150,
      progress: (p) => Math.max(0, ...Object.values(p.bestScores || {}))
    },
    {
      id: 'first-meme', icon: '😂', title: 'Nhà Sưu Tầm Meme',
      desc: 'Mở khóa Meme hiếm đầu tiên trong Cửa Hàng', reward: 80, target: 1,
      progress: (p) => (p.ownedMemes || []).length
    },
    {
      id: 'meme-master', icon: '💎', title: 'Trùm Meme Tối Thượng',
      desc: 'Sưu tầm đủ 5 Meme huyền thoại trở lên', reward: 150, target: 5,
      progress: (p) => (p.ownedMemes || []).length
    }
  ];

  const AVATARS = [
    { id: '🚀', name: 'Phi Hành Gia', price: 0 },
    { id: '🦊', name: 'Cáo Thông Minh', price: 0 },
    { id: '🦸', name: 'Siêu Anh Hùng', price: 25 },
    { id: '🧙', name: 'Pháp Sư Từ Vựng', price: 35 },
    { id: '🤖', name: 'Robot AI Nhí', price: 40 },
    { id: '🐱', name: 'Mèo Học Giỏi', price: 30 },
    { id: '🦄', name: 'Kỳ Lân Phép Thuật', price: 50 },
    { id: '🐉', name: 'Rồng Con Dũng Cảm', price: 65 },
    // Ultra-Rare Legendary Meme Avatars (10,000+ Xu!)
    { id: 'https://imgflip.com/s/meme/Doge.jpg', name: '👑 Avatar Doge Huyền Thoại', price: 10000, isMeme: true, rarity: 'Thần thoại' },
    { id: 'https://imgflip.com/s/meme/Surprised-Pikachu.jpg', name: '⚡ Avatar Pikachu Ngạc Nhiên', price: 12000, isMeme: true, rarity: 'Thần thoại' },
    { id: 'https://imgflip.com/s/meme/Grumpy-Cat.jpg', name: '😾 Avatar Grumpy Cat', price: 15000, isMeme: true, rarity: 'Siêu cấp' },
    { id: 'https://imgflip.com/s/meme/Roll-Safe-Think-About-It.jpg', name: '🧠 Avatar Roll Safe Não To', price: 18000, isMeme: true, rarity: 'Tối thượng' },
    { id: 'https://imgflip.com/s/meme/Buff-Doge-vs-Cheems.png', name: '💎 Avatar Buff Doge Tối Thượng', price: 25000, isMeme: true, rarity: 'Vô địch' }
  ];

  const THEMES = [
    { id: 'default', name: '☀️ Nắng Mai Tươi Sáng', preview: 'linear-gradient(135deg,#4f46e5,#ec4899)', price: 0 },
    { id: 'ocean', name: '🌊 Đại Dương Xanh', preview: 'linear-gradient(135deg,#0284c7,#06b6d4)', price: 30 },
    { id: 'garden', name: '🌿 Khu Vườn Xanh Mát', preview: 'linear-gradient(135deg,#059669,#facc15)', price: 30 },
    { id: 'candy', name: '🍓 Kẹo Ngọt Pastel', preview: 'linear-gradient(135deg,#db2777,#a855f7)', price: 40 },
    { id: 'space', name: '🌌 Vũ Trụ Đêm Sao (Tối)', preview: 'linear-gradient(135deg,#0f172a,#6366f1)', price: 50 }
  ];

  const TITLES = [
    { id: 'Nhà Thám Hiểm Nhí', price: 0 },
    { id: 'Chiến Thần Từ Vựng', price: 30 },
    { id: 'Siêu Sao Lớp 5', price: 45 },
    { id: 'Bậc Thầy Flyers A2', price: 70 },
    { id: 'Huyền Thoại Tiếng Anh', price: 100 }
  ];

  function memeFallbackDataUri(emoji, title) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 200"><rect width="320" height="200" fill="#1e293b"/><text x="160" y="96" text-anchor="middle" font-size="64">${emoji}</text><text x="160" y="148" text-anchor="middle" font-size="16" font-weight="bold" fill="#fde047" font-family="sans-serif">${title}</text></svg>`;
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  }

  function openMemeModal(meme) {
    const old = document.getElementById('memeModal');
    if (old) old.remove();
    const wrap = document.createElement('div');
    wrap.id = 'memeModal';
    wrap.className = 'meme-modal-backdrop';
    const fallback = memeFallbackDataUri(meme.emoji, meme.name);
    wrap.innerHTML = `
      <div class="meme-modal-box">
        <img src="${meme.url}" alt="${meme.name}" referrerpolicy="no-referrer" onerror="this.onerror=null;this.src='${fallback}';" />
        <div style="padding:16px 18px;text-align:center;">
          <span class="pill" style="background:rgba(245,158,11,0.18);border-color:rgba(245,158,11,0.5);margin-bottom:6px;">${meme.rarity} · ${meme.price} Xu</span>
          <h3 style="margin:6px 0 4px;font-size:18px;font-weight:900;">${meme.name}</h3>
          <p style="margin:0 0 14px;font-size:13.5px;color:var(--text-muted);">${meme.caption}</p>
          <button type="button" class="btn btn-primary btn-sm" id="btnCloseMemeModal">✨ Tuyệt vời! Đóng lại</button>
        </div>
      </div>
    `;
    document.body.appendChild(wrap);
    wrap.onclick = (e) => { if (e.target === wrap) wrap.remove(); };
    wrap.querySelector('#btnCloseMemeModal').onclick = () => wrap.remove();
  }

  function mount(container) {
    render(container);
  }

  function render(container) {
    const p = App.Store.getProfile();
    const g = App.Store.getGlobalStats();
    p.ownedMemes = Array.isArray(p.ownedMemes) ? p.ownedMemes : [];
    p.claimedAchievements = Array.isArray(p.claimedAchievements) ? p.claimedAchievements : [];

    const readyAchCount = ACHIEVEMENTS.filter(a => !p.claimedAchievements.includes(a.id) && a.progress(p, g) >= a.target).length;
    const eqMemeObj = MEMES.find(m => m.id === p.equippedMeme);

    container.innerHTML = `
      <div style="max-width:1060px;margin:0 auto;">
        <!-- Profile Banner -->
        <div class="card" style="padding:20px 22px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:16px;margin-bottom:20px;">
          <div style="display:flex;align-items:center;gap:14px;flex-wrap:wrap;">
            <div style="width:64px;height:64px;border-radius:20px;background:var(--surface-tint);border:2px solid var(--primary);font-size:34px;display:flex;align-items:center;justify-content:center;overflow:hidden;">
              ${eqMemeObj
                ? `<img src="${eqMemeObj.url}" alt="${eqMemeObj.name}" referrerpolicy="no-referrer" style="width:100%;height:100%;object-fit:cover;" />`
                : (String(p.avatar || '').startsWith('http')
                    ? `<img src="${p.avatar}" alt="Avatar Meme" referrerpolicy="no-referrer" style="width:100%;height:100%;object-fit:cover;" />`
                    : p.avatar)}
            </div>
            <div>
              <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                <input id="profileNameInput" value="${p.name}" maxlength="24" style="font-size:19px;font-weight:900;border:1.5px solid var(--border);border-radius:10px;padding:4px 10px;background:var(--surface-soft);max-width:200px;" />
                <button type="button" class="btn btn-outline btn-sm" id="btnSaveName">💾 Đổi tên</button>
              </div>
              <div style="margin-top:6px;display:flex;gap:8px;flex-wrap:wrap;">
                <span class="pill">🏅 ${p.title}</span>
                <span class="pill">⭐ Cấp ${g.level} (${p.xp} XP)</span>
                <span class="pill" style="background:rgba(245,158,11,0.16);border-color:rgba(245,158,11,0.45);">💰 ${p.coins} Xu hiện có</span>
                <span class="pill">😂 Meme: ${p.ownedMemes.length}/${MEMES.length}</span>
                <span class="pill">🏆 Thành tựu: ${p.claimedAchievements.length}/${ACHIEVEMENTS.length}</span>
              </div>
            </div>
          </div>
          <button type="button" class="btn btn-outline btn-sm" id="btnShopBack">← Về Trang Chủ</button>
        </div>

        <!-- Shop Section 0: Achievements (Earn bonus Xu!) -->
        <div class="section-head">
          <h3 class="section-title">🏆 Thành Tựu & Huy Hiệu ${readyAchCount ? `<span class="pill" style="background:rgba(245,158,11,0.22);border-color:#f59e0b;">🔔 ${readyAchCount} phần thưởng mới!</span>` : ''}</h3>
        </div>
        <div class="ach-grid">
          ${ACHIEVEMENTS.map(a => {
            const cur = Math.min(a.target, a.progress(p, g));
            const pct = Math.round((cur / a.target) * 100);
            const claimed = p.claimedAchievements.includes(a.id);
            const ready = !claimed && cur >= a.target;
            return `
              <div class="ach-card ${claimed ? 'claimed' : ready ? 'ready' : ''}">
                <div class="ach-icon">${a.icon}</div>
                <div style="flex:1;min-width:0;">
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
                    <strong style="font-size:14px;">${a.title}</strong>
                    <span class="pill" style="font-size:11.5px;">+${a.reward} 💰</span>
                  </div>
                  <div style="font-size:12.2px;color:var(--text-muted);margin:2px 0 7px;">${a.desc}</div>
                  <div class="progress-track" style="height:7px;">
                    <div class="progress-fill" style="width:${pct}%;"></div>
                  </div>
                  <div style="display:flex;justify-content:space-between;align-items:center;margin-top:6px;">
                    <span style="font-size:11.5px;font-weight:700;color:var(--text-muted);">${cur} / ${a.target} (${pct}%)</span>
                    ${claimed
                      ? '<span style="font-size:12px;font-weight:800;color:var(--success);">✅ Đã nhận</span>'
                      : ready
                        ? `<button type="button" class="btn btn-secondary btn-sm" data-claim-ach="${a.id}" style="padding:4px 10px;font-size:12px;">🎁 Nhận +${a.reward} Xu</button>`
                        : '<span style="font-size:11.5px;font-weight:700;color:var(--text-muted);">Đang tiến hành</span>'
                    }
                  </div>
                </div>
              </div>
            `;
          }).join('')}
        </div>

        <!-- Shop Section 1: Rare Legendary Meme Rewards (EXPENSIVE!) -->
        <div class="section-head">
          <h3 class="section-title">😂 Bộ Sưu Tập Meme Huyền Thoại (Quà Siêu Hiếm Giá Cao!)</h3>
        </div>
        <div class="meme-grid">
          ${MEMES.map(m => {
            const owned = p.ownedMemes.includes(m.id);
            const equipped = p.equippedMeme === m.id;
            const fallback = memeFallbackDataUri(m.emoji, m.name);
            return `
              <div class="meme-card ${m.rarityCls} ${owned ? '' : 'locked'}">
                <div class="meme-thumb-wrap" data-preview-meme="${m.id}" title="${owned ? 'Bấm xem Meme phóng to!' : 'Mở khóa để xem rõ Meme!'}">
                  <img src="${m.url}" alt="${m.name}" referrerpolicy="no-referrer" onerror="this.onerror=null;this.src='${fallback}';" />
                  <span class="rarity-tag">${m.rarity}</span>
                  ${owned ? '' : '<div class="meme-lock-badge">🔒</div>'}
                </div>
                <div class="meme-body">
                  <strong style="font-size:14.5px;">${m.name}</strong>
                  <div style="font-size:12.2px;color:var(--text-muted);flex:1;">${m.caption}</div>
                  ${owned
                    ? `<div style="display:flex;gap:6px;">
                        <button type="button" class="btn ${equipped ? 'btn-success' : 'btn-outline'} btn-sm" style="flex:1;" data-equip-meme="${m.id}">${equipped ? '✅ Đang treo' : 'Gắn Avatar'}</button>
                        <button type="button" class="btn btn-outline btn-sm" data-preview-meme="${m.id}">🔍 Xem</button>
                      </div>`
                    : `<button type="button" class="btn btn-primary btn-sm" data-buy-meme="${m.id}" data-price="${m.price}">💰 Mua ${m.price} Xu</button>`
                  }
                </div>
              </div>
            `;
          }).join('')}
        </div>

        <!-- Shop Section 2: Avatars (including 10,000+ Xu Meme Avatars!) -->
        <div class="section-head"><h3 class="section-title">🎭 Đổi Avatar Nhân Vật & Avatar Meme Siêu Hiếm (10.000+ Xu)</h3></div>
        <div class="shop-grid">
          ${AVATARS.map(a => {
            const owned = p.ownedAvatars.includes(a.id);
            const equipped = !p.equippedMeme && p.avatar === a.id;
            const formattedPrice = a.price.toLocaleString('vi-VN');
            const avatarVisual = a.isMeme
              ? `<div style="position:relative;width:76px;height:76px;border-radius:50%;overflow:hidden;border:3px solid ${owned ? '#10b981' : '#f59e0b'};background:#0f172a;">
                   <img src="${a.id}" alt="${a.name}" referrerpolicy="no-referrer" style="width:100%;height:100%;object-fit:cover;${owned ? '' : 'filter:grayscale(0.55) brightness(0.75);'}" />
                   ${owned ? '' : '<span style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:22px;">🔒</span>'}
                 </div>`
              : `<div style="font-size:42px;">${a.id}</div>`;
            return `
              <div class="shop-item ${equipped ? 'equipped' : ''}" style="${a.isMeme ? 'border-color:#f59e0b;box-shadow:0 6px 18px rgba(245,158,11,0.14);' : ''}">
                ${a.rarity ? `<span class="pill" style="background:rgba(245,158,11,0.2);border-color:#f59e0b;font-size:11px;">${a.rarity}</span>` : ''}
                ${avatarVisual}
                <strong style="font-size:14px;">${a.name}</strong>
                ${equipped
                  ? '<span class="pill" style="background:rgba(16,185,129,0.16);border-color:rgba(16,185,129,0.45);">✅ Đang dùng</span>'
                  : owned
                    ? `<button type="button" class="btn btn-outline btn-sm" data-equip-av="${a.id}">Trang bị</button>`
                    : `<button type="button" class="btn btn-primary btn-sm" data-buy-av="${a.id}" data-price="${a.price}">💰 Đổi ${formattedPrice} Xu</button>`
                }
              </div>
            `;
          }).join('')}
        </div>

        <!-- Shop Section 3: Themes -->
        <div class="section-head"><h3 class="section-title">🎨 Chủ Đề Giao Diện (Themes)</h3></div>
        <div class="shop-grid">
          ${THEMES.map(t => {
            const owned = p.ownedThemes.includes(t.id);
            const equipped = p.theme === t.id;
            return `
              <div class="shop-item ${equipped ? 'equipped' : ''}">
                <div style="width:100%;height:52px;border-radius:12px;background:${t.preview};"></div>
                <strong style="font-size:14px;">${t.name}</strong>
                ${equipped
                  ? '<span class="pill" style="background:rgba(16,185,129,0.16);border-color:rgba(16,185,129,0.45);">✅ Đang dùng</span>'
                  : owned
                    ? `<button type="button" class="btn btn-outline btn-sm" data-equip-th="${t.id}">Áp dụng</button>`
                    : `<button type="button" class="btn btn-primary btn-sm" data-buy-th="${t.id}" data-price="${t.price}">💰 Đổi ${t.price} Xu</button>`
                }
              </div>
            `;
          }).join('')}
        </div>

        <!-- Shop Section 4: Titles -->
        <div class="section-head"><h3 class="section-title">🏅 Danh Hiệu Siêu Sao</h3></div>
        <div class="shop-grid">
          ${TITLES.map(ti => {
            const owned = p.ownedTitles.includes(ti.id);
            const equipped = p.title === ti.id;
            return `
              <div class="shop-item ${equipped ? 'equipped' : ''}">
                <div style="font-size:26px;">🏅</div>
                <strong style="font-size:14px;">${ti.id}</strong>
                ${equipped
                  ? '<span class="pill" style="background:rgba(16,185,129,0.16);border-color:rgba(16,185,129,0.45);">✅ Đang gắn</span>'
                  : owned
                    ? `<button type="button" class="btn btn-outline btn-sm" data-equip-ti="${ti.id}">Chọn danh hiệu</button>`
                    : `<button type="button" class="btn btn-primary btn-sm" data-buy-ti="${ti.id}" data-price="${ti.price}">💰 Đổi ${ti.price} Xu</button>`
                }
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;

    container.querySelector('#btnShopBack').onclick = () => App.Router.go('dashboard');
    container.querySelector('#btnSaveName').onclick = () => {
      const name = container.querySelector('#profileNameInput').value.trim();
      if (name) {
        App.Store.updateProfile({ name });
        App.Router.refreshTopbar();
        App.Audio.showToast(`✨ Đã đổi tên thành "${name}"!`);
      }
    };

    // Claim Achievement Rewards
    container.querySelectorAll('[data-claim-ach]').forEach(btn => {
      btn.onclick = () => {
        const ach = ACHIEVEMENTS.find(x => x.id === btn.dataset.claimAch);
        if (!ach || p.claimedAchievements.includes(ach.id)) return;
        p.claimedAchievements.push(ach.id);
        p.coins = (p.coins || 0) + ach.reward;
        App.Store.save();
        App.Audio.sfx.mastered();
        App.Audio.confetti(28);
        App.Audio.showToast(`🏆 Chúc mừng! Đạt "${ach.title}" (+${ach.reward} 💰 Xu)!`);
        App.Router.refreshTopbar();
        render(container);
      };
    });

    // Buy / Equip / Preview Memes
    container.querySelectorAll('[data-buy-meme]').forEach(btn => {
      btn.onclick = () => {
        const price = Number(btn.dataset.price);
        const meme = MEMES.find(m => m.id === btn.dataset.buyMeme);
        if (!meme) return;
        if (p.coins < price) {
          App.Audio.sfx.wrong();
          return App.Audio.showToast(`💰 Còn thiếu ${price - p.coins} Xu nữa mới mở khóa được "${meme.name}"!`);
        }
        p.coins -= price;
        p.ownedMemes.push(meme.id);
        p.equippedMeme = meme.id;
        App.Store.save();
        App.Audio.sfx.mastered();
        App.Audio.confetti(38);
        App.Audio.showToast(`🎉 Đã mở khóa Meme hiếm "${meme.name}"!`);
        App.Router.refreshTopbar();
        render(container);
        openMemeModal(meme);
      };
    });

    container.querySelectorAll('[data-equip-meme]').forEach(btn => {
      btn.onclick = () => {
        const id = btn.dataset.equipMeme;
        p.equippedMeme = (p.equippedMeme === id) ? null : id;
        App.Store.save();
        App.Audio.sfx.flip();
        render(container);
      };
    });

    container.querySelectorAll('[data-preview-meme]').forEach(el => {
      el.onclick = () => {
        const meme = MEMES.find(m => m.id === el.dataset.previewMeme);
        if (!meme) return;
        if (!p.ownedMemes.includes(meme.id)) {
          return App.Audio.showToast(`🔒 Hãy tiết kiệm đủ ${meme.price} Xu để mở khóa "${meme.name}" nhé!`);
        }
        openMemeModal(meme);
      };
    });

    container.querySelectorAll('[data-equip-av]').forEach(btn => {
      btn.onclick = () => {
        App.Store.updateProfile({ avatar: btn.dataset.equipAv, equippedMeme: null });
        App.Audio.sfx.flip();
        App.Router.refreshTopbar();
        render(container);
      };
    });
    container.querySelectorAll('[data-buy-av]').forEach(btn => {
      btn.onclick = () => {
        const price = Number(btn.dataset.price);
        if (p.coins < price) return App.Audio.showToast('💰 Ca chưa đủ xu, vào chơi Mini Game kiếm thêm nhé!');
        p.coins -= price;
        p.ownedAvatars.push(btn.dataset.buyAv);
        p.avatar = btn.dataset.buyAv;
        p.equippedMeme = null;
        App.Store.save();
        App.Audio.sfx.coin();
        App.Audio.confetti(20);
        App.Router.refreshTopbar();
        render(container);
      };
    });

    container.querySelectorAll('[data-equip-th]').forEach(btn => {
      btn.onclick = () => {
        App.Store.updateProfile({ theme: btn.dataset.equipTh });
        App.Router.applyTheme();
        App.Audio.sfx.flip();
        render(container);
      };
    });
    container.querySelectorAll('[data-buy-th]').forEach(btn => {
      btn.onclick = () => {
        const price = Number(btn.dataset.price);
        if (p.coins < price) return App.Audio.showToast('💰 Ca chưa đủ xu, vào chơi Mini Game kiếm thêm nhé!');
        p.coins -= price;
        p.ownedThemes.push(btn.dataset.buyTh);
        p.theme = btn.dataset.buyTh;
        App.Store.save();
        App.Router.applyTheme();
        App.Audio.sfx.coin();
        App.Audio.confetti(22);
        App.Router.refreshTopbar();
        render(container);
      };
    });

    container.querySelectorAll('[data-equip-ti]').forEach(btn => {
      btn.onclick = () => {
        App.Store.updateProfile({ title: btn.dataset.equipTi });
        App.Audio.sfx.flip();
        render(container);
      };
    });
    container.querySelectorAll('[data-buy-ti]').forEach(btn => {
      btn.onclick = () => {
        const price = Number(btn.dataset.price);
        if (p.coins < price) return App.Audio.showToast('💰 Ca chưa đủ xu, học thêm thẻ hoặc chơi game nhé!');
        p.coins -= price;
        p.ownedTitles.push(btn.dataset.buyTi);
        p.title = btn.dataset.buyTi;
        App.Store.save();
        App.Audio.sfx.coin();
        App.Audio.confetti(22);
        App.Router.refreshTopbar();
        render(container);
      };
    });
  }

  App.Shop = { mount };
})(window.LuyenTuKids);
