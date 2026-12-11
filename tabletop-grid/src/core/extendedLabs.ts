import { Complex, cAbs, cAdd, cDiv, cMul, cScale, cSub } from '@/core/complex';
import { BusId, GridNetworkState, LineId } from '@/core/powerFlow';

/**
 * ============================================================================
 * 1. 标幺值三级电压基准折算模型 (pu)
 * 链路：发电机 (10.5 kV) -> T1 升压变 (10.5 / 115 kV) -> 输电线 (110 kV级)
 *      -> T2 降压变 (115 / 6.3 kV) -> 电缆 (6 kV级)
 * ============================================================================
 */
export interface PerUnitResult {
  ub1Kv: number;
  ub2Kv: number;
  ub3Kv: number;
  /** T1 折算后理想变比 k1* = (k1_actual) / (Ub2 / Ub1)，为 1.000 时变压器“消失” */
  k1Star: number;
  /** T2 折算后理想变比 k2* = (k2_actual) / (Ub2 / Ub3)，为 1.000 时变压器“消失” */
  k2Star: number;
  /** 标幺化后总等效串联电抗 (Sbase = 100 MVA) */
  xGenPu: number;
  xT1Pu: number;
  xLinePu: number;
  xT2Pu: number;
  xCablePu: number;
  xTotalPu: number;
  alignedT1: boolean;
  alignedT2: boolean;
  allAligned: boolean;
}

export function solvePerUnit(ub1Kv: number, ub2Kv: number, ub3Kv: number, sbMva = 100): PerUnitResult {
  // 实际变压器变比：T1 10.5 -> 115 kV；T2 115 -> 6.3 kV
  const k1Actual = 115 / 10.5;
  const k2Actual = 115 / 6.3;

  const k1Star = k1Actual / (ub2Kv / Math.max(0.1, ub1Kv));
  const k2Star = k2Actual / (ub2Kv / Math.max(0.1, ub3Kv));

  // 各元件有名值折算到各电压等级基准阻抗 Zb = Ub^2 / Sb
  const zb1 = (ub1Kv * ub1Kv) / sbMva;
  const zb2 = (ub2Kv * ub2Kv) / sbMva;
  const zb3 = (ub3Kv * ub3Kv) / sbMva;

  const xGenPu = (0.22 * ((10.5 * 10.5) / 50)) / zb1;
  const xT1Pu = (0.105 * ((115 * 115) / 63)) / zb2;
  const xLinePu = 18.4 / zb2; // 46 km 110 kV 架空线 X ≈ 18.4 Ω
  const xT2Pu = (0.095 * ((115 * 115) / 40)) / zb2;
  const xCablePu = 0.28 / zb3; // 6 kV 电缆段

  const alignedT1 = Math.abs(k1Star - 1) <= 0.015;
  const alignedT2 = Math.abs(k2Star - 1) <= 0.015;

  return {
    ub1Kv,
    ub2Kv,
    ub3Kv,
    k1Star,
    k2Star,
    xGenPu,
    xT1Pu,
    xLinePu,
    xT2Pu,
    xCablePu,
    xTotalPu: xGenPu + xT1Pu + xLinePu + xT2Pu + xCablePu,
    alignedT1,
    alignedT2,
    allAligned: alignedT1 && alignedT2,
  };
}

/**
 * ============================================================================
 * 2. 5×5 节点导纳矩阵 Ybus 实时构建与差分追踪 (ybus)
 * ============================================================================
 */
export interface YBusCell {
  row: number;
  col: number;
  g: number;
  b: number;
  mag: number;
  nonZero: boolean;
}

export interface YBusMatrixResult {
  busIds: BusId[];
  cells: YBusCell[][];
  nonZeroCount: number;
  sparsityPct: number;
}

