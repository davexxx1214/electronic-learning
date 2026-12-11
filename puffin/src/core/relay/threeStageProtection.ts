/**
 * 三段式电流保护（I段速断、II段限时速断、III段定时限过流）实时步进仿真引擎
 * 完整模拟 9 只电流继电器 + 2 只时间继电器 + 3 只中间/信号继电器 + 断路器操动机构 + 故障录波
 */

import {
  DEFAULT_THREE_STAGE_PARAMS,
  FaultConfig,
  FaultSolveResult,
  LineSystemParams,
  OperationMode,
  calcRecommendedSettings,
  solveLineFault,
} from '@/core/power/faultSolver';

export interface ThreeStageSettings {
  stage1Enabled: boolean;
  /** I 段一次动作电流定值 (A) */
  stage1CurrentPrimaryA: number;
  stage2Enabled: boolean;
  /** II 段一次动作电流定值 (A) */
  stage2CurrentPrimaryA: number;
  /** II 段动作延时 (s) */
  stage2TimeSec: number;
  stage3Enabled: boolean;
  /** III 段一次动作电流定值 (A) */
  stage3CurrentPrimaryA: number;
  /** III 段动作延时 (s) */
  stage3TimeSec: number;
  /** 电磁电流继电器返回系数 */
  returnRatio: number;
}

export interface SOEEvent {
  id: number;
  timeSec: number;
  level: 'info' | 'warn' | 'trip' | 'action';
  source: string;
  message: string;
}

export interface ComtradeSample {
  /** 采样时刻 (s) */
  t: number;
  /** 一次三相电流瞬时值 (A) */
  ia: number;
  ib: number;
  ic: number;
  /** 一次三相相电压瞬时值 (kV) */
  ua: number;
  ub: number;
  uc: number;
  /** 数字通道：保护出口与断路器状态 */
  stage1Trip: boolean;
  stage2Trip: boolean;
  stage3Trip: boolean;
  qfClosed: boolean;
}

export interface ThreeStageState {
  simTimeSec: number;
  mode: OperationMode;
  params: LineSystemParams;
  settings: ThreeStageSettings;
  fault: FaultConfig;
  /** 断路器是否合闸 */
  qfClosed: boolean;
  /** 操动机构弹簧是否已储能 */
  springCharged: boolean;
  /** 跳闸线圈激励状态 */
  tripCoilEnergized: boolean;
  /** 断路器分闸动作倒计时 (s) */
  breakerOpeningTimerSec: number | null;
  /** 9 只电流继电器状态 */
  relaysI: {
    s1: { a: boolean; b: boolean; c: boolean };
    s2: { a: boolean; b: boolean; c: boolean };
    s3: { a: boolean; b: boolean; c: boolean };
  };
  /** 2 只时间继电器当前计时 (s) 与出口状态 */
  timers: {
    kt2Elapsed: number;
    kt2Done: boolean;
    kt3Elapsed: number;
    kt3Done: boolean;
  };
  /** 3 只中间继电器出口状态 */
  kaTrip: { s1: boolean; s2: boolean; s3: boolean };
  /** 3 只信号继电器掉牌状态（自保持，需手动复位） */
  ksFlag: { s1: boolean; s2: boolean; s3: boolean };
  /** 当前电气求解快照 */
  electrical: FaultSolveResult;
  /** 事件顺序记录 (SOE) */
  soe: SOEEvent[];
  /** 最近一次故障录波数据 */
  waveforms: ComtradeSample[];
  /** 故障触发基准时刻（供录波横轴 t=0 对齐） */
  faultTriggerTimeSec: number | null;
}

let soeCounter = 1;

