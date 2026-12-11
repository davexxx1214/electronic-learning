/**
 * 三段式电流保护设计题 · 自主连线拓扑网表提取与多工况自动评分引擎
 * 绝不比对坐标，严格基于并查集等电位网表 + 支路连通路径 + 多工况短路功能测试判分
 */

import {
  DEFAULT_THREE_STAGE_PARAMS,
  calcRecommendedSettings,
  solveLineFault,
} from '@/core/power/faultSolver';

export type DesignNodeKind =
  | 'BUS_POS' // 直流正母线 +KM（固定端子）
  | 'BUS_NEG' // 直流负母线 -KM（固定端子）
  | 'KI_1'    // I 段瞬时速断电流继电器触点
  | 'KI_2'    // II 段限时速断电流继电器触点
  | 'KT_2'    // II 段延时时间继电器
  | 'KA'      // 出口中间继电器
  | 'KS'      // 信号掉牌继电器
  | 'QF_YT';  // 断路器跳闸线圈（固定元件）

export interface DesignComponent {
  id: string;
  kind: DesignNodeKind;
  label: string;
  x: number;
  y: number;
  /** 固定元件不可删除（+KM / -KM / QF-YT） */
  locked?: boolean;
}

export interface DesignWire {
  id: string;
  fromId: string;
  fromPort: 'in' | 'out';
  toId: string;
  toPort: 'in' | 'out';
}

export interface DesignSettings {
  /** I 段一次定值 (A) */
  i1PrimaryA: number;
  /** II 段一次定值 (A) */
  i2PrimaryA: number;
  /** II 段延时 (s) */
  t2Sec: number;
}

export interface GradeCheckItem {
  id: string;
  title: string;
  passed: boolean;
  score: number;
  maxScore: number;
  detail: string;
}

export interface DesignGradeReport {
  totalScore: number;
  maxScore: number;
  passed: boolean;
  shortCircuitError: boolean;
  checks: GradeCheckItem[];
  summary: string;
}

/** 初始画布（仅给出 +KM、-KM 与跳闸线圈 QF-YT，由学生自由摆放保护元件并连线） */
export function createBlankDesignCircuit(): {
  components: DesignComponent[];
  wires: DesignWire[];
  settings: DesignSettings;
} {
  return {
    components: [
      { id: 'bus_pos', kind: 'BUS_POS', label: '+KM 正母线', x: 70, y: 180, locked: true },
      { id: 'qf_yt', kind: 'QF_YT', label: 'QF-YT 跳闸线圈', x: 640, y: 180, locked: true },
      { id: 'bus_neg', kind: 'BUS_NEG', label: '-KM 负母线', x: 790, y: 180, locked: true },
    ],
    wires: [],
    settings: {
      i1PrimaryA: 1650,
      i2PrimaryA: 800,
      t2Sec: 0.5,
    },
  };
}

/** 一键载入标准参考答案电路（供学生核对学习） */
export function createReferenceDesignCircuit(): {
  components: DesignComponent[];
  wires: DesignWire[];
  settings: DesignSettings;
} {
  const rec = calcRecommendedSettings(DEFAULT_THREE_STAGE_PARAMS);
  return {
    components: [
      { id: 'bus_pos', kind: 'BUS_POS', label: '+KM 正母线', x: 70, y: 180, locked: true },
      { id: 'ki_1', kind: 'KI_1', label: 'KI-I 速断继电器', x: 250, y: 105 },
      { id: 'ki_2', kind: 'KI_2', label: 'KI-II 限时速断', x: 220, y: 255 },
      { id: 'kt_2', kind: 'KT_2', label: 'KT-II 时间继电器', x: 375, y: 255 },
      { id: 'ks_1', kind: 'KS', label: 'KS 信号继电器', x: 505, y: 180 },
      { id: 'qf_yt', kind: 'QF_YT', label: 'QF-YT 跳闸线圈', x: 645, y: 180, locked: true },
      { id: 'bus_neg', kind: 'BUS_NEG', label: '-KM 负母线', x: 790, y: 180, locked: true },
    ],
    wires: [
      { id: 'w1', fromId: 'bus_pos', fromPort: 'out', toId: 'ki_1', toPort: 'in' },
      { id: 'w2', fromId: 'ki_1', fromPort: 'out', toId: 'ks_1', toPort: 'in' },
      { id: 'w3', fromId: 'bus_pos', fromPort: 'out', toId: 'ki_2', toPort: 'in' },
      { id: 'w4', fromId: 'ki_2', fromPort: 'out', toId: 'kt_2', toPort: 'in' },
      { id: 'w5', fromId: 'kt_2', fromPort: 'out', toId: 'ks_1', toPort: 'in' },
      { id: 'w6', fromId: 'ks_1', fromPort: 'out', toId: 'qf_yt', toPort: 'in' },
      { id: 'w7', fromId: 'qf_yt', fromPort: 'out', toId: 'bus_neg', toPort: 'in' },
    ],
    settings: {
      i1PrimaryA: rec.i1PrimaryA,
      i2PrimaryA: rec.i2PrimaryA,
      t2Sec: rec.i2TimeSec,
    },
  };
}

