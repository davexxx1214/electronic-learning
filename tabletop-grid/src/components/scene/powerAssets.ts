import * as THREE from 'three';
import { addRuralFeeder } from '@/components/scene/gridModels';
import {
  BOARD_D,
  BOARD_W,
  WATER_LEVEL,
  createChimneyStripeTexture,
  createSolarPanelTexture,
  getTerrainHeight,
  isInWater,
  noise2D,
  riverCenterX,
} from '@/components/scene/terrainAndTextures';

/** 两点间生成一根细钢杆（用于镂空格构铁塔与变电站架构） */
function makeStrut(a: THREE.Vector3, b: THREE.Vector3, radius: number, mat: THREE.Material): THREE.Mesh {
  const dir = new THREE.Vector3().subVectors(b, a);
  const len = dir.length();
  const geo = new THREE.CylinderGeometry(radius, radius, len, 5);
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.copy(a).addScaledVector(dir, 0.5);
  mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
  mesh.castShadow = true;
  return mesh;
}

function addBox(parent: THREE.Group, size: [number, number, number], at: [number, number, number], mat: THREE.Material): THREE.Mesh {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(...size), mat);
  mesh.position.set(...at);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}

/**
 * 1. 精工镂空四肢格构式高压输电铁塔（主肢 + 交叉斜腹杆 + 双层横担 + 陶瓷绝缘子串）
 */
export function createLatticeTower(height = 1.85): THREE.Group {
  const g = new THREE.Group();
  const steelMat = new THREE.MeshStandardMaterial({
    color: 0xd8dee6,
    metalness: 0.72,
    roughness: 0.3,
  });
  const insulMat = new THREE.MeshStandardMaterial({
    color: 0x7c2d12,
    roughness: 0.35,
    metalness: 0.15,
  });

  // 4 层截面尺寸（底部宽、中部收腰、顶部窄）
  const levels: { y: number; r: number }[] = [
    { y: 0.0, r: 0.25 },
    { y: height * 0.32, r: 0.16 },
    { y: height * 0.64, r: 0.11 },
    { y: height * 0.92, r: 0.075 },
    { y: height * 1.04, r: 0.015 }, // 避雷针尖顶
  ];

  const corners = (lv: { y: number; r: number }) => [
    new THREE.Vector3(-lv.r, lv.y, -lv.r),
    new THREE.Vector3(lv.r, lv.y, -lv.r),
    new THREE.Vector3(lv.r, lv.y, lv.r),
    new THREE.Vector3(-lv.r, lv.y, lv.r),
  ];

  for (let i = 0; i < levels.length - 1; i++) {
    const c0 = corners(levels[i]);
    const c1 = corners(levels[i + 1]);
    for (let k = 0; k < 4; k++) {
      // 4 根主肢角钢
      g.add(makeStrut(c0[k], c1[k], 0.016, steelMat));
      // 水平横撑 + 单面斜腹杆构成逼真镂空格构
      if (i < levels.length - 2) {
        const nk = (k + 1) % 4;
        g.add(makeStrut(c1[k], c1[nk], 0.011, steelMat));
        g.add(makeStrut(c0[k], c1[nk], 0.009, steelMat));
        g.add(makeStrut(c0[nk], c1[k], 0.009, steelMat));
      }
    }
  }

  // 双层三角形悬垂横担（上层较窄、下层较宽）+ 陶瓷悬垂绝缘子串
  const addCrossArm = (y: number, halfSpan: number) => {
    const left = new THREE.Vector3(-halfSpan, y, 0);
    const right = new THREE.Vector3(halfSpan, y, 0);
    const topCenter = new THREE.Vector3(0, y + 0.14, 0);
    g.add(makeStrut(left, right, 0.014, steelMat));
    g.add(makeStrut(left, topCenter, 0.011, steelMat));
    g.add(makeStrut(right, topCenter, 0.011, steelMat));

    // 两端悬垂绝缘子
    for (const sx of [-halfSpan * 0.92, halfSpan * 0.92]) {
      const ins = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.14, 6), insulMat);
      ins.position.set(sx, y - 0.08, 0);
      g.add(ins);
    }
  };
  addCrossArm(height * 0.88, 0.42);
  addCrossArm(height * 0.68, 0.56);

  return g;
}

/**
 * 2. 精工火电厂（真正的双曲收腰冷却塔 + 红白分段烟囱 + 汽机主厂房 + 煤堆 + 运煤小火车）
 */
