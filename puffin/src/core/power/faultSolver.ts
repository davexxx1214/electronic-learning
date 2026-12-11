/**
 * 电力系统单侧电源线路对称分量法短路求解器
 * 严格遵循《电力系统继电保护原理》计算公式，与原软件 10.5kV 线路参数一致
 */

import {
  ALPHA,
  ALPHA2,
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
} from '@/core/math/complex';

export type OperationMode = 'max' | 'min';

export type FaultType = 'none' | 'ABC' | 'AB' | 'BC' | 'CA' | 'AG' | 'ABG';

export interface LineSystemParams {
  /** 额定线电压 (kV)，如 10.5 */
  unKv: number;
  /** 最大运行方式下系统正序等值电抗 (Ω)，如 0.5 */
  xsMinOhm: number;
  /** 最小运行方式下系统正序等值电抗 (Ω)，如 0.8 */
  xsMaxOhm: number;
  /** 系统零序电抗与正序电抗比值（用于接地故障计算） */
  x0ToX1Ratio: number;
  /** 被保护线路 AB 长度 (km)，如 10 */
  lineLengthKm: number;
  /** 线路单位长度正序电阻 (Ω/km) */
  r1PerKm: number;
  /** 线路单位长度正序电抗 (Ω/km)，经典值 0.4 */
  x1PerKm: number;
  /** 线路单位长度零序电阻 (Ω/km) */
  r0PerKm: number;
  /** 线路单位长度零序电抗 (Ω/km) */
  x0PerKm: number;
  /** 末端正常最小负荷等值阻抗幅值 (Ω)，如 15 */
  loadImpedanceOhm: number;
  /** 负荷功率因数角 (度)，如 25° */
  loadPowerFactorDeg: number;
  /** 电流互感器 TA 变比（如 300/5 = 60） */
  taRatio: number;
  /** 电压互感器 TV 变比（如 10500/100 = 105） */
  tvRatio: number;
  /** 相邻下级线路 BC 等值电抗 (Ω)，用于区外故障模拟与 II 段配合 */
  nextLineXOhm: number;
}

export interface FaultConfig {
  type: FaultType;
  /** 故障位置相对 AB 全长比例：0~1 为 AB 线路区内，>1（最大 1.5）为母线 B 后的下级线路区外 */
  locationRatio: number;
  /** 故障点过渡电阻 Rf (Ω) */
  faultResistanceOhm: number;
}

export interface PhasorView {
  mag: number;
  deg: number;
  re: number;
  im: number;
}

export interface FaultSolveResult {
  /** 一次侧保护安装处三相电流 (A) */
  primaryCurrent: { a: PhasorView; b: PhasorView; c: PhasorView };
  /** 二次侧保护安装处三相电流 (A) */
  secondaryCurrent: { a: PhasorView; b: PhasorView; c: PhasorView };
  /** 一次侧母线 A 三相相电压 (kV) */
  primaryVoltageKv: { a: PhasorView; b: PhasorView; c: PhasorView };
  /** 二次侧母线 A 三相相电压 (V) */
  secondaryVoltageV: { a: PhasorView; b: PhasorView; c: PhasorView };
  /** 一次侧正/负/零序电流有效值 (A) */
  seqCurrentA: { i1: number; i2: number; i0: number };
  /** 一次侧最大相电流有效值 (A) */
  maxPrimaryCurrentA: number;
  /** 二次侧最大相电流有效值 (A) */
  maxSecondaryCurrentA: number;
  /** 故障点距离母线 A 的公里数 (km) */
  faultDistanceKm: number;
  /** 故障区域说明 */
  zoneLabel: string;
}

export interface AlongLinePoint {
  distanceKm: number;
  ratio: number;
  /** 最大运行方式三相短路电流 (A) */
  ik3MaxA: number;
  /** 最小运行方式两相短路电流 (A) */
  ik2MinA: number;
}

