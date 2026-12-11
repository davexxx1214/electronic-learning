/**
 * 闭锁式方向纵联保护（4 母线 M1~M4 · 3 段 100km 线路 L1/L2/L3 · 6 套保护 P1~P6）仿真内核
 * 严格对齐原软件 audit_prin5_pilot_run.png 拓扑结构与高频通道发信/停信/收信时序
 */

export type PilotFaultLine = 'none' | 'L1' | 'L2' | 'L3';

export interface PilotConfig {
  /** 故障所在区段（L1: M1-M2, L2: M2-M3, L3: M3-M4） */
  faultLine: PilotFaultLine;
  /** 高频通道故障模式：normal=正常，rx_lost=收信中断（区外误动），tx_stuck=发信卡死（区内拒动） */
  channelFault: 'normal' | 'rx_lost' | 'tx_stuck';
}

export interface PilotProtectionUnit {
  id: number; // 1..6
  name: string;
  breaker: string;
  bus: 'M1' | 'M2' | 'M3' | 'M4';
  line: 'L1' | 'L2' | 'L3';
  /** 与之配对的对侧保护 ID */
  peerId: number;
  /** 本套保护参考正方向指向 */
  forwardLabel: string;
  /** 启动元件是否动作 */
  started: boolean;
  /** 方向元件判别 */
  direction: 'forward' | 'reverse' | 'none';
  /** 高频发信机 TX 是否正在发闭锁载波 */
  txSending: boolean;
  /** 高频收信机 RX 是否收到本段通道闭锁载波 */
  rxBlocking: boolean;
  /** 纵联高速跳闸出口 */
  tripped: boolean;
  tripTimeMs: number | null;
  /** 是否发生误动或拒动异常 */
  abnormal: 'none' | 'malop' | 'refuse';
  statusText: string;
}

export interface PilotTimelineStep {
  timeMs: number;
  event: string;
  level: 'info' | 'warn' | 'trip' | 'block';
}

export interface PilotEvalResult {
  protections: PilotProtectionUnit[];
  /** 三段线路各自的载波通道状态 */
  channels: {
    L1: boolean;
    L2: boolean;
    L3: boolean;
  };
  selectiveOk: boolean;
  conclusion: string;
  timeline: PilotTimelineStep[];
}

const UNIT_DEFS: {
  id: number;
  name: string;
  breaker: string;
  bus: 'M1' | 'M2' | 'M3' | 'M4';
  line: 'L1' | 'L2' | 'L3';
  peerId: number;
  forwardLabel: string;
  sideOfLine: 'left' | 'right';
}[] = [
  { id: 1, name: '保护 1', breaker: 'QF1', bus: 'M1', line: 'L1', peerId: 2, forwardLabel: 'M1 → L1 (右)', sideOfLine: 'left' },
  { id: 2, name: '保护 2', breaker: 'QF2', bus: 'M2', line: 'L1', peerId: 1, forwardLabel: 'M2 → L1 (左)', sideOfLine: 'right' },
  { id: 3, name: '保护 3', breaker: 'QF3', bus: 'M2', line: 'L2', peerId: 4, forwardLabel: 'M2 → L2 (右)', sideOfLine: 'left' },
  { id: 4, name: '保护 4', breaker: 'QF4', bus: 'M3', line: 'L2', peerId: 3, forwardLabel: 'M3 → L2 (左)', sideOfLine: 'right' },
  { id: 5, name: '保护 5', breaker: 'QF5', bus: 'M3', line: 'L3', peerId: 6, forwardLabel: 'M3 → L3 (右)', sideOfLine: 'left' },
  { id: 6, name: '保护 6', breaker: 'QF6', bus: 'M4', line: 'L3', peerId: 5, forwardLabel: 'M4 → L3 (左)', sideOfLine: 'right' },
];

const LINE_INDEX: Record<'L1' | 'L2' | 'L3', number> = { L1: 1, L2: 2, L3: 3 };

