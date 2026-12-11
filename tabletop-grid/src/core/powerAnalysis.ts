/**
 * 《电力系统分析》专项实验物理内核：
 * 1. 功率因数与无功补偿分析
 * 2. 变压器变比与标幺值折算
 * 3. 对称分量法与三相/两相/单相短路计算
 * 4. 单机无穷大系统暂态功角稳定（RK4 摇摆微分方程 + 等面积定则）
 */

import { Complex, cAbs, cAdd, cArgDeg, cDiv, cMul, cScale, cSub, fromPolar } from '@/core/complex';

/* ============================================================================
 * 1. 无功补偿与功率因数分析
 * ============================================================================ */
export interface ReactiveCompResult {
  pMw: number;
  qLoadMvar: number;
  qCapMvar: number;
  qNetMvar: number;
  sBeforeMva: number;
  sAfterMva: number;
  pfBefore: number;
  pfAfter: number;
  lineLossBeforeMw: number;
  lineLossAfterMw: number;
  lossReductionPct: number;
}

export function evaluateReactiveComp(
  pMw: number,
  qLoadMvar: number,
  qCapMvar: number,
  lineROhm = 6.0,
  vLineKv = 110
): ReactiveCompResult {
  const qNet = qLoadMvar - qCapMvar;
  const sBefore = Math.hypot(pMw, qLoadMvar);
  const sAfter = Math.hypot(pMw, qNet);
  const pfBefore = sBefore > 0.1 ? pMw / sBefore : 1;
  const pfAfter = sAfter > 0.1 ? pMw / sAfter : 1;
  // 线路网损 ΔP = (S^2 / U^2) * R
  const lossBefore = ((sBefore * sBefore) / (vLineKv * vLineKv)) * lineROhm;
  const lossAfter = ((sAfter * sAfter) / (vLineKv * vLineKv)) * lineROhm;
  const reduction = lossBefore > 1e-4 ? ((lossBefore - lossAfter) / lossBefore) * 100 : 0;

  return {
    pMw,
    qLoadMvar,
    qCapMvar,
    qNetMvar: Number(qNet.toFixed(1)),
    sBeforeMva: Number(sBefore.toFixed(1)),
    sAfterMva: Number(sAfter.toFixed(1)),
    pfBefore: Number(pfBefore.toFixed(3)),
    pfAfter: Number(pfAfter.toFixed(3)),
    lineLossBeforeMw: Number(lossBefore.toFixed(2)),
    lineLossAfterMw: Number(lossAfter.toFixed(2)),
    lossReductionPct: Number(reduction.toFixed(1)),
  };
}

/* ============================================================================
 * 2. 对称分量法短路分析（110kV 系统，基准相电压 63.51 kV）
 * ============================================================================ */
export type ShortCircuitType = 'ABC' | 'BC' | 'AG' | 'BCG';

export interface PhasorQty {
  mag: number;
  deg: number;
}

export interface ShortCircuitAnalysis {
  faultType: ShortCircuitType;
  /** 三相短路电流 (kA) */
  iaKa: PhasorQty;
  ibKa: PhasorQty;
  icKa: PhasorQty;
  /** 故障母线三相电压 (kV) */
  uaKv: PhasorQty;
  ubKv: PhasorQty;
  ucKv: PhasorQty;
  /** 正序 / 负序 / 零序电流分量 (kA) */
  i1Ka: PhasorQty;
  i2Ka: PhasorQty;
  i0Ka: PhasorQty;
  /** 正序 / 负序 / 零序电压分量 (kV) */
  u1Kv: PhasorQty;
  u2Kv: PhasorQty;
  u0Kv: PhasorQty;
  maxFaultCurrentKa: number;
}

const A_OP = fromPolar(1, 120); // 算子 a = 1∠120°
const A2_OP = fromPolar(1, 240); // 算子 a² = 1∠240°

function toQty(z: Complex, scale = 1): PhasorQty {
  return {
    mag: Number((cAbs(z) * scale).toFixed(2)),
    deg: Number(cArgDeg(z).toFixed(1)),
  };
}