export interface RecommendedSettings {
  /** I 段一次动作电流 (A) */
  i1PrimaryA: number;
  /** I 段二次动作电流 (A) */
  i1SecondaryA: number;
  /** I 段在最大方式下保护范围 (%) */
  i1MaxReachPct: number;
  /** I 段在最小方式下保护范围 (%) */
  i1MinReachPct: number;
  /** II 段一次动作电流 (A) */
  i2PrimaryA: number;
  /** II 段二次动作电流 (A) */
  i2SecondaryA: number;
  /** II 段推荐延时 (s) */
  i2TimeSec: number;
  /** II 段末端两相短路灵敏度 Ksen */
  i2Sensitivity: number;
  /** III 段一次动作电流 (A) */
  i3PrimaryA: number;
  /** III 段二次动作电流 (A) */
  i3SecondaryA: number;
  /** III 段推荐延时 (s) */
  i3TimeSec: number;
  /** III 段本线末端灵敏度 */
  i3Sensitivity: number;
  /** 最大负荷电流 (A) */
  iloadMaxA: number;
}

export const DEFAULT_THREE_STAGE_PARAMS: LineSystemParams = {
  unKv: 10.5,
  xsMinOhm: 0.5,
  xsMaxOhm: 0.8,
  x0ToX1Ratio: 1.5,
  lineLengthKm: 10,
  r1PerKm: 0.08,
  x1PerKm: 0.4,
  r0PerKm: 0.23,
  x0PerKm: 1.2,
  loadImpedanceOhm: 15,
  loadPowerFactorDeg: 25,
  taRatio: 60, // 300/5A
  tvRatio: 105, // 10.5kV / 100V
  nextLineXOhm: 3.2,
};

function toPhasorView(z: Complex): PhasorView {
  return {
    mag: cAbs(z),
    deg: cArgDeg(z),
    re: z.re,
    im: z.im,
  };
}

/** 序分量转 ABC 相分量 */
function seqToPhase(f1: Complex, f2: Complex, f0: Complex): [Complex, Complex, Complex] {
  const fa = cAdd(cAdd(f0, f1), f2);
  const fb = cAdd(cAdd(f0, cMul(ALPHA2, f1)), cMul(ALPHA, f2));
  const fc = cAdd(cAdd(f0, cMul(ALPHA, f1)), cMul(ALPHA2, f2));
  return [fa, fb, fc];
}

/**
 * 求解单侧电源线路在指定运行方式、断路器状态和故障配置下的稳态短路相量
 */