export function buildYBusMatrix(state: GridNetworkState): YBusMatrixResult {
  const busIds: BusId[] = ['B1', 'B2', 'B3', 'B4', 'B5'];
  const idxMap: Record<BusId, number> = { B1: 0, B2: 1, B3: 2, B4: 3, B5: 4 };
  const n = busIds.length;
  const mat: Complex[][] = Array.from({ length: n }, () =>
    Array.from({ length: n }, () => ({ re: 0, im: 0 }))
  );

  for (const lid of Object.keys(state.lines) as LineId[]) {
    const ln = state.lines[lid];
    if (!ln.closed) continue;
    const i = idxMap[ln.from];
    const j = idxMap[ln.to];
    const z: Complex = { re: ln.rPu, im: ln.xPu };
    const y = cDiv({ re: 1, im: 0 }, z);
    const yShunt: Complex = { re: 0, im: ln.bHalfPu };

    mat[i][i] = cAdd(mat[i][i], cAdd(y, yShunt));
    mat[j][j] = cAdd(mat[j][j], cAdd(y, yShunt));
    mat[i][j] = cSub(mat[i][j], y);
    mat[j][i] = cSub(mat[j][i], y);
  }

  let nonZeroCount = 0;
  const cells: YBusCell[][] = mat.map((row, r) =>
    row.map((val, c) => {
      const mag = cAbs(val);
      const nonZero = mag > 1e-4;
      if (nonZero) nonZeroCount++;
      return { row: r, col: c, g: val.re, b: val.im, mag, nonZero };
    })
  );

  return {
    busIds,
    cells,
    nonZeroCount,
    sparsityPct: ((n * n - nonZeroCount) / (n * n)) * 100,
  };
}

/**
 * ============================================================================
 * 3. 110 kV 放射状三村链式电压降落与分接头/无功联调 (drop)
 * 首端变电站 -> 柳湾 (22 km) -> 石桥 (24 km) -> 东坪 (26 km)
 * ============================================================================
 */
export interface DropNodeResult {
  name: string;
  distKm: number;
  vKv: number;
  vPu: number;
  deltaVKv: number;
  inBand: boolean;
}

export interface VoltageDropResult {
  nodes: DropNodeResult[];
  totalLossMw: number;
  sendingVKv: number;
  allInBand: boolean;
  /** 纵分量 ΔU 与横分量 δU（总链路近似） */
  longitudinalKv: number;
  transverseKv: number;
}

export function solveVoltageDropChain(
  tapStep: number, // -4 .. +5 (每档 1.25%)
  capLiuwanMvar: number,
  capShiqiaoMvar: number,
  capDongpingMvar: number
): VoltageDropResult {
  const vn = 110;
  // 基准首端电压（空载约 110.5 kV），受主变分接头挡位整体抬升/压低
  const v0 = vn * (1 + tapStep * 0.0125);

  // 三村基础有功/无功负荷 (MW / Mvar)
  const loads = [
    { name: '柳湾村', distKm: 22, rOhm: 3.6, xOhm: 8.8, pMw: 16, qMvar: Math.max(-6, 12.5 - capLiuwanMvar) },
    { name: '石桥镇', distKm: 46, rOhm: 3.9, xOhm: 9.6, pMw: 18, qMvar: Math.max(-6, 14.0 - capShiqiaoMvar) },
    { name: '东坪乡', distKm: 72, rOhm: 4.4, xOhm: 10.6, pMw: 15, qMvar: Math.max(-6, 12.0 - capDongpingMvar) },
  ];

  // 从首端到末端按精确前后推回代近似迭代 4 轮
  let vNodes = [v0, v0, v0, v0];
  let totalLossMw = 0;
  let totalLongKv = 0;
  let totalTransKv = 0;

  for (let iter = 0; iter < 4; iter++) {
    // 反向累加各段输送功率（含网损）
    const pSeg = [0, 0, 0];
    const qSeg = [0, 0, 0];
    let pAcc = 0;
    let qAcc = 0;
    totalLossMw = 0;

    for (let i = 2; i >= 0; i--) {
      pAcc += loads[i].pMw;
      qAcc += loads[i].qMvar;
      const vEst = Math.max(70, vNodes[i + 1]);
      const s2 = pAcc * pAcc + qAcc * qAcc;
      const dP = (s2 / (vEst * vEst)) * loads[i].rOhm;
      const dQ = (s2 / (vEst * vEst)) * loads[i].xOhm;
      pSeg[i] = pAcc + dP;
      qSeg[i] = qAcc + dQ;
      totalLossMw += dP;
      pAcc = pSeg[i];
      qAcc = qSeg[i];
    }

    // 前向计算各段电压纵横分量
    vNodes[0] = v0;
    totalLongKv = 0;
    totalTransKv = 0;
    for (let i = 0; i < 3; i++) {
      const vStart = Math.max(70, vNodes[i]);
      const dU = (pSeg[i] * loads[i].rOhm + qSeg[i] * loads[i].xOhm) / vStart;
      const delU = (pSeg[i] * loads[i].xOhm - qSeg[i] * loads[i].rOhm) / vStart;
      totalLongKv += dU;
      totalTransKv += delU;
      vNodes[i + 1] = Math.hypot(vStart - dU, delU);
    }
  }

  const names = ['首端变电站', ...loads.map((l) => l.name)];
  const dists = [0, ...loads.map((l) => l.distKm)];
  const nodes: DropNodeResult[] = vNodes.map((vk, idx) => {
    const vPu = vk / vn;
    return {
      name: names[idx],
      distKm: dists[idx],
      vKv: vk,
      vPu,
      deltaVKv: v0 - vk,
      inBand: vPu >= 0.95 && vPu <= 1.05,
    };
  });

  return {
    nodes,
    totalLossMw,
    sendingVKv: v0,
    allInBand: nodes.every((n) => n.inBand),
    longitudinalKv: totalLongKv,
    transverseKv: totalTransKv,
  };
}

