import { create } from 'zustand';
import {
  BusId,
  GridNetworkState,
  LineId,
  PowerFlowResult,
  createDefaultGridState,
  solvePowerFlow,
} from '@/core/powerFlow';
import { FrequencyState, INITIAL_FREQ_STATE, stepFrequency } from '@/core/frequencySim';
import { ShortCircuitType } from '@/core/powerAnalysis';
import { NRState, stepNewtonRaphsonOnce } from '@/core/extendedLabs';

/** 全部 14 个子实验唯一标识（1:1 对齐 6 大章完整教学体系） */
export type ExperimentId =
  | 'balance' // 01. 实时平衡与单线图
  | 'pf'      // 02. 复功率与功率因数
  | 'pu'      // 03. 标幺值
  | 'ybus'    // 04. 节点导纳矩阵
  | 'drop'    // 05. 电压降落与功率传输
  | 'nr'      // 06. 潮流方程与牛顿–拉夫逊法
  | 'n1'      // 07. N−1 静态安全校核
  | 'uhv'     // 08. 长线路、自然功率与特高压
  | 'freq'    // 09. 频率：惯量、一次调频与二次调频
  | 'ed'      // 10. 经济调度与等微增率准则
  | 'sc'      // 11. 三相短路的暂态过程
  | 'seq'     // 12. 对称分量与故障序网连接
  | 'eac'     // 13. 等面积定则与极限切除角
  | 'pv';     // 14. 电压稳定与 P–V 曲线

export interface ChapterMeta {
  n: number;
  title: string;
  shortTitle: string;
  district: string;
}

export const CHAPTERS: ChapterMeta[] = [
  { n: 1, title: '概论与计算基础', shortTitle: '概论与基础', district: '电厂与城镇' },
  { n: 2, title: '元件与网络建模', shortTitle: '网络建模', district: '输电河谷' },
  { n: 3, title: '电力传输与潮流计算', shortTitle: '传输与潮流', district: '特高压走廊' },
  { n: 4, title: '调压、调频与经济运行', shortTitle: '调频与调度', district: '调度山' },
  { n: 5, title: '短路电流与不对称故障', shortTitle: '短路与序网', district: '故障试验场' },
  { n: 6, title: '电力系统稳定性', shortTitle: '系统稳定性', district: '机组大厅' },
];

export interface ExperimentMeta {
  id: ExperimentId;
  index: number;
  chapter: number;
  title: string;
  shortTitle: string;
  subtitle: string;
  goalText: string;
  focusBus: BusId | null;
}

