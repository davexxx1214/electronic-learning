import { describe, expect, it } from 'vitest';
import { C, cAbs, solveComplexLinearSystem } from '@/core/math/complex';
import {
  DEFAULT_THREE_STAGE_PARAMS,
  calcRecommendedSettings,
  computeAlongLineCurve,
  solveLineFault,
} from '@/core/power/faultSolver';
import { stepDL11, stepDS21, stepDXM2A } from '@/core/relay/electromagnetic';
import {
  applyFaultAction,
  closeBreakerAction,
  createInitialThreeStageState,
  resetSignalsAction,
  stepThreeStage,
} from '@/core/relay/threeStageProtection';

describe('复数线性代数运算', () => {
  it('能准确求解 2×2 复数方程组', () => {
    // (1+j)*x1 + 2*x2 = 3+j
    // 2*x1 + (1-j)*x2 = 3-j  => 解应为 x1=1, x2=1
    const x = solveComplexLinearSystem(
      [
        [C(1, 1), C(2, 0)],
        [C(2, 0), C(1, -1)],
      ],
      [C(3, 1), C(3, -1)]
    );
    expect(x[0].re).toBeCloseTo(1, 6);
    expect(x[0].im).toBeCloseTo(0, 6);
    expect(x[1].re).toBeCloseTo(1, 6);
    expect(x[1].im).toBeCloseTo(0, 6);
  });
});

describe('电力系统对称分量法短路求解器', () => {
  it('最大方式三相短路电流与经典理论公式吻合，且两相短路约为三相短路的 √3/2 倍', () => {
    const p = DEFAULT_THREE_STAGE_PARAMS;
    const f3 = solveLineFault(p, 'max', { type: 'ABC', locationRatio: 1.0, faultResistanceOhm: 0 }, true);
    const f2 = solveLineFault(p, 'max', { type: 'BC', locationRatio: 1.0, faultResistanceOhm: 0 }, true);

    // 理论值: E_phase = 10500/sqrt(3) ≈ 6062.18V, |Z1| = |(0.025+0.8) + j(0.5+4.0)| ≈ 4.575Ω => I ≈ 1325A
    expect(f3.maxPrimaryCurrentA).toBeGreaterThan(1300);
    expect(f3.maxPrimaryCurrentA).toBeLessThan(1350);

    // 两相短路电流 = (√3 / 2) * 三相短路电流
    const ratio = f2.maxPrimaryCurrentA / f3.maxPrimaryCurrentA;
    expect(ratio).toBeCloseTo(Math.sqrt(3) / 2, 3);
    // BC 短路时健全相 A 电流为 0
    expect(f2.primaryCurrent.a.mag).toBeCloseTo(0, 3);
  });

  it('单相接地故障应产生非零零序电流，且断路器分闸后电流归零', () => {
    const p = DEFAULT_THREE_STAGE_PARAMS;
    const fg = solveLineFault(p, 'min', { type: 'AG', locationRatio: 0.5, faultResistanceOhm: 0 }, true);
    expect(fg.seqCurrentA.i0).toBeGreaterThan(300);
    expect(fg.primaryCurrent.a.mag).toBeCloseTo(3 * fg.seqCurrentA.i0, 1);

    const opened = solveLineFault(p, 'max', { type: 'ABC', locationRatio: 0.2, faultResistanceOhm: 0 }, false);
    expect(opened.maxPrimaryCurrentA).toBe(0);
  });

  it('沿线短路电流曲线单调递减且推荐定值满足 I > II > III > Iload', () => {
    const p = DEFAULT_THREE_STAGE_PARAMS;
    const curve = computeAlongLineCurve(p, 20);
    expect(curve[0].ik3MaxA).toBeGreaterThan(curve[curve.length - 1].ik3MaxA);

    const rec = calcRecommendedSettings(p);
    expect(rec.i1PrimaryA).toBeGreaterThan(rec.i2PrimaryA);
    expect(rec.i2PrimaryA).toBeGreaterThan(rec.i3PrimaryA);
    expect(rec.i3PrimaryA).toBeGreaterThan(rec.iloadMaxA);
    expect(rec.i2Sensitivity).toBeGreaterThanOrEqual(1.3);
  });
});

