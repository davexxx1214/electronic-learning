/**
 * 南瑞 RCS-978 变压器成套微机保护装置算法与比率制动差动内核
 * 支持 6V/6I 双侧电流输入、比率制动折线特性、差动速断、二次谐波涌流制动闭锁与后备过流
 */

import { cAbs, cAdd, cScale, cSub, fromPolar } from '@/core/math/complex';
import { LogicNodeState } from '@/core/micro-protect/rcs941';

export interface RCS978Settings {
  /** 差动启动电流 Icdqd (A 二次标幺/安培) */
  icdMinA: number;
  /** 差动速断电流 Isd (A) */
  isdA: number;
  /** 比率制动拐点电流 Ir0 (A) */
  irKneeA: number;
  /** 第一段制动斜率 K1（拐点后） */
  slopeK1: number;
  /** 二次谐波制动比定值 K2xb (%)，经典 15% */
  harmonic2BlockPct: number;
  /** 复压过流定值 (A) 与延时 (s) */
  overcurrentA: number;
  overcurrentTimeSec: number;
}

export interface RCS978Straps {
  /** 1LP1 差动保护投退 */
  lpDiff: boolean;
  /** 1LP2 差动速断投退 */
  lpDiffFast: boolean;
  /** 1LP3 二次谐波制动投退 */
  lpHarmonic2: boolean;
  /** 1LP4 高压侧复压过流投退 */
  lpOvercurrent: boolean;
  /** 1LP5 重瓦斯非电量投退 */
  lpHeavyGas: boolean;
  /** 8LP1 跳高压侧断路器出口压板 */
  lpTripHigh: boolean;
  /** 8LP2 跳低压侧断路器出口压板 */
  lpTripLow: boolean;
}

export interface TesterSixISignal {
  /** 高压侧（第一组）A/B/C 电流幅值与相位 */
  ia1A: number;
  ia1Deg: number;
  ib1A: number;
  ib1Deg: number;
  ic1A: number;
  ic1Deg: number;
  /** 低压侧（第二组，已做 Y/Δ 移相归算后）A/B/C 电流幅值与相位 */
  ia2A: number;
  ia2Deg: number;
  ib2A: number;
  ib2Deg: number;
  ic2A: number;
  ic2Deg: number;
  /** 叠加的二次谐波含量占比 (%)，用于模拟变压器空载合闸励磁涌流 */
  harmonic2Pct: number;
  /** 重瓦斯非电量开入模拟 */
  heavyGasInput: boolean;
}

export interface RCS978EvalResult {
  /** 三相差流 Id (A) 与制动电流 Ir (A) */
  phases: {
    a: { idA: number; irA: number; thresholdA: number; act: boolean };
    b: { idA: number; irA: number; thresholdA: number; act: boolean };
    c: { idA: number; irA: number; thresholdA: number; act: boolean };
  };
  /** 最严重工作点（用于绘图高亮） */
  maxIdA: number;
  correspondingIrA: number;
  /** 对应工作点下的比率制动门槛值 */
  thresholdAtWorkPointA: number;
  /** 差动速断动作 */
  diffFastAct: boolean;
  /** 比率差动动作（未计谐波闭锁前） */
  ratioDiffRawAct: boolean;
  /** 二次谐波制动是否触发闭锁 */
  harmonicBlocked: boolean;
  /** 复压过流动作 */
  overcurrentAct: boolean;
  /** 重瓦斯动作 */
  heavyGasAct: boolean;
  /** 最终跳闸出口 */
  tripOutput: boolean;
  expectedTripTimeSec: number | null;
  actionSummary: string;
  logicNodes: LogicNodeState[];
}

export const DEFAULT_RCS978_SETTINGS: RCS978Settings = {
  icdMinA: 0.6,
  isdA: 6.0,
  irKneeA: 1.0,
  slopeK1: 0.5,
  harmonic2BlockPct: 15,
  overcurrentA: 4.5,
  overcurrentTimeSec: 1.0,
};

export const DEFAULT_RCS978_STRAPS: RCS978Straps = {
  lpDiff: true,
  lpDiffFast: true,
  lpHarmonic2: true,
  lpOvercurrent: true,
  lpHeavyGas: true,
  lpTripHigh: true,
  lpTripLow: true,
};

export const DEFAULT_6I_INPUT: TesterSixISignal = {
  // 穿越性正常负荷：高压侧 1A∠0°，低压侧 1A∠180° -> 差流 Id=0，制动 Ir=1A
  ia1A: 1.0,
  ia1Deg: 0,
  ib1A: 1.0,
  ib1Deg: -120,
  ic1A: 1.0,
  ic1Deg: 120,
  ia2A: 1.0,
  ia2Deg: 180,
  ib2A: 1.0,
  ib2Deg: 60,
  ic2A: 1.0,
  ic2Deg: -60,
  harmonic2Pct: 0,
  heavyGasInput: false,
};

/** 计算给定制动电流 Ir 下的比率差动门槛值 Id_op(Ir) */
export function calcDiffThreshold(irA: number, s: RCS978Settings): number {
  if (irA <= s.irKneeA) return s.icdMinA;
  return s.icdMinA + s.slopeK1 * (irA - s.irKneeA);
}