export function createThermalPowerPlant(shadowTex: THREE.CanvasTexture): {
  group: THREE.Group;
  steamAnchors: THREE.Vector3[];
  windowMat: THREE.MeshStandardMaterial;
} {
  const g = new THREE.Group();
  const baseX = -9.4;
  const baseZ = 3.2;
  const baseY = getTerrainHeight(baseX, baseZ);
  g.position.set(baseX, baseY, baseZ);

  // 灰色混凝土地坪
  const pad = new THREE.Mesh(
    new THREE.BoxGeometry(3.8, 0.06, 2.9),
    new THREE.MeshStandardMaterial({ color: 0x858078, roughness: 0.96 })
  );
  pad.position.set(0.15, 0.02, 0.1);
  pad.receiveShadow = true;
  g.add(pad);

  const towerHeight = 1.44;
  const shellBase = 0.19;
  const profile = Array.from({ length: 21 }, (_, i) => {
    const t = i / 20;
    const flare = t <= 0.72 ? 0.19 * ((0.72 - t) / 0.72) ** 1.68 : 0.05 * ((t - 0.72) / 0.28) ** 1.6;
    return new THREE.Vector2(0.27 + flare, t * towerHeight);
  });
  const wallThickness = 0.022;
  const innerProfile = profile.map(({ x, y }) => new THREE.Vector2(x - wallThickness, y)).reverse();
  const coolingGeo = new THREE.LatheGeometry(profile, 36);
  const innerGeo = new THREE.LatheGeometry(innerProfile, 36);
  const lipGeo = new THREE.TorusGeometry(profile[profile.length - 1].x - wallThickness / 2, 0.017, 8, 40);
  const floorGeo = new THREE.CircleGeometry(profile[0].x - 0.015, 36);
  const concreteMat = new THREE.MeshStandardMaterial({ color: 0xc6bbab, roughness: 0.89 });
  const innerMat = new THREE.MeshStandardMaterial({ color: 0x8d8071, roughness: 0.97 });
  const lipMat = new THREE.MeshStandardMaterial({ color: 0xd1c6b2, roughness: 0.86 });
  const braceMat = new THREE.MeshStandardMaterial({ color: 0x989082, roughness: 0.95 });

  const steamAnchors: THREE.Vector3[] = [];
  for (const [dx, dz] of [[-1.28, 0.62], [-0.43, 0.22]]) {
    const tower = new THREE.Mesh(coolingGeo, concreteMat);
    tower.position.set(dx, shellBase, dz);
    tower.castShadow = true;
    tower.receiveShadow = true;
    g.add(tower);

    const lining = new THREE.Mesh(innerGeo, innerMat);
    lining.position.copy(tower.position);
    lining.receiveShadow = true;
    g.add(lining);
    const lip = new THREE.Mesh(lipGeo, lipMat);
    lip.rotation.x = -Math.PI / 2;
    lip.position.set(dx, shellBase + towerHeight, dz);
    lip.castShadow = true;
    g.add(lip);
    const floor = new THREE.Mesh(floorGeo, innerMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.set(dx, 0.056, dz);
    floor.receiveShadow = true;
    g.add(floor);

    for (let i = 0; i < 14; i++) {
      const footAngle = i * Math.PI * 2 / 14;
      const headAngle = footAngle + (i % 2 ? -0.095 : 0.095);
      const foot = new THREE.Vector3(dx + 0.49 * Math.cos(footAngle), 0.056, dz + 0.49 * Math.sin(footAngle));
      const head = new THREE.Vector3(dx + 0.447 * Math.cos(headAngle), shellBase + 0.01, dz + 0.447 * Math.sin(headAngle));
      g.add(makeStrut(foot, head, 0.024, braceMat));
    }

    // 底部人字支撑阴影环
    const shadow = new THREE.Mesh(
      new THREE.PlaneGeometry(1.35, 1.35),
      new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false })
    );
    shadow.rotation.x = -Math.PI / 2;
    shadow.position.set(dx, 0.06, dz);
    g.add(shadow);

    steamAnchors.push(new THREE.Vector3(baseX + dx, baseY + shellBase + towerHeight + 0.04, baseZ + dz));
  }

  // 红白 8 段航空警示环高烟囱
  const chimneyTex = createChimneyStripeTexture();
  const chimney = new THREE.Mesh(
    new THREE.CylinderGeometry(0.095, 0.175, 2.35, 18),
    new THREE.MeshStandardMaterial({ map: chimneyTex, roughness: 0.62 })
  );
  chimney.position.set(-1.55, 1.22, -1.06);
  chimney.castShadow = true;
  g.add(chimney);

  const hallMat = new THREE.MeshStandardMaterial({ color: 0xcdc3b0, roughness: 0.86 });
  const wallMat = new THREE.MeshStandardMaterial({ color: 0x9daab0, roughness: 0.87 });
  const roofMat = new THREE.MeshStandardMaterial({ color: 0x4c5c62, roughness: 0.76, metalness: 0.13 });
  const trimMat = new THREE.MeshStandardMaterial({ color: 0x969c97, roughness: 0.82 });
  const glassMat = new THREE.MeshStandardMaterial({
    color: 0xb4a57f,
    emissive: 0xe0a354,
    emissiveIntensity: 0.3,
    roughness: 0.47,
  });

  addBox(g, [1.35, 1.30, 0.84], [-0.95, 0.71, -0.73], wallMat);
  addBox(g, [1.47, 0.07, 0.96], [-0.95, 1.39, -0.73], roofMat);
  for (const y of [0.29, 0.61, 0.93, 1.25]) {
    addBox(g, [1.37, 0.034, 0.86], [-0.95, y, -0.73], trimMat);
  }
  for (const x of [-1.54, -0.36]) {
    addBox(g, [0.07, 1.24, 0.052], [x, 0.69, -0.298], trimMat);
  }

  addBox(g, [1.43, 0.66, 0.73], [0.75, 0.39, 0.84], hallMat);
  for (const side of [-1, 1]) {
    const slope = addBox(g, [1.53, 0.045, 0.45], [0.75, 0.79, 0.84 + side * 0.198], roofMat);
    slope.rotation.x = side * 0.30;
  }
  addBox(g, [1.46, 0.048, 0.76], [0.75, 0.18, 0.84], trimMat);
  addBox(g, [0.27, 0.25, 0.025], [1.23, 0.19, 1.215], roofMat);

  const panes = new THREE.InstancedMesh(new THREE.BoxGeometry(0.095, 0.115, 0.014), glassMat, 40);
  const windowTransform = new THREE.Object3D();
  let windowIndex = 0;
  for (const y of [0.35, 0.55]) {
    for (const z of [0.468, 1.212]) {
      for (let i = 0; i < 10; i++) {
        windowTransform.position.set(0.13 + i * 0.137, y, z);
        windowTransform.updateMatrix();
        panes.setMatrixAt(windowIndex++, windowTransform.matrix);
      }
    }
  }
  panes.receiveShadow = true;
  g.add(panes);

  const galleryStart = new THREE.Vector3(1.75, 0.91, 1.04);
  const galleryEnd = new THREE.Vector3(-0.40, 1.18, -0.28);
  const gallery = new THREE.Mesh(new THREE.BoxGeometry(galleryStart.distanceTo(galleryEnd), 0.125, 0.17), roofMat);
  gallery.position.copy(galleryStart).lerp(galleryEnd, 0.5);
  gallery.quaternion.setFromUnitVectors(new THREE.Vector3(1, 0, 0), galleryEnd.clone().sub(galleryStart).normalize());
  gallery.castShadow = true;
  g.add(gallery);
  addBox(g, [0.066, 0.86, 0.08], [1.75, 0.47, 1.04], trimMat);

  // 黑色煤场煤堆
  const coalMat = new THREE.MeshStandardMaterial({ color: 0x1e1f22, roughness: 0.96, flatShading: true });
  for (const [x, z, scale] of [[1.73, 0.89, 1], [1.87, 1.08, 0.63], [1.59, 1.17, 0.52]]) {
    const coal = new THREE.Mesh(new THREE.ConeGeometry(0.27, 0.29, 7), coalMat);
    coal.position.set(x, 0.05 + 0.145 * scale, z);
    coal.scale.setScalar(scale);
    coal.castShadow = true;
    g.add(coal);
  }

  // 厂前微缩运煤小火车（铁轨 + 红黑机车 + 两节煤车厢）
  const railMat = new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.7, roughness: 0.4 });
  for (const rz of [1.48, 1.62]) {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.025, 0.022), railMat);
    rail.position.set(0.2, 0.06, rz);
    g.add(rail);
  }
  const trainGroup = new THREE.Group();
  trainGroup.position.set(0.3, 0.14, 1.55);
  // 红黑机车头
  const locoBody = new THREE.Mesh(
    new THREE.BoxGeometry(0.48, 0.18, 0.18),
    new THREE.MeshStandardMaterial({ color: 0xb91c1c, roughness: 0.45, metalness: 0.25 })
  );
  locoBody.position.set(0.55, 0.05, 0);
  locoBody.castShadow = true;
  trainGroup.add(locoBody);
  const locoCab = new THREE.Mesh(
    new THREE.BoxGeometry(0.18, 0.12, 0.17),
    new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.5 })
  );
  locoCab.position.set(0.46, 0.17, 0);
  trainGroup.add(locoCab);
  // 两节运煤车厢
  for (const cx of [0.02, -0.44]) {
    const car = new THREE.Mesh(
      new THREE.BoxGeometry(0.4, 0.14, 0.17),
      new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.65 })
    );
    car.position.set(cx, 0.03, 0);
    car.castShadow = true;
    trainGroup.add(car);
    const load = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.05, 0.14), coalMat);
    load.position.set(cx, 0.11, 0);
    trainGroup.add(load);
  }
  g.add(trainGroup);

  return { group: g, steamAnchors, windowMat: glassMat };
}

