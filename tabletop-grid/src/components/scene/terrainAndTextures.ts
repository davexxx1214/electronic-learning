import * as THREE from 'three';

/** 沙盘尺寸常量（宽 24 × 深 14） */
export const BOARD_W = 24.0;
export const BOARD_D = 14.0;
export const WATER_LEVEL = 0.08;

/** 河流中心线 x(z)，从左上水库蜿蜒流向下方出口 */
export function riverCenterX(z: number): number {
  return -6.15 + Math.sin((z + 3.0) * 0.42) * 0.78 + (z + 4.0) * 0.14;
}

/** 河流半宽 */
export function riverHalfWidth(z: number): number {
  if (z < -1.7) return 1.55; // 坝前宽阔水库
  return 0.52 + 0.08 * Math.sin(z * 0.9);
}

/** 轻量确定性 2D 平滑值噪声（用于自然地形微起伏与植被分布） */
function hash2(ix: number, iz: number): number {
  const n = Math.sin(ix * 127.1 + iz * 311.7) * 43758.5453123;
  return n - Math.floor(n);
}

export function noise2D(x: number, z: number): number {
  const ix = Math.floor(x);
  const iz = Math.floor(z);
  const fx = x - ix;
  const fz = z - iz;
  const ux = fx * fx * (3 - 2 * fx);
  const uz = fz * fz * (3 - 2 * fz);
  const a = hash2(ix, iz);
  const b = hash2(ix + 1, iz);
  const c = hash2(ix, iz + 1);
  const d = hash2(ix + 1, iz + 1);
  return a + (b - a) * ux + (c - a) * uz + (a - b - c + d) * ux * uz;
}

function fbm(x: number, z: number): number {
  return 0.62 * noise2D(x, z) + 0.28 * noise2D(x * 2.1 + 7.3, z * 2.1 - 3.1) + 0.1 * noise2D(x * 4.3 - 2.4, z * 4.3 + 5.7);
}

/** 平整区域列表（确保电厂、变电站、小镇、工厂、光伏与农田稳稳贴地不倾斜） */
const FLAT_PADS: { x: number; z: number; rx: number; rz: number; targetY: number }[] = [
  { x: -9.3, z: 3.1, rx: 2.3, rz: 1.9, targetY: 0.34 },  // B1 火电厂
  { x: -5.2, z: -2.2, rx: 1.4, rz: 1.1, targetY: 0.42 }, // B2 水风升压站
  { x: -2.1, z: 3.9, rx: 2.4, rz: 2.1, targetY: 0.34 },  // B3 小镇与变电站
  { x: 2.6, z: 3.9, rx: 2.4, rz: 1.9, targetY: 0.34 },   // B4 工业工厂与变电站
  { x: 8.1, z: -1.4, rx: 2.7, rz: 2.6, targetY: 0.38 },  // B5 东郊新城与光伏
];

/**
 * 连续地形高度场函数 y = getTerrainHeight(x, z)
 * 全沙盘所有建筑、铁塔、树木、公路均调用此函数精准贴地
 */
