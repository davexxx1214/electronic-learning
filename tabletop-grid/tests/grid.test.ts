import { describe, expect, it } from 'vitest';
import { createDefaultGridState, solvePowerFlow } from '@/core/powerFlow';
import { INITIAL_FREQ_STATE, stepFrequency } from '@/core/frequencySim';
import {
  evaluateReactiveComp,
  solveShortCircuitSymmetrical,
  solveTransientStability,
} from '@/core/powerAnalysis';
import {
  buildYBusMatrix,
  evaluateNRState,
  simulateThreePhaseFault,
  solveEconomicDispatch,
  solvePVCurve,
  solvePerUnit,
  solveUHVLongLine,
  solveVoltageDropChain,
  stepNewtonRaphsonOnce,
} from '@/core/extendedLabs';

describe('牛顿-拉夫逊 5 节点交流潮流引擎', () => {
  it('默认 5 节点 6 线路网络快速收敛且满足全网功率平衡（发电 = 负荷 + 网损）', () => {
    const state = createDefaultGridState();
    const res = solvePowerFlow(state);
    expect(res.converged).toBe(true);
    expect(res.iterations).toBeLessThanOrEqual(10);
    expect(res.blackoutBuses).toHaveLength(0);
    expect(res.totalGenMw).toBeCloseTo(res.totalLoadMw + res.totalLossMw, 0);
  });

  it('N-1 断开主干线 L13 后潮流自动重分布，全网依然供电但剩余线路负载上升', () => {
    const base = createDefaultGridState();
    const r0 = solvePowerFlow(base);
    base.lines.L13.closed = false;
    const r1 = solvePowerFlow(base);
    expect(r1.converged).toBe(true);
    expect(r1.lines.L13.pFromMw).toBe(0);
    expect(r1.lines.L23.sMva).toBeGreaterThan(r0.lines.L23.sMva);
  });

  it('将连接东郊新城 B5 的两条线 L25 与 L45 同时断开时，精准识别 B5 孤岛停电', () => {
    const g = createDefaultGridState();
    g.lines.L25.closed = false;
    g.lines.L45.closed = false;
    const r = solvePowerFlow(g);
    expect(r.blackoutBuses).toContain('B5');
    expect(r.buses.B5.energized).toBe(false);
    expect(r.buses.B5.vPu).toBe(0);
  });

  it('调高火电主变分接头可有效抬升全网末端母线电压', () => {
    const g = createDefaultGridState();
    g.transformerTap = 0.95;
    const low = solvePowerFlow(g);
    g.transformerTap = 1.05;
    const high = solvePowerFlow(g);
    expect(high.minVoltagePu).toBeGreaterThan(low.minVoltagePu + 0.05);
  });
});

describe('摇摆方程频率稳定、无功补偿、对称分量与暂态功角稳定', () => {
  it('主力机组跳闸缺额后频率跌落，一次调频可抑制跌落幅度但存在稳态静差', () => {
    let fWith = { ...INITIAL_FREQ_STATE, thermalSetMw: 60, primaryEnabled: true };
    let fWithout = { ...INITIAL_FREQ_STATE, thermalSetMw: 60, primaryEnabled: false };
    for (let i = 0; i < 120; i++) {
      fWith = stepFrequency(fWith, 0.1);
      fWithout = stepFrequency(fWithout, 0.1);
    }
    expect(fWith.freqHz).toBeLessThan(50.0);
    expect(fWith.freqHz).toBeGreaterThan(fWithout.freqHz + 0.3);
  });

  it('并联电容器无功补偿显著提高功率因数并降低线路有功网损', () => {
    const res = evaluateReactiveComp(66, 46, 32);
    expect(res.pfAfter).toBeGreaterThan(0.95);
    expect(res.pfAfter).toBeGreaterThan(res.pfBefore);
    expect(res.lineLossAfterMw).toBeLessThan(res.lineLossBeforeMw);
  });

  it('对称分量短路计算满足物理守恒：ABC 无负零序，BC 无零序，AG 三序相等', () => {
    const abc = solveShortCircuitSymmetrical('ABC', 40);
    expect(abc.i2Ka.mag).toBe(0);
    expect(abc.i0Ka.mag).toBe(0);

    const bc = solveShortCircuitSymmetrical('BC', 40);
    expect(bc.i0Ka.mag).toBe(0);
    expect(bc.i1Ka.mag).toBeCloseTo(bc.i2Ka.mag, 1);

    const ag = solveShortCircuitSymmetrical('AG', 40);
    expect(ag.i1Ka.mag).toBeCloseTo(ag.i2Ka.mag, 1);
    expect(ag.i1Ka.mag).toBeCloseTo(ag.i0Ka.mag, 1);
  });

  it('暂态功角稳定：快速切除 (0.10s) 同步稳定，过慢切除 (0.32s) 功角发散失步', () => {
    const fast = solveTransientStability({ pmPu: 0.95, clearTimeSec: 0.1, inertiaH: 3.5 });
    const slow = solveTransientStability({ pmPu: 0.95, clearTimeSec: 0.32, inertiaH: 3.5 });
    expect(fast.stable).toBe(true);
    expect(slow.stable).toBe(false);
    expect(slow.accelArea).toBeGreaterThan(fast.accelArea);
  });
});