/**
 * 3. 精工水电大坝与 5 台现代流线型风力发电机
 */
export function createHydroAndWindAssets(): { group: THREE.Group; windRotors: THREE.Group[] } {
  const g = new THREE.Group();

  // 混凝土重力水电站大坝（跨河谷出口，带 3 座深灰泄洪闸门 + 坝顶检修桥 + 下游白色跌水水幕）
  const damGroup = new THREE.Group();
  const damX = -6.95;
  const damZ = -1.35;
  damGroup.position.set(damX, WATER_LEVEL + 0.34, damZ);
  damGroup.rotation.y = 0.24;

  const damMat = new THREE.MeshStandardMaterial({ color: 0xc9c3b6, roughness: 0.8 });
  const damBody = new THREE.Mesh(new THREE.BoxGeometry(2.35, 0.84, 0.48), damMat);
  damBody.castShadow = true;
  damBody.receiveShadow = true;
  damGroup.add(damBody);

  // 坝顶微突出检修桥面
  const crest = new THREE.Mesh(
    new THREE.BoxGeometry(2.42, 0.09, 0.56),
    new THREE.MeshStandardMaterial({ color: 0x9b9589, roughness: 0.85 })
  );
  crest.position.y = 0.43;
  damGroup.add(crest);

  // 3 扇泄洪闸孔 + 清晰白色跌水水幕
  const gateMat = new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.5, roughness: 0.4 });
  const foamMat = new THREE.MeshStandardMaterial({
    color: 0xe0f2fe,
    emissive: 0x38bdf8,
    emissiveIntensity: 0.15,
    transparent: true,
    opacity: 0.85,
    roughness: 0.25,
  });
  for (const gx of [-0.6, 0, 0.6]) {
    const gate = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.46, 0.1), gateMat);
    gate.position.set(gx, 0.04, 0.24);
    damGroup.add(gate);

    const waterFall = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.46, 0.18), foamMat);
    waterFall.position.set(gx, -0.18, 0.3);
    damGroup.add(waterFall);
  }
  g.add(damGroup);

  // 5 台流线型白色风力发电机（精准贴合山脊高度）
  const windRotors: THREE.Group[] = [];
  const windXZ: [number, number][] = [
    [-9.1, -4.6], [-7.8, -4.9], [-6.4, -4.6], [-5.1, -5.0], [-3.8, -4.9],
  ];
  const windMat = new THREE.MeshStandardMaterial({ color: 0xf4f6f8, roughness: 0.32, metalness: 0.22 });

  for (const [wx, wz] of windXZ) {
    const wy = getTerrainHeight(wx, wz);
    const unit = new THREE.Group();
    unit.position.set(wx, wy - 0.04, wz);

    // 锥形风电塔筒
    const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.068, 1.55, 10), windMat);
    mast.position.y = 0.77;
    mast.castShadow = true;
    unit.add(mast);

    // 机舱
    const nacelle = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.11, 0.26), windMat);
    nacelle.position.set(0, 1.55, -0.03);
    unit.add(nacelle);

    // 转子叶轮（整流鼻锥 + 3 片变截面空气动力学叶片）
    const rotor = new THREE.Group();
    rotor.position.set(0, 1.55, 0.11);
    const hub = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.14, 10), windMat);
    hub.rotation.x = Math.PI / 2;
    rotor.add(hub);

    for (let b = 0; b < 3; b++) {
      const pivot = new THREE.Group();
      pivot.rotation.z = (b * Math.PI * 2) / 3;
      const blade = new THREE.Mesh(new THREE.ConeGeometry(0.042, 0.82, 4), windMat);
      blade.scale.set(1, 1, 0.25);
      blade.position.y = 0.42;
      blade.castShadow = true;
      pivot.add(blade);
      rotor.add(pivot);
    }
    unit.add(rotor);
    g.add(unit);
    windRotors.push(rotor);
  }

  return { group: g, windRotors };
}

