// ============================================================================
// shop.js — Kid-Friendly Gamification Shop (Avatars, Themes, Titles & Records)
// ============================================================================
window.LuyenTuKids = window.LuyenTuKids || {};

(function (App) {
  const AVATARS = [
    { id: '🚀', name: 'Phi Hành Gia', price: 0 },
    { id: '🦊', name: 'Cáo Thông Minh', price: 0 },
    { id: '🦸', name: 'Siêu Anh Hùng', price: 25 },
    { id: '🧙', name: 'Pháp Sư Từ Vựng', price: 35 },
    { id: '🤖', name: 'Robot AI Nhí', price: 40 },
    { id: '🐱', name: 'Mèo Học Giỏi', price: 30 },
    { id: '🦄', name: 'Kỳ Lân Phép Thuật', price: 50 },
    { id: '🐉', name: 'Rồng Con Dũng Cảm', price: 65 }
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

  function mount(container) {
    render(container);
  }

  function render(container) {
    const p = App.Store.getProfile();
    const g = App.Store.getGlobalStats();

    container.innerHTML = `
      <div style="max-width:1020px;margin:0 auto;">
        <!-- Profile Banner -->
        <div class="card" style="padding:20px 22px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:16px;margin-bottom:20px;">
          <div style="display:flex;align-items:center;gap:14px;">
            <div style="width:64px;height:64px;border-radius:20px;background:var(--surface-tint);border:2px solid var(--primary);font-size:34px;display:flex;align-items:center;justify-content:center;">
              ${p.avatar}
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
              </div>
            </div>
          </div>
          <button type="button" class="btn btn-outline btn-sm" id="btnShopBack">← Về Trang Chủ</button>
        </div>

        <!-- Shop Section 1: Avatars -->
        <div class="section-head"><h3 class="section-title">🎭 Đổi Avatar Nhân Vật</h3></div>
        <div class="shop-grid">
          ${AVATARS.map(a => {
            const owned = p.ownedAvatars.includes(a.id);
            const equipped = p.avatar === a.id;
            return `
              <div class="shop-item ${equipped ? 'equipped' : ''}">
                <div style="font-size:42px;">${a.id}</div>
                <strong style="font-size:14.5px;">${a.name}</strong>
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

        <!-- Shop Section 2: Themes -->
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

        <!-- Shop Section 3: Titles -->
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

    container.querySelectorAll('[data-equip-av]').forEach(btn => {
      btn.onclick = () => {
        App.Store.updateProfile({ avatar: btn.dataset.equipAv });
        App.Audio.sfx.flip();
        App.Router.refreshTopbar();
        render(container);
      };
    });
    container.querySelectorAll('[data-buy-av]').forEach(btn => {
      btn.onclick = () => {
        const price = Number(btn.dataset.price);
        if (p.coins < price) return App.Audio.showToast('💰 Bé chưa đủ xu, vào chơi Mini Game kiếm thêm nhé!');
        p.coins -= price;
        p.ownedAvatars.push(btn.dataset.buyAv);
        p.avatar = btn.dataset.buyAv;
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
        if (p.coins < price) return App.Audio.showToast('💰 Bé chưa đủ xu, vào chơi Mini Game kiếm thêm nhé!');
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
        if (p.coins < price) return App.Audio.showToast('💰 Bé chưa đủ xu, học thêm thẻ hoặc chơi game nhé!');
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
