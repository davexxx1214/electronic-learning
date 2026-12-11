/**
 * 南瑞 RCS-915AB 型微机母线保护装置核心算法与数字逻辑内核
 * 严格依据《RCS-915AB 型微机母线保护装置技术和使用说明书 (ZL_YJBH0301.0602)》正向建模：
 * 1. 双母线大差/小差比率差动（高/低比率制动系数 KH/KL、单母方式与刀闸双跨自动识别）
 * 2. I/II 母独立复合电压闭锁（Uφ≤Ubs 或 3U0≥U0bs 或 U2≥U2bs）及 TV 电压三位置切换
 * 3. TA 断线报警与闭锁、抗 TA 饱和检测、TV 断线报警
 * 4. 母联充电保护、母联死区保护、母联失灵保护、母联过流保护与断路器失灵保护
 */

import { C, Complex, cAbs, cAdd, cSub, fromPolar } from '@/core/math/complex';
import { LogicNodeState } from '@/core/micro-protect/rcs941';

/** 支路刀闸位置：I母、II母、双跨（倒闸互联）、断开 */
export type BusIsolatorPos = 'bus1' | 'bus2' | 'both' | 'open';

/** 屏上三位置 TV 电压切换开关 */
export type TvSwitchMode = 'dual' | 'bus1' | 'bus2';

export interface RCS915Settings {
  /** 差动起动电流高值 IHcd (A，基准二次侧，范围 0.1In~10In，默认 1.2A) */
  iHcdA: number;
  /** 差动起动电流低值 ILcd (A，默认 1.0A) */
  iLcdA: number;
  /** 比率制动系数高值 KH（母联合位/单母/双跨及小差固定采用，推荐 0.7） */
  kHigh: number;
  /** 比率制动系数低值 KL（母线分列运行时大差自动采用，推荐 0.6） */
  kLow: number;
  /** 母差低电压闭锁定值 Ubs (V 相电压，推荐 35~40V) */
  uLowBlockV: number;
  /** 母差零序电压闭锁定值 U0bs (3U0，推荐 6~10V) */
  u0BlockV: number;
  /** 母差负序电压闭锁定值 U2bs (U2，推荐 4~8V) */
  u2BlockV: number;
  /** TA 断线电流定值 Idx (A，推荐 0.4A) */
  iTaBrokenA: number;
  /** 母联充电保护电流定值 Ichg (A) */
  iChargeA: number;
  /** 母联过流保护电流定值 Igl (A) 与延时 Tgl (s) */
  iTieOvercurrentA: number;
  tTieOvercurrentSec: number;
  /** 母联失灵电流定值 Imsl (A) 与延时 Tmsl (s) */
  iTieBreakerFailA: number;
  tTieBreakerFailSec: number;
  /** 母联死区保护动作延时 Tsq (s，推荐 0.10s) */
  tDeadZoneSec: number;
  /** 断路器失灵保护相电流定值 Isl (A) 与三段延时 Tgt / Tml / Tsl (s) */
  iBfCurrentA: number;
  tBfRetripSec: number;
  tBfTieSec: number;
  tBfBusSec: number;
}

export interface RCS915Straps {
  /** 1LP1 母差保护投入压板 */
  lpBusDiff: boolean;
  /** 1LP2 投单母方式压板（退出故障母线选择） */
  lpSingleBus: boolean;
  /** 1LP3 母联充电保护投入压板 */
  lpTieCharge: boolean;
  /** 1LP4 断路器失灵保护投入压板 */
  lpBreakerFail: boolean;
  /** 1LP5 投母差电压闭锁（工程常投，可退出用于教学对比复压闭锁作用） */
  lpVoltBlock: boolean;
  /** 1LP6 母联过流保护投入压板（说明书 3.2.4：正常并列默认退出，仅作临时线路保护/代路时投入） */
  lpTieOvercurrent: boolean;
  /** 8LP1 I 母跳闸出口硬压板 */
  lpTripBus1: boolean;
  /** 8LP2 II 母跳闸出口硬压板 */
  lpTripBus2: boolean;
  /** 8LP3 跳母联出口硬压板 */
  lpTripTie: boolean;
}