/**
 * 4. 精工微缩变电站（碎石场坪 + 带散热片与瓷套管主变压器 + 双排白色门型母线架构 + 状态塔灯）
 */
export function createDetailedSubstation(
  pos: [number, number, number],
  shadowTex: THREE.CanvasTexture,
  gravel: THREE.Texture,
  cabinet?: THREE.Group,
): { group: THREE.Group; beaconMat: THREE.MeshStandardMaterial } {
  const g = new THREE.Group();
  g.position.set(pos[0], pos[1], pos[2]);

  // 接触阴影
  const shadow = new THREE.Mesh(
    new THREE.PlaneGeometry(1.9, 1.55),
    new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false })
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = 0.01;
  g.add(shadow);

  const borderMat = new THREE.MeshStandardMaterial({ color: 0x9f998c, roughness: 0.96 });
  addBox(g, [1.68, 0.063, 1.30], [0, 0.026, 0], borderMat);
  const pad = new THREE.Mesh(new THREE.PlaneGeometry(1.61, 1.23), new THREE.MeshStandardMaterial({
    color: 0xb4a78f, map: gravel, bumpMap: gravel, bumpScale: 0.022, roughness: 0.96,
  }));
  pad.rotation.x = -Math.PI / 2;
  pad.position.y = 0.060;
  pad.receiveShadow = true;
  g.add(pad);

  const fenceMat = new THREE.MeshStandardMaterial({ color: 0x657069, roughness: 0.76, metalness: 0.23 });
  const fencePosts = [
    ...[-0.75, -0.39, 0, 0.39, 0.75].map((x) => [x, -0.58]),
    ...[-0.75, -0.39, 0.26, 0.57, 0.75].map((x) => [x, 0.58]),
    ...[-0.29, 0, 0.29].flatMap((z) => [[-0.75, z], [0.75, z]]),
  ];
  const posts = new THREE.InstancedMesh(new THREE.BoxGeometry(0.022, 0.20, 0.022), fenceMat, fencePosts.length);
  const matrix = new THREE.Matrix4();
  fencePosts.forEach(([x, z], i) => posts.setMatrixAt(i, matrix.makeTranslation(x, 0.16, z)));
  posts.castShadow = true;
  g.add(posts);
  for (const y of [0.125, 0.235]) {
    addBox(g, [1.50, 0.012, 0.012], [0, y, -0.58], fenceMat);
    addBox(g, [0.36, 0.012, 0.012], [-0.57, y, 0.58], fenceMat);
    addBox(g, [0.49, 0.012, 0.012], [0.505, y, 0.58], fenceMat);
    for (const x of [-0.75, 0.75]) addBox(g, [0.012, 0.012, 1.16], [x, y, 0], fenceMat);
  }

  // 精工主变压器（油箱 + 两侧散热片 + 顶部圆柱油枕 + 3 根高压瓷套管）
  const txGroup = new THREE.Group();
  txGroup.position.set(-0.34, 0.07, 0.08);
  const txMat = new THREE.MeshStandardMaterial({ color: 0x4b5563, metalness: 0.48, roughness: 0.45 });
  const tank = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.34, 0.34), txMat);
  tank.position.y = 0.17;
  tank.castShadow = true;
  txGroup.add(tank);

  // 散热片鳍
  for (let i = -2; i <= 2; i++) {
    const fin = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.26, 0.42), txMat);
    fin.position.set(i * 0.08, 0.17, 0);
    txGroup.add(fin);
  }
  // 圆柱储油枕
  const conservator = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.32, 10), txMat);
  conservator.rotation.z = Math.PI / 2;
  conservator.position.set(0, 0.4, -0.09);
  txGroup.add(conservator);

  // 3 根棕红高压瓷套管
  const bushingMat = new THREE.MeshStandardMaterial({ color: 0x9a3412, roughness: 0.3, metalness: 0.2 });
  for (const bx of [-0.12, 0, 0.12]) {
    const bush = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.024, 0.16, 6), bushingMat);
    bush.position.set(bx, 0.41, 0.06);
    txGroup.add(bush);
  }
  g.add(txGroup);

  if (cabinet) {
    const serviceCabinet = cabinet.clone();
    serviceCabinet.position.set(-0.63, 0.07, 0.42);
    serviceCabinet.rotation.y = Math.PI / 12;
    g.add(serviceCabinet);
  }

  // The rear crossbeam carries the three transmission conductors at y=0.78, z=-0.34.
  const frameMat = new THREE.MeshStandardMaterial({ color: 0xbec5c2, metalness: 0.54, roughness: 0.48 });
  for (const [z, y] of [[-0.34, 0.78], [-0.03, 0.64]]) {
    for (const x of [-0.66, 0.66]) {
      addBox(g, [0.043, y - 0.07, 0.043], [x, (y + 0.07) / 2, z], frameMat);
      addBox(g, [0.14, 0.032, 0.14], [x, 0.079, z], borderMat);
      const knee = addBox(g, [0.03, 0.23, 0.03], [x * 0.89, y - 0.075, z], frameMat);
      knee.rotation.z = -Math.sign(x) * Math.PI / 4;
    }
    addBox(g, [1.42, 0.038, 0.046], [0, y, z], frameMat);
    addBox(g, [1.42, 0.021, 0.029], [0, y + 0.066, z], frameMat);
    for (let i = 0; i < 8; i++) {
      const x = -0.61 + i * 0.16;
      const web = addBox(g, [0.019, 0.13, 0.022], [x + 0.08, y + 0.033, z], frameMat);
      web.rotation.z = (i % 2 ? -1 : 1) * 1.02;
    }
  }

  for (const ix of [0.16, 0.32, 0.48]) {
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.022, 0.28, 6), bushingMat);
    post.position.set(ix, 0.21, -0.05);
    g.add(post);
    for (let i = 0; i < 4; i++) {
      const flange = new THREE.Mesh(new THREE.CylinderGeometry(0.034, 0.033, 0.012, 8), bushingMat);
      flange.position.set(ix, 0.145 + i * 0.048, -0.05);
      g.add(flange);
    }
  }

  // 精致电压状态指示灯柱
  const beaconMat = new THREE.MeshStandardMaterial({
    color: 0x34d399,
    emissive: 0x10b981,
    emissiveIntensity: 0.95,
    roughness: 0.2,
  });
  const beaconPole = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.025, 0.26, 6), frameMat);
  beaconPole.position.set(0.56, 0.2, 0.36);
  g.add(beaconPole);
  const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.095, 14, 14), beaconMat);
  beacon.position.set(0.56, 0.36, 0.36);
  g.add(beacon);

  return { group: g, beaconMat };
}