/**
 * ============================================================================
 * 4. 3 节点教学版牛顿-拉夫逊潮流互动求解器 (nr)
 * 节点1(平衡站 V1=1.02∠0°) — L12 — 节点2(PV水电 V2=1.02, P2*=+65MW) — L23 — 节点3(PQ负荷 P3*=-110MW, Q3*=-48Mvar)
 * 且 L13 形成环网，学生可手调 (δ2, δ3, V3) 或点“牛顿法迭代一步”亲眼看二次收敛！
 * ============================================================================
 */
export interface NRState {
  delta2Deg: number;
  delta3Deg: number;
  v3Pu: number;
}

export interface NREvalResult {
  p2CalcMw: number;
  p3CalcMw: number;
  q3CalcMvar: number;
  p2TargetMw: number;
  p3TargetMw: number;
  q3TargetMvar: number;
  dP2Mw: number;
  dP3Mw: number;
  dQ3Mvar: number;
  maxMismatch: number;
  converged: boolean;
  /** 3×3 雅可比矩阵数值快照 */
  jacobian: number[][];
}

const NR_SBASE = 100;
// 3 节点简明导纳矩阵（标幺）
const NR_Y: Complex[][] = (() => {
  const z12: Complex = { re: 0.02, im: 0.12 };
  const z23: Complex = { re: 0.025, im: 0.14 };
  const z13: Complex = { re: 0.03, im: 0.16 };
  const y12 = cDiv({ re: 1, im: 0 }, z12);
  const y23 = cDiv({ re: 1, im: 0 }, z23);
  const y13 = cDiv({ re: 1, im: 0 }, z13);
  return [
    [cAdd(y12, y13), cScale(y12, -1), cScale(y13, -1)],
    [cScale(y12, -1), cAdd(y12, y23), cScale(y23, -1)],
    [cScale(y13, -1), cScale(y23, -1), cAdd(y13, y23)],
  ];
})();

function evalNRRaw(d2Rad: number, d3Rad: number, v3: number) {
  const V = [1.02, 1.02, v3];
  const th = [0, d2Rad, d3Rad];
  const P = [0, 0, 0];
  const Q = [0, 0, 0];
  for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 3; j++) {
      const g = NR_Y[i][j].re;
      const b = NR_Y[i][j].im;
      const diff = th[i] - th[j];
      P[i] += V[i] * V[j] * (g * Math.cos(diff) + b * Math.sin(diff));
      Q[i] += V[i] * V[j] * (g * Math.sin(diff) - b * Math.cos(diff));
    }
  }
  return { p2: P[1] * NR_SBASE, p3: P[2] * NR_SBASE, q3: Q[2] * NR_SBASE };
}