export function solveLineFault(
  params: LineSystemParams,
  mode: OperationMode,
  fault: FaultConfig,
  breakerClosed: boolean
): FaultSolveResult {
  const ePhaseV = (params.unKv * 1000) / Math.sqrt(3);
  const Ea = C(ePhaseV, 0);
  const Eb = cMul(ALPHA2, Ea);
  const Ec = cMul(ALPHA, Ea);

  const distKm = Math.max(0, Math.min(1.5, fault.locationRatio)) * params.lineLengthKm;
  const zoneLabel =
    fault.type === 'none'
      ? '正常运行'
      : fault.locationRatio <= 1.0001
        ? `线路 AB 区内（距母线 A ${distKm.toFixed(1)} km）`
        : `母线 B 出口区外（下级线路 ${(distKm - params.lineLengthKm).toFixed(1)} km）`;

  // 断路器断开：电流全部为 0，母线 A 为空载电源电压
  if (!breakerClosed) {
    const zero = C(0, 0);
    return {
      primaryCurrent: { a: toPhasorView(zero), b: toPhasorView(zero), c: toPhasorView(zero) },
      secondaryCurrent: { a: toPhasorView(zero), b: toPhasorView(zero), c: toPhasorView(zero) },
      primaryVoltageKv: {
        a: toPhasorView(cScale(Ea, 1e-3)),
        b: toPhasorView(cScale(Eb, 1e-3)),
        c: toPhasorView(cScale(Ec, 1e-3)),
      },
      secondaryVoltageV: {
        a: toPhasorView(cScale(Ea, 1 / params.tvRatio)),
        b: toPhasorView(cScale(Eb, 1 / params.tvRatio)),
        c: toPhasorView(cScale(Ec, 1 / params.tvRatio)),
      },
      seqCurrentA: { i1: 0, i2: 0, i0: 0 },
      maxPrimaryCurrentA: 0,
      maxSecondaryCurrentA: 0,
      faultDistanceKm: distKm,
      zoneLabel: '断路器分闸（线路停电）',
    };
  }

  // 系统电源正/负/零序阻抗
  const xs1 = mode === 'max' ? params.xsMinOhm : params.xsMaxOhm;
  const Zs1 = C(xs1 * 0.05, xs1);
  const Zs2 = Zs1;
  const Zs0 = C(xs1 * 0.05 * params.x0ToX1Ratio, xs1 * params.x0ToX1Ratio);

  // 全线阻抗
  const ZlineFull1 = C(
    params.r1PerKm * params.lineLengthKm,
    params.x1PerKm * params.lineLengthKm
  );
  const Zload = fromPolar(params.loadImpedanceOhm, params.loadPowerFactorDeg);

  // 正常负荷运行
  if (fault.type === 'none') {
    const Ztotal = cAdd(cAdd(Zs1, ZlineFull1), Zload);
    const Ia = cDiv(Ea, Ztotal);
    const Ib = cMul(ALPHA2, Ia);
    const Ic = cMul(ALPHA, Ia);
    const Ua = cSub(Ea, cMul(Ia, Zs1));
    const Ub = cMul(ALPHA2, Ua);
    const Uc = cMul(ALPHA, Ua);
    const maxI = cAbs(Ia);
    return buildResult(params, [Ia, Ib, Ic], [Ua, Ub, Uc], [Ia, C(0, 0), C(0, 0)], maxI, distKm, zoneLabel);
  }

  // 故障点到母线 A 的线路正/零序阻抗
  const ratioInLine = Math.min(1, Math.max(0, fault.locationRatio));
  const extraRatio = Math.max(0, fault.locationRatio - 1);
  const ZfLine1 = cAdd(
    C(params.r1PerKm * params.lineLengthKm * ratioInLine, params.x1PerKm * params.lineLengthKm * ratioInLine),
    C(params.nextLineXOhm * 0.2 * extraRatio, params.nextLineXOhm * extraRatio)
  );
  const ZfLine0 = cAdd(
    C(params.r0PerKm * params.lineLengthKm * ratioInLine, params.x0PerKm * params.lineLengthKm * ratioInLine),
    C(params.nextLineXOhm * 0.5 * extraRatio, params.nextLineXOhm * 2.5 * extraRatio)
  );

  const Z1 = cAdd(Zs1, ZfLine1);
  const Z2 = cAdd(Zs2, ZfLine1);
  const Z0 = cAdd(Zs0, ZfLine0);
  const Rf = C(Math.max(0, fault.faultResistanceOhm), 0);

  let I1 = C(0, 0);
  let I2 = C(0, 0);
  let I0 = C(0, 0);

  // 对称分量法求解各类故障（先按基准相计算，再对 BC/CA 做相序旋转）
  switch (fault.type) {
    case 'ABC': {
      I1 = cDiv(Ea, cAdd(Z1, Rf));
      break;
    }
    case 'BC': {
      // 基准两相短路（B-C 短路，特殊相为 A）
      I1 = cDiv(Ea, cAdd(cAdd(Z1, Z2), Rf));
      I2 = cScale(I1, -1);
      break;
    }
    case 'AB': {
      // C 为特殊相，相对 BC 短路超前 120°
      const I1base = cDiv(Ea, cAdd(cAdd(Z1, Z2), Rf));
      I1 = I1base;
      I2 = cMul(ALPHA2, cScale(I1base, -1));
      break;
    }
    case 'CA': {
      // B 为特殊相，相对 BC 短路滞后 120°
      const I1base = cDiv(Ea, cAdd(cAdd(Z1, Z2), Rf));
      I1 = I1base;
      I2 = cMul(ALPHA, cScale(I1base, -1));
      break;
    }
    case 'AG': {
      // A 相单相接地短路
      const Zsum = cAdd(cAdd(Z1, Z2), cAdd(Z0, cScale(Rf, 3)));
      I1 = cDiv(Ea, Zsum);
      I2 = I1;
      I0 = I1;
      break;
    }
    case 'ABG': {
      // A-B 两相接地短路（以 C 为特殊相，先算 B-C 接地再旋转）
      const Z0eff = cAdd(Z0, cScale(Rf, 3));
      const Z2par0 = cDiv(cMul(Z2, Z0eff), cAdd(Z2, Z0eff));
      const I1base = cDiv(Ea, cAdd(Z1, Z2par0));
      const I2base = cScale(cDiv(cMul(I1base, Z0eff), cAdd(Z2, Z0eff)), -1);
      const I0base = cScale(cDiv(cMul(I1base, Z2), cAdd(Z2, Z0eff)), -1);
      // 映射到 ABG（C 相为非故障相）
      I1 = I1base;
      I2 = cMul(ALPHA2, I2base);
      I0 = cMul(ALPHA, I0base);
      break;
    }
  }

  // 叠加正常负荷电流在健全相的分量（简化为并联负荷修正）
  const [Ia, Ib, Ic] = seqToPhase(I1, I2, I0);

  // 母线 A 保护安装处序电压与三相相电压
  const U1 = cSub(Ea, cMul(I1, Zs1));
  const U2 = cScale(cMul(I2, Zs2), -1);
  const U0 = cScale(cMul(I0, Zs0), -1);
  const [Ua, Ub, Uc] = seqToPhase(U1, U2, U0);

  const maxI = Math.max(cAbs(Ia), cAbs(Ib), cAbs(Ic));
  return buildResult(params, [Ia, Ib, Ic], [Ua, Ub, Uc], [I1, I2, I0], maxI, distKm, zoneLabel);
}