export interface BusBranchInput {
  id: string;
  name: string;
  /** 隔离刀闸位置开入 */
  isolator: BusIsolatorPos;
  /** TA 调整系数（默认 1.0，范围 0~2） */
  taRatioFactor: number;
  /** 二次基准相电流幅值 (A) 与相角 (度)，约定同名端在母线侧、流入母线为正 */
  currentA: number;
  angleDeg: number;
  /** 外部保护发来的失灵启动开入接点（三跳/分相跳） */
  bfStartInput: boolean;
}

export interface BusVoltageInput {
  /** 最低相电压 Uφ (V，正常 57.7V) */
  uPhaseV: number;
  /** 自产零序电压 3U0 (V，正常 0V) */
  u03V: number;
  /** 负序相电压 U2 (V，正常 0V) */
  u2V: number;
}

export interface RCS915SignalInput {
  /** 4 条典型母线连接支路（L1、L2、主变1、L3） */
  branches: BusBranchInput[];
  /** 母联支路电流（TA 同名端在 I 母侧：流入 I 母/自 II 母流向 I 母时与 I 母支路同极性，流出 I 母进 II 母时相反；按说明书 7.4.1 约定：I_ml 与 I 母支路同向相加，与 II 母支路相减） */
  tieCurrentA: number;
  tieAngleDeg: number;
  /** 母联断路器是否处于合位（false 表示 TWJ=1 跳位） */
  tieBreakerClosed: boolean;
  /** 母联刚刚由分合闸（充电开放 300ms 窗口触发） */
  tieClosingPulse: boolean;
  /** 模拟母联死区故障（母联已跳开 TWJ=1 但母联 TA 仍有故障电流） */
  deadZonePersist: boolean;
  /** 模拟母联拒动失灵（跳母联令发出后母联电流仍大于 Imsl） */
  tieFailPersist: boolean;
  /** 模拟区外近端严重故障 TA 深度饱和（触发抗饱和检测元件闭锁） */
  taSaturatedExternal: boolean;
  /** 屏上三位置 TV 电压切换开关 */
  tvSwitch: TvSwitchMode;
  /** I 母与 II 母电压量 */
  bus1Volt: BusVoltageInput;
  bus2Volt: BusVoltageInput;
}

export interface DiffElementResult {
  /** 差动电流 Id = |Σ Ij| (A) */
  idA: number;
  /** 制动电流 Ir = Σ |Ij| (A) */
  irA: number;
  /** 实际采用的比率制动系数 K */
  kUsed: number;
  /** 当前制动点下的动作门槛 max(IHcd, K * Ir) */
  thresholdA: number;
  /** 比率差动判据是否满足 */
  act: boolean;
}

export interface VoltBlockResult {
  open: boolean;
  lowVoltAct: boolean;
  u0Act: boolean;
  u2Act: boolean;
  tvBroken: boolean;
  effectiveVolt: BusVoltageInput;
}

export interface RCS915EvalResult {
  /** 运行方式识别 */
  runMode: 'dual_coupled' | 'dual_split' | 'single_interconnect';
  runModeLabel: string;
  /** 是否存在刀闸双跨（倒闸互联） */
  hasDoubleCross: boolean;
  /** 刀闸位置报警 */
  isolatorAlarm: boolean;
  /** 大差、I母小差、II母小差计算结果 */
  bigDiff: DiffElementResult;
  bus1Diff: DiffElementResult;
  bus2Diff: DiffElementResult;
  /** I母、II母复合电压闭锁结果 */
  bus1VoltBlock: VoltBlockResult;
  bus2VoltBlock: VoltBlockResult;
  /** 异常告警与闭锁标志 */
  taBrokenBlock: boolean;
  tieTaBroken: boolean;
  tvBrokenAlarm: boolean;
  taSatBlocked: boolean;
  /** 各保护功能动作标志 */
  diffTripBus1: boolean;
  diffTripBus2: boolean;
  diffTripTie: boolean;
  tieChargeTrip: boolean;
  tieOvercurrentTrip: boolean;
  deadZoneTripBus1: boolean;
  deadZoneTripBus2: boolean;
  tieFailTripBoth: boolean;
  bfRetripBranchId: string | null;
  bfTripTie: boolean;
  bfTripBus1: boolean;
  bfTripBus2: boolean;
  /** 综合最终出口（已考虑 8LP1/8LP2/8LP3 出口压板） */
  finalTripBus1: boolean;
  finalTripBus2: boolean;
  finalTripTie: boolean;
  anyTrip: boolean;
  expectedTripTimeSec: number | null;
  actionSummary: string;
  logicNodes: LogicNodeState[];
}