export function evaluateRCS978(
  input: TesterSixISignal,
  settings: RCS978Settings,
  straps: RCS978Straps
): RCS978EvalResult {
  const evalPhase = (i1Mag: number, i1Deg: number, i2Mag: number, i2Deg: number) => {
    const I1 = fromPolar(i1Mag, i1Deg);
    const I2 = fromPolar(i2Mag, i2Deg);
    // 差流 Id = |I1 + I2|（同极性流入方向为正，穿越性电流相位差 180° 故相抵为 0）
    const idA = cAbs(cAdd(I1, I2));
    // 制动电流 Ir = 0.5 * |I1 - I2|
    const irA = cAbs(cScale(cSub(I1, I2), 0.5));
    const thresholdA = calcDiffThreshold(irA, settings);
    return {
      idA: Number(idA.toFixed(3)),
      irA: Number(irA.toFixed(3)),
      thresholdA: Number(thresholdA.toFixed(3)),
      act: idA >= thresholdA,
    };
  };

  const pa = evalPhase(input.ia1A, input.ia1Deg, input.ia2A, input.ia2Deg);
  const pb = evalPhase(input.ib1A, input.ib1Deg, input.ib2A, input.ib2Deg);
  const pc = evalPhase(input.ic1A, input.ic1Deg, input.ic2A, input.ic2Deg);

  // 取差流最大相作为主观察点
  const worst = [pa, pb, pc].sort((x, y) => y.idA - x.idA)[0];
  const maxIHigh = Math.max(input.ia1A, input.ib1A, input.ic1A);

  const diffFastAct = straps.lpDiffFast && worst.idA >= settings.isdA;
  const ratioDiffRawAct = straps.lpDiff && (pa.act || pb.act || pc.act);
  const harmonicBlocked = straps.lpHarmonic2 && input.harmonic2Pct >= settings.harmonic2BlockPct;
  const ratioDiffEffective = ratioDiffRawAct && !harmonicBlocked;
  const overcurrentAct = straps.lpOvercurrent && maxIHigh >= settings.overcurrentA;
  const heavyGasAct = straps.lpHeavyGas && input.heavyGasInput;

  const hasTripStrap = straps.lpTripHigh || straps.lpTripLow;
  const triggers: { time: number; name: string }[] = [];
  if (heavyGasAct) triggers.push({ time: 0.015, name: '重瓦斯非电量跳闸' });
  if (diffFastAct) triggers.push({ time: 0.02, name: '差动速断瞬时动作' });
  if (ratioDiffEffective) triggers.push({ time: 0.03, name: '比率制动差动动作' });
  if (overcurrentAct) triggers.push({ time: settings.overcurrentTimeSec + 0.025, name: '高压侧复压过流动作' });

  triggers.sort((a, b) => a.time - b.time);
  const anyAct = triggers.length > 0;
  const tripOutput = anyAct && hasTripStrap;
  const expectedTripTimeSec = tripOutput ? triggers[0].time : null;

  let actionSummary = '变压器差动平衡（穿越性运行正常）';
  if (ratioDiffRawAct && harmonicBlocked && !diffFastAct && !heavyGasAct) {
    actionSummary = `二次谐波占比 ${input.harmonic2Pct}% ≥ ${settings.harmonic2BlockPct}%：判定为励磁涌流，差动保护可靠闭锁！`;
  } else if (anyAct && !hasTripStrap) {
    actionSummary = `${triggers[0].name}（出口跳闸压板 8LP1/8LP2 未投入，未跳闸！）`;
  } else if (tripOutput) {
    actionSummary = `${triggers[0].name}，跳各侧断路器（动作时间 ${(triggers[0].time * 1000).toFixed(0)} ms）`;
  }

  const logicNodes: LogicNodeState[] = [
    { id: 'diff_fast', label: '差动速断 (Id≥Isd)', active: diffFastAct, detail: `Id=${worst.idA.toFixed(2)}A / ${settings.isdA}A` },
    { id: 'ratio_diff', label: '比率差动判据', active: ratioDiffRawAct, detail: `门槛 ${worst.thresholdA.toFixed(2)}A` },
    { id: 'h2_block', label: '二次谐波制动闭锁', active: harmonicBlocked, detail: `2次谐波 ${input.harmonic2Pct}%` },
    { id: 'ratio_out', label: '比率差动出口', active: ratioDiffEffective },
    { id: 'oc', label: '高压侧过流后备', active: overcurrentAct, detail: `I1max=${maxIHigh.toFixed(2)}A` },
    { id: 'gas', label: '重瓦斯非电量', active: heavyGasAct },
    { id: 'lp_out', label: '8LP1/8LP2 出口压板', active: hasTripStrap },
    { id: 'trip', label: '主变保护跳闸总出口', active: tripOutput },
  ];

  return {
    phases: { a: pa, b: pb, c: pc },
    maxIdA: worst.idA,
    correspondingIrA: worst.irA,
    thresholdAtWorkPointA: worst.thresholdA,
    diffFastAct,
    ratioDiffRawAct,
    harmonicBlocked,
    overcurrentAct,
    heavyGasAct,
    tripOutput,
    expectedTripTimeSec,
    actionSummary,
    logicNodes,
  };
}
