/**
 * 桌上电网 · 手机端交互增强（P0+P1） + uisfx 交互音效引擎
 *
 * 1. 手机端：
 *    - 跳过首次「建议使用电脑」劝退遮罩，扫码直进沙盘
 *    - 窄屏顶栏单行化：高频按钮（换肤 / 原理）直显，其余收进「更多 ⋯」中文菜单
 *    - 窄屏进入实验自动折叠任务卡，把中央 3D 沙盘完整让出来
 * 2. 交互音效（来源：uisfx.com MIT / CC0-1.0，已本地化至 replica/themes/sfx/）：
 *    - Web Audio API 零延迟缓冲播放
 *    - 与原版静音开关自动联动
 *    - 区分：按钮按压、继电器合闸/分闸、滑块机械棘轮、展开/折叠、弹窗开关、清脆换肤
 */
(() => {
  // 1. 跳过首次手机劝退遮罩（除非 URL 显式带 ?phone=1）
  try {
    const qs = new URLSearchParams(window.location.search);
    if (!qs.has('phone') && !localStorage.getItem('power-lab.phone')) {
      localStorage.setItem('power-lab.phone', '1');
    }
  } catch {}

  // =========================================================================
  // 模块 A：uisfx 交互音效引擎（Web Audio API）
  // =========================================================================
  const SFX_BASE = (() => {
    const meta = document.querySelector('meta[name="lab-root"]');
    let root = (meta && meta.getAttribute('content')) || '/';
    if (root.includes('%BASE_URL%')) root = '/';
    if (!root.endsWith('/')) root += '/';
    return root + 'replica/themes/sfx/';
  })();

  const SFX_VOLUMES = {
    press: 0.34,
    select: 0.36,
    open: 0.34,
    close: 0.32,
    expand: 0.34,
    collapse: 0.32,
    'toggle-on': 0.42,
    'toggle-off': 0.38,
    snap: 0.18,
    theme: 0.4,
  };

  let audioCtx = null;
  const bufferCache = new Map();
  const loadingMap = new Map();
  let lastSnapAt = 0;

  function isMuted() {
    // 联动原版声音开关状态
    const sound = window.__lab?.sound;
    if (sound) {
      if (sound.enabled === false || sound.muted === true) return true;
    }
    const muteBtn = document.querySelector('#hud .topbar [data-testid="sound"], #hud .topbar [aria-label*="声音"], #hud .topbar [aria-label*="静音"]');
    if (muteBtn) {
      const label = muteBtn.getAttribute('aria-label') || '';
      if (label.includes('开启声音') || label.includes('已静音')) return true;
    }
    return false;
  }

  function ensureAudioCtx() {
    if (!audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return null;
      audioCtx = new Ctx();
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function loadBuffer(name) {
    if (bufferCache.has(name)) return Promise.resolve(bufferCache.get(name));
    if (loadingMap.has(name)) return loadingMap.get(name);
    const ctx = ensureAudioCtx();
    if (!ctx) return Promise.resolve(null);

    const p = fetch(`${SFX_BASE}${name}.mp3`)
      .then((res) => (res.ok ? res.arrayBuffer() : null))
      .then((ab) => (ab ? ctx.decodeAudioData(ab) : null))
      .then((buf) => {
        if (buf) bufferCache.set(name, buf);
        loadingMap.delete(name);
        return buf;
      })
      .catch(() => {
        loadingMap.delete(name);
        return null;
      });
    loadingMap.set(name, p);
    return p;
  }

  function preloadAllSfx() {
    if (!ensureAudioCtx()) return;
    for (const name of Object.keys(SFX_VOLUMES)) {
      loadBuffer(name);
    }
  }

  function playSfx(name, volOverride) {
    if (isMuted() || !SFX_VOLUMES[name]) return;
    const ctx = ensureAudioCtx();
    if (!ctx) return;

    const vol = volOverride ?? SFX_VOLUMES[name];
    const startBuf = (buf) => {
      if (!buf) return;
      try {
        const src = ctx.createBufferSource();
        const gain = ctx.createGain();
        src.buffer = buf;
        gain.gain.value = vol;
        src.connect(gain);
        gain.connect(ctx.destination);
        src.start(0);
      } catch {}
    };

    const cached = bufferCache.get(name);
    if (cached) {
      startBuf(cached);
    } else {
      loadBuffer(name).then(startBuf);
    }
  }

  // 首次手势时预解码全部 10 个轻量音效（总计 32KB），后续零延迟
  const unlockOnce = () => {
    preloadAllSfx();
    window.removeEventListener('pointerdown', unlockOnce, true);
    window.removeEventListener('keydown', unlockOnce, true);
  };
  window.addEventListener('pointerdown', unlockOnce, true);
  window.addEventListener('keydown', unlockOnce, true);

  // 全局交互音效事件代理（捕获阶段，读取动作前状态以准确判断开/合）
  document.addEventListener(
    'click',
    (e) => {
      const target = e.target instanceof Element ? e.target : null;
      if (!target) return;

      // 1. 换肤按钮与皮肤菜单项
      if (target.closest('[data-testid="theme-btn"], .theme-option')) {
        playSfx('theme');
        return;
      }

      // 2. 3D 断路器/开关浮标（继电器合闸/分闸）
      const swTag = target.closest('.tag.sw');
      if (swTag) {
        const wasOn = swTag.getAttribute('data-on') === '1';
        playSfx(wasOn ? 'toggle-off' : 'toggle-on');
        return;
      }

      // 3. 任务卡 / 控制台折叠与展开
      const taskFold = target.closest('.task-fold');
      if (taskFold) {
        const task = taskFold.closest('.task');
        const wasFolded = task?.classList.contains('folded');
        playSfx(wasFolded ? 'expand' : 'collapse');
        return;
      }
      const consoleFold = target.closest('.console-fold');
      if (consoleFold) {
        const con = consoleFold.closest('.console');
        const wasFolded = con?.classList.contains('folded');
        playSfx(wasFolded ? 'expand' : 'collapse');
        return;
      }

      // 4. 弹窗 / 抽屉关闭按钮
      if (target.closest('.card .x, .drawer .x, [data-testid="modal-close"]')) {
        playSfx('close');
        return;
      }

      // 5. 更多菜单 / 原理抽屉 / 设置打开
      if (target.closest('.mob-more-btn, [data-testid="principle"], [data-testid="settings"]')) {
        playSfx('open');
        return;
      }

      // 6. 级别切换 / 大厅实验跳转 / 3D 图钉 / 分段控件
      if (target.closest('.tier-tab, .lab-link, .pin, .seg')) {
        playSfx('select');
        return;
      }

      // 7. 开关类按钮
      const toggleBtn = target.closest('.btn.toggle');
      if (toggleBtn) {
        const wasOn = toggleBtn.classList.contains('on');
        playSfx(wasOn ? 'toggle-off' : 'toggle-on');
        return;
      }

      // 8. 其余按钮与顶栏图标
      if (target.closest('.btn, .ibtn, .mob-more-item')) {
        playSfx('press');
      }
    },
    true
  );

  // 滑块拖动微步机械棘轮声（节流 75ms）
  document.addEventListener(
    'input',
    (e) => {
      const el = e.target;
      if (el instanceof HTMLInputElement && el.type === 'range') {
        const now = performance.now();
        if (now - lastSnapAt >= 75) {
          lastSnapAt = now;
          playSfx('snap');
        }
      }
    },
    true
  );

  // =========================================================================
  // 模块 B：手机端顶栏「更多 ⋯」收纳菜单 + 任务卡自动折叠
  // =========================================================================
  let moreWrap = null;
  let moreBtn = null;
  let moreMenu = null;
  let collapsedSourceBtns = [];

  function closeMoreMenu() {
    if (!moreMenu || moreMenu.hidden) return;
    moreMenu.hidden = true;
    moreBtn?.classList.remove('on');
    moreBtn?.setAttribute('aria-expanded', 'false');
  }

  function rebuildMoreMenuItems() {
    if (!moreMenu) return;
    moreMenu.innerHTML = '';

    const hud = document.getElementById('hud');
    const isHub = hud?.getAttribute('data-mode') === 'hub';
    const rightGroup = document.querySelector('#hud .topbar')?.lastElementChild;
    const dynamicBtns = rightGroup
      ? Array.from(rightGroup.querySelectorAll(':scope > button.mob-collapsed-btn'))
      : collapsedSourceBtns;

    for (const srcBtn of dynamicBtns) {
      // 在大厅模式下跳过仅限实验页的按钮
      const tid = srcBtn.dataset.testid || '';
      if (isHub && (tid === 'numbers-btn' || tid === 'principle' || tid === 'sandbox')) {
        continue;
      }
      if (srcBtn.hidden) continue;

      const label = srcBtn.getAttribute('aria-label') || srcBtn.title || '功能';
      const item = document.createElement('button');
      item.type = 'button';
      item.className = 'mob-more-item' + (srcBtn.classList.contains('on') ? ' is-on' : '');

      const icoSpan = document.createElement('span');
      icoSpan.className = 'mob-more-ico';
      const svg = srcBtn.querySelector('svg');
      if (svg) icoSpan.appendChild(svg.cloneNode(true));

      const textSpan = document.createElement('span');
      textSpan.textContent = label;

      const dot = document.createElement('span');
      dot.className = 'mob-more-dot';

      item.appendChild(icoSpan);
      item.appendChild(textSpan);
      item.appendChild(dot);

      item.addEventListener('click', (e) => {
        e.stopPropagation();
        closeMoreMenu();
        srcBtn.click();
      });

      moreMenu.appendChild(item);
    }
  }

  function mountMobileMoreMenu() {
    if (moreWrap && document.body.contains(moreWrap)) return;
    const topbar = document.querySelector('#hud .topbar');
    if (!topbar) return;
    const rightGroup = topbar.lastElementChild;
    if (!rightGroup) return;

    // 找出需要收纳的按钮（保留：换肤按钮、原理按钮）
    const directChildren = Array.from(rightGroup.children);
    collapsedSourceBtns = [];

    for (const child of directChildren) {
      if (child.classList.contains('theme-switcher-wrap')) continue;
      if (child.classList.contains('seals')) continue;
      if (child.classList.contains('mob-more-wrap')) continue;
      if (child.matches('button.ibtn')) {
        const tid = child.dataset.testid || '';
        if (tid === 'principle') continue; // 原理按钮保留在顶栏直显
        child.classList.add('mob-collapsed-btn');
        collapsedSourceBtns.push(child);
      }
    }

    const wrap = document.createElement('div');
    wrap.className = 'mob-more-wrap';

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'ibtn mob-more-btn';
    btn.setAttribute('aria-label', '更多工具');
    btn.setAttribute('aria-haspopup', 'menu');
    btn.setAttribute('aria-expanded', 'false');
    btn.dataset.testid = 'mobile-more-btn';
    btn.innerHTML =
      '<svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">' +
      '<circle cx="5" cy="12" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="19" cy="12" r="2"/>' +
      '</svg>';

    const menu = document.createElement('div');
    menu.className = 'mob-more-menu';
    menu.hidden = true;
    menu.setAttribute('role', 'menu');
    menu.dataset.testid = 'mobile-more-menu';

    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const willOpen = menu.hidden;
      if (willOpen) {
        rebuildMoreMenuItems();
        menu.hidden = false;
        btn.classList.add('on');
        btn.setAttribute('aria-expanded', 'true');
      } else {
        closeMoreMenu();
      }
    });

    wrap.appendChild(btn);
    wrap.appendChild(menu);
    rightGroup.appendChild(wrap);

    moreWrap = wrap;
    moreBtn = btn;
    moreMenu = menu;
  }

  /** 窄屏进入实验时自动折叠任务卡，避免遮挡中央沙盘 */
  function autoFoldTaskOnMobile() {
    if (window.innerWidth > 680) return;
    const hud = document.getElementById('hud');
    if (!hud || hud.getAttribute('data-mode') !== 'lab') return;
    const task = hud.querySelector('.task');
    if (task && !task.classList.contains('folded')) {
      const foldBtn = task.querySelector('.task-fold');
      if (foldBtn) {
        foldBtn.click();
      } else {
        task.classList.add('folded');
      }
    }
  }

  function hookLabNavigation(lab) {
    if (!lab || lab.__uxNavHooked) return;
    lab.__uxNavHooked = true;
    const origGo = lab.go?.bind(lab);
    if (origGo) {
      lab.go = async (...args) => {
        const res = await origGo(...args);
        window.setTimeout(autoFoldTaskOnMobile, 120);
        return res;
      };
    }
  }

  document.addEventListener('click', (e) => {
    if (moreWrap && !moreWrap.contains(e.target)) {
      closeMoreMenu();
    }
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeMoreMenu();
  });

  // 等待 #hud 和 theme-btn 挂载完毕后安装手机「更多」菜单
  let poll = 0;
  function initUx() {
    const hud = document.getElementById('hud');
    const ready = document.getElementById('app')?.dataset.ready === '1';
    if (hud && window.__lab && (ready || poll > 40)) {
      mountMobileMoreMenu();
      hookLabNavigation(window.__lab);
      window.setTimeout(autoFoldTaskOnMobile, 160);
      return;
    }
    if (poll++ < 300) {
      window.setTimeout(initUx, 100);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initUx, { once: true });
  } else {
    initUx();
  }

  window.__gridSfx = {
    play: playSfx,
    isMuted,
    cues: Object.keys(SFX_VOLUMES),
  };
})();
