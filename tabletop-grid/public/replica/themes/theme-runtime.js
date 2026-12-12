/**
 * 桌上电网 · 档位 B 多主题换肤运行时（2D UI + 3D 沙盘灯光/背景/环境材质）
 *
 * 设计原则：
 * 1. 零侵入原版打包资源（不改动 public/replica/assets/ 下任何文件）。
 * 2. 严格锁定教学核心：不修改任何数学模型、实验逻辑、原理解释、3D 仪表（lab-*）、
 *    输电线带电着色器、开关红绿灯、三相母线与机组转子。
 * 3. 只对环境角色（地形、剖面土层、底座、桌面、水体、建筑与植被、灯光与背景球）
 *    做可逆的材质与色板映射，切换回「经典微缩」可 100% 无损还原。
 */
(() => {
  const STORAGE_KEY = 'tabletop-grid-theme';
  const VALID_IDS = ['classic', 'scada', 'classroom', 'clay', 'blueprint'];

  /** 5 套主题定义（声明式 Theme Schema） */
  const THEMES = [
    {
      id: 'classic',
      name: '经典微缩',
      desc: '复古黄铜与暖木桌面沙盘',
      swatch: ['#2c231b', '#c9a24a'],
      themeColor: '#0d0b09',
      scene: null, // null 表示 100% 还原原版状态
    },
    {
      id: 'scada',
      name: '电网调度',
      desc: 'SCADA 深蓝控制室与夜景沙盘',
      swatch: ['#0c1726', '#38bdf8'],
      themeColor: '#070d16',
      scene: {
        backdrop: { deep: 0x050c18, warm: 0x102a4c, glow: 0.72 },
        key: { color: 0x8cc8ff, intensity: 1.45 },
        fill: { color: 0x4b7cb8, ground: 0x0a1626, intensity: 0.72 },
        rim: { color: 0x38bdf8, intensity: 0.95 },
        envIntensity: 0.24,
        grade: { exposure: 1.08, tint: [0.92, 0.99, 1.1], bloom: 0.72 },
        water: { color: 0x0d2d4a, deep: 0x071b30, roughness: 0.14, metalness: 0.25 },
        tableStyle: 'scada',
        windowBoost: 1.4,
        roles: {
          // 夜景航拍：压暗并偏深蓝绿
          terrain: (r, g, b) => {
            const l = 0.299 * r + 0.587 * g + 0.114 * b;
            return [
              clamp01(r * 0.34 + l * 0.06),
              clamp01(g * 0.44 + l * 0.1),
              clamp01(b * 0.58 + l * 0.18),
            ];
          },
          strata: (r, g, b) => {
            const l = 0.299 * r + 0.587 * g + 0.114 * b;
            return [clamp01(l * 0.16), clamp01(l * 0.24), clamp01(l * 0.38)];
          },
          plinth: (r, g, b) => {
            // 原黄铜包角偏亮暖色，映射为青蓝亮边；木框映射为深枪灰蓝
            const l = 0.299 * r + 0.587 * g + 0.114 * b;
            if (l > 0.38 && r > b * 1.3) return [0.22, 0.72, 0.96];
            return [0.06, 0.11, 0.18];
          },
          buildings: (r, g, b) => {
            const l = 0.299 * r + 0.587 * g + 0.114 * b;
            return [
              clamp01(r * 0.46 + l * 0.08),
              clamp01(g * 0.52 + l * 0.12),
              clamp01(b * 0.68 + l * 0.18),
            ];
          },
        },
      },
    },
    {
      id: 'classroom',
      name: '教室高对比',
      desc: '亮色清晰投影，防反光易读',
      swatch: ['#ffffff', '#2563eb'],
      themeColor: '#dfe7ef',
      scene: {
        backdrop: { deep: 0xc2d5ea, warm: 0xf0f6fc, glow: 0.95 },
        key: { color: 0xffffff, intensity: 3.35 },
        fill: { color: 0xe6f0ff, ground: 0xb5c2cf, intensity: 0.88 },
        rim: { color: 0xdbeafe, intensity: 0.55 },
        envIntensity: 0.36,
        grade: { exposure: 1.04, tint: [1.0, 1.0, 1.01], bloom: 0.22 },
        water: { color: 0x3b8ec4, deep: 0x256b9c, roughness: 0.2, metalness: 0.05 },
        tableStyle: 'classroom',
        windowBoost: 1.0,
        roles: {
          // 明亮清爽日光：稍微提亮、去暗沉
          terrain: (r, g, b) => [
            clamp01(r * 1.06 + 0.04),
            clamp01(g * 1.12 + 0.05),
            clamp01(b * 1.04 + 0.03),
          ],
          strata: (r, g, b) => {
            const l = 0.299 * r + 0.587 * g + 0.114 * b;
            return [clamp01(l * 0.85 + 0.18), clamp01(l * 0.84 + 0.18), clamp01(l * 0.82 + 0.19)];
          },
          plinth: (r, g, b) => {
            const l = 0.299 * r + 0.587 * g + 0.114 * b;
            if (l > 0.38 && r > b * 1.3) return [0.16, 0.38, 0.82];
            return [0.76, 0.8, 0.85];
          },
          buildings: (r, g, b) => [
            clamp01(r * 1.06 + 0.03),
            clamp01(g * 1.06 + 0.03),
            clamp01(b * 1.08 + 0.03),
          ],
        },
      },
    },
    {
      id: 'clay',
      name: '建筑白模',
      desc: '素白石膏展台，凸显电网线路',
      swatch: ['#f5f4f0', '#2c2c2a'],
      themeColor: '#e5e4e0',
      scene: {
        backdrop: { deep: 0xd4d2cc, warm: 0xf4f3ef, glow: 0.9 },
        key: { color: 0xfffaf2, intensity: 2.95 },
        fill: { color: 0xeef1f5, ground: 0xc9c6be, intensity: 0.92 },
        rim: { color: 0xffffff, intensity: 0.6 },
        envIntensity: 0.34,
        grade: { exposure: 1.0, tint: [1.0, 1.0, 0.99], bloom: 0.24 },
        water: { color: 0xc2ccd4, deep: 0x9aa7b2, roughness: 0.28, metalness: 0.04 },
        tableStyle: 'clay',
        windowBoost: 0.85,
        roles: {
          // 素白石膏层次：按原亮度保留山体/田块/道路细腻灰度起伏
          terrain: (r, g, b) => {
            const l = 0.299 * r + 0.587 * g + 0.114 * b;
            const v = clamp01(0.56 + l * 0.36);
            return [v, v * 0.995, v * 0.98];
          },
          strata: (r, g, b) => {
            const l = 0.299 * r + 0.587 * g + 0.114 * b;
            const v = clamp01(0.45 + l * 0.38);
            return [v, v * 0.99, v * 0.97];
          },
          plinth: (r, g, b) => {
            const l = 0.299 * r + 0.587 * g + 0.114 * b;
            if (l > 0.38 && r > b * 1.3) return [0.34, 0.34, 0.32];
            return [0.85, 0.84, 0.81];
          },
          buildings: (r, g, b) => {
            const l = 0.299 * r + 0.587 * g + 0.114 * b;
            const v = clamp01(0.48 + l * 0.44);
            return [v, v * 0.995, v * 0.985];
          },
        },
      },
    },
    {
      id: 'blueprint',
      name: '工程蓝图',
      desc: '电力设计院 CAD 图纸冷蓝质感',
      swatch: ['#0e2a54', '#93c5fd'],
      themeColor: '#0a1f3d',
      scene: {
        backdrop: { deep: 0x061630, warm: 0x133b75, glow: 0.82 },
        key: { color: 0xd6eaff, intensity: 2.35 },
        fill: { color: 0x7cb8ff, ground: 0x0b2248, intensity: 0.85 },
        rim: { color: 0x93c5fd, intensity: 0.95 },
        envIntensity: 0.3,
        grade: { exposure: 1.06, tint: [0.92, 0.98, 1.12], bloom: 0.48 },
        water: { color: 0x0a2e66, deep: 0x061c42, roughness: 0.18, metalness: 0.18 },
        tableStyle: 'blueprint',
        windowBoost: 1.25,
        roles: {
          // 普鲁士蓝等高层次
          terrain: (r, g, b) => {
            const l = 0.299 * r + 0.587 * g + 0.114 * b;
            return [
              clamp01(0.05 + l * 0.22),
              clamp01(0.16 + l * 0.38),
              clamp01(0.36 + l * 0.48),
            ];
          },
          strata: (r, g, b) => {
            const l = 0.299 * r + 0.587 * g + 0.114 * b;
            return [
              clamp01(0.04 + l * 0.1),
              clamp01(0.11 + l * 0.2),
              clamp01(0.24 + l * 0.32),
            ];
          },
          plinth: (r, g, b) => {
            const l = 0.299 * r + 0.587 * g + 0.114 * b;
            if (l > 0.38 && r > b * 1.3) return [0.68, 0.85, 1.0];
            return [0.06, 0.18, 0.38];
          },
          buildings: (r, g, b) => {
            const l = 0.299 * r + 0.587 * g + 0.114 * b;
            return [
              clamp01(0.26 + l * 0.52),
              clamp01(0.46 + l * 0.44),
              clamp01(0.72 + l * 0.26),
            ];
          },
        },
      },
    },
  ];

  const THEME_MAP = Object.fromEntries(THEMES.map((t) => [t.id, t]));

  function clamp01(v) {
    return v < 0 ? 0 : v > 1 ? 1 : v;
  }

  /** 读取初始主题：URL 参数 ?theme= > localStorage > classic */
  function readInitialTheme() {
    try {
      const qs = new URLSearchParams(window.location.search).get('theme');
      if (qs && VALID_IDS.includes(qs)) return qs;
    } catch {}
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved && VALID_IDS.includes(saved)) return saved;
    } catch {}
    return 'classic';
  }

  let currentThemeId = readInitialTheme();

  /** 立刻应用 2D 属性，避免首屏闪烁 */
  function applyDomTheme(id) {
    const theme = THEME_MAP[id] || THEME_MAP.classic;
    if (theme.id === 'classic') {
      document.documentElement.removeAttribute('data-theme');
    } else {
      document.documentElement.setAttribute('data-theme', theme.id);
    }
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme.themeColor);
  }

  applyDomTheme(currentThemeId);

  // =========================================================================
  // 3D 沙盘档位 B 换肤引擎
  // =========================================================================
  const sceneState = {
    bound: false,
    lab: null,
    origApplyMood: null,
    origBackdrop: null,
    origTableMap: null,
    tableMesh: null,
    tableTextures: {},
    waterMeshes: [],
    vertexRecords: [], // { attr, orig: Float32Array, role: 'terrain'|'strata'|'plinth'|'buildings' }
    windowRecords: [], // { mat, origIntensity }
  };

  /** 动态生成主题专属桌面纹理（与原版圆盘 UV 完全兼容） */
  function getTableTexture(style, origMap) {
    if (!style || !origMap) return origMap;
    if (sceneState.tableTextures[style]) return sceneState.tableTextures[style];

    const N = 1024;
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = N;
    const ctx = canvas.getContext('2d');

    if (style === 'scada') {
      ctx.fillStyle = '#081322';
      ctx.fillRect(0, 0, N, N);
      // 细微科技网格
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.12)';
      ctx.lineWidth = 1;
      for (let i = 0; i <= N; i += 32) {
        ctx.beginPath();
        ctx.moveTo(i, 0);
        ctx.lineTo(i, N);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(0, i);
        ctx.lineTo(N, i);
        ctx.stroke();
      }
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.24)';
      ctx.lineWidth = 1.5;
      for (let i = 0; i <= N; i += 128) {
        ctx.beginPath();
        ctx.moveTo(i, 0);
        ctx.lineTo(i, N);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(0, i);
        ctx.lineTo(N, i);
        ctx.stroke();
      }
      const g = ctx.createRadialGradient(N / 2, N / 2, N * 0.12, N / 2, N / 2, N / 2);
      g.addColorStop(0, 'rgba(5, 12, 24, 0)');
      g.addColorStop(0.42, 'rgba(5, 12, 24, 0.55)');
      g.addColorStop(0.66, 'rgba(5, 12, 24, 0.96)');
      g.addColorStop(1, 'rgba(5, 12, 24, 1)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, N, N);
    } else if (style === 'blueprint') {
      ctx.fillStyle = '#0b254c';
      ctx.fillRect(0, 0, N, N);
      // 工程蓝图方格纸（次格 + 主格）
      ctx.strokeStyle = 'rgba(147, 197, 253, 0.16)';
      ctx.lineWidth = 1;
      for (let i = 0; i <= N; i += 24) {
        ctx.beginPath();
        ctx.moveTo(i, 0);
        ctx.lineTo(i, N);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(0, i);
        ctx.lineTo(N, i);
        ctx.stroke();
      }
      ctx.strokeStyle = 'rgba(191, 219, 254, 0.34)';
      ctx.lineWidth = 1.5;
      for (let i = 0; i <= N; i += 120) {
        ctx.beginPath();
        ctx.moveTo(i, 0);
        ctx.lineTo(i, N);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(0, i);
        ctx.lineTo(N, i);
        ctx.stroke();
      }
      const g = ctx.createRadialGradient(N / 2, N / 2, N * 0.15, N / 2, N / 2, N / 2);
      g.addColorStop(0, 'rgba(6, 22, 48, 0)');
      g.addColorStop(0.45, 'rgba(6, 22, 48, 0.45)');
      g.addColorStop(0.7, 'rgba(6, 22, 48, 0.95)');
      g.addColorStop(1, 'rgba(6, 22, 48, 1)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, N, N);
    } else if (style === 'classroom') {
      ctx.fillStyle = '#e5ecf3';
      ctx.fillRect(0, 0, N, N);
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.22)';
      ctx.lineWidth = 1;
      for (let i = 0; i <= N; i += 64) {
        ctx.beginPath();
        ctx.moveTo(0, i);
        ctx.lineTo(N, i);
        ctx.stroke();
      }
      const g = ctx.createRadialGradient(N / 2, N / 2, N * 0.14, N / 2, N / 2, N / 2);
      g.addColorStop(0, 'rgba(203, 213, 225, 0)');
      g.addColorStop(0.55, 'rgba(194, 213, 234, 0.65)');
      g.addColorStop(0.85, 'rgba(194, 213, 234, 1)');
      g.addColorStop(1, 'rgba(194, 213, 234, 1)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, N, N);
    } else if (style === 'clay') {
      ctx.fillStyle = '#eae8e2';
      ctx.fillRect(0, 0, N, N);
      const g = ctx.createRadialGradient(N / 2, N / 2, N * 0.15, N / 2, N / 2, N / 2);
      g.addColorStop(0, 'rgba(212, 210, 204, 0)');
      g.addColorStop(0.55, 'rgba(212, 210, 204, 0.65)');
      g.addColorStop(0.85, 'rgba(212, 210, 204, 1)');
      g.addColorStop(1, 'rgba(212, 210, 204, 1)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, N, N);
    }

    const TexCtor = origMap.constructor;
    const tex = new TexCtor(canvas);
    tex.colorSpace = origMap.colorSpace;
    tex.anisotropy = origMap.anisotropy || 4;
    tex.needsUpdate = true;
    sceneState.tableTextures[style] = tex;
    return tex;
  }

  /** 判断某个对象是否在“锁定排除列表”内（仪表、线路、三相母线、机组、窗户发光等） */
  function buildExcludedSet(world) {
    const excluded = new Set();
    const markTree = (obj) => {
      if (!obj) return;
      excluded.add(obj);
      if (obj.children) {
        for (const c of obj.children) markTree(c);
      }
    };
    markTree(world.yardRest); // 含三相母线与设备
    markTree(world.turbo?.group); // 汽轮机转子
    markTree(world.machine?.group); // 同步机转子
    markTree(world.steam?.mesh); // 蒸汽粒子
    markTree(world.traffic?.mesh || world.traffic?.group); // 车流
    if (world.windows) {
      for (const w of Object.values(world.windows)) {
        markTree(w?.mesh);
      }
    }
    return excluded;
  }

  /** 绑定并备份 3D 场景中的环境对象（只执行一次） */
  function bindScene(lab) {
    if (sceneState.bound || !lab?.stage || !lab?.world) return;
    const { stage, world } = lab;
    sceneState.lab = lab;

    // 1. 备份背景球原始色
    const bdUni = stage.backdrop?.material?.uniforms;
    if (bdUni?.uDeep && bdUni?.uWarm) {
      sceneState.origBackdrop = {
        deep: bdUni.uDeep.value.getHex(),
        warm: bdUni.uWarm.value.getHex(),
      };
    }

    // 2. 分类采集 terrain.group 下的 5 个固定角色
    const tChildren = world.terrain?.group?.children || [];
    const registeredAttrs = new Set();

    const recordVertexMesh = (mesh, role) => {
      if (!mesh?.isMesh) return;
      const mat = mesh.material;
      if (!mat || mat.isShaderMaterial) return;
      const colorAttr = mesh.geometry?.attributes?.color;
      if (!colorAttr || registeredAttrs.has(colorAttr)) return;
      registeredAttrs.add(colorAttr);
      sceneState.vertexRecords.push({
        attr: colorAttr,
        orig: new Float32Array(colorAttr.array),
        role,
      });
    };

    if (tChildren[0]) recordVertexMesh(tChildren[0], 'terrain'); // 地形草地山体
    if (tChildren[1]) recordVertexMesh(tChildren[1], 'strata'); // 剖面土层
    if (tChildren[2]) recordVertexMesh(tChildren[2], 'plinth'); // 底座与包角

    // 桌面圆盘（带木纹 Canvas 贴图）
    if (tChildren[3]?.isMesh && tChildren[3].material?.map) {
      sceneState.tableMesh = tChildren[3];
      sceneState.origTableMap = tChildren[3].material.map;
    }

    // 水体分组（河流、水库、剖面深水）
    if (tChildren[4]) {
      const seenMats = new Set();
      tChildren[4].traverse((obj) => {
        if (!obj.isMesh || !obj.material || obj.material.isShaderMaterial) return;
        const m = obj.material;
        if (seenMats.has(m)) return;
        seenMats.add(m);
        sceneState.waterMeshes.push({
          mat: m,
          isDeep: m.side === 2, // 剖面深水设置了 side: 2
          origColor: m.color ? m.color.getHex() : null,
          origRoughness: m.roughness,
          origMetalness: m.metalness,
        });
      });
    }

    // 3. 采集 world.root 下其余环境建筑与植被（严格跳过锁定对象与线路）
    const excluded = buildExcludedSet(world);
    const terrainGroup = world.terrain?.group;
    world.root.traverse((obj) => {
      if (obj === terrainGroup || excluded.has(obj)) return;
      // 跳过 terrain.group 内部（上面已经分类采集）
      let p = obj.parent;
      while (p) {
        if (p === terrainGroup || excluded.has(p)) return;
        p = p.parent;
      }
      if (!obj.isMesh || !obj.material || obj.material.isShaderMaterial) return;
      if (obj.material.vertexColors && obj.geometry?.attributes?.color) {
        recordVertexMesh(obj, 'buildings');
      }
    });

    // 4. 备份窗口发光材质（仅用于在夜景调度主题里略微增强城市灯火氛围）
    if (world.windows) {
      const seenWinMats = new Set();
      for (const w of Object.values(world.windows)) {
        const mat = w?.mesh?.material;
        if (mat && typeof mat.emissiveIntensity === 'number' && !seenWinMats.has(mat)) {
          seenWinMats.add(mat);
          sceneState.windowRecords.push({ mat, origIntensity: mat.emissiveIntensity });
        }
      }
    }

    // 5. 包装 stage.applyMood，使每帧光照和后处理都能稳定叠加当前主题
    sceneState.origApplyMood = stage.applyMood.bind(stage);
    stage.applyMood = (dt) => {
      sceneState.origApplyMood(dt);
      applyFrameLighting();
    };

    sceneState.bound = true;
    applySceneTheme(currentThemeId);
  }

  /** 每帧光照、背景球、环境强度与后处理调色（由包装后的 applyMood 调用） */
  function applyFrameLighting() {
    const lab = sceneState.lab;
    if (!lab?.stage) return;
    const theme = THEME_MAP[currentThemeId];
    const sc = theme?.scene;
    const { stage } = lab;

    if (!sc) {
      // classic：还原背景球原始色，灯光与后处理直接用原版 applyMood 的结果
      const bdUni = stage.backdrop?.material?.uniforms;
      if (bdUni && sceneState.origBackdrop) {
        bdUni.uDeep.value.setHex(sceneState.origBackdrop.deep);
        bdUni.uWarm.value.setHex(sceneState.origBackdrop.warm);
      }
      return;
    }

    // 保留原版昼夜 mood 带来的轻微动态呼吸感（在实验需要切夜晚时仍可感知变化）
    const night = stage.night || 0;
    const nightDim = 1 - night * 0.22;

    if (sc.backdrop && stage.backdrop?.material?.uniforms) {
      const u = stage.backdrop.material.uniforms;
      u.uDeep.value.setHex(sc.backdrop.deep);
      u.uWarm.value.setHex(sc.backdrop.warm);
      u.uGlow.value = sc.backdrop.glow * (1 - night * 0.25);
    }
    if (sc.key && stage.key) {
      stage.key.color.setHex(sc.key.color);
      stage.key.intensity = sc.key.intensity * nightDim;
    }
    if (sc.fill && stage.fill) {
      stage.fill.color.setHex(sc.fill.color);
      if (stage.fill.groundColor) stage.fill.groundColor.setHex(sc.fill.ground);
      stage.fill.intensity = sc.fill.intensity * (1 - night * 0.12);
    }
    if (sc.rim && stage.rim) {
      stage.rim.color.setHex(sc.rim.color);
      stage.rim.intensity = sc.rim.intensity;
    }
    if (typeof sc.envIntensity === 'number') {
      stage.scene.environmentIntensity = sc.envIntensity;
    }
    if (sc.grade && stage.post?.gradeMat?.uniforms) {
      const g = stage.post.gradeMat.uniforms;
      if (g.uExposure) g.uExposure.value = sc.grade.exposure;
      if (g.uTint) g.uTint.value.setRGB(sc.grade.tint[0], sc.grade.tint[1], sc.grade.tint[2]);
      if (g.uBloom) g.uBloom.value = sc.grade.bloom;
    }
  }

  /** 应用 3D 沙盘静态环境材质与色板 */
  function applySceneTheme(id) {
    if (!sceneState.bound) return;
    const theme = THEME_MAP[id] || THEME_MAP.classic;
    const sc = theme.scene;

    // 1. 重算各角色顶点色（地形、剖面、底座、建筑植被）
    for (const rec of sceneState.vertexRecords) {
      const dst = rec.attr.array;
      const src = rec.orig;
      if (!sc || !sc.roles?.[rec.role]) {
        dst.set(src);
      } else {
        const mapFn = sc.roles[rec.role];
        for (let i = 0; i < src.length; i += 3) {
          const [nr, ng, nb] = mapFn(src[i], src[i + 1], src[i + 2]);
          dst[i] = nr;
          dst[i + 1] = ng;
          dst[i + 2] = nb;
        }
      }
      rec.attr.needsUpdate = true;
    }

    // 2. 切换桌面纹理
    if (sceneState.tableMesh && sceneState.origTableMap) {
      const targetMap = sc?.tableStyle
        ? getTableTexture(sc.tableStyle, sceneState.origTableMap)
        : sceneState.origTableMap;
      if (sceneState.tableMesh.material.map !== targetMap) {
        sceneState.tableMesh.material.map = targetMap;
        sceneState.tableMesh.material.needsUpdate = true;
      }
    }

    // 3. 切换水体材质
    for (const w of sceneState.waterMeshes) {
      if (!sc?.water) {
        if (w.origColor !== null && w.mat.color) w.mat.color.setHex(w.origColor);
        if (w.origRoughness !== undefined) w.mat.roughness = w.origRoughness;
        if (w.origMetalness !== undefined) w.mat.metalness = w.origMetalness;
      } else {
        if (w.mat.color) w.mat.color.setHex(w.isDeep ? sc.water.deep : sc.water.color);
        if (w.mat.roughness !== undefined) w.mat.roughness = sc.water.roughness;
        if (w.mat.metalness !== undefined) w.mat.metalness = sc.water.metalness;
      }
      w.mat.needsUpdate = true;
    }

    // 4. 调整城市窗户发光氛围
    for (const win of sceneState.windowRecords) {
      win.mat.emissiveIntensity = sc?.windowBoost
        ? win.origIntensity * sc.windowBoost
        : win.origIntensity;
    }

    // 5. 立即刷新光照和背景
    if (sceneState.origApplyMood) {
      sceneState.origApplyMood(0);
    }
    applyFrameLighting();
  }

  /** 对外统一的切主题入口 */
  function setTheme(id, persist = true) {
    const nextId = VALID_IDS.includes(id) ? id : 'classic';
    currentThemeId = nextId;
    applyDomTheme(nextId);
    applySceneTheme(nextId);
    updateSwitcherUi();
    if (persist) {
      try {
        localStorage.setItem(STORAGE_KEY, nextId);
      } catch {}
    }
  }

  // =========================================================================
  // 顶栏主题切换按钮与悬浮菜单 UI
  // =========================================================================
  let switcherEl = null;
  let popoverEl = null;
  let triggerBtn = null;
  let toastTimer = null;

  /** 切换皮肤后的顶部轻量提示 */
  function showThemeToast(theme) {
    let el = document.querySelector('.theme-toast');
    if (!el) {
      el = document.createElement('div');
      el.className = 'theme-toast';
      document.body.appendChild(el);
    }
    el.textContent = `皮肤：${theme.name} · ${theme.desc}`;
    el.classList.add('show');
    if (toastTimer) window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      el.classList.remove('show');
    }, 1800);
  }

  /** 一键循环切换下一套皮肤 */
  function cycleTheme() {
    const idx = VALID_IDS.indexOf(currentThemeId);
    const nextId = VALID_IDS[(idx + 1) % VALID_IDS.length];
    setTheme(nextId, true);
    showThemeToast(THEME_MAP[nextId]);
  }

  function updateSwitcherUi() {
    const cur = THEME_MAP[currentThemeId] || THEME_MAP.classic;
    if (triggerBtn) {
      triggerBtn.setAttribute('aria-label', `一键换肤：${cur.name}（右键选列表）`);
    }
    if (!popoverEl) return;
    const options = popoverEl.querySelectorAll('.theme-option');
    options.forEach((btn) => {
      const active = btn.dataset.themeId === currentThemeId;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-checked', active ? 'true' : 'false');
    });
  }

  function closePopover() {
    if (!popoverEl || popoverEl.hidden) return;
    popoverEl.hidden = true;
    triggerBtn?.classList.remove('on');
    triggerBtn?.setAttribute('aria-expanded', 'false');
  }

  function togglePopover() {
    if (!popoverEl) return;
    const nextOpen = popoverEl.hidden;
    popoverEl.hidden = !nextOpen;
    triggerBtn?.classList.toggle('on', nextOpen);
    triggerBtn?.setAttribute('aria-expanded', nextOpen ? 'true' : 'false');
  }

  function mountSwitcher() {
    if (switcherEl && document.body.contains(switcherEl)) return;
    const topbar = document.querySelector('#hud .topbar');
    if (!topbar) return;
    // 找到右侧按钮组（最后一个直接子元素）
    const rightGroup = topbar.lastElementChild;
    if (!rightGroup) return;

    const wrap = document.createElement('div');
    wrap.className = 'theme-switcher-wrap';

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'ibtn';
    btn.setAttribute('aria-label', '切换皮肤');
    btn.setAttribute('aria-haspopup', 'menu');
    btn.setAttribute('aria-expanded', 'false');
    btn.dataset.testid = 'theme-btn';
    btn.innerHTML =
      '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z"/>' +
      '<circle cx="13.5" cy="6.5" r=".8" fill="currentColor"/>' +
      '<circle cx="17.5" cy="10.5" r=".8" fill="currentColor"/>' +
      '<circle cx="6.5" cy="12.5" r=".8" fill="currentColor"/>' +
      '<circle cx="8.5" cy="7.5" r=".8" fill="currentColor"/>' +
      '</svg>';

    const pop = document.createElement('div');
    pop.className = 'theme-popover';
    pop.hidden = true;
    pop.setAttribute('role', 'menu');
    pop.dataset.testid = 'theme-menu';

    const head = document.createElement('div');
    head.className = 'theme-popover-head';
    head.innerHTML = '<span>界面与沙盘皮肤</span><span>5 套</span>';
    pop.appendChild(head);

    for (const t of THEMES) {
      const opt = document.createElement('button');
      opt.type = 'button';
      opt.className = 'theme-option';
      opt.setAttribute('role', 'menuitemradio');
      opt.dataset.themeId = t.id;
      opt.dataset.testid = `theme-opt-${t.id}`;
      opt.innerHTML =
        `<span class="theme-swatch" style="background:linear-gradient(135deg,${t.swatch[0]} 50%,${t.swatch[1]} 50%)"></span>` +
        `<span class="theme-meta"><span class="theme-name">${t.name}</span><span class="theme-desc">${t.desc}</span></span>` +
        `<svg class="theme-check" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 10.5l3.5 3.5 7.5-8"/></svg>`;
      opt.addEventListener('click', (e) => {
        e.stopPropagation();
        setTheme(t.id, true);
        showThemeToast(t);
        closePopover();
      });
      pop.appendChild(opt);
    }

    // 左键单击：直接一键循环切换下一套皮肤；右键：打开皮肤列表精准直达
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      closePopover();
      cycleTheme();
    });
    btn.addEventListener('contextmenu', (e) => {
      e.preventDefault();
      e.stopPropagation();
      togglePopover();
    });

    wrap.appendChild(btn);
    wrap.appendChild(pop);

    // 插入到“设置”按钮前面（如果找不到就插到最前面）
    const settingsBtn = rightGroup.querySelector('[data-testid="settings"], [aria-label*="设置"]');
    if (settingsBtn && settingsBtn.parentElement === rightGroup) {
      rightGroup.insertBefore(wrap, settingsBtn);
    } else {
      rightGroup.insertBefore(wrap, rightGroup.firstChild);
    }

    switcherEl = wrap;
    popoverEl = pop;
    triggerBtn = btn;
    updateSwitcherUi();
  }

  // 点击空白处或按 Esc 关闭主题菜单
  document.addEventListener('click', (e) => {
    if (switcherEl && !switcherEl.contains(e.target)) {
      closePopover();
    }
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closePopover();
  });

  // 轮询等待 window.__lab 与 #hud 挂载完成（主模块异步加载字体与 3D 场景）
  let pollCount = 0;
  function waitForLab() {
    if (window.__lab?.stage && window.__lab?.world) {
      bindScene(window.__lab);
      mountSwitcher();
      return;
    }
    if (pollCount++ < 300) {
      window.setTimeout(waitForLab, 100);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', waitForLab, { once: true });
  } else {
    waitForLab();
  }

  // 暴露给控制台或后续扩展使用
  window.__gridTheme = {
    list: () => THEMES.map(({ id, name, desc }) => ({ id, name, desc })),
    get: () => currentThemeId,
    set: (id) => setTheme(id, true),
    cycle: () => cycleTheme(),
  };
})();