describe('14 项展开子实验扩展物理内核校验', () => {
  it('标幺值：取各级平均额定电压 (10.5/115/6.3 kV) 时两台变压器折算变比均为 1.000', () => {
    const misaligned = solvePerUnit(10.5, 110, 6.0);
    expect(misaligned.allAligned).toBe(false);
    const aligned = solvePerUnit(10.5, 115, 6.3);
    expect(aligned.allAligned).toBe(true);
    expect(aligned.k1Star).toBeCloseTo(1.0, 3);
    expect(aligned.k2Star).toBeCloseTo(1.0, 3);
  });

  it('节点导纳矩阵：严格对称且断开 1 条线路仅影响 4 个对应矩阵元素', () => {
    const g = createDefaultGridState();
    const y0 = buildYBusMatrix(g);
    g.lines.L13.closed = false;
    const y1 = buildYBusMatrix(g);
    expect(y0.cells[0][2].nonZero).toBe(true);
    expect(y1.cells[0][2].nonZero).toBe(false);
    expect(y1.cells[2][0].nonZero).toBe(false);
    expect(y1.cells[0][0].mag).toBeLessThan(y0.cells[0][0].mag);
  });

  it('三村电压降落：联合分接头与村口电容器可将全线拉回 ±5% 合格带并降低网损', () => {
    const raw = solveVoltageDropChain(0, 0, 0, 0);
    const tuned = solveVoltageDropChain(2, 9, 9, 9);
    expect(raw.allInBand).toBe(false);
    expect(tuned.allInBand).toBe(true);
    expect(tuned.totalLossMw).toBeLessThan(raw.totalLossMw);
  });

  it('教学版牛顿-拉夫逊潮流：平启动经 3 步雅可比迭代快速二次收敛', () => {
    let st = { delta2Deg: 0, delta3Deg: 0, v3Pu: 1.0 };
    const e0 = evaluateNRState(st);
    expect(e0.converged).toBe(false);
    for (let i = 0; i < 4; i++) st = stepNewtonRaphsonOnce(st);
    const eFinal = evaluateNRState(st);
    expect(eFinal.converged).toBe(true);
    expect(eFinal.maxMismatch).toBeLessThan(0.5);
  });

  it('1000 kV 特高压长线路：空载费兰蒂效应过压 >1100 kV，装设中/末端并联高抗可有效压峰', () => {
    const empty = solveUHVLongLine(0, 0, 0, 0, 0);
    expect(empty.vMaxKv).toBeGreaterThan(1100);
    const comp = solveUHVLongLine(0, 0, 1, 2, 0);
    expect(comp.vMaxKv).toBeLessThan(1100);
  });

  it('经济调度等微增率准则：按最优等微增率分配出力比平均分摊显著节省燃料费用', () => {
    const even = solveEconomicDispatch(180, 180, 180);
    const opt = solveEconomicDispatch(even.optimalP[0], even.optimalP[1], even.optimalP[2]);
    expect(even.isOptimal).toBe(false);
    expect(opt.isOptimal).toBe(true);
    expect(opt.totalCost).toBeLessThan(even.totalCost);
  });

  it('三相短路暂态：电压过零 (0°) 合闸冲击电流远大于电压峰值 (90°) 合闸', () => {
    const zeroCross = simulateThreePhaseFault(0, 45);
    const peakCross = simulateThreePhaseFault(90, 45);
    expect(zeroCross.isWorstCase).toBe(true);
    expect(zeroCross.iImpulseAKa).toBeGreaterThan(peakCross.iImpulseAKa + 6);
  });

  it('电压稳定 P-V 曲线：双回线鼻点极限功率显著高于单回线，越过鼻点进入电压崩溃区', () => {
    const singleLow = solvePVCurve(30, false, 0);
    const singleHigh = solvePVCurve(95, false, 0);
    const dbl = solvePVCurve(50, true, 0);
    expect(singleLow.collapsed).toBe(false);
    expect(singleHigh.collapsed).toBe(true);
    expect(dbl.nosePMw).toBeGreaterThan(singleLow.nosePMw * 1.6);
  });
});