/**
 * 5. 精工小镇（14 栋多户型微缩民居）、重工业工厂与东郊新城光伏站
 */
export function createTownFactoryCity(shadowTex: THREE.CanvasTexture): {
  group: THREE.Group;
  townWindowMats: THREE.MeshStandardMaterial[];
  factoryWindowMats: THREE.MeshStandardMaterial[];
  cityWindowMats: THREE.MeshStandardMaterial[];
} {
  const g = new THREE.Group();
  const townWindowMats: THREE.MeshStandardMaterial[] = [];
  const factoryWindowMats: THREE.MeshStandardMaterial[] = [];
  const cityWindowMats: THREE.MeshStandardMaterial[] = [];

  const makeGableHouse = (
    winArr: THREE.MeshStandardMaterial[],
    w: number,
    h: number,
    d: number,
    wallHex: number,
    roofHex: number
  ) => {
    const hg = new THREE.Group();
    const wallMat = new THREE.MeshStandardMaterial({ color: wallHex, roughness: 0.85 });
    const roofMat = new THREE.MeshStandardMaterial({ color: roofHex, roughness: 0.72 });
    const winMat = new THREE.MeshStandardMaterial({
      color: 0xffd782,
      emissive: 0xffae38,
      emissiveIntensity: 1.0,
      roughness: 0.25,
    });
    winArr.push(winMat);

    // 柔和底部阴影
    const sh = new THREE.Mesh(
      new THREE.PlaneGeometry(w * 1.45, d * 1.45),
      new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false })
    );
    sh.rotation.x = -Math.PI / 2;
    sh.position.y = 0.01;
    hg.add(sh);

    const body = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), wallMat);
    body.position.y = h / 2;
    body.castShadow = true;
    body.receiveShadow = true;
    hg.add(body);

    // 双坡挑檐屋顶（棱柱）
    const roofGeo = new THREE.ConeGeometry(Math.max(w, d) * 0.78, h * 0.68, 4);
    const roof = new THREE.Mesh(roofGeo, roofMat);
    roof.position.y = h + h * 0.34 - 0.02;
    roof.rotation.y = Math.PI / 4;
    roof.castShadow = true;
    hg.add(roof);

    // 迷你屋顶小烟囱
    const chim = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.16, 0.07), wallMat);
    chim.position.set(w * 0.22, h + h * 0.42, 0);
    hg.add(chim);

    // 四面分格发光窗户
    for (const wx of [-w * 0.22, w * 0.22]) {
      const win = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.1, d + 0.02), winMat);
      win.position.set(wx, h * 0.56, 0);
      hg.add(win);
    }
    const sideWin = new THREE.Mesh(new THREE.BoxGeometry(w + 0.02, 0.1, 0.12), winMat);
    sideWin.position.set(0, h * 0.56, 0);
    hg.add(sideWin);

    return hg;
  };

  // 14 栋错落有致的山谷小镇民居（B3 周边）
  const wallPalette = [0xede5d8, 0xe3d7c3, 0xf2ece1, 0xd9cbb8];
  const roofPalette = [0x934730, 0x77372d, 0x49535a, 0x9b573a, 0x5c4636];
  const townLayout: [number, number, number, number, number][] = [
    [-3.7, 4.4, 0.52, 0.38, 0.15], [-3.0, 4.6, 0.46, 0.42, -0.1], [-2.3, 4.4, 0.56, 0.36, 0.25],
    [-1.5, 4.5, 0.48, 0.44, -0.05], [-0.8, 4.6, 0.50, 0.38, 0.18], [-3.4, 5.2, 0.48, 0.36, 0.4],
    [-2.7, 5.4, 0.54, 0.42, -0.2], [-1.9, 5.3, 0.46, 0.36, 0.12], [-1.2, 5.4, 0.52, 0.40, -0.25],
    [-0.4, 5.2, 0.44, 0.34, 0.3], [-3.9, 5.8, 0.45, 0.32, 0.05], [-2.4, 5.9, 0.48, 0.34, -0.15],
    [-1.5, 5.9, 0.44, 0.35, 0.22], [-0.9, 3.8, 0.42, 0.34, -0.35],
  ];
  townLayout.forEach(([hx, hz, w, h, rot], idx) => {
    const house = makeGableHouse(
      townWindowMats,
      w,
      h,
      w * 0.82,
      wallPalette[idx % wallPalette.length],
      roofPalette[idx % roofPalette.length]
    );
    house.position.set(hx, getTerrainHeight(hx, hz) - 0.01, hz);
    house.rotation.y = rot;
    g.add(house);
  });

  // 重工业工厂区（B4）：多跨锯齿工业厂房 + 3 座银灰立式储罐 + 工业高烟囱
  const facX = 2.9;
  const facZ = 4.75;
  const facGroup = new THREE.Group();
  facGroup.position.set(facX, getTerrainHeight(facX, facZ), facZ);

  const facPad = new THREE.Mesh(
    new THREE.BoxGeometry(3.4, 0.05, 1.85),
    new THREE.MeshStandardMaterial({ color: 0x4b5156, roughness: 0.92 })
  );
  facPad.position.set(-0.2, 0.02, 0);
  facPad.receiveShadow = true;
  facGroup.add(facPad);

  const facWall = new THREE.MeshStandardMaterial({ color: 0xd8dce0, roughness: 0.78 });
  const facRoof = new THREE.MeshStandardMaterial({ color: 0x2c3642, roughness: 0.65, metalness: 0.3 });
  const facWinMat = new THREE.MeshStandardMaterial({
    color: 0xfde68a,
    emissive: 0xf59e0b,
    emissiveIntensity: 1.0,
  });
  factoryWindowMats.push(facWinMat);

  // 3 跨锯齿形工业主厂房
  for (let i = 0; i < 3; i++) {
    const bx = -0.35 + i * 0.68;
    const bay = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.56, 1.12), facWall);
    bay.position.set(bx, 0.31, 0);
    bay.castShadow = true;
    facGroup.add(bay);

    const roof = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 1.14, 3), facRoof);
    roof.rotation.x = Math.PI / 2;
    roof.rotation.z = Math.PI / 6;
    roof.position.set(bx, 0.68, 0);
    roof.castShadow = true;
    facGroup.add(roof);
  }
  const facWin = new THREE.Mesh(new THREE.BoxGeometry(1.96, 0.14, 1.15), facWinMat);
  facWin.position.set(0.33, 0.38, 0);
  facGroup.add(facWin);

  // 3 座立式金属储罐 + 工业细烟囱
  const siloMat = new THREE.MeshStandardMaterial({ color: 0xcfd6de, metalness: 0.62, roughness: 0.32 });
  for (const [sx, sz] of [[-1.15, -0.22], [-1.52, -0.22], [-1.34, 0.25]]) {
    const silo = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.78, 16), siloMat);
    silo.position.set(sx, 0.42, sz);
    silo.castShadow = true;
    facGroup.add(silo);
    const cap = new THREE.Mesh(new THREE.SphereGeometry(0.18, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2), siloMat);
    cap.position.set(sx, 0.81, sz);
    facGroup.add(cap);
  }
  const facChim = new THREE.Mesh(
    new THREE.CylinderGeometry(0.06, 0.1, 1.45, 12),
    new THREE.MeshStandardMaterial({ color: 0x991b1b, roughness: 0.7 })
  );
  facChim.position.set(-0.92, 0.75, -0.58);
  facChim.castShadow = true;
  facGroup.add(facChim);
  g.add(facGroup);

  // 东郊新城与太阳能光伏阵列（B5 周边）
  const solarTex = createSolarPanelTexture();
  const pvMat = new THREE.MeshStandardMaterial({
    map: solarTex,
    metalness: 0.55,
    roughness: 0.22,
  });
  const legMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.6, roughness: 0.4 });
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 4; c++) {
      const px = 6.3 + c * 0.78;
      const pz = 0.05 + r * 0.58;
      const py = getTerrainHeight(px, pz);
      const panel = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.035, 0.42), pvMat);
      panel.position.set(px, py + 0.18, pz);
      panel.rotation.x = 0.36;
      panel.castShadow = true;
      g.add(panel);
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.025, 0.18, 5), legMat);
      leg.position.set(px, py + 0.09, pz);
      g.add(leg);
    }
  }

  // 标志性圆形蓄水调压池（点缀右侧地形）
  const poolX = 5.4;
  const poolZ = -1.6;
  const poolY = getTerrainHeight(poolX, poolZ);
  const poolRim = new THREE.Mesh(
    new THREE.TorusGeometry(0.55, 0.09, 10, 24),
    new THREE.MeshStandardMaterial({ color: 0xd49b4b, roughness: 0.6 })
  );
  poolRim.rotation.x = Math.PI / 2;
  poolRim.position.set(poolX, poolY + 0.07, poolZ);
  g.add(poolRim);
  const poolWater = new THREE.Mesh(
    new THREE.CircleGeometry(0.52, 24),
    new THREE.MeshStandardMaterial({ color: 0x2c8bb0, roughness: 0.15, metalness: 0.25 })
  );
  poolWater.rotation.x = -Math.PI / 2;
  poolWater.position.set(poolX, poolY + 0.06, poolZ);
  g.add(poolWater);

  // 东郊新城 8 栋微缩居民与办公楼
  const cityCoords: [number, number, number, number][] = [
    [8.6, -3.5, 0.56, 0.46], [9.5, -3.0, 0.52, 0.56], [9.8, -4.0, 0.50, 0.42],
    [8.2, 2.3, 0.58, 0.44], [9.1, 2.5, 0.52, 0.52], [9.8, 1.9, 0.48, 0.38],
    [8.8, 3.2, 0.50, 0.38], [9.7, 3.0, 0.46, 0.40],
  ];
  cityCoords.forEach(([cx, cz, w, h], idx) => {
    const bld = makeGableHouse(
      cityWindowMats,
      w,
      h,
      w * 0.85,
      wallPalette[(idx + 1) % wallPalette.length],
      idx % 2 === 0 ? 0x3b4859 : 0x9a3d2c
    );
    bld.position.set(cx, getTerrainHeight(cx, cz) - 0.01, cz);
    bld.rotation.y = (idx % 3 - 1) * 0.18;
    g.add(bld);
  });

  return { group: g, townWindowMats, factoryWindowMats, cityWindowMats };
}