export function evaluateNRState(st: NRState): NREvalResult {
  const p2Target = 65;
  const p3Target = -110;
  const q3Target = -48;

  const d2 = (st.delta2Deg * Math.PI) / 180;
  const d3 = (st.delta3Deg * Math.PI) / 180;
  const v3 = st.v3Pu;

  const base = evalNRRaw(d2, d3, v3);
  const dP2 = p2Target - base.p2;
  const dP3 = p3Target - base.p3;
  const dQ3 = q3Target - base.q3;

  // 数值中心差分精确计算 3×3 雅可比矩阵（单位：MW/rad, Mvar/p.u.）
  const eps = 1e-5;
  const fD2p = evalNRRaw(d2 + eps, d3, v3);
  const fD2m = evalNRRaw(d2 - eps, d3, v3);
  const fD3p = evalNRRaw(d2, d3 + eps, v3);
  const fD3m = evalNRRaw(d2, d3 - eps, v3);
  const fV3p = evalNRRaw(d2, d3, v3 + eps);
  const fV3m = evalNRRaw(d2, d3, v3 - eps);

  const J = [
    [(fD2p.p2 - fD2m.p2) / (2 * eps), (fD3p.p2 - fD3m.p2) / (2 * eps), (fV3p.p2 - fV3m.p2) / (2 * eps)],
    [(fD2p.p3 - fD2m.p3) / (2 * eps), (fD3p.p3 - fD3m.p3) / (2 * eps), (fV3p.p3 - fV3m.p3) / (2 * eps)],
    [(fD2p.q3 - fD2m.q3) / (2 * eps), (fD3p.q3 - fD3m.q3) / (2 * eps), (fV3p.q3 - fV3m.q3) / (2 * eps)],
  ];

  const maxMismatch = Math.max(Math.abs(dP2), Math.abs(dP3), Math.abs(dQ3));

  return {
    p2CalcMw: base.p2,
    p3CalcMw: base.p3,
    q3CalcMvar: base.q3,
    p2TargetMw: p2Target,
    p3TargetMw: p3Target,
    q3TargetMvar: q3Target,
    dP2Mw: dP2,
    dP3Mw: dP3,
    dQ3Mvar: dQ3,
    maxMismatch,
    converged: maxMismatch <= 8.0,
    jacobian: J,
  };
}

/** 执行严格一步牛顿-拉夫逊线性化修正 */
export function stepNewtonRaphsonOnce(st: NRState): NRState {
  const ev = evaluateNRState(st);
  const A = ev.jacobian.map((row) => [...row]);
  const b = [ev.dP2Mw, ev.dP3Mw, ev.dQ3Mvar];

  // 3×3 高斯列主元消元解 J * dx = mismatch
  for (let i = 0; i < 3; i++) {
    let piv = i;
    for (let r = i + 1; r < 3; r++) {
      if (Math.abs(A[r][i]) > Math.abs(A[piv][i])) piv = r;
    }
    [A[i], A[piv]] = [A[piv], A[i]];
    [b[i], b[piv]] = [b[piv], b[i]];
    if (Math.abs(A[i][i]) < 1e-8) return st;
    for (let r = i + 1; r < 3; r++) {
      const f = A[r][i] / A[i][i];
      for (let c = i; c < 3; c++) A[r][c] -= f * A[i][c];
      b[r] -= f * b[i];
    }
  }
  const dx = [0, 0, 0];
  for (let i = 2; i >= 0; i--) {
    let s = b[i];
    for (let c = i + 1; c < 3; c++) s -= A[i][c] * dx[c];
    dx[i] = s / A[i][i];
  }

  return {
    delta2Deg: Math.max(-25, Math.min(25, st.delta2Deg + (dx[0] * 180) / Math.PI)),
    delta3Deg: Math.max(-30, Math.min(20, st.delta3Deg + (dx[1] * 180) / Math.PI)),
    v3Pu: Math.max(0.75, Math.min(1.15, st.v3Pu + dx[2])),
  };
}