/**
 * 基于无向端口图检查在给定的元件导通集合下，是否能从 +KM:out 经由 QF_YT 到达 -KM:in
 */
function simulatePathToTripCoil(
  components: DesignComponent[],
  wires: DesignWire[],
  activeKinds: Set<DesignNodeKind>
): { directShort: boolean; tripCoilEnergized: boolean; usedSignalRelay: boolean } {
  // 端口标识：`compId:port`
  const adj = new Map<string, Set<string>>();
  const addEdge = (a: string, b: string) => {
    if (!adj.has(a)) adj.set(a, new Set());
    if (!adj.has(b)) adj.set(b, new Set());
    adj.get(a)!.add(b);
    adj.get(b)!.add(a);
  };

  for (const w of wires) {
    addEdge(`${w.fromId}:${w.fromPort}`, `${w.toId}:${w.toPort}`);
  }

  // 检查是否不经过任何保护元件就把 +KM 直接短接到 -KM
  const canReach = (start: string, target: string, allowKinds: Set<DesignNodeKind>): boolean => {
    const visited = new Set<string>([start]);
    const queue = [start];
    while (queue.length > 0) {
      const cur = queue.shift()!;
      if (cur === target) return true;
      for (const nxt of adj.get(cur) ?? []) {
        if (!visited.has(nxt)) {
          visited.add(nxt);
          queue.push(nxt);
        }
      }
      // 如果当前端口属于某个导通元件，则可以从该元件的另一端穿出
      const [cid, port] = cur.split(':');
      const comp = components.find((c) => c.id === cid);
      if (comp && allowKinds.has(comp.kind)) {
        const other = `${cid}:${port === 'in' ? 'out' : 'in'}`;
        if (!visited.has(other)) {
          visited.add(other);
          queue.push(other);
        }
      }
    }
    return false;
  };

  const pos = components.find((c) => c.kind === 'BUS_POS');
  const neg = components.find((c) => c.kind === 'BUS_NEG');
  const yt = components.find((c) => c.kind === 'QF_YT');
  if (!pos || !neg || !yt) {
    return { directShort: false, tripCoilEnergized: false, usedSignalRelay: false };
  }

  const posPort = `${pos.id}:out`;
  const negPort = `${neg.id}:in`;
  const ytIn = `${yt.id}:in`;
  const ytOut = `${yt.id}:out`;

  // 1. 直接短路检查：零导通元件时 +KM 直通 -KM
  const directShort = canReach(posPort, negPort, new Set());

  // 2. 跳闸线圈激励：+KM 能到达 QF-YT 一端，且 QF-YT 另一端连通 -KM（任一方向均可，不挑极性）
  const passSet = new Set<DesignNodeKind>([...activeKinds, 'KA', 'KS']);
  const dirA = canReach(posPort, ytIn, passSet) && canReach(ytOut, negPort, passSet);
  const dirB = canReach(posPort, ytOut, passSet) && canReach(ytIn, negPort, passSet);
  const tripCoilEnergized = !directShort && (dirA || dirB);

  // 3. 是否串联了信号/中间继电器（KA 或 KS）
  const noSigSet = new Set<DesignNodeKind>([...activeKinds]);
  const bypassSig =
    (canReach(posPort, ytIn, noSigSet) && canReach(ytOut, negPort, noSigSet)) ||
    (canReach(posPort, ytOut, noSigSet) && canReach(ytIn, negPort, noSigSet));
  const usedSignalRelay = tripCoilEnergized && !bypassSig;

  return { directShort, tripCoilEnergized, usedSignalRelay };
}

/**
 * 对学生搭建的三段式电流保护设计题进行拓扑 + 多工况黑盒自动评分（满分 100 分）
 */