export function evaluatePilotBlocking(cfg: PilotConfig): PilotEvalResult {
  if (cfg.faultLine === 'none') {
    return {
      protections: UNIT_DEFS.map((u) => ({
        ...u,
        started: false,
        direction: 'none',
        txSending: false,
        rxBlocking: false,
        tripped: false,
        tripTimeMs: null,
        abnormal: 'none',
        statusText: '正常运行，高频发信机静默（平时不发信）',
      })),
      channels: { L1: false, L2: false, L3: false },
      selectiveOk: true,
      conclusion: '220kV 三段线路正常运行，各段高频通道平时不发信，等待故障启动。',
      timeline: [{ timeMs: 0, event: '系统正常负荷运行，保护 1~6 启动元件未动作，高频通道无载波。', level: 'info' }],
    };
  }

  const faultIdx = LINE_INDEX[cfg.faultLine];

  // 第一步：求每套保护的方向与发信状态
  const rawUnits = UNIT_DEFS.map((u) => {
    const myIdx = LINE_INDEX[u.line];
    let direction: 'forward' | 'reverse';
    if (myIdx === faultIdx) {
      // 故障就在本线路：两端保护均指向故障点 -> 正方向！
      direction = 'forward';
    } else if (myIdx < faultIdx) {
      // 故障在本线路右侧：左端保护(指向右)为正方向，右端保护(指向左)为反方向！
      direction = u.sideOfLine === 'left' ? 'forward' : 'reverse';
    } else {
      // 故障在本线路左侧：右端保护(指向左)为正方向，左端保护(指向右)为反方向！
      direction = u.sideOfLine === 'right' ? 'forward' : 'reverse';
    }

    let txSending = direction === 'reverse';
    // 发信卡死故障模拟：保护 3 (L2 左端) 或本故障线路左端发信机卡死常发闭锁波
    if (cfg.channelFault === 'tx_stuck' && u.line === cfg.faultLine && u.sideOfLine === 'left') {
      txSending = true;
    }

    return { ...u, direction, txSending };
  });

  // 第二步：合成每段线路独立的高频通道载波（L1/L2/L3 各自拥有高频阻波器隔离的独立通道）
  const calcChannel = (line: 'L1' | 'L2' | 'L3') => {
    const pair = rawUnits.filter((u) => u.line === line);
    const hasTx = pair.some((u) => u.txSending);
    // 收信中断故障模拟：对区外线路通道丢弃闭锁载波
    if (cfg.channelFault === 'rx_lost' && line !== cfg.faultLine) {
      return false;
    }
    return hasTx;
  };

  const channels = {
    L1: calcChannel('L1'),
    L2: calcChannel('L2'),
    L3: calcChannel('L3'),
  };

  // 第三步：判定 6 套保护纵联跳闸与选择性
  const protections: PilotProtectionUnit[] = rawUnits.map((u) => {
    const rxBlocking = channels[u.line];
    const tripped = u.direction === 'forward' && !rxBlocking;
    const isFaultLine = u.line === cfg.faultLine;
    let abnormal: PilotProtectionUnit['abnormal'] = 'none';
    if (isFaultLine && !tripped) abnormal = 'refuse';
    if (!isFaultLine && tripped) abnormal = 'malop';

    let statusText = '';
    if (abnormal === 'malop') {
      statusText = '高频通道断线未收到闭锁波 → 区外误跳闸！';
    } else if (abnormal === 'refuse') {
      statusText = '发信机卡死常发闭锁波 → 区内故障拒动！';
    } else if (tripped) {
      statusText = '区内双端正方向停信，无闭锁波 → 28ms 高速跳闸';
    } else if (u.direction === 'reverse') {
      statusText = '区外反方向故障 → 持续发送高频闭锁波，闭锁本段对侧';
    } else {
      statusText = '区外正方向但收到对侧高频闭锁波 → 可靠闭锁不误动';
    }

    return {
      ...u,
      started: true,
      rxBlocking,
      tripped,
      tripTimeMs: tripped ? 28 : null,
      abnormal,
      statusText,
    };
  });

  const malops = protections.filter((p) => p.abnormal === 'malop');
  const refuses = protections.filter((p) => p.abnormal === 'refuse');
  const selectiveOk = malops.length === 0 && refuses.length === 0;
  const faultPair = protections.filter((p) => p.line === cfg.faultLine).map((p) => p.name).join('与');

  const timeline: PilotTimelineStep[] = [
    { timeMs: 0, event: `线路 ${cfg.faultLine} 发生短路，全网保护 1~6 启动元件同时动作，各端先发高频信号。`, level: 'info' },
    {
      timeMs: 5,
      event: `方向判别完成：故障线路 ${cfg.faultLine} 两侧（${faultPair}）均为正方向并立即停信；相邻区外线路反方向端持续发信。`,
      level: 'warn',
    },
    {
      timeMs: 12,
      event:
        cfg.channelFault === 'rx_lost'
          ? '高频通道断线！区外线路发出的高频闭锁波丢失，正方向侧未能收到闭锁信号！'
          : cfg.channelFault === 'tx_stuck'
            ? `${cfg.faultLine} 发信机卡死常发载波，本段通道仍充满闭锁信号！`
            : `${cfg.faultLine} 通道载波消失（允许跳闸）；相邻区外线路通道充满高频闭锁载波。`,
      level: cfg.channelFault === 'normal' ? 'info' : 'block',
    },
    {
      timeMs: 28,
      event: selectiveOk
        ? `仅 ${faultPair} 28ms 纵联高速跳闸切除 ${cfg.faultLine} 故障，其余区外保护全部可靠闭锁！`
        : malops.length > 0
          ? `发生非选择性误动！${malops.map((m) => m.name).join('、')}在区外故障下误跳闸！`
          : `发生拒动！${refuses.map((r) => r.name).join('、')}因发信机卡死被误闭锁！`,
      level: selectiveOk ? 'trip' : 'block',
    },
  ];

  const conclusion = selectiveOk
    ? `选择性完全正确：${cfg.faultLine} 区内两侧（${faultPair}）停信并 28ms 全线速跳，其余区外段由高频闭锁波可靠闭锁！`
    : malops.length > 0
      ? `发生区外误动：因通道收信中断，${malops.map((m) => m.name).join('、')}失去高频闭锁信号而误跳闸！`
      : `发生区内拒动：因发信机卡死常发高频载波，${cfg.faultLine} 纵联保护被错误闭锁！`;

  return { protections, channels, selectiveOk, conclusion, timeline };
}