export const EXPERIMENTS: ExperimentMeta[] = [
  // 第 1 章：概论与计算基础
  {
    id: 'balance',
    index: 1,
    chapter: 1,
    title: '实时平衡与单线图',
    shortTitle: '发电即用电',
    subtitle: '逐级合闸将电厂电力送进小镇、工厂与新城，实时调节发电出力扶平发用电天平',
    goalText: '依次合上 4 级开关全镇送电，并将系统频率稳在 49.90 ~ 50.10 Hz',
    focusBus: 'B1',
  },
  {
    id: 'pf',
    index: 2,
    chapter: 1,
    title: '复功率与功率因数',
    shortTitle: '功率因数',
    subtitle: '向感性电动机负荷母线投入分组并联电容器，缩短无功边 Q、抬升电压并观察电压平方折扣',
    goalText: '投入合适电容器组，使重工业站功率因数 cosφ ≥ 0.92',
    focusBus: 'B4',
  },
  {
    id: 'pu',
    index: 3,
    chapter: 1,
    title: '标幺值',
    shortTitle: '标幺值',
    subtitle: '调节三级电压基准台面（10.5 / 115 / 6.3 kV），让两台变压器变比正好抵消并化为统一串联电抗',
    goalText: '调平三段基准电压台面，使 T1、T2 折算变比均在 1.00±0.015 内“消失”',
    focusBus: 'B2',
  },
  // 第 2 章：元件与网络建模
  {
    id: 'ybus',
    index: 4,
    chapter: 2,
    title: '节点导纳矩阵',
    shortTitle: '导纳矩阵',
    subtitle: '直接点击 3D 沙盘线路或开关切换投停，实时观察 5×5 稀疏导纳矩阵账本中“四角联动”的 4 个格子',
    goalText: '切换至少 2 条线路投停状态，观察并验证对应对角元与互导纳的联动变化',
    focusBus: 'B3',
  },
  // 第 3 章：电力传输与潮流计算
  {
    id: 'drop',
    index: 5,
    chapter: 3,
    title: '电压降落与功率传输',
    shortTitle: '电压降落',
    subtitle: '110 kV 线路依次给柳湾、石桥、东坪三村供电，联调主变分接头与村口电容器，兼顾合格电压与降损',
    goalText: '联调主变分接头与村口电容器，使首端及三村电压全部回到 ±5% 绿带且网损 ≤ 3.4 MW',
    focusBus: 'B3',
  },
  {
    id: 'nr',
    index: 6,
    chapter: 3,
    title: '潮流方程与牛顿–拉夫逊法',
    shortTitle: '牛顿法潮流',
    subtitle: '手动调节节点电压幅值与相角，或单步触发牛顿–拉夫逊线性化迭代，亲历二次收敛与雅可比矩阵',
    goalText: '手动调节或执行牛顿迭代，使三项功率不平衡量全部收敛至 8.0 MW(Mvar) 以内',
    focusBus: 'B2',
  },
  {
    id: 'n1',
    index: 7,
    chapter: 3,
    title: 'N−1 静态安全校核',
    shortTitle: 'N−1 校核',
    subtitle: '逐条断开 3D 沙盘高压输电线检验潮流改道与薄弱环节，并通过水风再调度消除过载风险',
    goalText: '断开任意 1 条线路完成 N−1 校核（全网无孤岛停电且无严重过载）',
    focusBus: 'B3',
  },
  {
    id: 'uhv',
    index: 8,
    chapter: 3,
    title: '长线路、自然功率与特高压',
    shortTitle: '特高压',
    subtitle: '1000 kV 650 km 特高压沿线电压光幕：体验空载费兰蒂效应过压、并联高抗压峰、自然功率持平与串联电容补偿',
    goalText: '通过合理配置中/末端并联高抗或串联补偿，将沿线最高电压压回 1100 kV 红线以内',
    focusBus: 'B5',
  },
  // 第 4 章：调压、调频与经济运行
  {
    id: 'freq',
    index: 9,
    chapter: 4,
    title: '频率：惯量、一次调频与二次调频',
    shortTitle: '调频',
    subtitle: '模拟主力机组突然跳闸，对比系统旋转惯量、一次有差调频托底与二次调频（AGC）把频率拉回 50.00 Hz',
    goalText: '触发大机组跳闸后，通过增加出力或启用 AGC 将频率拉回 49.95 ~ 50.05 Hz',
    focusBus: 'B2',
  },
  {
    id: 'ed',
    index: 10,
    chapter: 4,
    title: '经济调度与等微增率准则',
    shortTitle: '经济调度',
    subtitle: '3 只玻璃容器代表 3 台不同煤耗特性机组，水高即耗量微增率 λ；把出力从高 λ 挪向低 λ 直到液面齐平',
    goalText: '在总负荷 540 MW 下分配三台机组出力，使总燃料费用压至最优值的 0.35% 误差以内',
    focusBus: 'B1',
  },
  // 第 5 章：短路电流与不对称故障
  {
    id: 'sc',
    index: 11,
    chapter: 5,
    title: '三相短路的暂态过程',
    shortTitle: '三相短路',
    subtitle: '在电压正弦波上挑选合闸初相角 α 并拉下短路叉，对比周期分量与非周期直流偏置，找出最大冲击电流瞬间',
    goalText: '调整合闸初相角 α 找出最恶劣短路时刻，使 A 相冲击电流突破 26.8 kA 铜标',
    focusBus: 'B5',
  },
  {
    id: 'seq',
    index: 12,
    chapter: 5,
    title: '对称分量与故障序网连接',
    shortTitle: '对称分量',
    subtitle: '将不对称故障分解为正序、负序、零序三个序网，为 AG / BC / BCG / ABC 故障选择正确的序网连接方式',
    goalText: '切换为单相接地 (AG) 故障并正确接通三序网串联关系，核对三序电流相量',
    focusBus: 'B5',
  },
  // 第 6 章：电力系统稳定性
  {
    id: 'eac',
    index: 13,
    chapter: 6,
    title: '等面积定则与极限切除角',
    shortTitle: '等面积定则',
    subtitle: '对比故障加速面积与切除后最大减速面积，调节保护切除时间 tc 找到发电机同步与失步的临界边界',
    goalText: '分别体验“延时失步”与“快速切除恢复同步”，锁定临界切除边界',
    focusBus: 'B2',
  },
  {
    id: 'pv',
    index: 14,
    chapter: 6,
    title: '电压稳定与 P–V 曲线',
    shortTitle: '电压稳定',
    subtitle: '沿 110 kV 线路逐步给小镇接入更多用电设备，记录笔描出 P–V 鼻子曲线，亲历越过鼻点后的电压崩溃',
    goalText: '拖动负荷滑块找到最大传输功率“鼻点”（距理论极限 ≤ 3 MW），并体验双回线/补偿抬升鼻点',
    focusBus: 'B3',
  },
];