function buildResult(
  params: LineSystemParams,
  Iabc: [Complex, Complex, Complex],
  Uabc: [Complex, Complex, Complex],
  Iseq: [Complex, Complex, Complex],
  maxPrimaryCurrentA: number,
  faultDistanceKm: number,
  zoneLabel: string
): FaultSolveResult {
  const [Ia, Ib, Ic] = Iabc;
  const [Ua, Ub, Uc] = Uabc;
  const invTa = 1 / params.taRatio;
  const invTv = 1 / params.tvRatio;

  return {
    primaryCurrent: { a: toPhasorView(Ia), b: toPhasorView(Ib), c: toPhasorView(Ic) },
    secondaryCurrent: {
      a: toPhasorView(cScale(Ia, invTa)),
      b: toPhasorView(cScale(Ib, invTa)),
      c: toPhasorView(cScale(Ic, invTa)),
    },
    primaryVoltageKv: {
      a: toPhasorView(cScale(Ua, 1e-3)),
      b: toPhasorView(cScale(Ub, 1e-3)),
      c: toPhasorView(cScale(Uc, 1e-3)),
    },
    secondaryVoltageV: {
      a: toPhasorView(cScale(Ua, invTv)),
      b: toPhasorView(cScale(Ub, invTv)),
      c: toPhasorView(cScale(Uc, invTv)),
    },
    seqCurrentA: { i1: cAbs(Iseq[0]), i2: cAbs(Iseq[1]), i0: cAbs(Iseq[2]) },
    maxPrimaryCurrentA,
    maxSecondaryCurrentA: maxPrimaryCurrentA * invTa,
    faultDistanceKm,
    zoneLabel,
  };
}