/**
 * ============================================================================
 * 5. 1000 kV 长距离特高压分布参数线路与自然功率 SIL 模型 (uhv)
 * 线路长度 L = 650 km，自然功率 SIL ≈ 3850 MW，最高允许运行电压 1100 kV
 * ============================================================================
 */
export interface UHVProfilePoint {
  km: number;
  vKv: number;
  vPu: number;
}

export interface UHVResult {
  lengthKm: number;
  silMw: number;
  profile: UHVProfilePoint[];
  vMaxKv: number;
  vMinKv: number;
  vEndKv: number;
  /** 全部沿线电压是否控制在 [950, 1100] kV 安全带内 */
  withinLimit: boolean;
  /** 沿线最大电压差 */
  flatnessKv: number;
}

export function solveUHVLongLine(
  pLoadMw: number,        // 受端输送功率 0 ~ 5500 MW
  shuntSendCount: number, // 首端并联高抗组数 (0~2)
  shuntMidCount: number,  // 中点并联高抗组数 (0~2)
  shuntEndCount: number,  // 末端并联高抗组数 (0~2)
  seriesCompPct: number   // 串联电容补偿度 0% ~ 50%
): UHVResult {
  const vn = 1000; // kV
  const L = 650;   // km
  // 1000 kV 典型波阻抗 Zc ≈ 260 Ω，相位常数 β ≈ 0.00105 rad/km
  const zcBase = 260;
  const betaBase = 0.00105;
  // 串联电容补偿降低等效串联电抗 -> 降低等效波阻抗并缩短电气距离，显著提升自然功率 SIL
  const kComp = Math.max(0.45, 1 - seriesCompPct / 100);
  const zc = zcBase * Math.sqrt(kComp);
  const beta = betaBase * Math.sqrt(kComp);
  const silMw = (vn * vn) / zc;

  // 每组 1000 kV 并联电抗器额定容性抵消约 600 Mvar（导纳 B_sh = -600 / 1000^2 = -0.0006 S）
  const bUnit = -600 / (vn * vn);
  const bSend = shuntSendCount * bUnit;
  const bMid = shuntMidCount * bUnit;
  const bEnd = shuntEndCount * bUnit;

  // 分两段（0~L/2, L/2~L）利用精确无损分布参数 ABCD 矩阵反推给定首端电压 Vs=1020 kV 下的沿线电压
  const vsMag = 1020;
  const halfLen = L / 2;
  const cosH = Math.cos(beta * halfLen);
  const sinH = Math.sin(beta * halfLen);

  // 末端按给定受端功率 P_load (cosφ≈0.98) 迭代求解末端电压幅值 Vr
  let vr = 1000;
  for (let iter = 0; iter < 10; iter++) {
    // 末端相电压复数基准 Vr∠0
    const VrC: Complex = { re: vr, im: 0 };
    // 受端负荷电流 + 末端并联高抗电流（电抗器吸感性无功，即 I_sh = j * B_end * Vr，注意 B_end < 0）
    const iLoadRe = pLoadMw / Math.max(400, vr);
    const iLoadIm = -(pLoadMw * 0.12) / Math.max(400, vr) + bEnd * vr;
    const IrC: Complex = { re: iLoadRe, im: iLoadIm };

    // 经后半段传输到中点
    const VmC = cAdd(cScale(VrC, cosH), cMul({ re: 0, im: zc * sinH }, IrC));
    const ImRight = cAdd(cMul({ re: 0, im: sinH / zc }, VrC), cScale(IrC, cosH));

    // 中点并联高抗分流
    const ImLeft = cAdd(ImRight, cMul({ re: 0, im: bMid }, VmC));

    // 经前半段传输到首端（首端高抗直接接在恒压源侧，不改变首端电压幅值）
    const VsC = cAdd(cScale(VmC, cosH), cMul({ re: 0, im: zc * sinH }, ImLeft));
    const vsCalc = cAbs(VsC);
    if (vsCalc < 1) break;
    // 阻尼更新 Vr 匹配首端恒压 1020 kV
    vr = Math.max(620, Math.min(1380, vr * (0.4 + 0.6 * (vsMag / vsCalc))));
    // 首端电抗器对首端内部源阻抗有极微小压降反映（教学上体现“装在首端基本没用”）
    if (bSend !== 0) {
      vr *= 1 + bSend * 2.2;
    }
  }

  // 生成沿线 27 个点的电压分布（0..650 km）
  const VrC: Complex = { re: vr, im: 0 };
  const IrC: Complex = {
    re: pLoadMw / Math.max(400, vr),
    im: -(pLoadMw * 0.12) / Math.max(400, vr) + bEnd * vr,
  };
  const VmC = cAdd(cScale(VrC, cosH), cMul({ re: 0, im: zc * sinH }, IrC));
  const ImLeft = cAdd(
    cAdd(cMul({ re: 0, im: sinH / zc }, VrC), cScale(IrC, cosH)),
    cMul({ re: 0, im: bMid }, VmC)
  );

  const profile: UHVProfilePoint[] = [];
  const N = 26;
  let vMaxKv = 0;
  let vMinKv = 9999;

  for (let k = 0; k <= N; k++) {
    const km = (L * k) / N;
    let Vx: Complex;
    if (km >= halfLen) {
      // 后半段：距末端 d = L - km
      const d = L - km;
      Vx = cAdd(
        cScale(VrC, Math.cos(beta * d)),
        cMul({ re: 0, im: zc * Math.sin(beta * d) }, IrC)
      );
    } else {
      // 前半段：距中点 d = L/2 - km
      const d = halfLen - km;
      Vx = cAdd(
        cScale(VmC, Math.cos(beta * d)),
        cMul({ re: 0, im: zc * Math.sin(beta * d) }, ImLeft)
      );
    }
    const vKv = cAbs(Vx);
    vMaxKv = Math.max(vMaxKv, vKv);
    vMinKv = Math.min(vMinKv, vKv);
    profile.push({ km, vKv, vPu: vKv / vn });
  }

  const vEndKv = profile[profile.length - 1].vKv;
  return {
    lengthKm: L,
    silMw,
    profile,
    vMaxKv,
    vMinKv,
    vEndKv,
    withinLimit: vMaxKv <= 1100 && vMinKv >= 950,
    flatnessKv: vMaxKv - vMinKv,
  };
}

