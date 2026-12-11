/**
 * 220kV / 110kV / 11kV 三电压等级变电站一次主接线与微机保护综合联动内核
 * 对应原软件【微机保护 2】线路距离保护综合实验 与 【微机保护 4】变压器保护综合实验
 */

export type SubstationFaultId =
  | 'none'
  | 'trans_internal' // 主变 SFPZ7 内部匝间/绕组短路
  | 'trans_gas'      // 主变重瓦斯非电量故障
  | 'trans_inrush'   // 主变空载合闸励磁涌流（2次谐波 24%）
  | 'line_L3'        // 110kV 出线 L3 区内故障
  | 'line_L4'        // 110kV 出线 L4 区内故障
  | 'line_L5'        // 11kV 出线 L5 故障（对主变而言属于区外穿越性故障）
  | 'line_L6';       // 11kV 出线 L6 故障

export type SubstationFaultType = 'ABC' | 'BC' | 'AG';

export interface SubstationFaultParams {
  /** 故障类型：三相 / 两相 / 单相接地 */
  faultType: SubstationFaultType;
  /** 故障点距本侧母线距离比例 (%)，范围 10 ~ 95 */
  locationPct: number;
  /** 故障点过渡电阻 Rf (Ω 一次值)，范围 0 ~ 10 */
  rfOhm: number;
}

export const DEFAULT_SUBSTATION_FAULT_PARAMS: SubstationFaultParams = {
  faultType: 'ABC',
  locationPct: 50,
  rfOhm: 0,
};

export interface SubstationBreakers {
  /** 220kV 进线 1 */
  QF1: boolean;
  /** 220kV 母联 */
  QF2: boolean;
  /** 220kV 主变高压侧总开关 */
  QF8: boolean;
  /** 110kV 主变中压侧总开关 */
  QF9: boolean;
  /** 11kV 主变低压侧总开关 */
  QF10: boolean;
  /** 110kV 出线 L3 断路器 */
  QF3: boolean;
  /** 110kV 出线 L4 断路器 */
  QF4: boolean;
  /** 11kV 出线 L5 断路器 */
  QF5: boolean;
  /** 11kV 出线 L6 断路器 */
  QF6: boolean;
}

export interface SubstationStatus {
  bus220ILive: boolean;
  bus220Live: boolean;
  transLive: boolean;
  bus110Live: boolean;
  bus11Live: boolean;
  l3Live: boolean;
  l4Live: boolean;
  l5Live: boolean;
  l6Live: boolean;
  /** 一次侧故障等效电流 (kA) */
  faultCurrentKa: number;
  /** 主变差流 / 制动电流（归算二次值 A） */
  diffIdA: number;
  diffIrA: number;
  /** 110kV L3 线路保护测量阻抗 (Ω 二次) */
  l3ZmOhm: number;
}

export const INITIAL_SUBSTATION_BREAKERS: SubstationBreakers = {
  QF1: true,
  QF2: true,
  QF8: true,
  QF9: true,
  QF10: true,
  QF3: true,
  QF4: true,
  QF5: true,
  QF6: true,
};

/**
 * 依据当前断路器合分状态、故障位置与故障参数计算变电站各母线带电状态与关键二次测量量
 */
export function evaluateSubstation(
  b: SubstationBreakers,
  fault: SubstationFaultId,
  params: SubstationFaultParams = DEFAULT_SUBSTATION_FAULT_PARAMS
): SubstationStatus {
  const bus220ILive = b.QF1;
  // 220kV I 母经母联 QF2 向 II 母（主变段）供电
  const bus220Live = bus220ILive && b.QF2;
  const transLive = bus220Live && b.QF8;
  const bus110Live = transLive && b.QF9;
  const bus11Live = transLive && b.QF10;
  const l3Live = bus110Live && b.QF3;
  const l4Live = bus110Live && b.QF4;
  const l5Live = bus11Live && b.QF5;
  const l6Live = bus11Live && b.QF6;

  // 故障类型对短路电流幅值系数（ABC=1.0, BC=0.866, AG=0.78）
  const typeFactor = params.faultType === 'ABC' ? 1.0 : params.faultType === 'BC' ? 0.866 : 0.78;
  const locRatio = Math.min(0.95, Math.max(0.1, params.locationPct / 100));
  const rf = Math.max(0, params.rfOhm);
  // 过渡电阻对故障电流的衰减系数
  const rfAtten = 1 / (1 + rf * 0.08);

  let faultCurrentKa = 0.42;
  let diffIdA = 0.02;
  let diffIrA = 1.05;
  let l3ZmOhm = 48.5;

  if (fault === 'trans_internal' && transLive) {
    faultCurrentKa = Number((8.6 * typeFactor * rfAtten).toFixed(2));
    diffIdA = Number((4.8 * typeFactor * rfAtten).toFixed(2));
    diffIrA = Number((2.4 * typeFactor * rfAtten).toFixed(2));
  } else if (fault === 'trans_inrush' && transLive) {
    faultCurrentKa = 3.2;
    diffIdA = 2.9;
    diffIrA = 1.45;
  } else if (fault === 'line_L3' && l3Live) {
    // 线路全长等效二次阻抗按 2.90Ω（50% 处金属性短路为 1.45Ω，85% 处约 2.46Ω）
    const zLineSec = 2.9 * locRatio;
    const rad = (75 * Math.PI) / 180;
    const rSec = zLineSec * Math.cos(rad) + rf * 0.22; // 过渡电阻归算至二次侧
    const xSec = zLineSec * Math.sin(rad);
    l3ZmOhm = Number(Math.hypot(rSec, xSec).toFixed(2));
    faultCurrentKa = Number(((9.2 / (0.45 + locRatio * 1.1)) * typeFactor * rfAtten).toFixed(2));
    diffIdA = 0.25; // 区外穿越：主变差流极小，制动电流大
    diffIrA = Number((4.6 * typeFactor * rfAtten).toFixed(2));
  } else if (fault === 'line_L4' && l4Live) {
    faultCurrentKa = Number((5.9 * typeFactor * rfAtten).toFixed(2));
    diffIdA = 0.22;
    diffIrA = Number((4.3 * typeFactor * rfAtten).toFixed(2));
    l3ZmOhm = 32.0;
  } else if ((fault === 'line_L5' && l5Live) || (fault === 'line_L6' && l6Live)) {
    faultCurrentKa = Number((11.2 * typeFactor * rfAtten).toFixed(2));
    diffIdA = 0.3;
    diffIrA = Number((5.1 * typeFactor * rfAtten).toFixed(2));
  } else if (!bus220Live) {
    faultCurrentKa = 0;
    diffIdA = 0;
    diffIrA = 0;
  }

  return {
    bus220ILive,
    bus220Live,
    transLive,
    bus110Live,
    bus11Live,
    l3Live,
    l4Live,
    l5Live,
    l6Live,
    faultCurrentKa,
    diffIdA,
    diffIrA,
    l3ZmOhm,
  };
}