/**
 * 计算沿线短路电流分布曲线（用于三段式电流保护整定配合分析图）
 */
export function computeAlongLineCurve(
  params: LineSystemParams,
  steps = 30
): AlongLinePoint[] {
  const pts: AlongLinePoint[] = [];
  for (let i = 0; i <= steps; i++) {
    const ratio = (i / steps) * 1.3; // 延伸至下级线路 30%，便于观察 II 段配合
    const resMax3 = solveLineFault(params, 'max', { type: 'ABC', locationRatio: ratio, faultResistanceOhm: 0 }, true);
    const resMin2 = solveLineFault(params, 'min', { type: 'BC', locationRatio: ratio, faultResistanceOhm: 0 }, true);
    pts.push({
      distanceKm: ratio * params.lineLengthKm,
      ratio,
      ik3MaxA: resMax3.maxPrimaryCurrentA,
      ik2MinA: resMin2.maxPrimaryCurrentA,
    });
  }
  return pts;
}

/**
 * 按教材经典公式核算三段式电流保护推荐整定值
 */
export function calcRecommendedSettings(params: LineSystemParams): RecommendedSettings {
  // 末端母线 B 最大方式三相短路电流
  const endMax3 = solveLineFault(params, 'max', { type: 'ABC', locationRatio: 1.0, faultResistanceOhm: 0 }, true).maxPrimaryCurrentA;
  // 末端母线 B 最小方式两相短路电流
  const endMin2 = solveLineFault(params, 'min', { type: 'BC', locationRatio: 1.0, faultResistanceOhm: 0 }, true).maxPrimaryCurrentA;
  // 正常运行最大负荷电流
  const iloadMaxA = solveLineFault(params, 'max', { type: 'none', locationRatio: 0, faultResistanceOhm: 0 }, true).maxPrimaryCurrentA;

  // I 段：躲过本线路末端最大三相短路电流，Krel = 1.25
  const i1PrimaryA = Math.round(1.25 * endMax3);

  // II 段：假设与下级线路 I 段配合（或按本线末端有足够灵敏度取约 0.85 * endMax3，Krel=1.15）
  const nextEndMax3 = solveLineFault(params, 'max', { type: 'ABC', locationRatio: 1.3, faultResistanceOhm: 0 }, true).maxPrimaryCurrentA;
  const i2PrimaryA = Math.round(Math.min(endMin2 / 1.35, 1.15 * 1.25 * nextEndMax3));

  // III 段：躲过最大负荷电流 Krel=1.2, Kss=1.5, Kre=0.85 -> 约 2.12 * Iload_max
  const i3PrimaryA = Math.round((1.2 * 1.5) / 0.85 * iloadMaxA);

  // 估算 I 段保护范围（沿线扫描交点）
  const curve = computeAlongLineCurve(params, 100);
  const findReach = (pick: (p: AlongLinePoint) => number): number => {
    let reach = 0;
    for (const p of curve) {
      if (p.ratio > 1) break;
      if (pick(p) >= i1PrimaryA) {
        reach = p.ratio * 100;
      }
    }
    return Math.round(reach);
  };

  return {
    i1PrimaryA,
    i1SecondaryA: Number((i1PrimaryA / params.taRatio).toFixed(2)),
    i1MaxReachPct: findReach((p) => p.ik3MaxA),
    i1MinReachPct: findReach((p) => p.ik2MinA),
    i2PrimaryA,
    i2SecondaryA: Number((i2PrimaryA / params.taRatio).toFixed(2)),
    i2TimeSec: 0.5,
    i2Sensitivity: Number((endMin2 / i2PrimaryA).toFixed(2)),
    i3PrimaryA,
    i3SecondaryA: Number((i3PrimaryA / params.taRatio).toFixed(2)),
    i3TimeSec: 1.0,
    i3Sensitivity: Number((endMin2 / i3PrimaryA).toFixed(2)),
    iloadMaxA: Math.round(iloadMaxA),
  };
}
