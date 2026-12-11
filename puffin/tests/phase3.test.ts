import { describe, expect, it } from 'vitest';
import {
  createBlankDesignCircuit,
  createReferenceDesignCircuit,
  gradeThreeStageDesign,
} from '@/core/circuit/designGrader';
import { evaluatePilotBlocking } from '@/core/relay/pilotBlocking';
import {
  INITIAL_SUBSTATION_BREAKERS,
  evaluateSubstation,
} from '@/core/power/substationSim';
import { synthesizeFaultWaveforms } from '@/core/recorder/synthWaveform';

describe('三段式电流保护设计题网表自动评分引擎', () => {
  it('标准参考电路应拿到 100 分并通过考核', () => {
    const ref = createReferenceDesignCircuit();
    const report = gradeThreeStageDesign(ref.components, ref.wires, ref.settings);
    expect(report.totalScore).toBe(100);
    expect(report.passed).toBe(true);
    expect(report.shortCircuitError).toBe(false);
  });

  it('空白未连线电路不能通过；+KM 直接短接 -KM 应精准检出短路错误', () => {
    const blank = createBlankDesignCircuit();
    const rBlank = gradeThreeStageDesign(blank.components, blank.wires, blank.settings);
    expect(rBlank.passed).toBe(false);

    // 故意短接 +KM 到 -KM
    const shortReport = gradeThreeStageDesign(
      blank.components,
      [{ id: 'bad', fromId: 'bus_pos', fromPort: 'out', toId: 'bus_neg', toPort: 'in' }],
      blank.settings
    );
    expect(shortReport.shortCircuitError).toBe(true);
    expect(shortReport.passed).toBe(false);
  });
});

describe('闭锁式方向纵联保护高频通道引擎（4 母线 3 段线路 6 保护）', () => {
  it('L2 区内故障时仅保护 3/4 停信并 28ms 速跳，L1/L3 通道充满闭锁波可靠闭锁', () => {
    const res = evaluatePilotBlocking({ faultLine: 'L2', channelFault: 'normal' });
    expect(res.protections).toHaveLength(6);
    expect(res.channels.L2).toBe(false);
    expect(res.channels.L1).toBe(true);
    expect(res.channels.L3).toBe(true);

    const p3 = res.protections.find((p) => p.id === 3)!;
    const p4 = res.protections.find((p) => p.id === 4)!;
    const p1 = res.protections.find((p) => p.id === 1)!;
    expect(p3.tripped).toBe(true);
    expect(p4.tripped).toBe(true);
    expect(p1.tripped).toBe(false);
    expect(p1.rxBlocking).toBe(true);
    expect(res.selectiveOk).toBe(true);
  });

  it('通道收信断线导致区外保护误动，发信卡死导致区内故障拒动', () => {
    const rxLost = evaluatePilotBlocking({ faultLine: 'L2', channelFault: 'rx_lost' });
    expect(rxLost.selectiveOk).toBe(false);
    expect(rxLost.protections.some((p) => p.abnormal === 'malop')).toBe(true);

    const txStuck = evaluatePilotBlocking({ faultLine: 'L2', channelFault: 'tx_stuck' });
    expect(txStuck.selectiveOk).toBe(false);
    expect(txStuck.protections.some((p) => p.abnormal === 'refuse')).toBe(true);
  });
});

describe('220kV/110kV/11kV 变电站一二次综合联动内核', () => {
  it('L3 短路时主变处于区外穿越（低差流高制动），且故障位置/过渡电阻动态影响测量阻抗', () => {
    const st = evaluateSubstation(INITIAL_SUBSTATION_BREAKERS, 'line_L3');
    expect(st.l3ZmOhm).toBeLessThan(2.4);
    expect(st.diffIdA).toBeLessThan(0.5);
    expect(st.diffIrA).toBeGreaterThan(3.0);

    // 远端 90% + 过渡电阻 8Ω 时测量阻抗明显增大超出距离 I 段
    const farHighRf = evaluateSubstation(INITIAL_SUBSTATION_BREAKERS, 'line_L3', {
      faultType: 'BC',
      locationPct: 90,
      rfOhm: 8,
    });
    expect(farHighRf.l3ZmOhm).toBeGreaterThan(2.4);

    // 断开 220kV 母联 QF2 后主变与下级失电
    const openTie = evaluateSubstation({ ...INITIAL_SUBSTATION_BREAKERS, QF2: false }, 'line_L3');
    expect(openTie.bus220ILive).toBe(true);
    expect(openTie.bus220Live).toBe(false);
    expect(openTie.transLive).toBe(false);

    // 主变内部故障差流跃升
    const tr = evaluateSubstation(INITIAL_SUBSTATION_BREAKERS, 'trans_internal');
    expect(tr.diffIdA).toBeGreaterThan(4.0);
  });
});

describe('通用 1000Hz 故障录波波形合成器', () => {
  it('正确合成故障前、故障期及跳闸切除后的三相采样与开关量变位', () => {
    const rec = synthesizeFaultWaveforms({
      preCurrentA: 300,
      preVoltageKv: 63.5,
      faultI: {
        a: { mag: 4000, deg: -75 },
        b: { mag: 4000, deg: 165 },
        c: { mag: 4000, deg: 45 },
      },
      faultU: {
        a: { mag: 15, deg: 0 },
        b: { mag: 15, deg: -120 },
        c: { mag: 15, deg: 120 },
      },
      tripTimeSec: 0.05,
      tripStage: 1,
    });

    expect(rec.faultTriggerTimeSec).toBeCloseTo(0.06, 3);
    expect(rec.samples.length).toBeGreaterThan(180);
    // 故障前断路器合位，切除后断路器跳开且电流归零
    expect(rec.samples[10].qfClosed).toBe(true);
    const last = rec.samples[rec.samples.length - 1];
    expect(last.qfClosed).toBe(false);
    expect(last.ia).toBe(0);
    expect(rec.samples.some((s) => s.stage1Trip)).toBe(true);
  });
});
