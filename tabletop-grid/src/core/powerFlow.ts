/**
 * 5 母线 6 线路微缩电网牛顿-拉夫逊交流潮流求解器（基准容量 S_base = 100 MVA，基准电压 110 kV）
 * 支持任意输电线路 N-1 断开、孤岛识别、变压器分接头调压、无功电容补偿与热稳过载检测
 */

import { solveRealLinearSystem } from '@/core/complex';

export type BusId = 'B1' | 'B2' | 'B3' | 'B4' | 'B5';
export type LineId = 'L12' | 'L13' | 'L23' | 'L34' | 'L25' | 'L45';

export interface GridBusConfig {
  id: BusId;
  name: string;
  role: 'slack' | 'pv' | 'pq';
  /** 发电机有功出力 (MW) */
  pGenMw: number;
  /** 负荷有功 (MW) 与无功 (Mvar) */
  pLoadMw: number;
  qLoadMvar: number;
  /** 并联电容器无功补偿 (Mvar，正值表示发容性无功) */
  qCapMvar: number;
  /** 设定电压标幺值 (Slack/PV 节点) */
  vSpecPu: number;
}

export interface GridLineConfig {
  id: LineId;
  name: string;
  from: BusId;
  to: BusId;
  /** 标幺电阻与电抗 (基准 100MVA) */
  rPu: number;
  xPu: number;
  /** 半对地充电电纳 (p.u.) */
  bHalfPu: number;
  /** 线路热稳极限容量 (MVA) */
  limitMva: number;
  /** 断路器是否合闸 */
  closed: boolean;
}

export interface GridNetworkState {
  buses: Record<BusId, GridBusConfig>;
  lines: Record<LineId, GridLineConfig>;
  /** 主变分接头调节比例（影响平衡母线送出电压，范围 0.95 ~ 1.05） */
  transformerTap: number;
}

export interface BusFlowResult {
  id: BusId;
  name: string;
  energized: boolean;
  vPu: number;
  vKv: number;
  angleDeg: number;
  pGenMw: number;
  qGenMvar: number;
  pLoadMw: number;
  qLoadMvar: number;
  powerFactor: number;
}

export interface LineFlowResult {
  id: LineId;
  name: string;
  from: BusId;
  to: BusId;
  closed: boolean;
  energized: boolean;
  /** 从 from 流向 to 的有功 (MW) 与无功 (Mvar)，负值表示反向流动 */
  pFromMw: number;
  qFromMvar: number;
  /** 视在功率 (MVA) */
  sMva: number;
  /** 线路有功损耗 (MW) */
  pLossMw: number;
  /** 热稳负载率 (%) */
  loadingPct: number;
  overloaded: boolean;
}

export interface PowerFlowResult {
  converged: boolean;
  iterations: number;
  buses: Record<BusId, BusFlowResult>;
  lines: Record<LineId, LineFlowResult>;
  totalGenMw: number;
  totalLoadMw: number;
  totalLossMw: number;
  minVoltagePu: number;
  overloadedLines: LineId[];
  blackoutBuses: BusId[];
}

export const S_BASE_MVA = 100;
export const V_BASE_KV = 110;

export function createDefaultGridState(): GridNetworkState {
  return {
    transformerTap: 1.0,
    buses: {
      B1: {
        id: 'B1',
        name: '火电厂升压站',
        role: 'slack',
        pGenMw: 105,
        pLoadMw: 0,
        qLoadMvar: 0,
        qCapMvar: 0,
        vSpecPu: 1.04,
      },
      B2: {
        id: 'B2',
        name: '水风联合电站',
        role: 'pv',
        pGenMw: 65,
        pLoadMw: 0,
        qLoadMvar: 0,
        qCapMvar: 0,
        vSpecPu: 1.02,
      },
      B3: {
        id: 'B3',
        name: '山谷小镇站',
        role: 'pq',
        pGenMw: 0,
        pLoadMw: 48,
        qLoadMvar: 24,
        qCapMvar: 0,
        vSpecPu: 1.0,
      },
      B4: {
        id: 'B4',
        name: '重工业工厂站',
        role: 'pq',
        pGenMw: 0,
        pLoadMw: 66,
        qLoadMvar: 38,
        qCapMvar: 0,
        vSpecPu: 1.0,
      },
      B5: {
        id: 'B5',
        name: '东郊新城光伏站',
        role: 'pq',
        pGenMw: 18, // 分布式光伏出力
        pLoadMw: 52,
        qLoadMvar: 20,
        qCapMvar: 0,
        vSpecPu: 1.0,
      },
    },
    lines: {
      L12: { id: 'L12', name: '火水西联络线', from: 'B1', to: 'B2', rPu: 0.028, xPu: 0.11, bHalfPu: 0.012, limitMva: 78, closed: true },
      L13: { id: 'L13', name: '火电-小镇主线', from: 'B1', to: 'B3', rPu: 0.032, xPu: 0.125, bHalfPu: 0.014, limitMva: 82, closed: true },
      L23: { id: 'L23', name: '北山-小镇送电线', from: 'B2', to: 'B3', rPu: 0.035, xPu: 0.14, bHalfPu: 0.015, limitMva: 68, closed: true },
      L34: { id: 'L34', name: '小镇-工厂干线', from: 'B3', to: 'B4', rPu: 0.025, xPu: 0.10, bHalfPu: 0.01, limitMva: 72, closed: true },
      L25: { id: 'L25', name: '跨山北走廊干线', from: 'B2', to: 'B5', rPu: 0.042, xPu: 0.165, bHalfPu: 0.018, limitMva: 64, closed: true },
      L45: { id: 'L45', name: '工厂-新城南环线', from: 'B4', to: 'B5', rPu: 0.030, xPu: 0.12, bHalfPu: 0.012, limitMva: 65, closed: true },
    },
  };
}