/**
 * ============================================================================
 * 6. 经济调度与等微增率准则 (ed)
 * 3 台火电机组承担总负荷 540 MW：
 * C_i(P) = a_i * P^2 + b_i * P + c_i (元/h)
 * λ_i(P) = 2 * a_i * P + b_i (元/MWh)
 * ============================================================================
 */
export interface EDUnitSpec {
  id: string;
  name: string;
  a: number;
  b: number;
  c: number;
  pMin: number;
  pMax: number;
}

export const ED_UNITS: EDUnitSpec[] = [
  { id: 'G1', name: '1# 高效超临界机组', a: 0.11, b: 145, c: 2200, pMin: 60, pMax: 360 },
  { id: 'G2', name: '2# 亚临界主力机组', a: 0.16, b: 162, c: 1900, pMin: 50, pMax: 300 },
  { id: 'G3', name: '3# 老旧调峰机组', a: 0.24, b: 182, c: 1500, pMin: 40, pMax: 240 },
];

export interface EDResult {
  totalLoadMw: number;
  pMw: [number, number, number];
  lambda: [number, number, number];
  unitCost: [number, number, number];
  totalCost: number;
  optimalP: [number, number, number];
  optimalLambda: number;
  optimalCost: number;
  extraCost: number;
  extraPct: number;
  isOptimal: boolean;
}

