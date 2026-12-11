/**
 * 南瑞 RCS-941 高压线路微机距离保护装置算法与数字逻辑内核
 * 支持相间/接地距离 I/II/III 段（方向阻抗圆）、零序过流 I~IV 段、重合闸与内部逻辑框图电平追踪
 */

import {
  C,
  Complex,
  cAbs,
  cArgDeg,
  cDiv,
  cScale,
  cSub,
  fromPolar,
} from '@/core/math/complex';

export interface RCS941Settings {
  /** 距离 I 段定值 (Ω 二次值) */
  z1Ohm: number;
  /** 距离 II 段定值 (Ω 二次值) 与延时 (s) */
  z2Ohm: number;
  t2Sec: number;
  /** 距离 III 段定值 (Ω 二次值) 与延时 (s) */
  z3Ohm: number;
  t3Sec: number;
  /** 线路正序阻抗灵敏角 (度，典型 75°~80°) */
  lineAngleDeg: number;
  /** 零序过流 I 段定值 (A 二次值) 与延时 */
  i01Amp: number;
  t01Sec: number;
  /** 零序过流 II 段定值 (A 二次值) 与延时 */
  i02Amp: number;
  t02Sec: number;
  /** 零序补偿系数 K = (Z0-Z1)/(3Z1) 幅值 */
  kZeroComp: number;
  /** 重合闸延时 (s) */
  arTimeSec: number;
}

export interface RCS941Straps {
  /** 1LP1 保护跳闸出口硬压板 */
  lpTrip: boolean;
  /** 1LP2 重合闸硬压板 */
  lpAR: boolean;
  /** 1LP4 投检修状态 */
  lpMaintenance: boolean;
  /** 1LP5 投距离保护 */
  lpDistance: boolean;
  /** 1LP6 投零序 I 段 */
  lpZero1: boolean;
  /** 1LP7 投零序 II 段 */
  lpZero2: boolean;
  /** 1LP13 闭锁重合闸 */
  lpBlockAR: boolean;
}

export interface TesterFourVThreeI {
  uaV: number;
  uaDeg: number;
  ubV: number;
  ubDeg: number;
  ucV: number;
  ucDeg: number;
  iaA: number;
  iaDeg: number;
  ibA: number;
  ibDeg: number;
  icA: number;
  icDeg: number;
  freqHz: number;
}

export interface LogicNodeState {
  id: string;
  label: string;
  active: boolean;
  detail?: string;
}

export interface RCS941EvalResult {
  /** 测量相间阻抗 (AB 基准或故障相最严重阻抗) */
  zm: { r: number; x: number; mag: number; deg: number; label: string };
  /** 3I0 二次零序电流有效值 (A) */
  i03Amp: number;
  /** 3U0 二次零序电压有效值 (V) */
  u03Volt: number;
  /** 启动元件 1QD */
  qdStarted: boolean;
  /** TV 断线告警 */
  tvBroken: boolean;
  /** 各段启动标志 */
  dist1Pickup: boolean;
  dist2Pickup: boolean;
  dist3Pickup: boolean;
  zero1Pickup: boolean;
  zero2Pickup: boolean;
  /** 综合跳闸出口（考虑硬压板 1LP1 投退） */
  tripOutput: boolean;
  /** 预计动作时间 (s)（取最快满足条件的保护段） */
  expectedTripTimeSec: number | null;
  /** 动作原因说明 */
  actionSummary: string;
  /** 保护内部数字逻辑框图各节点实时电平 */
  logicNodes: LogicNodeState[];
}

export const DEFAULT_RCS941_SETTINGS: RCS941Settings = {
  z1Ohm: 2.4,
  z2Ohm: 3.6,
  t2Sec: 0.5,
  z3Ohm: 5.2,
  t3Sec: 1.2,
  lineAngleDeg: 75,
  i01Amp: 6.0,
  t01Sec: 0.0,
  i02Amp: 2.5,
  t02Sec: 0.5,
  kZeroComp: 0.67,
  arTimeSec: 1.0,
};

export const DEFAULT_RCS941_STRAPS: RCS941Straps = {
  lpTrip: true,
  lpAR: true,
  lpMaintenance: false,
  lpDistance: true,
  lpZero1: true,
  lpZero2: true,
  lpBlockAR: false,
};

