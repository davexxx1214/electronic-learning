/**
 * 四季沙盘。复用主场景的 Three.js 类型、渲染循环和昼夜变化。
 * 只处理地表、水体、树冠和指定屋面，避开仪表、线路和设备的语义色。
 */
(() => {
  const STORAGE_KEY = 'tabletop-grid-theme';
  const SEASONS = [
    {
      id: 'spring', name: '春日', desc: '樱花初绽', themeColor: '#242b23',
      icon: '<path d="M12 6C8-2 1 6 6 10c-9 1-4 11 2 7 0 8 9 8 9 0 6 4 10-6 1-7 5-6-3-11-6-4Z"/><circle cx="12" cy="12" r="2.2"/>',
      sky: ['#f5bac2', '#ffefd4', '#b4bd93', '#77a576', '#49785d', '#ffd3d8', '#ea8ea2'],
      leaves: [0xf699ae, 0xffc4cf, 0xed829e, 0xffd9d8, 0x8aba47, 0x5d993e, 0xa3c65c, 0x77a83c],
      pines: [0x2e6746, 0x47845b, 0x315f40], water: [0x419b9b, 0x205b68],
      light: 0xfff3e8, shade: 0xd5edff, backdrop: [0x273a38, 0xf2c9af],
      drift: [0xffb2c0, 0xffe2ea, 0xff91aa], count: 1250,
    },
    {
      id: 'summer', name: '盛夏', desc: '绿荫晴川', themeColor: '#122f2d',
      icon: '<circle cx="12" cy="12" r="4.5"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2"/>',
      sky: ['#56b6dc', '#fff5c3', '#77ac91', '#60a54f', '#23674c', '#8dc649', '#288357'],
      leaves: [0x21683d, 0x498f34, 0x267f4d, 0x71a839, 0x357d32, 0x559b4c],
      pines: [0x144535, 0x226149, 0x214f38], water: [0x1689b0, 0x125272],
      light: 0xfffae8, shade: 0xa8ddff, backdrop: [0x0f333b, 0x9adbd6],
      count: 0,
    },
    {
      id: 'autumn', name: '金秋', desc: '层林尽染', themeColor: '#322117',
      icon: '<path d="M5 18C0 8 11 6 20 3c0 9-1 20-13 16M3 22l13-13m-6 6v-4m3 1h3"/>',
      sky: ['#eda05e', '#ffebae', '#cc9161', '#d9843c', '#944635', '#ffb634', '#d04a25'],
      leaves: [0xcc3920, 0xef7025, 0xae2819, 0xf7ac28, 0xe7501a, 0xffca4a, 0xb55821],
      pines: [0x404e31, 0x4b632e, 0x657237], water: [0x407f91, 0x1e4857],
      light: 0xffdaa4, shade: 0xffdfc3, backdrop: [0x36221d, 0xf3a057],
      drift: [0xffb236, 0xe74712, 0xf58721], count: 1050,
    },
    {
      id: 'winter', name: '冬雪', desc: '银装素裹', themeColor: '#172838',
      icon: '<path d="M12 1v22m-3-20 3 3 3-3M9 21l3-3 3 3M2.5 6.5l19 11m-19 0 19-11M3 10l4-1-1-4m12 14-1-4 4-1M6 19l1-4-4-1M21 10l-4-1 1-4"/>',
      sky: ['#7ca1c8', '#f7f4ed', '#98b4c9', '#d3e5f4', '#f3f8ff', '#f5fbff', '#8fb2cd'],
      leaves: [0x405369, 0x506779, 0x384e5d, 0x5a6873],
      pines: [0x193b41, 0x20464c, 0x2b5056], water: [0x5891ad, 0x2a556e],
      light: 0xf0f7ff, shade: 0xaccfff, backdrop: [0x16263e, 0xb0cfe8],
      drift: [0xffffff, 0xeaf6ff, 0xffffff], count: 6200,
    },
  ];
  const find = id => SEASONS.find(s => s.id === id);
  function initialSeason() {
    const requested = find(new URLSearchParams(location.search).get('theme'));
    if (requested) return requested;
    try {
      const saved = find(localStorage.getItem(STORAGE_KEY));
      if (saved) return saved;
    } catch {}
    return SEASONS[0];
  }

  let current = initialSeason();
  const showcaseURL = new URL('showcase/index.js', document.currentScript.src).href;
  let showcase;
  let scene;
  let trigger;
  let menu;

  // 地表顶点是线性 RGB。用原始草色的亮度保留草甸、农田、河岸的纹理。
  function terrainPainter(ground) {
    const { color, normal } = ground.geometry.attributes;
    const base = color.array.slice();
    return id => {
      const warm = id === 'autumn';
      const spring = id === 'spring';
      const dst = color.array;
      for (let i = 0; i < base.length; i += 3) {
        const r = base[i], g = base[i + 1], b = base[i + 2];
        if (id === 'winter') {
          // 陡峭崖壁少积雪，地表的明暗起伏在雪下依然可见。
          const up = Math.max(0, normal.array[i + 1]);
          const frost = Math.min(0.69, 0.38 + g * 1.3) * up * up;
          dst[i] = frost * 0.73 + r * 0.18;
          dst[i + 1] = frost * 0.87 + g * 0.18;
          dst[i + 2] = frost * 1.04 + b * 0.18;
        } else {
          const grass = Math.max(0, Math.min(1, (g - r) * 38, (g - b) * 22));
          const baseWeight = 1 - grass;
          dst[i] = baseWeight * r + grass * (warm ? g * 2.25 : r * (spring ? 1.72 : 0.77));
          dst[i + 1] = g * (baseWeight + grass * (warm ? 1.33 : spring ? 2.15 : 1.55));
          dst[i + 2] = b * (baseWeight + grass * (spring ? 1.95 : 1.45));
        }
      }
      color.needsUpdate = true;
    };
  }

  // 屋面和设备共用合批网格。按建模色和法线筛选，避免覆盖母线、釉砖立面与窗户。
  function roofPainter(mesh) {
    const { normal, color } = mesh.geometry.attributes;
    const roofs = new Set([0xa35d47, 0x9c5440, 0x5e6a72, 0xc0985a, 0x8a4f3e,
      0x8e8a80, 0x8fa0a8, 0x7f8c93, 0xb7674c]);
    const sample = mesh.material.color.clone();
    const faces = [];
    for (let i = 0; i < color.count; i += 3) {
      if (normal.getY(i) < 0.4) continue;
      // 合批器在 Three.js 读入 sRGB 后还做过一次线性转换。
      const hex = sample.fromBufferAttribute(color, i).convertLinearToSRGB().getHex();
      if (roofs.has(hex)) faces.push(i);
    }
    const base = color.array.slice();
    return snowy => {
      for (const i of faces) {
        for (let j = i; j < i + 3; j++) {
          if (snowy) color.setXYZ(j, 0.83, 0.91, 1);
          else color.setXYZ(j, base[j * 3], base[j * 3 + 1], base[j * 3 + 2]);
        }
      }
      color.needsUpdate = true;
    };
  }

  function treePainter(mesh, pine) {
    // 树干和叶冠共用几何体，单独克隆材质，保留原场景的实例化和阴影。
    const material = mesh.material.clone();
    mesh.material = material;
    const snow = { value: 0 };
    material.customProgramCacheKey = () => 'season-tree-' + pine;
    material.onBeforeCompile = shader => {
      shader.uniforms.uSnow = snow;
      shader.vertexShader = 'varying vec2 vCrown;\n' + shader.vertexShader.replace(
        '#include <color_vertex>', `#include <color_vertex>
          vCrown = vec2(position.y, normal.y);
          if (color.r < 0.5) {
            vColor.rgb = vec3(0.065, 0.032, 0.014);
            vCrown.y = -2.0;
          }`);
      shader.fragmentShader = 'varying vec2 vCrown; uniform float uSnow;\n' +
        shader.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>
          float cap = ${pine
            ? 'smoothstep(0.08, 0.26, vCrown.y) * max(smoothstep(1.69, 1.79, vCrown.x), smoothstep(0.2, 0.33, mod(vCrown.x - 0.35, 0.55)))'
            : 'smoothstep(0.14, 0.55, vCrown.y + (vCrown.x - 1.0) * 0.4)'};
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.86, 0.94, 1.0), cap * uSnow);`);
    };
    return season => {
      snow.value = Number(season.id === 'winter');
      const palette = pine ? season.pines : season.leaves;
      const tint = material.color.clone();
      // 同一棵树在不同画质下颜色一致，包括低画质暂时隐藏的实例。
      for (let i = 0; i < mesh.instanceColor.count; i++) {
        const seed = Math.imul(i + 1, 2654435761) >>> 0;
        tint.setHex(palette[seed % palette.length]).multiplyScalar(0.73 + 0.34 * (seed / 4294967296));
        mesh.setColorAt(i, tint);
      }
      mesh.instanceColor.needsUpdate = true;
    };
  }
  // 每片花瓣、落叶或雪花只需两个三角形。实例矩阵存放起点、大小，
  // 风摆、翻转和下落由 GPU 按场景时间计算，不逐帧上传几千组矩阵。
  function makeWeather({ world, stage }) {
    const InstancedMesh = world.steam.mesh.constructor;
    const ground = world.terrain.ground.geometry;
    const BufferGeometry = ground.constructor;
    const Position = ground.attributes.position.constructor;
    const ShaderMaterial = stage.backdrop.material.constructor;
    const quad = new BufferGeometry();
    quad.setAttribute('position', new Position(new Float32Array([
      -1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0,
    ]), 3));
    quad.setIndex([0, 1, 2, 0, 2, 3]);
    const uniforms = { uTime: { value: 0 }, uWinter: { value: false } };
    const material = new ShaderMaterial({
      uniforms, depthWrite: false, transparent: true,
      vertexShader: `
        uniform float uTime;
        uniform bool uWinter;
        varying vec2 vUV;
        varying vec3 vTint;
        void main() {
          vec3 center = instanceMatrix[3].xyz;
          float seed = fract(dot(center.xz, vec2(0.157, 0.773)));
          float t = uTime * (0.7 + 0.6 * fract(seed * 31.7));
          float age = fract(seed + t * (uWinter ? 0.093 : 0.115));
          float sway = t * (uWinter ? 1.1 : 2.2) + seed * 60.0;
          center.x += (age - 0.5) * 3.0 + sin(sway) * 0.5;
          center.z += cos(sway * 0.7) * 0.65;
          center.y += (1.0 - age) * (uWinter ? 23.0 : 12.0);
          vec4 eye = modelViewMatrix * vec4(center, 1.0);
          vec2 p = position.xy;
          if (!uWinter) {
            p *= vec2(1.65, 0.28 + 0.55 * abs(sin(sway * 0.7)));
            float c = cos(sway), s = sin(sway);
            p = mat2(c, s, -s, c) * p;
          }
          float fade = min(1.0, min(age * 9.0, (1.0 - age) * 14.0));
          eye.xy += p * instanceMatrix[0].x * fade;
          gl_Position = projectionMatrix * eye;
          vUV = position.xy;
          vTint = instanceColor;
        }`,
      fragmentShader: `
        varying vec2 vUV;
        varying vec3 vTint;
        void main() {
          float alpha = 1.0 - smoothstep(0.42, 1.0, dot(vUV, vUV));
          gl_FragColor = vec4(vTint, alpha * 0.92);
        }`,
    });
    const maxCount = Math.max(...SEASONS.map(s => s.count));
    const particles = new InstancedMesh(quad, material, maxCount);
    particles.name = 'season-weather';
    particles.frustumCulled = false;
    particles.visible = false;
    const dummy = world.steam.dummy.clone();
    dummy.rotation.set(0, 0, 0);
    for (let i = 0; i < maxCount; i++) {
      const x = Math.random() * 236 - 118, z = Math.random() * 146 - 73;
      dummy.position.set(x, Math.max(0, world.ground(x, z)), z);
      dummy.scale.setScalar(0.075 + Math.random() * 0.135);
      dummy.updateMatrix();
      particles.setMatrixAt(i, dummy.matrix);
    }
    world.root.add(particles);
    const tint = stage.key.color.clone();
    return {
      set(season) {
        uniforms.uWinter.value = season.id === 'winter';
        for (let i = 0; i < season.count; i++) {
          particles.setColorAt(i, tint.setHex(season.drift[i % season.drift.length]));
        }
        if (particles.instanceColor) particles.instanceColor.needsUpdate = true;
      },
      update() {
        particles.visible = current.count > 0 && !stage.reducedMotion;
        particles.count = stage.tier === 'low' ? Math.ceil(current.count * 0.55) : current.count;
        uniforms.uTime.value = stage.time;
      },
    };
  }

  function bindScene(lab) {
    const { world, stage } = lab;
    const terrain = terrainPainter(world.terrain.ground);
    const water = new Set(world.terrain.group.children[4].children.map(m => m.material));
    const trees = [], roofs = [];
    for (const node of world.root.children) {
      // 主建筑网格为直接挂载的非索引合批网格，排除独立开关场和车流。
      if (node.isMesh && !node.isInstancedMesh && node !== world.yardRest &&
          node.material.vertexColors && !node.geometry.index) roofs.push(roofPainter(node));
      const [pines, deciduous] = node.children;
      if (node.children.length === 2 && pines.instanceColor && deciduous.instanceColor) {
        trees.push(treePainter(pines, true), treePainter(deciduous, false));
      }
    }
    const weather = makeWeather(lab);
    const applyMood = stage.applyMood.bind(stage);
    const light = stage.key.color.clone(), shade = stage.fill.color.clone();
    stage.applyMood = dt => {
      applyMood(dt);
      // 在原有时段光照上混合，让夜间实验仍能自然变暗。
      stage.key.color.lerp(light, 0.72 * (1 - stage.night));
      stage.fill.color.lerp(shade, 0.55 * (1 - stage.night));
      stage.fill.intensity *= 1.18;
      if (current.id === 'winter') stage.post.gradeMat.uniforms.uBloom.value *= 0.32;
      weather.update();
    };
    return season => {
      const snowy = season.id === 'winter';
      terrain(season.id);
      for (const paint of trees) paint(season);
      for (const paint of roofs) paint(snowy);
      for (const mat of water) {
        mat.color.setHex(season.water[mat.side === 2 ? 1 : 0]);
        mat.roughness = snowy ? 0.36 : 0.17;
      }
      const bg = stage.backdrop.material.uniforms;
      bg.uDeep.value.setHex(season.backdrop[0]);
      bg.uWarm.value.setHex(season.backdrop[1]);
      light.setHex(season.light);
      shade.setHex(season.shade);
      weather.set(season);
      stage.applyMood(0);
    };
  }

  function icon(season) {
    return `<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${season.icon}</svg>`;
  }

  // 同一条河与铁塔作为四张缩略图的参照物。
  function landscape({ id, sky }) {
    const [top, horizon, ridge, hill, meadow, crown, shadow] = sky;
    const snow = id === 'winter';
    const tree = (x, y, scale, fill) => `<g transform="translate(${x} ${y}) scale(${scale})">
      <path stroke="#503c32" stroke-width="2.5" d="M0 0v-16"/>
      <path fill="${shadow}" d="M-13-11a13 13 0 1 1 26 0Q0-1-13-11"/>
      <path fill="${fill}" d="M-13-13a13 13 0 0 1 26-2Q7-7 2-11Q-4-6-13-13"/>
    </g>`;
    return `<svg class="season-scene" viewBox="0 0 150 78" aria-hidden="true">
      <defs><linearGradient id="sky-${id}" x2="0" y2="1"><stop stop-color="${top}"/>
        <stop offset="1" stop-color="${horizon}"/></linearGradient></defs>
      <path fill="url(#sky-${id})" d="M0 0h150v50H0z"/>
      <circle cx="106" cy="23" r="11" fill="#fff7d5"/>
      <path fill="${ridge}" d="M0 35 20 25 46 40 84 20 123 40 150 27V60H0Z"/>
      <path fill="${hill}" d="M0 37Q30 31 72 46Q102 33 150 38V78H0Z"/>
      <path fill="${meadow}" d="M0 39Q55 56 93 47T150 46V78H0Z"/>
      <path fill="${snow ? '#77a4c8' : '#84c9cc'}" d="M80 46Q107 50 76 55T93 64Q126 71 94 78H59Q101 70 69 65T70 54Q99 50 80 46"/>
      <g fill="none" stroke="#32434a" stroke-width="1.25" stroke-linejoin="round">
        <path d="M36 54 44 13 52 54 39 39 48 30 41 22 46 22 40 30 49 39 36 54M32 22h24l-12-6zM29 31h30l-15-6z"/>
        <path stroke-width=".85" d="M-2 17Q13 30 32 22M-2 28Q10 38 29 31M56 22Q110 44 156 11M59 31Q102 51 156 21"/>
      </g>
      ${tree(15, 63, 1.15, crown)}${tree(31, 68, 0.8, shadow)}
      ${tree(138, 57, 1.24, shadow)}${tree(119, 66, 1.15, crown)}${tree(144, 73, 0.96, crown)}
      ${snow ? '<path fill="#fff" stroke="#fff" stroke-width="2.8" stroke-linecap="round" d="M15 12h0m47 4h0m12 21h0m45-27h0m9 20h0M51 62h0m79-15h0M26 41h0"/>' : ''}
    </svg>`;
  }
  function setSeason(season, persist = true) {
    current = season;
    document.documentElement.dataset.theme = season.id;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', season.themeColor);
    if (persist) {
      try { localStorage.setItem(STORAGE_KEY, season.id); } catch {}
    }
    if (trigger) {
      trigger.innerHTML = icon(season);
      trigger.setAttribute('aria-label', `切换季节，当前为${season.name}`);
      for (const btn of menu.querySelectorAll('.theme-option')) {
        const active = btn.dataset.themeId === season.id;
        btn.setAttribute('aria-checked', String(active));
        btn.tabIndex = active ? 0 : -1;
      }
    }
    scene?.(season);
    showcase?.setSeason(season.id);
  }

  function mountSwitcher(group) {
    const wrap = document.createElement('div');
    wrap.className = 'theme-switcher-wrap';
    wrap.innerHTML = `<button type="button" class="ibtn" aria-haspopup="menu" aria-expanded="false"
        aria-controls="season-menu" data-testid="theme-btn"></button>
      <div class="theme-popover" id="season-menu" role="menu" aria-label="沙盘四季" data-testid="theme-menu" hidden>
        <div class="theme-popover-head" aria-hidden="true">沙盘四季</div>
        ${SEASONS.map(s => `<button type="button" class="theme-option" role="menuitemradio"
          data-theme-id="${s.id}" data-testid="theme-opt-${s.id}">
          ${landscape(s)}
          <span class="season-caption"><strong>${s.name}</strong>${s.desc}</span>
          <svg class="theme-check" width="18" height="18" viewBox="0 0 20 20" aria-hidden="true">
            <circle cx="10" cy="10" r="10" fill="var(--panel-solid)"/>
            <path d="m5 10 3.5 3.5 6.5-7" fill="none" stroke="currentColor" stroke-width="2"/>
          </svg></button>`).join('')}
      </div>`;
    trigger = wrap.querySelector('button');
    menu = wrap.querySelector('.theme-popover');
    const options = [...menu.querySelectorAll('.theme-option')];
    const settings = group.querySelector('[data-testid="settings"],[aria-label*="设置"]');
    group.insertBefore(wrap, settings || group.firstChild);

    function toggle(open, restore = false) {
      menu.hidden = !open;
      trigger.classList.toggle('on', open);
      trigger.setAttribute('aria-expanded', String(open));
      if (open) {
        menu.style.right = '0px';
        const left = wrap.getBoundingClientRect().right - menu.offsetWidth;
        if (left < 10) menu.style.right = (left - 10) + 'px';
        menu.querySelector('[aria-checked="true"]').focus({ preventScroll: true });
      } else if (restore) trigger.focus({ preventScroll: true });
    }
    trigger.addEventListener('click', () => toggle(menu.hidden));
    trigger.addEventListener('contextmenu', e => {
      e.preventDefault();
      toggle(menu.hidden);
    });
    options.forEach((button, i) => button.addEventListener('click', () => {
      setSeason(SEASONS[i]);
      toggle(false, true);
    }));
    wrap.addEventListener('keydown', e => {
      const i = options.indexOf(e.target);
      const step = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -2, ArrowDown: 2 }[e.key];
      if (e.key === 'Escape' && !menu.hidden) toggle(false, true);
      else if (step && menu.hidden) toggle(true);
      else if (step && i >= 0) options[(i + step + 4) % 4].focus();
      else return;
      e.stopPropagation();
      e.preventDefault();
    });
    const closeOutside = e => {
      if (!menu.hidden && !wrap.contains(e.target)) toggle(false);
    };
    document.addEventListener('pointerdown', closeOutside, true);
    document.addEventListener('focusin', closeOutside);
    window.addEventListener('resize', () => toggle(false));
  }

  let attempts = 0;
  function init() {
    const group = document.querySelector('#hud .topbar .top-right');
    if (!window.__lab?.world || !group) {
      if (++attempts < 300) window.setTimeout(init, 100);
      return;
    }
    mountSwitcher(group);
    scene = bindScene(window.__lab);
    setSeason(current, false);
    const query = new URLSearchParams(location.search);
    if (query.get('showcase') !== '0') {
      import(showcaseURL).then(({ install }) => {
        showcase = install(window.__lab);
        showcase.setSeason(current.id);
        if (query.has('tour') && query.has('shot')) {
          import(new URL('tour.js', showcaseURL).href).then(({ tour }) => {
            tour(window.__lab, showcase, query.get('tour'));
          }).catch(error => console.warn('样板区对照工具未加载', error));
        }
      }).catch(error => console.warn('样板区未加载，保留原沙盘', error));
    }
  }

  setSeason(current, false);
  window.__gridTheme = {
    list: () => SEASONS.map(({ id, name, desc }) => ({ id, name, desc })),
    get: () => current.id,
    set: id => setSeason(find(id) || SEASONS[0]),
    cycle: () => setSeason(SEASONS[(SEASONS.indexOf(current) + 1) % SEASONS.length]),
  };
  document.addEventListener('grid-unlocked', init, { once: true });
})();
