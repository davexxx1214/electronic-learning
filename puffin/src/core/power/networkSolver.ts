/**
 * Phase 2 复杂电网短路与保护协同求解器：
 * 1. 双侧电源电流保护（90° 接线功率方向元件 + 方向过流选择性）
 * 2. 单侧电源环网（5 母线 A~E、10 断路器、7 套距离保护）节点导纳矩阵精确求解
 */

import {
  C,
  Complex,
  cAbs,
  cAdd,
  cArgDeg,
  cDiv,
  cMul,
  cScale,
  cSub,
  fromPolar,
  solveComplexLinearSystem,
} from '@/core/math/complex';
import { isInsideMhoCircle } from '@/core/micro-protect/rcs941';

/* ============================================================================
 * 一、双侧电源电流保护（4 母线 A~D · 3 段线路 L1/L2/L3 · 6 套保护 QF1~QF6）求解器
 * 严格对齐原软件 audit_prin3_dual_source_run.png 拓扑：
 *   G1(35kV) --[A]--(P1/QF1)===L1(20km)===(P2/QF2)--[B]--(P3/QF3)===L2(50km)===(P4/QF4)--[C]--(P5/QF5)===L3(20km)===(P6/QF6)--[D]-- G2(35kV)
 * ============================================================================ */

export type DualSourceLineId = 'L1' | 'L2' | 'L3';

export interface DualSourceFaultInput {
  /** 故障所在区段：L1 (A-B) / L2 (B-C) / L3 (C-D) */
  line: DualSourceLineId;
  /** 故障位置相对该段左端比例 0.1 ~ 0.9 */
  ratio: number;
  /** 中间母线侧 4 套保护（P2, P3, P4, P5）的功率方向元件投退配置 */
  dirEnabled: {
    P2: boolean;
    P3: boolean;
    P4: boolean;
    P5: boolean;
  };
  /** 统一过流定值 (A) */
  pickupCurrentA: number;
  /** 功率方向元件最大灵敏角 φsen（90°接线典型值 -45° 或 -30°） */
  senAngleDeg: number;
}

export interface DirectionalProtectionState {
  id: 'P1' | 'P2' | 'P3' | 'P4' | 'P5' | 'P6';
  name: string;
  breaker: string;
  line: DualSourceLineId;
  /** 正方向指向 */
  forwardDir: string;
  /** 阶梯整定延时 (s) */
  timeSec: number;
  /** 流过本保护安装处的电流幅值 (A) 与相角 (度) */
  currentA: number;
  currentDeg: number;
  /** 安装处母线参考电压（相电压 kV） */
  busVoltageKv: number;
  /** 实际故障方向是否在本保护正方向 */
  isForward: boolean;
  /** 90°接线测量夹角 φr = arg(I) - arg(U_ref) */
  measuredAngleDeg: number;
  /** 过流启动 */
  overcurrentPickup: boolean;
  /** 功率方向元件动作 */
  dirElementAct: boolean;
  /** 是否投入方向元件 */
  directionalEnabled: boolean;
  /** 最终是否动作跳闸 */
  tripped: boolean;
  /** 是否发生“反方向误动” */
  maloperation: boolean;
}

export interface DualSourceResult {
  protections: DirectionalProtectionState[];
  summary: string;
}

function normalizeDeg(deg: number): number {
  let d = ((deg + 180) % 360 + 360) % 360 - 180;
  if (d === -180) d = 180;
  return d;
}

