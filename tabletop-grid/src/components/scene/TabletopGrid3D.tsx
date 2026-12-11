import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { BusId, LineId } from '@/core/powerFlow';
import { ExperimentId, useGridStore } from '@/store/useGridStore';
import {
  createContactShadowTexture,
  createDetailedTerrainDiorama,
  createSoftSmokeTexture,
  createWalnutDeskTextures,
  getTerrainHeight,
} from '@/components/scene/terrainAndTextures';
import {
  createDetailedSubstation,
  createForestAndRoads,
  createHydroAndWindAssets,
  createLatticeTower,
  createThermalPowerPlant,
  createTownFactoryCity,
} from '@/components/scene/powerAssets';

/** 5 座变电站精准平面坐标（与地形压平区 FLAT_PADS 完全对齐） */
const BUS_XZ: Record<BusId, [number, number]> = {
  B1: [-8.6, 2.65],  // 左下：火电厂升压站
  B2: [-5.2, -2.2],  // 左上山脚：水风联合升压站
  B3: [-2.1, 3.25],  // 中下：山谷小镇变电站
  B4: [2.6, 3.15],   // 中右下：重工业变电站
  B5: [7.9, -1.45],  // 右侧：东郊新城变电站
};

/** 按 14 个子实验设定的温和聚焦观察目标（仅平滑引导 target，绝不打断手动拖拽） */
const EXP_TARGET: Record<ExperimentId, [number, number, number]> = {
  balance: [-2.8, 0.5, 1.8],
  pf: [1.4, 0.45, 2.2],
  pu: [-4.2, 0.65, 0.5],
  ybus: [0.0, 0.5, 0.5],
  drop: [-0.8, 0.5, 1.8],
  nr: [-1.2, 0.55, 0.2],
  n1: [0.0, 0.5, 0.5],
  uhv: [2.2, 0.65, -1.2],
  freq: [-4.8, 0.9, -1.6],
  ed: [-5.8, 0.55, 1.6],
  sc: [4.8, 0.5, -0.4],
  seq: [4.8, 0.5, -0.4],
  eac: [-2.8, 0.7, -0.8],
  pv: [-1.8, 0.45, 2.6],
};

interface LineVisual {
  id: LineId;
  centerCurve: THREE.CatmullRomCurve3;
  cableMat: THREE.MeshStandardMaterial;
  hitMesh: THREE.Mesh;
  pulses: { mesh: THREE.Mesh; offset: number }[];
  pulseMat: THREE.MeshBasicMaterial;
}

interface SteamSpriteItem {
  sprite: THREE.Sprite;
  mat: THREE.SpriteMaterial;
  anchor: THREE.Vector3;
  phase: number;
  driftSeed: number;
}

/**
 * 构建一条带悬垂弧度的三相细导线路径（经过变电站架构与每座格构铁塔横担挂点）
 */
function buildSaggingConductorCurve(
  pStart: THREE.Vector3,
  pEnd: THREE.Vector3,
  towerHangPoints: THREE.Vector3[],
  sagDepth: number
): THREE.CatmullRomCurve3 {
  const anchors = [pStart, ...towerHangPoints, pEnd];
  const controlPts: THREE.Vector3[] = [];
  for (let i = 0; i < anchors.length - 1; i++) {
    const a = anchors[i];
    const b = anchors[i + 1];
    if (i === 0) controlPts.push(a.clone());
    // 跨距中点加入重力下垂形成逼真悬链线弧度
    const mid = a.clone().lerp(b, 0.5);
    const span = a.distanceTo(b);
    mid.y -= sagDepth * Math.min(1.25, span / 3.4);
    controlPts.push(mid);
    controlPts.push(b.clone());
  }
  return new THREE.CatmullRomCurve3(controlPts, false, 'catmullrom', 0.32);
}