export const getExperimentMeta = (id: ExperimentId): ExperimentMeta =>
  EXPERIMENTS.find((e) => e.id === id) ?? EXPERIMENTS[0];

/** 兼容旧版 6 实验短链接别名 */
const EXP_ALIAS: Record<string, ExperimentId> = {
  reactive: 'pf',
  tap: 'drop',
  powerflow: 'n1',
  frequency: 'freq',
  short: 'seq',
  transient: 'eac',
};

const STAMPS_STORAGE_KEY = 'tabletop_grid_stamps_v2';

function loadSavedStamps(): ExperimentId[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(STAMPS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((id) => EXPERIMENTS.some((e) => e.id === id));
  } catch {
    return [];
  }
}

function saveStamps(stamps: ExperimentId[]) {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STAMPS_STORAGE_KEY, JSON.stringify(stamps));
  } catch {
    // 忽略隐私模式存储限制
  }
}

function resolveInitialExp(): ExperimentId | null {
  if (typeof window === 'undefined') return null;
  const q = new URLSearchParams(window.location.search).get('exp')?.toLowerCase();
  const mappedQ = q ? EXP_ALIAS[q] ?? q : null;
  if (mappedQ && EXPERIMENTS.some((e) => e.id === mappedQ)) return mappedQ as ExperimentId;
  const cleanPath = window.location.pathname.replace(/^\/+|\/+$/g, '').toLowerCase();
  const mappedP = cleanPath ? EXP_ALIAS[cleanPath] ?? cleanPath : null;
  if (mappedP && EXPERIMENTS.some((e) => e.id === mappedP)) return mappedP as ExperimentId;
  return null;
}

export function createGridForExperiment(exp: ExperimentId): GridNetworkState {
  const nextGrid = createDefaultGridState();
  if (exp === 'balance') {
    // 实时平衡开场：先让部分支路断开，等待学生逐级合闸点亮全镇
    nextGrid.lines.L13.closed = false;
    nextGrid.lines.L23.closed = false;
    nextGrid.lines.L34.closed = false;
    nextGrid.lines.L45.closed = false;
    nextGrid.lines.L25.closed = false;
  } else if (exp === 'pf') {
    nextGrid.buses.B4.pLoadMw = 66;
    nextGrid.buses.B4.qLoadMvar = 46;
    nextGrid.buses.B3.qLoadMvar = 28;
  } else if (exp === 'drop') {
    nextGrid.transformerTap = 0.96;
    nextGrid.buses.B4.pLoadMw = 80;
    nextGrid.buses.B4.qLoadMvar = 46;
    nextGrid.buses.B5.pLoadMw = 62;
  } else if (exp === 'pv') {
    nextGrid.buses.B3.pLoadMw = 22;
    nextGrid.buses.B3.qLoadMvar = 10;
  }
  return nextGrid;
}

export type SeqConnectionMode = 'series' | 'parallel' | 'pos_neg_parallel' | 'pos_only';

interface GridStore {
  started: boolean;
  activeExp: ExperimentId;
  /** 底部章节导航当前展开的章号（null=收起，0=全部展开） */
  expandedChapter: number | null;
  stamps: ExperimentId[];
  panelCollapsed: boolean;
  grid: GridNetworkState;
  flow: PowerFlowResult;