export function solveEconomicDispatch(p1: number, p2: number, p3: number): EDResult {
  const pMw: [number, number, number] = [p1, p2, p3];
  const totalLoad = p1 + p2 + p3;

  const lambda = ED_UNITS.map((u, i) => 2 * u.a * pMw[i] + u.b) as [number, number, number];
  const unitCost = ED_UNITS.map(
    (u, i) => u.a * pMw[i] * pMw[i] + u.b * pMw[i] + u.c
  ) as [number, number, number];
  const totalCost = unitCost[0] + unitCost[1] + unitCost[2];

  // 二分法精确求解带上下限约束的最优等微增率 λ*
  let lo = 120;
  let hi = 400;
  for (let iter = 0; iter < 40; iter++) {
    const mid = (lo + hi) * 0.5;
    let sumP = 0;
    for (const u of ED_UNITS) {
      const pi = Math.max(u.pMin, Math.min(u.pMax, (mid - u.b) / (2 * u.a)));
      sumP += pi;
    }
    if (sumP < totalLoad) lo = mid;
    else hi = mid;
  }
  const optLam = (lo + hi) * 0.5;
  const optP = ED_UNITS.map((u) =>
    Math.max(u.pMin, Math.min(u.pMax, (optLam - u.b) / (2 * u.a)))
  ) as [number, number, number];
  const optCost = ED_UNITS.reduce(
    (acc, u, i) => acc + u.a * optP[i] * optP[i] + u.b * optP[i] + u.c,
    0
  );

  const extraCost = Math.max(0, totalCost - optCost);
  const extraPct = optCost > 0 ? (extraCost / optCost) * 100 : 0;

  return {
    totalLoadMw: totalLoad,
    pMw,
    lambda,
    unitCost,
    totalCost,
    optimalP: optP,
    optimalLambda: optLam,
    optimalCost: optCost,
    extraCost,
    extraPct,
    isOptimal: extraPct <= 0.35, // 在最低燃料成本 0.35% 误差内即可获得印章
  };
}

/**
 * ============================================================================
 * 7. 三相短路暂态全过程波形仿真 (sc)
 * 展示合闸电压初相角 α 如何决定非周期直流分量与最大冲击电流 i_M
 * ============================================================================
 */
export interface ThreePhaseFaultSample {
  tMs: number;
  iaKa: number;
  ibKa: number;
  icKa: number;
  iDcAKa: number;
}

export interface ThreePhaseFaultResult {
  alphaDeg: number;
  iSteadyPeakKa: number;
  iImpulseAKa: number;
  iImpulseMaxAllKa: number;
  kImpulse: number; // 冲击系数 1.0 ~ 1.84
  samples: ThreePhaseFaultSample[];
  isWorstCase: boolean;
}

export function simulateThreePhaseFault(alphaDeg: number, taMs = 45): ThreePhaseFaultResult {
  const omega = 2 * Math.PI * 50; // 50 Hz
  const phiZ = (82 * Math.PI) / 180; // 感性短路阻抗角 φ ≈ 82°
  const iSteadyPeakKa = 12.0; // 稳态短路电流幅值 12 kA
  const alphaRad = (alphaDeg * Math.PI) / 180;

  const phaseOffset = [0, -(2 * Math.PI) / 3, (2 * Math.PI) / 3];
  const samples: ThreePhaseFaultSample[] = [];
  let maxA = 0;
  let maxAll = 0;

  for (let k = 0; k <= 120; k++) {
    const tMs = k * 1.0; // 0 ~ 120 ms（6 个周波）
    const t = tMs / 1000;
    const decay = Math.exp(-tMs / taMs);
    // 次暂态交流分量略带衰减（从 1.35 倍稳态衰至 1.0 倍）
    const acEnv = iSteadyPeakKa * (1 + 0.35 * Math.exp(-tMs / 35));

    const vals = phaseOffset.map((po) => {
      const ang0 = alphaRad + po - phiZ;
      const iAc = acEnv * Math.sin(omega * t + ang0);
      const iDc = -acEnv * Math.sin(ang0) * decay;
      return { iTot: iAc + iDc, iDc };
    });

    maxA = Math.max(maxA, Math.abs(vals[0].iTot));
    maxAll = Math.max(maxAll, Math.abs(vals[0].iTot), Math.abs(vals[1].iTot), Math.abs(vals[2].iTot));

    samples.push({
      tMs,
      iaKa: vals[0].iTot,
      ibKa: vals[1].iTot,
      icKa: vals[2].iTot,
      iDcAKa: vals[0].iDc,
    });
  }

  const kImpulse = maxA / (iSteadyPeakKa * 1.35);
  return {
    alphaDeg,
    iSteadyPeakKa,
    iImpulseAKa: maxA,
    iImpulseMaxAllKa: maxAll,
    kImpulse,
    samples,
    // 当合闸落在电压过零附近（0° 或 180° ± 15°）时 A 相出现接近理论极值的冲击电流
    isWorstCase: maxA >= 26.8,
  };
}

