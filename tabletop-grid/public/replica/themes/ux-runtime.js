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
      item.disabled = srcBtn.disabled;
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

  const portrait = matchMedia('(orientation: portrait) and (max-width: 767px)');

  function installPortraitLayout(lab) {
    const { hud, stage, hubFoot } = lab;
    const root = hud.el;
    // 竖屏聚焦河谷、发电厂和城镇，横屏恢复全景。
    const overview = { target: [0, -2, 14], dist: 432, az: .2, el: .4, focusRange: 48, blur: 62 };
    const valley = { target: [-49, 1, 35], dist: 195, az: -.14, el: .65, focusRange: 57, blur: 30 };
    let valleyActive = false;
    function frameHub() {
      if (lab.slug || root.matches('.photo,.finale') || lab.flags.phone) return;
      if (!portrait.matches && !valleyActive) return;
      valleyActive = portrait.matches;
      stage.setView(valleyActive ? valley : overview);
    }
    // refreshHub 在进度变化时重建目录。始终复用原实验按钮、印章和事件。
    function prepareCatalog() {
      if (!portrait.matches || hubFoot.querySelector('.mob-catalog')) return;
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'mob-catalog';
      button.dataset.testid = 'mobile-catalog';
      const nav = hubFoot.querySelector('.chapters');
      nav.id = 'lab-catalog';
      button.setAttribute('aria-controls', nav.id);
      button.innerHTML = `<svg width="21" height="21" viewBox="0 0 24 24" fill="none"
          stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" aria-hidden="true">
          <path d="M12 6Q8 3 2 4v15q6-1 10 2 4-3 10-2V4q-6-1-10 2v15"/></svg>
        <strong>实验目录</strong><span class="num"></span>
        <svg class="expand-icon" width="26" height="26" viewBox="0 0 24 24" fill="none"
          stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
          <path d="m6 15 6-6 6 6"/></svg>`;
      button.querySelector('.num').textContent = hubFoot.querySelector('[data-testid="progress"]').textContent;
      function expand(on) {
        hubFoot.classList.toggle('expanded', on);
        button.setAttribute('aria-expanded', String(on));
        button.setAttribute('aria-label', on ? '收起实验目录' : '展开实验目录');
      }
      expand(hubFoot.classList.contains('expanded'));
      button.addEventListener('click', () => expand(!hubFoot.classList.contains('expanded')));
      hubFoot.prepend(button);
    }
    new MutationObserver(prepareCatalog).observe(hubFoot, { childList: true });

    function syncLayout() {
      closeMoreMenu();
      prepareCatalog();
      root.dataset.lab = lab.slug || '';
      if (root.dataset.mode === 'hub') frameHub();
      else valleyActive = false;
      if (root.dataset.mode === 'lab') {
        if (portrait.matches || hud.taskCard.hasAttribute('data-auto-fold')) {
          hud.setFolded(portrait.matches);
          hud.taskCard.toggleAttribute('data-auto-fold', portrait.matches);
        }
      }
    }
    portrait.addEventListener('change', syncLayout);
    new MutationObserver(syncLayout).observe(root, { attributes: true, attributeFilter: ['data-mode'] });
    hud.foldBtn.addEventListener('click', () => hud.taskCard.removeAttribute('data-auto-fold'));
    // 结束演示时回到河谷；竖屏仍可从目录直接选实验。
    let attracting = root.classList.contains('attract');
    new MutationObserver(() => {
      const active = root.classList.contains('attract');
      if (attracting && !active && portrait.matches) frameHub();
      attracting = active;
    }).observe(root, { attributes: true, attributeFilter: ['class'] });
    const landscape = matchMedia('(orientation: landscape) and (max-height: 520px)');
    document.addEventListener('click', e => {
      if (!landscape.matches) return;
      const chapter = e.target.closest('.chapter h4')?.parentElement;
      const open = hubFoot.querySelector('.mobile-open');
      open?.classList.remove('mobile-open');
      if (chapter && chapter !== open) chapter.classList.add('mobile-open');
    }, true);
    // 触屏没有 H / Esc 键，隐藏 HUD 后仍提供可见的返回入口。
    const restore = document.createElement('button');
    restore.type = 'button';
    restore.className = 'mob-restore';
    restore.textContent = '显示界面';
    restore.addEventListener('click', () => hud.setHidden(false));
    root.append(restore);
    syncLayout();

    // 移动投影中心，不缩放画布，保持原来的拾取和手势坐标准确。
    const camera = stage.camera;
    let shifted = false;
    let lastLayout = '';
    stage.onUpdate(() => {
      if (!portrait.matches && !shifted) return;
      const mobile = portrait.matches && !lab.flags.phone && !hud.hidden && !root.matches('.photo,.finale');
      const hub = root.dataset.mode === 'hub';
      const w = stage.cssW, h = stage.cssH;
      const layout = mobile ? [hub, lab.slug, w, h].join('/') : '';
      if (layout !== lastLayout) {
        lastLayout = layout;
        if (mobile) {
          const center = hub ? (h - Math.min(hubFoot.offsetHeight, h * 0.52)) * 0.55 :
            h * (lab.slug === 'balance' || lab.slug === 'pf' ? 0.46 : 0.5);
          camera.zoom = hub ? Math.min(1.12, h / w * 0.60) : 0.92;
          camera.setViewOffset(w, h, 0, Math.round(h / 2 - center), w, h);
          shifted = true;
        } else if (shifted) {
          camera.zoom = 1;
          camera.clearViewOffset();
          shifted = false;
        }
      }
      if (mobile && !hub) layoutTags(hud, stage, lab.slug);
    });
  }

  // 保留实验自身的标签节点和点击事件，只在投影后修正屏幕坐标。
  function layoutTags(hud, stage, slug) {
    const w = stage.cssW;
    const noticeY = hud.taskCard.offsetTop + hud.taskCard.offsetHeight + 6;
    const consoleY = hud.console.offsetHeight ? hud.console.offsetTop - 14 : hud.pins.clientHeight - 10;
    const dock = slug === 'balance' || slug === 'pf';
    const cols = slug === 'pf' ? 5 : 4;
    const cell = (w - 16) / cols;
    const rows = [];
    const gap = 5;
    let bottom = consoleY - (dock ? (slug === 'pf' ? 49 : 94) : 0);
    const items = [];
    for (const tag of hud.tags) {
      const el = tag.el;
      if (el.style.visibility === 'hidden' || el.style.display === 'none' || !el.offsetWidth) continue;
      const pos = stage.project(tag.pos);
      const item = { tag, pos, width: el.offsetWidth, height: el.offsetHeight,
        docked: dock && el.matches('.sw.click') };
      // 密集实验将同类操作放在底部，留出沙盘读图空间。
      if ((slug === 'nr' && el.matches('[data-testid^="type-"]')) ||
          (slug === 'n1' && el.matches('.click')) ||
          (['ed', 'freq', 'uhv', 'sc'].includes(slug) && el.classList.contains('click') && el.querySelector('[data-d]'))) {
        let row = rows.at(-1);
        if (!row || row.width + gap + item.width > w - 12 ||
            (slug === 'n1' && row.items.length === 2)) {
          row = { items: [], width: 0, height: 0 };
          rows.push(row);
        }
        row.width += (row.items.length ? gap : 0) + item.width;
        row.height = Math.max(row.height, item.height);
        row.items.push(item);
      } else items.push(item);
    }
    if (slug === 'n1' && rows.length > 5) {
      // 窄屏上将一条现有线路和一条候选线路并排。
      const lines = rows.flatMap(row => row.items);
      rows.length = 0;
      const split = Math.ceil(lines.length / 2);
      for (let i = 0; i < split; i++) {
        const pair = [lines[i],lines[i + split]].filter(Boolean);
        rows.push({ items: pair, width: pair.reduce((n, t) => n + t.width + gap, -gap),
          height: Math.max(...pair.map(t => t.height)) });
      }
    }
    const toastBottom = noticeY + (hud.toastEl.classList.contains('show') ? hud.toastEl.offsetHeight + 4 : 0);
    const rowHeight = rows.reduce((n, row) => n + row.height + gap, 0);
    if (bottom - rowHeight > noticeY + 95 && rows.every(row => row.width <= w - 8)) {
      bottom -= rowHeight;
      let y = bottom + gap;
      for (const row of rows) {
        let x = Math.round((w - row.width) / 2);
        for (const item of row.items) {
          item.tag.at = [x, y];
          item.tag.el.style.transform = `translate(${x}px,${y}px)`;
          x += item.width + gap;
        }
        y += row.height + gap;
      }
    } else {
      for (const row of rows) items.push(...row.items);
    }
    const top = Math.min(toastBottom, bottom - 60);
    const boxes = [];
    let slot = 0;
    const clamp = (n, lo, hi) => Math.max(lo, Math.min(hi, n));
    hud.el.style.setProperty('--notice-y', noticeY + 'px');
    for (const {tag, pos, width, height, docked} of items) {
      let x, y;
      if (docked) {
        x = 8 + (slot % cols + 0.5) * cell - width / 2;
        y = bottom + 3 + Math.floor(slot / cols) * 45;
        slot++;
      } else {
        // 从距设备最近的位置起，尝试上下左右让位，给标签保留间隙。
        const originX = clamp(pos.x - width / 2, 6, w - width - 6);
        const originY = clamp(pos.y - height - 12, top, bottom - height);
        const xs = [originX], ys = [originY];
        for (const box of boxes) {
          xs.push(box.x - width - 4, box.right + 4);
          ys.push(box.y - height - 4, box.bottom + 4);
        }
        let best = Infinity;
        x = originX;
        y = originY;
        for (const left of xs) {
          if (left < 5 || left + width > w - 5) continue;
          for (const upper of ys) {
            if (upper < top || upper + height > bottom) continue;
            const score = 1.4 * (left - originX) ** 2 + (upper - originY) ** 2;
            if (score >= best) continue;
            if (boxes.some(b => left < b.right + 3 && left + width > b.x - 3 &&
                upper < b.bottom + 3 && upper + height > b.y - 3)) continue;
            best = score;
            x = left;
            y = upper;
          }
        }
        boxes.push({ x, y, right: x + width, bottom: y + height });
      }
      tag.at = [Math.round(x), Math.round(y)];
      tag.el.style.transform = `translate(${tag.at[0]}px,${tag.at[1]}px)`;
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
      installPortraitLayout(window.__lab);
      return;
    }
    if (poll++ < 300) {
      window.setTimeout(initUx, 100);
    }
  }

  document.addEventListener('grid-unlocked', initUx, { once: true });

  window.__gridSfx = {
    play: playSfx,
    isMuted,
    cues: Object.keys(SFX_VOLUMES),
  };
})();