export const DEFAULT_RCS915_SETTINGS: RCS915Settings = {
  iHcdA: 1.2,
  iLcdA: 1.0,
  kHigh: 0.7,
  kLow: 0.6,
  uLowBlockV: 38.0,
  u0BlockV: 8.0,
  u2BlockV: 6.0,
  iTaBrokenA: 0.4,
  iChargeA: 2.0,
  iTieOvercurrentA: 4.0,
  tTieOvercurrentSec: 0.5,
  iTieBreakerFailA: 1.0,
  tTieBreakerFailSec: 0.3,
  tDeadZoneSec: 0.1,
  iBfCurrentA: 1.0,
  tBfRetripSec: 0.15,
  tBfTieSec: 0.3,
  tBfBusSec: 0.55,
};

export const DEFAULT_RCS915_STRAPS: RCS915Straps = {
  lpBusDiff: true,
  lpSingleBus: false,
  lpTieCharge: true,
  lpBreakerFail: true,
  lpVoltBlock: true,
  lpTieOvercurrent: false,
  lpTripBus1: true,
  lpTripBus2: true,
  lpTripTie: true,
};

export const DEFAULT_RCS915_INPUT: RCS915SignalInput = {
  // 正常运行穿越负荷：支路1(I母) 1.0A∠0° 流经母联 1.0A∠180° 至支路2(II母) 1.0A∠180°
  // 大差: |1∠0 + 1∠180| = 0; I母小差: |1∠0 + 1∠180| = 0; II母小差: |1∠180 - 1∠180| = 0
  branches: [
    { id: 'BR1', name: '支路01 (进线1)', isolator: 'bus1', taRatioFactor: 1.0, currentA: 1.0, angleDeg: 0, bfStartInput: false },
    { id: 'BR2', name: '支路02 (出线1)', isolator: 'bus2', taRatioFactor: 1.0, currentA: 1.0, angleDeg: 180, bfStartInput: false },
    { id: 'BR3', name: '支路03 (主变1)', isolator: 'bus1', taRatioFactor: 1.0, currentA: 0.0, angleDeg: 0, bfStartInput: false },
    { id: 'BR4', name: '支路04 (出线2)', isolator: 'bus2', taRatioFactor: 1.0, currentA: 0.0, angleDeg: 0, bfStartInput: false },
  ],
  tieCurrentA: 1.0,
  tieAngleDeg: 180,
  tieBreakerClosed: true,
  tieClosingPulse: false,
  deadZonePersist: false,
  tieFailPersist: false,
  taSaturatedExternal: false,
  tvSwitch: 'dual',
  bus1Volt: { uPhaseV: 57.7, u03V: 0, u2V: 0 },
  bus2Volt: { uPhaseV: 57.7, u03V: 0, u2V: 0 },
};

/** 计算 RCS-915AB 比率差动在给定制动电流 Ir 下的动作门槛 */
export function calcBusDiffThreshold(irA: number, iHcdA: number, kSlope: number): number {
  return Math.max(iHcdA, kSlope * irA);
}

function evalDiffVectors(vectors: Complex[], iHcdA: number, kSlope: number): DiffElementResult {
  let sumVec = C(0, 0);
  let sumAbs = 0;
  for (const v of vectors) {
    sumVec = cAdd(sumVec, v);
    sumAbs += cAbs(v);
  }
  const idA = cAbs(sumVec);
  const irA = sumAbs;
  const thresholdA = calcBusDiffThreshold(irA, iHcdA, kSlope);
  // 说明书公式 (1)(2)：Id > IHcd 且 Id > K * Ir
  const act = idA > iHcdA + 1e-6 && idA > kSlope * irA + 1e-6;
  return {
    idA: Number(idA.toFixed(3)),
    irA: Number(irA.toFixed(3)),
    kUsed: kSlope,
    thresholdA: Number(thresholdA.toFixed(3)),
    act,
  };
}