/**
 * 6. 220 棵高密度实例化森林（松树 + 阔叶树自然混植，零性能压力）+ 沥青公路与跨河拱桥
 */
export function createForestAndRoads(ruralPole?: THREE.Group): THREE.Group {
  const g = new THREE.Group();
  const roadCurve2D = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-9.2, 0, 4.72),
    new THREE.Vector3(-6.2, 0, 4.55),
    new THREE.Vector3(-3.8, 0, 4.02),
    new THREE.Vector3(-0.2, 0, 3.92),
    new THREE.Vector3(3.4, 0, 3.85),
    new THREE.Vector3(6.9, 0, 3.25),
    new THREE.Vector3(10.3, 0, 2.35),
  ]);
  const roadSteps = 72;
  const roadHalfW = 0.18;
  const roadPoints = roadCurve2D.getPoints(roadSteps);

  // 220 棵实例化树林（避开水面、建筑区、农田与边界）
  const exclusionZones: { x: number; z: number; rx: number; rz: number }[] = [
    { x: -9.3, z: 3.1, rx: 2.5, rz: 2.0 },  // 火电
    { x: -5.2, z: -2.2, rx: 1.5, rz: 1.2 }, // B2
    { x: -2.1, z: 4.5, rx: 2.7, rz: 2.1 },  // 小镇
    { x: 2.7, z: 4.2, rx: 2.5, rz: 1.9 },   // 工厂
    { x: 8.2, z: -1.4, rx: 2.6, rz: 2.5 },  // 新城光伏
    { x: 8.8, z: 2.5, rx: 1.7, rz: 1.4 },   // 新城南组团
    { x: 5.4, z: -1.6, rx: 1.0, rz: 1.0 },  // 调压池
    { x: -1.0, z: 0.5, rx: 1.5, rz: 0.9 },  // 农田1
    { x: 1.8, z: -0.6, rx: 1.4, rz: 0.9 },  // 农田2
    { x: 4.7, z: 1.2, rx: 1.2, rz: 0.8 },   // 农田3
    { x: 7.3, z: 4.7, rx: 1.8, rz: 0.9 },   // 东南农田4
  ];

  const pineTransforms: { x: number; y: number; z: number; s: number; c: THREE.Color }[] = [];
  const oakTransforms: { x: number; y: number; z: number; s: number; c: THREE.Color }[] = [];

  const pineColors = [0x2d492f, 0x3a5638, 0x304330, 0x476444];
  const oakColors = [0x48613a, 0x596e3b, 0x6b7645, 0x847647];
  const terrainClear = (x: number, z: number) => !isInWater(x, z) && !exclusionZones.some((zone) => (
    Math.hypot((x - zone.x) / zone.rx, (z - zone.z) / zone.rz) < 1.05
  )) && !roadPoints.some((point) => (point.x - x) ** 2 + (point.z - z) ** 2 < 0.35 ** 2);

  // 确定性伪随机网格抖动采样生成 250 棵树
  for (let i = 0; i < 480; i++) {
    const rx = (noise2D(i * 1.73, 0.5) - 0.5) * (BOARD_W - 1.4);
    const rz = (noise2D(0.8, i * 2.19) - 0.5) * (BOARD_D - 1.4);
    if (!terrainClear(rx, rz)) continue;
    const ty = getTerrainHeight(rx, rz);
    if (ty > 2.35) continue; // 山巅裸岩不长树

    const sc = 0.65 + noise2D(rx * 2.1, rz * 2.1) * 0.65;
    if (ty > 0.75 || i % 3 !== 0) {
      pineTransforms.push({
        x: rx,
        y: ty,
        z: rz,
        s: sc,
        c: new THREE.Color(pineColors[i % pineColors.length]),
      });
    } else {
      oakTransforms.push({
        x: rx,
        y: ty,
        z: rz,
        s: sc,
        c: new THREE.Color(oakColors[i % oakColors.length]),
      });
    }
    if (pineTransforms.length + oakTransforms.length >= 250) break;
  }

  // Small groves break up the banks and the foreground around the plant road.
  for (const [cx, cz, width, depth] of [[-7.42, 5.54, 1.23, 0.75], [-10.43, 5.68, 0.83, 0.65], [-5.23, 1.24, 0.8, 1.3], [-7.58, 1.01, 0.67, 0.95]]) {
    for (let i = 0; i < 13; i++) {
      const seed = i * 2.35 + cx * 2;
      const x = cx + (noise2D(seed, cz) - 0.5) * width;
      const z = cz + (noise2D(cx, seed + 5) - 0.5) * depth;
      if (!terrainClear(x, z)) continue;
      if (oakTransforms.some((tree) => Math.hypot(tree.x - x, tree.z - z) < 0.18)) continue;
      oakTransforms.push({ x, z, y: getTerrainHeight(x, z), s: 0.45 + noise2D(x, z) * 0.45,
        c: new THREE.Color(oakColors[i % oakColors.length]) });
    }
  }

  const dummy = new THREE.Object3D();
  const trunkMat = new THREE.MeshStandardMaterial({ color: 0x4f3522, roughness: 0.92 });
  const leafMat = new THREE.MeshStandardMaterial({ roughness: 0.94 });

  // 实例化针叶松树（树干 + 双层树冠）
  if (pineTransforms.length > 0) {
    const n = pineTransforms.length;
    const trunks = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.03, 0.05, 0.24, 5), trunkMat, n);
    const pineProfile = [[0, 0], [0.20, 0.056], [0.152, 0.18], [0.166, 0.2], [0.111, 0.34],
      [0.12, 0.36], [0.062, 0.51], [0.066, 0.53], [0, 0.70]].map(([x, y]) => new THREE.Vector2(x, y));
    const crowns = new THREE.InstancedMesh(new THREE.LatheGeometry(pineProfile, 8), leafMat, n);
    crowns.castShadow = true;
    crowns.receiveShadow = true;

    pineTransforms.forEach((t, idx) => {
      dummy.position.set(t.x, t.y + 0.1 * t.s, t.z);
      dummy.scale.setScalar(t.s);
      dummy.rotation.set(0, idx * 0.7, 0);
      dummy.updateMatrix();
      trunks.setMatrixAt(idx, dummy.matrix);

      dummy.position.set(t.x, t.y + 0.15 * t.s, t.z);
      dummy.scale.set(t.s * (0.91 + idx % 4 * 0.07), t.s, t.s * 0.94);
      dummy.updateMatrix();
      crowns.setMatrixAt(idx, dummy.matrix);
      crowns.setColorAt(idx, t.c);
    });
    g.add(trunks, crowns);
  }

  // 实例化阔叶树（球冠）
  if (oakTransforms.length > 0) {
    const n = oakTransforms.length;
    const trunks = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.035, 0.055, 0.28, 5), trunkMat, n);
    const canopy = new THREE.SphereGeometry(0.24, 9, 7);
    const verts = canopy.getAttribute('position');
    for (let i = 0; i < verts.count; i++) {
      const x = verts.getX(i), y = verts.getY(i), z = verts.getZ(i);
      const lump = 0.89 + noise2D(x * 11 + y * 6, z * 10 - y * 7) * 0.23;
      verts.setXYZ(i, x * lump, y * lump, z * lump);
    }
    canopy.computeVertexNormals();
    const crowns = new THREE.InstancedMesh(canopy, leafMat, n);
    crowns.castShadow = true;
    crowns.receiveShadow = true;

    oakTransforms.forEach((t, idx) => {
      dummy.position.set(t.x, t.y + 0.12 * t.s, t.z);
      dummy.scale.setScalar(t.s);
      dummy.rotation.set(0, idx * 1.1, 0);
      dummy.updateMatrix();
      trunks.setMatrixAt(idx, dummy.matrix);

      dummy.position.set(t.x, t.y + 0.36 * t.s, t.z);
      dummy.scale.set(t.s * 1.1, t.s * 0.9, t.s * 1.05);
      dummy.updateMatrix();
      crowns.setMatrixAt(idx, dummy.matrix);
      crowns.setColorAt(idx, t.c);
    });
    g.add(trunks, crowns);
  }

  if (ruralPole) addRuralFeeder(g, ruralPole, roadCurve2D);
  const distanceFromRiver = (point: THREE.Vector3) => Math.abs(point.x - riverCenterX(point.z));
  const crossing = roadPoints.reduce((best, point, i) => distanceFromRiver(point) < distanceFromRiver(roadPoints[best]) ? i : best, 0);
  const bridgeCenter = roadPoints[crossing];
  const roadElevation = (x: number, z: number) => {
    const fromBridge = Math.hypot(x - bridgeCenter.x, z - bridgeCenter.z);
    const arch = 0.10 * (1 - THREE.MathUtils.smoothstep(fromBridge, 0, 1.05));
    return Math.max(WATER_LEVEL + 0.23 + arch, getTerrainHeight(x, z) + 0.035);
  };
  const roadVerts: number[] = [];
  const roadIndices: number[] = [];

  for (let i = 0; i <= roadSteps; i++) {
    const t = i / roadSteps;
    const pt = roadPoints[i];
    const tan = roadCurve2D.getTangent(t);
    const nx = -tan.z;
    const nz = tan.x;
    const nLen = Math.hypot(nx, nz) || 1;
    const sx = (nx / nLen) * roadHalfW;
    const sz = (nz / nLen) * roadHalfW;

    const yL = roadElevation(pt.x - sx, pt.z - sz);
    const yR = roadElevation(pt.x + sx, pt.z + sz);
    roadVerts.push(pt.x - sx, yL, pt.z - sz);
    roadVerts.push(pt.x + sx, yR, pt.z + sz);

    if (i < roadSteps) {
      const base = i * 2;
      roadIndices.push(base, base + 1, base + 2, base + 2, base + 1, base + 3);
    }
  }
  const roadRibbonGeo = new THREE.BufferGeometry();
  roadRibbonGeo.setAttribute('position', new THREE.Float32BufferAttribute(roadVerts, 3));
  roadRibbonGeo.setIndex(roadIndices);
  roadRibbonGeo.computeVertexNormals();
  const roadMesh = new THREE.Mesh(
    roadRibbonGeo,
    new THREE.MeshStandardMaterial({
      color: 0x3b4046,
      roughness: 0.9,
      side: THREE.DoubleSide,
    })
  );
  roadMesh.receiveShadow = true;
  g.add(roadMesh);

  // 公路中心浅黄虚线标线
  const dashMat = new THREE.MeshBasicMaterial({ color: 0xd6b86a });
  for (let i = 2; i < roadSteps - 2; i += 4) {
    const t0 = i / roadSteps;
    const t1 = (i + 1.6) / roadSteps;
    const p0 = roadCurve2D.getPoint(t0);
    const p1 = roadCurve2D.getPoint(t1);
    const midX = (p0.x + p1.x) * 0.5;
    const midZ = (p0.z + p1.z) * 0.5;
    const midY = roadElevation(midX, midZ) + 0.009;
    const len = Math.hypot(p1.x - p0.x, p1.z - p0.z);
    const dash = new THREE.Mesh(new THREE.BoxGeometry(len, 0.008, 0.025), dashMat);
    dash.position.set(midX, midY, midZ);
    dash.rotation.y = -Math.atan2(p1.z - p0.z, p1.x - p0.x);
    g.add(dash);
  }

  const stoneMat = new THREE.MeshStandardMaterial({ color: 0xb3a58e, roughness: 0.91 });
  const axis = new THREE.Vector3(1, 0, 0);
  for (let i = Math.max(0, crossing - 4); i < Math.min(roadSteps, crossing + 4); i++) {
    const a = roadPoints[i].clone();
    const b = roadPoints[i + 1].clone();
    a.y = roadElevation(a.x, a.z);
    b.y = roadElevation(b.x, b.z);
    const along = b.clone().sub(a);
    const length = along.length();
    const normal = new THREE.Vector3(-along.z, 0, along.x).normalize();
    const middle = a.clone().lerp(b, 0.5);
    const deck = addBox(g, [length + 0.015, 0.075, 0.47], [middle.x, middle.y - 0.057, middle.z], stoneMat);
    deck.quaternion.setFromUnitVectors(axis, along.normalize());
    for (const side of [-0.212, 0.212]) {
      const edge = middle.clone().addScaledVector(normal, side);
      const parapet = addBox(g, [length + 0.022, 0.092, 0.043], [edge.x, edge.y + 0.035, edge.z], stoneMat);
      parapet.quaternion.copy(deck.quaternion);
    }
  }
  for (const i of [crossing - 2, crossing + 2]) {
    const foot = roadPoints[i];
    const ground = getTerrainHeight(foot.x, foot.z);
    const cap = roadElevation(foot.x, foot.z) - 0.08;
    if (cap > ground) addBox(g, [0.16, cap - ground, 0.39], [foot.x, (ground + cap) / 2, foot.z], stoneMat);
  }

  return g;
}
