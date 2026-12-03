/**
 * 仙台・銀山溫泉 雙人旅誌 v3.0 — 核心互動引擎
 * Zero-Build Native ES6 · Offline-First PWA · Google Sheets Cloud Sync
 */
(function () {
  'use strict';

  const DATA = window.HANDBOOK_DATA || {};
  const DEFAULT_GAS_URL = 'https://script.google.com/macros/s/AKfycbyn9Yqa_S7KqVzId8D6VGOdNWukyyftw_nyMziPIkFaCFr6QlCDOc-C0rxBcDuTlszm/exec';
  const GAS_ROOM_ID = 'sendai_2027_couple';

  // ==================== Safe Storage (沙盒/隱私模式防呆) ====================
  const memStore = {};
  const safeStorage = {
    get(key) {
      try { return window.localStorage.getItem(key); } catch (_) { return memStore[key] ?? null; }
    },
    set(key, val) {
      memStore[key] = String(val);
      try { window.localStorage.setItem(key, String(val)); } catch (_) {}
    },
    remove(key) {
      delete memStore[key];
      try { window.localStorage.removeItem(key); } catch (_) {}
    }
  };

  function haptic(ms = 6) {
    try { if (navigator.vibrate) navigator.vibrate(ms); } catch (_) {}
  }

  function escHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatNum(n) {
    return Math.round(Number(n) || 0).toLocaleString('en-US');
  }

  // ==================== Toast & Modal Helpers ====================
  const toastEl = document.getElementById('app-toast');
  let toastTimer = null;

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2400);
  }

  function syncBodyLock() {
    const anyOpen = !!document.querySelector('.modal-backdrop.open');
    document.body.classList.toggle('modal-open', anyOpen);
  }

  function openModal(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.add('open');
    el.setAttribute('aria-hidden', 'false');
    syncBodyLock();
  }

  function closeModal(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.remove('open');
    el.setAttribute('aria-hidden', 'true');
    if (id === 'modal-phrase' || id === 'modal-driver') stopSpeech();
    syncBodyLock();
  }

  function closeAllModals() {
    document.querySelectorAll('.modal-backdrop.open').forEach((m) => {
      m.classList.remove('open');
      m.setAttribute('aria-hidden', 'true');
    });
    stopSpeech();
    syncBodyLock();
  }

  document.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      haptic(5);
      closeModal(btn.dataset.closeModal);
    });
  });

  document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) closeModal(backdrop.id);
    });
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAllModals();
  });

  // Confirm Dialog
  let pendingConfirmCb = null;
  function askConfirm(msg, onConfirm) {
    const msgEl = document.getElementById('confirm-msg');
    if (msgEl) msgEl.textContent = msg;
    pendingConfirmCb = onConfirm;
    openModal('modal-confirm');
  }

  document.getElementById('btn-confirm-cancel')?.addEventListener('click', () => {
    pendingConfirmCb = null;
    closeModal('modal-confirm');
  });

  document.getElementById('btn-confirm-ok')?.addEventListener('click', () => {
    haptic(8);
    const cb = pendingConfirmCb;
    pendingConfirmCb = null;
    closeModal('modal-confirm');
    if (typeof cb === 'function') cb();
  });

  // ==================== 雙主題一鍵切換（方案 A 夜・藍調 ⇄ 方案 B 晝・和紙） ====================
  const ICON_LANTERN = '<svg class="icon-svg" style="width:14px;height:14px;" viewBox="0 0 24 24"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>';
  const ICON_SUN = '<svg class="icon-svg" style="width:14px;height:14px;" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';

  let currentTheme = safeStorage.get('sendai_theme_v3') || 'taisho';

  function applyTheme(theme, announce = false) {
    currentTheme = theme === 'washi' ? 'washi' : 'taisho';
    document.documentElement.setAttribute('data-theme', currentTheme);
    safeStorage.set('sendai_theme_v3', currentTheme);

    const metaTheme = document.getElementById('meta-theme-color');
    if (metaTheme) metaTheme.setAttribute('content', currentTheme === 'washi' ? '#f5f1e8' : '#10151f');

    const iconEl = document.getElementById('theme-toggle-icon');
    const labelEl = document.getElementById('theme-toggle-label');
    if (iconEl) iconEl.innerHTML = currentTheme === 'taisho' ? ICON_LANTERN : ICON_SUN;
    if (labelEl) labelEl.textContent = currentTheme === 'taisho' ? '夜・藍調' : '晝・和紙';

    if (announce) {
      showToast(currentTheme === 'taisho'
        ? '已切換方案 A：夜・銀山藍調（大正旅誌）'
        : '已切換方案 B：晝・和紙雪白（戶外高對比）');
    }
  }

  document.getElementById('btn-theme-toggle')?.addEventListener('click', () => {
    haptic(6);
    const next = currentTheme === 'taisho' ? 'washi' : 'taisho';
    if (document.startViewTransition) {
      document.startViewTransition(() => applyTheme(next, true));
    } else {
      applyTheme(next, true);
    }
  });

  applyTheme(currentTheme, false);

  // ==================== Battery-Smart Snow Canvas ====================
  (function initSnow() {
    const canvas = document.getElementById('snow-canvas');
    if (!canvas) return;
    const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);
    let rafId = null;
    const count = 26;
    const flakes = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 1.6 + 0.6,
      vy: Math.random() * 0.45 + 0.22,
      vx: (Math.random() - 0.5) * 0.25,
      a: Math.random() * 0.35 + 0.14
    }));

    window.addEventListener('resize', () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    });

    function tick() {
      if (document.hidden) {
        rafId = null;
        return;
      }
      ctx.clearRect(0, 0, w, h);
      if (currentTheme === 'taisho') {
        for (const f of flakes) {
          f.y += f.vy;
          f.x += f.vx;
          if (f.y > h) { f.y = -4; f.x = Math.random() * w; }
          if (f.x > w) f.x = 0;
          if (f.x < 0) f.x = w;
          ctx.beginPath();
          ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(250, 245, 236, ${f.a})`;
          ctx.fill();
        }
      }
      rafId = requestAnimationFrame(tick);
    }

    document.addEventListener('visibilitychange', () => {
      if (!document.hidden && !rafId) rafId = requestAnimationFrame(tick);
    });
    rafId = requestAnimationFrame(tick);
  })();

  // ==================== Navigation (Mobile Dock + Desktop Bar) ====================
  let activeTab = 'itinerary';
  const walletFab = document.getElementById('btn-wallet-fab');

  function switchTab(tabName) {
    activeTab = tabName;
    document.querySelectorAll('.tab-pane').forEach((p) => {
      p.classList.toggle('active', p.id === `pane-${tabName}`);
    });
    document.querySelectorAll('.dock-btn, .desktop-nav-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.tab === tabName);
    });
    if (walletFab) walletFab.classList.toggle('visible', tabName === 'wallet');
    window.scrollTo(0, 0);
  }

  document.querySelectorAll('.dock-btn, .desktop-nav-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      haptic(5);
      switchTab(btn.dataset.tab);
    });
  });

  // Pocket Sub-Tabs
  document.querySelectorAll('#pocket-sub-nav .sub-tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      haptic(5);
      const sub = btn.dataset.sub;
      document.querySelectorAll('#pocket-sub-nav .sub-tab-btn').forEach((b) => {
        const isMatch = b === btn;
        b.classList.toggle('active', isMatch);
        b.setAttribute('aria-selected', String(isMatch));
      });
      document.querySelectorAll('#pane-pocket .sub-pane').forEach((p) => {
        p.classList.toggle('active', p.id === `sub-${sub}`);
      });
    });
  });

  // ==================== Weather Modal ====================
  function renderWeatherModal() {
    const list = document.getElementById('wx-list');
    if (!list) return;
    const rows = DATA.weatherForecast || [];
    const iconMap = {
      sun: '☀️',
      'sun-cloud': '⛅',
      snow: '❄️'
    };
    list.innerHTML = rows.map((r) => `
      <div class="wx-row">
        <div>
          <div style="display:flex;align-items:center;gap:6px;">
            <span class="exp-day-pill">${escHtml(r.day)}</span>
            <strong style="font-size:13.5px;">${escHtml(r.date)}</strong>
            <span style="font-size:12.5px;color:var(--ink-secondary);">${iconMap[r.icon] || '⛅'} ${escHtml(r.cond)}</span>
          </div>
          <div style="font-size:12px;color:var(--ink-muted);margin-top:3px;">${escHtml(r.loc)}</div>
        </div>
        <div style="text-align:right;flex-shrink:0;">
          <div style="font-family:var(--font-mono);font-size:13.5px;font-weight:700;color:var(--accent);">${escHtml(r.temp)}</div>
          <div style="font-size:11px;color:var(--ink-muted);">${escHtml(r.pop)}</div>
        </div>
      </div>
    `).join('');
  }

  document.getElementById('btn-open-wx')?.addEventListener('click', () => {
    haptic(5);
    renderWeatherModal();
    openModal('modal-wx');
  });

  // ==================== Live FX Currency Engine ====================
  let fxState = { rate: DATA.tripMeta?.defaultFxRate || 0.215, source: '預設參考匯率' };
  try {
    const savedFx = safeStorage.get('sendai_fx_v3');
    if (savedFx) {
      const parsed = JSON.parse(savedFx);
      if (parsed && parsed.rate > 0.05 && parsed.rate < 1) fxState = parsed;
    }
  } catch (_) {}

  let isJpyLeft = true;
  const fxLeftInput = document.getElementById('fx-left-input');
  const fxRightInput = document.getElementById('fx-right-input');
  const fxLeftLabel = document.getElementById('fx-left-label');
  const fxRightLabel = document.getElementById('fx-right-label');

  function saveFxState() {
    safeStorage.set('sendai_fx_v3', JSON.stringify(fxState));
  }

  function syncFxUI() {
    const pillEl = document.getElementById('pill-fx-rate');
    if (pillEl) pillEl.textContent = `NT$${(fxState.rate * 100).toFixed(1)}`;
    const valEl = document.getElementById('fx-rate-val');
    if (valEl) valEl.textContent = fxState.rate.toFixed(4);
    const srcEl = document.getElementById('fx-rate-source');
    if (srcEl) srcEl.textContent = fxState.source;
    calcFxFromLeft();
    renderWallet();
  }

  function calcFxFromLeft() {
    if (!fxLeftInput || !fxRightInput) return;
    const v = parseFloat(fxLeftInput.value) || 0;
    fxRightInput.value = isJpyLeft ? Math.round(v * fxState.rate) : Math.round(v / fxState.rate);
  }

  function calcFxFromRight() {
    if (!fxLeftInput || !fxRightInput) return;
    const v = parseFloat(fxRightInput.value) || 0;
    fxLeftInput.value = isJpyLeft ? Math.round(v / fxState.rate) : Math.round(v * fxState.rate);
  }

  async function fetchLiveFxRate(manual = false) {
    const srcEl = document.getElementById('fx-rate-source');
    if (manual && srcEl) srcEl.textContent = '正在取得最新即時匯率...';
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 4000);
    try {
      const res = await fetch('https://open.er-api.com/v6/latest/JPY', { signal: controller.signal });
      clearTimeout(timer);
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const json = await res.json();
      const twd = json?.rates?.TWD;
      if (twd && twd > 0.1 && twd < 0.5) {
        fxState.rate = Number(twd.toFixed(4));
        const now = new Date();
        const hh = String(now.getHours()).padStart(2, '0');
        const mm = String(now.getMinutes()).padStart(2, '0');
        fxState.source = `即時匯率（${now.getMonth() + 1}/${now.getDate()} ${hh}:${mm} 更新）`;
        saveFxState();
        syncFxUI();
        if (manual) showToast(`✓ 已更新即時匯率：¥100 ≈ NT$ ${(fxState.rate * 100).toFixed(2)}`);
        return true;
      }
      throw new Error('Invalid payload');
    } catch (_) {
      clearTimeout(timer);
      if (manual) {
        if (srcEl) srcEl.textContent = fxState.source + '（目前離線）';
        showToast('目前離線或無法連線匯率服務，沿用已快取匯率');
      }
      return false;
    }
  }

  document.getElementById('btn-open-fx')?.addEventListener('click', () => {
    haptic(5);
    syncFxUI();
    openModal('modal-fx');
  });

  fxLeftInput?.addEventListener('input', calcFxFromLeft);
  fxRightInput?.addEventListener('input', calcFxFromRight);

  document.getElementById('fx-swap-btn')?.addEventListener('click', () => {
    haptic(5);
    isJpyLeft = !isJpyLeft;
    if (fxLeftLabel) fxLeftLabel.textContent = isJpyLeft ? '日圓 JPY (¥)' : '台幣 TWD (NT$)';
    if (fxRightLabel) fxRightLabel.textContent = isJpyLeft ? '台幣 TWD (NT$)' : '日圓 JPY (¥)';
    const tmp = fxLeftInput.value;
    fxLeftInput.value = fxRightInput.value;
    fxRightInput.value = tmp;
  });

  document.querySelectorAll('#fx-presets .seg-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      haptic(5);
      if (!isJpyLeft) document.getElementById('fx-swap-btn').click();
      fxLeftInput.value = btn.dataset.val;
      calcFxFromLeft();
    });
  });

  document.getElementById('fx-minus')?.addEventListener('click', () => {
    haptic(5);
    fxState.rate = Math.max(0.1, Number((fxState.rate - 0.001).toFixed(4)));
    fxState.source = '手動微調匯率';
    saveFxState();
    syncFxUI();
  });

  document.getElementById('fx-plus')?.addEventListener('click', () => {
    haptic(5);
    fxState.rate = Math.min(0.5, Number((fxState.rate + 0.001).toFixed(4)));
    fxState.source = '手動微調匯率';
    saveFxState();
    syncFxUI();
  });

  document.getElementById('fx-fetch-live')?.addEventListener('click', () => {
    haptic(6);
    fetchLiveFxRate(true);
  });

  document.getElementById('fx-to-wallet')?.addEventListener('click', () => {
    haptic(8);
    const jpyVal = isJpyLeft ? Math.round(parseFloat(fxLeftInput.value) || 1000) : Math.round(parseFloat(fxRightInput.value) || 1000);
    closeModal('modal-fx');
    openExpenseModal({
      title: '',
      amount: jpyVal,
      currency: 'JPY',
      category: '購物/伴手禮',
      note: '由換匯計算機帶入'
    });
  });

  // ==================== Map Query Cleaner ====================
  function getCleanMapQuery(rawQ, rawTitle) {
    let q = (rawQ || '').trim();
    if (q.includes('·')) q = q.split('·')[0].trim();
    if (!q) q = (rawTitle || '').trim();
    q = q.replace(/【[^】]+】/g, '').replace(/（[^）]+）/g, ' ').replace(/\([^)]+\)/g, ' ').replace(/[➔\->✓·／:：]/g, ' ').replace(/\s+/g, ' ').trim();
    if (q.includes('仙台東大都會')) return 'ホテルメトロポリタン仙台イースト Hotel Metropolitan Sendai East';
    if (q.includes('御宿やなだ屋') || q.includes('銀山溫泉')) return '銀山温泉 御宿 やなだ屋 Yamagata Obanazawa Ginzan Onsen';
    if (q.includes('大和ROYNET')) return 'ダイワロイネットホテル仙台西口 PREMIER';
    if (q.includes('牛舌通')) return '仙台駅 牛たん通り';
    if (q.includes('仙台機場') || q.includes('JX862') || q.includes('JX863')) return '仙台空港 Sendai Airport';
    return q || '仙台駅 Sendai Station';
  }

  function mapUrlFor(rawQ, rawTitle) {
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(getCleanMapQuery(rawQ, rawTitle))}`;
  }

  // ==================== TAB 1: 行程 (Itinerary + Now & Next + Swipe) ====================
  let currentDay = 0;
  let tripDays = [];

  function loadDays() {
    try {
      const saved = safeStorage.get('sendai_itinerary_v28') || safeStorage.get('sendai_itinerary_v27');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          tripDays = parsed;
          return;
        }
      }
    } catch (_) {}
    tripDays = JSON.parse(JSON.stringify(DATA.days || []));
  }
  loadDays();

  function parseTimeSpan(tStr) {
    if (!tStr) return { sMin: null, eMin: null };
    const norm = String(tStr).replace(/[—–~～－]/g, '-');
    const m = norm.match(/(\d{1,2})[:：](\d{2})/g);
    if (!m || !m.length) return { sMin: null, eMin: null };
    const toMin = (s) => {
      const p = s.split(/[:：]/);
      return parseInt(p[0], 10) * 60 + parseInt(p[1], 10);
    };
    const sMin = toMin(m[0]);
    const eMin = m.length >= 2 ? toMin(m[1]) : sMin + 60;
    return { sMin, eMin: eMin >= sMin ? eMin : sMin + 60 };
  }

  function sortDayItems(dIdx) {
    if (!tripDays[dIdx]?.items) return;
    tripDays[dIdx].items.sort((a, b) => {
      const sa = parseTimeSpan(a.time).sMin;
      const sb = parseTimeSpan(b.time).sMin;
      if (sa === null && sb === null) return 0;
      if (sa === null) return 1;
      if (sb === null) return -1;
      return sa - sb;
    });
  }

  function saveDays(skipCloud = false) {
    safeStorage.set('sendai_itinerary_v28', JSON.stringify(tripDays));
    updateNowNext();
    if (!skipCloud) scheduleCloudPush();
  }

  function updateNowNext() {
    const kickerEl = document.getElementById('now-kicker');
    const titleEl = document.getElementById('now-spot-title');
    const timeEl = document.getElementById('now-spot-time');
    const descEl = document.getElementById('now-spot-desc');
    const mapEl = document.getElementById('now-map-link');
    const nextTagEl = document.getElementById('next-tag');
    const nextTitleEl = document.getElementById('next-spot-title');
    const nextTimeEl = document.getElementById('next-spot-time');
    if (!titleEl || !tripDays.length) return;

    const now = new Date();
    const todayMid = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
    const startMid = new Date(2027, 2, 27).getTime();
    const endMid = new Date(2027, 2, 31).getTime();

    if (todayMid < startMid) {
      const diff = Math.max(1, Math.round((startMid - todayMid) / 86400000));
      kickerEl.textContent = `COUNTDOWN · D-${diff}`;
      let title = '歲末冬夜 · 跨越年輪後的東北之約';
      let desc = '機票與三間旅宿皆已訂妥，靜靜期待銀山溫泉的藍調雪景與仙台炭火牛舌香。';
      let q = '銀山温泉 御宿 やなだ屋';
      if (diff <= 1) {
        title = '明日啟程 · 今晚早點睡，明天仙台見！';
        desc = '11:50 星宇 JX862 即將起飛，再核對一次護照與行動電源，開啟五天四夜浪漫旅程。';
        q = '仙台空港 Sendai Airport';
      } else if (diff <= 14) {
        title = '行前最終章 · 行李箱裡裝滿期待';
        desc = `倒數最後 ${diff} 天！確認日圓現鈔、防滑靴與御宿やなだ屋大石田接駁預約。`;
      } else if (diff <= 45) {
        title = '春櫻未滿 · 東北旅途已清晰可聞';
        desc = '趁行前逛逛「探店」名單，把想吃的仙台牛舌、松島牡蠣一鍵排進時間軸！';
        q = '仙台駅 牛たん通り';
      }
      titleEl.textContent = title;
      timeEl.textContent = `距離 2027.03.27 啟程 · 還有 ${diff} 天`;
      descEl.textContent = desc;
      mapEl.href = mapUrlFor(q, title);
      nextTagEl.textContent = 'FIRST STOP';
      nextTitleEl.textContent = '星宇航空 JX862 桃園 ➔ 仙台 (SDJ)';
      nextTimeEl.textContent = '3/27 11:50';
      return;
    }

    if (todayMid > endMid) {
      const passed = Math.max(1, Math.round((todayMid - endMid) / 86400000));
      kickerEl.textContent = `MEMORIES · DAY +${passed}`;
      titleEl.textContent = '旅途餘溫 · 珍藏屬於兩人的東北記憶';
      timeEl.textContent = `2027.03.27–03.31 · 旅程圓滿後第 ${passed} 天`;
      descEl.textContent = '銀山川畔的瓦斯燈、松島灣海風與仙台牛舌香氣，都永遠保存在這本旅誌裡。';
      mapEl.href = mapUrlFor('銀山温泉 Ginzan Onsen', '');
      nextTagEl.textContent = 'ARCHIVE';
      nextTitleEl.textContent = '仙台 · 松島 · 銀山溫泉 5天4夜圓滿珍藏';
      nextTimeEl.textContent = '永久保存';
      return;
    }

    // Active Trip Mode (2027-03-27 ~ 2027-03-31)
    const dateKey = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
    const dIdx = Math.max(0, tripDays.findIndex((d) => d.fullDate === dateKey));
    const items = tripDays[dIdx]?.items || [];
    const nowMin = now.getHours() * 60 + now.getMinutes();

    let nowItem = null;
    let nextItem = null;
    let status = '進行中';

    for (let i = 0; i < items.length; i++) {
      const sp = parseTimeSpan(items[i].time);
      if (sp.sMin !== null && nowMin >= sp.sMin && nowMin < sp.eMin) {
        nowItem = items[i];
        nextItem = items[i + 1] || tripDays[dIdx + 1]?.items?.[0] || null;
        status = items[i].tag || '進行中';
        break;
      }
      if (sp.sMin !== null && nowMin < sp.sMin) {
        nowItem = {
          title: `準備前往 · ${items[i].title}`,
          time: items[i].time,
          note: items[i].note || '點擊右側地標開啟 Google 地圖導航。',
          q: items[i].q
        };
        nextItem = items[i];
        status = '即將開始';
        break;
      }
    }

    if (!nowItem) {
      nowItem = {
        title: '晚間休憩 · 享受旅宿靜謐時光',
        time: '晚間時段',
        note: '今日行程已圓滿結束，好好泡湯休息迎接明天吧。',
        q: dIdx === 2 ? '銀山温泉 御宿 やなだ屋' : '仙台駅 Sendai Station'
      };
      nextItem = tripDays[dIdx + 1]?.items?.[0] || null;
      status = '夜間休憩';
    }

    kickerEl.textContent = `NOW & NEXT · ${tripDays[dIdx]?.label || 'TODAY'}`;
    titleEl.textContent = nowItem.title;
    timeEl.textContent = `${nowItem.time || ''} · ${status}`;
    descEl.textContent = nowItem.note || '';
    mapEl.href = mapUrlFor(nowItem.q, nowItem.title);
    nextTagEl.textContent = 'NEXT';
    nextTitleEl.textContent = nextItem ? nextItem.title : '整趟旅程圓滿抵達！';
    nextTimeEl.textContent = nextItem?.time || '';
  }

  function selectDay(dIdx) {
    currentDay = Math.max(0, Math.min(tripDays.length - 1, dIdx));
    document.querySelectorAll('#day-strip .day-btn').forEach((btn) => {
      const match = Number(btn.dataset.day) === currentDay;
      btn.classList.toggle('active', match);
      btn.setAttribute('aria-selected', String(match));
    });
    renderTimeline();
  }

  document.querySelectorAll('#day-strip .day-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      haptic(5);
      selectDay(Number(btn.dataset.day));
    });
  });

  // Swipe left/right to switch Day 1–5
  (function initDaySwipe() {
    const zone = document.getElementById('timeline-swipe-zone');
    if (!zone) return;
    let startX = 0;
    let startY = 0;
    zone.addEventListener('touchstart', (e) => {
      if (e.touches.length !== 1) return;
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
    }, { passive: true });
    zone.addEventListener('touchend', (e) => {
      if (!e.changedTouches.length) return;
      const dx = e.changedTouches[0].clientX - startX;
      const dy = e.changedTouches[0].clientY - startY;
      if (Math.abs(dx) > 58 && Math.abs(dx) > Math.abs(dy) * 1.4) {
        if (dx < 0 && currentDay < tripDays.length - 1) {
          haptic(5);
          selectDay(currentDay + 1);
        } else if (dx > 0 && currentDay > 0) {
          haptic(5);
          selectDay(currentDay - 1);
        }
      }
    }, { passive: true });
  })();

  function renderTimeline() {
    const list = document.getElementById('timeline-list');
    const chapterEl = document.getElementById('day-chapter-title');
    const addLabel = document.getElementById('btn-add-itinerary-label');
    const dayData = tripDays[currentDay];
    if (!list || !dayData) return;

    const defDay = (DATA.days || [])[currentDay];
    if (chapterEl) {
      chapterEl.textContent = `${dayData.label} (${dayData.dateStr}) · ${dayData.themeTitle || defDay?.themeTitle || ''}`;
    }
    if (addLabel) addLabel.textContent = `新增 ${dayData.label} 行程景點`;

    if (!dayData.items || dayData.items.length === 0) {
      list.innerHTML = '<div class="surface-card" style="padding:24px;text-align:center;color:var(--ink-muted);">這一天還沒有行程，點下方按鈕或從「探店」名單一鍵排入！</div>';
      return;
    }

    list.innerHTML = dayData.items.map((item, idx) => {
      const tag = item.tag || '';
      const isFlight = !!item.flight || tag.includes('航班');
      const isHotel = tag.includes('住宿');
      const isTransit = tag.includes('通勤') || tag.includes('交通');
      const isFood = tag.includes('美食');

      const itemCls = isFlight ? 'is-flight' : (isHotel ? 'is-hotel' : '');
      const tagCls = isFlight ? 'tag-flight' : (isHotel ? 'tag-hotel' : (isTransit ? 'tag-transit' : (isFood ? 'tag-food' : '')));
      const showTag = tag && tag !== '一般' && tag !== '一般行程';

      return `
        <article class="tl-item ${itemCls}" data-idx="${idx}">
          <div class="tl-dot" aria-hidden="true"></div>
          <div class="surface-card tl-card">
            <div class="tl-top">
              <span class="tl-time">${escHtml(item.time || '待定時間')}</span>
              ${showTag ? `<span class="tl-tag ${tagCls}">${escHtml(tag)}</span>` : ''}
            </div>
            <h3 class="tl-title">${escHtml(item.title)}</h3>
            ${item.note ? `<p class="tl-note">${escHtml(item.note)}</p>` : ''}
            <div class="tl-actions">
              <div class="btn-group">
                <button type="button" class="icon-action-btn" data-tl-move="-1" data-idx="${idx}" ${idx === 0 ? 'disabled' : ''} title="上移" aria-label="上移">↑</button>
                <button type="button" class="icon-action-btn" data-tl-move="1" data-idx="${idx}" ${idx === dayData.items.length - 1 ? 'disabled' : ''} title="下移" aria-label="下移">↓</button>
              </div>
              <div class="btn-group">
                <a href="${mapUrlFor(item.q, item.title)}" target="_blank" rel="noopener" class="icon-action-btn" title="開啟 Google 地圖">
                  <svg class="icon-svg" viewBox="0 0 24 24"><path d="M12 21s-6-5.6-6-10.5a6 6 0 1 1 12 0C18 15.4 12 21 12 21z"/><circle cx="12" cy="10.5" r="2.2"/></svg>
                  <span>地圖</span>
                </a>
                <button type="button" class="icon-action-btn" data-tl-edit="${idx}" title="編輯">編輯</button>
                <button type="button" class="icon-action-btn is-danger" data-tl-del="${idx}" title="刪除">刪除</button>
              </div>
            </div>
          </div>
        </article>
      `;
    }).join('');
  }

  // Event delegation for Timeline
  document.getElementById('timeline-list')?.addEventListener('click', (e) => {
    const moveBtn = e.target.closest('[data-tl-move]');
    if (moveBtn) {
      e.stopPropagation();
      const idx = Number(moveBtn.dataset.idx);
      const dir = Number(moveBtn.dataset.tlMove);
      const items = tripDays[currentDay]?.items;
      if (!items || idx + dir < 0 || idx + dir >= items.length) return;
      haptic(5);
      [items[idx], items[idx + dir]] = [items[idx + dir], items[idx]];
      saveDays();
      renderTimeline();
      showToast('✓ 已調整行程順序');
      return;
    }

    const editBtn = e.target.closest('[data-tl-edit]');
    if (editBtn) {
      e.stopPropagation();
      openEditTimelineModal(currentDay, Number(editBtn.dataset.tlEdit));
      return;
    }

    const delBtn = e.target.closest('[data-tl-del]');
    if (delBtn) {
      e.stopPropagation();
      const idx = Number(delBtn.dataset.tlDel);
      const item = tripDays[currentDay]?.items?.[idx];
      if (!item) return;
      askConfirm(`確定要刪除行程「${item.title}」嗎？`, () => {
        tripDays[currentDay].items.splice(idx, 1);
        saveDays();
        renderTimeline();
        showToast('✓ 已刪除行程');
      });
      return;
    }

    if (e.target.closest('a')) return;
    const itemEl = e.target.closest('.tl-item');
    if (itemEl) {
      haptic(5);
      itemEl.classList.toggle('expanded');
    }
  });

  // Itinerary Modal
  let tlModalTag = '景點';
  function setTlTag(val) {
    tlModalTag = val || '景點';
    document.querySelectorAll('#tl-tag-pills .seg-pill').forEach((b) => {
      b.classList.toggle('active', b.dataset.val === tlModalTag);
    });
  }

  document.querySelectorAll('#tl-tag-pills .seg-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      haptic(5);
      setTlTag(btn.dataset.val);
    });
  });

  document.getElementById('btn-add-itinerary')?.addEventListener('click', () => {
    haptic(6);
    document.getElementById('tl-modal-title').textContent = `新增 Day ${currentDay + 1} 行程景點`;
    document.getElementById('tl-edit-id').value = '';
    document.getElementById('tl-input-time').value = '';
    document.getElementById('tl-input-title').value = '';
    document.getElementById('tl-input-note').value = '';
    document.getElementById('tl-input-q').value = '';
    setTlTag('景點');
    openModal('modal-itinerary');
  });

  function openEditTimelineModal(dIdx, idx) {
    const item = tripDays[dIdx]?.items?.[idx];
    if (!item) return;
    haptic(6);
    document.getElementById('tl-modal-title').textContent = `修改行程（Day ${dIdx + 1}）`;
    document.getElementById('tl-edit-id').value = `${dIdx}_${idx}`;
    document.getElementById('tl-input-time').value = item.time || '';
    document.getElementById('tl-input-title').value = item.title || '';
    document.getElementById('tl-input-note').value = item.note || '';
    document.getElementById('tl-input-q').value = item.q || '';
    setTlTag(item.tag || '景點');
    openModal('modal-itinerary');
  }

  document.getElementById('btn-save-tl')?.addEventListener('click', () => {
    const title = document.getElementById('tl-input-title').value.trim();
    if (!title) {
      showToast('請輸入景點名稱或行程標題');
      return;
    }
    const editId = document.getElementById('tl-edit-id').value;
    const record = {
      id: 'item-' + Date.now(),
      time: document.getElementById('tl-input-time').value.trim(),
      title,
      tag: tlModalTag,
      note: document.getElementById('tl-input-note').value.trim(),
      q: document.getElementById('tl-input-q').value.trim() || title
    };

    let targetDay = currentDay;
    if (editId) {
      const [dStr, iStr] = editId.split('_');
      targetDay = Number(dStr);
      const iIdx = Number(iStr);
      record.id = tripDays[targetDay]?.items?.[iIdx]?.id || record.id;
      tripDays[targetDay].items[iIdx] = record;
    } else {
      tripDays[currentDay].items.push(record);
    }

    sortDayItems(targetDay);
    saveDays();
    renderTimeline();
    closeModal('modal-itinerary');
    showToast('✓ 已儲存行程並自動依時間排序');
  });

  // ==================== TAB 2: 探店口袋名單 (Places) ====================
  let placesState = { visitedIds: [], customPlaces: [] };
  try {
    const savedPl = safeStorage.get('sendai_places_v3');
    if (savedPl) {
      const parsed = JSON.parse(savedPl);
      if (parsed && typeof parsed === 'object') {
        placesState.visitedIds = Array.isArray(parsed.visitedIds) ? parsed.visitedIds : [];
        placesState.customPlaces = Array.isArray(parsed.customPlaces) ? parsed.customPlaces : [];
      }
    }
  } catch (_) {}

  let activePlaceFilter = 'ALL';

  function getAllPlaces() {
    return [...(DATA.defaultPlaces || []), ...placesState.customPlaces];
  }

  function savePlacesState(skipCloud = false) {
    safeStorage.set('sendai_places_v3', JSON.stringify(placesState));
    if (!skipCloud) scheduleCloudPush();
  }

  function renderPlaces() {
    const grid = document.getElementById('places-grid');
    const subEl = document.getElementById('places-stats-sub');
    if (!grid) return;

    const all = getAllPlaces();
    const visitedSet = new Set(placesState.visitedIds);
    const visitedCount = all.filter((p) => visitedSet.has(p.id)).length;
    if (subEl) subEl.textContent = `已收錄 ${all.length} 處 · 已朝聖 ${visitedCount} 處`;

    const filtered = all.filter((p) => {
      if (activePlaceFilter === 'ALL') return true;
      if (activePlaceFilter === 'visited') return visitedSet.has(p.id);
      if (activePlaceFilter.startsWith('area:')) return p.area === activePlaceFilter.slice(5);
      if (activePlaceFilter.startsWith('cat:')) return p.category === activePlaceFilter.slice(4);
      return true;
    });

    if (!filtered.length) {
      grid.innerHTML = '<div class="surface-card" style="padding:24px;text-align:center;color:var(--ink-muted);">此篩選條件下尚無口袋名單。</div>';
      return;
    }

    grid.innerHTML = filtered.map((p) => {
      const isVisited = visitedSet.has(p.id);
      return `
        <article class="surface-card place-card ${isVisited ? 'is-visited' : ''}">
          <div class="place-top">
            <div class="place-badges">
              <span class="area-badge">${escHtml(p.area || '仙台站')}</span>
              <span class="cat-badge">${escHtml(p.category || '美食')}</span>
            </div>
            <button type="button" class="visited-toggle-btn ${isVisited ? 'is-visited' : ''}" data-visit-id="${escHtml(p.id)}">
              ${isVisited ? '✓ 已朝聖' : '○ 想去'}
            </button>
          </div>
          <h3 class="place-name">${escHtml(p.name)}</h3>
          ${p.jpName ? `<div class="place-jp">${escHtml(p.jpName)}</div>` : ''}
          ${p.note ? `<p class="place-note">${escHtml(p.note)}</p>` : ''}
          <div class="place-footer">
            <a href="${mapUrlFor(p.q || p.jpName, p.name)}" target="_blank" rel="noopener" class="icon-action-btn">
              <svg class="icon-svg" viewBox="0 0 24 24"><path d="M12 21s-6-5.6-6-10.5a6 6 0 1 1 12 0C18 15.4 12 21 12 21z"/><circle cx="12" cy="10.5" r="2.2"/></svg>
              <span>Google 地圖</span>
            </a>
            <button type="button" class="place-cta-schedule" data-sched-id="${escHtml(p.id)}">
              ＋ 排入行程
            </button>
          </div>
        </article>
      `;
    }).join('');
  }

  document.querySelectorAll('#places-filter-bar .filter-chip').forEach((btn) => {
    btn.addEventListener('click', () => {
      haptic(5);
      activePlaceFilter = btn.dataset.pfilter || 'ALL';
      document.querySelectorAll('#places-filter-bar .filter-chip').forEach((b) => {
        b.classList.toggle('active', b === btn);
      });
      renderPlaces();
    });
  });

  let schedSelectedDay = 0;
  document.querySelectorAll('#sched-day-pills .seg-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      haptic(5);
      schedSelectedDay = Number(btn.dataset.day) || 0;
      document.querySelectorAll('#sched-day-pills .seg-pill').forEach((b) => {
        b.classList.toggle('active', b === btn);
      });
    });
  });

  document.getElementById('places-grid')?.addEventListener('click', (e) => {
    const visitBtn = e.target.closest('[data-visit-id]');
    if (visitBtn) {
      haptic(6);
      const id = visitBtn.dataset.visitId;
      const idx = placesState.visitedIds.indexOf(id);
      if (idx >= 0) {
        placesState.visitedIds.splice(idx, 1);
        showToast('已移回「想去」清單');
      } else {
        placesState.visitedIds.push(id);
        showToast('✓ 已標記為「已朝聖」');
      }
      savePlacesState();
      renderPlaces();
      return;
    }

    const schedBtn = e.target.closest('[data-sched-id]');
    if (schedBtn) {
      const place = getAllPlaces().find((p) => p.id === schedBtn.dataset.schedId);
      if (!place) return;
      haptic(6);
      document.getElementById('sched-place-id').value = place.id;
      document.getElementById('sched-place-preview').textContent = place.name;
      document.getElementById('sched-time-input').value = place.defaultTime || '12:00–13:30';
      schedSelectedDay = typeof place.defaultDay === 'number' ? place.defaultDay : currentDay;
      document.querySelectorAll('#sched-day-pills .seg-pill').forEach((b) => {
        b.classList.toggle('active', Number(b.dataset.day) === schedSelectedDay);
      });
      openModal('modal-schedule-place');
    }
  });

  document.getElementById('btn-confirm-schedule')?.addEventListener('click', () => {
    const id = document.getElementById('sched-place-id').value;
    const place = getAllPlaces().find((p) => p.id === id);
    if (!place) return;
    haptic(8);
    const timeVal = document.getElementById('sched-time-input').value.trim() || '12:00–13:30';
    tripDays[schedSelectedDay].items.push({
      id: 'item-' + Date.now(),
      time: timeVal,
      title: place.name,
      tag: place.defaultTag || (place.category === '住宿' ? '住宿' : (place.category === '伴手禮' ? '購物' : '美食')),
      note: place.note || '',
      q: place.q || place.jpName || place.name
    });
    sortDayItems(schedSelectedDay);
    saveDays();
    closeModal('modal-schedule-place');
    selectDay(schedSelectedDay);
    switchTab('itinerary');
    showToast(`✓ 已將「${place.name}」排入 Day ${schedSelectedDay + 1}`);
  });

  // Add Custom Place Modal
  let newPlaceArea = '仙台站';
  let newPlaceCat = '美食';
  document.querySelectorAll('#pl-area-pills .seg-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      newPlaceArea = btn.dataset.val;
      document.querySelectorAll('#pl-area-pills .seg-pill').forEach((b) => b.classList.toggle('active', b === btn));
    });
  });
  document.querySelectorAll('#pl-cat-pills .seg-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      newPlaceCat = btn.dataset.val;
      document.querySelectorAll('#pl-cat-pills .seg-pill').forEach((b) => b.classList.toggle('active', b === btn));
    });
  });

  document.getElementById('btn-add-place')?.addEventListener('click', () => {
    haptic(6);
    document.getElementById('pl-new-name').value = '';
    document.getElementById('pl-new-jp').value = '';
    document.getElementById('pl-new-note').value = '';
    openModal('modal-add-place');
  });

  document.getElementById('btn-save-place')?.addEventListener('click', () => {
    const name = document.getElementById('pl-new-name').value.trim();
    if (!name) { showToast('請輸入店家或景點名稱'); return; }
    haptic(8);
    const jpName = document.getElementById('pl-new-jp').value.trim();
    placesState.customPlaces.unshift({
      id: 'pl-custom-' + Date.now(),
      name,
      jpName,
      area: newPlaceArea,
      category: newPlaceCat,
      defaultDay: currentDay,
      defaultTime: '14:00–15:00',
      defaultTag: newPlaceCat === '伴手禮' ? '購物' : (newPlaceCat === '景點' ? '景點' : '美食'),
      note: document.getElementById('pl-new-note').value.trim(),
      q: jpName || name
    });
    savePlacesState();
    renderPlaces();
    closeModal('modal-add-place');
    showToast(`✓ 已加入口袋名單：${name}`);
  });

  // ==================== TAB 3: 記帳 (Wallet — Shared Couple Budget, Zero Split Debt) ====================
  const DAY_TAGS = ['行前', 'D1', 'D2', 'D3', 'D4', 'D5'];
  const DEFAULT_DAY_TAG_MAP = {
    'exp-flights': '行前',
    'exp-init-flights': '行前',
    'exp-hotel-d1d2': 'D1',
    'exp-init-hotel-d1d2': 'D1',
    'exp-hotel-d3': 'D3',
    'exp-init-hotel-d3': 'D3',
    'exp-hotel-d4': 'D4',
    'exp-init-hotel-d4': 'D4'
  };
  const CAT_COLOR_MAP = {};
  (DATA.expenseCategories || []).forEach((c) => { CAT_COLOR_MAP[c.name] = c.color; });

  function normalizeExpenses(list) {
    if (!Array.isArray(list)) return [];
    return list.map((ex) => {
      if (ex && !ex.dayTag && ex.id && DEFAULT_DAY_TAG_MAP[ex.id]) {
        return { ...ex, dayTag: DEFAULT_DAY_TAG_MAP[ex.id] };
      }
      return ex;
    });
  }

  let allExpenses = [];
  let tripBudgetTwd = Number(safeStorage.get('sendai_budget_v3')) || (DATA.tripMeta?.defaultBudgetTwd || 60000);
  let walletCatFilter = 'ALL';
  let walletDayFilter = 'ALL';

  function loadExpenses() {
    try {
      const saved = safeStorage.get('sendai_expenses_v27');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          allExpenses = normalizeExpenses(parsed);
          return;
        }
      }
    } catch (_) {}
    allExpenses = normalizeExpenses(JSON.parse(JSON.stringify(DATA.defaultExpenses || [])));
  }
  loadExpenses();

  function saveExpenses(skipCloud = false) {
    safeStorage.set('sendai_expenses_v27', JSON.stringify(allExpenses));
    if (!skipCloud) scheduleCloudPush();
  }

  function expenseToTwd(ex) {
    const amt = Number(ex.amount) || 0;
    return ex.currency === 'JPY' ? Math.round(amt * fxState.rate) : Math.round(amt);
  }

  function renderWallet() {
    const grandEl = document.getElementById('wallet-grand-twd');
    const subEl = document.getElementById('wallet-sub-meta');
    const labelEl = document.getElementById('wallet-total-label');
    const budgetLabelEl = document.getElementById('budget-meter-label');
    const budgetNumsEl = document.getElementById('budget-meter-nums');
    const budgetFillEl = document.getElementById('budget-meter-fill');
    const dailyStrip = document.getElementById('wallet-daily-strip');
    const catBarTrack = document.getElementById('wallet-cat-bar-track');
    const catLegend = document.getElementById('wallet-cat-legend');
    const listBox = document.getElementById('wallet-history-list');
    if (!listBox) return;

    let grandTwd = 0;
    let totalJpy = 0;
    const dayTotals = { '行前': 0, D1: 0, D2: 0, D3: 0, D4: 0, D5: 0 };
    const catTotals = {};

    allExpenses.forEach((ex) => {
      const twd = expenseToTwd(ex);
      grandTwd += twd;
      if (ex.currency === 'JPY') totalJpy += Number(ex.amount) || 0;
      const dTag = DAY_TAGS.includes(ex.dayTag) ? ex.dayTag : '行前';
      dayTotals[dTag] = (dayTotals[dTag] || 0) + twd;
      const cat = ex.category || '其他';
      catTotals[cat] = (catTotals[cat] || 0) + twd;
    });

    // Filtered subset
    const filtered = allExpenses.filter((ex) => {
      const catOk = walletCatFilter === 'ALL' || (ex.category || '其他') === walletCatFilter;
      const dTag = DAY_TAGS.includes(ex.dayTag) ? ex.dayTag : '行前';
      const dayOk = walletDayFilter === 'ALL' || dTag === walletDayFilter;
      return catOk && dayOk;
    });

    const filteredTwd = filtered.reduce((acc, ex) => acc + expenseToTwd(ex), 0);
    const filteredJpy = filtered.reduce((acc, ex) => acc + (ex.currency === 'JPY' ? (Number(ex.amount) || 0) : 0), 0);

    const isFiltered = walletCatFilter !== 'ALL' || walletDayFilter !== 'ALL';
    if (labelEl) {
      if (!isFiltered) labelEl.textContent = '兩人共同旅費累計（折合台幣）';
      else {
        const parts = [];
        if (walletDayFilter !== 'ALL') parts.push(walletDayFilter);
        if (walletCatFilter !== 'ALL') parts.push(walletCatFilter);
        labelEl.textContent = `篩選小計：${parts.join(' · ')}（點空白處重設）`;
      }
    }
    if (grandEl) grandEl.textContent = `NT$ ${formatNum(isFiltered ? filteredTwd : grandTwd)}`;
    if (subEl) subEl.textContent = `日圓消費 ¥${formatNum(isFiltered ? filteredJpy : totalJpy)} · 共 ${filtered.length} 筆`;

    // Budget Meter
    const pct = tripBudgetTwd > 0 ? Math.round((grandTwd / tripBudgetTwd) * 100) : 0;
    const rem = tripBudgetTwd - grandTwd;
    if (budgetLabelEl) budgetLabelEl.textContent = `預算目標 NT$ ${formatNum(tripBudgetTwd)}`;
    if (budgetNumsEl) {
      budgetNumsEl.classList.toggle('is-over', rem < 0);
      budgetNumsEl.textContent = rem >= 0
        ? `已用 ${pct}% · 剩 NT$ ${formatNum(rem)}`
        : `已用 ${pct}% · 超支 NT$ ${formatNum(Math.abs(rem))}`;
    }
    if (budgetFillEl) {
      budgetFillEl.style.width = `${Math.min(100, pct)}%`;
      budgetFillEl.classList.toggle('is-warn', pct >= 85 && pct <= 100);
      budgetFillEl.classList.toggle('is-over', pct > 100);
    }

    // Daily Breakdown Strip
    if (dailyStrip) {
      dailyStrip.innerHTML = DAY_TAGS.map((tag) => {
        const val = dayTotals[tag] || 0;
        const shortVal = val >= 10000 ? `${(val / 1000).toFixed(1)}k` : (val >= 1000 ? `${Math.round(val / 100) / 10}k` : `$${val}`);
        return `
          <button type="button" class="daily-chip ${walletDayFilter === tag ? 'active' : ''}" data-wday="${tag}" title="篩選 ${tag} 花費">
            <span class="daily-chip-tag">${tag}</span>
            <span class="daily-chip-val">${val > 0 ? shortVal : '–'}</span>
          </button>
        `;
      }).join('');
    }

    // Category Breakdown Bar
    const sortedCats = Object.entries(catTotals).filter(([, v]) => v > 0).sort((a, b) => b[1] - a[1]);
    if (catBarTrack && catLegend) {
      if (grandTwd > 0 && sortedCats.length) {
        catBarTrack.innerHTML = sortedCats.map(([cat, v]) => {
          const w = ((v / grandTwd) * 100).toFixed(2);
          const color = CAT_COLOR_MAP[cat] || '#7A8390';
          return `<div class="cat-bar-seg" style="width:${w}%;background:${color};" title="${cat}: NT$${formatNum(v)}"></div>`;
        }).join('');
        catLegend.innerHTML = sortedCats.map(([cat, v]) => {
          const color = CAT_COLOR_MAP[cat] || '#7A8390';
          const shortName = (DATA.expenseCategories || []).find((c) => c.name === cat)?.short || cat;
          const p = Math.round((v / grandTwd) * 100);
          return `<span class="cat-legend-item" data-legend-cat="${escHtml(cat)}"><span class="cat-legend-dot" style="background:${color};"></span>${escHtml(shortName)} ${p}%</span>`;
        }).join('');
      } else {
        catBarTrack.innerHTML = '';
        catLegend.innerHTML = '';
      }
    }

    // Expense History List
    if (!filtered.length) {
      listBox.innerHTML = '<div class="surface-card" style="padding:24px;text-align:center;color:var(--ink-muted);">目前沒有符合條件的消費明細</div>';
      return;
    }

    listBox.innerHTML = filtered.map((ex) => {
      const origIdx = allExpenses.indexOf(ex);
      const twd = expenseToTwd(ex);
      const isJpy = ex.currency === 'JPY';
      return `
        <article class="surface-card exp-card" data-exp-idx="${origIdx}">
          <div class="exp-row">
            <div class="exp-left">
              <div class="exp-title">${escHtml(ex.title || '未命名消費')}</div>
              <div class="exp-meta">
                <span class="exp-day-pill">${escHtml(ex.dayTag || '行前')}</span>
                <span class="exp-cat-txt">${escHtml(ex.category || '其他')}</span>
              </div>
            </div>
            <div class="exp-right">
              <div class="exp-twd">NT$ ${formatNum(twd)}</div>
              ${isJpy ? `<div class="exp-orig">¥ ${formatNum(ex.amount)}</div>` : ''}
            </div>
          </div>
          ${ex.note ? `<div class="exp-note-detail">${escHtml(ex.note)}</div>` : ''}
          <div class="exp-actions">
            <span style="font-size:11px;color:var(--ink-muted);">點擊修改或刪除</span>
            <div class="btn-group">
              <button type="button" class="icon-action-btn" data-exp-edit="${origIdx}">編輯</button>
              <button type="button" class="icon-action-btn is-danger" data-exp-del="${origIdx}">刪除</button>
            </div>
          </div>
        </article>
      `;
    }).join('');
  }

  // Wallet filter & card delegation
  document.getElementById('wallet-daily-strip')?.addEventListener('click', (e) => {
    const chip = e.target.closest('[data-wday]');
    if (!chip) return;
    haptic(5);
    const d = chip.dataset.wday;
    walletDayFilter = walletDayFilter === d ? 'ALL' : d;
    renderWallet();
  });

  document.getElementById('wallet-cat-legend')?.addEventListener('click', (e) => {
    const item = e.target.closest('[data-legend-cat]');
    if (!item) return;
    haptic(5);
    const cat = item.dataset.legendCat;
    walletCatFilter = walletCatFilter === cat ? 'ALL' : cat;
    syncWalletCatChips();
    renderWallet();
  });

  function syncWalletCatChips() {
    document.querySelectorAll('#wallet-cat-filter-bar .filter-chip').forEach((b) => {
      b.classList.toggle('active', (b.dataset.cat || 'ALL') === walletCatFilter);
    });
  }

  document.querySelectorAll('#wallet-cat-filter-bar .filter-chip').forEach((btn) => {
    btn.addEventListener('click', () => {
      haptic(5);
      walletCatFilter = btn.dataset.cat || 'ALL';
      syncWalletCatChips();
      renderWallet();
    });
  });

  // Blank-tap reset on wallet summary card
  document.getElementById('wallet-summary-card')?.addEventListener('click', (e) => {
    if (e.target.closest('button, [data-legend-cat]')) return;
    if (walletCatFilter !== 'ALL' || walletDayFilter !== 'ALL') {
      haptic(5);
      walletCatFilter = 'ALL';
      walletDayFilter = 'ALL';
      syncWalletCatChips();
      renderWallet();
      showToast('已顯示全部消費統計');
    }
  });

  document.getElementById('wallet-history-list')?.addEventListener('click', (e) => {
    const editBtn = e.target.closest('[data-exp-edit]');
    if (editBtn) {
      e.stopPropagation();
      const idx = Number(editBtn.dataset.expEdit);
      const ex = allExpenses[idx];
      if (ex) openExpenseModal({ ...ex, editIdx: idx });
      return;
    }
    const delBtn = e.target.closest('[data-exp-del]');
    if (delBtn) {
      e.stopPropagation();
      const idx = Number(delBtn.dataset.expDel);
      const ex = allExpenses[idx];
      if (!ex) return;
      askConfirm(`確定要刪除消費「${ex.title}」嗎？`, () => {
        allExpenses.splice(idx, 1);
        saveExpenses();
        renderWallet();
        showToast('✓ 已刪除該筆消費');
      });
      return;
    }
    const card = e.target.closest('.exp-card');
    if (card) {
      haptic(5);
      card.classList.toggle('expanded');
    }
  });

  // Expense Modal Logic
  let expCurr = 'JPY';
  let expDay = 'D1';
  let expCat = '美食';
  const expAmtInput = document.getElementById('exp-input-amount');

  function updateExpPreview() {
    const sym = document.getElementById('exp-curr-sym');
    const prev = document.getElementById('exp-twd-preview');
    const val = parseFloat(expAmtInput?.value) || 0;
    if (sym) sym.textContent = expCurr === 'JPY' ? '¥' : 'NT$';
    if (prev) {
      prev.textContent = expCurr === 'JPY'
        ? `≈ NT$ ${formatNum(val * fxState.rate)}`
        : `≈ ¥ ${formatNum(val / fxState.rate)}`;
    }
  }

  function setExpCurr(val) {
    expCurr = val === 'TWD' ? 'TWD' : 'JPY';
    document.querySelectorAll('#exp-curr-pills .seg-pill').forEach((b) => b.classList.toggle('active', b.dataset.val === expCurr));
    updateExpPreview();
  }

  function setExpDay(val) {
    expDay = DAY_TAGS.includes(val) ? val : 'D1';
    document.querySelectorAll('#exp-day-pills .seg-pill').forEach((b) => b.classList.toggle('active', b.dataset.val === expDay));
  }

  function setExpCat(val) {
    expCat = val || '美食';
    document.querySelectorAll('#exp-cat-pills .seg-pill').forEach((b) => b.classList.toggle('active', b.dataset.val === expCat));
  }

  document.querySelectorAll('#exp-curr-pills .seg-pill').forEach((b) => b.addEventListener('click', () => { haptic(5); setExpCurr(b.dataset.val); }));
  document.querySelectorAll('#exp-day-pills .seg-pill').forEach((b) => b.addEventListener('click', () => { haptic(5); setExpDay(b.dataset.val); }));
  document.querySelectorAll('#exp-cat-pills .seg-pill').forEach((b) => b.addEventListener('click', () => { haptic(5); setExpCat(b.dataset.val); }));
  expAmtInput?.addEventListener('input', updateExpPreview);

  document.querySelectorAll('#modal-expense [data-step]').forEach((btn) => {
    btn.addEventListener('click', () => {
      haptic(5);
      const step = Number(btn.dataset.step) || 0;
      const cur = parseFloat(expAmtInput.value) || 0;
      expAmtInput.value = Math.max(0, cur + step);
      updateExpPreview();
    });
  });

  function openExpenseModal(opts = {}) {
    haptic(6);
    const isEdit = typeof opts.editIdx === 'number';
    document.getElementById('exp-modal-title').textContent = isEdit ? '修改消費明細' : '快速記帳';
    document.getElementById('exp-edit-id').value = isEdit ? String(opts.editIdx) : '';
    document.getElementById('exp-input-title').value = opts.title || '';
    expAmtInput.value = opts.amount ?? 1000;
    document.getElementById('exp-input-note').value = opts.note || '';
    setExpCurr(opts.currency || 'JPY');
    setExpDay(opts.dayTag || `D${currentDay + 1}`);
    setExpCat(opts.category || '美食');
    openModal('modal-expense');
  }

  document.querySelectorAll('#quick-exp-grid .quick-exp-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      openExpenseModal({
        title: btn.dataset.name,
        amount: Number(btn.dataset.amount) || 1000,
        currency: 'JPY',
        category: btn.dataset.cat || '美食',
        dayTag: `D${currentDay + 1}`
      });
    });
  });

  walletFab?.addEventListener('click', () => openExpenseModal({ currency: 'JPY', amount: 1000 }));

  document.getElementById('btn-save-exp')?.addEventListener('click', () => {
    const title = document.getElementById('exp-input-title').value.trim();
    const amount = parseFloat(expAmtInput.value) || 0;
    if (!title) { showToast('請輸入消費項目名稱'); return; }
    if (amount <= 0) { showToast('金額必須大於 0'); return; }
    haptic(8);

    const editId = document.getElementById('exp-edit-id').value;
    const rec = {
      id: editId !== '' ? (allExpenses[Number(editId)]?.id || ('exp-' + Date.now())) : ('exp-' + Date.now()),
      title,
      amount,
      currency: expCurr,
      category: expCat,
      dayTag: expDay,
      note: document.getElementById('exp-input-note').value.trim()
    };

    if (editId !== '') allExpenses[Number(editId)] = rec;
    else allExpenses.unshift(rec);

    saveExpenses();
    renderWallet();
    closeModal('modal-expense');
    showToast('✓ 已儲存共同花費');
  });

  // Budget Modal
  document.getElementById('btn-edit-budget')?.addEventListener('click', () => {
    haptic(6);
    document.getElementById('budget-input').value = tripBudgetTwd;
    openModal('modal-budget');
  });

  document.querySelectorAll('#budget-presets .seg-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      haptic(5);
      document.getElementById('budget-input').value = btn.dataset.val;
    });
  });

  document.getElementById('btn-save-budget')?.addEventListener('click', () => {
    const val = Math.max(10000, parseInt(document.getElementById('budget-input').value, 10) || 60000);
    haptic(8);
    tripBudgetTwd = val;
    safeStorage.set('sendai_budget_v3', String(val));
    scheduleCloudPush();
    renderWallet();
    closeModal('modal-budget');
    showToast(`✓ 旅程總預算已設為 NT$ ${formatNum(val)}`);
  });

  // ==================== TAB 4A: 票券 (Tickets) ====================
  let allTickets = [];
  try {
    const savedTkt = safeStorage.get('sendai_tickets_v27');
    allTickets = savedTkt ? JSON.parse(savedTkt) : JSON.parse(JSON.stringify(DATA.defaultTickets || []));
  } catch (_) {
    allTickets = JSON.parse(JSON.stringify(DATA.defaultTickets || []));
  }

  function saveTickets(skipCloud = false) {
    safeStorage.set('sendai_tickets_v27', JSON.stringify(allTickets));
    if (!skipCloud) scheduleCloudPush();
  }

  function renderTickets() {
    const box = document.getElementById('tickets-list');
    if (!box) return;
    if (!allTickets.length) {
      box.innerHTML = '<div class="surface-card" style="padding:20px;text-align:center;color:var(--ink-muted);">尚無票券憑證</div>';
      return;
    }
    box.innerHTML = allTickets.map((t, idx) => `
      <article class="surface-card ticket-card" data-tkt-idx="${idx}">
        <div class="ticket-head">
          <span class="ticket-title">${escHtml(t.title)}</span>
          <span class="ticket-code">${escHtml(t.code || 'PASS')}</span>
        </div>
        <div class="ticket-route">
          <div class="station-col">
            <div class="station-city">${escHtml(t.fromCity || '出發')}</div>
            <div class="station-time">${escHtml(t.fromTime || '')}</div>
          </div>
          <div class="route-mid">
            <span class="route-dur">${escHtml(t.duration || '直達')}</span>
            <div class="route-line"></div>
          </div>
          <div class="station-col">
            <div class="station-city">${escHtml(t.toCity || '抵達')}</div>
            <div class="station-time">${escHtml(t.toTime || '')}</div>
          </div>
        </div>
        ${t.footNote ? `<div class="ticket-foot">${escHtml(t.footNote)}</div>` : ''}
        <div class="ticket-actions">
          <span style="font-size:11px;color:var(--ink-muted);">修改或刪除此張票券</span>
          <div class="btn-group">
            <button type="button" class="icon-action-btn" data-tkt-edit="${idx}">編輯</button>
            <button type="button" class="icon-action-btn is-danger" data-tkt-del="${idx}">刪除</button>
          </div>
        </div>
      </article>
    `).join('');
  }

  document.getElementById('tickets-list')?.addEventListener('click', (e) => {
    const editBtn = e.target.closest('[data-tkt-edit]');
    if (editBtn) {
      e.stopPropagation();
      const idx = Number(editBtn.dataset.tktEdit);
      const t = allTickets[idx];
      if (!t) return;
      document.getElementById('tkt-modal-title').textContent = '修改票券憑證';
      document.getElementById('tkt-edit-id').value = String(idx);
      document.getElementById('tkt-title').value = t.title || '';
      document.getElementById('tkt-code').value = t.code || '';
      document.getElementById('tkt-from-city').value = t.fromCity || '';
      document.getElementById('tkt-from-time').value = t.fromTime || '';
      document.getElementById('tkt-to-city').value = t.toCity || '';
      document.getElementById('tkt-to-time').value = t.toTime || '';
      document.getElementById('tkt-duration').value = t.duration || '';
      document.getElementById('tkt-footnote').value = t.footNote || '';
      openModal('modal-ticket');
      return;
    }
    const delBtn = e.target.closest('[data-tkt-del]');
    if (delBtn) {
      e.stopPropagation();
      const idx = Number(delBtn.dataset.tktDel);
      const t = allTickets[idx];
      if (!t) return;
      askConfirm(`確定要刪除「${t.title}」嗎？`, () => {
        allTickets.splice(idx, 1);
        saveTickets();
        renderTickets();
        showToast('✓ 已刪除票券');
      });
      return;
    }
    const card = e.target.closest('.ticket-card');
    if (card) { haptic(5); card.classList.toggle('expanded'); }
  });

  document.getElementById('btn-add-ticket')?.addEventListener('click', () => {
    haptic(6);
    document.getElementById('tkt-modal-title').textContent = '新增票券憑證';
    document.getElementById('tkt-edit-id').value = '';
    ['tkt-title', 'tkt-code', 'tkt-from-city', 'tkt-from-time', 'tkt-to-city', 'tkt-to-time', 'tkt-duration', 'tkt-footnote']
      .forEach((id) => { document.getElementById(id).value = ''; });
    openModal('modal-ticket');
  });

  document.getElementById('btn-save-tkt')?.addEventListener('click', () => {
    const title = document.getElementById('tkt-title').value.trim();
    if (!title) { showToast('請填寫票券標題'); return; }
    haptic(8);
    const editId = document.getElementById('tkt-edit-id').value;
    const rec = {
      id: editId !== '' ? (allTickets[Number(editId)]?.id || ('tkt-' + Date.now())) : ('tkt-' + Date.now()),
      title,
      code: document.getElementById('tkt-code').value.trim() || 'PASS',
      fromCity: document.getElementById('tkt-from-city').value.trim() || '出發',
      fromTime: document.getElementById('tkt-from-time').value.trim(),
      toCity: document.getElementById('tkt-to-city').value.trim() || '抵達',
      toTime: document.getElementById('tkt-to-time').value.trim(),
      duration: document.getElementById('tkt-duration').value.trim() || '直達',
      footNote: document.getElementById('tkt-footnote').value.trim()
    };
    if (editId !== '') allTickets[Number(editId)] = rec;
    else allTickets.push(rec);
    saveTickets();
    renderTickets();
    closeModal('modal-ticket');
    showToast('✓ 已儲存票券資料');
  });

  // ==================== TAB 4B: 銀山無縫接駁時間軸 + 住宿司機卡 + 官方連結 ====================
  let activeTransitDir = 'outbound';
  let transitSelection = { outbound: 'd3-plan-prime', returnPlans: 'd4-plan-prime' };
  try {
    const savedTr = safeStorage.get('sendai_transit_plan_v3');
    if (savedTr) transitSelection = { ...transitSelection, ...JSON.parse(savedTr) };
  } catch (_) {}

  function renderTransitPlans() {
    const box = document.getElementById('transit-plans-list');
    if (!box) return;
    const plans = DATA.transitPlans?.[activeTransitDir] || [];
    const selectedId = transitSelection[activeTransitDir];

    box.innerHTML = plans.map((plan) => {
      const isSelected = plan.id === selectedId;
      const dayLabel = activeTransitDir === 'outbound' ? 'Day 3' : 'Day 4';
      return `
        <article class="surface-card transit-plan-card ${isSelected ? 'is-selected' : ''}">
          <div class="transit-plan-head">
            <div>
              <div class="transit-plan-code">${escHtml(plan.code)} ${plan.recommended ? '· 推薦首選' : ''}</div>
              <h3 class="transit-plan-title">${escHtml(plan.label)}</h3>
            </div>
            ${isSelected ? '<span class="transit-badge">目前採用 ✓</span>' : ''}
          </div>
          <div class="transit-legs">
            ${plan.legs.map((leg) => `
              <div class="transit-leg-row">
                <div class="leg-main">
                  <span class="leg-time">${escHtml(leg.time)}</span>
                  <span class="leg-place">${escHtml(leg.place)} ➔ ${escHtml(leg.arrive)}</span>
                </div>
                <div class="leg-sub">${escHtml(leg.line)}</div>
              </div>
            `).join('')}
          </div>
          <p class="transit-plan-tip">${escHtml(plan.tip)}</p>
          <div class="transit-apply-row">
            <span class="transit-dur-txt">${escHtml(plan.totalDuration)}</span>
            <button type="button" class="${isSelected ? 'btn-secondary' : 'btn-primary'}" style="padding:7px 13px;font-size:12px;" data-apply-plan="${escHtml(plan.id)}">
              ${isSelected ? `再次套用至 ${dayLabel}` : `套用至 ${dayLabel} 行程`}
            </button>
          </div>
        </article>
      `;
    }).join('');
  }

  document.querySelectorAll('.transit-dir-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      haptic(5);
      activeTransitDir = btn.dataset.tdir || 'outbound';
      document.querySelectorAll('.transit-dir-btn').forEach((b) => b.classList.toggle('active', b === btn));
      renderTransitPlans();
    });
  });

  document.getElementById('transit-plans-list')?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-apply-plan]');
    if (!btn) return;
    const planId = btn.dataset.applyPlan;
    const plan = (DATA.transitPlans?.[activeTransitDir] || []).find((p) => p.id === planId);
    if (!plan || !plan.applyUpdates) return;

    haptic(8);
    const upd = plan.applyUpdates;
    const dayObj = tripDays[upd.dayIndex];
    if (dayObj && Array.isArray(dayObj.items)) {
      if (activeTransitDir === 'outbound') {
        const trainIdx = dayObj.items.findIndex((it) => it.id === 'd3-2' || (it.tag === '通勤' && it.title.includes('大石田')));
        if (trainIdx >= 0) {
          dayObj.items[trainIdx].time = upd.trainTime;
          dayObj.items[trainIdx].title = upd.trainTitle;
          dayObj.items[trainIdx].note = upd.trainNote;
        }
        const shuttleIdx = dayObj.items.findIndex((it) => it.id === 'd3-3' || (it.tag === '通勤' && it.title.includes('御宿やなだ屋')));
        if (shuttleIdx >= 0) {
          dayObj.items[shuttleIdx].time = upd.shuttleTime;
          dayObj.items[shuttleIdx].title = upd.shuttleTitle;
          dayObj.items[shuttleIdx].note = upd.shuttleNote;
        }
      } else {
        const retIdx = dayObj.items.findIndex((it) => it.id === 'd4-2' || (it.tag === '通勤' && it.title.includes('仙台')));
        if (retIdx >= 0) {
          dayObj.items[retIdx].time = upd.trainTime;
          dayObj.items[retIdx].title = upd.trainTitle;
          dayObj.items[retIdx].note = upd.trainNote;
        }
      }
      sortDayItems(upd.dayIndex);
      saveDays();
    }

    transitSelection[activeTransitDir] = planId;
    safeStorage.set('sendai_transit_plan_v3', JSON.stringify(transitSelection));
    renderTransitPlans();
    renderTimeline();
    showToast(`✓ 已將「${plan.code} ${plan.label}」同步至 Day ${upd.dayIndex + 1} 行程！`);
  });

  function renderGuideStaticSections() {
    const hotelsBox = document.getElementById('hotels-list');
    if (hotelsBox) {
      hotelsBox.innerHTML = (DATA.tripMeta?.hotels || []).map((h, idx) => `
        <article class="surface-card hotel-card">
          <div class="hotel-head">
            <span class="tl-time">${escHtml(h.nightsLabel)}</span>
            <span class="area-badge">${escHtml(h.badge)}</span>
          </div>
          <h3 class="hotel-name">${escHtml(h.shortName)}</h3>
          <div class="hotel-addr">${escHtml(h.jpName)} · ${escHtml(h.priceNote)}</div>
          <div class="hotel-addr">${escHtml(h.address)} · ${escHtml(h.accessNote)}</div>
          <div class="hotel-actions">
            <button type="button" class="btn-secondary" style="flex:1;padding:8px 10px;" data-driver-idx="${idx}">🚕 司機指差卡</button>
            <a href="${mapUrlFor(h.q, h.jpName)}" target="_blank" rel="noopener" class="icon-action-btn" style="padding:0 12px;">Google 地圖</a>
          </div>
        </article>
      `).join('');
    }

    const linksBox = document.getElementById('official-links-list');
    if (linksBox) {
      linksBox.innerHTML = (DATA.officialLinks || []).map((l) => `
        <a href="${escHtml(l.url)}" target="_blank" rel="noopener" class="surface-card link-row-card">
          <div>
            <div style="font-size:13.5px;font-weight:700;color:var(--ink-primary);">${escHtml(l.title)}</div>
            <div style="font-size:12px;color:var(--ink-secondary);margin-top:2px;">${escHtml(l.sub)}</div>
          </div>
          <span style="color:var(--accent);font-weight:700;flex-shrink:0;">↗</span>
        </a>
      `).join('');
    }

    const emBox = document.getElementById('emergency-list');
    if (emBox) {
      emBox.innerHTML = (DATA.emergencyContacts || []).map((c) => `
        <div class="surface-card link-row-card">
          <div>
            <div style="font-size:13.5px;font-weight:700;">${escHtml(c.name)}</div>
            <div style="font-size:11.5px;color:var(--ink-secondary);margin-top:2px;">${escHtml(c.note)}</div>
          </div>
          <a href="tel:${escHtml(c.tel)}" class="emergency-call ${c.urgent ? 'is-urgent' : ''}">${escHtml(c.label)}</a>
        </div>
      `).join('');
    }
  }

  // ==================== Speech Synthesis (ja-JP TTS) & High-Contrast Mode ====================
  function stopSpeech() {
    try { if (window.speechSynthesis) window.speechSynthesis.cancel(); } catch (_) {}
  }

  function speakJapanese(text, rate = 1.0) {
    if (!text) return;
    if (!('speechSynthesis' in window)) {
      showToast('此瀏覽器不支援語音朗讀，可直接出示大字卡給對方看');
      return;
    }
    try {
      window.speechSynthesis.cancel();
      const clean = String(text).replace(/（[^）]*）/g, '').replace(/\([^)]*\)/g, '').trim();
      const utter = new SpeechSynthesisUtterance(clean);
      utter.lang = 'ja-JP';
      utter.rate = rate;
      const voices = window.speechSynthesis.getVoices() || [];
      const jaVoice = voices.find((v) => v.lang && v.lang.toLowerCase().startsWith('ja'));
      if (jaVoice) utter.voice = jaVoice;
      window.speechSynthesis.speak(utter);
      showToast(rate < 1 ? '🐢 正在以慢速日語朗讀...' : '🔊 正在以日語朗讀...');
    } catch (_) {
      showToast('語音朗讀暫時無法啟動');
    }
  }

  // Driver Card Modal
  let activeDriverHotel = null;
  document.getElementById('hotels-list')?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-driver-idx]');
    if (!btn) return;
    const h = (DATA.tripMeta?.hotels || [])[Number(btn.dataset.driverIdx)];
    if (!h) return;
    haptic(6);
    activeDriverHotel = h;
    document.getElementById('driver-jp').textContent = h.driverPhrase || h.jpName;
    document.getElementById('driver-addr').textContent = `${h.jpName} · ${h.address}`;
    openModal('modal-driver');
  });

  document.getElementById('btn-driver-speak')?.addEventListener('click', () => {
    haptic(6);
    if (activeDriverHotel) speakJapanese(activeDriverHotel.driverPhrase || activeDriverHotel.jpName, 0.92);
  });

  document.getElementById('btn-driver-contrast')?.addEventListener('click', () => {
    haptic(5);
    const box = document.getElementById('driver-showcase');
    const isHC = box.classList.toggle('is-high-contrast');
    document.getElementById('btn-driver-contrast').textContent = isHC ? '還原主題色' : '高對比白底';
  });

  document.getElementById('btn-driver-copy')?.addEventListener('click', () => {
    if (!activeDriverHotel) return;
    const text = `${activeDriverHotel.jpName}\n${activeDriverHotel.address}`;
    navigator.clipboard?.writeText(text).then(() => showToast('✓ 已複製日文飯店名稱與地址')).catch(() => showToast('已備妥地址'));
  });

  // ==================== TAB 4C: 日語指差對話卡 (Phrases) ====================
  let phraseCat = 'ALL';
  let phraseQuery = '';
  let filteredPhrases = [];
  let activePhraseIdx = 0;

  function renderPhrases() {
    const box = document.getElementById('phrases-list');
    if (!box) return;
    const q = phraseQuery.trim().toLowerCase();
    filteredPhrases = (DATA.phraseCards || []).filter((p) => {
      if (phraseCat !== 'ALL' && p.cat !== phraseCat) return false;
      if (!q) return true;
      return `${p.jp} ${p.zh} ${p.pron} ${p.cat}`.toLowerCase().includes(q);
    });

    if (!filteredPhrases.length) {
      box.innerHTML = '<div class="surface-card" style="padding:20px;text-align:center;color:var(--ink-muted);">找不到符合條件的指差會話卡</div>';
      return;
    }

    box.innerHTML = filteredPhrases.map((p, idx) => `
      <article class="surface-card phrase-card" data-pidx="${idx}">
        <div class="phrase-head">
          <span class="area-badge">${escHtml(p.cat)}</span>
          <button type="button" class="icon-action-btn" data-quick-speak="${idx}" title="直接朗讀日語" aria-label="朗讀日語">🔊</button>
        </div>
        <div class="phrase-zh">${escHtml(p.zh)}</div>
        <div class="phrase-jp">${escHtml(p.jp)}</div>
        ${p.pron ? `<div class="phrase-pron">發音：${escHtml(p.pron)}</div>` : ''}
      </article>
    `).join('');
  }

  function showPhraseModalAt(idx) {
    if (!filteredPhrases.length) return;
    activePhraseIdx = ((idx % filteredPhrases.length) + filteredPhrases.length) % filteredPhrases.length;
    const p = filteredPhrases[activePhraseIdx];
    document.getElementById('phrase-modal-title').textContent = `${p.cat} · ${activePhraseIdx + 1}/${filteredPhrases.length}`;
    document.getElementById('phrase-jp').textContent = p.jp;
    document.getElementById('phrase-zh').textContent = p.zh;
    document.getElementById('phrase-pron').textContent = p.pron ? `發音：${p.pron}` : '';
  }

  document.getElementById('phrases-list')?.addEventListener('click', (e) => {
    const speakBtn = e.target.closest('[data-quick-speak]');
    if (speakBtn) {
      e.stopPropagation();
      haptic(6);
      const p = filteredPhrases[Number(speakBtn.dataset.quickSpeak)];
      if (p) speakJapanese(p.tts || p.jp, 0.95);
      return;
    }
    const card = e.target.closest('.phrase-card');
    if (card) {
      haptic(6);
      showPhraseModalAt(Number(card.dataset.pidx) || 0);
      openModal('modal-phrase');
    }
  });

  document.getElementById('phrase-search')?.addEventListener('input', (e) => {
    phraseQuery = e.target.value || '';
    renderPhrases();
  });

  document.querySelectorAll('#phrase-cat-bar .filter-chip').forEach((btn) => {
    btn.addEventListener('click', () => {
      haptic(5);
      phraseCat = btn.dataset.pcat || 'ALL';
      document.querySelectorAll('#phrase-cat-bar .filter-chip').forEach((b) => b.classList.toggle('active', b === btn));
      renderPhrases();
    });
  });

  document.getElementById('btn-phrase-speak')?.addEventListener('click', () => {
    haptic(6);
    const p = filteredPhrases[activePhraseIdx];
    if (p) speakJapanese(p.tts || p.jp, 1.0);
  });

  document.getElementById('btn-phrase-slow')?.addEventListener('click', () => {
    haptic(6);
    const p = filteredPhrases[activePhraseIdx];
    if (p) speakJapanese(p.tts || p.jp, 0.8);
  });

  document.getElementById('btn-phrase-contrast')?.addEventListener('click', () => {
    haptic(5);
    const box = document.getElementById('phrase-showcase');
    const isHC = box.classList.toggle('is-high-contrast');
    document.getElementById('btn-phrase-contrast').textContent = isHC ? '還原主題色' : '高對比白底';
  });

  document.getElementById('btn-phrase-prev')?.addEventListener('click', () => { haptic(5); stopSpeech(); showPhraseModalAt(activePhraseIdx - 1); });
  document.getElementById('btn-phrase-next')?.addEventListener('click', () => { haptic(5); stopSpeech(); showPhraseModalAt(activePhraseIdx + 1); });
  document.getElementById('btn-phrase-copy')?.addEventListener('click', () => {
    const p = filteredPhrases[activePhraseIdx];
    if (!p) return;
    navigator.clipboard?.writeText(p.jp).then(() => showToast('✓ 已複製日文會話')).catch(() => showToast('已備妥日文'));
  });

  // ==================== TAB 4D: 行前必備清單 (Checklist) ====================
  let allChecklist = [];
  try {
    const savedChk = safeStorage.get('sendai_checklist_v1');
    allChecklist = savedChk ? JSON.parse(savedChk) : JSON.parse(JSON.stringify(DATA.defaultChecklist || []));
  } catch (_) {
    allChecklist = JSON.parse(JSON.stringify(DATA.defaultChecklist || []));
  }

  function saveChecklist(skipCloud = false) {
    safeStorage.set('sendai_checklist_v1', JSON.stringify(allChecklist));
    if (!skipCloud) scheduleCloudPush();
  }

  function renderChecklist() {
    const box = document.getElementById('checklist-list');
    const countEl = document.getElementById('checklist-count');
    const fillEl = document.getElementById('checklist-fill');
    const total = allChecklist.length;
    const done = allChecklist.filter((c) => !!c.done).length;
    const pct = total ? Math.round((done / total) * 100) : 0;

    if (countEl) countEl.textContent = `已完成 ${done} / ${total} 項 · ${pct}%`;
    if (fillEl) fillEl.style.width = `${pct}%`;
    if (!box) return;

    box.innerHTML = allChecklist.map((item, idx) => `
      <div class="surface-card checklist-item ${item.done ? 'is-done' : ''}" data-chk-idx="${idx}">
        <span class="chk-box">${item.done ? '✓' : ''}</span>
        <span class="chk-text">${escHtml(item.text)}</span>
        <button type="button" class="icon-action-btn is-danger" data-chk-del="${idx}" title="刪除" aria-label="刪除此項目">✕</button>
      </div>
    `).join('');
  }

  document.getElementById('checklist-list')?.addEventListener('click', (e) => {
    const delBtn = e.target.closest('[data-chk-del]');
    if (delBtn) {
      e.stopPropagation();
      haptic(6);
      allChecklist.splice(Number(delBtn.dataset.chkDel), 1);
      saveChecklist();
      renderChecklist();
      showToast('✓ 已移除項目');
      return;
    }
    const row = e.target.closest('.checklist-item');
    if (row) {
      haptic(5);
      const idx = Number(row.dataset.chkIdx);
      if (allChecklist[idx]) {
        allChecklist[idx].done = !allChecklist[idx].done;
        saveChecklist();
        renderChecklist();
      }
    }
  });

  function addChecklistItem() {
    const input = document.getElementById('checklist-input');
    const text = input?.value.trim();
    if (!text) { showToast('請輸入檢查項目'); return; }
    haptic(6);
    allChecklist.push({ id: 'chk-' + Date.now(), text, done: false });
    input.value = '';
    saveChecklist();
    renderChecklist();
    showToast('✓ 已加入行前清單');
  }

  document.getElementById('btn-checklist-add')?.addEventListener('click', addChecklistItem);
  document.getElementById('checklist-input')?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); addChecklistItem(); }
  });

  // ==================== Google Sheets Cloud Sync (100% 向下相容 v2.16) ====================
  let cloudPushTimer = null;

  function getGasUrl() {
    return (safeStorage.get('sendai_gas_url_v1') || DEFAULT_GAS_URL || '').trim();
  }

  function updateCloudUI(statusText, stateKey) {
    const badge = document.getElementById('cloud-sync-badge');
    if (badge) badge.textContent = statusText;
    const led = document.getElementById('top-cloud-led');
    if (led) {
      led.classList.remove('is-synced', 'is-syncing', 'is-offline', 'is-idle');
      led.classList.add('is-' + (stateKey || 'idle'));
    }
    const shareBtn = document.getElementById('btn-share-gas');
    if (shareBtn) shareBtn.style.display = getGasUrl() ? 'inline-flex' : 'none';
  }

  function buildCloudPayload() {
    const ts = Date.now();
    safeStorage.set('sendai_last_edit_v1', String(ts));
    return {
      v: '3.0',
      updatedAt: ts,
      fx: fxState.rate,
      budget: tripBudgetTwd,
      days: tripDays,
      expenses: allExpenses,
      tickets: allTickets,
      checklist: allChecklist,
      placesState,
      transitSelection
    };
  }

  function applyCloudPayload(data) {
    if (!data || typeof data !== 'object') return false;
    if (Array.isArray(data.days) && data.days.length) { tripDays = data.days; saveDays(true); }
    if (Array.isArray(data.expenses)) { allExpenses = normalizeExpenses(data.expenses); saveExpenses(true); }
    if (Array.isArray(data.tickets)) { allTickets = data.tickets; saveTickets(true); }
    if (Array.isArray(data.checklist)) { allChecklist = data.checklist; saveChecklist(true); }
    if (data.placesState && typeof data.placesState === 'object') {
      placesState = {
        visitedIds: Array.isArray(data.placesState.visitedIds) ? data.placesState.visitedIds : [],
        customPlaces: Array.isArray(data.placesState.customPlaces) ? data.placesState.customPlaces : []
      };
      savePlacesState(true);
    }
    if (data.transitSelection) {
      transitSelection = { ...transitSelection, ...data.transitSelection };
      safeStorage.set('sendai_transit_plan_v3', JSON.stringify(transitSelection));
    }
    if (data.budget) {
      tripBudgetTwd = Number(data.budget) || tripBudgetTwd;
      safeStorage.set('sendai_budget_v3', String(tripBudgetTwd));
    }
    if (data.fx) {
      fxState.rate = parseFloat(data.fx) || fxState.rate;
      saveFxState();
    }
    if (data.updatedAt) safeStorage.set('sendai_last_edit_v1', String(data.updatedAt));
    renderAll();
    return true;
  }

  async function pushToCloud(silent = true) {
    const url = getGasUrl();
    if (!url) { updateCloudUI('尚未綁定後台', 'idle'); return false; }
    updateCloudUI('同步中...', 'syncing');
    try {
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ room: GAS_ROOM_ID, data: buildCloudPayload() })
      });
      const json = await res.json();
      if (json && json.ok) {
        updateCloudUI('已同步試算表', 'synced');
        if (!silent) showToast('✓ 已同步至 Google 試算表');
        return true;
      }
      throw new Error('Write failed');
    } catch (_) {
      updateCloudUI('離線快取模式', 'offline');
      if (!silent) showToast('目前離線，變更已安全保存在本機');
      return false;
    }
  }

  async function pullFromCloud(force = false, silent = true) {
    const url = getGasUrl();
    if (!url) { updateCloudUI('尚未綁定後台', 'idle'); return false; }
    updateCloudUI('連線檢查中...', 'syncing');
    try {
      const sep = url.includes('?') ? '&' : '?';
      const res = await fetch(`${url}${sep}room=${encodeURIComponent(GAS_ROOM_ID)}&t=${Date.now()}`);
      const json = await res.json();
      if (!json || !json.ok) throw new Error('Read failed');
      if (json.data) {
        const remoteTs = Number(json.data.updatedAt || 0);
        const localTs = Number(safeStorage.get('sendai_last_edit_v1') || 0);
        if (force || remoteTs > localTs || localTs === 0) {
          applyCloudPayload(json.data);
          updateCloudUI('已同步試算表', 'synced');
          if (!silent) showToast('✓ 已載入最新 Google 試算表資料');
        } else if (localTs > remoteTs) {
          await pushToCloud(true);
        } else {
          updateCloudUI('已同步試算表', 'synced');
          if (!silent) showToast('✓ 已是最新資料');
        }
      } else {
        await pushToCloud(true);
      }
      return true;
    } catch (_) {
      updateCloudUI('離線快取模式', 'offline');
      if (!silent) showToast('連線失敗，目前使用離線快取');
      return false;
    }
  }

  function scheduleCloudPush() {
    if (!getGasUrl()) return;
    clearTimeout(cloudPushTimer);
    cloudPushTimer = setTimeout(() => pushToCloud(true), 800);
  }

  document.getElementById('btn-top-sync')?.addEventListener('click', () => {
    haptic(6);
    pullFromCloud(true, false);
  });

  document.getElementById('btn-gas-sync')?.addEventListener('click', () => {
    haptic(6);
    pullFromCloud(true, false);
  });

  document.getElementById('btn-gas-config')?.addEventListener('click', () => {
    const nextUrl = window.prompt('請貼上 Google Apps Script Web App 網址（留空恢復預設）：', getGasUrl());
    if (nextUrl === null) return;
    const clean = nextUrl.trim();
    if (clean) safeStorage.set('sendai_gas_url_v1', clean);
    else safeStorage.remove('sendai_gas_url_v1');
    showToast('✓ 已更新雲端同步網址，正在同步...');
    pullFromCloud(true, false);
  });

  document.getElementById('btn-share-gas')?.addEventListener('click', () => {
    const base = window.location.origin + window.location.pathname;
    const shareUrl = `${base}?gas=${encodeURIComponent(getGasUrl())}`;
    navigator.clipboard?.writeText(shareUrl).then(() => showToast('✓ 已複製雙人免設定同步連結')).catch(() => showToast('請手動複製網址'));
  });

  document.getElementById('btn-reset-all')?.addEventListener('click', () => {
    askConfirm('確定要將本機行程、記帳、票券、清單與探店狀態恢復為預設值嗎？', () => {
      ['sendai_itinerary_v28', 'sendai_itinerary_v27', 'sendai_expenses_v27', 'sendai_tickets_v27', 'sendai_checklist_v1', 'sendai_places_v3', 'sendai_budget_v3', 'sendai_transit_plan_v3']
        .forEach((k) => safeStorage.remove(k));
      loadDays();
      loadExpenses();
      allTickets = JSON.parse(JSON.stringify(DATA.defaultTickets || []));
      allChecklist = JSON.parse(JSON.stringify(DATA.defaultChecklist || []));
      placesState = { visitedIds: [], customPlaces: [] };
      tripBudgetTwd = DATA.tripMeta?.defaultBudgetTwd || 60000;
      transitSelection = { outbound: 'd3-plan-prime', returnPlans: 'd4-plan-prime' };
      renderAll();
      showToast('✓ 已恢復預設旅遊資料');
    });
  });

  // URL ?gas=... onboarding
  (function initGasFromQuery() {
    try {
      const params = new URLSearchParams(window.location.search);
      const urlGas = params.get('gas');
      if (urlGas && urlGas.startsWith('https://script.google.com/')) {
        safeStorage.set('sendai_gas_url_v1', urlGas.trim());
        params.delete('gas');
        const clean = window.location.pathname + (params.toString() ? '?' + params.toString() : '') + window.location.hash;
        window.history.replaceState({}, '', clean);
      }
    } catch (_) {}
  })();

  // ==================== Boot & Service Worker ====================
  function renderAll() {
    updateNowNext();
    renderTimeline();
    renderPlaces();
    renderWallet();
    renderTickets();
    renderTransitPlans();
    renderGuideStaticSections();
    renderPhrases();
    renderChecklist();
    syncFxUI();
  }

  // Auto-select today's tab during trip dates
  (function autoSelectTripDay() {
    const now = new Date();
    const key = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
    const idx = tripDays.findIndex((d) => d.fullDate === key);
    if (idx >= 0) currentDay = idx;
  })();

  renderAll();
  selectDay(currentDay);
  setInterval(updateNowNext, 30000);
  fetchLiveFxRate(false);
  pullFromCloud(false, true);

  if ('serviceWorker' in navigator && window.location.protocol.startsWith('http')) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').then((reg) => {
        if (reg && reg.update) reg.update();
      }).catch(() => {});
    });
  }
})();
