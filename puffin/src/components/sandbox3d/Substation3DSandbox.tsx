import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RotateCcw } from 'lucide-react';
import {
  SubstationBreakers,
  SubstationFaultId,
  evaluateSubstation,
} from '@/core/power/substationSim';

interface Substation3DSandboxProps {
  breakers: SubstationBreakers;
  fault: SubstationFaultId;
  onSelectFault?: (f: SubstationFaultId) => void;
}

/**
 * 220kV / 110kV / 11kV 变电站 3D 微缩沙盘（纯 Three.js 程序化建模，按需懒加载）
 */
const Substation3DSandbox: React.FC<Substation3DSandboxProps> = ({
  breakers,
  fault,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const stateRef = useRef({ breakers, fault });
  stateRef.current = { breakers, fault };

  const cameraCtrlRef = useRef({ theta: 0.65, phi: 0.72, radius: 17.5 });

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#0f172a');
    scene.fog = new THREE.Fog('#0f172a', 26, 48);

    const w = Math.max(300, container.clientWidth);
    const h = Math.max(260, container.clientHeight);

    const camera = new THREE.PerspectiveCamera(42, w / h, 0.1, 100);
    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(w, h);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    // 灯光（冷暖结合，呈现精致桌面工业沙盘感）
    const hemi = new THREE.HemisphereLight('#bae6fd', '#1e293b', 0.9);
    scene.add(hemi);
    const dirLight = new THREE.DirectionalLight('#fff7ed', 1.35);
    dirLight.position.set(10, 16, 11);
    dirLight.castShadow = true;
    dirLight.shadow.mapSize.set(1024, 1024);
    scene.add(dirLight);

    // 变电站混凝土台面底座 + 工程网格
    const baseMesh = new THREE.Mesh(
      new THREE.BoxGeometry(16, 0.5, 11),
      new THREE.MeshStandardMaterial({ color: '#1e293b', roughness: 0.85, metalness: 0.1 })
    );
    baseMesh.position.y = -0.25;
    baseMesh.receiveShadow = true;
    scene.add(baseMesh);

    const grid = new THREE.GridHelper(16, 16, '#334155', '#1e293b');
    grid.position.y = 0.01;
    scene.add(grid);

    // 1. 中央三绕组主变压器 SFPZ7
    const transGroup = new THREE.Group();
    const tankMat = new THREE.MeshStandardMaterial({ color: '#3b5978', roughness: 0.45, metalness: 0.4 });
    const tank = new THREE.Mesh(new THREE.BoxGeometry(2.6, 1.8, 1.8), tankMat);
    tank.position.y = 0.9;
    tank.castShadow = true;
    transGroup.add(tank);

    // 散热片与储油柜
    const conservator = new THREE.Mesh(
      new THREE.CylinderGeometry(0.32, 0.32, 2.0, 16),
      new THREE.MeshStandardMaterial({ color: '#475569', metalness: 0.5, roughness: 0.4 })
    );
    conservator.rotation.z = Math.PI / 2;
    conservator.position.set(0, 2.15, -0.35);
    transGroup.add(conservator);

    // 3 根高压套管（瓷瓶）
    const bushingMat = new THREE.MeshStandardMaterial({ color: '#b45309', roughness: 0.3 });
    [-0.75, 0, 0.75].forEach((bx) => {
      const b = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.12, 0.95, 10), bushingMat);
      b.position.set(bx, 2.25, 0.35);
      transGroup.add(b);
    });
    scene.add(transGroup);

    // 2. 辅助工具：建造母线杆与架空构架
    const makeBusBar = (x: number, y: number, z: number, len: number, rotY = 0) => {
      const mat = new THREE.MeshStandardMaterial({ color: '#eab308', emissive: '#713f12', emissiveIntensity: 0.35, metalness: 0.7, roughness: 0.25 });
      const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, len, 12), mat);
      bar.rotation.z = Math.PI / 2;
      bar.rotation.y = rotY;
      bar.position.set(x, y, z);
      scene.add(bar);
      return mat;
    };

    const makePortalTower = (x: number, z: number, height: number, width: number) => {
      const steel = new THREE.MeshStandardMaterial({ color: '#64748b', metalness: 0.6, roughness: 0.4 });
      const g = new THREE.Group();
      const colL = new THREE.Mesh(new THREE.BoxGeometry(0.16, height, 0.16), steel);
      colL.position.set(-width / 2, height / 2, 0);
      const colR = colL.clone();
      colR.position.x = width / 2;
      const beam = new THREE.Mesh(new THREE.BoxGeometry(width + 0.4, 0.16, 0.18), steel);
      beam.position.set(0, height - 0.1, 0);
      g.add(colL, colR, beam);
      g.position.set(x, 0, z);
      scene.add(g);
    };

    // 220kV 构架区（后排 z=-3.6）、110kV 构架区（前排 z=3.6）、11kV 开关室（右侧 x=5.2）
    makePortalTower(-2.4, -3.6, 3.2, 3.4);
    makePortalTower(2.4, -3.6, 3.2, 3.4);
    makePortalTower(-2.4, 3.6, 2.5, 3.0);
    makePortalTower(2.4, 3.6, 2.5, 3.0);

    const bus220Mat = makeBusBar(0, 2.4, -3.6, 9.5);
    const bus110Mat = makeBusBar(0, 1.9, 3.6, 9.5);
    const bus11Mat = makeBusBar(5.2, 1.4, 0, 5.2, Math.PI / 2);

    // 出线导线（L3, L4, L5, L6）
    const makeLineWire = (p1: [number, number, number], p2: [number, number, number]) => {
      const mat = new THREE.MeshStandardMaterial({ color: '#38bdf8', emissive: '#0369a1', emissiveIntensity: 0.4 });
      const v1 = new THREE.Vector3(...p1);
      const v2 = new THREE.Vector3(...p2);
      const dist = v1.distanceTo(v2);
      const cyl = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, dist, 8), mat);
      cyl.position.copy(v1).add(v2).multiplyScalar(0.5);
      cyl.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), v2.clone().sub(v1).normalize());
      scene.add(cyl);
      return mat;
    };

    const l3Mat = makeLineWire([-2.4, 1.9, 3.6], [-2.4, 1.9, 5.4]);
    const l4Mat = makeLineWire([2.4, 1.9, 3.6], [2.4, 1.9, 5.4]);
    const l5Mat = makeLineWire([5.2, 1.4, -1.6], [7.4, 1.4, -1.6]);
    const l6Mat = makeLineWire([5.2, 1.4, 1.6], [7.4, 1.4, 1.6]);
    // 主变连接母线
    makeLineWire([0, 2.2, -3.6], [0, 2.2, -0.5]);
    makeLineWire([0, 1.9, 0.5], [0, 1.9, 3.6]);
    makeLineWire([1.2, 1.4, 0], [5.2, 1.4, 0]);

    // 3. 断路器柱（9 台）
    const breakerCoords: Record<keyof SubstationBreakers, [number, number]> = {
      QF1: [-2.4, -4.4],
      QF2: [0, -3.6],
      QF8: [0, -2.0],
      QF9: [0, 2.0],
      QF10: [3.2, 0],
      QF3: [-2.4, 4.4],
      QF4: [2.4, 4.4],
      QF5: [6.2, -1.6],
      QF6: [6.2, 1.6],
    };

    const breakerMats = {} as Record<keyof SubstationBreakers, THREE.MeshStandardMaterial>;
    (Object.keys(breakerCoords) as (keyof SubstationBreakers)[]).forEach((key) => {
      const [bx, bz] = breakerCoords[key];
      const mat = new THREE.MeshStandardMaterial({ color: '#ef4444', emissive: '#991b1b', emissiveIntensity: 0.6 });
      const box = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.9, 0.55), mat);
      box.position.set(bx, 0.45, bz);
      box.castShadow = true;
      scene.add(box);
      breakerMats[key] = mat;
    });

    // 4. 故障电弧闪烁球 + 扩散光环
    const faultGroup = new THREE.Group();
    const arcSphere = new THREE.Mesh(
      new THREE.SphereGeometry(0.55, 16, 16),
      new THREE.MeshBasicMaterial({ color: '#ff3b30', transparent: true, opacity: 0.85 })
    );
    const arcRing = new THREE.Mesh(
      new THREE.RingGeometry(0.7, 0.95, 24),
      new THREE.MeshBasicMaterial({ color: '#fbbf24', side: THREE.DoubleSide, transparent: true, opacity: 0.7 })
    );
    arcRing.rotation.x = -Math.PI / 2;
    faultGroup.add(arcSphere, arcRing);
    faultGroup.visible = false;
    scene.add(faultGroup);

    const faultPositions: Record<Exclude<SubstationFaultId, 'none'>, [number, number, number]> = {
      trans_internal: [0, 2.5, 0],
      trans_gas: [0, 2.6, -0.3],
      trans_inrush: [0, 2.5, 0.3],
      line_L3: [-2.4, 2.1, 4.8],
      line_L4: [2.4, 2.1, 4.8],
      line_L5: [6.8, 1.6, -1.6],
      line_L6: [6.8, 1.6, 1.6],
    };

    // 鼠标/触控拖拽旋转与缩放
    let dragging = false;
    let lastX = 0;
    let lastY = 0;
    const dom = renderer.domElement;

    const onDown = (e: PointerEvent) => {
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
    };
    const onMove = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      cameraCtrlRef.current.theta -= dx * 0.008;
      cameraCtrlRef.current.phi = Math.max(0.28, Math.min(1.35, cameraCtrlRef.current.phi - dy * 0.008));
    };
    const onUp = () => {
      dragging = false;
    };
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      cameraCtrlRef.current.radius = Math.max(10, Math.min(28, cameraCtrlRef.current.radius + e.deltaY * 0.012));
    };

    dom.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    dom.addEventListener('wheel', onWheel, { passive: false });

    const onResize = () => {
      if (!container) return;
      const nw = Math.max(260, container.clientWidth);
      const nh = Math.max(240, container.clientHeight);
      camera.aspect = nw / nh;
      camera.updateProjectionMatrix();
      renderer.setSize(nw, nh);
    };
    window.addEventListener('resize', onResize);

    // 渲染主循环
    let rafId = 0;
    const clock = new THREE.Clock();
    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      const { breakers: curB, fault: curF } = stateRef.current;
      const status = evaluateSubstation(curB, curF);

      // 更新相机位置
      const { theta, phi, radius } = cameraCtrlRef.current;
      camera.position.set(
        radius * Math.sin(phi) * Math.sin(theta),
        radius * Math.cos(phi),
        radius * Math.sin(phi) * Math.cos(theta)
      );
      camera.lookAt(0.4, 0.7, 0);

      // 更新 9 台断路器颜色（红合 / 绿分）
      (Object.keys(breakerMats) as (keyof SubstationBreakers)[]).forEach((k) => {
        const closed = curB[k];
        breakerMats[k].color.set(closed ? '#ef4444' : '#22c55e');
        breakerMats[k].emissive.set(closed ? '#991b1b' : '#14532d');
      });

      // 更新母线与出线带电发光
      const setLive = (m: THREE.MeshStandardMaterial, live: boolean, isFault: boolean) => {
        if (isFault && live) {
          m.color.set('#f87171');
          m.emissive.set('#dc2626');
          m.emissiveIntensity = 0.8 + 0.4 * Math.sin(t * 14);
        } else if (live) {
          m.color.set('#facc15');
          m.emissive.set('#854d0e');
          m.emissiveIntensity = 0.35;
        } else {
          m.color.set('#475569');
          m.emissive.set('#0f172a');
          m.emissiveIntensity = 0.05;
        }
      };

      setLive(bus220Mat, status.bus220Live, false);
      setLive(bus110Mat, status.bus110Live, false);
      setLive(bus11Mat, status.bus11Live, false);
      setLive(l3Mat, status.l3Live, curF === 'line_L3');
      setLive(l4Mat, status.l4Live, curF === 'line_L4');
      setLive(l5Mat, status.l5Live, curF === 'line_L5');
      setLive(l6Mat, status.l6Live, curF === 'line_L6');

      // 故障电弧动画
      if (curF !== 'none') {
        const pos = faultPositions[curF];
        faultGroup.visible = true;
        faultGroup.position.set(pos[0], pos[1], pos[2]);
        const pulse = 0.85 + 0.35 * Math.sin(t * 12);
        arcSphere.scale.setScalar(pulse);
        arcRing.scale.setScalar(1 + ((t * 1.6) % 1.4));
        (arcRing.material as THREE.MeshBasicMaterial).opacity = Math.max(0, 0.85 - ((t * 1.6) % 1.4) * 0.6);
      } else {
        faultGroup.visible = false;
      }

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      dom.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      dom.removeEventListener('wheel', onWheel);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
    };
  }, []);

  return (
    <div className="relative h-full w-full min-h-[300px] overflow-hidden rounded-md border border-slate-700 bg-slate-900">
      <div ref={containerRef} className="h-full w-full cursor-grab active:cursor-grabbing" />
      <div className="pointer-events-none absolute left-2.5 top-2 rounded bg-slate-900/75 px-2 py-1 text-[11px] text-sky-200 backdrop-blur-xs">
        3D 变电站沙盘（拖拽旋转 / 滚轮缩放 · 红=断路器合 / 绿=分）
      </div>
      <button
        type="button"
        onClick={() => {
          cameraCtrlRef.current = { theta: 0.65, phi: 0.72, radius: 17.5 };
        }}
        className="absolute right-2.5 top-2 inline-flex items-center gap-1 rounded border border-slate-600 bg-slate-800/85 px-2 py-1 text-[11px] font-semibold text-slate-200 hover:bg-slate-700"
      >
        <RotateCcw className="h-3 w-3" />
        重置视角
      </button>
    </div>
  );
};

export default Substation3DSandbox;
