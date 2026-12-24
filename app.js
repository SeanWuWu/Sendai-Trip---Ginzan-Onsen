/**
 * 仙台・銀山溫泉 雙人旅誌 v3.0 — 大正浪漫琥珀金核心互動引擎
 * 完整還原 v2.16 和洋立體雙色金線 SVG Icon × Zero-Build 多檔原生架構 × Google Sheets 雲端同步
 */
(function () {
  'use strict';

  const DATA = window.HANDBOOK_DATA || {};
  const IS_PREVIEW_SANDBOX = !!window.__PREVIEW_SANDBOX;
  const DEFAULT_GAS_URL = 'https://script.google.com/macros/s/AKfycbyn9Yqa_S7KqVzId8D6VGOdNWukyyftw_nyMziPIkFaCFr6QlCDOc-C0rxBcDuTlszm/exec';
  const GAS_ROOM_ID = 'sendai_2027_couple';

  // ==================== 完整還原 v2.16 和洋立體雙色金線 SVG Icon 系統 ====================
  const CRAFT = {
    map: `<svg class="taisho-svg-icon" aria-hidden="true" viewBox="0 0 24 24"><ellipse cx="12" cy="21" rx="4.5" ry="1.5" opacity="0.6"/><path d="M12 2c-4 0-7 3-7 7 0 4.8 7 11.2 7 11.2S19 13.8 19 9c0-4-3-7-7-7z" fill="rgba(226,166,84,0.22)"/><circle cx="12" cy="9" r="2.6" fill="#131922"/></svg>`,
    hotel: `<svg class="taisho-svg-icon" aria-hidden="true" viewBox="0 0 24 24"><polygon points="12 2.5 2 10.5 22 10.5" fill="rgba(226,166,84,0.22)"/><rect x="4.5" y="10.5" width="15" height="9.5"/><rect x="9.5" y="14" width="5" height="6" fill="rgba(226,166,84,0.25)"/><circle cx="18" cy="13.5" r="1.2"/></svg>`,
    transit: `<svg class="taisho-svg-icon" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 3h10l1.5 2.5H5.5L7 3z" fill="rgba(226,166,84,0.25)"/><rect x="4.5" y="5.5" width="15" height="12.5" rx="2" fill="rgba(226,166,84,0.15)"/><rect x="6.5" y="7.5" width="4.5" height="4"/><rect x="13" y="7.5" width="4.5" height="4"/><circle cx="12" cy="15" r="1.6"/><path d="m7 18-2 3M17 18l2 3"/></svg>`,
    /* 雙螺旋槳大正時代復古客機 */
    flight: `<svg class="taisho-svg-icon" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 2.2c-1.1 0-1.8 1.1-1.8 2.8v12.8l-2.6 3.2h8.8l-2.6-3.2V5c0-1.7-.7-2.8-1.8-2.8z" fill="rgba(226,166,84,0.3)"/><path d="M11 6.2h2v2h-2z" fill="#131922" stroke="var(--amber)" stroke-width="0.8"/><path d="M1.5 9.6l9-1.3v3.2l-9-.8z M22.5 9.6l-9-1.3v3.2l9-.8z" fill="rgba(226,166,84,0.22)"/><rect x="5.1" y="7.5" width="3.2" height="5.2" rx="1.2" fill="rgba(226,166,84,0.35)"/><line x1="3.2" y1="7.3" x2="10.2" y2="7.3" stroke="var(--amber)" stroke-width="1.6"/><circle cx="6.7" cy="7.3" r="1.2" fill="var(--amber)"/><rect x="15.7" y="7.5" width="3.2" height="5.2" rx="1.2" fill="rgba(226,166,84,0.35)"/><line x1="13.8" y1="7.3" x2="20.8" y2="7.3" stroke="var(--amber)" stroke-width="1.6"/><circle cx="17.3" cy="7.3" r="1.2" fill="var(--amber)"/><path d="M7.2 19.8h9.6l-1.5 2.2h-6.6z" fill="rgba(226,166,84,0.25)"/><line x1="12" y1="18" x2="12" y2="22" stroke="var(--amber)" stroke-width="1.3"/></svg>`,
    edit: `<svg class="taisho-svg-icon" aria-hidden="true" viewBox="0 0 24 24"><polygon points="16 3 21 8 8 21 3 21 3 16 16 3" fill="rgba(226,166,84,0.22)"/><line x1="13.5" y1="5.5" x2="18.5" y2="10.5"/></svg>`,
    del: `<svg class="taisho-svg-icon" aria-hidden="true" viewBox="0 0 24 24"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" fill="rgba(194,74,74,0.2)"/><line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/></svg>`,
    food: `<svg class="taisho-svg-icon" aria-hidden="true" viewBox="0 0 24 24"><path d="M4 12h16a8 8 0 0 1-16 0z" fill="rgba(226,166,84,0.22)"/><path d="M2 12h20M9 20h6M7 4.5l13 2.5"/></svg>`,
    spot: `<svg class="taisho-svg-icon" aria-hidden="true" viewBox="0 0 24 24"><path d="M2.5 5.5c5 2 14 2 19 0"/><path d="M4.5 9.5h15"/><path d="M7 6v15M17 6v15"/></svg>`,
    shop: `<svg class="taisho-svg-icon" aria-hidden="true" viewBox="0 0 24 24"><path d="M5 8h14l-1.2 12a2 2 0 0 1-2 1.8H8.2a2 2 0 0 1-2-1.8L5 8z" fill="rgba(226,166,84,0.22)"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>`,
    compass: `<svg class="taisho-svg-icon" aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5" fill="rgba(226,166,84,0.18)"/><polygon points="15.8 8.2 13.6 13.6 8.2 15.8 10.4 10.4" fill="rgba(226,166,84,0.38)"/><circle cx="12" cy="12" r="1.3" fill="#131922"/></svg>`,
    taxi: `<svg class="taisho-svg-icon" aria-hidden="true" viewBox="0 0 24 24"><path d="M5 11l2-5h10l2 5" fill="rgba(226,166,84,0.2)"/><rect x="3" y="11" width="18" height="6" rx="1.8" fill="rgba(226,166,84,0.22)"/><circle cx="7.5" cy="17.5" r="1.8"/><circle cx="16.5" cy="17.5" r="1.8"/><path d="M10 4h4v2h-4z"/></svg>`,
    phone: `<svg class="taisho-svg-icon" aria-hidden="true" viewBox="0 0 24 24"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" fill="rgba(226,166,84,0.22)"/></svg>`,
    speech: `<svg class="taisho-svg-icon" aria-hidden="true" viewBox="0 0 24 24"><path class="svg-accent-fill" d="M5 5h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H10l-4.5 3.5V17H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z"/><path d="M5 5h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H10l-4.5 3.5V17H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z"/><path d="M8 9.5h8M8 12.5h5"/></svg>`,
    speaker: `<svg class="taisho-svg-icon" aria-hidden="true" viewBox="0 0 24 24"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" fill="rgba(226,166,84,0.25)"/><path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14"/></svg>`,
    plus: `<svg class="taisho-svg-icon" aria-hidden="true" style="width:13px;height:13px;" viewBox="0 0 24 24"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>`
  };

  // ==================== Safe Storage ====================
  const memStore = {};
  const safeStorage = {
    get(key) {
      if (IS_PREVIEW_SANDBOX) return memStore[key] ?? null;
      try { return window.localStorage.getItem(key); } catch (_) { return memStore[key] ?? null; }
    },
    set(key, val) {
      memStore[key] = String(val);
      if (IS_PREVIEW_SANDBOX) return;
      try { window.localStorage.setItem(key, String(val)); } catch (_) {}
    },
    remove(key) {
      delete memStore[key];
      if (IS_PREVIEW_SANDBOX) return;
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

  // ==================== Toast (#4 Dynamic Island 靈動提示) & Modal (#2 Draggable Bottom Sheet) ====================
  const toastEl = document.getElementById('app-toast');
  const islandPill = document.getElementById('top-capsule-pill');
  const islandCompactText = document.getElementById('island-compact-text');
  const islandToastText = document.getElementById('island-toast-text');
  let toastTimer = null;
  let islandToastTimer = null;
  let activeTabName = 'itinerary';

  function syncIslandScrollState() {
    if (!islandPill) return;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const ratio = Math.max(0, Math.min(1, window.scrollY / maxScroll));
    islandPill.style.setProperty('--island-progress', ratio.toFixed(3));
    if (islandPill.classList.contains('is-island-toast')) return;
    const isScrolled = window.scrollY >= 48;
    islandPill.classList.toggle('is-island-compact', isScrolled);
  }

  let activeUndoHandler = null;

  function showToast(msg, undoFn = null) {
    activeUndoHandler = typeof undoFn === 'function' ? undoFn : null;
    const modalOpen = document.body.classList.contains('modal-open');
    const studioOpen = document.getElementById('glass-studio-panel')?.classList.contains('open');
    if (!activeUndoHandler && islandPill && islandToastText && !modalOpen && !studioOpen) {
      islandToastText.textContent = msg;
      islandPill.classList.remove('is-island-compact');
      islandPill.classList.add('is-island-toast');
      clearTimeout(islandToastTimer);
      islandToastTimer = setTimeout(() => {
        islandPill.classList.remove('is-island-toast');
        syncIslandScrollState();
      }, 2350);
      return;
    }
    if (!toastEl) return;
    if (activeUndoHandler) {
      toastEl.classList.add('has-undo');
      toastEl.innerHTML = `<span class="toast-msg">${escHtml(msg)}</span><button type="button" class="toast-undo-btn" id="btn-toast-undo">復原</button>`;
      const undoBtn = document.getElementById('btn-toast-undo');
      undoBtn?.addEventListener('click', (ev) => {
        ev.stopPropagation();
        const fn = activeUndoHandler;
        activeUndoHandler = null;
        clearTimeout(toastTimer);
        toastEl.classList.remove('show', 'has-undo');
        haptic(6);
        if (fn) fn();
      }, { once: true });
    } else {
      toastEl.classList.remove('has-undo');
      toastEl.textContent = msg;
    }
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove('show', 'has-undo');
      activeUndoHandler = null;
    }, activeUndoHandler ? 4600 : 2400);
  }

  let closeGlassStudio = function () {};
  let preserveStudioOnNextModal = false;

  function syncBodyLock() {
    const anyModal = !!document.querySelector('.modal-backdrop.open');
    document.body.classList.toggle('modal-open', anyModal);
    const phraseOpen = !!document.querySelector('#modal-phrase.open, #modal-driver.open');
    document.body.classList.toggle('phrase-modal-open', phraseOpen);
  }

  function resetSheetStyles(backdrop) {
    if (!backdrop) return;
    backdrop.style.background = '';
    const sheet = backdrop.querySelector('.modal-sheet');
    if (sheet) {
      sheet.classList.remove('is-sheet-snapping', 'is-sheet-dismissing');
      sheet.style.transform = '';
    }
  }

  const FOCUSABLE_SEL = 'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
  const modalLastFocus = new Map();

  function getModalFocusables(modalEl) {
    return Array.from(modalEl.querySelectorAll(FOCUSABLE_SEL)).filter((node) => {
      const style = window.getComputedStyle(node);
      return style.display !== 'none' && style.visibility !== 'hidden' && node.offsetParent !== null;
    });
  }

  function openModal(id, opts = {}) {
    const el = document.getElementById(id);
    if (!el) return;
    if (document.activeElement && document.activeElement instanceof HTMLElement && !el.contains(document.activeElement)) {
      modalLastFocus.set(id, document.activeElement);
    }
    const keepStudio = !!(opts.keepStudio || preserveStudioOnNextModal);
    preserveStudioOnNextModal = false;
    if (!keepStudio) closeGlassStudio();
    resetSheetStyles(el);
    el.classList.add('open');
    el.setAttribute('aria-hidden', 'false');
    syncBodyLock();
    const sheet = el.querySelector('.modal-sheet');
    if (sheet && !sheet.hasAttribute('tabindex')) sheet.setAttribute('tabindex', '-1');
    requestAnimationFrame(() => {
      const focusables = getModalFocusables(el);
      const target = focusables[0] || sheet;
      if (target && typeof target.focus === 'function') target.focus({ preventScroll: true });
    });
  }

  function restoreModalFocus(id) {
    const prev = modalLastFocus.get(id);
    modalLastFocus.delete(id);
    if (prev && prev.isConnected && typeof prev.focus === 'function') {
      requestAnimationFrame(() => prev.focus({ preventScroll: true }));
    }
  }

  function closeModal(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.remove('open');
    el.setAttribute('aria-hidden', 'true');
    resetSheetStyles(el);
    if (id === 'modal-phrase' || id === 'modal-driver') stopSpeech();
    syncBodyLock();
    restoreModalFocus(id);
  }

  function closeAllModals() {
    let lastId = null;
    document.querySelectorAll('.modal-backdrop.open').forEach((m) => {
      lastId = m.id;
      m.classList.remove('open');
      m.setAttribute('aria-hidden', 'true');
      resetSheetStyles(m);
    });
    stopSpeech();
    syncBodyLock();
    if (lastId) restoreModalFocus(lastId);
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') {
      const openModals = Array.from(document.querySelectorAll('.modal-backdrop.open'));
      if (openModals.length) {
        const topModal = openModals[openModals.length - 1];
        const focusables = getModalFocusables(topModal);
        if (focusables.length) {
          const first = focusables[0];
          const last = focusables[focusables.length - 1];
          if (e.shiftKey && (document.activeElement === first || !topModal.contains(document.activeElement))) {
            e.preventDefault();
            last.focus();
          } else if (!e.shiftKey && (document.activeElement === last || !topModal.contains(document.activeElement))) {
            e.preventDefault();
            first.focus();
          }
        }
      }
      return;
    }
    if (e.key !== 'Escape') return;
    const openModals = Array.from(document.querySelectorAll('.modal-backdrop.open'));
    if (openModals.length) {
      closeModal(openModals[openModals.length - 1].id);
      return;
    }
    const studioPanel = document.getElementById('glass-studio-panel');
    if (studioPanel?.classList.contains('open')) {
      closeGlassStudio();
    }
  });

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

  // #2 Draggable Bottom Sheet：自動注入 iOS 底部抽屜拖曳手把＋內建「調校玻璃」直達鍵並支援手機下滑收合
  let toggleGlassStudioForModal = function () {};
  (function initDraggableSheets() {
    const sliderIconSvg = '<svg viewBox="0 0 24 24" width="12" height="12" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" fill="none"><line x1="4" y1="6" x2="20" y2="6"/><circle cx="9" cy="6" r="2.2" fill="currentColor"/><line x1="4" y1="12" x2="20" y2="12"/><circle cx="15" cy="12" r="2.2" fill="currentColor"/><line x1="4" y1="18" x2="20" y2="18"/><circle cx="11" cy="18" r="2.2" fill="currentColor"/></svg>';
    document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
      if (backdrop.id === 'modal-confirm') return;
      const sheet = backdrop.querySelector('.modal-sheet');
      if (!sheet) return;
      if (!sheet.querySelector('.sheet-grabber-zone')) {
        const grab = document.createElement('div');
        grab.className = 'sheet-grabber-zone';
        grab.setAttribute('aria-hidden', 'true');
        grab.innerHTML = '<span class="sheet-grabber"></span>';
        sheet.insertBefore(grab, sheet.firstChild);
      }

      // 在每個抽屜標題列右側加入「調校玻璃」直達按鈕，開著抽屜也能一鍵上下分屏微調玻璃
      const head = sheet.querySelector('.modal-head');
      const closeBtn = head?.querySelector('.modal-close');
      if (head && closeBtn && !head.querySelector('.modal-glass-btn')) {
        const actions = document.createElement('div');
        actions.className = 'modal-head-actions';
        const gBtn = document.createElement('button');
        gBtn.type = 'button';
        gBtn.className = 'modal-glass-btn';
        gBtn.title = '即時調校抽屜玻璃效果';
        gBtn.innerHTML = `${sliderIconSvg}<span>調校玻璃</span>`;
        gBtn.addEventListener('click', (ev) => {
          ev.stopPropagation();
          haptic(5);
          toggleGlassStudioForModal();
        });
        head.insertBefore(actions, closeBtn);
        actions.appendChild(gBtn);
        actions.appendChild(closeBtn);
      }

      let active = false;
      let dragging = false;
      let startX = 0;
      let startY = 0;
      let startT = 0;
      let lastDy = 0;

      function canStartDrag(target) {
        if (window.innerWidth >= 900) return false;
        if (!backdrop.classList.contains('open')) return false;
        if (target.closest('input, textarea, select, button, a')) {
          return !!target.closest('.sheet-grabber-zone');
        }
        return !!target.closest('.sheet-grabber-zone, .modal-head') || sheet.scrollTop <= 1;
      }

      function onStart(x, y, target) {
        if (!canStartDrag(target)) return;
        active = true;
        dragging = false;
        startX = x;
        startY = y;
        startT = Date.now();
        lastDy = 0;
        sheet.classList.remove('is-sheet-snapping', 'is-sheet-dismissing');
      }

      function onMove(x, y, e) {
        if (!active) return;
        const dx = x - startX;
        const dy = y - startY;
        if (!dragging) {
          if (Math.abs(dy) < 6 && Math.abs(dx) < 6) return;
          if (dy <= 0 || Math.abs(dx) > dy * 0.9) {
            active = false;
            return;
          }
          dragging = true;
        }
        if (e && e.cancelable) e.preventDefault();
        lastDy = Math.max(0, dy);
        sheet.style.transform = `translate3d(0, ${lastDy.toFixed(1)}px, 0)`;
        const baseDim = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--backdrop-dim')) || 0.56;
        const ratio = Math.max(0, 1 - lastDy / 340);
        backdrop.style.background = `rgba(6, 10, 18, ${(baseDim * ratio).toFixed(3)})`;
      }

      function onEnd() {
        if (!active) return;
        const wasDragging = dragging;
        active = false;
        dragging = false;
        if (!wasDragging) return;
        const elapsed = Math.max(16, Date.now() - startT);
        const velocity = lastDy / elapsed;
        if (lastDy >= 88 || velocity >= 0.55) {
          haptic(6);
          sheet.classList.add('is-sheet-dismissing');
          sheet.style.transform = 'translate3d(0, 105%, 0)';
          backdrop.style.background = 'rgba(6, 10, 18, 0)';
          setTimeout(() => closeModal(backdrop.id), 190);
        } else {
          sheet.classList.add('is-sheet-snapping');
          sheet.style.transform = 'translate3d(0, 0, 0)';
          backdrop.style.background = '';
          setTimeout(() => sheet.classList.remove('is-sheet-snapping'), 300);
        }
      }

      sheet.addEventListener('touchstart', (e) => {
        if (e.touches.length !== 1) return;
        onStart(e.touches[0].clientX, e.touches[0].clientY, e.target);
      }, { passive: true });
      sheet.addEventListener('touchmove', (e) => {
        if (!active || e.touches.length !== 1) return;
        onMove(e.touches[0].clientX, e.touches[0].clientY, e);
      }, { passive: false });
      sheet.addEventListener('touchend', onEnd, { passive: true });
      sheet.addEventListener('touchcancel', onEnd, { passive: true });

      sheet.addEventListener('mousedown', (e) => {
        if (e.button !== 0) return;
        if (!e.target.closest('.sheet-grabber-zone, .modal-head')) return;
        onStart(e.clientX, e.clientY, e.target);
      });
      window.addEventListener('mousemove', (e) => { if (active) onMove(e.clientX, e.clientY, e); });
      window.addEventListener('mouseup', onEnd);
    });
  })();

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

  // ==================== Battery-Smart 浪漫落雪 ＋ 底部液態玻璃互動積雪引擎 ====================
  const snowConfig = { opacity: 1.0, speed: 1.0 };
  const snowFX = {
    shakeDock() {},
    brushDock() {},
    gust() {},
    getDockSnowAvg() { return 0; }
  };

  (function initSnow() {
    const canvas = document.getElementById('snow-canvas');
    const dockCanvas = document.getElementById('dock-snow-canvas');
    const dockNav = document.getElementById('bottom-taisho-nav');
    if (!canvas) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = canvas.getContext('2d');
    const dctx = dockCanvas ? dockCanvas.getContext('2d') : null;
    if (!ctx) return;

    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = window.innerWidth;
    let h = Math.max(window.innerHeight, Math.round(canvas.getBoundingClientRect().height || window.innerHeight));
    let dockW = 0;
    const DOCK_H = 26;
    const DOCK_BASE_Y = 22;
    let rafId = null;

    function resizeSkyCanvas(force = false) {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      const nextW = window.innerWidth;
      const measuredH = Math.max(window.innerHeight, Math.round(canvas.getBoundingClientRect().height || 0));
      // 忽略手機捲動時網址列收合造成的垂直微幅縮放（< 150px），避免雪花跳動重設
      if (!force && nextW === w && Math.abs(measuredH - h) < 150) return;
      w = nextW;
      h = Math.max(measuredH, window.innerHeight);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function resizeDockCanvas() {
      if (!dockCanvas || !dctx || !dockNav) return;
      const nw = Math.round(dockNav.offsetWidth || 0);
      if (nw < 40) { dockW = 0; return; }
      if (nw === dockW && dockCanvas.width === Math.round(nw * dpr)) return;
      dockW = nw;
      dockCanvas.width = Math.round(dockW * dpr);
      dockCanvas.height = Math.round(DOCK_H * dpr);
      dctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    resizeSkyCanvas(true);
    resizeDockCanvas();
    window.addEventListener('resize', () => {
      resizeSkyCanvas(false);
      resizeDockCanvas();
    }, { passive: true });
    window.addEventListener('orientationchange', () => {
      setTimeout(() => { resizeSkyCanvas(true); resizeDockCanvas(); }, 120);
    }, { passive: true });
    if (dockNav && typeof ResizeObserver !== 'undefined') {
      new ResizeObserver(() => resizeDockCanvas()).observe(dockNav);
    }

    // 46 顆層次感飄雪粒子
    const flakes = Array.from({ length: 46 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 2.1 + 0.85,
      vy: Math.random() * 0.56 + 0.30,
      vx: (Math.random() - 0.5) * 0.24,
      phase: Math.random() * Math.PI * 2,
      a: Math.random() * 0.42 + 0.22
    }));

    // 底部液態玻璃積雪高度場（直接繪製於 dock-snow-canvas 局部座標，與玻璃 0ms 同步不跑位）
    const BINS = 52;
    const MAX_SNOW_H = 10.5;
    const bins = new Float32Array(BINS);
    const edgeProfile = new Float32Array(BINS);
    const driftBias = new Float32Array(BINS);
    for (let i = 0; i < BINS; i++) {
      const u = i / (BINS - 1);
      edgeProfile[i] = Math.pow(Math.sin(u * Math.PI), 0.45);
      driftBias[i] = 0.76 + 0.24 * Math.sin(u * Math.PI * 3.1 + 0.6) * Math.cos(u * Math.PI * 1.4);
    }

    // 互動震落／拂落雪粉粒子（改用 dock 局部座標，與積雪完全鎖定）
    const puffs = [];
    let windGust = 0;
    let frameCount = 0;

    function getDockSpan() {
      if (!dockNav || dockW < 40) return null;
      const navH = dockNav.offsetHeight || 56;
      const inset = Math.min(22, navH * 0.40);
      return { left: inset, right: dockW - inset, width: Math.max(10, dockW - inset * 2) };
    }

    function clientXToDockU(clientX) {
      if (!dockNav || dockW < 40) return 0.5;
      const r = dockNav.getBoundingClientRect();
      const span = getDockSpan();
      if (!span || r.width < 40) return 0.5;
      const localX = clientX - r.left;
      return Math.max(0, Math.min(1, (localX - span.left) / span.width));
    }

    function spawnPuff(x, y, vx, vy, r, a) {
      if (puffs.length > 90) puffs.shift();
      puffs.push({ x, y, vx, vy, r, a, life: 1.0, decay: 0.022 + Math.random() * 0.018 });
    }

    function depositSnow(binIdx, amount) {
      const spread = [0.24, 0.55, 0.85, 1.0, 0.85, 0.55, 0.24];
      for (let d = -3; d <= 3; d++) {
        const bi = binIdx + d;
        if (bi < 0 || bi >= BINS) continue;
        const cap = MAX_SNOW_H * edgeProfile[bi] * driftBias[bi];
        bins[bi] = Math.min(cap, bins[bi] + amount * spread[d + 3]);
      }
    }

    function relaxSnow() {
      for (let i = 1; i < BINS - 1; i++) {
        const avg = (bins[i - 1] + bins[i] * 2 + bins[i + 1]) * 0.25;
        bins[i] += (avg - bins[i]) * 0.14;
        const cap = MAX_SNOW_H * edgeProfile[i] * driftBias[i];
        if (bins[i] > cap) bins[i] = cap;
      }
      bins[0] = Math.min(bins[0], bins[1] * 0.45);
      bins[BINS - 1] = Math.min(bins[BINS - 1], bins[BINS - 2] * 0.45);
    }

    // 外部互動 API：點擊分頁震落、手指輕刷拂雪、左右換天微風
    snowFX.shakeDock = function (clientX, strength = 1.0) {
      const span = getDockSpan();
      if (!span || snowConfig.opacity <= 0.01) return;
      const u = clientXToDockU(clientX);
      const centerBin = Math.round(u * (BINS - 1));
      let shakenTotal = 0;
      for (let i = 0; i < BINS; i++) {
        const dist = Math.abs(i - centerBin) / BINS;
        const influence = Math.max(0.18, Math.exp(-dist * dist * 16));
        const drop = bins[i] * 0.44 * influence * strength;
        if (drop > 0.06) {
          bins[i] = Math.max(0, bins[i] - drop);
          shakenTotal += drop;
          if (Math.random() < 0.55) {
            const px = span.left + (i / (BINS - 1)) * span.width;
            const py = DOCK_BASE_Y - bins[i] - 1;
            const dir = (i - centerBin) >= 0 ? 1 : -1;
            spawnPuff(px + (Math.random() - 0.5) * 4, py, dir * (0.4 + Math.random() * 1.1) + (Math.random() - 0.5) * 0.6, -(0.7 + Math.random() * 1.0), 1.0 + Math.random() * 1.4, 0.55 + Math.random() * 0.35);
          }
        }
      }
      if (shakenTotal < 0.4) {
        const px = span.left + u * span.width;
        for (let k = 0; k < 5; k++) {
          spawnPuff(px + (Math.random() - 0.5) * 24, DOCK_BASE_Y - 1, (Math.random() - 0.5) * 1.3, -(0.6 + Math.random() * 0.8), 0.9 + Math.random() * 1.1, 0.45);
        }
      }
    };

    snowFX.brushDock = function (clientX) {
      const span = getDockSpan();
      if (!span || snowConfig.opacity <= 0.01) return;
      const u = clientXToDockU(clientX);
      const c = Math.round(u * (BINS - 1));
      for (let d = -4; d <= 4; d++) {
        const bi = c + d;
        if (bi < 0 || bi >= BINS) continue;
        const drop = bins[bi] * (0.55 - Math.abs(d) * 0.08);
        if (drop > 0.05) {
          bins[bi] = Math.max(0, bins[bi] - drop);
          if (Math.random() < 0.45) {
            const px = span.left + (bi / (BINS - 1)) * span.width;
            spawnPuff(px, DOCK_BASE_Y - bins[bi] - 1, (Math.random() - 0.5) * 1.6, -(0.6 + Math.random() * 0.9), 1.0 + Math.random() * 1.3, 0.72);
          }
        }
      }
    };

    snowFX.gust = function (dir) {
      windGust = Math.max(-2.2, Math.min(2.2, windGust - dir * 1.4));
      const span = getDockSpan();
      if (!span || snowConfig.opacity <= 0.01) return;
      for (let i = 2; i < BINS - 2; i += 4) {
        if (bins[i] > 1.2 && Math.random() < 0.6) {
          const loss = Math.min(bins[i] * 0.22, 0.9);
          bins[i] -= loss;
          const px = span.left + (i / (BINS - 1)) * span.width;
          spawnPuff(px, DOCK_BASE_Y - bins[i] - 1, -dir * (1.2 + Math.random() * 1.5), -(0.5 + Math.random() * 0.8), 1.0 + Math.random() * 1.1, 0.62);
        }
      }
    };

    snowFX.getDockSnowAvg = function () {
      let sum = 0;
      for (let i = 0; i < BINS; i++) sum += bins[i];
      return sum / BINS;
    };

    function drawDockSnow(op) {
      if (!dctx || dockW < 40) return;
      dctx.clearRect(0, 0, dockW, DOCK_H);
      const span = getDockSpan();
      if (!span) return;

      let maxCur = 0;
      for (let i = 0; i < BINS; i++) if (bins[i] > maxCur) maxCur = bins[i];
      const step = span.width / (BINS - 1);
      const baseY = DOCK_BASE_Y;

      if (maxCur >= 0.08) {
        dctx.save();
        dctx.globalAlpha = Math.min(1, op);

        // 1. 玻璃上緣柔和接觸陰影
        dctx.beginPath();
        dctx.moveTo(span.left, baseY + 1.4);
        for (let i = 0; i < BINS; i++) {
          dctx.lineTo(span.left + i * step, baseY - bins[i] * 0.35 + 1.2);
        }
        dctx.lineTo(span.right, baseY + 1.4);
        dctx.closePath();
        dctx.fillStyle = 'rgba(8, 13, 24, 0.26)';
        dctx.fill();

        // 2. 平滑二次貝茲曲線雪丘本體
        dctx.beginPath();
        dctx.moveTo(span.left, baseY);
        dctx.lineTo(span.left, baseY - bins[0]);
        for (let i = 1; i < BINS - 1; i++) {
          const cx = span.left + i * step;
          const cy = baseY - bins[i];
          const nx = span.left + (i + 1) * step;
          const ny = baseY - bins[i + 1];
          dctx.quadraticCurveTo(cx, cy, (cx + nx) * 0.5, (cy + ny) * 0.5);
        }
        dctx.lineTo(span.right, baseY - bins[BINS - 1]);
        dctx.lineTo(span.right, baseY + 0.8);
        dctx.quadraticCurveTo(span.left + span.width * 0.5, baseY + 1.6, span.left, baseY + 0.8);
        dctx.closePath();

        const grad = dctx.createLinearGradient(0, baseY - maxCur - 1, 0, baseY + 1.5);
        grad.addColorStop(0, 'rgba(255, 254, 250, 0.96)');
        grad.addColorStop(0.55, 'rgba(232, 241, 254, 0.86)');
        grad.addColorStop(1, 'rgba(255, 234, 196, 0.34)');
        dctx.fillStyle = grad;
        dctx.fill();

        // 3. 雪稜頂部微光描線與星點霜晶閃爍
        dctx.beginPath();
        dctx.moveTo(span.left + step, baseY - bins[1]);
        for (let i = 2; i < BINS - 1; i++) {
          dctx.lineTo(span.left + i * step, baseY - bins[i]);
        }
        dctx.strokeStyle = 'rgba(255, 255, 255, 0.78)';
        dctx.lineWidth = 0.9;
        dctx.stroke();

        for (let i = 5; i < BINS - 5; i += 8) {
          if (bins[i] < 1.6) continue;
          const twinkle = 0.25 + 0.55 * Math.pow(Math.sin(frameCount * 0.045 + i * 1.7), 2);
          dctx.beginPath();
          dctx.arc(span.left + i * step, baseY - bins[i] * 0.65, 1.05, 0, Math.PI * 2);
          dctx.fillStyle = `rgba(255, 250, 235, ${twinkle.toFixed(2)})`;
          dctx.fill();
        }
        dctx.restore();
      }

      // 4. 繪製震落／拂起的雪粉粒子（附著在 dock 座標系內絕不脫節）
      for (let i = puffs.length - 1; i >= 0; i--) {
        const p = puffs[i];
        p.x += p.vx + windGust * 0.30;
        p.y += p.vy;
        p.vy += 0.05;
        p.vx *= 0.98;
        p.life -= p.decay;
        if (p.life <= 0 || p.y > DOCK_H + 4 || p.y < -6) {
          puffs.splice(i, 1);
          continue;
        }
        dctx.beginPath();
        dctx.arc(p.x, p.y, p.r * (0.6 + 0.4 * p.life), 0, Math.PI * 2);
        dctx.fillStyle = `rgba(255, 252, 244, ${Math.min(1, p.a * p.life * op)})`;
        dctx.fill();
      }
    }

    function tick() {
      if (document.hidden) { rafId = null; return; }
      frameCount++;
      ctx.clearRect(0, 0, w, h);

      windGust *= 0.94;
      if (Math.abs(windGust) < 0.01) windGust = 0;

      if (snowConfig.opacity > 0.01) {
        const sp = snowConfig.speed;
        const op = snowConfig.opacity;

        // 取得底部玻璃列目前在視窗中的實際碰撞範圍（積雪本身仍畫在 dock-snow-canvas 內，確保捲動 0 位移）
        const span = dockW >= 40 ? getDockSpan() : null;
        const dockRect = (span && dockNav) ? dockNav.getBoundingClientRect() : null;
        const canCollide = !!(dockRect && dockRect.width >= 40 && dockRect.top > 0 && dockRect.top < h + 20);
        const hitLeft = canCollide ? dockRect.left + span.left : 0;
        const hitRight = canCollide ? dockRect.left + span.right : 0;
        const hitWidth = Math.max(1, hitRight - hitLeft);

        let landedAny = false;
        for (const f of flakes) {
          const prevY = f.y;
          f.phase += 0.015 * sp;
          f.y += f.vy * sp;
          f.x += (f.vx + Math.sin(f.phase) * 0.18 + windGust) * sp;

          // 真實物理碰撞：雪花實際碰到玻璃平台上緣（或現有雪面）時才在該落點堆積並吸收雪花
          if (canCollide && f.x >= hitLeft && f.x <= hitRight) {
            const u = (f.x - hitLeft) / hitWidth;
            const bi = Math.max(1, Math.min(BINS - 2, Math.round(u * (BINS - 1))));
            const surfaceY = dockRect.top - bins[bi] + 2;
            if (prevY <= surfaceY + 4 && f.y >= surfaceY) {
              depositSnow(bi, (1.15 + f.r * 0.55) * Math.min(1.3, op));
              const localX = span.left + u * span.width;
              spawnPuff(localX, DOCK_BASE_Y - bins[bi] - 0.5, (Math.random() - 0.5) * 0.45, -0.35 - Math.random() * 0.35, Math.max(0.8, f.r * 0.65), 0.72);
              landedAny = true;
              f.y = -4 - Math.random() * 14;
              f.x = Math.random() * w;
              continue;
            }
          }

          if (f.y > h + 4) { f.y = -4; f.x = Math.random() * w; }
          if (f.x > w + 4) f.x = -4;
          if (f.x < -4) f.x = w + 4;

          ctx.beginPath();
          ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255, 250, 240, ${Math.min(1, f.a * op)})`;
          ctx.fill();
        }

        if (landedAny) relaxSnow();
        drawDockSnow(op);
      } else {
        for (let i = 0; i < BINS; i++) bins[i] *= 0.9;
        puffs.length = 0;
        if (dctx && dockW >= 40) dctx.clearRect(0, 0, dockW, DOCK_H);
      }

      rafId = requestAnimationFrame(tick);
    }

    document.addEventListener('visibilitychange', () => {
      if (!document.hidden && !rafId) rafId = requestAnimationFrame(tick);
    });
    rafId = requestAnimationFrame(tick);
  })();

  // ==================== Navigation (4 Main Tabs + Pocket 4 Sub-Tabs) & #4 Dynamic Island ====================
  const bottomTaishoNav = document.getElementById('bottom-taisho-nav');
  const TAB_ORDER = ['itinerary', 'places', 'wallet', 'pocket'];
  const tabScrollY = { itinerary: 0, places: 0, wallet: 0, pocket: 0 };

  function updateIslandContext() {
    if (!islandCompactText) return;
    if (activeTabName === 'itinerary') {
      const d = (Array.isArray(tripDays) && tripDays[currentDay]) ? tripDays[currentDay] : null;
      const dayTag = d?.shortLabel || d?.label || `D${currentDay + 1}`;
      const shortTitle = (d?.themeTitle || d?.title || '行程散策').split(/[・·／/]/)[0].trim();
      islandCompactText.textContent = `${dayTag} · ${shortTitle}`;
    } else if (activeTabName === 'places') {
      const cnt = typeof getAllPlaces === 'function' ? getAllPlaces().length : 0;
      islandCompactText.textContent = `探店 · ${cnt} 處名單`;
    } else if (activeTabName === 'wallet') {
      const sumTwd = (Array.isArray(allExpenses) ? allExpenses : []).reduce((acc, ex) => acc + expenseToTwd(ex), 0);
      islandCompactText.textContent = `旅費 · NT$ ${formatNum(sumTwd)}`;
    } else {
      islandCompactText.textContent = '票券 · 旅宿手冊';
    }
  }

  let islandScrollTicking = false;
  window.addEventListener('scroll', () => {
    if (islandScrollTicking) return;
    islandScrollTicking = true;
    requestAnimationFrame(() => {
      islandScrollTicking = false;
      syncIslandScrollState();
    });
  }, { passive: true });

  document.getElementById('btn-island-top')?.addEventListener('click', () => {
    haptic(6);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  document.getElementById('btn-island-fx')?.addEventListener('click', (e) => {
    e.stopPropagation();
    haptic(5);
    syncFxUI();
    openModal('modal-fx');
  });

  function switchTab(tabName, opts = {}) {
    if (tabName === activeTabName && !opts.force) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    tabScrollY[activeTabName] = window.scrollY;
    activeTabName = tabName;
    document.querySelectorAll('.tab-pane').forEach((p) => {
      p.classList.toggle('active', p.id === `pane-${tabName}`);
    });
    document.querySelectorAll('.taisho-nav-tab, .desktop-nav-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.tab === tabName);
    });
    const nextIdx = TAB_ORDER.indexOf(tabName);
    if (nextIdx >= 0 && bottomTaishoNav) {
      bottomTaishoNav.style.setProperty('--active-idx', String(nextIdx));
    }
    updateIslandContext();
    const targetY = opts.resetScroll ? 0 : (tabScrollY[tabName] || 0);
    window.scrollTo(0, targetY);
    syncIslandScrollState();
  }

  document.querySelectorAll('.taisho-nav-tab, .desktop-nav-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      haptic(5);
      if (btn.classList.contains('taisho-nav-tab')) {
        const rect = btn.getBoundingClientRect();
        snowFX.shakeDock(rect.left + rect.width * 0.5, 1.0);
      }
      switchTab(btn.dataset.tab);
    });
  });

  // 手指在底部液態玻璃上緣輕刷時，可即時把積雪拂飛
  bottomTaishoNav?.addEventListener('touchmove', (e) => {
    if (e.touches.length === 1) snowFX.brushDock(e.touches[0].clientX);
  }, { passive: true });
  bottomTaishoNav?.addEventListener('pointermove', (e) => {
    if (e.pointerType === 'mouse' && e.buttons === 0) return;
    snowFX.brushDock(e.clientX);
  }, { passive: true });

  const pocketSubNav = document.getElementById('pocket-sub-nav');
  const pocketSubBtns = Array.from(document.querySelectorAll('#pocket-sub-nav .pocket-sub-tab'));
  pocketSubBtns.forEach((btn, idx) => {
    btn.addEventListener('click', () => {
      haptic(5);
      const sub = btn.dataset.sub;
      if (pocketSubNav) pocketSubNav.style.setProperty('--pocket-idx', String(idx));
      pocketSubBtns.forEach((b) => {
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
    const iconMap = { sun: '晴朗', 'sun-cloud': '晴時多雲', snow: '多雲微雪' };
    list.innerHTML = rows.map((r) => `
      <div class="wx-row">
        <div>
          <div style="display:flex;align-items:center;gap:6px;">
            <span class="exp-day-pill">${escHtml(r.day)}</span>
            <strong style="font-size:13.5px;color:var(--text-main);">${escHtml(r.date)}</strong>
            <span style="font-size:12px;color:var(--text-sub);">${escHtml(r.cond || iconMap[r.icon] || '')}</span>
          </div>
          <div style="font-size:11.5px;color:var(--text-muted);margin-top:3px;">${escHtml(r.loc)}</div>
        </div>
        <div style="text-align:right;flex-shrink:0;">
          <div style="font-family:var(--font-mono);font-size:13.5px;font-weight:700;color:var(--amber);">${escHtml(r.temp)}</div>
          <div style="font-size:11px;color:var(--text-sub);">${escHtml(r.pop)}</div>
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
    const rate100 = (fxState.rate * 100).toFixed(1);
    const pillEl = document.getElementById('pill-fx-rate');
    if (pillEl) pillEl.textContent = `NT$${rate100}`;
    const miniEl = document.getElementById('island-fx-mini');
    if (miniEl) miniEl.textContent = `¥100≈${rate100}`;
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
    if (IS_PREVIEW_SANDBOX) {
      if (manual) showToast('預覽模式使用參考匯率 0.2150（正式版自動連線即時更新）');
      return false;
    }
    const fetchBtn = document.getElementById('fx-fetch-live');
    if (manual && fetchBtn) {
      if (fetchBtn.disabled) return false;
      fetchBtn.disabled = true;
      fetchBtn.setAttribute('aria-busy', 'true');
    }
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
        fxState.source = `即時匯率（${now.getMonth() + 1}/${now.getDate()} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')} 更新）`;
        saveFxState();
        syncFxUI();
        if (manual) showToast(`✓ 已更新即時匯率：¥100 ≈ NT$ ${(fxState.rate * 100).toFixed(2)}`);
        return true;
      }
      throw new Error('Invalid payload');
    } catch (_) {
      clearTimeout(timer);
      if (manual) showToast('目前離線，沿用上次快取匯率');
      return false;
    } finally {
      if (manual && fetchBtn) {
        fetchBtn.disabled = false;
        fetchBtn.removeAttribute('aria-busy');
      }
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
    openExpenseModal({ title: '', amount: jpyVal, currency: 'JPY', category: '購物/伴手禮', note: '由換匯計算機帶入' });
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

  // ==================== TAB 1: 行程 (Itinerary) ====================
  let currentDay = 0;
  let tripDays = [];

  function loadDays() {
    try {
      const saved = safeStorage.get('sendai_itinerary_v28') || safeStorage.get('sendai_itinerary_v27');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) { tripDays = parsed; return; }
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
      let desc = '街頭亮起歲末燈火，跨過今年之後，就是我們飛往仙台與銀山溫泉的季節了。';
      let q = '銀山温泉 御宿 やなだ屋';
      if (diff <= 1) {
        title = '明日啟程 · 今晚早點睡，明天仙台見！';
        desc = '11:50 星宇 JX862 即將起飛，再核對護照與行動電源，開啟五天四夜浪漫旅程。';
        q = '仙台空港 Sendai Airport';
      } else if (diff <= 14) {
        title = '行前最終章 · 行李箱裡裝滿期待';
        desc = `倒數最後 ${diff} 天！確認日圓現鈔、防滑靴與御宿やなだ屋大石田接駁預約。`;
      } else if (diff <= 45) {
        title = '春櫻未滿 · 東北旅途已清晰可聞';
        desc = '趁行前逛逛「探店」名單，把想吃的仙台牛舌與松島牡蠣一鍵排進時間軸！';
        q = '仙台駅 牛たん通り';
      }
      titleEl.textContent = title;
      timeEl.textContent = `距離 2027.03.27 啟程 · 還有 ${diff} 天`;
      descEl.textContent = desc;
      mapEl.href = mapUrlFor(q, title);
      nextTagEl.textContent = '下一站';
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
      nextTagEl.textContent = '珍藏';
      nextTitleEl.textContent = '仙台 · 松島 · 銀山溫泉 5天4夜圓滿珍藏';
      nextTimeEl.textContent = '永久保存';
      return;
    }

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
        nowItem = { title: `散策移動中 ➔ ${items[i].title}`, time: items[i].time, note: items[i].note || '點擊右側地標開啟導航。', q: items[i].q };
        nextItem = items[i];
        status = '即將開始';
        break;
      }
    }

    if (!nowItem) {
      nowItem = { title: '晚間休憩 · 享受旅宿靜謐時光', time: '晚間時段', note: '今日行程已圓滿結束，泡湯放鬆迎接明日旅程。', q: dIdx === 2 ? '銀山温泉 御宿 やなだ屋' : '仙台駅 Sendai Station' };
      nextItem = tripDays[dIdx + 1]?.items?.[0] || null;
      status = '夜間休憩';
    }

    kickerEl.textContent = `NOW & NEXT · ${tripDays[dIdx]?.label || 'TODAY'}`;
    titleEl.textContent = nowItem.title;
    timeEl.textContent = `${nowItem.time || ''} · 【${status}】`;
    descEl.textContent = nowItem.note || '';
    mapEl.href = mapUrlFor(nowItem.q, nowItem.title);
    nextTagEl.textContent = '下一站';
    nextTitleEl.textContent = nextItem ? nextItem.title : '整趟旅程圓滿抵達！';
    nextTimeEl.textContent = nextItem?.time || '';
  }

  // Countdown 倒數卡支援一鍵收合／展開（記住偏好）
  (function initNowCardCollapse() {
    const card = document.getElementById('now-next-card');
    const btn = document.getElementById('btn-now-collapse');
    if (!card || !btn) return;
    const applyCollapsed = (collapsed) => {
      card.classList.toggle('is-collapsed', collapsed);
      btn.setAttribute('aria-expanded', String(!collapsed));
      btn.setAttribute('aria-label', collapsed ? '展開倒數卡' : '收合倒數卡');
    };
    applyCollapsed(safeStorage.get('sendai_now_collapsed_v1') === '1');
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      haptic(5);
      const next = !card.classList.contains('is-collapsed');
      applyCollapsed(next);
      safeStorage.set('sendai_now_collapsed_v1', next ? '1' : '0');
    });
  })();

  let suppressNextTimelineClick = false;

  function selectDay(dIdx, animateDir = 0, mode = 'tap') {
    const prevDay = currentDay;
    const clamped = Math.max(0, Math.min(tripDays.length - 1, dIdx));
    const dir = animateDir !== 0 ? animateDir : (clamped > prevDay ? 1 : (clamped < prevDay ? -1 : 0));
    currentDay = clamped;

    const dayStripEl = document.getElementById('day-strip');
    if (dayStripEl) dayStripEl.style.setProperty('--day-idx', String(currentDay));

    document.querySelectorAll('#day-strip .day-btn').forEach((btn) => {
      const match = Number(btn.dataset.day) === currentDay;
      btn.classList.toggle('active', match);
      btn.setAttribute('aria-selected', String(match));
    });

    const effectiveMode = dir === 0 ? 'none' : mode;
    renderTimeline(dir, effectiveMode);
    updateIslandContext();

    if (dir !== 0) {
      const bar = document.querySelector('#timeline-swipe-stage .day-chapter-bar');
      if (bar) {
        bar.classList.remove('slide-in-tap', 'slide-in-next', 'slide-in-prev');
        void bar.offsetWidth;
        bar.classList.add(effectiveMode === 'swipe' ? (dir > 0 ? 'slide-in-next' : 'slide-in-prev') : 'slide-in-tap');
      }
      if (effectiveMode === 'swipe') snowFX.gust(dir);
    }
  }

  document.querySelectorAll('#day-strip .day-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = Number(btn.dataset.day);
      if (target === currentDay) return;
      haptic(5);
      selectDay(target, 0, 'tap');
    });
  });

  // iOS 26 / Linear 風格跟手物理左右滑動換天（即時位移＋橡皮筋邊界阻尼＋邊緣預覽氣囊）
  (function initDaySwipe() {
    const zone = document.getElementById('timeline-swipe-zone');
    const stage = document.getElementById('timeline-swipe-stage');
    const pill = document.getElementById('swipe-edge-pill');
    if (!zone || !stage) return;

    const COMMIT_PX = 54;
    const VELOCITY_COMMIT = 0.42; // px/ms

    let tracking = false;
    let lockedAxis = null; // 'x' | 'y' | null
    let startX = 0;
    let startY = 0;
    let lastDx = 0;
    let startTime = 0;
    let crossedReady = false;
    let isCommitting = false;

    function rubberBand(dx) {
      const abs = Math.abs(dx);
      return Math.sign(dx) * (1 - 1 / (abs / 90 + 1)) * 42;
    }

    function hidePill() {
      if (!pill) return;
      pill.classList.remove('visible', 'is-ready', 'is-edge', 'from-left', 'from-right');
      pill.style.transform = '';
    }

    function updateEdgePill(dx, targetDay, canSwitch, ready) {
      if (!pill) return;
      const abs = Math.abs(dx);
      if (abs < 20) { hidePill(); return; }
      const fromRight = dx < 0;
      pill.classList.toggle('from-right', fromRight);
      pill.classList.toggle('from-left', !fromRight);
      pill.classList.add('visible');
      pill.classList.toggle('is-ready', canSwitch && ready);
      pill.classList.toggle('is-edge', !canSwitch);

      if (!canSwitch) {
        pill.textContent = fromRight ? '已是最終日' : '已是首日';
      } else {
        const dObj = tripDays[targetDay];
        const shortTheme = (dObj?.themeTitle || '').split('·')[0].trim();
        pill.textContent = fromRight
          ? `${dObj?.label || `Day ${targetDay + 1}`}${shortTheme ? ` · ${shortTheme}` : ''} →`
          : `← ${dObj?.label || `Day ${targetDay + 1}`}${shortTheme ? ` · ${shortTheme}` : ''}`;
      }
      const p = Math.min(1, (abs - 20) / 56);
      const scale = 0.86 + p * 0.16 + (canSwitch && ready ? 0.04 : 0);
      const nudge = (fromRight ? -1 : 1) * (p * 6);
      pill.style.transform = `translate3d(${nudge.toFixed(1)}px, -50%, 0) scale(${scale.toFixed(3)})`;
    }

    function beginDrag(x, y) {
      if (isCommitting) return;
      tracking = true;
      lockedAxis = null;
      startX = x;
      startY = y;
      lastDx = 0;
      startTime = performance.now();
      crossedReady = false;
      stage.classList.remove('is-snapping', 'is-exiting');
    }

    function moveDrag(x, y, preventDefaultFn) {
      if (!tracking || isCommitting) return;
      const dx = x - startX;
      const dy = y - startY;

      if (!lockedAxis) {
        if (Math.abs(dy) > 10 && Math.abs(dy) > Math.abs(dx) * 1.05) {
          lockedAxis = 'y';
          tracking = false;
          return;
        }
        if (Math.abs(dx) > 10 && Math.abs(dx) > Math.abs(dy) * 1.12) {
          lockedAxis = 'x';
        } else {
          return;
        }
      }

      if (lockedAxis !== 'x') return;
      if (preventDefaultFn) preventDefaultFn();

      lastDx = dx;
      const wantsNext = dx < 0;
      const canSwitch = wantsNext ? currentDay < tripDays.length - 1 : currentDay > 0;
      const targetDay = wantsNext ? currentDay + 1 : currentDay - 1;

      const visualX = canSwitch
        ? Math.max(-132, Math.min(132, dx * 0.68))
        : rubberBand(dx);
      const progress = Math.min(1, Math.abs(visualX) / 110);
      const scale = 1 - progress * 0.018;
      stage.style.transform = `translate3d(${visualX.toFixed(1)}px, 0, 0) scale(${scale.toFixed(4)})`;

      const ready = canSwitch && Math.abs(dx) >= COMMIT_PX;
      if (ready && !crossedReady) {
        crossedReady = true;
        haptic(4);
      } else if (!ready && crossedReady) {
        crossedReady = false;
      }
      updateEdgePill(dx, targetDay, canSwitch, ready);
    }

    function endDrag() {
      if (!tracking) return;
      tracking = false;

      if (lockedAxis !== 'x') {
        lockedAxis = null;
        return;
      }

      suppressNextTimelineClick = true;
      setTimeout(() => { suppressNextTimelineClick = false; }, 120);

      const elapsed = Math.max(1, performance.now() - startTime);
      const velocity = Math.abs(lastDx) / elapsed;
      const wantsNext = lastDx < 0;
      const canSwitch = wantsNext ? currentDay < tripDays.length - 1 : currentDay > 0;
      const shouldCommit = canSwitch && (Math.abs(lastDx) >= COMMIT_PX || (Math.abs(lastDx) >= 28 && velocity >= VELOCITY_COMMIT));

      hidePill();

      if (shouldCommit) {
        isCommitting = true;
        const dir = wantsNext ? 1 : -1;
        const targetDay = currentDay + dir;
        haptic(6);

        stage.classList.add('is-exiting');
        stage.style.transform = `translate3d(${dir > 0 ? -72 : 72}px, 0, 0)`;

        setTimeout(() => {
          stage.classList.remove('is-exiting', 'is-snapping');
          stage.style.transform = '';
          selectDay(targetDay, dir, 'swipe');
          isCommitting = false;
        }, 115);
      } else {
        stage.classList.add('is-snapping');
        stage.style.transform = 'translate3d(0, 0, 0) scale(1)';
        setTimeout(() => {
          stage.classList.remove('is-snapping');
          stage.style.transform = '';
        }, 290);
      }
      lockedAxis = null;
    }

    // 手機觸控跟手監聽
    zone.addEventListener('touchstart', (e) => {
      if (e.touches.length !== 1) return;
      if (e.target.closest('button, a, input, textarea')) return;
      beginDrag(e.touches[0].clientX, e.touches[0].clientY);
    }, { passive: true });
    zone.addEventListener('touchmove', (e) => {
      if (!tracking || e.touches.length !== 1) return;
      moveDrag(e.touches[0].clientX, e.touches[0].clientY, () => {
        if (e.cancelable) e.preventDefault();
      });
    }, { passive: false });
    zone.addEventListener('touchend', endDrag, { passive: true });
    zone.addEventListener('touchcancel', endDrag, { passive: true });

    // 桌機滑鼠橫向拖曳支援（方便預覽直接滑動測試）
    zone.addEventListener('mousedown', (e) => {
      if (e.button !== 0) return;
      if (e.target.closest('button, a, input, textarea')) return;
      beginDrag(e.clientX, e.clientY);
    });
    window.addEventListener('mousemove', (e) => {
      if (!tracking) return;
      moveDrag(e.clientX, e.clientY, () => e.preventDefault());
    });
    window.addEventListener('mouseup', endDrag);
  })();

  function formatTlTimeInline(rawTime) {
    const clean = String(rawTime || '').trim();
    if (!clean) return '待定時間';
    const m = clean.match(/^(\d{1,2}[:：]\d{2})\s*[—–~～\-－]\s*(\d{1,2}[:：]\d{2})$/);
    if (m) return `${m[1].replace('：', ':')} ~ ${m[2].replace('：', ':')}`;
    return clean.replace('：', ':');
  }

  const defaultTagById = {};
  (DATA.days || []).forEach((d) => {
    (d.items || []).forEach((it) => { if (it.id && it.tag) defaultTagById[it.id] = it.tag; });
  });

  function inferItemTag(item) {
    const raw = String(item?.tag || '').trim();
    if (raw && raw !== '一般' && raw !== '一般行程') return raw;
    if (item?.id && defaultTagById[item.id]) return defaultTagById[item.id];
    const title = String(item?.title || '');
    if (item?.flight || /航班|起飛|抵達.*機場|JX\d/i.test(title)) return '航班';
    if (/飯店|御宿|Check-in|退房|入住/i.test(title)) return '住宿';
    if (/JR|新幹線|Access|迎送車|接駁|巴士|仙石線|仙山線/i.test(title)) return '通勤';
    if (/早餐|午餐|晚餐|牛舌|海鮮|燒肉|拉麵|蕎麥|朝市|居酒屋|豆腐|抹茶|甜點|咖啡|美食/i.test(title)) return '美食';
    if (/採買|伴手禮|商店街|唐吉軻德|ドン・キホーテ|PARCO|購物/i.test(title)) return '購物';
    return '景點';
  }

  function renderTimeline(animateDir = 0, mode = 'tap') {
    const list = document.getElementById('timeline-list');
    const chapterEl = document.getElementById('day-chapter-title');
    const addLabel = document.getElementById('btn-add-itinerary-label');
    const dayData = tripDays[currentDay];
    if (!list || !dayData) return;

    const defDay = (DATA.days || [])[currentDay];
    if (chapterEl) chapterEl.textContent = `${dayData.label} (${dayData.dateStr}) · ${dayData.themeTitle || defDay?.themeTitle || ''}`;
    if (addLabel) addLabel.textContent = `新增 ${dayData.label} 行程景點`;

    list.classList.remove('enter-tap', 'enter-next', 'enter-prev');

    if (!dayData.items || dayData.items.length === 0) {
      list.classList.add('is-empty');
      list.innerHTML = '<div class="taisho-card" style="padding:24px;text-align:center;color:var(--text-sub);">尚無行程，點下方按鈕或從「探店」名單一鍵排入！</div>';
      return;
    }
    list.classList.remove('is-empty');

    list.innerHTML = dayData.items.map((item, idx) => {
      const tag = inferItemTag(item);
      const isFlight = !!item.flight || tag.includes('航班');
      const isHotel = tag.includes('住宿');
      const isTransit = tag.includes('通勤') || tag.includes('交通');
      const isFood = tag.includes('美食');
      const isShop = tag.includes('購物');

      const itemCls = isFlight ? 'is-flight' : (isHotel ? 'is-hotel' : '');
      const tagCls = isFlight ? 'tag-flight' : (isHotel ? 'tag-hotel' : (isTransit ? 'tag-transit' : ''));
      let catIcon = CRAFT.spot;
      if (isFlight) catIcon = CRAFT.flight;
      else if (isTransit) catIcon = CRAFT.transit;
      else if (isHotel) catIcon = CRAFT.hotel;
      else if (isFood) catIcon = CRAFT.food;
      else if (isShop) catIcon = CRAFT.shop;

      const showTag = !!tag;

      return `
        <article class="tl-item ${itemCls}" data-idx="${idx}" tabindex="0" aria-expanded="false" style="--stagger-i:${Math.min(idx, 6)}">
          <div class="tl-dot" aria-hidden="true"></div>
          <div class="tl-meta-row">
            <span class="tl-time-inline">${escHtml(formatTlTimeInline(item.time))}</span>
            ${showTag ? `<span class="tl-tag ${tagCls}">${catIcon}<span>${escHtml(tag)}</span></span>` : ''}
          </div>
          <div class="taisho-card tl-card">
            <div class="tl-card-head">
              <h3 class="tl-title">${escHtml(item.title)}</h3>
              <span class="tl-expand-cue" aria-hidden="true"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M6.5 9.5L12 15l5.5-5.5"/></svg></span>
            </div>
            ${item.note ? `<p class="tl-note">${escHtml(item.note)}</p>` : ''}
            <div class="tl-actions">
              <div class="btn-group">
                <button type="button" class="taisho-action-btn" data-tl-move="-1" data-idx="${idx}" ${idx === 0 ? 'disabled' : ''} title="上移" aria-label="上移行程">↑</button>
                <button type="button" class="taisho-action-btn" data-tl-move="1" data-idx="${idx}" ${idx === dayData.items.length - 1 ? 'disabled' : ''} title="下移" aria-label="下移行程">↓</button>
              </div>
              <div class="btn-group">
                <a href="${mapUrlFor(item.q, item.title)}" target="_blank" rel="noopener" class="taisho-action-btn" title="開啟 Google 地圖" aria-label="開啟 Google 地圖：${escHtml(item.title)}">${CRAFT.map}</a>
                <button type="button" class="taisho-action-btn" data-tl-edit="${idx}" title="修改行程" aria-label="修改行程：${escHtml(item.title)}">${CRAFT.edit}</button>
                <button type="button" class="taisho-action-btn is-danger" data-tl-del="${idx}" title="刪除行程" aria-label="刪除行程：${escHtml(item.title)}">${CRAFT.del}</button>
              </div>
            </div>
          </div>
        </article>
      `;
    }).join('');

    if (animateDir !== 0 && mode !== 'none') {
      void list.offsetWidth;
      list.classList.add(mode === 'swipe' ? (animateDir > 0 ? 'enter-next' : 'enter-prev') : 'enter-tap');
    }
  }

  document.getElementById('timeline-list')?.addEventListener('click', (e) => {
    if (suppressNextTimelineClick) return;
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
    if (editBtn) { e.stopPropagation(); openEditTimelineModal(currentDay, Number(editBtn.dataset.tlEdit)); return; }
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
        showToast('✓ 已刪除該筆行程');
      });
      return;
    }
    if (e.target.closest('a')) return;
    const itemEl = e.target.closest('.tl-item');
    if (itemEl) { haptic(5); itemEl.classList.toggle('expanded'); }
  });

  // Itinerary Modal
  let tlModalTag = '景點';
  function setTlTag(val) {
    tlModalTag = val || '景點';
    document.querySelectorAll('#tl-tag-pills .seg-pill').forEach((b) => b.classList.toggle('active', b.dataset.val === tlModalTag));
  }
  document.querySelectorAll('#tl-tag-pills .seg-pill').forEach((btn) => btn.addEventListener('click', () => { haptic(5); setTlTag(btn.dataset.val); }));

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
    document.getElementById('tl-modal-title').textContent = `修改行程景點（Day ${dIdx + 1}）`;
    document.getElementById('tl-edit-id').value = `${dIdx}_${idx}`;
    document.getElementById('tl-input-time').value = item.time || '';
    document.getElementById('tl-input-title').value = item.title || '';
    document.getElementById('tl-input-note').value = item.note || '';
    document.getElementById('tl-input-q').value = item.q || '';
    setTlTag(inferItemTag(item));
    openModal('modal-itinerary');
  }

  document.getElementById('btn-save-tl')?.addEventListener('click', () => {
    const title = document.getElementById('tl-input-title').value.trim();
    if (!title) { showToast('請輸入景點名稱或行程標題'); return; }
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
      const prevItem = tripDays[targetDay]?.items?.[iIdx];
      record.id = prevItem?.id || record.id;
      if (tlModalTag === '航班' || (prevItem?.flight && tlModalTag === prevItem?.tag)) record.flight = true;
      tripDays[targetDay].items[iIdx] = record;
    } else {
      if (tlModalTag === '航班') record.flight = true;
      tripDays[currentDay].items.push(record);
    }
    sortDayItems(targetDay);
    saveDays();
    renderTimeline();
    closeModal('modal-itinerary');
    showToast('✓ 行程已儲存並自動依時間排序');
  });

  // ==================== TAB 2: 探店口袋名單 (Places) ====================
  let placesState = { visitedIds: [], customPlaces: [], deletedIds: [] };
  try {
    const savedPl = safeStorage.get('sendai_places_v3');
    if (savedPl) {
      const parsed = JSON.parse(savedPl);
      if (parsed && typeof parsed === 'object') {
        placesState.visitedIds = Array.isArray(parsed.visitedIds) ? parsed.visitedIds : [];
        placesState.customPlaces = Array.isArray(parsed.customPlaces) ? parsed.customPlaces : [];
        placesState.deletedIds = Array.isArray(parsed.deletedIds) ? parsed.deletedIds : [];
      }
    }
  } catch (_) {}

  let activePlaceArea = 'ALL';
  let activePlaceCat = 'ALL';
  let activePlaceQuery = '';
  function getAllPlaces() {
    const delSet = new Set(placesState.deletedIds || []);
    const defaults = (DATA.defaultPlaces || []).filter((p) => !delSet.has(p.id));
    return [...placesState.customPlaces, ...defaults];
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

    const FOOD_CATS = new Set(['美食', '牛舌', '海鮮', '甜點', '燒肉', '麵食']);
    const q = activePlaceQuery.trim().toLowerCase();
    const filtered = all.filter((p) => {
      if (activePlaceArea !== 'ALL' && p.area !== activePlaceArea) return false;
      if (activePlaceCat === 'visited') {
        if (!visitedSet.has(p.id)) return false;
      } else if (activePlaceCat === '美食') {
        if (!(FOOD_CATS.has(p.category) || p.defaultTag === '美食')) return false;
      } else if (activePlaceCat !== 'ALL' && p.category !== activePlaceCat) {
        return false;
      }
      if (q) {
        const hay = `${p.name || ''} ${p.jpName || ''} ${p.note || ''} ${p.area || ''} ${p.category || ''}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (!filtered.length) {
      grid.innerHTML = '<div class="taisho-card" style="padding:24px;text-align:center;color:var(--text-sub);">此篩選條件下尚無口袋名單</div>';
      return;
    }

    grid.innerHTML = filtered.map((p) => {
      const isVisited = visitedSet.has(p.id);
      return `
        <article class="taisho-card place-card ${isVisited ? 'is-visited' : ''}">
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
            <div class="btn-group">
              <a href="${mapUrlFor(p.q || p.jpName, p.name)}" target="_blank" rel="noopener" class="taisho-action-btn">
                ${CRAFT.map}<span>Google 地圖</span>
              </a>
              <button type="button" class="taisho-action-btn is-danger place-del-btn" data-del-place-id="${escHtml(p.id)}" title="刪除此名單" aria-label="刪除此名單">
                ${CRAFT.del}
              </button>
            </div>
            <button type="button" class="btn-brass-secondary" style="padding:7px 12px;" data-sched-id="${escHtml(p.id)}">
              ${CRAFT.plus}<span>排入行程</span>
            </button>
          </div>
        </article>
      `;
    }).join('');
    if (activeTabName === 'places') updateIslandContext();
  }

  document.getElementById('place-search')?.addEventListener('input', (e) => {
    activePlaceQuery = e.target.value || '';
    renderPlaces();
  });

  document.querySelectorAll('#places-area-bar .filter-chip').forEach((btn) => {
    btn.addEventListener('click', () => {
      haptic(5);
      activePlaceArea = btn.dataset.parea || 'ALL';
      document.querySelectorAll('#places-area-bar .filter-chip').forEach((b) => {
        const on = b === btn;
        b.classList.toggle('active', on);
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      renderPlaces();
    });
  });

  document.querySelectorAll('#places-cat-bar .filter-chip').forEach((btn) => {
    btn.addEventListener('click', () => {
      haptic(5);
      activePlaceCat = btn.dataset.pcat || 'ALL';
      document.querySelectorAll('#places-cat-bar .filter-chip').forEach((b) => {
        const on = b === btn;
        b.classList.toggle('active', on);
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      renderPlaces();
    });
  });

  let schedSelectedDay = 0;
  document.querySelectorAll('#sched-day-pills .seg-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      haptic(5);
      schedSelectedDay = Number(btn.dataset.day) || 0;
      document.querySelectorAll('#sched-day-pills .seg-pill').forEach((b) => b.classList.toggle('active', b === btn));
    });
  });

  document.getElementById('places-grid')?.addEventListener('click', (e) => {
    const delBtn = e.target.closest('[data-del-place-id]');
    if (delBtn) {
      e.stopPropagation();
      const id = delBtn.dataset.delPlaceId;
      const target = getAllPlaces().find((p) => p.id === id);
      if (!target) return;
      haptic(6);
      const prevCustom = [...placesState.customPlaces];
      const prevDeleted = [...(placesState.deletedIds || [])];
      const prevVisited = [...placesState.visitedIds];
      const customIdx = placesState.customPlaces.findIndex((p) => p.id === id);
      if (customIdx >= 0) {
        placesState.customPlaces.splice(customIdx, 1);
      } else {
        if (!Array.isArray(placesState.deletedIds)) placesState.deletedIds = [];
        if (!placesState.deletedIds.includes(id)) placesState.deletedIds.push(id);
      }
      placesState.visitedIds = placesState.visitedIds.filter((v) => v !== id);
      savePlacesState();
      renderPlaces();
      showToast(`已移除「${target.name}」`, () => {
        placesState.customPlaces = prevCustom;
        placesState.deletedIds = prevDeleted;
        placesState.visitedIds = prevVisited;
        savePlacesState();
        renderPlaces();
        showToast(`✓ 已復原「${target.name}」`);
      });
      return;
    }
    const visitBtn = e.target.closest('[data-visit-id]');
    if (visitBtn) {
      haptic(6);
      const id = visitBtn.dataset.visitId;
      const idx = placesState.visitedIds.indexOf(id);
      if (idx >= 0) { placesState.visitedIds.splice(idx, 1); showToast('已移回「想去」清單'); }
      else { placesState.visitedIds.push(id); showToast('✓ 已標記為「已朝聖」'); }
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
      document.querySelectorAll('#sched-day-pills .seg-pill').forEach((b) => b.classList.toggle('active', Number(b.dataset.day) === schedSelectedDay));
      openModal('modal-schedule-place');
    }
  });

  document.getElementById('btn-confirm-schedule')?.addEventListener('click', () => {
    const place = getAllPlaces().find((p) => p.id === document.getElementById('sched-place-id').value);
    if (!place) return;
    haptic(8);
    tripDays[schedSelectedDay].items.push({
      id: 'item-' + Date.now(),
      time: document.getElementById('sched-time-input').value.trim() || '12:00–13:30',
      title: place.name,
      tag: place.defaultTag || (place.category === '住宿' ? '住宿' : (place.category === '伴手禮' ? '購物' : '美食')),
      note: place.note || '',
      q: place.q || place.jpName || place.name
    });
    sortDayItems(schedSelectedDay);
    saveDays();
    closeModal('modal-schedule-place');
    selectDay(schedSelectedDay, 0, 'tap');
    switchTab('itinerary', { resetScroll: true });
    showToast(`✓ 已將「${place.name}」排入 Day ${schedSelectedDay + 1}`);
  });

  let newPlaceArea = '仙台站', newPlaceCat = '美食';
  document.querySelectorAll('#pl-area-pills .seg-pill').forEach((b) => b.addEventListener('click', () => {
    newPlaceArea = b.dataset.val;
    document.querySelectorAll('#pl-area-pills .seg-pill').forEach((x) => x.classList.toggle('active', x === b));
  }));
  document.querySelectorAll('#pl-cat-pills .seg-pill').forEach((b) => b.addEventListener('click', () => {
    newPlaceCat = b.dataset.val;
    document.querySelectorAll('#pl-cat-pills .seg-pill').forEach((x) => x.classList.toggle('active', x === b));
  }));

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
      name, jpName, area: newPlaceArea, category: newPlaceCat,
      defaultDay: currentDay, defaultTime: '14:00–15:00',
      defaultTag: newPlaceCat === '伴手禮' ? '購物' : (newPlaceCat === '景點' ? '景點' : '美食'),
      note: document.getElementById('pl-new-note').value.trim(),
      q: jpName || name
    });
    savePlacesState();
    renderPlaces();
    closeModal('modal-add-place');
    showToast(`✓ 已加入口袋名單：${name}`);
  });

  // ==================== TAB 3: 記帳 (Wallet — 預算進度條 ＋ 每日花費 ＋ 分類佔比，無分帳欠款) ====================
  const DAY_TAGS = ['行前', 'D1', 'D2', 'D3', 'D4', 'D5'];
  const DEFAULT_DAY_TAG_MAP = {
    'exp-flights': '行前', 'exp-init-flights': '行前',
    'exp-hotel-d1d2': 'D1', 'exp-init-hotel-d1d2': 'D1',
    'exp-hotel-d3': 'D3', 'exp-init-hotel-d3': 'D3',
    'exp-hotel-d4': 'D4', 'exp-init-hotel-d4': 'D4'
  };
  const CAT_COLOR_MAP = {};
  (DATA.expenseCategories || []).forEach((c) => { CAT_COLOR_MAP[c.name] = c.color; });

  function normalizeExpenses(list) {
    if (!Array.isArray(list)) return [];
    return list.map((ex) => (ex && !ex.dayTag && ex.id && DEFAULT_DAY_TAG_MAP[ex.id] ? { ...ex, dayTag: DEFAULT_DAY_TAG_MAP[ex.id] } : ex));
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
        if (Array.isArray(parsed)) { allExpenses = normalizeExpenses(parsed); return; }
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

    let grandTwd = 0, totalJpy = 0;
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
      if (!isFiltered) labelEl.textContent = '兩人共同旅費累計支出（折合台幣）';
      else {
        const parts = [];
        if (walletDayFilter !== 'ALL') parts.push(walletDayFilter);
        if (walletCatFilter !== 'ALL') parts.push(walletCatFilter);
        labelEl.textContent = `篩選小計：${parts.join(' · ')}（點空白處重設）`;
      }
    }
    if (grandEl) grandEl.textContent = `NT$ ${formatNum(isFiltered ? filteredTwd : grandTwd)}`;
    if (subEl) subEl.textContent = `日圓消費累計 ¥${formatNum(isFiltered ? filteredJpy : totalJpy)} · 共 ${filtered.length} 筆`;

    const pct = tripBudgetTwd > 0 ? Math.round((grandTwd / tripBudgetTwd) * 100) : 0;
    const rem = tripBudgetTwd - grandTwd;
    if (budgetLabelEl) budgetLabelEl.textContent = `預算目標 NT$ ${formatNum(tripBudgetTwd)}`;
    if (budgetNumsEl) {
      budgetNumsEl.classList.toggle('is-over', rem < 0);
      budgetNumsEl.textContent = rem >= 0 ? `已用 ${pct}% · 剩 NT$ ${formatNum(rem)}` : `已用 ${pct}% · 超支 NT$ ${formatNum(Math.abs(rem))}`;
    }
    if (budgetFillEl) {
      budgetFillEl.style.width = `${Math.min(100, pct)}%`;
      budgetFillEl.classList.toggle('is-over', pct > 100);
    }

    if (dailyStrip) {
      dailyStrip.innerHTML = DAY_TAGS.map((tag) => {
        const val = dayTotals[tag] || 0;
        const shortVal = val >= 10000 ? `${(val / 1000).toFixed(1)}k` : (val >= 1000 ? `${Math.round(val / 100) / 10}k` : `$${val}`);
        return `
          <button type="button" class="daily-chip ${walletDayFilter === tag ? 'active' : ''}" data-wday="${tag}">
            <span class="daily-chip-tag">${tag}</span>
            <span class="daily-chip-val">${val > 0 ? shortVal : '–'}</span>
          </button>
        `;
      }).join('');
    }

    const sortedCats = Object.entries(catTotals).filter(([, v]) => v > 0).sort((a, b) => b[1] - a[1]);
    if (catBarTrack && catLegend) {
      if (grandTwd > 0 && sortedCats.length) {
        catBarTrack.innerHTML = sortedCats.map(([cat, v]) => `<div class="cat-bar-seg" style="width:${((v / grandTwd) * 100).toFixed(2)}%;background:${CAT_COLOR_MAP[cat] || '#7A8390'};"></div>`).join('');
        catLegend.innerHTML = sortedCats.map(([cat, v]) => {
          const shortName = (DATA.expenseCategories || []).find((c) => c.name === cat)?.short || cat;
          return `<button type="button" class="cat-legend-item" data-legend-cat="${escHtml(cat)}" aria-pressed="${walletCatFilter === cat ? 'true' : 'false'}"><span class="cat-legend-dot" aria-hidden="true" style="background:${CAT_COLOR_MAP[cat] || '#7A8390'};"></span>${escHtml(shortName)} ${Math.round((v / grandTwd) * 100)}%</button>`;
        }).join('');
      } else { catBarTrack.innerHTML = ''; catLegend.innerHTML = ''; }
    }

    if (!filtered.length) {
      listBox.innerHTML = '<div class="taisho-card" style="padding:22px;text-align:center;color:var(--text-sub);">目前沒有符合條件的消費明細</div>';
      if (activeTabName === 'wallet') updateIslandContext();
      return;
    }

    listBox.innerHTML = filtered.map((ex) => {
      const origIdx = allExpenses.indexOf(ex);
      const twd = expenseToTwd(ex);
      const isJpy = ex.currency === 'JPY';
      return `
        <article class="taisho-card exp-card" data-exp-idx="${origIdx}" tabindex="0" aria-expanded="false">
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
            <span style="font-size:11px;color:var(--amber);font-family:var(--font-mono);">修改或刪除此筆消費</span>
            <div class="btn-group">
              <button type="button" class="taisho-action-btn" data-exp-edit="${origIdx}" title="修改" aria-label="修改消費：${escHtml(ex.title || '未命名消費')}">${CRAFT.edit}</button>
              <button type="button" class="taisho-action-btn is-danger" data-exp-del="${origIdx}" title="刪除" aria-label="刪除消費：${escHtml(ex.title || '未命名消費')}">${CRAFT.del}</button>
            </div>
          </div>
        </article>
      `;
    }).join('');
    if (activeTabName === 'wallet') updateIslandContext();
  }

  document.getElementById('wallet-daily-strip')?.addEventListener('click', (e) => {
    const chip = e.target.closest('[data-wday]');
    if (!chip) return;
    haptic(5);
    walletDayFilter = walletDayFilter === chip.dataset.wday ? 'ALL' : chip.dataset.wday;
    renderWallet();
  });

  document.getElementById('wallet-cat-legend')?.addEventListener('click', (e) => {
    const item = e.target.closest('[data-legend-cat]');
    if (!item) return;
    haptic(5);
    walletCatFilter = walletCatFilter === item.dataset.legendCat ? 'ALL' : item.dataset.legendCat;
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

  document.getElementById('wallet-summary-card')?.addEventListener('click', (e) => {
    if (e.target.closest('button, [data-legend-cat]')) return;
    if (walletCatFilter !== 'ALL' || walletDayFilter !== 'ALL') {
      haptic(5);
      walletCatFilter = 'ALL';
      walletDayFilter = 'ALL';
      syncWalletCatChips();
      renderWallet();
      showToast('已重設篩選，顯示全部花費');
    }
  });

  document.getElementById('wallet-history-list')?.addEventListener('click', (e) => {
    const editBtn = e.target.closest('[data-exp-edit]');
    if (editBtn) {
      e.stopPropagation();
      const idx = Number(editBtn.dataset.expEdit);
      if (allExpenses[idx]) openExpenseModal({ ...allExpenses[idx], editIdx: idx });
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
    if (card) { haptic(5); card.classList.toggle('expanded'); }
  });

  // Expense Modal
  let expCurr = 'JPY', expDay = 'D1', expCat = '美食';
  const expAmtInput = document.getElementById('exp-input-amount');

  function updateExpPreview() {
    const sym = document.getElementById('exp-curr-sym');
    const prev = document.getElementById('exp-twd-preview');
    const val = parseFloat(expAmtInput?.value) || 0;
    if (sym) sym.textContent = expCurr === 'JPY' ? '¥' : 'NT$';
    if (prev) prev.textContent = expCurr === 'JPY' ? `≈ NT$ ${formatNum(val * fxState.rate)}` : `≈ ¥ ${formatNum(val / fxState.rate)}`;
  }

  function setExpCurr(val) { expCurr = val === 'TWD' ? 'TWD' : 'JPY'; document.querySelectorAll('#exp-curr-pills .seg-pill').forEach((b) => b.classList.toggle('active', b.dataset.val === expCurr)); updateExpPreview(); }
  function setExpDay(val) { expDay = DAY_TAGS.includes(val) ? val : 'D1'; document.querySelectorAll('#exp-day-pills .seg-pill').forEach((b) => b.classList.toggle('active', b.dataset.val === expDay)); }
  function setExpCat(val) { expCat = val || '美食'; document.querySelectorAll('#exp-cat-pills .seg-pill').forEach((b) => b.classList.toggle('active', b.dataset.val === expCat)); }

  document.querySelectorAll('#exp-curr-pills .seg-pill').forEach((b) => b.addEventListener('click', () => { haptic(5); setExpCurr(b.dataset.val); }));
  document.querySelectorAll('#exp-day-pills .seg-pill').forEach((b) => b.addEventListener('click', () => { haptic(5); setExpDay(b.dataset.val); }));
  document.querySelectorAll('#exp-cat-pills .seg-pill').forEach((b) => b.addEventListener('click', () => { haptic(5); setExpCat(b.dataset.val); }));
  expAmtInput?.addEventListener('input', updateExpPreview);

  document.querySelectorAll('#modal-expense [data-step]').forEach((btn) => {
    btn.addEventListener('click', () => {
      haptic(5);
      expAmtInput.value = Math.max(0, (parseFloat(expAmtInput.value) || 0) + (Number(btn.dataset.step) || 0));
      updateExpPreview();
    });
  });

  function openExpenseModal(opts = {}) {
    haptic(6);
    const isEdit = typeof opts.editIdx === 'number';
    document.getElementById('exp-modal-title').textContent = isEdit ? '修改消費明細' : '快速微調記帳';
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
    btn.addEventListener('click', () => openExpenseModal({ title: btn.dataset.name, amount: Number(btn.dataset.amount) || 1000, currency: 'JPY', category: btn.dataset.cat || '美食', dayTag: `D${currentDay + 1}` }));
  });
  document.getElementById('btn-add-expense-inline')?.addEventListener('click', () => openExpenseModal({ currency: 'JPY', amount: 1000 }));

  document.getElementById('btn-save-exp')?.addEventListener('click', () => {
    const title = document.getElementById('exp-input-title').value.trim();
    const amount = parseFloat(expAmtInput.value) || 0;
    if (!title) { showToast('請輸入消費項目名稱'); return; }
    if (amount <= 0) { showToast('金額必須大於 0'); return; }
    haptic(8);
    const editId = document.getElementById('exp-edit-id').value;
    const rec = {
      id: editId !== '' ? (allExpenses[Number(editId)]?.id || ('exp-' + Date.now())) : ('exp-' + Date.now()),
      title, amount, currency: expCurr, category: expCat, dayTag: expDay,
      note: document.getElementById('exp-input-note').value.trim()
    };
    if (editId !== '') allExpenses[Number(editId)] = rec;
    else allExpenses.unshift(rec);
    saveExpenses();
    renderWallet();
    closeModal('modal-expense');
    showToast('✓ 已儲存共同花費');
  });

  document.getElementById('btn-edit-budget')?.addEventListener('click', () => {
    haptic(6);
    document.getElementById('budget-input').value = tripBudgetTwd;
    openModal('modal-budget');
  });
  document.querySelectorAll('#budget-presets .seg-pill').forEach((btn) => btn.addEventListener('click', () => { haptic(5); document.getElementById('budget-input').value = btn.dataset.val; }));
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
  } catch (_) { allTickets = JSON.parse(JSON.stringify(DATA.defaultTickets || [])); }

  function saveTickets(skipCloud = false) {
    safeStorage.set('sendai_tickets_v27', JSON.stringify(allTickets));
    if (!skipCloud) scheduleCloudPush();
  }

  function getStationBadge(city, timeStr) {
    const s = `${city || ''} ${timeStr || ''}`;
    if (/台北|臺北|桃園|台灣|臺灣|TPE/i.test(s)) {
      return { src: './badge-taiwan.webp', alt: '臺灣 TAIWAN 徽章' };
    }
    if (/仙台|仙臺|宮城|SDJ/i.test(s)) {
      return { src: './badge-sendai.webp', alt: '仙臺 SENDAI 徽章' };
    }
    return null;
  }

  function renderTickets() {
    const box = document.getElementById('tickets-list');
    if (!box) return;
    if (!allTickets.length) {
      box.innerHTML = '<div class="taisho-card" style="padding:20px;text-align:center;color:var(--text-sub);">尚無票券憑證</div>';
      return;
    }
    box.innerHTML = allTickets.map((t, idx) => {
      const joined = `${t.title || ''} ${t.code || ''}`;
      const isFlight = /航空|JX|飛行|機場|TPE|SDJ|FLIGHT|班機/i.test(joined);
      const arcD = isFlight ? 'M 10 34 Q 62 2 114 34' : 'M 10 26 L 114 26';
      const dotY = isFlight ? 34 : 26;
      const fromBadge = getStationBadge(t.fromCity, t.fromTime);
      const toBadge = getStationBadge(t.toCity, t.toTime);
      const moverSvg = isFlight
        ? `<svg class="flighty-plane-mover" viewBox="-11 -10 22 20" aria-hidden="true">
             <path class="flighty-plane-icon" d="M 8 0 L 2.4 -1.4 L -3.4 -8.2 L -5.4 -8.2 L -2.6 -1.5 L -6.8 -1.1 L -8.6 -3.5 L -10 -3.5 L -8.6 0 L -10 3.5 L -8.6 3.5 L -6.8 1.1 L -2.6 1.5 L -5.4 8.2 L -3.4 8.2 L 2.4 1.4 Z"/>
           </svg>`
        : `<svg class="flighty-plane-mover is-rail" viewBox="-11 -6 22 12" aria-hidden="true">
             <path class="flighty-plane-icon" d="M -8 -3.2 L 4 -3.2 Q 9 -3.2 10 0 Q 9 3.2 4 3.2 L -8 3.2 Z"/>
             <line x1="-5" y1="0" x2="5" y2="0" stroke="#131922" stroke-width="1.2"/>
           </svg>`;
      return `
      <article class="taisho-card vintage-ticket-card" data-tkt-idx="${idx}" tabindex="0" aria-expanded="false">
        <div class="ticket-head">
          <span class="ticket-title">${escHtml(t.title)}</span>
          <span class="ticket-code">${escHtml(t.code || 'PASS')}</span>
        </div>
        <div class="ticket-route">
          <div class="station-col ${fromBadge ? 'has-badge' : ''}">
            ${fromBadge ? `<div class="station-badge-wrap"><img class="station-badge-img" src="${fromBadge.src}" alt="${fromBadge.alt}" loading="lazy" decoding="async" /></div>` : ''}
            <div class="station-city">${escHtml(t.fromCity || '出發')}</div>
            <div class="station-time">${escHtml(t.fromTime || '')}</div>
          </div>
          <div class="route-mid">
            <div class="flighty-stage">
              <svg class="flighty-arc-svg" viewBox="0 0 124 44" aria-hidden="true">
                <path class="flighty-arc-track" d="${arcD}"/>
                <path class="flighty-arc-trail" d="${arcD}"/>
                <circle class="flighty-dot-ring" cx="10" cy="${dotY}" r="3.6"/>
                <circle class="flighty-arc-dot" cx="10" cy="${dotY}" r="2.6"/>
                <circle class="flighty-dot-ring" cx="114" cy="${dotY}" r="3.6" style="animation-delay:1.2s;"/>
                <circle class="flighty-arc-dot" cx="114" cy="${dotY}" r="2.6"/>
              </svg>
              ${moverSvg}
            </div>
            <span class="route-dur">${escHtml(t.duration || '直達')}</span>
          </div>
          <div class="station-col ${toBadge ? 'has-badge' : ''}">
            ${toBadge ? `<div class="station-badge-wrap"><img class="station-badge-img" src="${toBadge.src}" alt="${toBadge.alt}" loading="lazy" decoding="async" /></div>` : ''}
            <div class="station-city">${escHtml(t.toCity || '抵達')}</div>
            <div class="station-time">${escHtml(t.toTime || '')}</div>
          </div>
        </div>
        <div class="ticket-tear-line" aria-hidden="true"></div>
        ${t.footNote ? `<div class="ticket-foot">${escHtml(t.footNote)}</div>` : ''}
        <div class="ticket-actions">
          <span style="font-size:11px;color:var(--amber);font-family:var(--font-mono);">修改或刪除此張票券</span>
          <div class="btn-group">
            <button type="button" class="taisho-action-btn" data-tkt-edit="${idx}" title="修改" aria-label="修改票券：${escHtml(t.title)}">${CRAFT.edit}</button>
            <button type="button" class="taisho-action-btn is-danger" data-tkt-del="${idx}" title="刪除" aria-label="刪除票券：${escHtml(t.title)}">${CRAFT.del}</button>
          </div>
        </div>
      </article>
    `;
    }).join('');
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
    const card = e.target.closest('.vintage-ticket-card');
    if (card) { haptic(5); card.classList.toggle('expanded'); }
  });

  document.getElementById('btn-add-ticket')?.addEventListener('click', () => {
    haptic(6);
    document.getElementById('tkt-modal-title').textContent = '新增票券憑證';
    document.getElementById('tkt-edit-id').value = '';
    ['tkt-title', 'tkt-code', 'tkt-from-city', 'tkt-from-time', 'tkt-to-city', 'tkt-to-time', 'tkt-duration', 'tkt-footnote'].forEach((id) => { document.getElementById(id).value = ''; });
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

  // ==================== TAB 4B: 住行（預設收合的銀山無縫接駁時間軸 ＋ 飯店司機卡） ====================
  let activeTransitDir = 'outbound';
  let transitSelection = { outbound: 'd3-plan-prime', returnPlans: 'd4-plan-prime' };
  try {
    const savedTr = safeStorage.get('sendai_transit_plan_v3');
    if (savedTr) transitSelection = { ...transitSelection, ...JSON.parse(savedTr) };
  } catch (_) {}

  document.getElementById('jr-oishida-tt-toggle')?.addEventListener('click', () => {
    haptic(5);
    document.getElementById('jr-oishida-tt-card')?.classList.toggle('expanded');
  });

  document.getElementById('jr-oishida-tt-body')?.addEventListener('click', (e) => {
    e.stopPropagation();
  });

  function renderTransitPlans() {
    const box = document.getElementById('transit-plans-list');
    if (!box) return;
    const plans = DATA.transitPlans?.[activeTransitDir] || [];
    const selectedId = transitSelection[activeTransitDir];
    const dayLabel = activeTransitDir === 'outbound' ? 'Day 3' : 'Day 4';

    box.innerHTML = plans.map((plan) => {
      const isSelected = plan.id === selectedId;
      return `
        <div class="transit-plan-card ${isSelected ? 'is-selected' : ''}">
          <div class="transit-plan-head">
            <div>
              <div class="transit-plan-code">${escHtml(plan.code)} ${plan.recommended ? '· 推薦首選' : ''}</div>
              <div class="transit-plan-title">${escHtml(plan.label)}</div>
            </div>
            ${isSelected ? '<span class="transit-badge">目前採用 ✓</span>' : ''}
          </div>
          <div class="transit-legs">
            ${plan.legs.map((leg) => `
              <div class="transit-leg-row">
                <div><span class="leg-time">${escHtml(leg.time)}</span><span class="leg-place">${escHtml(leg.place)} ➔ ${escHtml(leg.arrive)}</span></div>
                <div class="leg-sub">${escHtml(leg.line)}</div>
              </div>
            `).join('')}
          </div>
          <p class="transit-plan-tip">${escHtml(plan.tip)}</p>
          <div class="transit-apply-row">
            <span style="font-family:var(--font-mono);font-size:11px;color:var(--text-muted);">${escHtml(plan.totalDuration)}</span>
            <button type="button" class="${isSelected ? 'btn-brass-secondary' : 'btn-brass-primary'}" style="padding:7px 12px;font-size:12px;" data-apply-plan="${escHtml(plan.id)}">
              ${isSelected ? `再次套用至 ${dayLabel}` : `套用至 ${dayLabel} 行程`}
            </button>
          </div>
        </div>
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
    const plan = (DATA.transitPlans?.[activeTransitDir] || []).find((p) => p.id === btn.dataset.applyPlan);
    if (!plan || !plan.applyUpdates) return;
    haptic(8);
    const upd = plan.applyUpdates;
    const dayObj = tripDays[upd.dayIndex];
    if (dayObj && Array.isArray(dayObj.items)) {
      if (activeTransitDir === 'outbound') {
        const tIdx = dayObj.items.findIndex((it) => it.id === 'd3-2' || (it.tag === '通勤' && it.title.includes('大石田')));
        if (tIdx >= 0) { dayObj.items[tIdx].time = upd.trainTime; dayObj.items[tIdx].title = upd.trainTitle; dayObj.items[tIdx].note = upd.trainNote; }
        const sIdx = dayObj.items.findIndex((it) => it.id === 'd3-3' || (it.tag === '通勤' && it.title.includes('御宿やなだ屋')));
        if (sIdx >= 0) { dayObj.items[sIdx].time = upd.shuttleTime; dayObj.items[sIdx].title = upd.shuttleTitle; dayObj.items[sIdx].note = upd.shuttleNote; }
      } else {
        const rIdx = dayObj.items.findIndex((it) => it.id === 'd4-2' || (it.tag === '通勤' && it.title.includes('仙台')));
        if (rIdx >= 0) { dayObj.items[rIdx].time = upd.trainTime; dayObj.items[rIdx].title = upd.trainTitle; dayObj.items[rIdx].note = upd.trainNote; }
      }
      sortDayItems(upd.dayIndex);
      saveDays();
    }
    transitSelection[activeTransitDir] = plan.id;
    safeStorage.set('sendai_transit_plan_v3', JSON.stringify(transitSelection));
    renderTransitPlans();
    renderTimeline();
    showToast(`✓ 已套用「${plan.code} ${plan.label}」至 Day ${upd.dayIndex + 1} 行程`);
  });

  function renderGuideStaticSections() {
    const hotelsBox = document.getElementById('hotels-list');
    if (hotelsBox) {
      hotelsBox.innerHTML = (DATA.tripMeta?.hotels || []).map((h, idx) => `
        <article class="taisho-card hotel-card">
          <div class="hotel-head">
            <span class="tl-time">${escHtml(h.nightsLabel)}</span>
            <span class="tl-tag">${CRAFT.hotel}<span>${escHtml(h.badge)}</span></span>
          </div>
          <h3 class="hotel-name">${escHtml(h.shortName)}</h3>
          <div class="hotel-addr">${escHtml(h.jpName)} · ${escHtml(h.priceNote)}</div>
          <div class="hotel-addr">${escHtml(h.address)} · ${escHtml(h.accessNote)}</div>
          <div class="hotel-actions">
            <button type="button" class="btn-brass-secondary" style="flex:1;padding:8px 10px;" data-driver-idx="${idx}">${CRAFT.taxi}<span>司機指差卡</span></button>
            <a href="${mapUrlFor(h.q, h.jpName)}" target="_blank" rel="noopener" class="taisho-action-btn" title="開啟 Google 地圖" aria-label="開啟 Google 地圖：${escHtml(h.shortName)}">${CRAFT.map}</a>
          </div>
        </article>
      `).join('');
    }

    const linksBox = document.getElementById('official-links-list');
    if (linksBox) {
      linksBox.innerHTML = (DATA.officialLinks || []).map((l) => `
        <a href="${escHtml(l.url)}" target="_blank" rel="noopener" class="taisho-card link-row-card">
          <div>
            <div style="font-size:13.5px;font-weight:700;color:var(--text-main);">${escHtml(l.title)}</div>
            <div style="font-size:11.5px;color:var(--text-sub);margin-top:2px;">${escHtml(l.sub)}</div>
          </div>
          <span class="taisho-action-btn" style="width:30px;height:30px;pointer-events:none;">${CRAFT.compass}</span>
        </a>
      `).join('');
    }

    const emBox = document.getElementById('emergency-list');
    if (emBox) {
      emBox.innerHTML = (DATA.emergencyContacts || []).map((c) => `
        <div class="taisho-card link-row-card">
          <div>
            <div style="font-size:13.5px;font-weight:700;color:var(--text-main);">${escHtml(c.name)}</div>
            <div style="font-size:11.5px;color:var(--text-sub);margin-top:2px;">${escHtml(c.note)}</div>
          </div>
          <a href="tel:${escHtml(c.tel)}" class="emergency-call ${c.urgent ? 'is-urgent' : ''}">${CRAFT.phone}<span>${escHtml(c.label)}</span></a>
        </div>
      `).join('');
    }
  }

  // ==================== Speech Synthesis (ja-JP) & High-Contrast Mode ====================
  function stopSpeech() {
    try { if (window.speechSynthesis) window.speechSynthesis.cancel(); } catch (_) {}
  }

  function speakJapanese(text, rate = 1.0) {
    if (!text) return;
    if (!('speechSynthesis' in window)) {
      showToast('此瀏覽器不支援語音引擎，可直接出示大字卡');
      return;
    }
    try {
      window.speechSynthesis.cancel();
      const clean = String(text).replace(/（[^）]*）/g, '').replace(/\([^)]*\)/g, '').trim();
      const utter = new SpeechSynthesisUtterance(clean);
      utter.lang = 'ja-JP';
      utter.rate = rate;
      const jaVoice = (window.speechSynthesis.getVoices() || []).find((v) => v.lang && v.lang.toLowerCase().startsWith('ja'));
      if (jaVoice) utter.voice = jaVoice;
      window.speechSynthesis.speak(utter);
      showToast(rate < 1 ? '正在以慢速日語朗讀...' : '正在以日語朗讀...');
    } catch (_) {
      showToast('語音朗讀暫時無法啟動');
    }
  }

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
    const isHC = document.getElementById('driver-showcase').classList.toggle('is-high-contrast');
    document.getElementById('btn-driver-contrast').textContent = isHC ? '還原大正深底' : '高對比白底';
  });

  document.getElementById('btn-driver-copy')?.addEventListener('click', () => {
    if (!activeDriverHotel) return;
    navigator.clipboard?.writeText(`${activeDriverHotel.jpName}\n${activeDriverHotel.address}`).then(() => showToast('✓ 已複製日文飯店名稱與地址')).catch(() => showToast('已備妥地址'));
  });

  // ==================== TAB 4C: 日語指差對話卡 (Phrases) ====================
  let phraseCat = 'ALL', phraseQuery = '', filteredPhrases = [], activePhraseIdx = 0;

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
      box.innerHTML = '<div class="taisho-card" style="padding:20px;text-align:center;color:var(--text-sub);">找不到符合條件的日語指差卡</div>';
      return;
    }

    box.innerHTML = filteredPhrases.map((p, idx) => `
      <article class="taisho-card phrase-card" data-pidx="${idx}" tabindex="0" role="button" aria-label="放大檢視日語指差卡：${escHtml(p.zh)}">
        <div class="phrase-head">
          <span class="tl-tag">${CRAFT.speech}<span>${escHtml(p.cat)}</span></span>
          <div class="phrase-head-tools">
            <span class="phrase-tap-hint">點卡放大</span>
            <button type="button" class="taisho-action-btn" data-quick-speak="${idx}" title="直接朗讀日語" aria-label="朗讀日語">${CRAFT.speaker}</button>
          </div>
        </div>
        <div class="phrase-jp">${escHtml(p.jp)}</div>
        <div class="phrase-zh">${escHtml(p.zh)}</div>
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
    if (card) { haptic(6); showPhraseModalAt(Number(card.dataset.pidx) || 0); openModal('modal-phrase'); }
  });

  document.getElementById('phrase-search')?.addEventListener('input', (e) => { phraseQuery = e.target.value || ''; renderPhrases(); });
  document.querySelectorAll('#phrase-cat-bar .filter-chip').forEach((btn) => {
    btn.addEventListener('click', () => {
      haptic(5);
      phraseCat = btn.dataset.pcat || 'ALL';
      document.querySelectorAll('#phrase-cat-bar .filter-chip').forEach((b) => b.classList.toggle('active', b === btn));
      renderPhrases();
    });
  });

  document.getElementById('btn-phrase-speak')?.addEventListener('click', () => { haptic(6); const p = filteredPhrases[activePhraseIdx]; if (p) speakJapanese(p.tts || p.jp, 1.0); });
  document.getElementById('btn-phrase-slow')?.addEventListener('click', () => { haptic(6); const p = filteredPhrases[activePhraseIdx]; if (p) speakJapanese(p.tts || p.jp, 0.8); });
  document.getElementById('btn-phrase-contrast')?.addEventListener('click', () => {
    haptic(5);
    const isHC = document.getElementById('phrase-showcase').classList.toggle('is-high-contrast');
    document.getElementById('btn-phrase-contrast').textContent = isHC ? '還原大正深底' : '高對比白底';
  });
  document.getElementById('btn-phrase-prev')?.addEventListener('click', () => { haptic(5); stopSpeech(); showPhraseModalAt(activePhraseIdx - 1); });
  document.getElementById('btn-phrase-next')?.addEventListener('click', () => { haptic(5); stopSpeech(); showPhraseModalAt(activePhraseIdx + 1); });
  document.getElementById('btn-phrase-copy')?.addEventListener('click', () => {
    const p = filteredPhrases[activePhraseIdx];
    if (p) navigator.clipboard?.writeText(p.jp).then(() => showToast('✓ 已複製日文會話')).catch(() => showToast('已備妥日文'));
  });

  // ==================== TAB 4D: 行前清單 (Checklist) ====================
  let allChecklist = [];
  let checklistEditMode = false;
  try {
    const savedChk = safeStorage.get('sendai_checklist_v1');
    allChecklist = savedChk ? JSON.parse(savedChk) : JSON.parse(JSON.stringify(DATA.defaultChecklist || []));
  } catch (_) { allChecklist = JSON.parse(JSON.stringify(DATA.defaultChecklist || [])); }

  function saveChecklist(skipCloud = false) {
    safeStorage.set('sendai_checklist_v1', JSON.stringify(allChecklist));
    if (!skipCloud) scheduleCloudPush();
  }

  function renderChecklist() {
    const box = document.getElementById('checklist-list');
    const countEl = document.getElementById('checklist-count');
    const fillEl = document.getElementById('checklist-fill');
    const editBtn = document.getElementById('btn-checklist-edit');
    const total = allChecklist.length;
    const done = allChecklist.filter((c) => !!c.done).length;
    const pct = total ? Math.round((done / total) * 100) : 0;
    if (countEl) countEl.textContent = `已完成 ${done} / ${total} 項 · ${pct}%`;
    if (fillEl) fillEl.style.width = `${pct}%`;
    if (editBtn) {
      editBtn.classList.toggle('is-active', checklistEditMode);
      editBtn.setAttribute('aria-pressed', checklistEditMode ? 'true' : 'false');
      editBtn.textContent = checklistEditMode ? '完成' : '整理';
    }
    if (!box) return;
    box.classList.toggle('is-editing', checklistEditMode);

    box.innerHTML = allChecklist.map((item, idx) => `
      <div class="taisho-card checklist-item ${item.done ? 'is-done' : ''}" data-chk-idx="${idx}" role="checkbox" tabindex="0" aria-checked="${item.done ? 'true' : 'false'}">
        <span class="chk-box" aria-hidden="true">${item.done ? '✓' : ''}</span>
        <span class="chk-text">${escHtml(item.text)}</span>
        <button type="button" class="taisho-action-btn is-danger" data-chk-del="${idx}" title="刪除" aria-label="刪除此項目：${escHtml(item.text)}">${CRAFT.del}</button>
      </div>
    `).join('');
  }

  document.getElementById('btn-checklist-edit')?.addEventListener('click', () => {
    haptic(5);
    checklistEditMode = !checklistEditMode;
    renderChecklist();
  });

  document.getElementById('checklist-list')?.addEventListener('click', (e) => {
    const delBtn = e.target.closest('[data-chk-del]');
    if (delBtn) {
      e.stopPropagation();
      haptic(6);
      const delIdx = Number(delBtn.dataset.chkDel);
      const removed = allChecklist[delIdx];
      if (!removed) return;
      allChecklist.splice(delIdx, 1);
      saveChecklist();
      renderChecklist();
      showToast(`已移除「${removed.text}」`, () => {
        allChecklist.splice(Math.min(delIdx, allChecklist.length), 0, removed);
        saveChecklist();
        renderChecklist();
      });
      return;
    }
    const row = e.target.closest('.checklist-item');
    if (row) {
      haptic(5);
      const idx = Number(row.dataset.chkIdx);
      if (allChecklist[idx]) { allChecklist[idx].done = !allChecklist[idx].done; saveChecklist(); renderChecklist(); }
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

  // ==================== Google Sheets Cloud Sync ====================
  let cloudPushTimer = null;

  function getGasUrl() { return (safeStorage.get('sendai_gas_url_v1') || DEFAULT_GAS_URL || '').trim(); }

  function updateCloudUI(statusText, stateKey) {
    const badge = document.getElementById('cloud-sync-badge');
    if (badge) badge.textContent = statusText;
    const led = document.getElementById('top-cloud-led');
    if (led) {
      led.classList.remove('is-synced', 'is-syncing', 'is-offline', 'is-idle');
      led.classList.add('is-' + (stateKey || 'idle'));
    }
    const topSyncBtn = document.getElementById('btn-top-sync');
    if (topSyncBtn) {
      const label = `雲端同步狀態：${statusText || '待機'}（點擊立即同步）`;
      topSyncBtn.setAttribute('aria-label', label);
      topSyncBtn.title = label;
    }
    const shareBtn = document.getElementById('btn-share-gas');
    if (shareBtn) shareBtn.style.display = (!IS_PREVIEW_SANDBOX && getGasUrl()) ? 'inline-flex' : 'none';
  }

  function buildCloudPayload() {
    const ts = Date.now();
    safeStorage.set('sendai_last_edit_v1', String(ts));
    return {
      v: '3.4', updatedAt: ts, fx: fxState.rate, budget: tripBudgetTwd,
      days: tripDays, expenses: allExpenses, tickets: allTickets,
      checklist: allChecklist, placesState, transitSelection,
      glassConfig: glassState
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
        customPlaces: Array.isArray(data.placesState.customPlaces) ? data.placesState.customPlaces : [],
        deletedIds: Array.isArray(data.placesState.deletedIds) ? data.placesState.deletedIds : []
      };
      savePlacesState(true);
    }
    if (data.transitSelection) { transitSelection = { ...transitSelection, ...data.transitSelection }; safeStorage.set('sendai_transit_plan_v3', JSON.stringify(transitSelection)); }
    if (data.budget) { tripBudgetTwd = Number(data.budget) || tripBudgetTwd; safeStorage.set('sendai_budget_v3', String(tripBudgetTwd)); }
    if (data.fx) { fxState.rate = parseFloat(data.fx) || fxState.rate; saveFxState(); }
    if (data.glassConfig && typeof data.glassConfig === 'object') {
      mergeGlassConfig(data.glassConfig);
      applyGlassState(true, true);
    }
    if (data.updatedAt) safeStorage.set('sendai_last_edit_v1', String(data.updatedAt));
    renderAll();
    return true;
  }

  async function pushToCloud(silent = true) {
    if (IS_PREVIEW_SANDBOX) { updateCloudUI('預覽沙盒模式', 'synced'); return false; }
    const url = getGasUrl();
    if (!url) { updateCloudUI('尚未綁定後台', 'idle'); return false; }
    updateCloudUI('同步中...', 'syncing');
    try {
      const res = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ room: GAS_ROOM_ID, data: buildCloudPayload() }) });
      const json = await res.json();
      if (json && json.ok) { updateCloudUI('已同步試算表', 'synced'); if (!silent) showToast('✓ 已同步至 Google 試算表'); return true; }
      throw new Error('Write failed');
    } catch (_) {
      updateCloudUI('離線快取中', 'offline');
      if (!silent) showToast('目前離線，變更已存於本機快取');
      return false;
    }
  }

  let cloudPullInFlight = false;
  async function pullFromCloud(force = false, silent = true) {
    if (IS_PREVIEW_SANDBOX) {
      updateCloudUI('預覽沙盒（不影響試算表）', 'synced');
      if (!silent) showToast('預覽模式採安全沙盒，測試異動不會動到真實試算表');
      return true;
    }
    if (cloudPullInFlight) return false;
    const url = getGasUrl();
    if (!url) { updateCloudUI('尚未綁定後台', 'idle'); return false; }
    cloudPullInFlight = true;
    const syncBtns = [document.getElementById('btn-top-sync'), document.getElementById('btn-gas-sync')].filter(Boolean);
    syncBtns.forEach((b) => { b.disabled = true; b.setAttribute('aria-busy', 'true'); });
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
          if (!silent) showToast('✓ 已載入最新試算表資料');
        } else if (localTs > remoteTs) {
          await pushToCloud(true);
        } else {
          updateCloudUI('已同步試算表', 'synced');
          if (!silent) showToast('✓ 已是最新資料');
        }
      } else { await pushToCloud(true); }
      return true;
    } catch (_) {
      updateCloudUI('離線快取中', 'offline');
      if (!silent) showToast('連線失敗，目前使用本機快取');
      return false;
    } finally {
      cloudPullInFlight = false;
      syncBtns.forEach((b) => { b.disabled = false; b.removeAttribute('aria-busy'); });
    }
  }

  // ==================== v3.3 Keyboard & ARIA State Delegation ====================
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const target = e.target;
    if (!target || !(target instanceof HTMLElement)) return;
    if (target.matches('.tl-item, .exp-card, .vintage-ticket-card, .phrase-card, .checklist-item')) {
      e.preventDefault();
      target.click();
    }
  });

  document.addEventListener('click', (e) => {
    const t = e.target;
    if (!t || !(t instanceof HTMLElement)) return;
    const ttBtn = t.closest('#jr-oishida-tt-toggle');
    if (ttBtn) {
      requestAnimationFrame(() => {
        const card = document.getElementById('jr-oishida-tt-card');
        if (card) ttBtn.setAttribute('aria-expanded', card.classList.contains('is-open') ? 'true' : 'false');
      });
    }
    const tdirBtn = t.closest('.transit-dir-btn');
    if (tdirBtn) {
      document.querySelectorAll('.transit-dir-btn').forEach((b) => b.setAttribute('aria-selected', b === tdirBtn ? 'true' : 'false'));
    }
    const cardEl = t.closest('.tl-item, .exp-card, .vintage-ticket-card');
    if (cardEl && !t.closest('button, a')) {
      requestAnimationFrame(() => {
        cardEl.setAttribute('aria-expanded', cardEl.classList.contains('is-expanded') ? 'true' : 'false');
      });
    }
  });

  function scheduleCloudPush() {
    if (IS_PREVIEW_SANDBOX || !getGasUrl()) return;
    clearTimeout(cloudPushTimer);
    cloudPushTimer = setTimeout(() => pushToCloud(true), 800);
  }

  document.getElementById('btn-top-sync')?.addEventListener('click', () => { haptic(6); pullFromCloud(true, false); });
  document.getElementById('btn-gas-sync')?.addEventListener('click', () => { haptic(6); pullFromCloud(true, false); });
  document.getElementById('btn-gas-config')?.addEventListener('click', () => {
    if (IS_PREVIEW_SANDBOX) { showToast('預覽模式無需綁定，正式支線已內建同步後台'); return; }
    const nextUrl = window.prompt('請貼上 Google Apps Script Web App 網址（留空恢復預設）：', getGasUrl());
    if (nextUrl === null) return;
    const clean = nextUrl.trim();
    if (clean) safeStorage.set('sendai_gas_url_v1', clean);
    else safeStorage.remove('sendai_gas_url_v1');
    showToast('✓ 已更新同步網址');
    pullFromCloud(true, false);
  });
  document.getElementById('btn-share-gas')?.addEventListener('click', () => {
    const shareUrl = `${window.location.origin}${window.location.pathname}?gas=${encodeURIComponent(getGasUrl())}`;
    navigator.clipboard?.writeText(shareUrl).then(() => showToast('✓ 已複製雙人免設定同步連結')).catch(() => showToast('請手動複製網址'));
  });
  document.getElementById('btn-reset-all')?.addEventListener('click', () => {
    askConfirm('確定要將本機行程、記帳、票券、清單與探店恢復預設值嗎？', () => {
      ['sendai_itinerary_v28', 'sendai_itinerary_v27', 'sendai_expenses_v27', 'sendai_tickets_v27', 'sendai_checklist_v1', 'sendai_places_v3', 'sendai_budget_v3', 'sendai_transit_plan_v3'].forEach((k) => safeStorage.remove(k));
      loadDays(); loadExpenses();
      allTickets = JSON.parse(JSON.stringify(DATA.defaultTickets || []));
      allChecklist = JSON.parse(JSON.stringify(DATA.defaultChecklist || []));
      placesState = { visitedIds: [], customPlaces: [], deletedIds: [] };
      tripBudgetTwd = DATA.tripMeta?.defaultBudgetTwd || 60000;
      transitSelection = { outbound: 'd3-plan-prime', returnPlans: 'd4-plan-prime' };
      renderAll();
      showToast('✓ 已恢復預設旅遊資料');
    });
  });

  (function initGasFromQuery() {
    if (IS_PREVIEW_SANDBOX) return;
    try {
      const params = new URLSearchParams(window.location.search);
      const urlGas = params.get('gas');
      if (urlGas && urlGas.startsWith('https://script.google.com/')) {
        safeStorage.set('sendai_gas_url_v1', urlGas.trim());
        params.delete('gas');
        window.history.replaceState({}, '', window.location.pathname + (params.toString() ? '?' + params.toString() : '') + window.location.hash);
      }
    } catch (_) {}
  })();

  // ==================== 🎛 內建 Pro 液態玻璃細節調校控制台（34 項參數＋本機記憶＋雲端同步＋JSON 匯出匯入） ====================
  const GLASS_STORAGE_KEY = 'sendai_glass_studio_v3';
  const GLASS_PRESETS = {
    customDefault: {
      label: '我的定案（預設）',
      dockAlpha: 0.80, dockGradDepth: 0.12, dockBlur: 41, dockSat: 255, dockSpecular: 1.20,
      dockDroplet: 0.70, dockGlowTint: 100, dockHeight: 50, dockIconSize: 20, dockWidthPct: 81, dockBottom: 22,
      cardAlpha: 0.72, cardBlur: 26, cardSpecular: 0.80, cardSat: 180, cardRadius: 12,
      cardBorderAlpha: 0.34, cardShadow: 1.00, cardPadScale: 1.00, textShadow: 0.66,
      modalAlpha: 0.72, modalBlur: 26, modalSat: 210, modalSpecular: 1.00, modalRadius: 16,
      modalInnerAlpha: 0.50, backdropDim: 0.56, backdropBlur: 10,
      bgScrim: 0.62, bgBlur: 0, bgSat: 100, snowOpacity: 1.00, snowSpeed: 1.0, fontScale: 1.00
    },
    lantern: {
      label: '琉璃微醺',
      dockAlpha: 0.36, dockGradDepth: 0.14, dockBlur: 24, dockSat: 245, dockSpecular: 1.20,
      dockDroplet: 1.40, dockGlowTint: 100, dockHeight: 50, dockIconSize: 22, dockWidthPct: 90, dockBottom: 24,
      cardAlpha: 0.54, cardBlur: 18, cardSpecular: 1.15, cardSat: 180, cardRadius: 20,
      cardBorderAlpha: 0.32, cardShadow: 1.00, cardPadScale: 1.00, textShadow: 0.66,
      modalAlpha: 0.68, modalBlur: 24, modalSat: 210, modalSpecular: 1.15, modalRadius: 22,
      modalInnerAlpha: 0.48, backdropDim: 0.52, backdropBlur: 10,
      bgScrim: 0.48, bgBlur: 0, bgSat: 105, snowOpacity: 1.00, snowSpeed: 1.0, fontScale: 1.00
    },
    iosCrystal: {
      label: 'iOS 冰晶清透',
      dockAlpha: 0.28, dockGradDepth: 0.10, dockBlur: 34, dockSat: 240, dockSpecular: 1.40,
      dockDroplet: 1.10, dockGlowTint: 20, dockHeight: 50, dockIconSize: 21, dockWidthPct: 88, dockBottom: 22,
      cardAlpha: 0.48, cardBlur: 24, cardSpecular: 1.25, cardSat: 195, cardRadius: 18,
      cardBorderAlpha: 0.36, cardShadow: 0.90, cardPadScale: 1.00, textShadow: 0.72,
      modalAlpha: 0.58, modalBlur: 30, modalSat: 220, modalSpecular: 1.30, modalRadius: 22,
      modalInnerAlpha: 0.42, backdropDim: 0.44, backdropBlur: 14,
      bgScrim: 0.46, bgBlur: 0, bgSat: 108, snowOpacity: 1.10, snowSpeed: 1.0, fontScale: 1.00
    },
    highContrast: {
      label: '深邃護眼',
      dockAlpha: 0.86, dockGradDepth: 0.10, dockBlur: 32, dockSat: 170, dockSpecular: 0.70,
      dockDroplet: 0.65, dockGlowTint: 90, dockHeight: 50, dockIconSize: 20, dockWidthPct: 84, dockBottom: 22,
      cardAlpha: 0.82, cardBlur: 20, cardSpecular: 0.65, cardSat: 150, cardRadius: 12,
      cardBorderAlpha: 0.28, cardShadow: 1.10, cardPadScale: 1.00, textShadow: 0.55,
      modalAlpha: 0.88, modalBlur: 22, modalSat: 165, modalSpecular: 0.75, modalRadius: 14,
      modalInnerAlpha: 0.62, backdropDim: 0.70, backdropBlur: 8,
      bgScrim: 0.72, bgBlur: 2, bgSat: 95, snowOpacity: 0.75, snowSpeed: 0.9, fontScale: 1.00
    }
  };

  const GLASS_KEYS = Object.keys(GLASS_PRESETS.customDefault).filter((k) => k !== 'label');
  let glassState = { ...GLASS_PRESETS.customDefault };

  function mergeGlassConfig(obj) {
    if (!obj || typeof obj !== 'object') return;
    GLASS_KEYS.forEach((k) => {
      const v = Number(obj[k]);
      if (Number.isFinite(v)) glassState[k] = v;
    });
  }

  try {
    const savedGlass = safeStorage.get(GLASS_STORAGE_KEY);
    if (savedGlass) mergeGlassConfig(JSON.parse(savedGlass));
  } catch (_) {}

  function applyGlassState(save = true, skipCloud = false) {
    const s = glassState;
    const root = document.documentElement.style;

    // 底部玻璃列
    root.setProperty('--dock-alpha-top', s.dockAlpha.toFixed(2));
    root.setProperty('--dock-alpha-bot', Math.min(0.98, s.dockAlpha + s.dockGradDepth).toFixed(2));
    root.setProperty('--dock-blur', `${s.dockBlur}px`);
    root.setProperty('--dock-sat', `${s.dockSat}%`);
    root.setProperty('--dock-bright', (1.02 + s.dockSpecular * 0.08).toFixed(2));
    root.setProperty('--dock-specular', s.dockSpecular.toFixed(2));
    root.setProperty('--dock-droplet', s.dockDroplet.toFixed(2));
    const t = Math.max(0, Math.min(1, s.dockGlowTint / 100));
    root.setProperty('--dock-glow-r', String(Math.round(212 + (226 - 212) * t)));
    root.setProperty('--dock-glow-g', String(Math.round(234 + (166 - 234) * t)));
    root.setProperty('--dock-glow-b', String(Math.round(255 + (84 - 255) * t)));
    root.setProperty('--dock-height', `${s.dockHeight}px`);
    root.setProperty('--dock-icon-size', `${s.dockIconSize}px`);
    root.setProperty('--dock-font-size', `${Math.max(10, Math.min(13, Math.round(s.dockIconSize * 0.55)))}px`);
    root.setProperty('--dock-width', `${s.dockWidthPct}%`);
    root.setProperty('--dock-bottom', `${s.dockBottom}px`);

    // 上方全方塊卡片
    root.setProperty('--card-alpha-top', s.cardAlpha.toFixed(2));
    root.setProperty('--card-alpha-bot', Math.min(0.96, s.cardAlpha + 0.12).toFixed(2));
    root.setProperty('--card-strong-top', Math.min(0.94, s.cardAlpha + 0.06).toFixed(2));
    root.setProperty('--card-strong-bot', Math.min(0.98, s.cardAlpha + 0.18).toFixed(2));
    root.setProperty('--card-blur', `${s.cardBlur}px`);
    root.setProperty('--card-sat', `${s.cardSat}%`);
    root.setProperty('--card-bright', (1.02 + s.cardSpecular * 0.04).toFixed(2));
    root.setProperty('--card-specular', s.cardSpecular.toFixed(2));
    root.setProperty('--card-radius', `${s.cardRadius}px`);
    root.setProperty('--card-border-a', s.cardBorderAlpha.toFixed(2));
    root.setProperty('--card-shadow-scale', s.cardShadow.toFixed(2));
    root.setProperty('--card-pad-scale', s.cardPadScale.toFixed(2));
    root.setProperty('--text-shadow-a', s.textShadow.toFixed(2));

    // 彈出視窗與提示膠囊
    root.setProperty('--modal-alpha-top', s.modalAlpha.toFixed(2));
    root.setProperty('--modal-alpha-bot', Math.min(0.98, s.modalAlpha + 0.12).toFixed(2));
    root.setProperty('--modal-blur', `${s.modalBlur}px`);
    root.setProperty('--modal-sat', `${s.modalSat}%`);
    root.setProperty('--modal-bright', (1.02 + s.modalSpecular * 0.08).toFixed(2));
    root.setProperty('--modal-specular', s.modalSpecular.toFixed(2));
    root.setProperty('--modal-radius', `${s.modalRadius}px`);
    root.setProperty('--modal-inner-a', s.modalInnerAlpha.toFixed(2));
    root.setProperty('--backdrop-dim', s.backdropDim.toFixed(2));
    root.setProperty('--backdrop-blur', `${s.backdropBlur}px`);

    // 背景、雪花與字體氛圍
    root.setProperty('--bg-scrim-top', s.bgScrim.toFixed(2));
    root.setProperty('--bg-scrim-mid', Math.min(0.96, s.bgScrim + 0.15).toFixed(2));
    root.setProperty('--bg-scrim-bot', Math.min(0.98, s.bgScrim + 0.30).toFixed(2));
    root.setProperty('--bg-blur', `${s.bgBlur}px`);
    root.setProperty('--bg-sat', `${s.bgSat}%`);
    root.setProperty('--font-scale', s.fontScale.toFixed(2));
    snowConfig.opacity = s.snowOpacity;
    snowConfig.speed = s.snowSpeed;

    // 同步控制台滑桿與數值顯示
    const fmt = {
      dockAlpha: `${Math.round(s.dockAlpha * 100)}%`,
      dockGradDepth: `${Math.round(s.dockGradDepth * 100)}%`,
      dockBlur: `${s.dockBlur}px`,
      dockSat: `${s.dockSat}%`,
      dockSpecular: `${Math.round(s.dockSpecular * 100)}%`,
      dockDroplet: `${Math.round(s.dockDroplet * 100)}%`,
      dockGlowTint: s.dockGlowTint <= 20 ? `${s.dockGlowTint}% 冰晶` : (s.dockGlowTint >= 80 ? `${s.dockGlowTint}% 暖金` : `${s.dockGlowTint}%`),
      dockHeight: `${s.dockHeight}px`,
      dockIconSize: `${s.dockIconSize}px`,
      dockWidthPct: `${s.dockWidthPct}%`,
      dockBottom: `${s.dockBottom}px`,
      cardAlpha: `${Math.round(s.cardAlpha * 100)}%`,
      cardBlur: `${s.cardBlur}px`,
      cardSpecular: `${Math.round(s.cardSpecular * 100)}%`,
      cardSat: `${s.cardSat}%`,
      cardRadius: `${s.cardRadius}px`,
      cardBorderAlpha: `${Math.round(s.cardBorderAlpha * 100)}%`,
      cardShadow: `${Math.round(s.cardShadow * 100)}%`,
      cardPadScale: `${Math.round(s.cardPadScale * 100)}%`,
      textShadow: `${Math.round(s.textShadow * 100)}%`,
      modalAlpha: `${Math.round(s.modalAlpha * 100)}%`,
      modalBlur: `${s.modalBlur}px`,
      modalSat: `${s.modalSat}%`,
      modalSpecular: `${Math.round(s.modalSpecular * 100)}%`,
      modalRadius: `${s.modalRadius}px`,
      modalInnerAlpha: `${Math.round(s.modalInnerAlpha * 100)}%`,
      backdropDim: `${Math.round(s.backdropDim * 100)}%`,
      backdropBlur: `${s.backdropBlur}px`,
      bgScrim: `${Math.round(s.bgScrim * 100)}%`,
      bgBlur: `${s.bgBlur}px`,
      bgSat: `${s.bgSat}%`,
      snowOpacity: s.snowOpacity <= 0.01 ? '關閉' : `${Math.round(s.snowOpacity * 100)}%`,
      snowSpeed: `${Math.round(s.snowSpeed * 100)}%`,
      fontScale: `${Math.round(s.fontScale * 100)}%`
    };
    GLASS_KEYS.forEach((k) => {
      const inp = document.getElementById(`ctl-${k}`);
      if (inp) inp.value = String(s[k]);
      const val = document.getElementById(`val-${k}`);
      if (val) val.textContent = fmt[k];
    });

    // 即時文字可讀性評估
    const effDark = 1 - (1 - s.bgScrim) * (1 - s.cardAlpha);
    const score = effDark + (s.cardBlur >= 18 ? 0.04 : 0.01);
    const badge = document.getElementById('gs-read-badge');
    if (badge) {
      badge.classList.remove('good', 'mid', 'warn');
      if (score >= 0.78) { badge.classList.add('good'); badge.textContent = '清晰度：極佳（推薦）✓'; }
      else if (score >= 0.68) { badge.classList.add('mid'); badge.textContent = '清晰度：適中（通透平衡）'; }
      else { badge.classList.add('warn'); badge.textContent = '偏透提醒：雪景亮處字可能較淡 ⚠'; }
    }

    if (save) {
      const cleanObj = {};
      GLASS_KEYS.forEach((k) => { cleanObj[k] = s[k]; });
      safeStorage.set(GLASS_STORAGE_KEY, JSON.stringify(cleanObj));
      if (!skipCloud) scheduleCloudPush();
    }
  }

  function buildGlassExportText() {
    const s = glassState;
    const clean = {};
    GLASS_KEYS.forEach((k) => { clean[k] = s[k]; });
    return [
      '【液態玻璃調校參數】',
      `底部玻璃列：透明度=${Math.round(s.dockAlpha * 100)}%｜漸層=${Math.round(s.dockGradDepth * 100)}%｜模糊=${s.dockBlur}px｜增豔=${s.dockSat}%｜外框亮光=${Math.round(s.dockSpecular * 100)}%｜水滴發光=${Math.round(s.dockDroplet * 100)}%｜色調=${s.dockGlowTint}%｜高度=${s.dockHeight}px｜圖示=${s.dockIconSize}px｜寬度=${s.dockWidthPct}%｜底距=${s.dockBottom}px`,
      `上方全方塊：不透明度=${Math.round(s.cardAlpha * 100)}%｜模糊=${s.cardBlur}px｜邊緣亮光=${Math.round(s.cardSpecular * 100)}%｜增豔=${s.cardSat}%｜圓角=${s.cardRadius}px｜框線=${Math.round(s.cardBorderAlpha * 100)}%｜陰影=${Math.round(s.cardShadow * 100)}%｜內距=${Math.round(s.cardPadScale * 100)}%`,
      `彈出視窗：不透明度=${Math.round(s.modalAlpha * 100)}%｜模糊=${s.modalBlur}px｜增豔=${s.modalSat}%｜亮光=${Math.round(s.modalSpecular * 100)}%｜圓角=${s.modalRadius}px｜內框=${Math.round(s.modalInnerAlpha * 100)}%｜黑幕=${Math.round(s.backdropDim * 100)}%／${s.backdropBlur}px`,
      `背景與氛圍：遮罩=${Math.round(s.bgScrim * 100)}%｜景深=${s.bgBlur}px｜飽和=${s.bgSat}%｜雪花=${Math.round(s.snowOpacity * 100)}%／${Math.round(s.snowSpeed * 100)}%｜字體=${Math.round(s.fontScale * 100)}%`,
      '',
      JSON.stringify(clean)
    ].join('\n');
  }

  (function initGlassStudioUI() {
    const panel = document.getElementById('glass-studio-panel');
    const trigger = document.getElementById('btn-toggle-studio');
    if (!panel || !trigger) return;

    function selectStudioTab(tabKey) {
      document.querySelectorAll('#gs-tabs .gs-tab').forEach((b) => b.classList.toggle('active', b.dataset.gstab === tabKey));
      document.querySelectorAll('.gs-pane').forEach((p) => p.classList.toggle('active', p.id === `gspane-${tabKey}`));
    }

    function setStudioOpen(open) {
      panel.classList.toggle('open', open);
      trigger.classList.toggle('active', open);
      document.body.classList.toggle('studio-preview-dock', open);
      document.body.classList.toggle('studio-open', open);
      document.querySelectorAll('.modal-glass-btn').forEach((b) => b.classList.toggle('active', open));
    }

    closeGlassStudio = () => setStudioOpen(false);

    toggleGlassStudioForModal = function () {
      const nextOpen = !panel.classList.contains('open');
      if (nextOpen) {
        panel.classList.remove('is-bottom');
        const posBtnEl = document.getElementById('btn-gs-pos');
        if (posBtnEl) posBtnEl.textContent = '移至底部';
        selectStudioTab('modals');
      }
      setStudioOpen(nextOpen);
    };

    trigger.addEventListener('click', () => { haptic(6); setStudioOpen(!panel.classList.contains('open')); });
    document.getElementById('btn-open-studio-cloud')?.addEventListener('click', () => { haptic(6); setStudioOpen(true); });
    document.getElementById('btn-gs-close')?.addEventListener('click', () => setStudioOpen(false));

    const posBtn = document.getElementById('btn-gs-pos');
    posBtn?.addEventListener('click', () => {
      const isBot = panel.classList.toggle('is-bottom');
      posBtn.textContent = isBot ? '移至頂部' : '移至底部';
    });

    const peekBtn = document.getElementById('btn-gs-peek');
    const startPeek = () => panel.classList.add('is-peeking');
    const endPeek = () => panel.classList.remove('is-peeking');
    peekBtn?.addEventListener('pointerdown', startPeek);
    window.addEventListener('pointerup', endPeek);
    window.addEventListener('pointercancel', endPeek);

    document.querySelectorAll('#gs-tabs .gs-tab').forEach((btn) => {
      btn.addEventListener('click', () => selectStudioTab(btn.dataset.gstab));
    });

    document.querySelectorAll('#gs-presets .gs-preset').forEach((btn) => {
      btn.addEventListener('click', () => {
        const preset = GLASS_PRESETS[btn.dataset.preset];
        if (!preset) return;
        glassState = { ...preset };
        document.querySelectorAll('#gs-presets .gs-preset').forEach((p) => p.classList.toggle('active', p === btn));
        applyGlassState(true);
        if (document.getElementById('gs-export-box')?.classList.contains('open')) {
          document.getElementById('gs-export-text').value = buildGlassExportText();
        }
        showToast(`✓ 已套用「${preset.label}」並自動儲存`);
      });
    });

    GLASS_KEYS.forEach((k) => {
      const inp = document.getElementById(`ctl-${k}`);
      if (!inp) return;
      inp.addEventListener('input', () => {
        glassState[k] = Number(inp.value);
        document.querySelectorAll('#gs-presets .gs-preset').forEach((p) => p.classList.remove('active'));
        applyGlassState(true);
        if (document.getElementById('gs-export-box')?.classList.contains('open')) {
          document.getElementById('gs-export-text').value = buildGlassExportText();
        }
      });
    });

    // 即時開啟範例彈窗供邊調邊看（保持控制台開啟）
    document.querySelectorAll('[data-gs-preview-modal]').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.modal-backdrop.open').forEach((m) => closeModal(m.id));
        const target = btn.dataset.gsPreviewModal;
        preserveStudioOnNextModal = true;
        if (target === 'modal-wx') document.getElementById('btn-open-wx')?.click();
        else if (target === 'modal-fx') document.getElementById('btn-open-fx')?.click();
        else if (target === 'modal-expense') document.querySelector('#quick-exp-grid .quick-exp-btn')?.click();
        else if (target === 'modal-add-place') document.getElementById('btn-add-place')?.click();
        else openModal(target, { keepStudio: true });
        preserveStudioOnNextModal = false;
      });
    });
    document.getElementById('btn-gs-close-modals')?.addEventListener('click', () => {
      document.querySelectorAll('.modal-backdrop.open').forEach((m) => closeModal(m.id));
    });

    document.getElementById('btn-gs-reset')?.addEventListener('click', () => {
      glassState = { ...GLASS_PRESETS.customDefault };
      document.querySelectorAll('#gs-presets .gs-preset').forEach((p) => p.classList.toggle('active', p.dataset.preset === 'customDefault'));
      applyGlassState(true);
      if (document.getElementById('gs-export-box')?.classList.contains('open')) {
        document.getElementById('gs-export-text').value = buildGlassExportText();
      }
      showToast('✓ 已還原為我的定案預設值');
    });

    const expBox = document.getElementById('gs-export-box');
    const expTxt = document.getElementById('gs-export-text');
    document.getElementById('btn-gs-copy')?.addEventListener('click', () => {
      const txt = buildGlassExportText();
      expBox?.classList.add('open');
      if (expTxt) { expTxt.value = txt; expTxt.focus(); expTxt.select(); }
      try { navigator.clipboard?.writeText(txt)?.catch?.(() => {}); } catch (_) {}
      showToast('✓ 已複製全部參數與 JSON（本機與雲端也已自動記憶）');
    });
    document.getElementById('btn-gs-import')?.addEventListener('click', () => {
      expBox?.classList.add('open');
      if (expTxt) { expTxt.value = ''; expTxt.focus(); }
      showToast('請貼上 JSON 設定後點擊「套用貼上的 JSON 設定」');
    });
    document.getElementById('btn-gs-close-export')?.addEventListener('click', () => expBox?.classList.remove('open'));
    document.getElementById('btn-gs-apply-import')?.addEventListener('click', () => {
      const raw = (expTxt?.value || '').trim();
      const m = raw.match(/\{[\s\S]*\}/);
      if (!m) { showToast('找不到有效的 JSON 設定區塊'); return; }
      try {
        const parsed = JSON.parse(m[0]);
        mergeGlassConfig(parsed);
        document.querySelectorAll('#gs-presets .gs-preset').forEach((p) => p.classList.remove('active'));
        applyGlassState(true);
        showToast('✓ 已成功套用匯入的液態玻璃設定！');
      } catch (_) {
        showToast('JSON 格式解析失敗，請確認內容完整');
      }
    });
  })();

  // ==================== Boot ====================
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

  (function autoSelectTripDay() {
    const now = new Date();
    const key = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
    const idx = tripDays.findIndex((d) => d.fullDate === key);
    if (idx >= 0) currentDay = idx;
  })();

  applyGlassState(false, true);
  renderAll();
  selectDay(currentDay);
  syncIslandScrollState();
  setInterval(updateNowNext, 30000);
  fetchLiveFxRate(false);
  pullFromCloud(false, true);

  if (!IS_PREVIEW_SANDBOX && 'serviceWorker' in navigator && window.location.protocol.startsWith('http')) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').then((reg) => { if (reg && reg.update) reg.update(); }).catch(() => {});
    });
  }
})();