export function solveDualSourceDirectional(input: DualSourceFaultInput): DualSourceResult {
  // 35kV 双侧电源等值参数（相电压 35/√3 ≈ 20.207kV，单位长度阻抗 0.4Ω/km ∠75°）
  const E = C(35000 / Math.sqrt(3), 0);
  const Zg1 = fromPolar(5.0, 80); // 左侧电源 G1 阻抗
  const Zg2 = fromPolar(6.0, 80); // 右侧电源 G2 阻抗
  const ZL1 = fromPolar(20 * 0.4, 75); // L1 = 20km = 8Ω
  const ZL2 = fromPolar(50 * 0.4, 75); // L2 = 50km = 20Ω
  const ZL3 = fromPolar(20 * 0.4, 75); // L3 = 20km = 8Ω

  const r = Math.min(0.95, Math.max(0.05, input.ratio));
  let Zleft: Complex;
  let Zright: Complex;

  if (input.line === 'L1') {
    Zleft = cAdd(Zg1, cScale(ZL1, r));
    Zright = cAdd(cAdd(cAdd(Zg2, ZL3), ZL2), cScale(ZL1, 1 - r));
  } else if (input.line === 'L2') {
    Zleft = cAdd(cAdd(Zg1, ZL1), cScale(ZL2, r));
    Zright = cAdd(cAdd(Zg2, ZL3), cScale(ZL2, 1 - r));
  } else {
    Zleft = cAdd(cAdd(cAdd(Zg1, ZL1), ZL2), cScale(ZL3, r));
    Zright = cAdd(Zg2, cScale(ZL3, 1 - r));
  }

  // 三相短路时左右电源分别注入故障点的电流（Im 向右，In 向左）
  const Im = cDiv(E, Zleft);
  const In = cDiv(E, Zright);

  // 各母线相电压
  const U_A = cSub(E, cMul(Im, Zg1));
  const U_D = cSub(E, cMul(In, Zg2));
  const U_B =
    input.line === 'L1'
      ? cMul(In, cScale(ZL1, 1 - r))
      : cSub(U_A, cMul(Im, ZL1));
  const U_C =
    input.line === 'L3'
      ? cMul(Im, cScale(ZL3, r))
      : cSub(U_D, cMul(In, ZL3));

  const makeProt = (
    id: DirectionalProtectionState['id'],
    breaker: string,
    line: DualSourceLineId,
    forwardDir: string,
    timeSec: number,
    I_ref: Complex,
    U_bus: Complex,
    dirEnabled: boolean,
    shouldTrip: boolean
  ): DirectionalProtectionState => {
    const iMag = cAbs(I_ref);
    const iDeg = cArgDeg(I_ref);
    const uMagKv = cAbs(U_bus) / 1000;
    const uDeg = cArgDeg(U_bus);

    const uRefDeg = normalizeDeg(uDeg - 90);
    const phiR = normalizeDeg(iDeg - uRefDeg);
    const maxSensPhi = 90 + input.senAngleDeg;
    const diff = Math.abs(normalizeDeg(phiR - maxSensPhi));
    const isForward = diff < 85;
    const dirElementAct = dirEnabled ? isForward : true;
    const overcurrentPickup = iMag >= input.pickupCurrentA;
    // 区外正方向属远后备（阶梯延时更大，不抢跳）；区外反方向失去方向闭锁才发生非选择性误动
    const isRemoteBackup = !shouldTrip && isForward && overcurrentPickup;
    const tripped = overcurrentPickup && dirElementAct && (shouldTrip || !isForward);
    const maloperation = tripped && !shouldTrip && !isForward && !isRemoteBackup;

    return {
      id,
      name: `保护 ${breaker}`,
      breaker,
      line,
      forwardDir,
      timeSec,
      currentA: Number(iMag.toFixed(0)),
      currentDeg: Number(iDeg.toFixed(1)),
      busVoltageKv: Number(uMagKv.toFixed(2)),
      isForward,
      measuredAngleDeg: Number(phiR.toFixed(1)),
      overcurrentPickup,
      dirElementAct,
      directionalEnabled: dirEnabled,
      tripped,
      maloperation,
    };
  };

  // 各保护参考正方向（由母线指向本保护所属线路）测得的电流：
  // 故障在 L1: Im 在 A-f(右), In 在 D-C-B-f(左)
  // 故障在 L2: Im 在 A-B-f(右), In 在 D-C-f(左)
  // 故障在 L3: Im 在 A-B-C-f(右), In 在 D-f(左)
  const I_P1 = Im;
  const I_P2 = input.line === 'L1' ? In : cScale(Im, -1);
  const I_P3 = input.line === 'L1' ? cScale(In, -1) : Im;
  const I_P4 = input.line === 'L3' ? cScale(Im, -1) : In;
  const I_P5 = input.line === 'L3' ? Im : cScale(In, -1);
  const I_P6 = In;

  const protections: DirectionalProtectionState[] = [
    makeProt('P1', 'QF1', 'L1', '母线A → L1', 1.5, I_P1, U_A, true, input.line === 'L1'),
    makeProt('P2', 'QF2', 'L1', '母线B → L1', 0.5, I_P2, U_B, input.dirEnabled.P2, input.line === 'L1'),
    makeProt('P3', 'QF3', 'L2', '母线B → L2', 1.0, I_P3, U_B, input.dirEnabled.P3, input.line === 'L2'),
    makeProt('P4', 'QF4', 'L2', '母线C → L2', 1.0, I_P4, U_C, input.dirEnabled.P4, input.line === 'L2'),
    makeProt('P5', 'QF5', 'L3', '母线C → L3', 0.5, I_P5, U_C, input.dirEnabled.P5, input.line === 'L3'),
    makeProt('P6', 'QF6', 'L3', '母线D → L3', 1.5, I_P6, U_D, true, input.line === 'L3'),
  ];

  const malops = protections.filter((p) => p.maloperation);
  const trippedList = protections.filter((p) => p.tripped).map((p) => p.breaker);
  const summary =
    malops.length > 0
      ? `发生非选择性误动！${malops.map((m) => m.name).join('、')}因未投功率方向元件在反方向短路下误跳闸！`
      : `选择性正确：仅故障线路 ${input.line} 两侧保护（${trippedList.join('、') || '无'}）动作切除故障。`;

  return { protections, summary };
}