  // 01. balance 实时平衡与单线图
  balanceStages: [boolean, boolean, boolean, boolean]; // 发电机出口 / 小镇馈线 / 工厂馈线 / 新城馈线
  balanceGenSetMw: number;
  balanceDayHour: number; // 0..24h 昼夜负荷时段

  // 03. pu 标幺值三级基准电压
  puUb1Kv: number;
  puUb2Kv: number;
  puUb3Kv: number;

  // 04. ybus 节点导纳矩阵
  ybusLastLine: LineId | null;
  ybusToggleCount: number;

  // 05. drop 三村电压降落
  dropTapStep: number;
  dropCapLiuwan: number;
  dropCapShiqiao: number;
  dropCapDongping: number;

  // 06. nr 牛顿-拉夫逊法
  nrState: NRState;
  nrIterCount: number;
  nrHistory: number[];

  // 08. uhv 1000kV特高压
  uhvLoadMw: number;
  uhvShuntSend: number;
  uhvShuntMid: number;
  uhvShuntEnd: number;
  uhvSeriesCompPct: number;

  // 09. freq 调频
  freq: FrequencyState;
  freqTrippedOnce: boolean;

  // 10. ed 经济调度（总负荷 540 MW）
  edP: [number, number, number];

  // 11. sc 三相短路暂态
  scAlphaDeg: number;
  scTaMs: number;
  scTriggered: boolean;

  // 12. seq 对称分量与序网连接
  faultActive: boolean;
  faultBus: BusId;
  faultType: ShortCircuitType;
  faultDistPct: number;
  faultRfOhm: number;
  seqConnMode: SeqConnectionMode;

  // 13. eac 等面积定则
  transientPmPu: number;
  transientClearSec: number;
  transientInertiaH: number;
  transientSawUnstable: boolean;

  // 14. pv 电压稳定 P-V 曲线
  pvLoadIdx: number;
  pvDoubleCircuit: boolean;
  pvQCompMvar: number;

  // 通用控制动作
  startLab: (exp?: ExperimentId) => void;
  goLobby: () => void;
  setActiveExp: (exp: ExperimentId) => void;
  setExpandedChapter: (ch: number | null) => void;
  togglePanel: () => void;
  unlockStamp: (exp: ExperimentId) => void;

  // 电网操作（影响 3D 沙盘与潮流）
  toggleLine: (lineId: LineId) => void;
  setBusCap: (busId: BusId, qCapMvar: number) => void;
  setBusGen: (busId: BusId, pGenMw: number) => void;
  setTransformerTap: (tap: number) => void;
  resetGrid: () => void;

  // 各子实验专属动作
  toggleBalanceStage: (idx: number) => void;
  setBalanceGen: (mw: number) => void;
  setBalanceHour: (hour: number) => void;

  setPuBases: (patch: Partial<{ puUb1Kv: number; puUb2Kv: number; puUb3Kv: number }>) => void;

  setDropConfig: (
    patch: Partial<{
      dropTapStep: number;
      dropCapLiuwan: number;
      dropCapShiqiao: number;
      dropCapDongping: number;
    }>
  ) => void;

  setNRState: (patch: Partial<NRState>) => void;
  stepNROnce: () => void;
  resetNR: () => void;

  setUHVConfig: (
    patch: Partial<{
      uhvLoadMw: number;
      uhvShuntSend: number;
      uhvShuntMid: number;
      uhvShuntEnd: number;
      uhvSeriesCompPct: number;
    }>
  ) => void;

  tickFrequency: (dtSec: number) => void;
  setFreqControl: (patch: Partial<FrequencyState>) => void;
  triggerUnitTrip: () => void;
  resetFrequency: () => void;

  transferEDPower: (fromIdx: 0 | 1 | 2, toIdx: 0 | 1 | 2, deltaMw: number) => void;
  resetED: () => void;

  setSCConfig: (patch: Partial<{ scAlphaDeg: number; scTaMs: number; scTriggered: boolean }>) => void;

