// ============================================================================
// shop.js — IELTS Profile, Target Band Selector & Unlockable Study Desk Themes
// ============================================================================
window.LuyenTuIELTS = window.LuyenTuIELTS || {};

(function (App) {
  const AVATARS = [
    { id: '🎓', name: 'Học Giả IELTS', price: 0 },
    { id: '🦉', name: 'Cú Thông Thái', price: 0 },
    { id: '🏛️', name: 'Oxford Scholar', price: 30 },
    { id: '💼', name: 'Chuyên Gia Toàn Cầu', price: 40 },
    { id: '🧠', name: 'Chiến Lược Gia', price: 45 },
    { id: '🚀', name: 'Bứt Phá Band 8.5', price: 55 },
    { id: '🦁', name: 'Bản Lĩnh Cambridge', price: 65 },
    { id: '👑', name: 'Huyền Thoại 9.0', price: 90 }
  ];

  const THEMES = [
    { id: 'default', name: '📘 Oxford Classic (Mặc định)', preview: 'linear-gradient(135deg,#0f172a,#1d4ed8)', price: 0 },
    { id: 'cambridge', name: '🌿 Cambridge Teal', preview: 'linear-gradient(135deg,#0f766e,#0ea5e9)', price: 35 },
    { id: 'paper', name: '📜 Warm Paper (Chống mỏi mắt)', preview: 'linear-gradient(135deg,#92400e,#f59e0b)', price: 35 },
    { id: 'royal', name: '💜 Academic Violet', preview: 'linear-gradient(135deg,#5b21b6,#6366f1)', price: 45 },
    { id: 'midnight', name: '🌙 Midnight Focus (Dark Mode)', preview: 'linear-gradient(135deg,#090e1a,#3b82f6)', price: 50 }
  ];

  const TITLES = [
    { id: 'Band 6.5 Climber', price: 0 },
    { id: 'Band 7.0 Strategist', price: 35 },
    { id: 'Band 7.5 Paraphraser', price: 50 },
    { id: 'Lexical Resource 8.0', price: 75 },
    { id: 'IELTS Master 8.5+', price: 110 }
  ];

  function mount(container) { render(container); }

  function render(container) {
    const p = App.Store.getProfile();
    const g = App.Store.getGlobalStats();

    container.innerHTML = `
      <div style="max-width:1020px;margin:0 auto;">
        <div class="card" style="padding:20px 22px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:16px;margin-bottom:20px;">
          <div style="display:flex;align-items:center;gap:14px;flex-wrap:wrap;">
            <div style="width:62px;height:62px;border-radius:18px;background:var(--surface-tint);border:2px solid var(--primary);font-size:32px;display:flex;align-items:center;justify-content:center;">
              ${p.avatar}
            </div>
            <div>
              <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                <input id="profileNameInput" value="${p.name}" maxlength="26" style="font-size:18px;font-weight:900;border:1.5px solid var(--border);border-radius:10px;padding:4px 10px;background:var(--surface-soft);max-width:190px;" />
                <select id="targetBandSelect" style="padding:5px 10px;border-radius:10px;border:1.5px solid var(--border);background:var(--surface-soft);font-weight:800;font-size:13px;">
                  ${['6.5', '7.0', '7.5', '8.0', '8.5'].map(b => `<option value="${b}" ${p.targetBand === b ? 'selected' : ''}>Mục tiêu Band ${b}</option>`).join('')}
                </select>
                <button type="button" class="btn btn-outline btn-sm" id="btnSaveProfile">💾 Lưu hồ sơ</button>
              </div>
              <div style="margin-top:7px;display:flex;gap:8px;flex-wrap:wrap;">
                <span class="pill pill-band">🎯 Lexical Est: Band ${g.estBand}</span>
                <span class="pill">🏅 ${p.title}</span>
                <span class="pill" style="background:rgba(245,158,11,0.16);border-color:rgba(245,158,11,0.45);">💰 ${p.coins} Xu</span>
              </div>
            </div>
          </div>
          <button type="button" class="btn btn-outline btn-sm" id="btnShopBack">← Về Trang Chủ</button>
        </div>

        <div class="section-head"><h3 class="section-title">🎨 Chủ Đề Phòng Học IELTS (Themes)</h3></div>
        <div class="shop-grid">
          ${THEMES.map(t => {
            const owned = p.ownedThemes.includes(t.id);
            const equipped = p.theme === t.id;
            return `
              <div class="shop-item ${equipped ? 'equipped' : ''}">
                <div style="width:100%;height:52px;border-radius:11px;background:${t.preview};"></div>
                <strong style="font-size:13.8px;">${t.name}</strong>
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

        <div class="section-head"><h3 class="section-title">🎭 Biểu Tượng Hồ Sơ (Avatars)</h3></div>
        <div class="shop-grid">
          ${AVATARS.map(a => {
            const owned = p.ownedAvatars.includes(a.id);
            const equipped = p.avatar === a.id;
            return `
              <div class="shop-item ${equipped ? 'equipped' : ''}">
                <div style="font-size:40px;">${a.id}</div>
                <strong style="font-size:14px;">${a.name}</strong>
                ${equipped
                  ? '<span class="pill" style="background:rgba(16,185,129,0.16);border-color:rgba(16,185,129,0.45);">✅ Đang dùng</span>'
                  : owned
                    ? `<button type="button" class="btn btn-outline btn-sm" data-equip-av="${a.id}">Trang bị</button>`
                    : `<button type="button" class="btn btn-primary btn-sm" data-buy-av="${a.id}" data-price="${a.price}">💰 Đổi ${a.price} Xu</button>`
                }
              </div>
            `;
          }).join('')}
        </div>

        <div class="section-head"><h3 class="section-title">🏅 Danh Hiệu Band IELTS</h3></div>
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
                    ? `<button type="button" class="btn btn-outline btn-sm" data-equip-ti="${ti.id}">Gắn danh hiệu</button>`
                    : `<button type="button" class="btn btn-primary btn-sm" data-buy-ti="${ti.id}" data-price="${ti.price}">💰 Đổi ${ti.price} Xu</button>`
                }
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;

    container.querySelector('#btnShopBack').onclick = () => App.Router.go('dashboard');
    container.querySelector('#btnSaveProfile').onclick = () => {
      const name = container.querySelector('#profileNameInput').value.trim() || 'IELTS Fighter';
      const targetBand = container.querySelector('#targetBandSelect').value;
      App.Store.updateProfile({ name, targetBand });
      App.Router.refreshTopbar();
      App.Audio.showToast(`✨ Đã lưu hồ sơ: ${name} (Mục tiêu Band ${targetBand})!`);
    };

    container.querySelectorAll('[data-equip-av]').forEach(btn => {
      btn.onclick = () => { App.Store.updateProfile({ avatar: btn.dataset.equipAv }); App.Audio.sfx.flip(); App.Router.refreshTopbar(); render(container); };
    });
    container.querySelectorAll('[data-buy-av]').forEach(btn => {
      btn.onclick = () => {
        const price = Number(btn.dataset.price);
        if (p.coins < price) return App.Audio.showToast('💰 Bạn chưa đủ xu, luyện thêm Flashcard hoặc Mini Game nhé!');
        p.coins -= price; p.ownedAvatars.push(btn.dataset.buyAv); p.avatar = btn.dataset.buyAv;
        App.Store.save(); App.Audio.sfx.coin(); App.Audio.confetti(20); App.Router.refreshTopbar(); render(container);
      };
    });

    container.querySelectorAll('[data-equip-th]').forEach(btn => {
      btn.onclick = () => { App.Store.updateProfile({ theme: btn.dataset.equipTh }); App.Router.applyTheme(); App.Audio.sfx.flip(); render(container); };
    });
    container.querySelectorAll('[data-buy-th]').forEach(btn => {
      btn.onclick = () => {
        const price = Number(btn.dataset.price);
        if (p.coins < price) return App.Audio.showToast('💰 Bạn chưa đủ xu, luyện thêm Mini Game kiếm xu nhé!');
        p.coins -= price; p.ownedThemes.push(btn.dataset.buyTh); p.theme = btn.dataset.buyTh;
        App.Store.save(); App.Router.applyTheme(); App.Audio.sfx.coin(); App.Audio.confetti(22); App.Router.refreshTopbar(); render(container);
      };
    });

    container.querySelectorAll('[data-equip-ti]').forEach(btn => {
      btn.onclick = () => { App.Store.updateProfile({ title: btn.dataset.equipTi }); App.Audio.sfx.flip(); render(container); };
    });
    container.querySelectorAll('[data-buy-ti]').forEach(btn => {
      btn.onclick = () => {
        const price = Number(btn.dataset.price);
        if (p.coins < price) return App.Audio.showToast('💰 Bạn chưa đủ xu, chinh phục thêm từ IELTS nhé!');
        p.coins -= price; p.ownedTitles.push(btn.dataset.buyTi); p.title = btn.dataset.buyTi;
        App.Store.save(); App.Audio.sfx.coin(); App.Audio.confetti(22); App.Router.refreshTopbar(); render(container);
      };
    });
  }

  App.Shop = { mount };
})(window.LuyenTuIELTS);