export function createInitialThreeStageState(): ThreeStageState {
  const params = { ...DEFAULT_THREE_STAGE_PARAMS };
  const rec = calcRecommendedSettings(params);
  const settings: ThreeStageSettings = {
    stage1Enabled: true,
    stage1CurrentPrimaryA: rec.i1PrimaryA,
    stage2Enabled: true,
    stage2CurrentPrimaryA: rec.i2PrimaryA,
    stage2TimeSec: rec.i2TimeSec,
    stage3Enabled: true,
    stage3CurrentPrimaryA: rec.i3PrimaryA,
    stage3TimeSec: rec.i3TimeSec,
    returnRatio: 0.85,
  };
  const fault: FaultConfig = { type: 'none', locationRatio: 0.3, faultResistanceOhm: 0 };
  const electrical = solveLineFault(params, 'max', fault, true);

  // 预生成 0.2s（10 个周波、200 采样点）的稳态正常负荷波形，进入实验台即可在录波仪看到实时三相正弦波
  const initWaveforms: ComtradeSample[] = [];
  const omega = 2 * Math.PI * 50;
  const sqrt2 = Math.SQRT2;
  const { a: Ia, b: Ib, c: Ic } = electrical.primaryCurrent;
  const { a: Ua, b: Ub, c: Uc } = electrical.primaryVoltageKv;
  for (let i = 0; i < 200; i++) {
    const ts = Number(((-0.2 + i * 0.001)).toFixed(4));
    initWaveforms.push({
      t: ts,
      ia: sqrt2 * Ia.mag * Math.sin(omega * ts + (Ia.deg * Math.PI) / 180),
      ib: sqrt2 * Ib.mag * Math.sin(omega * ts + (Ib.deg * Math.PI) / 180),
      ic: sqrt2 * Ic.mag * Math.sin(omega * ts + (Ic.deg * Math.PI) / 180),
      ua: sqrt2 * Ua.mag * Math.sin(omega * ts + (Ua.deg * Math.PI) / 180),
      ub: sqrt2 * Ub.mag * Math.sin(omega * ts + (Ub.deg * Math.PI) / 180),
      uc: sqrt2 * Uc.mag * Math.sin(omega * ts + (Uc.deg * Math.PI) / 180),
      stage1Trip: false,
      stage2Trip: false,
      stage3Trip: false,
      qfClosed: true,
    });
  }

  return {
    simTimeSec: 0,
    mode: 'max',
    params,
    settings,
    fault,
    qfClosed: true,
    springCharged: true,
    tripCoilEnergized: false,
    breakerOpeningTimerSec: null,
    relaysI: {
      s1: { a: false, b: false, c: false },
      s2: { a: false, b: false, c: false },
      s3: { a: false, b: false, c: false },
    },
    timers: { kt2Elapsed: 0, kt2Done: false, kt3Elapsed: 0, kt3Done: false },
    kaTrip: { s1: false, s2: false, s3: false },
    ksFlag: { s1: false, s2: false, s3: false },
    electrical,
    soe: [
      {
        id: soeCounter++,
        timeSec: 0,
        level: 'info',
        source: '系统',
        message: '10.5kV 线路 AB 投入运行，断路器 QF 处于合闸状态。',
      },
    ],
    waveforms: initWaveforms,
    faultTriggerTimeSec: null,
  };
}

function evalRelay(prev: boolean, currentA: number, pickupA: number, returnRatio: number): boolean {
  if (!prev && currentA >= pickupA) return true;
  if (prev && currentA <= pickupA * returnRatio) return false;
  return prev;
}

/**
 * 推进三段式电流保护仿真一步（默认 dt = 0.01s = 10ms，即半周波）
 */
