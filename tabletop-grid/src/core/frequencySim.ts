/**
 * 电力系统频率稳定、摇摆方程与一次/二次调频实时积分内核
 * 核心方程：2H * (df/dt) / f0 = (P_mech - P_load) / S_base - D * (f - f0) / f0
 */

export interface FrequencyState {
  /** 当前系统频率 (Hz) */
  freqHz: number;
  /** 火电设定出力 (MW) */
  thermalSetMw: number;
  /** 水电/调峰设定出力 (MW) */
  hydroSetMw: number;
  /** 实际系统总负荷 (MW) */
  loadMw: number;
  /** 一次调频有差调速器是否投入 */
  primaryEnabled: boolean;
  /** 一次调频调差系数 R (%)，典型 4% ~ 5% */
  droopPct: number;
  /** 系统等效惯性时间常数 H (s) */
  inertiaH: number;
  /** 一次调频自动增发功率 (MW) */
  primaryDeltaMw: number;
  /** 历史频率波形缓存 (Hz) */
  history: number[];
}

export const INITIAL_FREQ_STATE: FrequencyState = {
  freqHz: 50.0,
  thermalSetMw: 100,
  hydroSetMw: 60,
  loadMw: 160,
  primaryEnabled: true,
  droopPct: 4.5,
  inertiaH: 4.0,
  primaryDeltaMw: 0,
  history: Array(80).fill(50.0),
};

/**
 * 推进频率仿真一步 (dt 秒，推荐 0.08s ~ 0.1s)
 */
export function stepFrequency(state: FrequencyState, dtSec: number): FrequencyState {
  const f0 = 50.0;
  const sBase = 200.0; // 系统额定总容量 200 MW
  const D = 1.6; // 负荷频率阻尼系数

  const dfPu = (state.freqHz - f0) / f0;
  // 一次调频有差调速器响应：ΔP = -(1/R) * Δf* * S_rated（限幅 ±35 MW）
  let primaryDelta = 0;
  if (state.primaryEnabled) {
    const rPu = Math.max(0.02, state.droopPct / 100);
    primaryDelta = Math.max(-35, Math.min(35, (-dfPu / rPu) * sBase * 0.55));
  }

  const pTotalGen = state.thermalSetMw + state.hydroSetMw + primaryDelta;
  const pImbalancePu = (pTotalGen - state.loadMw) / sBase - D * dfPu;

  // 摇摆方程积分
  const dfDtHz = (pImbalancePu / (2 * Math.max(1.0, state.inertiaH))) * f0;
  const nextFreq = Math.max(46.5, Math.min(52.5, state.freqHz + dfDtHz * dtSec));

  const nextHistory = [...state.history.slice(1), Number(nextFreq.toFixed(3))];
  return {
    ...state,
    freqHz: Number(nextFreq.toFixed(3)),
    primaryDeltaMw: Number(primaryDelta.toFixed(1)),
    history: nextHistory,
  };
}