/* ============================================================================
 * 二、单侧电源环网（5 母线 A~E、10 断路器、保护 1~7）节点导纳矩阵距离保护求解器
 * 还原原软件 exp_prin4_dist_ring_run.png 拓扑：
 *   母线A(电源1) --- L1(30km, P1/P2) --- 母线B(辅助电源2)
 *   母线B === 并联双回线 L2(60km, P3/P4) & L3(60km, P5/P6) === 母线C
 *   母线C --- L4(30km, P7) --- 母线D --- 负荷1
 *   母线B --- 变压器支路 --- 母线E --- 负荷2
 * ============================================================================ */

export type RingFaultBranch = 'L1' | 'L2' | 'L3' | 'L4';

export interface RingProtectionSetting {
  id: number;
  name: string;
  breaker: string;
  bus: 'A' | 'B' | 'C';
  line: RingFaultBranch;
  lineLengthKm: number;
  /** 保护 I/II/III 段定值 (Ω 一次值) 与延时 */
  z1Ohm: number;
  z2Ohm: number;
  t2Sec: number;
  z3Ohm: number;
  t3Sec: number;
}

export interface RingProtectionResult {
  setting: RingProtectionSetting;
  /** 保护安装处测得一次电流 (A) 与电压 (kV) */
  currentA: number;
  voltageKv: number;
  /** 测量阻抗 Zm = U / I (Ω 一次值) */
  zm: { r: number; x: number; mag: number; deg: number };
  /** 动作区判定 */
  stageAct: 'I段' | 'II段' | 'III段' | '未动作';
  tripTimeSec: number | null;
}

export interface RingSolveResult {
  faultBranch: RingFaultBranch;
  faultRatio: number;
  faultDistanceKm: number;
  /** 故障点总短路电流 (A) */
  totalFaultCurrentA: number;
  /** 母线 B 电源助增系数（供教学分析环网分支系数影响） */
  branchAssistFactor: number;
  protections: RingProtectionResult[];
}

// 110kV 线路单位阻抗 z1 = 0.08 + j0.40 Ω/km (|z1| ≈ 0.408 Ω/km, ∠78.7°)
const RING_Z_PER_KM = C(0.08, 0.4);