export function getTerrainHeight(x: number, z: number): number {
  // 1. 温和起伏基底平原
  let h = 0.28 + (fbm(x * 0.22 + 3.1, z * 0.22 + 1.4) - 0.45) * 0.55;

  // 2. 左上高山主峰群（水电站与山地风电背靠群山）
  const gauss = (cx: number, cz: number, sx: number, sz: number, amp: number) => {
    const dx = (x - cx) / sx;
    const dz = (z - cz) / sz;
    return amp * Math.exp(-(dx * dx + dz * dz));
  };
  const ridgeRaw = 1 - Math.abs(fbm(x * 0.68 + 1.7, z * 0.68 - 2.3) * 2 - 1);
  const ridgeNoise = 0.72 + 0.56 * ridgeRaw * ridgeRaw;
  h += gauss(-8.2, -5.0, 2.7, 2.2, 3.45) * ridgeNoise;
  h += gauss(-5.1, -5.3, 2.5, 1.9, 2.45) * ridgeNoise;
  h += gauss(-10.2, -3.5, 1.9, 1.8, 1.85) * ridgeNoise;
  h += gauss(-2.2, -5.4, 2.2, 1.5, 1.12) * ridgeNoise;
  // 北部和东部缓坡丘陵
  h += gauss(4.5, -4.6, 3.4, 2.0, 0.85);
  h += gauss(10.0, -4.8, 2.4, 1.9, 0.76);
  h += gauss(1.2, -1.2, 2.6, 2.0, 0.3);

  // 3. 河谷与水库平滑下切
  const rx = riverCenterX(z);
  const rw = riverHalfWidth(z);
  const distRiver = Math.abs(x - rx);
  if (z < -1.2 && x < -5.8 && x > -10.8 && z > -4.3) {
    // 坝前宽阔高山水库洼地
    const resDx = (x + 8.0) / 2.0;
    const resDz = (z + 2.5) / 1.25;
    const d2 = resDx * resDx + resDz * resDz;
    if (d2 < 1.55) {
      const k = Math.max(0, 1 - d2 / 1.55);
      h = h * (1 - k * 0.94) + (-0.28) * (k * 0.94);
    }
  } else if (distRiver < rw * 2.2 && z > -2.1) {
    const t = Math.min(1, distRiver / (rw * 2.2));
    const smooth = t * t * (3 - 2 * t);
    const bedY = -0.32;
    h = bedY + (h - bedY) * smooth;
  }

  // 4. 关键建筑区地坪平滑压平
  for (const pad of FLAT_PADS) {
    const nx = (x - pad.x) / pad.rx;
    const nz = (z - pad.z) / pad.rz;
    const d = Math.hypot(nx, nz);
    if (d < 1.35) {
      const w = d <= 0.72 ? 1 : 1 - ((d - 0.72) / 0.63) ** 2 * (3 - 2 * ((d - 0.72) / 0.63));
      const clampedW = Math.max(0, Math.min(1, w));
      h = h * (1 - clampedW) + pad.targetY * clampedW;
    }
  }

  return h;
}

/** 判定点是否位于水体内部（用于避开树木与建筑生成） */
export function isInWater(x: number, z: number): boolean {
  return getTerrainHeight(x, z) < WATER_LEVEL + 0.08;
}

/**
 * 构建带连续起伏高度场 + 顶点生态地貌着色 + 四周多层地质剖面的微缩沙盘模型
 */