  setFaultConfig: (
    patch: Partial<{
      faultActive: boolean;
      faultBus: BusId;
      faultType: ShortCircuitType;
      faultDistPct: number;
      faultRfOhm: number;
      seqConnMode: SeqConnectionMode;
    }>
  ) => void;

  setTransientConfig: (
    patch: Partial<{
      transientPmPu: number;
      transientClearSec: number;
      transientInertiaH: number;
      transientSawUnstable: boolean;
    }>
  ) => void;

  setPVConfig: (
    patch: Partial<{
      pvLoadIdx: number;
      pvDoubleCircuit: boolean;
      pvQCompMvar: number;
    }>
  ) => void;
}

function cloneGrid(g: GridNetworkState): GridNetworkState {
  return {
    transformerTap: g.transformerTap,
    buses: {
      B1: { ...g.buses.B1 },
      B2: { ...g.buses.B2 },
      B3: { ...g.buses.B3 },
      B4: { ...g.buses.B4 },
      B5: { ...g.buses.B5 },
    },
    lines: {
      L12: { ...g.lines.L12 },
      L13: { ...g.lines.L13 },
      L23: { ...g.lines.L23 },
      L34: { ...g.lines.L34 },
      L25: { ...g.lines.L25 },
      L45: { ...g.lines.L45 },
    },
  };
}

/** 根据实时平衡 4 级断路器同步更新 3D 沙盘送电状态 */
function syncBalanceToGrid(stages: [boolean, boolean, boolean, boolean]): GridNetworkState {
  const g = createDefaultGridState();
  g.lines.L12.closed = stages[0];
  g.lines.L13.closed = stages[0] && stages[1];
  g.lines.L23.closed = stages[0] && stages[1];
  g.lines.L34.closed = stages[0] && stages[1] && stages[2];
  g.lines.L45.closed = stages[0] && stages[1] && stages[2] && stages[3];
  g.lines.L25.closed = stages[0] && stages[3];
  return g;
}

const initUrlExp = resolveInitialExp();
const initActive: ExperimentId = initUrlExp ?? 'balance';
const initialGrid = initUrlExp !== null ? createGridForExperiment(initActive) : createDefaultGridState();
const initialFlow = solvePowerFlow(initialGrid);