export const DEFAULT_4V3I_INPUT: TesterFourVThreeI = {
  uaV: 57.74,
  uaDeg: 0,
  ubV: 57.74,
  ubDeg: -120,
  ucV: 57.74,
  ucDeg: 120,
  iaA: 0.5,
  iaDeg: -20,
  ibA: 0.5,
  ibDeg: -140,
  icA: 0.5,
  icDeg: 100,
  freqHz: 50,
};

/**
 * 判断复平面测量阻抗 Z 是否落入方向阻抗圆（Mho 圆，过原点，直径为 Zset∠φsen）
 * 充要条件：Re(Z * conj(Zset)) >= |Z|^2，即 |Z - Zset/2| <= |Zset|/2
 */
export function isInsideMhoCircle(z: Complex, zSetMag: number, senAngleDeg: number): boolean {
  if (zSetMag <= 0) return false;
  const zSet = fromPolar(zSetMag, senAngleDeg);
  const center = cScale(zSet, 0.5);
  const radius = zSetMag / 2;
  const dist = cAbs(cSub(z, center));
  return dist <= radius + 1e-6;
}

/**
 * 评估 RCS-941 线路距离保护在给定测试仪三相电压/电流输入下的保护判据与内部逻辑状态
 */
export function evaluateRCS941(
  input: TesterFourVThreeI,
  settings: RCS941Settings,
  straps: RCS941Straps
): RCS941EvalResult {
  const Ua = fromPolar(input.uaV, input.uaDeg);
  const Ub = fromPolar(input.ubV, input.ubDeg);
  const Uc = fromPolar(input.ucV, input.ucDeg);
  const Ia = fromPolar(input.iaA, input.iaDeg);
  const Ib = fromPolar(input.ibA, input.ibDeg);
  const Ic = fromPolar(input.icA, input.icDeg);

  // 零序量 3I0、3U0
  const I03: Complex = { re: Ia.re + Ib.re + Ic.re, im: Ia.im + Ib.im + Ic.im };
  const U03: Complex = { re: Ua.re + Ub.re + Uc.re, im: Ua.im + Ub.im + Uc.im };
  const i03Amp = cAbs(I03);
  const u03Volt = cAbs(U03);

  const maxI = Math.max(input.iaA, input.ibA, input.icA);
  const minU = Math.min(input.uaV, input.ubV, input.ucV);

  // TV 断线判据：三相电压均极低但无明显故障电流（模拟电压回路断线闭锁距离保护）
  const tvBroken = maxI < 0.8 && minU < 12;

  // 计算 3 个相间测量阻抗 (Uab/Iab, Ubc/Ibc, Uca/Ica) 与 3 个接地测量阻抗 (Uφ / (Iφ + K*3I0))
  const candidates: { label: string; z: Complex; iMag: number }[] = [];
  const addPair = (label: string, u1: Complex, u2: Complex, i1: Complex, i2: Complex) => {
    const du = cSub(u1, u2);
    const di = cSub(i1, i2);
    const im = cAbs(di);
    if (im >= 0.2) {
      candidates.push({ label, z: cDiv(du, di), iMag: im });
    }
  };
  addPair('Z_AB', Ua, Ub, Ia, Ib);
  addPair('Z_BC', Ub, Uc, Ib, Ic);
  addPair('Z_CA', Uc, Ua, Ic, Ia);

  const addGround = (label: string, u: Complex, i: Complex) => {
    const icomp: Complex = {
      re: i.re + settings.kZeroComp * I03.re,
      im: i.im + settings.kZeroComp * I03.im,
    };
    const im = cAbs(icomp);
    if (im >= 0.2 && i03Amp >= 0.6) {
      candidates.push({ label, z: cDiv(u, icomp), iMag: im });
    }
  };
  addGround('Z_A接地', Ua, Ia);
  addGround('Z_B接地', Ub, Ib);
  addGround('Z_C接地', Uc, Ic);

  // 选取模值最小（最靠近故障点）的有效测量阻抗
  let best = { label: 'Z_AB', z: C(99.9, 0) };
  if (candidates.length > 0) {
    candidates.sort((a, b) => cAbs(a.z) - cAbs(b.z));
    best = candidates[0];
  }

  const zmMag = cAbs(best.z);
  const zmDeg = cArgDeg(best.z);

  // 启动元件 1QD（电流突变量/过流或低电压启动）
  const qdStarted = maxI >= 1.2 || i03Amp >= 0.8 || (!tvBroken && minU < 45);

  const distEnabled = straps.lpDistance && !tvBroken && qdStarted;
  const dist1Pickup = distEnabled && isInsideMhoCircle(best.z, settings.z1Ohm, settings.lineAngleDeg);
  const dist2Pickup = distEnabled && isInsideMhoCircle(best.z, settings.z2Ohm, settings.lineAngleDeg);
  const dist3Pickup = distEnabled && isInsideMhoCircle(best.z, settings.z3Ohm, settings.lineAngleDeg);

  const zero1Pickup = straps.lpZero1 && qdStarted && i03Amp >= settings.i01Amp;
  const zero2Pickup = straps.lpZero2 && qdStarted && i03Amp >= settings.i02Amp;

  // 判定最快动作段与时间
  const triggers: { time: number; name: string }[] = [];
  if (dist1Pickup) triggers.push({ time: 0.025, name: '距离 I 段动作' });
  if (zero1Pickup) triggers.push({ time: Math.max(0.025, settings.t01Sec), name: '零序 I 段动作' });
  if (dist2Pickup) triggers.push({ time: settings.t2Sec + 0.025, name: '距离 II 段动作' });
  if (zero2Pickup) triggers.push({ time: settings.t02Sec + 0.025, name: '零序 II 段动作' });
  if (dist3Pickup) triggers.push({ time: settings.t3Sec + 0.025, name: '距离 III 段动作' });

  triggers.sort((a, b) => a.time - b.time);
  const anyProtectionAct = triggers.length > 0;
  const tripOutput = anyProtectionAct && straps.lpTrip;
  const expectedTripTimeSec = tripOutput ? triggers[0].time : null;

  let actionSummary = '装置正常运行，无保护动作';
  if (tvBroken) {
    actionSummary = '告警：检测到 TV 断线，距离保护已自动闭锁！';
  } else if (anyProtectionAct && !straps.lpTrip) {
    actionSummary = `${triggers[0].name}（已满足动作条件，但 1LP1 跳闸压板未投入，未出口！）`;
  } else if (tripOutput) {
    actionSummary = `${triggers[0].name}，出口跳闸（预计动作时间 ${(triggers[0].time * 1000).toFixed(0)} ms）`;
  }

  const logicNodes: LogicNodeState[] = [
    { id: 'qd', label: '启动元件 1QD', active: qdStarted, detail: `Imax=${maxI.toFixed(2)}A` },
    { id: 'tv', label: 'TV 正常（无断线）', active: !tvBroken, detail: tvBroken ? 'TV断线闭锁' : '正常' },
    { id: 'lp_dist', label: '1LP5 投距离压板', active: straps.lpDistance },
    { id: 'z1', label: '距离 I 段阻抗圆', active: dist1Pickup, detail: `定值 ${settings.z1Ohm.toFixed(2)}Ω` },
    { id: 'z2', label: '距离 II 段 + 延时', active: dist2Pickup, detail: `${settings.z2Ohm.toFixed(2)}Ω / ${settings.t2Sec}s` },
    { id: 'z3', label: '距离 III 段 + 延时', active: dist3Pickup, detail: `${settings.z3Ohm.toFixed(2)}Ω / ${settings.t3Sec}s` },
    { id: 'i01', label: '零序过流 I/II 段', active: zero1Pickup || zero2Pickup, detail: `3I0=${i03Amp.toFixed(2)}A` },
    { id: 'lp_trip', label: '1LP1 跳闸硬压板', active: straps.lpTrip },
    { id: 'trip', label: '保护跳闸出口', active: tripOutput, detail: expectedTripTimeSec !== null ? `${(expectedTripTimeSec * 1000).toFixed(0)}ms` : '未出口' },
    { id: 'ar', label: '三相重合闸允许', active: straps.lpAR && !straps.lpBlockAR, detail: straps.lpBlockAR ? '1LP13已闭锁' : `延时 ${settings.arTimeSec}s` },
  ];

  return {
    zm: {
      r: Number(best.z.re.toFixed(3)),
      x: Number(best.z.im.toFixed(3)),
      mag: Number(zmMag.toFixed(3)),
      deg: Number(zmDeg.toFixed(1)),
      label: best.label,
    },
    i03Amp: Number(i03Amp.toFixed(2)),
    u03Volt: Number(u03Volt.toFixed(2)),
    qdStarted,
    tvBroken,
    dist1Pickup,
    dist2Pickup,
    dist3Pickup,
    zero1Pickup,
    zero2Pickup,
    tripOutput,
    expectedTripTimeSec,
    actionSummary,
    logicNodes,
  };
}