export function solveShortCircuitSymmetrical(
  faultType: ShortCircuitType,
  distancePct: number,
  rfOhm = 0
): ShortCircuitAnalysis {
  const Ea = fromPolar(110 / Math.sqrt(3), 0); // 63.508 kV
  const ratio = Math.min(1, Math.max(0.05, distancePct / 100));

  // 正序/负序/零序等效阻抗 (Ω)：系统 + 线路
  const Z1 = cAdd(fromPolar(8.0, 82), fromPolar(24.0 * ratio, 76));
  const Z2 = Z1;
  const Z0 = cAdd(fromPolar(12.0, 80), fromPolar(72.0 * ratio, 72));
  const Zf = { re: Math.max(0, rfOhm), im: 0 };

  let I1 = { re: 0, im: 0 };
  let I2 = { re: 0, im: 0 };
  let I0 = { re: 0, im: 0 };

  if (faultType === 'ABC') {
    I1 = cDiv(Ea, cAdd(Z1, Zf));
  } else if (faultType === 'BC') {
    I1 = cDiv(Ea, cAdd(cAdd(Z1, Z2), Zf));
    I2 = cScale(I1, -1);
  } else if (faultType === 'BCG') {
    // 两相接地短路：三序并联，I1 + I2 + I0 = 0 (Ia = 0)
    const Z0Eff = cAdd(Z0, cScale(Zf, 3));
    const Z20Sum = cAdd(Z2, Z0Eff);
    const Zpar = cDiv(cMul(Z2, Z0Eff), Z20Sum);
    I1 = cDiv(Ea, cAdd(Z1, Zpar));
    I2 = cScale(cMul(I1, cDiv(Z0Eff, Z20Sum)), -1);
    I0 = cScale(cMul(I1, cDiv(Z2, Z20Sum)), -1);
  } else {
    // AG 单相接地：I1 = I2 = I0 = Ea / (Z1 + Z2 + Z0 + 3*Rf)
    const Zsum = cAdd(cAdd(Z1, Z2), cAdd(Z0, cScale(Zf, 3)));
    I1 = cDiv(Ea, Zsum);
    I2 = I1;
    I0 = I1;
  }

  // 合成三相电流 (kA)
  const Ia = cAdd(cAdd(I0, I1), I2);
  const Ib = cAdd(cAdd(I0, cMul(A2_OP, I1)), cMul(A_OP, I2));
  const Ic = cAdd(cAdd(I0, cMul(A_OP, I1)), cMul(A2_OP, I2));

  // 故障点各序电压（用系统电源端看入或母线残压：这里取故障点附近母线处残压 U1 = Ea - I1*Zs1）
  const Zs1 = fromPolar(8.0, 82);
  const Zs2 = Zs1;
  const Zs0 = fromPolar(12.0, 80);
  const U1 = cSub(Ea, cMul(I1, Zs1));
  const U2 = cScale(cMul(I2, Zs2), -1);
  const U0 = cScale(cMul(I0, Zs0), -1);

  const Ua = cAdd(cAdd(U0, U1), U2);
  const Ub = cAdd(cAdd(U0, cMul(A2_OP, U1)), cMul(A_OP, U2));
  const Uc = cAdd(cAdd(U0, cMul(A_OP, U1)), cMul(A2_OP, U2));

  const maxI = Math.max(cAbs(Ia), cAbs(Ib), cAbs(Ic));

  return {
    faultType,
    iaKa: toQty(Ia),
    ibKa: toQty(Ib),
    icKa: toQty(Ic),
    uaKv: toQty(Ua),
    ubKv: toQty(Ub),
    ucKv: toQty(Uc),
    i1Ka: toQty(I1),
    i2Ka: toQty(I2),
    i0Ka: toQty(I0),
    u1Kv: toQty(U1),
    u2Kv: toQty(U2),
    u0Kv: toQty(U0),
    maxFaultCurrentKa: Number(maxI.toFixed(2)),
  };
}

/* ============================================================================
 * 3. 暂态功角稳定（单机无穷大系统 RK4 求解 + 等面积定则）
 * ============================================================================ */
export interface TransientInput {
  /** 发电机机械输入功率 Pm (p.u.)，典型 0.8 ~ 1.1 */
  pmPu: number;
  /** 故障切除时间 tc (s)，典型 0.08 ~ 0.35s */
  clearTimeSec: number;
  /** 机组惯性时间常数 H (s) */
  inertiaH: number;
  /** 故障前/故障中/切除后电磁功率峰值 (p.u.) */
  pMaxPre?: number;
  pMaxFault?: number;
  pMaxPost?: number;
}

export interface SwingSample {
  t: number;
  deltaDeg: number;
  omegaHz: number;
  pePu: number;
}

export interface TransientStabilityResult {
  stable: boolean;
  delta0Deg: number;
  deltaClearDeg: number;
  deltaMaxDeg: number;
  criticalAngleDeg: number;
  accelArea: number;
  maxDecelArea: number;
  pMaxPre: number;
  pMaxFault: number;
  pMaxPost: number;
  samples: SwingSample[];
}