/**
 * ============================================================================
 * 8. 电压稳定与经典 P-V “鼻子”曲线计算器 (pv)
 * 110 kV 长线路经电抗 X 送往负荷母线，负荷按恒导纳（接入设备数量）逐步递增
 * ============================================================================
 */
export interface PVPoint {
  loadIndex: number; // 接入设备档位 0 ~ 100
  pMw: number;
  vPu: number;
}

export interface PVStabilityResult {
  curve: PVPoint[];
  currentLoadIdx: number;
  currentPMw: number;
  currentVPu: number;
  nosePMw: number;
  noseVPu: number;
  noseLoadIdx: number;
  /** 当前工作点是否已越过鼻点进入电压崩溃下半支 */
  collapsed: boolean;
  /** 是否接近鼻点极限传输功率（相差 3 MW 以内） */
  nearNose: boolean;
}

export function solvePVCurve(
  loadIdx: number,        // 0 ~ 100
  doubleCircuit: boolean, // 单回线(false) vs 双回线(true)
  qCompMvar: number       // 负荷端并联无功补偿 0 ~ 40 Mvar
): PVStabilityResult {
  const E = 1.05; // 电源恒定电势 p.u.
  const Sbase = 100;
  // 单回线 100km 110kV 等效电抗 X ≈ 0.36 p.u.，双回线减半为 0.18 p.u.
  const X = doubleCircuit ? 0.18 : 0.36;
  const R = X * 0.16;
  const tanPhiLoad = 0.42; // 负荷自然无功比例 tanφ ≈ 0.42 (cosφ ≈ 0.92)
  const bComp = qCompMvar / Sbase; // 并联电容器等效电纳 p.u.

  const evalPoint = (idx: number): PVPoint => {
    // 负荷导纳 G + jB（接入设备数越多，负荷电导 G 线性增大）
    const gL = (idx / 100) * 3.8;
    const bL = -gL * tanPhiLoad + bComp;
    // 总串联阻抗 Zline = R + jX，负荷导纳 YL = gL + j bL
    // 电压 V = E / |1 + Zline * YL|
    const zyRe = R * gL - X * bL;
    const zyIm = R * bL + X * gL;
    const denom = Math.hypot(1 + zyRe, zyIm);
    const vPu = E / Math.max(1e-4, denom);
    const pMw = vPu * vPu * gL * Sbase;
    return { loadIndex: idx, pMw, vPu };
  };

  const curve: PVPoint[] = [];
  let nosePt: PVPoint = { loadIndex: 0, pMw: 0, vPu: E };
  for (let i = 0; i <= 100; i += 2) {
    const pt = evalPoint(i);
    curve.push(pt);
    if (pt.pMw > nosePt.pMw) nosePt = pt;
  }

  const cur = evalPoint(loadIdx);
  return {
    curve,
    currentLoadIdx: loadIdx,
    currentPMw: cur.pMw,
    currentVPu: cur.vPu,
    nosePMw: nosePt.pMw,
    noseVPu: nosePt.vPu,
    noseLoadIdx: nosePt.loadIndex,
    collapsed: loadIdx > nosePt.loadIndex + 4,
    nearNose: Math.abs(cur.pMw - nosePt.pMw) <= 3.0 && loadIdx > 10,
  };
}
