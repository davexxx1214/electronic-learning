/**
 * 桌上电网登录。标签页仅记录是否需要恢复会话，实际权限由服务器判断。
 * 验证完成之前不加载沙盘，长时间停留在登录页也不会错过工具栏初始化。
 */
(() => {
  const TAB = 'tabletop-grid-session-v2';
  const USERNAME_KEY = 'tabletop-grid-remembered-username';
  const endpoint = '/api/grid-session';
  const root = document.documentElement;
  root.classList.add('auth-locked');
  let unlocked = false;

  function rememberSession(active) {
    try {
      if (active) sessionStorage.setItem(TAB, '1');
      else sessionStorage.removeItem(TAB);
    } catch {}
  }

  function saveUsername(value) {
    try {
      if (value) localStorage.setItem(USERNAME_KEY, value);
      else localStorage.removeItem(USERNAME_KEY);
    } catch {}
  }

  function request(method, credentials) {
    return fetch(endpoint, {
      method,
      credentials: 'same-origin',
      cache: 'no-store',
      headers: { 'Content-Type': 'application/json' },
      body: credentials ? JSON.stringify(credentials) : undefined,
    });
  }

  async function start(response) {
    // 长期开着的沙盘也按服务器返回的剩余时间重新验证，刷新不会延长会话。
    const remaining = Number(response.headers.get('X-Session-Remaining'));
    if (remaining > 0) window.setTimeout(() => location.reload(), remaining * 1000);
    const entry = document.querySelector('meta[name="grid-entry"]').content;
    await import(new URL(entry, document.baseURI).href);
    unlocked = true;
    rememberSession(true);
    root.classList.remove('auth-locked');
    document.dispatchEvent(new Event('grid-unlocked'));
    let tries = 0;
    function poll() {
      if (!mountLogoutButton() && tries++ < 300) window.setTimeout(poll, 100);
    }
    poll();
  }

  async function logout() {
    unlocked = false;
    rememberSession(false);
    root.classList.add('auth-locked');
    try {
      await request('DELETE');
    } finally {
      location.reload();
    }
  }

  function showLoginOverlay() {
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

          <label class="auth-remember">
            <input type="checkbox" id="auth-remember" data-testid="auth-remember" />
            记住用户名
          </label>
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
    const rememberUser = overlay.querySelector('#auth-remember');
    try {
      userInput.value = localStorage.getItem(USERNAME_KEY) || '';
      rememberUser.checked = Boolean(userInput.value);
    } catch {}
    rememberUser.addEventListener('change', () => {
      if (!rememberUser.checked) saveUsername('');
    });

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

    const submit = form.querySelector('.auth-submit');
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (submit.disabled) return;
      clearErr();
      const username = userInput.value.trim();
      const password = passInput.value;
      if (!username || !password) {
        errEl.textContent = '请输入用户名和密码';
        return;
      }
      submit.disabled = true;
      submit.textContent = '正在登录…';
      try {
        const response = await request('POST', { username, password });
        if (response.status === 401) {
          errEl.textContent = '用户名或密码错误，请重新输入';
          card.classList.remove('auth-shake');
          void card.offsetWidth;
          card.classList.add('auth-shake');
          passInput.select();
          passInput.focus();
          return;
        }
        if (response.status !== 204) throw new Error();
        saveUsername(rememberUser.checked ? username : '');
        passInput.value = '';
        await start(response);
        overlay.classList.add('auth-leaving');
        window.setTimeout(() => overlay.remove(), 340);
      } catch {
        errEl.textContent = '登录服务暂不可用，请稍后刷新重试';
      } finally {
        submit.disabled = false;
        submit.textContent = '登 录';
      }
    });

    document.body.appendChild(overlay);
    if (matchMedia('(pointer: fine)').matches) (userInput.value ? passInput : userInput).focus();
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
      void logout();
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

  async function initAuth() {
    try { localStorage.removeItem('tabletop-grid-auth-v1'); } catch {}
    try {
      if (sessionStorage.getItem(TAB)) {
        const response = await request('GET');
        if (response.status === 204) {
          await start(response);
          return;
        }
      }
    } catch {}
    rememberSession(false);
    showLoginOverlay();
  }

  window.__gridAuth = { isLoggedIn: () => unlocked, logout };
  document.addEventListener('DOMContentLoaded', initAuth, { once: true });
})();