export function createDetailedTerrainDiorama(): THREE.Group {
  const group = new THREE.Group();
  const segX = 128;
  const segZ = 76;

  // 1. 顶部高分段起伏地形网格
  const topGeo = new THREE.PlaneGeometry(BOARD_W, BOARD_D, segX, segZ);
  topGeo.rotateX(-Math.PI / 2);

  const pos = topGeo.attributes.position as THREE.BufferAttribute;
  const colors = new Float32Array(pos.count * 3);
  const cTmp = new THREE.Color();

  // 地貌调色盘（低饱和深沉建筑模型质感，强化山体岩壁立体对比）
  const cBed = new THREE.Color(0x4a5d52);
  const cBank = new THREE.Color(0xb09869);
  const cWetBank = new THREE.Color(0x756348);
  const cGrassWarm = new THREE.Color(0x687d46);
  const cGrassDeep = new THREE.Color(0x485c34);
  const cSlope = new THREE.Color(0x4c5844);
  const cRock = new THREE.Color(0x5e6258);
  const cSnowPeak = new THREE.Color(0x787b72);
  const cField = new THREE.Color(0xc7b169);

  // 第一遍写入高度
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const z = pos.getZ(i);
    pos.setY(i, getTerrainHeight(x, z));
  }
  topGeo.computeVertexNormals();
  const norm = topGeo.attributes.normal as THREE.BufferAttribute;

  // 第二遍按高度、法线坡度、微噪声与农田地块写入细腻顶点色
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const slope = 1 - norm.getY(i); // 0=平地，越大越陡
    const nVal = fbm(x * 0.75 + 11.2, z * 0.75 - 4.8);

    if (y < WATER_LEVEL + 0.02) {
      cTmp.copy(cBed);
    } else if (y > 2.35) {
      cTmp.copy(cRock).lerp(cSnowPeak, Math.min(1, (y - 2.35) / 1.4));
    } else if (y > 1.15 || slope > 0.18) {
      const k = Math.min(1, Math.max((y - 0.95) / 1.4, slope * 2.2));
      cTmp.copy(cGrassDeep).lerp(cSlope, k * 0.75).lerp(cRock, Math.max(0, k - 0.5) * 0.8);
    } else {
      cTmp.copy(cGrassWarm).lerp(cGrassDeep, THREE.MathUtils.smoothstep(nVal, 0.25, 0.72) * 0.82);
    }

    const riverDistance = Math.abs(x - riverCenterX(z));
    const lowBank = 1 - THREE.MathUtils.smoothstep(y + (nVal - 0.5) * 0.06, WATER_LEVEL + 0.08, WATER_LEVEL + 0.22);
    if (z > -1.7 && riverDistance < riverHalfWidth(z) * 2.15 && y >= WATER_LEVEL) {
      cTmp.lerp(cBank, lowBank * 0.96);
      cTmp.lerp(cWetBank, 0.78 * (1 - THREE.MathUtils.smoothstep(y, WATER_LEVEL, WATER_LEVEL + 0.064)));
    }

    // 农田地块微混合（4 块柔和麦田，平衡东南角视觉层次）
    const inField =
      (x > -2.3 && x < 0.2 && z > -0.2 && z < 1.2) ||
      (x > 0.7 && x < 3.0 && z > -1.3 && z < 0.1) ||
      (x > 3.8 && x < 5.7 && z > 0.6 && z < 1.9) ||
      (x > 5.8 && x < 8.9 && z > 4.0 && z < 5.5);
    if (inField && y > WATER_LEVEL + 0.12) {
      const stripe = 0.92 + 0.08 * Math.sin((x + z * 0.2) * 16);
      cTmp.copy(cField).multiplyScalar(stripe);
    }

    // 轻微自然色调抖动打破塑料感
    const grain = 0.95 + nVal * 0.1;
    colors[i * 3] = Math.min(1, cTmp.r * grain);
    colors[i * 3 + 1] = Math.min(1, cTmp.g * grain);
    colors[i * 3 + 2] = Math.min(1, cTmp.b * grain);
  }
  topGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

  const microBump = createMicroGrainTexture();
  const groundMaterial = new THREE.MeshStandardMaterial({
    vertexColors: true,
    roughness: 0.94,
    bumpMap: microBump,
    bumpScale: 0.018,
  });
  groundMaterial.onBeforeCompile = (shader) => {
    shader.vertexShader = `varying vec2 vGround;\n${shader.vertexShader}`.replace(
      '#include <begin_vertex>', '#include <begin_vertex>\nvGround = position.xz;',
    );
    shader.fragmentShader = /* glsl */ `
      varying vec2 vGround;
      float groundHash(vec2 cell) {
        return fract(sin(dot(cell, vec2(27.173, 73.719))) * 17451.12);
      }
      float groundVariation(vec2 point) {
        vec2 tile = floor(point);
        vec2 t = smoothstep(vec2(0.0), vec2(1.0), fract(point));
        return mix(mix(groundHash(tile), groundHash(tile + vec2(1.0, 0.0)), t.x),
          mix(groundHash(tile + vec2(0.0, 1.0)), groundHash(tile + vec2(1.0)), t.x), t.y);
      }
      ${shader.fragmentShader}`.replace('#include <color_fragment>', /* glsl */ `
        #include <color_fragment>
        float grain = groundVariation(vGround * 32.0) - 0.5;
        float pixel = max(fwidth(vGround.x), fwidth(vGround.y));
        grain *= 1.0 - smoothstep(0.012, 0.031, pixel);
        float tuft = groundVariation(vGround * 7.0) - 0.5;
        diffuseColor.rgb *= 1.0 + 0.18 * grain + 0.16 * tuft;
      `);
  };
  const topMesh = new THREE.Mesh(topGeo, groundMaterial);
  topMesh.receiveShadow = true;
  topMesh.castShadow = true;
  group.add(topMesh);

  // 2. 四周贴合地形轮廓的多层地质剖面裙边（南、北、西、东四面）
  const baseY = -0.68;
  const strataTex = createGeologicalStrataTexture();
  const skirtMat = new THREE.MeshStandardMaterial({
    map: strataTex,
    roughness: 0.88,
    metalness: 0.04,
  });

  const buildSkirt = (points: [number, number][]) => {
    const verts: number[] = [];
    const uvs: number[] = [];
    const indices: number[] = [];
    for (let i = 0; i < points.length; i++) {
      const [px, pz] = points[i];
      const py = getTerrainHeight(px, pz);
      const u = i / (points.length - 1);
      verts.push(px, py, pz);
      uvs.push(u * 4, 1);
      verts.push(px, baseY, pz);
      uvs.push(u * 4, 0);
      if (i < points.length - 1) {
        const a = i * 2;
        const b = a + 1;
        const c = a + 2;
        const d = a + 3;
        indices.push(a, b, c, c, b, d);
      }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    g.setIndex(indices);
    g.computeVertexNormals();
    const m = new THREE.Mesh(g, skirtMat);
    m.receiveShadow = true;
    m.castShadow = true;
    return m;
  };

  const hw = BOARD_W / 2;
  const hd = BOARD_D / 2;
  const southPts: [number, number][] = Array.from({ length: segX + 1 }, (_, i) => [-hw + (BOARD_W * i) / segX, hd]);
  const northPts: [number, number][] = Array.from({ length: segX + 1 }, (_, i) => [hw - (BOARD_W * i) / segX, -hd]);
  const eastPts: [number, number][] = Array.from({ length: segZ + 1 }, (_, i) => [hw, hd - (BOARD_D * i) / segZ]);
  const westPts: [number, number][] = Array.from({ length: segZ + 1 }, (_, i) => [-hw, -hd + (BOARD_D * i) / segZ]);

  group.add(buildSkirt(southPts), buildSkirt(northPts), buildSkirt(eastPts), buildSkirt(westPts));

  // 底部胡桃木展台托框（让沙盘像精致手工模型稳稳坐落在木桌上）
  const plinth = new THREE.Mesh(
    new THREE.BoxGeometry(BOARD_W + 0.24, 0.14, BOARD_D + 0.24),
    new THREE.MeshStandardMaterial({ color: 0x241710, roughness: 0.65, metalness: 0.12 })
  );
  plinth.position.y = baseY - 0.06;
  plinth.receiveShadow = true;
  plinth.castShadow = true;
  group.add(plinth);

  // 3. 完整透亮反光水面（嵌入河谷与水库洼地，高于水面的草地自然露出）
  const waterTex = createWaterNormalCanvas();
  const waterPlane = new THREE.Mesh(
    new THREE.PlaneGeometry(BOARD_W - 0.08, BOARD_D - 0.08),
    new THREE.MeshPhysicalMaterial({
      color: 0x39788c,
      roughness: 0.24,
      metalness: 0.07,
      transmission: 0.14,
      reflectivity: 0.85,
      clearcoat: 0.9,
      clearcoatRoughness: 0.15,
      bumpMap: waterTex,
      bumpScale: 0.025,
      transparent: true,
      opacity: 0.9,
    })
  );
  waterPlane.rotation.x = -Math.PI / 2;
  waterPlane.position.y = WATER_LEVEL;
  waterPlane.receiveShadow = true;
  waterPlane.name = 'waterSurface';
  group.add(waterPlane);

  return group;
}