export function stepThreeStage(state: ThreeStageState, dtSec = 0.01): ThreeStageState {
  const nextTime = Number((state.simTimeSec + dtSec).toFixed(4));
  const soe = [...state.soe];
  const pushSOE = (level: SOEEvent['level'], source: string, message: string) => {
    soe.unshift({ id: soeCounter++, timeSec: nextTime, level, source, message });
    if (soe.length > 80) soe.pop();
  };

  let qfClosed = state.qfClosed;
  let breakerOpeningTimerSec = state.breakerOpeningTimerSec;

  // 处理断路器固有分闸时间（40ms）
  if (qfClosed && breakerOpeningTimerSec !== null) {
    breakerOpeningTimerSec = Number((breakerOpeningTimerSec - dtSec).toFixed(4));
    if (breakerOpeningTimerSec <= 0) {
      qfClosed = false;
      breakerOpeningTimerSec = null;
      pushSOE('trip', '断路器 QF', '跳闸机构动作完成，断路器 QF 分闸，故障已切除！');
    }
  }

  // 求解当前电气量
  const electrical = solveLineFault(state.params, state.mode, state.fault, qfClosed);
  const { a: Ia, b: Ib, c: Ic } = electrical.primaryCurrent;
  const { settings } = state;

  // 评估 9 只电流继电器（每段 A/B/C 三相）
  const evalStage = (
    enabled: boolean,
    prev: { a: boolean; b: boolean; c: boolean },
    pickupA: number
  ) => {
    if (!enabled) return { a: false, b: false, c: false };
    return {
      a: evalRelay(prev.a, Ia.mag, pickupA, settings.returnRatio),
      b: evalRelay(prev.b, Ib.mag, pickupA, settings.returnRatio),
      c: evalRelay(prev.c, Ic.mag, pickupA, settings.returnRatio),
    };
  };

  const s1 = evalStage(settings.stage1Enabled, state.relaysI.s1, settings.stage1CurrentPrimaryA);
  const s2 = evalStage(settings.stage2Enabled, state.relaysI.s2, settings.stage2CurrentPrimaryA);
  const s3 = evalStage(settings.stage3Enabled, state.relaysI.s3, settings.stage3CurrentPrimaryA);

  const s1Any = s1.a || s1.b || s1.c;
  const s2Any = s2.a || s2.b || s2.c;
  const s3Any = s3.a || s3.b || s3.c;

  const prevS1Any = state.relaysI.s1.a || state.relaysI.s1.b || state.relaysI.s1.c;
  const prevS2Any = state.relaysI.s2.a || state.relaysI.s2.b || state.relaysI.s2.c;
  const prevS3Any = state.relaysI.s3.a || state.relaysI.s3.b || state.relaysI.s3.c;

  if (s1Any && !prevS1Any) {
    pushSOE('action', 'I段电流继电器', `速断启动（最大相电流 ${electrical.maxPrimaryCurrentA.toFixed(0)} A ≥ ${settings.stage1CurrentPrimaryA} A）`);
  }
  if (s2Any && !prevS2Any) {
    pushSOE('warn', 'II段电流继电器', `限时速断启动，KT-II 开始计时（整定 ${settings.stage2TimeSec.toFixed(2)} s）`);
  }
  if (s3Any && !prevS3Any) {
    pushSOE('warn', 'III段电流继电器', `定时限过流启动，KT-III 开始计时（整定 ${settings.stage3TimeSec.toFixed(2)} s）`);
  }

  // 时间继电器 KT-II 与 KT-III
  const kt2Elapsed = s2Any ? Math.min(settings.stage2TimeSec, Number((state.timers.kt2Elapsed + dtSec).toFixed(4))) : 0;
  const kt2Done = s2Any && kt2Elapsed >= settings.stage2TimeSec - 1e-6;

  const kt3Elapsed = s3Any ? Math.min(settings.stage3TimeSec, Number((state.timers.kt3Elapsed + dtSec).toFixed(4))) : 0;
  const kt3Done = s3Any && kt3Elapsed >= settings.stage3TimeSec - 1e-6;

  // 中间继电器出口（I 段瞬动，II/III 段经时间继电器）
  const kaTrip = {
    s1: s1Any,
    s2: kt2Done,
    s3: kt3Done,
  };

  if (kaTrip.s1 && !state.kaTrip.s1) pushSOE('trip', 'KA-I / KS-I', 'I 段电流速断保护出口跳闸，KS-I 掉牌！');
  if (kaTrip.s2 && !state.kaTrip.s2) pushSOE('trip', 'KA-II / KS-II', 'II 段限时电流速断延时到达，出口跳闸，KS-II 掉牌！');
  if (kaTrip.s3 && !state.kaTrip.s3) pushSOE('trip', 'KA-III / KS-III', 'III 段定时限过电流延时到达，出口跳闸，KS-III 掉牌！');

  // 信号继电器掉牌自保持
  const ksFlag = {
    s1: state.ksFlag.s1 || kaTrip.s1,
    s2: state.ksFlag.s2 || kaTrip.s2,
    s3: state.ksFlag.s3 || kaTrip.s3,
  };

  // 跳闸线圈激励：任一段出口且断路器尚在合闸位置
  const tripCoilEnergized = qfClosed && (kaTrip.s1 || kaTrip.s2 || kaTrip.s3);
  if (tripCoilEnergized && breakerOpeningTimerSec === null) {
    breakerOpeningTimerSec = 0.04; // 40ms 断路器固有分闸时间
  }

  // 合成当前 10ms 内的工频瞬时值采样点（每步 10 个点 = 1000Hz，20点/周波）用于故障录波
  const waveforms = [...state.waveforms];
  const samplesPerStep = 10;
  const subDt = dtSec / samplesPerStep;
  const omega = 2 * Math.PI * 50;
  const sqrt2 = Math.SQRT2;
  const { a: Ua, b: Ub, c: Uc } = electrical.primaryVoltageKv;

  for (let k = 0; k < samplesPerStep; k++) {
    const ts = state.simTimeSec + (k + 1) * subDt;
    waveforms.push({
      t: Number(ts.toFixed(4)),
      ia: sqrt2 * Ia.mag * Math.sin(omega * ts + (Ia.deg * Math.PI) / 180),
      ib: sqrt2 * Ib.mag * Math.sin(omega * ts + (Ib.deg * Math.PI) / 180),
      ic: sqrt2 * Ic.mag * Math.sin(omega * ts + (Ic.deg * Math.PI) / 180),
      ua: sqrt2 * Ua.mag * Math.sin(omega * ts + (Ua.deg * Math.PI) / 180),
      ub: sqrt2 * Ub.mag * Math.sin(omega * ts + (Ub.deg * Math.PI) / 180),
      uc: sqrt2 * Uc.mag * Math.sin(omega * ts + (Uc.deg * Math.PI) / 180),
      stage1Trip: kaTrip.s1,
      stage2Trip: kaTrip.s2,
      stage3Trip: kaTrip.s3,
      qfClosed,
    });
  }
  // 环形保留最近 1.6 秒（1600 采样点），兼顾 III 段 1.0s 延时完整录波
  const maxSamples = 1600;
  if (waveforms.length > maxSamples) {
    waveforms.splice(0, waveforms.length - maxSamples);
  }

  return {
    ...state,
    simTimeSec: nextTime,
    qfClosed,
    tripCoilEnergized,
    breakerOpeningTimerSec,
    relaysI: { s1, s2, s3 },
    timers: { kt2Elapsed, kt2Done, kt3Elapsed, kt3Done },
    kaTrip,
    ksFlag,
    electrical,
    soe,
    waveforms,
  };
}