export const useGridStore = create<GridStore>((set, get) => ({
  started: initUrlExp !== null,
  activeExp: initActive,
  expandedChapter: null,
  stamps: loadSavedStamps(),
  panelCollapsed: false,
  grid: initialGrid,
  flow: initialFlow,

  balanceStages: [true, false, false, false],
  balanceGenSetMw: 30,
  balanceDayHour: 10,

  puUb1Kv: 10.5,
  puUb2Kv: 110,
  puUb3Kv: 6.0,

  ybusLastLine: null,
  ybusToggleCount: 0,

  dropTapStep: 0,
  dropCapLiuwan: 0,
  dropCapShiqiao: 0,
  dropCapDongping: 0,

  nrState: { delta2Deg: 0, delta3Deg: 0, v3Pu: 1.0 },
  nrIterCount: 0,
  nrHistory: [],

  uhvLoadMw: 0,
  uhvShuntSend: 0,
  uhvShuntMid: 0,
  uhvShuntEnd: 0,
  uhvSeriesCompPct: 0,

  freq: { ...INITIAL_FREQ_STATE },
  freqTrippedOnce: false,

  edP: [180, 180, 180],

  scAlphaDeg: 90,
  scTaMs: 45,
  scTriggered: true,

  faultActive: initActive === 'seq' || initActive === 'sc',
  faultBus: 'B5',
  faultType: 'AG',
  faultDistPct: 35,
  faultRfOhm: 0,
  seqConnMode: 'pos_only',

  transientPmPu: 0.95,
  transientClearSec: 0.14,
  transientInertiaH: 3.5,
  transientSawUnstable: false,

  pvLoadIdx: 28,
  pvDoubleCircuit: false,
  pvQCompMvar: 0,

  startLab: (exp) => {
    const target = exp ?? get().activeExp;
    get().setActiveExp(target);
  },

  goLobby: () => {
    const g = createDefaultGridState();
    set({
      started: false,
      expandedChapter: null,
      panelCollapsed: false,
      faultActive: false,
      grid: g,
      flow: solvePowerFlow(g),
    });
  },

  setActiveExp: (exp) => {
    const nextGrid =
      exp === 'balance' ? syncBalanceToGrid([true, false, false, false]) : createGridForExperiment(exp);
    const nextFlow = solvePowerFlow(nextGrid);
    set({
      started: true,
      activeExp: exp,
      expandedChapter: null,
      panelCollapsed: false,
      grid: nextGrid,
      flow: nextFlow,
      faultActive: exp === 'seq' || exp === 'sc',
      balanceStages: exp === 'balance' ? [true, false, false, false] : get().balanceStages,
      balanceGenSetMw: exp === 'balance' ? 30 : get().balanceGenSetMw,
      ybusLastLine: null,
    });
  },

  setExpandedChapter: (ch) =>
    set((s) => ({ expandedChapter: s.expandedChapter === ch ? null : ch })),

  togglePanel: () => set((s) => ({ panelCollapsed: !s.panelCollapsed })),

  unlockStamp: (exp) =>
    set((s) => {
      if (s.stamps.includes(exp)) return s;
      const next = [...s.stamps, exp];
      saveStamps(next);
      return { stamps: next };
    }),

  toggleLine: (lineId) => {
    const next = cloneGrid(get().grid);
    next.lines[lineId].closed = !next.lines[lineId].closed;
    const flow = solvePowerFlow(next);
    const nextCount = get().activeExp === 'ybus' ? get().ybusToggleCount + 1 : get().ybusToggleCount;
    set({ grid: next, flow, ybusLastLine: lineId, ybusToggleCount: nextCount });

    const openCount = Object.values(next.lines).filter((l) => !l.closed).length;
    if (get().started && get().activeExp === 'n1' && openCount >= 1 && flow.blackoutBuses.length === 0) {
      get().unlockStamp('n1');
    }
    if (get().started && get().activeExp === 'ybus' && nextCount >= 2) {
      get().unlockStamp('ybus');
    }
  },

  setBusCap: (busId, qCapMvar) => {
    const next = cloneGrid(get().grid);
    next.buses[busId].qCapMvar = qCapMvar;
    const flow = solvePowerFlow(next);
    set({ grid: next, flow });

    if (get().activeExp === 'pf' && flow.buses.B4.powerFactor >= 0.92) {
      get().unlockStamp('pf');
    }
  },

  setBusGen: (busId, pGenMw) => {
    const next = cloneGrid(get().grid);
    next.buses[busId].pGenMw = pGenMw;
    const flow = solvePowerFlow(next);
    set({ grid: next, flow });
  },

  setTransformerTap: (tap) => {
    const next = cloneGrid(get().grid);
    next.transformerTap = Number(tap.toFixed(3));
    const flow = solvePowerFlow(next);
    set({ grid: next, flow });
  },

  resetGrid: () => {
    const exp = get().activeExp;
    const next = exp === 'balance' ? syncBalanceToGrid([true, false, false, false]) : createGridForExperiment(exp);
    set({
      grid: next,
      flow: solvePowerFlow(next),
      faultActive: exp === 'seq' || exp === 'sc',
      ybusLastLine: null,
    });
  },

  toggleBalanceStage: (idx) => {
    const prev = [...get().balanceStages] as [boolean, boolean, boolean, boolean];
    // 必须按电源侧顺序合闸（合第 k 级需先合 k-1 级）
    if (!prev[idx] && idx > 0 && !prev[idx - 1]) return;
    prev[idx] = !prev[idx];
    // 断开上游时下游自动断电
    if (!prev[idx]) {
      for (let k = idx + 1; k < 4; k++) prev[k] = false;
    }
    const nextGrid = syncBalanceToGrid(prev);
    const nextFlow = solvePowerFlow(nextGrid);
    set({ balanceStages: prev, grid: nextGrid, flow: nextFlow });
  },

  setBalanceGen: (mw) => set({ balanceGenSetMw: mw }),
  setBalanceHour: (hour) => set({ balanceDayHour: hour }),

  setPuBases: (patch) => set((s) => ({ ...s, ...patch })),

  setDropConfig: (patch) => {
    set((s) => ({ ...s, ...patch }));
    // 同步主变挡位到 3D 沙盘视觉电压表现
    const step = patch.dropTapStep ?? get().dropTapStep;
    const next = cloneGrid(get().grid);
    next.transformerTap = Number((1 + step * 0.0125).toFixed(4));
    next.buses.B3.qCapMvar = (patch.dropCapLiuwan ?? get().dropCapLiuwan) + (patch.dropCapShiqiao ?? get().dropCapShiqiao);
    next.buses.B4.qCapMvar = patch.dropCapDongping ?? get().dropCapDongping;
    set({ grid: next, flow: solvePowerFlow(next) });
  },

  setNRState: (patch) =>
    set((s) => ({
      nrState: { ...s.nrState, ...patch },
    })),

  stepNROnce: () => {
    const nextNR = stepNewtonRaphsonOnce(get().nrState);
    set((s) => ({
      nrState: nextNR,
      nrIterCount: s.nrIterCount + 1,
    }));
  },

  resetNR: () =>
    set({
      nrState: { delta2Deg: 0, delta3Deg: 0, v3Pu: 1.0 },
      nrIterCount: 0,
      nrHistory: [],
    }),

  setUHVConfig: (patch) => {
    set((s) => ({ ...s, ...patch }));
    const pLoad = patch.uhvLoadMw ?? get().uhvLoadMw;
    const next = cloneGrid(get().grid);
    // 联动 3D 沙盘北走廊（B2->B5）功率流动感
    next.buses.B5.pLoadMw = Math.round(18 + (pLoad / 5500) * 62);
    set({ grid: next, flow: solvePowerFlow(next) });
  },

  tickFrequency: (dtSec) => {
    const next = stepFrequency(get().freq, dtSec);
    set({ freq: next });
    if (
      get().activeExp === 'freq' &&
      get().freqTrippedOnce &&
      Math.abs(next.freqHz - 50.0) <= 0.05 &&
      Math.abs(next.primaryDeltaMw) <= 2.5
    ) {
      get().unlockStamp('freq');
    }
  },

  setFreqControl: (patch) =>
    set((s) => ({
      freq: { ...s.freq, ...patch },
    })),

  triggerUnitTrip: () =>
    set((s) => ({
      freqTrippedOnce: true,
      freq: {
        ...s.freq,
        thermalSetMw: Math.max(40, s.freq.thermalSetMw - 42),
      },
    })),

  resetFrequency: () =>
    set({
      freq: { ...INITIAL_FREQ_STATE },
      freqTrippedOnce: false,
    }),

  transferEDPower: (fromIdx, toIdx, deltaMw) => {
    if (fromIdx === toIdx) return;
    const cur = [...get().edP] as [number, number, number];
    const mins = [60, 50, 40];
    const maxs = [360, 300, 240];
    const actual = Math.min(deltaMw, cur[fromIdx] - mins[fromIdx], maxs[toIdx] - cur[toIdx]);
    if (actual <= 0) return;
    cur[fromIdx] -= actual;
    cur[toIdx] += actual;
    set({ edP: cur });
  },

  resetED: () => set({ edP: [180, 180, 180] }),

  setSCConfig: (patch) =>
    set((s) => ({
      ...s,
      ...patch,
      faultActive: patch.scTriggered ?? s.scTriggered,
    })),

  setFaultConfig: (patch) => set((s) => ({ ...s, ...patch })),

  setTransientConfig: (patch) => set((s) => ({ ...s, ...patch })),

  setPVConfig: (patch) => {
    set((s) => ({ ...s, ...patch }));
    // 将 P-V 曲线电压与负载同步映射到 3D 小镇灯光亮度（越过鼻点后小镇明显变暗！）
    const loadIdx = patch.pvLoadIdx ?? get().pvLoadIdx;
    const qComp = patch.pvQCompMvar ?? get().pvQCompMvar;
    const next = cloneGrid(get().grid);
    next.buses.B3.pLoadMw = Math.round(12 + loadIdx * 0.92);
    next.buses.B3.qLoadMvar = Math.round(8 + loadIdx * 0.52);
    next.buses.B3.qCapMvar = qComp;
    set({ grid: next, flow: solvePowerFlow(next) });
  },
}));
