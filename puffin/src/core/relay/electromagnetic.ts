/**
 * 三种经典电磁型继电器物理模型（DL-11 电流继电器、DS-21 时间继电器、DXM-2A 信号继电器）
 * 严格体现串联/并联倍程、磁滞返回系数、延时机构与机械掉牌自保持特性
 */

export type CoilConnection = 'series' | 'parallel';

export interface DL11Params {
  /** 刻度盘整定值 (A，按串联基准 2.0 ~ 5.0A) */
  dialSettingA: number;
  /** 线圈连接方式：series=串联(1倍量程), parallel=并联(2倍量程) */
  connection: CoilConnection;
  /** 返回系数 Kr = Ire / Iop（标准电磁电流继电器约 0.85~0.88） */
  returnRatio: number;
}

export interface DL11State {
  /** 实际动作电流阈值 (A) */
  pickupCurrentA: number;
  /** 实际返回电流阈值 (A) */
  dropoutCurrentA: number;
  /** 当前流过电流 (A) */
  appliedCurrentA: number;
  /** 常开触点是否闭合（继电器是否动作） */
  energized: boolean;
  /** 衔铁偏转角度 (0~1，用于 SVG 动态动画) */
  armaturePos: number;
}

export function stepDL11(
  params: DL11Params,
  prevEnergized: boolean,
  appliedCurrentA: number,
  switchClosed: boolean
): DL11State {
  const mult = params.connection === 'parallel' ? 2 : 1;
  const pickupCurrentA = Number((params.dialSettingA * mult).toFixed(3));
  const dropoutCurrentA = Number((pickupCurrentA * params.returnRatio).toFixed(3));
  const current = switchClosed ? Math.max(0, appliedCurrentA) : 0;

  let energized = prevEnergized;
  if (!prevEnergized && current >= pickupCurrentA) {
    energized = true;
  } else if (prevEnergized && current <= dropoutCurrentA) {
    energized = false;
  }

  const armaturePos = energized
    ? 1
    : Math.min(0.35, (current / Math.max(0.01, pickupCurrentA)) * 0.35);

  return {
    pickupCurrentA,
    dropoutCurrentA,
    appliedCurrentA: current,
    energized,
    armaturePos,
  };
}

export interface DS21Params {
  /** 额定直流电压 (V)，通常 220V */
  ratedVoltageV: number;
  /** 延时整定值 (s)，0.5 ~ 5.0s */
  timeSettingSec: number;
  /** 动作电压比例（国标要求 <= 0.70 Un，模型取 0.65 Un） */
  pickupRatio: number;
  /** 返回电压比例（国标要求 >= 0.05 Un，模型取 0.12 Un） */
  dropoutRatio: number;
}

export interface DS21State {
  pickupVoltageV: number;
  dropoutVoltageV: number;
  appliedVoltageV: number;
  /** 电磁铁是否励磁吸合 */
  coilPickedUp: boolean;
  /** 瞬动触点状态 */
  instantContactClosed: boolean;
  /** 延时动合触点状态 */
  delayedContactClosed: boolean;
  /** 当前已走时 (s) */
  elapsedSec: number;
  /** 钟表机构走时进度 0~1 */
  progress: number;
}

export function stepDS21(
  params: DS21Params,
  prev: { coilPickedUp: boolean; elapsedSec: number },
  appliedVoltageV: number,
  switchClosed: boolean,
  dtSec: number
): DS21State {
  const pickupVoltageV = Number((params.ratedVoltageV * params.pickupRatio).toFixed(1));
  const dropoutVoltageV = Number((params.ratedVoltageV * params.dropoutRatio).toFixed(1));
  const v = switchClosed ? Math.max(0, appliedVoltageV) : 0;

  let coilPickedUp = prev.coilPickedUp;
  if (!prev.coilPickedUp && v >= pickupVoltageV) {
    coilPickedUp = true;
  } else if (prev.coilPickedUp && v <= dropoutVoltageV) {
    coilPickedUp = false;
  }

  let elapsedSec = coilPickedUp ? Math.min(params.timeSettingSec, prev.elapsedSec + dtSec) : 0;
  const delayedContactClosed = coilPickedUp && elapsedSec >= params.timeSettingSec - 1e-6;
  const progress = params.timeSettingSec > 0 ? Math.min(1, elapsedSec / params.timeSettingSec) : 0;

  return {
    pickupVoltageV,
    dropoutVoltageV,
    appliedVoltageV: v,
    coilPickedUp,
    instantContactClosed: coilPickedUp,
    delayedContactClosed,
    elapsedSec: Number(elapsedSec.toFixed(3)),
    progress,
  };
}

export interface DXM2AParams {
  /** 类型：current（电流型 0.05A）或 voltage（电压型 220V） */
  kind: 'current' | 'voltage';
  /** 额定动作参数 */
  ratedValue: number;
  /** 实际动作系数（电流型约 0.85~0.90 In，电压型约 0.65 Un） */
  pickupFactor: number;
}

export interface DXM2AState {
  pickupThreshold: number;
  appliedValue: number;
  /** 线圈当前是否受激 */
  coilEnergized: boolean;
  /** 信号牌是否掉牌（机械自保持，撤除激励不复归，需手动复归） */
  flagDropped: boolean;
  /** 信号触点是否闭合 */
  signalContactClosed: boolean;
}

export function stepDXM2A(
  params: DXM2AParams,
  prevFlagDropped: boolean,
  appliedValue: number,
  switchClosed: boolean,
  manualReset: boolean
): DXM2AState {
  const pickupThreshold = Number((params.ratedValue * params.pickupFactor).toFixed(4));
  const val = switchClosed ? Math.max(0, appliedValue) : 0;
  const coilEnergized = val >= pickupThreshold;

  let flagDropped = prevFlagDropped;
  if (manualReset && !coilEnergized) {
    flagDropped = false;
  }
  if (coilEnergized) {
    flagDropped = true;
  }

  return {
    pickupThreshold,
    appliedValue: val,
    coilEnergized,
    flagDropped,
    signalContactClosed: flagDropped,
  };
}