/**
 * 注入故障或清除故障
 */
export function applyFaultAction(state: ThreeStageState, fault: FaultConfig): ThreeStageState {
  const electrical = solveLineFault(state.params, state.mode, fault, state.qfClosed);
  const soe = [...state.soe];
  const faultNameMap: Record<FaultConfig['type'], string> = {
    none: '故障清除，恢复正常',
    ABC: '三相短路 (ABC)',
    AB: 'AB 相间短路',
    BC: 'BC 相间短路',
    CA: 'CA 相间短路',
    AG: 'A 相接地短路 (AG)',
    ABG: 'AB 两相接地短路',
  };
  soe.unshift({
    id: soeCounter++,
    timeSec: state.simTimeSec,
    level: fault.type === 'none' ? 'info' : 'warn',
    source: '故障注入',
    message:
      fault.type === 'none'
        ? '已清除线路短路故障。'
        : `在 ${electrical.zoneLabel} 注入 ${faultNameMap[fault.type]}（Rf=${fault.faultResistanceOhm}Ω），最大短路电流 ${electrical.maxPrimaryCurrentA.toFixed(0)} A`,
  });
  return {
    ...state,
    fault,
    electrical,
    soe: soe.slice(0, 80),
    faultTriggerTimeSec: fault.type === 'none' ? state.faultTriggerTimeSec : state.simTimeSec,
  };
}

/** 手动合闸断路器 QF */
export function closeBreakerAction(state: ThreeStageState): ThreeStageState {
  if (state.qfClosed) return state;
  const electrical = solveLineFault(state.params, state.mode, state.fault, true);
  const soe = [
    {
      id: soeCounter++,
      timeSec: state.simTimeSec,
      level: 'info' as const,
      source: '操动机构',
      message: '手动合闸 QF-YC 励磁，断路器 QF 已合闸。',
    },
    ...state.soe,
  ].slice(0, 80);
  return {
    ...state,
    qfClosed: true,
    breakerOpeningTimerSec: null,
    electrical,
    soe,
  };
}

/** 信号复位（复归 KS-I/II/III 掉牌） */
export function resetSignalsAction(state: ThreeStageState): ThreeStageState {
  const soe = [
    {
      id: soeCounter++,
      timeSec: state.simTimeSec,
      level: 'info' as const,
      source: '信号复归',
      message: '已手动复归 KS-I / KS-II / KS-III 信号继电器掉牌。',
    },
    ...state.soe,
  ].slice(0, 80);
  return {
    ...state,
    ksFlag: { s1: false, s2: false, s3: false },
    soe,
  };
}