export const DEFAULT_RING_PROTECTIONS: RingProtectionSetting[] = [
  { id: 1, name: '保护 1', breaker: 'QF1', bus: 'A', line: 'L1', lineLengthKm: 30, z1Ohm: 10.4, z2Ohm: 16.5, t2Sec: 0.5, z3Ohm: 28.0, t3Sec: 1.2 },
  { id: 2, name: '保护 2', breaker: 'QF2', bus: 'B', line: 'L1', lineLengthKm: 30, z1Ohm: 10.4, z2Ohm: 15.0, t2Sec: 0.5, z3Ohm: 24.0, t3Sec: 1.0 },
  { id: 3, name: '保护 3', breaker: 'QF3', bus: 'B', line: 'L2', lineLengthKm: 60, z1Ohm: 20.8, z2Ohm: 29.5, t2Sec: 0.5, z3Ohm: 42.0, t3Sec: 1.2 },
  { id: 4, name: '保护 4', breaker: 'QF4', bus: 'C', line: 'L2', lineLengthKm: 60, z1Ohm: 20.8, z2Ohm: 29.5, t2Sec: 0.5, z3Ohm: 42.0, t3Sec: 1.2 },
  { id: 5, name: '保护 5', breaker: 'QF5', bus: 'B', line: 'L3', lineLengthKm: 60, z1Ohm: 20.8, z2Ohm: 29.5, t2Sec: 0.5, z3Ohm: 42.0, t3Sec: 1.2 },
  { id: 6, name: '保护 6', breaker: 'QF6', bus: 'C', line: 'L3', lineLengthKm: 60, z1Ohm: 20.8, z2Ohm: 29.5, t2Sec: 0.5, z3Ohm: 42.0, t3Sec: 1.2 },
  { id: 7, name: '保护 7', breaker: 'QF7', bus: 'C', line: 'L4', lineLengthKm: 30, z1Ohm: 10.4, z2Ohm: 15.0, t2Sec: 0.5, z3Ohm: 22.0, t3Sec: 1.0 },
];

/**
 * 构建 6 节点（0:A, 1:B, 2:C, 3:D, 4:E, 5:故障点F）节点导纳矩阵求解环网三相短路
 */