describe('电磁型继电器物理模型', () => {
  it('DL-11 线圈并联使动作电流翻倍，且具有返回系数磁滞特性', () => {
    const series = stepDL11({ dialSettingA: 3, connection: 'series', returnRatio: 0.85 }, false, 3.0, true);
    expect(series.pickupCurrentA).toBe(3);
    expect(series.energized).toBe(true);

    // 降至 2.7A（> 2.55A）仍保持吸合
    const hold = stepDL11({ dialSettingA: 3, connection: 'series', returnRatio: 0.85 }, true, 2.7, true);
    expect(hold.energized).toBe(true);

    // 降至 2.5A（<= 2.55A）返回断开
    const drop = stepDL11({ dialSettingA: 3, connection: 'series', returnRatio: 0.85 }, true, 2.5, true);
    expect(drop.energized).toBe(false);

    // 并联量程翻倍至 6A
    const parallel = stepDL11({ dialSettingA: 3, connection: 'parallel', returnRatio: 0.85 }, false, 5.5, true);
    expect(parallel.pickupCurrentA).toBe(6);
    expect(parallel.energized).toBe(false);
  });

  it('DS-21 达到整定延时后闭合延时触点，断电即复位', () => {
    const params = { ratedVoltageV: 220, timeSettingSec: 1.0, pickupRatio: 0.65, dropoutRatio: 0.12 };
    let st = stepDS21(params, { coilPickedUp: false, elapsedSec: 0 }, 220, true, 0.5);
    expect(st.instantContactClosed).toBe(true);
    expect(st.delayedContactClosed).toBe(false);

    st = stepDS21(params, st, 220, true, 0.5);
    expect(st.delayedContactClosed).toBe(true);

    // 断电复位
    st = stepDS21(params, st, 220, false, 0.1);
    expect(st.delayedContactClosed).toBe(false);
    expect(st.elapsedSec).toBe(0);
  });

  it('DXM-2A 掉牌后撤去激励保持自锁，必须手动复归', () => {
    const params = { kind: 'current' as const, ratedValue: 0.05, pickupFactor: 0.86 };
    let st = stepDXM2A(params, false, 0.05, true, false);
    expect(st.flagDropped).toBe(true);

    // 断开开关撤去电流，依然保持掉牌
    st = stepDXM2A(params, st.flagDropped, 0, false, false);
    expect(st.flagDropped).toBe(true);
    expect(st.signalContactClosed).toBe(true);

    // 手动复归后复位
    st = stepDXM2A(params, st.flagDropped, 0, false, true);
    expect(st.flagDropped).toBe(false);
  });
});

describe('三段式电流保护状态机闭环', () => {
  it('线路首端三相短路触发 I 段瞬时跳闸并掉牌 KS-I', () => {
    let st = createInitialThreeStageState();
    st = applyFaultAction(st, { type: 'ABC', locationRatio: 0.15, faultResistanceOhm: 0 });
    // 推进 60ms（10ms 检测出口 + 40ms 断路器分闸）
    for (let i = 0; i < 6; i++) {
      st = stepThreeStage(st, 0.01);
    }
    expect(st.ksFlag.s1).toBe(true);
    expect(st.qfClosed).toBe(false);
    expect(st.waveforms.length).toBe(260);
  });

  it('线路末端两相短路不触发 I 段，经 II 段 0.5s 延时后准确跳闸并掉牌 KS-II', () => {
    let st = createInitialThreeStageState();
    st = applyFaultAction(st, { type: 'BC', locationRatio: 0.95, faultResistanceOhm: 0 });
    // 推进 0.30s 时不应跳闸，但 KT-II 正在计时
    for (let i = 0; i < 30; i++) {
      st = stepThreeStage(st, 0.01);
    }
    expect(st.ksFlag.s1).toBe(false);
    expect(st.qfClosed).toBe(true);
    expect(st.timers.kt2Elapsed).toBeCloseTo(0.3, 2);

    // 再推进 0.30s（总计 0.60s > 0.50s + 0.04s 断路器分闸），应由 II 段切除
    for (let i = 0; i < 30; i++) {
      st = stepThreeStage(st, 0.01);
    }
    expect(st.ksFlag.s2).toBe(true);
    expect(st.qfClosed).toBe(false);

    // 清除故障、合闸与复位信号
    st = applyFaultAction(st, { type: 'none', locationRatio: 0.95, faultResistanceOhm: 0 });
    st = closeBreakerAction(st);
    st = resetSignalsAction(st);
    expect(st.qfClosed).toBe(true);
    expect(st.ksFlag.s2).toBe(false);
  });
});

// 验证复数幅值辅助导出
describe('辅助验证', () => {
  it('cAbs 精度正常', () => {
    expect(cAbs(C(3, 4))).toBe(5);
  });
});