const BUS_ORDER: BusId[] = ['B1', 'B2', 'B3', 'B4', 'B5'];
const LINE_ORDER: LineId[] = ['L12', 'L13', 'L23', 'L34', 'L25', 'L45'];

/**
 * 求解 5 母线 6 线路电网真实交流潮流（牛顿-拉夫逊法）
 */
export function solvePowerFlow(state: GridNetworkState): PowerFlowResult {
  // 1. BFS 连通性检查：识别与平衡节点 B1 连通的带电母线
  const adj: Record<BusId, BusId[]> = { B1: [], B2: [], B3: [], B4: [], B5: [] };
  for (const lid of LINE_ORDER) {
    const ln = state.lines[lid];
    if (!ln.closed) continue;
    adj[ln.from].push(ln.to);
    adj[ln.to].push(ln.from);
  }
  const energizedSet = new Set<BusId>(['B1']);
  const queue: BusId[] = ['B1'];
  while (queue.length > 0) {
    const u = queue.shift()!;
    for (const v of adj[u]) {
      if (!energizedSet.has(v)) {
        energizedSet.add(v);
        queue.push(v);
      }
    }
  }

  const activeBuses = BUS_ORDER.filter((id) => energizedSet.has(id));
  const idxMap = new Map<BusId, number>();
  activeBuses.forEach((id, i) => idxMap.set(id, i));
  const N = activeBuses.length;

  // 2. 构建连通子网节点导纳矩阵 Y = G + jB
  const G: number[][] = Array.from({ length: N }, () => Array(N).fill(0));
  const B: number[][] = Array.from({ length: N }, () => Array(N).fill(0));

  for (const lid of LINE_ORDER) {
    const ln = state.lines[lid];
    if (!ln.closed) continue;
    const i = idxMap.get(ln.from);
    const j = idxMap.get(ln.to);
    if (i === undefined || j === undefined) continue;
    const denom = ln.rPu * ln.rPu + ln.xPu * ln.xPu;
    const g = ln.rPu / denom;
    const b = -ln.xPu / denom;
    G[i][i] += g;
    B[i][i] += b + ln.bHalfPu;
    G[j][j] += g;
    B[j][j] += b + ln.bHalfPu;
    G[i][j] -= g;
    B[i][j] -= b;
    G[j][i] -= g;
    B[j][i] -= b;
  }

  // 3. 初始化电压幅值与相角（主变分接头作用于发电厂升压站送出电压）
  const V: number[] = activeBuses.map((id) => {
    const cfg = state.buses[id];
    if (cfg.role === 'slack' || cfg.role === 'pv') return cfg.vSpecPu * state.transformerTap;
    return 1.0;
  });
  const theta: number[] = Array(N).fill(0);

  // 注入功率（标幺值）
  const Pspec = activeBuses.map((id) => {
    const b = state.buses[id];
    return (b.pGenMw - b.pLoadMw) / S_BASE_MVA;
  });
  const Qspec = activeBuses.map((id) => {
    const b = state.buses[id];
    return (b.qCapMvar - b.qLoadMvar) / S_BASE_MVA;
  });

  // 确定非平衡节点（求 Δθ）和 PQ 节点（求 ΔV）
  const nonSlackIdx: number[] = [];
  const pqIdx: number[] = [];
  activeBuses.forEach((id, i) => {
    const role = state.buses[id].role;
    if (role !== 'slack') nonSlackIdx.push(i);
    if (role === 'pq') pqIdx.push(i);
  });

  const nP = nonSlackIdx.length;
  const nQ = pqIdx.length;
  const dim = nP + nQ;

  let converged = true;
  let iterations = 0;

  if (dim > 0) {
    converged = false;
    for (let iter = 1; iter <= 20; iter++) {
      iterations = iter;
      const Pcalc = Array(N).fill(0);
      const Qcalc = Array(N).fill(0);

      for (let i = 0; i < N; i++) {
        for (let j = 0; j < N; j++) {
          const dth = theta[i] - theta[j];
          const cosD = Math.cos(dth);
          const sinD = Math.sin(dth);
          Pcalc[i] += V[i] * V[j] * (G[i][j] * cosD + B[i][j] * sinD);
          Qcalc[i] += V[i] * V[j] * (G[i][j] * sinD - B[i][j] * cosD);
        }
      }

      const mismatch: number[] = [];
      let maxMis = 0;
      for (const i of nonSlackIdx) {
        const dp = Pspec[i] - Pcalc[i];
        mismatch.push(dp);
        maxMis = Math.max(maxMis, Math.abs(dp));
      }
      for (const i of pqIdx) {
        const dq = Qspec[i] - Qcalc[i];
        mismatch.push(dq);
        maxMis = Math.max(maxMis, Math.abs(dq));
      }

      if (maxMis < 1e-6) {
        converged = true;
        break;
      }

      // 组装雅可比矩阵 J = [[H, N], [M, L]]
      const J: number[][] = Array.from({ length: dim }, () => Array(dim).fill(0));

      for (let a = 0; a < nP; a++) {
        const i = nonSlackIdx[a];
        for (let b = 0; b < nP; b++) {
          const j = nonSlackIdx[b];
          if (i === j) {
            J[a][b] = -Qcalc[i] - B[i][i] * V[i] * V[i];
          } else {
            const dth = theta[i] - theta[j];
            J[a][b] = V[i] * V[j] * (G[i][j] * Math.sin(dth) - B[i][j] * Math.cos(dth));
          }
        }
        for (let b = 0; b < nQ; b++) {
          const j = pqIdx[b];
          if (i === j) {
            J[a][nP + b] = Pcalc[i] / V[i] + G[i][i] * V[i];
          } else {
            const dth = theta[i] - theta[j];
            J[a][nP + b] = V[i] * (G[i][j] * Math.cos(dth) + B[i][j] * Math.sin(dth));
          }
        }
      }

      for (let a = 0; a < nQ; a++) {
        const i = pqIdx[a];
        for (let b = 0; b < nP; b++) {
          const j = nonSlackIdx[b];
          if (i === j) {
            J[nP + a][b] = Pcalc[i] - G[i][i] * V[i] * V[i];
          } else {
            const dth = theta[i] - theta[j];
            J[nP + a][b] = -V[i] * V[j] * (G[i][j] * Math.cos(dth) + B[i][j] * Math.sin(dth));
          }
        }
        for (let b = 0; b < nQ; b++) {
          const j = pqIdx[b];
          if (i === j) {
            J[nP + a][nP + b] = Qcalc[i] / V[i] - B[i][i] * V[i];
          } else {
            const dth = theta[i] - theta[j];
            J[nP + a][nP + b] = V[i] * (G[i][j] * Math.sin(dth) - B[i][j] * Math.cos(dth));
          }
        }
      }

      const dx = solveRealLinearSystem(J, mismatch);
      for (let a = 0; a < nP; a++) {
        const i = nonSlackIdx[a];
        theta[i] += Math.max(-0.5, Math.min(0.5, dx[a]));
      }
      for (let a = 0; a < nQ; a++) {
        const i = pqIdx[a];
        V[i] = Math.max(0.45, Math.min(1.25, V[i] + Math.max(-0.2, Math.min(0.2, dx[nP + a]))));
      }
    }
  }

  // 4. 汇总节点结果
  const busResults = {} as Record<BusId, BusFlowResult>;
  const blackoutBuses: BusId[] = [];
  let totalGenMw = 0;
  let totalLoadMw = 0;
  let minVoltagePu = 99;

  for (const id of BUS_ORDER) {
    const cfg = state.buses[id];
    const idx = idxMap.get(id);
    if (idx === undefined) {
      blackoutBuses.push(id);
      busResults[id] = {
        id,
        name: cfg.name,
        energized: false,
        vPu: 0,
        vKv: 0,
        angleDeg: 0,
        pGenMw: 0,
        qGenMvar: 0,
        pLoadMw: 0,
        qLoadMvar: 0,
        powerFactor: 1,
      };
      continue;
    }

    let pInj = 0;
    let qInj = 0;
    for (let j = 0; j < N; j++) {
      const dth = theta[idx] - theta[j];
      pInj += V[idx] * V[j] * (G[idx][j] * Math.cos(dth) + B[idx][j] * Math.sin(dth));
      qInj += V[idx] * V[j] * (G[idx][j] * Math.sin(dth) - B[idx][j] * Math.cos(dth));
    }
    const pGen = cfg.role === 'slack' ? pInj * S_BASE_MVA + cfg.pLoadMw : cfg.pGenMw;
    const qGen = cfg.role !== 'pq' ? qInj * S_BASE_MVA + cfg.qLoadMvar - cfg.qCapMvar : 0;
    const netQ = Math.max(0, cfg.qLoadMvar - cfg.qCapMvar);
    const sLoad = Math.hypot(cfg.pLoadMw, netQ);
    const pf = sLoad > 0.1 ? cfg.pLoadMw / sLoad : 1;

    totalGenMw += Math.max(0, pGen);
    totalLoadMw += cfg.pLoadMw;
    minVoltagePu = Math.min(minVoltagePu, V[idx]);

    busResults[id] = {
      id,
      name: cfg.name,
      energized: true,
      vPu: Number(V[idx].toFixed(4)),
      vKv: Number((V[idx] * V_BASE_KV).toFixed(1)),
      angleDeg: Number(((theta[idx] * 180) / Math.PI).toFixed(2)),
      pGenMw: Number(pGen.toFixed(1)),
      qGenMvar: Number(qGen.toFixed(1)),
      pLoadMw: cfg.pLoadMw,
      qLoadMvar: Number(netQ.toFixed(1)),
      powerFactor: Number(pf.toFixed(3)),
    };
  }

  // 5. 汇总线路潮流与损耗
  const lineResults = {} as Record<LineId, LineFlowResult>;
  const overloadedLines: LineId[] = [];
  let totalLossMw = 0;

  for (const lid of LINE_ORDER) {
    const ln = state.lines[lid];
    const i = idxMap.get(ln.from);
    const j = idxMap.get(ln.to);
    if (!ln.closed || i === undefined || j === undefined) {
      lineResults[lid] = {
        id: lid,
        name: ln.name,
        from: ln.from,
        to: ln.to,
        closed: ln.closed,
        energized: false,
        pFromMw: 0,
        qFromMvar: 0,
        sMva: 0,
        pLossMw: 0,
        loadingPct: 0,
        overloaded: false,
      };
      continue;
    }

    const denom = ln.rPu * ln.rPu + ln.xPu * ln.xPu;
    const g = ln.rPu / denom;
    const b = -ln.xPu / denom;
    const vi = V[i];
    const vj = V[j];
    const dth = theta[i] - theta[j];

    const pFrom = (vi * vi * g - vi * vj * (g * Math.cos(dth) + b * Math.sin(dth))) * S_BASE_MVA;
    const qFrom = (-vi * vi * (b + ln.bHalfPu) - vi * vj * (g * Math.sin(dth) - b * Math.cos(dth))) * S_BASE_MVA;
    const pTo = (vj * vj * g - vi * vj * (g * Math.cos(-dth) + b * Math.sin(-dth))) * S_BASE_MVA;

    const pLoss = Math.max(0, pFrom + pTo);
    const sMva = Math.hypot(pFrom, qFrom);
    const loadingPct = (sMva / ln.limitMva) * 100;
    const overloaded = loadingPct > 100;
    if (overloaded) overloadedLines.push(lid);
    totalLossMw += pLoss;

    lineResults[lid] = {
      id: lid,
      name: ln.name,
      from: ln.from,
      to: ln.to,
      closed: true,
      energized: true,
      pFromMw: Number(pFrom.toFixed(1)),
      qFromMvar: Number(qFrom.toFixed(1)),
      sMva: Number(sMva.toFixed(1)),
      pLossMw: Number(pLoss.toFixed(2)),
      loadingPct: Number(loadingPct.toFixed(1)),
      overloaded,
    };
  }

  return {
    converged,
    iterations,
    buses: busResults,
    lines: lineResults,
    totalGenMw: Number(totalGenMw.toFixed(1)),
    totalLoadMw: Number(totalLoadMw.toFixed(1)),
    totalLossMw: Number(totalLossMw.toFixed(2)),
    minVoltagePu: minVoltagePu > 10 ? 0 : Number(minVoltagePu.toFixed(4)),
    overloadedLines,
    blackoutBuses,
  };
}