/** 细腻草地/土表颗粒凹凸贴图 */
function createMicroGrainTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d')!;
  const img = ctx.createImageData(256, 256);
  for (let i = 0; i < img.data.length; i += 4) {
    const v = 110 + Math.floor(hash2((i / 4) % 256, Math.floor(i / 1024)) * 45);
    img.data[i] = v;
    img.data[i + 1] = v;
    img.data[i + 2] = v;
    img.data[i + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = THREE.RepeatWrapping;
  t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(8, 5);
  return t;
}

/** Scattered aggregate for concrete equipment yards. */
export function createGravelTexture(): THREE.DataTexture {
  const size = 128;
  const bytes = new Uint8Array(size * size * 4);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const stone = hash2(Math.floor(x / 2), Math.floor(y / 2));
      const dust = hash2(x + 19, y + 37);
      const v = 157 + stone * 55 + dust * 34;
      const i = (x + size * y) * 4;
      bytes.set([v, v - 4, v - 10, 255], i);
    }
  }
  const texture = new THREE.DataTexture(bytes, size, size);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.magFilter = THREE.LinearFilter;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.generateMipmaps = true;
  texture.needsUpdate = true;
  return texture;
}

/** 多层地质剖面木质切面纹理（对齐沙盘侧壁多层深浅土层质感） */
function createGeologicalStrataTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 128;
  const ctx = c.getContext('2d')!;
  const grad = ctx.createLinearGradient(0, 0, 0, 128);
  grad.addColorStop(0.0, '#4f6236'); // 顶层薄草皮
  grad.addColorStop(0.14, '#5a3f28'); // 表层褐土
  grad.addColorStop(0.38, '#3f291a'); // 中层暗土
  grad.addColorStop(0.62, '#4c3220'); // 砂岩层
  grad.addColorStop(0.84, '#2d1c12'); // 深基岩
  grad.addColorStop(1.0, '#1e120b');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 128);

  // 水平层理细纹
  for (let y = 16; y < 128; y += 6) {
    ctx.fillStyle = y % 12 === 0 ? 'rgba(255,220,180,0.06)' : 'rgba(0,0,0,0.14)';
    ctx.fillRect(0, y, 256, 2);
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = THREE.RepeatWrapping;
  t.wrapT = THREE.ClampToEdgeWrapping;
  return t;
}