export function solveTransientStability(cfg: TransientInput): TransientStabilityResult {
  const pMaxPre = cfg.pMaxPre ?? 2.1;
  const pMaxFault = cfg.pMaxFault ?? 0.45;
  const pMaxPost = cfg.pMaxPost ?? 1.65;
  const pm = Math.min(pMaxPost * 0.92, Math.max(0.2, cfg.pmPu));
  const H = Math.max(1.5, cfg.inertiaH);
  const ws = 2 * Math.PI * 50; // 314.16 rad/s
  const D = 0.04; // 轻微机械阻尼

  const delta0 = Math.asin(Math.min(0.98, pm / pMaxPre));
  // 切除后不稳定平衡点 δ_max_allow = π - arcsin(Pm / PmaxPost)
  const deltaStablePost = Math.asin(Math.min(0.98, pm / pMaxPost));
  const deltaLimit = Math.PI - deltaStablePost;

  const peAt = (t: number, d: number) => (t < cfg.clearTimeSec ? pMaxFault * Math.sin(d) : pMaxPost * Math.sin(d));

  // RK4 积分 2.2 秒，步长 0.005s
  const dt = 0.005;
  const steps = Math.round(2.2 / dt);
  let delta = delta0;
  let dw = 0; // rad/s 相对同步角速度偏差
  let deltaClear = delta0;
  let deltaMax = delta0;
  let lostSync = false;

  const samples: SwingSample[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = i * dt;
    if (Math.abs(t - cfg.clearTimeSec) < dt * 0.6) {
      deltaClear = delta;
    }
    if (i % 4 === 0) {
      samples.push({
        t: Number(t.toFixed(3)),
        deltaDeg: Number(((delta * 180) / Math.PI).toFixed(1)),
        omegaHz: Number((50 + dw / (2 * Math.PI)).toFixed(3)),
        pePu: Number(peAt(t, delta).toFixed(3)),
      });
    }

    const f1 = (tt: number, d: number, w: number) => ({
      dd: w,
      dw: (ws / (2 * H)) * (pm - peAt(tt, d) - D * w),
    });

    const k1 = f1(t, delta, dw);
    const k2 = f1(t + dt / 2, delta + (dt / 2) * k1.dd, dw + (dt / 2) * k1.dw);
    const k3 = f1(t + dt / 2, delta + (dt / 2) * k2.dd, dw + (dt / 2) * k2.dw);
    const k4 = f1(t + dt, delta + dt * k3.dd, dw + dt * k3.dw);

    delta += (dt / 6) * (k1.dd + 2 * k2.dd + 2 * k3.dd + k4.dd);
    dw += (dt / 6) * (k1.dw + 2 * k2.dw + 2 * k3.dw + k4.dw);

    if (delta > deltaMax) deltaMax = delta;
    if (delta > Math.PI * 1.05) {
      lostSync = true;
      // 截断过高角度防止曲线爆炸
      if (delta > Math.PI * 1.25) break;
    }
  }

  // 等面积定则解析计算：加速面积 A_acc = ∫(δ0→δc) (Pm - PmaxFault*sinδ) dδ
  const accelArea = Math.max(
    0,
    pm * (deltaClear - delta0) + pMaxFault * (Math.cos(deltaClear) - Math.cos(delta0))
  );
  // 最大可用减速面积 A_dec_max = ∫(δc→δLimit) (PmaxPost*sinδ - Pm) dδ
  const maxDecelArea = Math.max(
    0,
    -pMaxPost * (Math.cos(deltaLimit) - Math.cos(deltaClear)) - pm * (deltaLimit - deltaClear)
  );

  // 临界切除角解析公式：cos(δcr) = [Pm*(δLimit - δ0) + PmaxPost*cos(δLimit) - PmaxFault*cos(δ0)] / (PmaxPost - PmaxFault)
  const cosCr =
    (pm * (deltaLimit - delta0) + pMaxPost * Math.cos(deltaLimit) - pMaxFault * Math.cos(delta0)) /
    Math.max(0.01, pMaxPost - pMaxFault);
  const deltaCr = Math.acos(Math.max(-1, Math.min(1, cosCr)));

  return {
    stable: !lostSync && deltaMax < deltaLimit,
    delta0Deg: Number(((delta0 * 180) / Math.PI).toFixed(1)),
    deltaClearDeg: Number(((deltaClear * 180) / Math.PI).toFixed(1)),
    deltaMaxDeg: Number(((deltaMax * 180) / Math.PI).toFixed(1)),
    criticalAngleDeg: Number(((deltaCr * 180) / Math.PI).toFixed(1)),
    accelArea: Number(accelArea.toFixed(3)),
    maxDecelArea: Number(maxDecelArea.toFixed(3)),
    pMaxPre,
    pMaxFault,
    pMaxPost,
    samples,
  };
}