/**
 * 方案 B：纯程序化极致精工 Three.js 3D 桌上微缩电网沙盘
 * 特性：连续起伏地形与地质剖面 + RoomEnvironment PBR 环境反射 + 镂空格构铁塔与三相真实垂度导线
 * + 双曲冷却塔/运煤火车/水电大坝/220棵树林 + 实时潮流/电压/频率/故障联动 + 桌面/手机自适应
 */
export const TabletopGrid3D: React.FC = () => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [hoveredLine, setHoveredLine] = useState<{ id: LineId; name: string; x: number; y: number } | null>(null);

  // 供 60fps 渲染循环无重建读取最新物理与界面状态
  const stateRef = useRef(useGridStore.getState());
  const flyTargetRef = useRef<THREE.Vector3 | null>(null);

  useEffect(() => {
    let prevExp = useGridStore.getState().activeExp;
    let prevStarted = useGridStore.getState().started;
    return useGridStore.subscribe((s) => {
      stateRef.current = s;
      // 切换实验或从大厅进入实验时温和引导观察焦点
      if (s.started && (s.activeExp !== prevExp || !prevStarted)) {
        const [tx, ty, tz] = EXP_TARGET[s.activeExp];
        flyTargetRef.current = new THREE.Vector3(tx, ty, tz);
      } else if (!s.started && prevStarted) {
        flyTargetRef.current = new THREE.Vector3(0.0, 0.5, 0.4);
      }
      prevExp = s.activeExp;
      prevStarted = s.started;
    });
  }, []);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const w = container.clientWidth || window.innerWidth;
    const h = container.clientHeight || window.innerHeight;

    // 1. 场景、温暖暗木工作室氛围背景与轻微景深雾
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x14100d);
    scene.fog = new THREE.FogExp2(0x14100d, 0.0115);

    const camera = new THREE.PerspectiveCamera(38, w / h, 0.2, 130);
    const applyResponsiveCamera = (width: number, height: number) => {
      const aspect = width / Math.max(1, height);
      camera.aspect = aspect;
      // 手机竖屏/窄屏自动拉远并略抬高俯角；桌面宽屏亦保持从容留白，完整框入双冷却塔、5台风机与整块木桌底座
      const isNarrow = width < 768;
      const distScale = isNarrow
        ? Math.min(1.68, Math.max(1.08, 1.32 / Math.max(0.55, aspect)))
        : 1.0;
      camera.position.set(-0.9 * distScale, 15.8 * distScale, 20.6 * distScale);
      camera.updateProjectionMatrix();
    };
    applyResponsiveCamera(w, h);

    // 2. 高品质 PBR 渲染器 + RoomEnvironment 全局环境反射贴图
    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    renderer.setSize(w, h);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.06;
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.touchAction = 'none';
    container.appendChild(renderer.domElement);

    const pmrem = new THREE.PMREMGenerator(renderer);
    const envRT = pmrem.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envRT.texture;
    scene.environmentIntensity = 0.52;

    // 3. 轨道控制器（用户一旦开始拖拽立即取消自动聚焦，绝不抢手感）
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.065;
    controls.target.set(0.0, 0.35, 0.25);
    controls.maxPolarAngle = Math.PI / 2.18;
    controls.minDistance = 7.5;
    controls.maxDistance = 46;
    const cancelFly = () => {
      flyTargetRef.current = null;
    };
    controls.addEventListener('start', cancelFly);

    // 4. 三点工作室照明（暖阳主斜光 + 温暖天光木桌漫反 + 冷蓝背轮廓光）
    scene.add(new THREE.HemisphereLight(0xfff4de, 0x2c2017, 0.68));

    const sunLight = new THREE.DirectionalLight(0xffe6be, 1.75);
    sunLight.position.set(13, 21, 13);
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.set(2048, 2048);
    sunLight.shadow.camera.left = -16;
    sunLight.shadow.camera.right = 16;
    sunLight.shadow.camera.top = 12;
    sunLight.shadow.camera.bottom = -12;
    sunLight.shadow.camera.near = 4;
    sunLight.shadow.camera.far = 52;
    sunLight.shadow.bias = -0.0005;
    sunLight.shadow.normalBias = 0.025;
    sunLight.shadow.radius = 3;
    scene.add(sunLight);

    const rimLight = new THREE.DirectionalLight(0x7fb5ff, 0.44);
    rimLight.position.set(-15, 11, -12);
    scene.add(rimLight);

    // 5. 深胡桃木实验桌面（双贴图：颜色 + 凹凸，与沙盘托框底部 y=-0.81 严密贴合）
    const woodTex = createWalnutDeskTextures();
    const desk = new THREE.Mesh(
      new THREE.PlaneGeometry(84, 58),
      new THREE.MeshStandardMaterial({
        map: woodTex.map,
        bumpMap: woodTex.bump,
        bumpScale: 0.035,
        roughness: 0.62,
        metalness: 0.06,
      })
    );
    desk.rotation.x = -Math.PI / 2;
    desk.position.y = -0.81;
    desk.receiveShadow = true;
    scene.add(desk);

    // 6. 组装精工沙盘世界
    const diorama = new THREE.Group();
    scene.add(diorama);

    // 6.1 连续起伏地形 + 地质剖面 + 反光河流水库
    const terrainGroup = createDetailedTerrainDiorama();
    diorama.add(terrainGroup);
    const waterMesh = terrainGroup.getObjectByName('waterSurface') as THREE.Mesh | undefined;
    const waterMat = waterMesh?.material as THREE.MeshPhysicalMaterial | undefined;

    // 共享程序化接触阴影贴图与体积烟雾贴图
    const shadowTex = createContactShadowTexture();
    const smokeTex = createSoftSmokeTexture();

    // 6.2 精工火电厂（双曲冷却塔 + 红白烟囱 + 煤堆 + 运煤小火车）
    const thermal = createThermalPowerPlant(shadowTex);
    diorama.add(thermal.group);

    // 柔和体积蒸汽云团精灵（两座双曲冷却塔上方袅袅升起并渐隐）
    const steamSprites: SteamSpriteItem[] = [];
    thermal.steamAnchors.forEach((anchor, aIdx) => {
      for (let i = 0; i < 6; i++) {
        const mat = new THREE.SpriteMaterial({
          map: smokeTex,
          color: 0xf8fafc,
          transparent: true,
          opacity: 0.0,
          depthWrite: false,
        });
        const sprite = new THREE.Sprite(mat);
        sprite.position.copy(anchor);
        diorama.add(sprite);
        steamSprites.push({
          sprite,
          mat,
          anchor: anchor.clone(),
          phase: (i / 6 + aIdx * 0.27) % 1,
          driftSeed: aIdx * 3.1 + i * 1.4,
        });
      }
    });

    // 6.3 混凝土重力水电大坝 + 山脊 5 台流线型风机
    const hydroWind = createHydroAndWindAssets();
    diorama.add(hydroWind.group);

    // 6.4 14 栋挑檐小镇民居 + 3 跨锯齿工厂 + 东郊新城蓝晶光伏阵与圆形调压池
    const buildings = createTownFactoryCity(shadowTex);
    diorama.add(buildings.group);

    // 6.5 220 棵实例化混植松树/阔叶树森林 + 贴地公路与跨河石拱桥
    const forestAndRoads = createForestAndRoads();
    diorama.add(forestAndRoads);

    // 6.6 5 座精工变电站（精准落位于对应地形高度）
    const busPos3D = {} as Record<BusId, [number, number, number]>;
    const subBeacons = {} as Record<BusId, THREE.MeshStandardMaterial>;
    (Object.keys(BUS_XZ) as BusId[]).forEach((id) => {
      const [bx, bz] = BUS_XZ[id];
      const by = getTerrainHeight(bx, bz);
      busPos3D[id] = [bx, by, bz];
      const sub = createDetailedSubstation(busPos3D[id], shadowTex);
      diorama.add(sub.group);
      subBeacons[id] = sub.beaconMat;
    });

    // 6.7 6 条精工高压输电线路（镂空格构铁塔 + 三相真实悬垂细导线 + 精致流光粒子 + 透明点击拾取管）
    const lineVisuals: LineVisual[] = [];
    const hitMeshes: THREE.Mesh[] = [];
    const initLines = stateRef.current.grid.lines;
    const towerHeight = 1.82;

    (Object.keys(initLines) as LineId[]).forEach((lid) => {
      const ln = initLines[lid];
      const aBase = new THREE.Vector3(...busPos3D[ln.from]);
      const bBase = new THREE.Vector3(...busPos3D[ln.to]);
      const spanVec = new THREE.Vector3().subVectors(bBase, aBase);
      const horizLen = Math.hypot(spanVec.x, spanVec.z);

      // 水平方向单位向量与垂直于线路的横向单位向量（用于三相导线左右展开）
      const forward = new THREE.Vector3(spanVec.x, 0, spanVec.z).normalize();
      const side = new THREE.Vector3(-forward.z, 0, forward.x).normalize();

      // 沿线按长度布设 2 或 3 座镂空格构铁塔
      const towerFracs = horizLen > 8.6 ? [0.24, 0.5, 0.76] : [0.33, 0.67];
      const leftHangs: THREE.Vector3[] = [];
      const rightHangs: THREE.Vector3[] = [];
      const topHangs: THREE.Vector3[] = [];

      for (const f of towerFracs) {
        const tx = aBase.x + spanVec.x * f;
        const tz = aBase.z + spanVec.z * f;
        const ty = getTerrainHeight(tx, tz);

        const tower = createLatticeTower(towerHeight);
        tower.position.set(tx, ty - 0.03, tz);
        // 铁塔横担沿局部 X 轴，lookAt 终点后横担自动垂直于导线方向
        tower.lookAt(bBase.x, ty - 0.03, bBase.z);
        diorama.add(tower);

        // 下横担左右绝缘子挂点 + 上横担顶相参考挂点
        const lowArmY = ty - 0.03 + towerHeight * 0.68 - 0.14;
        const highArmY = ty - 0.03 + towerHeight * 0.88 - 0.14;
        const basePt = new THREE.Vector3(tx, lowArmY, tz);
        leftHangs.push(basePt.clone().addScaledVector(side, -0.51));
        rightHangs.push(basePt.clone().addScaledVector(side, 0.51));
        topHangs.push(new THREE.Vector3(tx, highArmY, tz).addScaledVector(side, 0.38));
      }

      // 变电站门型架构挂线起点/终点
      const pA = aBase.clone().add(new THREE.Vector3(0, 0.78, -0.34));
      const pB = bBase.clone().add(new THREE.Vector3(0, 0.78, -0.34));

      const leftCurve = buildSaggingConductorCurve(
        pA.clone().addScaledVector(side, -0.36),
        pB.clone().addScaledVector(side, -0.36),
        leftHangs,
        0.2
      );
      const rightCurve = buildSaggingConductorCurve(
        pA.clone().addScaledVector(side, 0.36),
        pB.clone().addScaledVector(side, 0.36),
        rightHangs,
        0.2
      );
      const topCurve = buildSaggingConductorCurve(
        pA.clone().add(new THREE.Vector3(0, 0.08, 0)).addScaledVector(side, 0.16),
        pB.clone().add(new THREE.Vector3(0, 0.08, 0)).addScaledVector(side, 0.16),
        topHangs,
        0.18
      );

      // 纤细真实的金属高压导线材质（正常态为高光铝金，重载转亮橙，过载红脉冲）
      const cableMat = new THREE.MeshStandardMaterial({
        color: 0xd9c28c,
        emissive: 0x7c5a18,
        emissiveIntensity: 0.32,
        metalness: 0.68,
        roughness: 0.28,
      });

      for (const c of [leftCurve, rightCurve, topCurve]) {
        const geo = new THREE.TubeGeometry(c, 36, 0.017, 5, false);
        const mesh = new THREE.Mesh(geo, cableMat);
        diorama.add(mesh);
      }

      // 中央主轨迹用于流光点与点击拾取碰撞管
      const midHangs = leftHangs.map((p, idx) => p.clone().lerp(rightHangs[idx], 0.5).add(new THREE.Vector3(0, 0.12, 0)));
      const centerCurve = buildSaggingConductorCurve(pA, pB, midHangs, 0.19);

      const hitGeo = new THREE.TubeGeometry(centerCurve, 24, 0.32, 6, false);
      const hitMat = new THREE.MeshBasicMaterial({ visible: false });
      const hitMesh = new THREE.Mesh(hitGeo, hitMat);
      hitMesh.userData = { lineId: lid, lineName: ln.name };
      diorama.add(hitMesh);
      hitMeshes.push(hitMesh);

      // 8 颗精致能量流光点（体积比旧版更细腻克制，保留清晰方向辨识度）
      const pulseMat = new THREE.MeshBasicMaterial({ color: 0xfef3c7 });
      const pulses: { mesh: THREE.Mesh; offset: number }[] = [];
      for (let k = 0; k < 8; k++) {
        const pm = new THREE.Mesh(new THREE.SphereGeometry(0.068, 8, 8), pulseMat);
        diorama.add(pm);
        pulses.push({ mesh: pm, offset: k / 8 });
      }

      lineVisuals.push({ id: lid, centerCurve, cableMat, hitMesh, pulses, pulseMat });
    });

    // 7. 短路电弧闪络特效（仅短路实验注入时高亮闪耀）
    const faultArcGroup = new THREE.Group();
    const arcCore = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.38, 1),
      new THREE.MeshBasicMaterial({ color: 0xfef08a })
    );
    const arcHalo = new THREE.Mesh(
      new THREE.SphereGeometry(0.75, 14, 14),
      new THREE.MeshBasicMaterial({ color: 0xef4444, transparent: true, opacity: 0.36 })
    );
    const arcLight = new THREE.PointLight(0xff4d4d, 5.2, 9);
    faultArcGroup.add(arcCore, arcHalo, arcLight);
    faultArcGroup.visible = false;
    diorama.add(faultArcGroup);

    // 8. 鼠标/触控射线拾取（点击 3D 高压输电线直接合/分闸）
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let downPos = { x: 0, y: 0 };

    const updatePointer = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    };

    const onPointerMove = (e: PointerEvent) => {
      updatePointer(e);
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(hitMeshes, false);
      if (hits.length > 0) {
        const ud = hits[0].object.userData as { lineId: LineId; lineName: string };
        renderer.domElement.style.cursor = 'pointer';
        setHoveredLine({ id: ud.lineId, name: ud.lineName, x: e.clientX, y: e.clientY });
      } else {
        renderer.domElement.style.cursor = 'grab';
        setHoveredLine(null);
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      downPos = { x: e.clientX, y: e.clientY };
    };

    const onPointerUp = (e: PointerEvent) => {
      if (Math.hypot(e.clientX - downPos.x, e.clientY - downPos.y) > 6) return;
      updatePointer(e);
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(hitMeshes, false);
      if (hits.length > 0) {
        const ud = hits[0].object.userData as { lineId: LineId };
        stateRef.current.toggleLine(ud.lineId);
      }
    };

    renderer.domElement.addEventListener('pointermove', onPointerMove);
    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    renderer.domElement.addEventListener('pointerup', onPointerUp);

    // 9. 响应式尺寸监听（同时支持浏览器缩放与手机端下部面板展开/收起）
    let prevAspect = w / Math.max(1, h);
    const onResize = () => {
      if (!container) return;
      const nw = container.clientWidth || window.innerWidth;
      const nh = container.clientHeight || window.innerHeight;
      if (nw <= 0 || nh <= 0) return;
      const nextAspect = nw / nh;
      camera.aspect = nextAspect;
      if (Math.abs(nextAspect - prevAspect) > 0.25) {
        applyResponsiveCamera(nw, nh);
        prevAspect = nextAspect;
      } else {
        camera.updateProjectionMatrix();
      }
      renderer.setSize(nw, nh);
    };
    window.addEventListener('resize', onResize);
    const ro = new ResizeObserver(() => onResize());
    ro.observe(container);

    // 10. 60fps 主渲染与物理可视化循环
    let rafId = 0;
    let lastTime = performance.now();
    let elapsed = 0;

    const animate = (now: number) => {
      rafId = requestAnimationFrame(animate);
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      elapsed += dt;

      const st = stateRef.current;
      const flow = st.flow;

      // 10.1 水波轻柔流动
      if (waterMat?.bumpMap) {
        waterMat.bumpMap.offset.x += dt * 0.014;
        waterMat.bumpMap.offset.y += dt * 0.022;
      }

      // 10.2 山脊风机转速绑定水风站有功出力
      const windSpeed = 0.95 + (st.grid.buses.B2.pGenMw / 80) * 2.5;
      for (const rotor of hydroWind.windRotors) {
        rotor.rotation.z -= dt * windSpeed;
      }

      // 10.3 火电厂冷却塔柔和体积蒸汽（上升 + 侧风飘散 + 平滑淡入淡出）
      for (const item of steamSprites) {
        item.phase = (item.phase + dt * 0.22) % 1;
        const p = item.phase;
        item.sprite.position.set(
          item.anchor.x + Math.sin(elapsed * 0.8 + item.driftSeed) * 0.16 + p * 0.42,
          item.anchor.y + p * 1.85,
          item.anchor.z - p * 0.22 + Math.cos(elapsed * 0.6 + item.driftSeed) * 0.09
        );
        const sz = 0.56 + p * 1.45;
        item.sprite.scale.set(sz, sz, 1);
        // 前 16% 淡入，后 84% 平滑消散至 0
        const fadeIn = Math.min(1, p / 0.16);
        const fadeOut = Math.max(0, 1 - Math.max(0, p - 0.22) / 0.78);
        item.mat.opacity = 0.72 * fadeIn * fadeOut;
      }

      // 10.4 小镇/工厂/新城窗户灯光亮度严格绑定母线实时电压标幺值
      const updateWindowLights = (mats: THREE.MeshStandardMaterial[], busId: BusId) => {
        const b = flow.buses[busId];
        const intensity = !b.energized ? 0 : Math.max(0.12, Math.min(1.85, (b.vPu - 0.64) * 3.4));
        for (const m of mats) {
          m.emissiveIntensity = intensity;
          m.color.setHex(b.energized ? 0xffd786 : 0x262626);
        }
      };
      updateWindowLights(buildings.townWindowMats, 'B3');
      updateWindowLights(buildings.factoryWindowMats, 'B4');
      updateWindowLights(buildings.cityWindowMats, 'B5');

      // 10.5 5 座变电站电压状态塔灯
      (Object.keys(subBeacons) as BusId[]).forEach((bid) => {
        const b = flow.buses[bid];
        const m = subBeacons[bid];
        if (!b.energized) {
          m.color.setHex(0x475569);
          m.emissive.setHex(0x000000);
        } else if (b.vPu < 0.95) {
          m.color.setHex(0xf59e0b);
          m.emissive.setHex(0xd97706);
        } else {
          m.color.setHex(0x34d399);
          m.emissive.setHex(0x10b981);
        }
      });

      // 10.6 6 条三相高压导线状态与功率流光点
      for (const lv of lineVisuals) {
        const lr = flow.lines[lv.id];
        if (!lr.closed || !lr.energized) {
          lv.cableMat.color.setHex(0x3f3f46);
          lv.cableMat.emissive.setHex(0x000000);
          lv.cableMat.emissiveIntensity = 0;
          for (const p of lv.pulses) p.mesh.visible = false;
        } else {
          if (lr.overloaded) {
            const blink = 0.55 + 0.45 * Math.sin(elapsed * 12);
            lv.cableMat.color.setHex(0xef4444);
            lv.cableMat.emissive.setHex(0xdc2626);
            lv.cableMat.emissiveIntensity = 0.95 + blink * 0.8;
            lv.pulseMat.color.setHex(0xfca5a5);
          } else if (lr.loadingPct > 80) {
            lv.cableMat.color.setHex(0xf97316);
            lv.cableMat.emissive.setHex(0xea580c);
            lv.cableMat.emissiveIntensity = 0.62;
            lv.pulseMat.color.setHex(0xfed7aa);
          } else {
            lv.cableMat.color.setHex(0xd9c28c);
            lv.cableMat.emissive.setHex(0x7c5a18);
            lv.cableMat.emissiveIntensity = 0.32;
            lv.pulseMat.color.setHex(0xfef3c7);
          }

          const speed = Math.min(1.05, Math.max(0.08, Math.abs(lr.pFromMw) / 96));
          const dir = lr.pFromMw >= 0 ? 1 : -1;
          for (const p of lv.pulses) {
            p.mesh.visible = Math.abs(lr.pFromMw) > 0.5;
            p.offset = (p.offset + dir * speed * dt + 1) % 1;
            const pos = lv.centerCurve.getPoint(p.offset);
            p.mesh.position.copy(pos);
          }
        }
      }

      // 10.7 短路故障点电弧闪络动画
      if (st.faultActive) {
        const bp = busPos3D[st.faultBus];
        faultArcGroup.visible = true;
        faultArcGroup.position.set(bp[0], bp[1] + 0.95, bp[2]);
        const pulse = 0.85 + 0.35 * Math.sin(elapsed * 28);
        faultArcGroup.scale.setScalar(pulse);
        arcCore.rotation.y += dt * 8;
        arcCore.rotation.x += dt * 6;
      } else {
        faultArcGroup.visible = false;
      }

      // 10.8 实验切换丝滑焦点引导（若用户拖动过则已清空 flyTargetRef）
      if (flyTargetRef.current) {
        controls.target.lerp(flyTargetRef.current, Math.min(1, dt * 4.2));
        if (controls.target.distanceTo(flyTargetRef.current) < 0.04) {
          controls.target.copy(flyTargetRef.current);
          flyTargetRef.current = null;
        }
      }

      // 10.9 大厅欢迎态缓慢优雅微幅推拉，增强桌面微缩艺术质感（保证双冷却塔与风机绝不切边）
      if (!st.started && (container.clientWidth || window.innerWidth) >= 768) {
        camera.position.x = -0.9 + Math.sin(elapsed * 0.14) * 1.25;
      }

      controls.update();
      renderer.render(scene, camera);
    };
    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      window.removeEventListener('resize', onResize);
      controls.removeEventListener('start', cancelFly);
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('pointerup', onPointerUp);
      controls.dispose();
      envRT.dispose();
      pmrem.dispose();
      woodTex.map.dispose();
      woodTex.bump.dispose();
      shadowTex.dispose();
      smokeTex.dispose();
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div ref={mountRef} className="relative h-full w-full select-none">
      {/* 悬停 3D 高压输电线时的工程提示气泡 */}
      {hoveredLine && (
        <div
          className="pointer-events-none fixed z-40 rounded border border-amber-400/50 bg-[#1a1612]/90 px-2.5 py-1 text-xs text-amber-100 shadow-lg"
          style={{ left: hoveredLine.x + 14, top: hoveredLine.y - 14 }}
        >
          <span className="font-mono-num font-bold text-amber-300">{hoveredLine.id}</span> · {hoveredLine.name}
          <span className="ml-1.5 text-[10.5px] text-stone-300">(点击切换合/分闸)</span>
        </div>
      )}
    </div>
  );
};