/** 逼真深胡桃木实验桌 PBR 纹理（颜色 + 凹凸双贴图） */
export function createWalnutDeskTextures(): { map: THREE.CanvasTexture; bump: THREE.CanvasTexture } {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 1024;
  const ctx = c.getContext('2d')!;

  const b = document.createElement('canvas');
  b.width = 512;
  b.height = 512;
  const bctx = b.getContext('2d')!;

  ctx.fillStyle = '#3c281c';
  ctx.fillRect(0, 0, 1024, 1024);
  bctx.fillStyle = '#808080';
  bctx.fillRect(0, 0, 512, 512);

  // 6 块宽胡桃木拼板
  const planks = 6;
  const ph = 1024 / planks;
  for (let p = 0; p < planks; p++) {
    const y0 = p * ph;
    const baseHue = 22 + (p % 3) * 2;
    const baseLight = 17 + (p % 2) * 2.8;
    ctx.fillStyle = `hsl(${baseHue}, 36%, ${baseLight}%)`;
    ctx.fillRect(0, y0, 1024, ph);

    // 细腻木纤维纹路
    for (let s = 0; s < 42; s++) {
      const sy = y0 + (s / 42) * ph;
      ctx.strokeStyle = s % 3 === 0 ? 'rgba(18, 10, 5, 0.22)' : 'rgba(130, 88, 52, 0.14)';
      ctx.lineWidth = 1.5 + (s % 3);
      ctx.beginPath();
      for (let x = 0; x <= 1024; x += 32) {
        const wave = Math.sin(x * 0.008 + p * 2.1 + s * 0.35) * 4.5;
        if (x === 0) ctx.moveTo(x, sy + wave);
        else ctx.lineTo(x, sy + wave);
      }
      ctx.stroke();

      bctx.strokeStyle = s % 2 === 0 ? 'rgba(40,40,40,0.35)' : 'rgba(210,210,210,0.22)';
      bctx.lineWidth = 1;
      bctx.beginPath();
      bctx.moveTo(0, (sy / 2));
      bctx.lineTo(512, (sy / 2));
      bctx.stroke();
    }

    // 拼板暗缝
    ctx.fillStyle = 'rgba(12, 7, 4, 0.65)';
    ctx.fillRect(0, y0, 1024, 3);
    bctx.fillStyle = '#181818';
    bctx.fillRect(0, y0 / 2, 512, 2);
  }

  const map = new THREE.CanvasTexture(c);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(2.4, 1.8);

  const bump = new THREE.CanvasTexture(b);
  bump.wrapS = THREE.RepeatWrapping;
  bump.wrapT = THREE.RepeatWrapping;
  bump.repeat.set(2.4, 1.8);

  return { map, bump };
}