export function gradeThreeStageDesign(
  components: DesignComponent[],
  wires: DesignWire[],
  settings: DesignSettings
): DesignGradeReport {
  const params = DEFAULT_THREE_STAGE_PARAMS;
  const endMax3 = solveLineFault(params, 'max', { type: 'ABC', locationRatio: 1.0, faultResistanceOhm: 0 }, true).maxPrimaryCurrentA;
  const headMax3 = solveLineFault(params, 'max', { type: 'ABC', locationRatio: 0.2, faultResistanceOhm: 0 }, true).maxPrimaryCurrentA;
  const endMin2 = solveLineFault(params, 'min', { type: 'BC', locationRatio: 0.95, faultResistanceOhm: 0 }, true).maxPrimaryCurrentA;
  const normalLoad = solveLineFault(params, 'max', { type: 'none', locationRatio: 0, faultResistanceOhm: 0 }, true).maxPrimaryCurrentA;

  // 1. 静态直流短路与误动检查（正常负荷态下不应跳闸）
  const idleSim = simulatePathToTripCoil(components, wires, new Set());
  const noShortPassed = !idleSim.directShort && !idleSim.tripCoilEnergized;

  // 2. I 段瞬时速断支路拓扑检查：仅 KI_1 动作时即能跳闸
  const s1Sim = simulatePathToTripCoil(components, wires, new Set(['KI_1']));
  const s1TopoPassed = s1Sim.tripCoilEnergized;

  // 3. II 段限时速断支路检查：仅 KI_2 动作时不应瞬跳（必须经 KT_2 延时！），KI_2 + KT_2 同时闭合后才跳闸
  const s2OnlyKi = simulatePathToTripCoil(components, wires, new Set(['KI_2']));
  const s2WithKt = simulatePathToTripCoil(components, wires, new Set(['KI_2', 'KT_2']));
  const s2TopoPassed = !s2OnlyKi.tripCoilEnergized && s2WithKt.tripCoilEnergized;

  // 4. 信号/出口继电器串联规范检查
  const sigPassed = (s1Sim.usedSignalRelay || s2WithKt.usedSignalRelay) && !idleSim.directShort;

  // 5. I 段与 II 段定值整定合理性黑盒校核
  // I 段必须躲过末端最大三相短路 (> 1.15 * endMax3) 且对首端 2km 短路可靠动作 (< headMax3)
  const i1Ok = settings.i1PrimaryA >= endMax3 * 1.15 && settings.i1PrimaryA < headMax3 * 0.95;
  // II 段必须躲过负荷电流 (> 1.5 * normalLoad) 且对本线末端最小两相短路满足灵敏度 (>= 1.25)
  const i2Sen = endMin2 / Math.max(1, settings.i2PrimaryA);
  const i2Ok = settings.i2PrimaryA > normalLoad * 1.5 && i2Sen >= 1.25 && settings.t2Sec >= 0.3 && settings.t2Sec <= 0.8;

  const checks: GradeCheckItem[] = [
    {
      id: 'no_short',
      title: '1. 直流电源安全与正常态不误动',
      passed: noShortPassed,
      score: noShortPassed ? 15 : 0,
      maxScore: 15,
      detail: idleSim.directShort
        ? '检测到 +KM 与 -KM 直接短路！请拆除短路连线。'
        : idleSim.tripCoilEnergized
          ? '正常运行时 QF-YT 即导通误跳，请检查保护触点是否正确串联。'
          : '直流回路无短路，正常负荷下可靠不误动。',
    },
    {
      id: 's1_topo',
      title: '2. I 段瞬时速断跳闸支路拓扑',
      passed: s1TopoPassed,
      score: s1TopoPassed ? 25 : 0,
      maxScore: 25,
      detail: s1TopoPassed
        ? '已形成 +KM → KI-I → QF-YT → -KM 瞬动跳闸通道。'
        : '缺少或未连通 I 段速断支路（请放置 KI-I 并连通 +KM 至 QF-YT）。',
    },
    {
      id: 's2_topo',
      title: '3. II 段限时速断 + KT-II 延时支路拓扑',
      passed: s2TopoPassed,
      score: s2TopoPassed ? 25 : 0,
      maxScore: 25,
      detail: s2TopoPassed
        ? 'KI-II 与 KT-II 正确串联，实现了限时延时跳闸。'
        : s2OnlyKi.tripCoilEnergized
          ? 'KI-II 绕过了时间继电器 KT-II 直接跳闸，失去 II 段延时配合！'
          : '未形成 +KM → KI-II → KT-II → QF-YT → -KM 延时跳闸通道。',
    },
    {
      id: 'signal',
      title: '4. 信号/出口继电器（KS / KA）串联规范',
      passed: sigPassed,
      score: sigPassed ? 10 : 0,
      maxScore: 10,
      detail: sigPassed
        ? '跳闸回路已正确串联 KS/KA 继电器以提供动作掉牌信号。'
        : '建议在跳闸支路汇合点串联 KS 信号继电器或 KA 中间继电器。',
    },
    {
      id: 'settings',
      title: '5. I/II 段定值与延时黑盒工况校核',
      passed: i1Ok && i2Ok,
      score: (i1Ok ? 13 : 0) + (i2Ok ? 12 : 0),
      maxScore: 25,
      detail:
        i1Ok && i2Ok
          ? `定值合理！I段躲过末端短路(${Math.round(endMax3)}A)，II段末端灵敏度 Ksen=${i2Sen.toFixed(2)} ≥ 1.25，延时 ${settings.t2Sec}s。`
          : `${!i1Ok ? `I段定值需满足 ${Math.round(endMax3 * 1.15)}A ~ ${Math.round(headMax3 * 0.95)}A；` : ''}${!i2Ok ? `II段定值需躲过负荷且末端灵敏度 ≥ 1.25（当前 ${i2Sen.toFixed(2)}），延时 0.3~0.8s。` : ''}`,
    },
  ];

  const totalScore = checks.reduce((s, c) => s + c.score, 0);
  const passed = totalScore >= 80 && !idleSim.directShort;
  const summary = passed
    ? `考核通过！总分 ${totalScore}/100，所搭建的三段式电流保护拓扑与定值均满足继电保护“四性”要求。`
    : `当前得分 ${totalScore}/100（未达 80 分合格线），请根据下方诊断逐项修正接线或定值。`;

  return {
    totalScore,
    maxScore: 100,
    passed,
    shortCircuitError: idleSim.directShort,
    checks,
    summary,
  };
}