export function solveDistanceRingNetwork(
  faultBranch: RingFaultBranch,
  faultRatio: number,
  faultResistanceOhm = 0,
  assistSourceEnabled = true,
  settings: RingProtectionSetting[] = DEFAULT_RING_PROTECTIONS
): RingSolveResult {
  const E = C(110000 / Math.sqrt(3), 0); // 110kV 相电压 ≈ 63508.5 V
  const r = Math.min(0.95, Math.max(0.05, faultRatio));

  // 线路全长阻抗
  const ZL1 = cScale(RING_Z_PER_KM, 30);
  const ZL2 = cScale(RING_Z_PER_KM, 60);
  const ZL3 = cScale(RING_Z_PER_KM, 60);
  const ZL4 = cScale(RING_Z_PER_KM, 30);
  const Ztrans = C(1.2, 16.0); // B-E 变压器支路
  const ZsA = C(1.0, 20.0); // 母线 A 电源等值阻抗（原图 Xmin=20Ω）
  const ZsB = C(1.5, 25.0); // 母线 B 辅助电源等值阻抗（原图 Xmin=25Ω）
  const ZloadD = fromPolar(115, 25); // D 负荷 min115Ω
  const ZloadE = fromPolar(200, 25); // E 负荷 min200Ω

  // 节点索引: 0=A, 1=B, 2=C, 3=D, 4=E, 5=F(故障点)
  const N = 6;
  const Y: Complex[][] = Array.from({ length: N }, () => Array.from({ length: N }, () => C(0, 0)));
  const Iinj: Complex[] = Array.from({ length: N }, () => C(0, 0));

  const addBranch = (u: number, v: number, z: Complex) => {
    const y = cDiv(C(1, 0), z);
    Y[u][u] = cAdd(Y[u][u], y);
    Y[v][v] = cAdd(Y[v][v], y);
    Y[u][v] = cSub(Y[u][v], y);
    Y[v][u] = cSub(Y[v][u], y);
  };

  const addShunt = (u: number, z: Complex) => {
    const y = cDiv(C(1, 0), z);
    Y[u][u] = cAdd(Y[u][u], y);
  };

  // 电源支路（诺顿等效：导纳 + 电流源注入）
  addShunt(0, ZsA);
  Iinj[0] = cAdd(Iinj[0], cDiv(E, ZsA));
  if (assistSourceEnabled) {
    addShunt(1, ZsB);
    Iinj[1] = cAdd(Iinj[1], cDiv(E, ZsB));
  }

  // 负荷与变压器
  addShunt(3, ZloadD);
  addShunt(4, ZloadE);
  addBranch(1, 4, Ztrans);

  // 4 条线路（故障所在支路在节点 5 处一分为二）
  const connectLine = (br: RingFaultBranch, u: number, v: number, zFull: Complex) => {
    if (br === faultBranch) {
      addBranch(u, 5, cScale(zFull, r));
      addBranch(5, v, cScale(zFull, 1 - r));
    } else {
      addBranch(u, v, zFull);
    }
  };
  connectLine('L1', 0, 1, ZL1);
  connectLine('L2', 1, 2, ZL2);
  connectLine('L3', 1, 2, ZL3);
  connectLine('L4', 2, 3, ZL4);

  // 故障点接地（过渡电阻 Rf，金属性取极小电阻 0.01Ω 保证矩阵良态）
  const Zf = C(Math.max(0.01, faultResistanceOhm), 0);
  addShunt(5, Zf);

  const V = solveComplexLinearSystem(Y, Iinj);

  // 计算一条支路从 u 端流向 v 端的电流
  const branchCurrent = (br: RingFaultBranch, u: number, v: number, zFull: Complex, fromStart: boolean): Complex => {
    if (br === faultBranch) {
      return fromStart
        ? cDiv(cSub(V[u], V[5]), cScale(zFull, r))
        : cDiv(cSub(V[v], V[5]), cScale(zFull, 1 - r));
    }
    return fromStart ? cDiv(cSub(V[u], V[v]), zFull) : cDiv(cSub(V[v], V[u]), zFull);
  };

  const I_P1 = branchCurrent('L1', 0, 1, ZL1, true);
  const I_P2 = branchCurrent('L1', 0, 1, ZL1, false);
  const I_P3 = branchCurrent('L2', 1, 2, ZL2, true);
  const I_P4 = branchCurrent('L2', 1, 2, ZL2, false);
  const I_P5 = branchCurrent('L3', 1, 2, ZL3, true);
  const I_P6 = branchCurrent('L3', 1, 2, ZL3, false);
  const I_P7 = branchCurrent('L4', 2, 3, ZL4, true);

  const currentsMap: Record<number, { u: Complex; i: Complex }> = {
    1: { u: V[0], i: I_P1 },
    2: { u: V[1], i: I_P2 },
    3: { u: V[1], i: I_P3 },
    4: { u: V[2], i: I_P4 },
    5: { u: V[1], i: I_P5 },
    6: { u: V[2], i: I_P6 },
    7: { u: V[2], i: I_P7 },
  };

  const totalFaultCurrentA = cAbs(cDiv(V[5], Zf));
  const i1Mag = Math.max(1e-3, cAbs(I_P1));
  const i3Mag = cAbs(I_P3);
  // 分支助增系数：故障在 L2/L3/L4 时，保护 3 电流与保护 1 电流之比
  const branchAssistFactor = Number((i3Mag / i1Mag).toFixed(2));

  const protections: RingProtectionResult[] = settings.map((s) => {
    const { u, i } = currentsMap[s.id];
    const iMag = cAbs(i);
    const uKv = cAbs(u) / 1000;
    const zm = iMag >= 1 ? cDiv(u, i) : C(999, 0);

    // 方向阻抗圆灵敏角取 78°
    const in1 = isInsideMhoCircle(zm, s.z1Ohm, 78);
    const in2 = isInsideMhoCircle(zm, s.z2Ohm, 78);
    const in3 = isInsideMhoCircle(zm, s.z3Ohm, 78);

    let stageAct: RingProtectionResult['stageAct'] = '未动作';
    let tripTimeSec: number | null = null;
    if (in1) {
      stageAct = 'I段';
      tripTimeSec = 0.03;
    } else if (in2) {
      stageAct = 'II段';
      tripTimeSec = s.t2Sec;
    } else if (in3) {
      stageAct = 'III段';
      tripTimeSec = s.t3Sec;
    }

    return {
      setting: s,
      currentA: Number(iMag.toFixed(0)),
      voltageKv: Number(uKv.toFixed(2)),
      zm: {
        r: Number(zm.re.toFixed(2)),
        x: Number(zm.im.toFixed(2)),
        mag: Number(cAbs(zm).toFixed(2)),
        deg: Number(cArgDeg(zm).toFixed(1)),
      },
      stageAct,
      tripTimeSec,
    };
  });

  const branchLenMap: Record<RingFaultBranch, number> = { L1: 30, L2: 60, L3: 60, L4: 30 };

  return {
    faultBranch,
    faultRatio: r,
    faultDistanceKm: Number((branchLenMap[faultBranch] * r).toFixed(1)),
    totalFaultCurrentA: Number(totalFaultCurrentA.toFixed(0)),
    branchAssistFactor,
    protections,
  };
}