/** 柔和半透明水波凹凸贴图 */
function createWaterNormalCanvas(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = '#808080';
  ctx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 60; i++) {
    const x = (i * 47) % 256;
    const y = (i * 83) % 256;
    const g = ctx.createRadialGradient(x, y, 2, x, y, 24);
    g.addColorStop(0, 'rgba(220,220,220,0.25)');
    g.addColorStop(1, 'rgba(128,128,128,0)');
    ctx.fillStyle = g;
    ctx.fillRect(x - 24, y - 24, 48, 48);
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = THREE.RepeatWrapping;
  t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(6, 4);
  return t;
}

/** 建筑底部柔和接触阴影贴片纹理（微缩模型真实感秘诀） */
export function createContactShadowTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext('2d')!;
  const g = ctx.createRadialGradient(64, 64, 10, 64, 64, 62);
  g.addColorStop(0, 'rgba(10, 8, 6, 0.52)');
  g.addColorStop(0.6, 'rgba(10, 8, 6, 0.22)');
  g.addColorStop(1, 'rgba(10, 8, 6, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  return new THREE.CanvasTexture(c);
}

/** 柔和体积蒸汽云团贴图（替换硬球粒子） */
export function createSoftSmokeTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext('2d')!;
  const g = ctx.createRadialGradient(64, 64, 4, 64, 64, 60);
  g.addColorStop(0, 'rgba(255, 255, 255, 0.72)');
  g.addColorStop(0.45, 'rgba(245, 248, 252, 0.35)');
  g.addColorStop(1, 'rgba(245, 248, 252, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  return new THREE.CanvasTexture(c);
}

/** 红白航空警示环烟囱纹理 */
export function createChimneyStripeTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 64;
  c.height = 256;
  const ctx = c.getContext('2d')!;
  const bands = 8;
  const bh = 256 / bands;
  for (let i = 0; i < bands; i++) {
    ctx.fillStyle = i % 2 === 0 ? '#c83228' : '#e8e4dc';
    ctx.fillRect(0, i * bh, 64, bh);
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

/** 蓝色太阳能光伏板格栅纹理 */
export function createSolarPanelTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = '#142952';
  ctx.fillRect(0, 0, 128, 128);
  ctx.strokeStyle = 'rgba(147, 197, 253, 0.45)';
  ctx.lineWidth = 2;
  for (let i = 1; i < 4; i++) {
    ctx.beginPath();
    ctx.moveTo(i * 32, 0);
    ctx.lineTo(i * 32, 128);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, i * 32);
    ctx.lineTo(128, i * 32);
    ctx.stroke();
  }
  ctx.strokeStyle = '#cbd5e1';
  ctx.lineWidth = 5;
  ctx.strokeRect(0, 0, 128, 128);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
