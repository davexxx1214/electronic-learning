/**
 * 桌上电网 · 前端登录门禁模块
 * 凭证由 Vite 在开发/构建阶段从 .env 注入至 window.__GRID_AUTH_CONFIG__，不在源码中硬编码
 * - 未登录时在首屏即锁定 HUD 并弹出全屏磨砂登录卡片，防止内容闪现
 * - 登录成功后写入 localStorage，跨 14 个实验路由免重复登录
 * - 在顶栏右侧提供「退出登录」按钮（手机端自动收纳进「更多 ⋯」菜单）
 */
(() => {
  const AUTH_KEY = 'tabletop-grid-auth-v1';
  const cfg = window.__GRID_AUTH_CONFIG__ || {};
  const VALID_USER = typeof cfg.username === 'string' ? cfg.username : '';
  const VALID_PASS = typeof cfg.password === 'string' ? cfg.password : '';

  function isLoggedIn() {
    try {
      return localStorage.getItem(AUTH_KEY) === '1';
    } catch {
      return false;
    }
  }

  function setLoggedIn(flag) {
    try {
      if (flag) localStorage.setItem(AUTH_KEY, '1');
      else localStorage.removeItem(AUTH_KEY);
    } catch {}
  }

  // 若未登录，首屏同步加上 auth-locked 类，彻底防止闪屏
  if (!isLoggedIn()) {
    document.documentElement.classList.add('auth-locked');
  }

  let overlayEl = null;

  function showLoginOverlay() {
    document.documentElement.classList.add('auth-locked');
    if (overlayEl && document.body.contains(overlayEl)) {
      overlayEl.classList.remove('auth-leaving');
      const userInput = overlayEl.querySelector('#auth-username');
      if (userInput) userInput.focus();
      return;
    }

    const overlay = document.createElement('div');
    overlay.className = 'auth-overlay';
    overlay.dataset.testid = 'auth-overlay';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-label', '登录桌上电网');

    overlay.innerHTML = `
      <div class="auth-card" data-testid="auth-card">
        <div class="auth-brand">
          <div class="auth-logo" aria-hidden="true">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor">
              <path d="M13 2 4 14h6l-1 8 9-12h-6l1-8z"/>
            </svg>
          </div>
          <h1 class="auth-title">桌上电网</h1>
          <p class="auth-sub">电力系统分析互动实验台</p>
        </div>

        <form class="auth-form" novalidate>
          <div class="auth-field">
            <label class="auth-label" for="auth-username">用户名</label>
            <div class="auth-input-wrap">
              <input
                id="auth-username"
                name="username"
                type="text"
                class="auth-input"
                autocomplete="username"
                placeholder="请输入用户名"
                required
              />
            </div>
          </div>

          <div class="auth-field">
            <label class="auth-label" for="auth-password">密码</label>
            <div class="auth-input-wrap">
              <input
                id="auth-password"
                name="password"
                type="password"
                class="auth-input auth-input-pwd"
                autocomplete="current-password"
                placeholder="请输入密码"
                required
              />
              <button type="button" class="auth-eye" aria-label="显示或隐藏密码" tabindex="-1">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/>
                  <circle cx="12" cy="12" r="3"/>
                </svg>
              </button>
            </div>
          </div>

          <p class="auth-error" role="alert" aria-live="polite" data-testid="auth-error"></p>

          <button type="submit" class="auth-submit" data-testid="auth-submit">登 录</button>
        </form>

        <div class="auth-foot">请使用授权账号登录进入 3D 互动实验沙盘</div>
      </div>
    `;

    const card = overlay.querySelector('.auth-card');
    const form = overlay.querySelector('.auth-form');
    const userInput = overlay.querySelector('#auth-username');
    const passInput = overlay.querySelector('#auth-password');
    const eyeBtn = overlay.querySelector('.auth-eye');
    const errEl = overlay.querySelector('.auth-error');

    eyeBtn.addEventListener('click', () => {
      const nextType = passInput.type === 'password' ? 'text' : 'password';
      passInput.type = nextType;
      passInput.focus();
    });

    const clearErr = () => {
      if (errEl.textContent) errEl.textContent = '';
    };
    userInput.addEventListener('input', clearErr);
    passInput.addEventListener('input', clearErr);

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const u = userInput.value.trim();
      const p = passInput.value.trim();

      if (!VALID_USER || !VALID_PASS) {
        window.__gridSfx?.play?.('close');
        errEl.textContent = '未配置登录凭证，请检查 .env 配置';
        return;
      }

      if (u === VALID_USER && p === VALID_PASS) {
        setLoggedIn(true);
        window.__gridSfx?.play?.('open');
        document.documentElement.classList.remove('auth-locked');
        overlay.classList.add('auth-leaving');
        window.setTimeout(() => {
          overlay.remove();
          overlayEl = null;
        }, 340);
      } else {
        window.__gridSfx?.play?.('close');
        errEl.textContent = '用户名或密码错误，请重新输入';
        card.classList.remove('auth-shake');
        void card.offsetWidth;
        card.classList.add('auth-shake');
        passInput.select();
        passInput.focus();
      }
    });

    document.body.appendChild(overlay);
    overlayEl = overlay;
    window.setTimeout(() => userInput.focus(), 60);
  }

  /** 在顶栏右侧挂载「退出登录」按钮（手机端自动随低频按钮收进「更多 ⋯」菜单） */
  function mountLogoutButton() {
    const topbar = document.querySelector('#hud .topbar');
    if (!topbar) return false;
    const rightGroup = topbar.lastElementChild;
    if (!rightGroup) return false;
    if (rightGroup.querySelector('[data-testid="logout-btn"]')) return true;

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'ibtn mob-collapsed-btn';
    btn.setAttribute('aria-label', '退出登录');
    btn.dataset.testid = 'logout-btn';
    btn.innerHTML =
      '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>' +
      '<polyline points="16 17 21 12 16 7"/>' +
      '<line x1="21" y1="12" x2="9" y2="12"/>' +
      '</svg>';

    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      setLoggedIn(false);
      showLoginOverlay();
    });

    // 插在「更多」按钮之前，避免破坏手机端最右侧「更多 ⋯」位置
    const moreWrap = rightGroup.querySelector('.mob-more-wrap');
    if (moreWrap) {
      rightGroup.insertBefore(btn, moreWrap);
    } else {
      rightGroup.appendChild(btn);
    }
    return true;
  }

  function initAuth() {
    if (!isLoggedIn()) {
      showLoginOverlay();
    }
    let tries = 0;
    const poll = () => {
      if (mountLogoutButton()) return;
      if (tries++ < 300) window.setTimeout(poll, 100);
    };
    poll();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAuth, { once: true });
  } else {
    initAuth();
  }

  window.__gridAuth = {
    isLoggedIn,
    logout: () => {
      setLoggedIn(false);
      showLoginOverlay();
    },
  };
})();