function evalVoltBlock(
  v: BusVoltageInput,
  s: RCS915Settings,
  anyCurrentFlow: boolean
): VoltBlockResult {
  const lowVoltAct = v.uPhaseV <= s.uLowBlockV;
  const u0Act = v.u03V >= s.u0BlockV;
  const u2Act = v.u2V >= s.u2BlockV;
  // 说明书 3.2.10：3U2 > 12V（即 U2 > 4V）且相电压跌落异常，或三相失压 |Ua|+|Ub|+|Uc| < 57.7V 且有负荷电流无零序扰动
  const tvBroken = v.uPhaseV < 18 && v.u03V < 2 && v.u2V < 2 && anyCurrentFlow;
  return {
    open: lowVoltAct || u0Act || u2Act,
    lowVoltAct,
    u0Act,
    u2Act,
    tvBroken,
    effectiveVolt: v,
  };
}

/**
 * 评估南瑞 RCS-915AB 微机母线保护装置在当前运行方式与交流/开入信号下的全部保护与告警状态
 */
export function evaluateRCS915(
  input: RCS915SignalInput,
  settings: RCS915Settings,
  straps: RCS915Straps
): RCS915EvalResult {
  // 1. 母线运行方式识别（说明书 3.2.9）
  const hasDoubleCross = input.branches.some((b) => b.isolator === 'both');
  const isSingleInterconnect = straps.lpSingleBus || hasDoubleCross;
  const runMode: RCS915EvalResult['runMode'] = isSingleInterconnect
    ? 'single_interconnect'
    : input.tieBreakerClosed
      ? 'dual_coupled'
      : 'dual_split';
  const runModeLabel =
    runMode === 'single_interconnect'
      ? hasDoubleCross
        ? '刀闸双跨（自动互联单母）'
        : '投单母方式（无选母互联）'
      : runMode === 'dual_coupled'
        ? '双母并列运行（母联合位）'
        : '双母分列运行（母联分位 · 大差低系数 KL）';

  // 2. 电压切换开关（说明书 3.2.12：仅并列/单母方式起作用，分列运行各自取本母 PT）
  const effBus1V =
    runMode !== 'dual_split' && input.tvSwitch === 'bus2' ? input.bus2Volt : input.bus1Volt;
  const effBus2V =
    runMode !== 'dual_split' && input.tvSwitch === 'bus1' ? input.bus1Volt : input.bus2Volt;

  const anyCurrent =
    input.tieCurrentA > 0.2 || input.branches.some((b) => b.currentA * b.taRatioFactor > 0.2);

  const bus1VoltBlock = evalVoltBlock(effBus1V, settings, anyCurrent);
  const bus2VoltBlock = evalVoltBlock(effBus2V, settings, anyCurrent);
  const tvBrokenAlarm = bus1VoltBlock.tvBroken || bus2VoltBlock.tvBroken;

  // 3. 构造大差、I 母小差、II 母小差电流相量组
  const bigVecs: Complex[] = [];
  const bus1Vecs: Complex[] = [];
  const bus2Vecs: Complex[] = [];

  for (const b of input.branches) {
    if (b.taRatioFactor <= 0) continue;
    const vec = fromPolar(b.currentA * b.taRatioFactor, b.angleDeg);
    bigVecs.push(vec);
    if (b.isolator === 'bus1' || b.isolator === 'both') {
      bus1Vecs.push(vec);
    }
    if (b.isolator === 'bus2' || b.isolator === 'both') {
      bus2Vecs.push(vec);
    }
  }

  // 母联电流（极性端在 I 母侧：I 母小差取 +I_ml，II 母小差取 -I_ml）
  // 说明书 3.2.5：当两母线均有电压且母联在跳位（TWJ=1）时，母联电流不计入小差（防死区误切双母）
  const bothBusHealthyVolt = !bus1VoltBlock.open && !bus2VoltBlock.open;
  const excludeTieFromSmall = !input.tieBreakerClosed && bothBusHealthyVolt && !input.deadZonePersist;
  const tieVec = fromPolar(input.tieCurrentA, input.tieAngleDeg);
  if (!excludeTieFromSmall && input.tieCurrentA > 1e-4) {
    bus1Vecs.push(tieVec);
    bus2Vecs.push(cSub(C(0, 0), tieVec));
  }

  // 大差制动系数：并列/单母/双跨取 KH；分列运行自动切 KL（说明书 3.2.2）
  const kBig = runMode === 'dual_split' ? settings.kLow : settings.kHigh;
  const bigDiff = evalDiffVectors(bigVecs, settings.iHcdA, kBig);
  const bus1Diff = evalDiffVectors(bus1Vecs, settings.iHcdA, settings.kHigh);
  const bus2Diff = evalDiffVectors(bus2Vecs, settings.iHcdA, settings.kHigh);

  // 4. TA 断线与异常检测（说明书 3.2.11：电压闭锁开放时不检测 TA 断线）
  const anyVoltOpen = bus1VoltBlock.open || bus2VoltBlock.open;
  const taBrokenBlock = !anyVoltOpen && bigDiff.idA > settings.iTaBrokenA;
  const tieTaBroken =
    !anyVoltOpen &&
    bigDiff.idA <= settings.iTaBrokenA &&
    bus1Diff.idA > settings.iTaBrokenA &&
    bus2Diff.idA > settings.iTaBrokenA;
  // 说明书 3.2.11(3)：仅母联 TA 断线不闭锁母差，但自动切单母方式
  const forceSingleByTieTa = tieTaBroken;
  const isolatorAlarm = hasDoubleCross || (bigDiff.idA <= settings.iTaBrokenA && (bus1Diff.idA > settings.iTaBrokenA || bus2Diff.idA > settings.iTaBrokenA) && !tieTaBroken);

  // 5. 母线比率差动 + 抗 TA 饱和 + 复压闭锁 + 故障母线选择（说明书图 3.4）
  const taSatBlocked = input.taSaturatedExternal && bigDiff.act;
  const busDiffAllowed = straps.lpBusDiff && !taBrokenBlock && !taSatBlocked;

  const v1Permit = !straps.lpVoltBlock || bus1VoltBlock.open;
  const v2Permit = !straps.lpVoltBlock || bus2VoltBlock.open;
  const anyVPermit = v1Permit || v2Permit;

  let diffTripBus1 = false;
  let diffTripBus2 = false;
  let diffTripTie = false;

  if (busDiffAllowed && bigDiff.act) {
    if (isSingleInterconnect || forceSingleByTieTa) {
      // 单母互联/双跨方式：不选母，同时切除两段母线与母联
      if (anyVPermit) {
        diffTripBus1 = true;
        diffTripBus2 = true;
        diffTripTie = input.tieBreakerClosed;
      }
    } else {
      if (bus1Diff.act && v1Permit) {
        diffTripBus1 = true;
        if (input.tieBreakerClosed) diffTripTie = true;
      }
      if (bus2Diff.act && v2Permit) {
        diffTripBus2 = true;
        if (input.tieBreakerClosed) diffTripTie = true;
      }
    }
  }

  // 6. 母联充电保护（说明书 3.2.3，不经复压闭锁）
  const tieChargeTrip =
    straps.lpTieCharge &&
    input.tieClosingPulse &&
    input.tieCurrentA >= settings.iChargeA;

  // 7. 母联过流保护（说明书 3.2.4，不经复压闭锁，仅投入母联过流压板时生效）
  const tieOvercurrentTrip =
    straps.lpTieOvercurrent &&
    !tieChargeTrip &&
    input.tieBreakerClosed &&
    input.tieCurrentA >= settings.iTieOvercurrentA;

  // 8. 母联死区保护（说明书 3.2.5 图 3.7）
  // 某段母线差动跳令发出后，母联已在跳位但母联 TA 仍有电流 > 0.1In(0.5A)，大差及故障侧小差不返回 -> 延时 Tsq 跳另一段母线
  let deadZoneTripBus1 = false;
  let deadZoneTripBus2 = false;
  if (input.deadZonePersist && !input.tieBreakerClosed && input.tieCurrentA > 0.5 && bigDiff.act && busDiffAllowed) {
    if (bus1Diff.act && !bus2Diff.act && v2Permit) {
      deadZoneTripBus2 = true;
    } else if (bus2Diff.act && !bus1Diff.act && v1Permit) {
      deadZoneTripBus1 = true;
    }
  }

  // 9. 母联失灵保护（说明书 3.2.5 图 3.6）
  const tieFailTripBoth =
    input.tieFailPersist &&
    (diffTripTie || tieChargeTrip) &&
    input.tieCurrentA >= settings.iTieBreakerFailA &&
    v1Permit &&
    v2Permit;

  // 10. 断路器失灵保护（说明书 3.2.8 图 3.9）
  let bfRetripBranchId: string | null = null;
  let bfTripTie = false;
  let bfTripBus1 = false;
  let bfTripBus2 = false;
  if (straps.lpBreakerFail) {
    for (const b of input.branches) {
      if (b.bfStartInput && b.currentA * b.taRatioFactor >= settings.iBfCurrentA) {
        const onBus1 = b.isolator === 'bus1' || b.isolator === 'both';
        const onBus2 = b.isolator === 'bus2' || b.isolator === 'both';
        if (onBus1 && v1Permit) {
          bfRetripBranchId = b.id;
          bfTripTie = true;
          bfTripBus1 = true;
        }
        if (onBus2 && v2Permit) {
          bfRetripBranchId = b.id;
          bfTripTie = true;
          bfTripBus2 = true;
        }
      }
    }
  }

  // 11. 综合出口（串联 8LP1 / 8LP2 / 8LP3 出口硬压板）
  const rawBus1 = diffTripBus1 || deadZoneTripBus1 || tieFailTripBoth || bfTripBus1;
  const rawBus2 = diffTripBus2 || deadZoneTripBus2 || tieFailTripBoth || bfTripBus2;
  const rawTie = diffTripTie || tieChargeTrip || tieOvercurrentTrip || bfTripTie;

  const finalTripBus1 = rawBus1 && straps.lpTripBus1;
  const finalTripBus2 = rawBus2 && straps.lpTripBus2;
  const finalTripTie = rawTie && straps.lpTripTie;
  const anyTrip = finalTripBus1 || finalTripBus2 || finalTripTie;

  // 最快动作时间估算（说明书 2.4：母差整组 < 15ms）
  const triggers: { time: number; name: string }[] = [];
  if (diffTripBus1 && diffTripBus2) triggers.push({ time: 0.014, name: '单母/互联方式母差动作（跳 I/II 母）' });
  else if (diffTripBus1) triggers.push({ time: 0.014, name: 'I 母比率差动动作（选跳 I 母及母联）' });
  else if (diffTripBus2) triggers.push({ time: 0.014, name: 'II 母比率差动动作（选跳 II 母及母联）' });
  if (tieChargeTrip) triggers.push({ time: 0.02, name: '母联充电保护动作（跳母联）' });
  if (deadZoneTripBus1 || deadZoneTripBus2) {
    triggers.push({
      time: settings.tDeadZoneSec + 0.015,
      name: `母联死区保护动作（延时 ${(settings.tDeadZoneSec * 1000).toFixed(0)}ms 跳另一母线）`,
    });
  }
  if (tieFailTripBoth) {
    triggers.push({
      time: settings.tTieBreakerFailSec + 0.015,
      name: `母联失灵保护动作（${settings.tTieBreakerFailSec}s 切 I/II 母）`,
    });
  }
  if (bfRetripBranchId) {
    triggers.push({
      time: settings.tBfBusSec,
      name: `断路器失灵保护动作（跟跳 ${bfRetripBranchId}→跳母联→切故障母线）`,
    });
  }
  if (tieOvercurrentTrip) {
    triggers.push({ time: settings.tTieOvercurrentSec, name: '母联过流保护动作（跳母联）' });
  }
  triggers.sort((a, b) => a.time - b.time);

  const expectedTripTimeSec = anyTrip && triggers.length > 0 ? triggers[0].time : null;

  let actionSummary = `装置正常运行（${runModeLabel}），大差/小差平衡无动作`;
  if (taBrokenBlock) {
    actionSummary = `告警：大差电流 ${bigDiff.idA.toFixed(2)}A > TA 断线定值 ${settings.iTaBrokenA}A 且电压正常，报 TA 断线并闭锁母差！`;
  } else if (taSatBlocked) {
    actionSummary = '抗 TA 饱和检测元件动作：识别为区外故障 TA 深度饱和，可靠闭锁母差出口！';
  } else if (triggers.length > 0 && !anyTrip) {
    actionSummary = `${triggers[0].name}（条件满足，但对应出口硬压板 8LP1/8LP2/8LP3 未投入！）`;
  } else if (anyTrip && triggers.length > 0) {
    const outTargets = [
      finalTripBus1 ? '跳 I 母' : '',
      finalTripBus2 ? '跳 II 母' : '',
      finalTripTie ? '跳母联' : '',
    ]
      .filter(Boolean)
      .join(' + ');
    actionSummary = `${triggers[0].name} → 出口：${outTargets}（${(triggers[0].time * 1000).toFixed(0)} ms）`;
  } else if (bigDiff.act && straps.lpBusDiff && straps.lpVoltBlock && !anyVPermit) {
    actionSummary = '大差比率差动已启动，但 I/II 母复合电压闭锁未开放，可靠闭锁防误动！';
  }

  const logicNodes: LogicNodeState[] = [
    { id: 'big_diff', label: `大差比率差动 (K=${kBig})`, active: bigDiff.act, detail: `Id=${bigDiff.idA.toFixed(2)}A / 门槛${bigDiff.thresholdA.toFixed(2)}A` },
    { id: 'b1_diff', label: 'I 母小差选母', active: bus1Diff.act, detail: `Id1=${bus1Diff.idA.toFixed(2)}A` },
    { id: 'b2_diff', label: 'II 母小差选母', active: bus2Diff.act, detail: `Id2=${bus2Diff.idA.toFixed(2)}A` },
    { id: 'v1_open', label: 'I 母复压闭锁开放', active: bus1VoltBlock.open, detail: `U=${effBus1V.uPhaseV.toFixed(1)}V` },
    { id: 'v2_open', label: 'II 母复压闭锁开放', active: bus2VoltBlock.open, detail: `U=${effBus2V.uPhaseV.toFixed(1)}V` },
    { id: 'ta_blk', label: 'TA断线/饱和闭锁', active: taBrokenBlock || taSatBlocked, detail: taSatBlocked ? '抗饱和闭锁' : taBrokenBlock ? 'TA断线闭锁' : '正常开放' },
    { id: 'tie_prot', label: '母联充电/死区/失灵', active: tieChargeTrip || deadZoneTripBus1 || deadZoneTripBus2 || tieFailTripBoth },
    { id: 'bf_prot', label: '断路器失灵保护', active: Boolean(bfRetripBranchId), detail: bfRetripBranchId ?? '未启动' },
    { id: 'trip_b1', label: '跳 I 母出口', active: finalTripBus1 },
    { id: 'trip_b2', label: '跳 II 母出口', active: finalTripBus2 },
  ];

  return {
    runMode,
    runModeLabel,
    hasDoubleCross,
    isolatorAlarm,
    bigDiff,
    bus1Diff,
    bus2Diff,
    bus1VoltBlock,
    bus2VoltBlock,
    taBrokenBlock,
    tieTaBroken,
    tvBrokenAlarm,
    taSatBlocked,
    diffTripBus1,
    diffTripBus2,
    diffTripTie,
    tieChargeTrip,
    tieOvercurrentTrip,
    deadZoneTripBus1,
    deadZoneTripBus2,
    tieFailTripBoth,
    bfRetripBranchId,
    bfTripTie,
    bfTripBus1,
    bfTripBus2,
    finalTripBus1,
    finalTripBus2,
    finalTripTie,
    anyTrip,
    expectedTripTimeSec,
    actionSummary,
    logicNodes,
  };
}
