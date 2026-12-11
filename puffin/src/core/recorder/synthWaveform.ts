/**
 * 通用 1000Hz 故障录波波形合成器（供所有原理实验与微机综合实验复用 FaultRecorder）
 */

import { ComtradeSample } from '@/core/relay/threeStageProtection';

export interface SynthWaveformInput {
  /** 故障前正常三相电流有效值 (A) */
  preCurrentA: number;
  /** 故障期间三相电流幅值与相位 (A / 度) */
  faultI: {
    a: { mag: number; deg: number };
    b: { mag: number; deg: number };
    c: { mag: number; deg: number };
  };
  /** 故障期间母线三相相电压幅值与相位 (kV / 度) */
  faultU: {
    a: { mag: number; deg: number };
    b: { mag: number; deg: number };
    c: { mag: number; deg: number };
  };
  /** 故障前正常相电压有效值 (kV) */
  preVoltageKv: number;
  /** 保护动作切除时刻 (s，相对故障发生 t=0；null 表示未跳闸持续故障) */
  tripTimeSec: number | null;
  /** 动作段标志（用于在数字通道高亮） */
  tripStage?: 1 | 2 | 3 | null;
}

/**
 * 合成故障前 0.06s（3 周波）+ 故障期间 + 切除后 0.08s（4 周波）的 1000Hz 瞬时采样波形
 */
export function synthesizeFaultWaveforms(cfg: SynthWaveformInput): {
  samples: ComtradeSample[];
  faultTriggerTimeSec: number;
} {
  const preSec = 0.06;
  const faultDur = cfg.tripTimeSec !== null ? Math.min(1.2, Math.max(0.03, cfg.tripTimeSec)) : 0.24;
  const postSec = cfg.tripTimeSec !== null ? 0.08 : 0.0;
  const totalSec = preSec + faultDur + postSec;
  const dt = 0.001; // 1000Hz = 20点/周波
  const n = Math.max(100, Math.round(totalSec / dt));

  const omega = 2 * Math.PI * 50;
  const sqrt2 = Math.SQRT2;
  const samples: ComtradeSample[] = [];

  for (let i = 0; i <= n; i++) {
    const t = Number((i * dt).toFixed(4));
    const isPre = t < preSec;
    const isPost = cfg.tripTimeSec !== null && t >= preSec + faultDur;
    const isFault = !isPre && !isPost;

    let ia = 0;
    let ib = 0;
    let ic = 0;
    let ua = 0;
    let ub = 0;
    let uc = 0;

    if (isPre) {
      ia = sqrt2 * cfg.preCurrentA * Math.sin(omega * t - (25 * Math.PI) / 180);
      ib = sqrt2 * cfg.preCurrentA * Math.sin(omega * t - (145 * Math.PI) / 180);
      ic = sqrt2 * cfg.preCurrentA * Math.sin(omega * t + (95 * Math.PI) / 180);
      ua = sqrt2 * cfg.preVoltageKv * Math.sin(omega * t);
      ub = sqrt2 * cfg.preVoltageKv * Math.sin(omega * t - (120 * Math.PI) / 180);
      uc = sqrt2 * cfg.preVoltageKv * Math.sin(omega * t + (120 * Math.PI) / 180);
    } else if (isFault) {
      // 加入轻微衰减直流非周期分量，更贴近真实短路录波
      const tau = 0.035;
      const dcDecay = Math.exp(-(t - preSec) / tau);
      ia =
        sqrt2 * cfg.faultI.a.mag * Math.sin(omega * t + (cfg.faultI.a.deg * Math.PI) / 180) +
        0.35 * cfg.faultI.a.mag * dcDecay;
      ib =
        sqrt2 * cfg.faultI.b.mag * Math.sin(omega * t + (cfg.faultI.b.deg * Math.PI) / 180) -
        0.2 * cfg.faultI.b.mag * dcDecay;
      ic =
        sqrt2 * cfg.faultI.c.mag * Math.sin(omega * t + (cfg.faultI.c.deg * Math.PI) / 180) -
        0.15 * cfg.faultI.c.mag * dcDecay;
      ua = sqrt2 * cfg.faultU.a.mag * Math.sin(omega * t + (cfg.faultU.a.deg * Math.PI) / 180);
      ub = sqrt2 * cfg.faultU.b.mag * Math.sin(omega * t + (cfg.faultU.b.deg * Math.PI) / 180);
      uc = sqrt2 * cfg.faultU.c.mag * Math.sin(omega * t + (cfg.faultU.c.deg * Math.PI) / 180);
    } else {
      // 故障已切除，电流归零，母线电压恢复正常
      ua = sqrt2 * cfg.preVoltageKv * Math.sin(omega * t);
      ub = sqrt2 * cfg.preVoltageKv * Math.sin(omega * t - (120 * Math.PI) / 180);
      uc = sqrt2 * cfg.preVoltageKv * Math.sin(omega * t + (120 * Math.PI) / 180);
    }

    const tripPulse =
      cfg.tripTimeSec !== null && t >= preSec + faultDur - 0.025 && t <= preSec + faultDur + 0.02;

    samples.push({
      t,
      ia,
      ib,
      ic,
      ua,
      ub,
      uc,
      stage1Trip: tripPulse && cfg.tripStage === 1,
      stage2Trip: tripPulse && cfg.tripStage === 2,
      stage3Trip: tripPulse && cfg.tripStage === 3,
      qfClosed: !isPost,
    });
  }

  return { samples, faultTriggerTimeSec: preSec };
}
