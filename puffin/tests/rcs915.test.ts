import { describe, expect, it } from 'vitest';
import {
  DEFAULT_RCS915_INPUT,
  DEFAULT_RCS915_SETTINGS,
  DEFAULT_RCS915_STRAPS,
  RCS915SignalInput,
  evaluateRCS915,
} from '@/core/micro-protect/rcs915';

function makeInput(): RCS915SignalInput {
  return {
    ...DEFAULT_RCS915_INPUT,
    branches: DEFAULT_RCS915_INPUT.branches.map((b) => ({ ...b })),
    bus1Volt: { ...DEFAULT_RCS915_INPUT.bus1Volt },
    bus2Volt: { ...DEFAULT_RCS915_INPUT.bus2Volt },
  };
}

describe('南瑞 RCS-915AB 微机母线保护核心算法（对齐说明书 7.4 整组试验）', () => {
  it('区外大电流穿越时大差与 I/II 母小差均为 0，可靠制动不误动', () => {
    const sig = makeInput();
    sig.branches[0].currentA = 5.0;
    sig.branches[0].angleDeg = 0;
    sig.branches[1].currentA = 5.0;
    sig.branches[1].angleDeg = 180;
    sig.tieCurrentA = 5.0;
    sig.tieAngleDeg = 180;
    sig.bus1Volt.uPhaseV = 25;
    sig.bus2Volt.uPhaseV = 25;

    const res = evaluateRCS915(sig, DEFAULT_RCS915_SETTINGS, DEFAULT_RCS915_STRAPS);
    expect(res.bigDiff.idA).toBeCloseTo(0, 3);
    expect(res.bus1Diff.idA).toBeCloseTo(0, 3);
    expect(res.bus2Diff.idA).toBeCloseTo(0, 3);
    expect(res.anyTrip).toBe(false);
  });

  it('I 母 / II 母区内短路能够精准选母：仅跳故障母线与母联，非故障母线保持供电', () => {
    // I 母区内短路：BR1=4A∠0°, BR2=4A∠0°, 母联=4A∠0°
    const b1 = makeInput();
    b1.branches[0].currentA = 4.0;
    b1.branches[0].angleDeg = 0;
    b1.branches[1].currentA = 4.0;
    b1.branches[1].angleDeg = 0;
    b1.tieCurrentA = 4.0;
    b1.tieAngleDeg = 0;
    b1.bus1Volt.uPhaseV = 22;
    b1.bus2Volt.uPhaseV = 26;

    const r1 = evaluateRCS915(b1, DEFAULT_RCS915_SETTINGS, DEFAULT_RCS915_STRAPS);
    expect(r1.bigDiff.idA).toBeCloseTo(8.0, 2);
    expect(r1.bus1Diff.idA).toBeCloseTo(8.0, 2);
    expect(r1.bus2Diff.idA).toBeCloseTo(0, 2);
    expect(r1.finalTripBus1).toBe(true);
    expect(r1.finalTripBus2).toBe(false);
    expect(r1.finalTripTie).toBe(true);

    // II 母区内短路：母联反相 180°
    const b2 = makeInput();
    b2.branches[0].currentA = 4.0;
    b2.branches[0].angleDeg = 0;
    b2.branches[1].currentA = 4.0;
    b2.branches[1].angleDeg = 0;
    b2.tieCurrentA = 4.0;
    b2.tieAngleDeg = 180;
    b2.bus1Volt.uPhaseV = 26;
    b2.bus2Volt.uPhaseV = 22;

    const r2 = evaluateRCS915(b2, DEFAULT_RCS915_SETTINGS, DEFAULT_RCS915_STRAPS);
    expect(r2.bus1Diff.idA).toBeCloseTo(0, 2);
    expect(r2.bus2Diff.idA).toBeCloseTo(8.0, 2);
    expect(r2.finalTripBus1).toBe(false);
    expect(r2.finalTripBus2).toBe(true);
    expect(r2.finalTripTie).toBe(true);
  });

  it('刀闸双跨自动识别为单母互联同时切除双母；母联分列运行大差自动切换至低制动系数 KL', () => {
    const cross = makeInput();
    cross.branches[0].isolator = 'both';
    cross.branches[0].currentA = 3.0;
    cross.branches[1].currentA = 3.0;
    cross.branches[1].angleDeg = 0;
    cross.tieCurrentA = 1.0;
    cross.tieAngleDeg = 0;
    cross.bus1Volt.uPhaseV = 20;

    const rCross = evaluateRCS915(cross, DEFAULT_RCS915_SETTINGS, DEFAULT_RCS915_STRAPS);
    expect(rCross.runMode).toBe('single_interconnect');
    expect(rCross.isolatorAlarm).toBe(true);
    expect(rCross.finalTripBus1).toBe(true);
    expect(rCross.finalTripBus2).toBe(true);

    // 母联分列运行：大差自动采用 kLow = 0.6，小差仍固定 kHigh = 0.7
    const split = makeInput();
    split.tieBreakerClosed = false;
    split.tieCurrentA = 0;
    const rSplit = evaluateRCS915(split, DEFAULT_RCS915_SETTINGS, DEFAULT_RCS915_STRAPS);
    expect(rSplit.runMode).toBe('dual_split');
    expect(rSplit.bigDiff.kUsed).toBeCloseTo(DEFAULT_RCS915_SETTINGS.kLow, 3);
    expect(rSplit.bus1Diff.kUsed).toBeCloseTo(DEFAULT_RCS915_SETTINGS.kHigh, 3);
  });

  it('复合电压闭锁、TA 断线闭锁与区外 TA 饱和抗饱和闭锁均可靠工作', () => {
    // 复压未开放（电压正常 57.7V）时可靠闭锁
    const vBlk = makeInput();
    vBlk.branches[0].currentA = 3.0;
    vBlk.branches[1].currentA = 3.0;
    vBlk.branches[1].angleDeg = 0;
    vBlk.tieCurrentA = 3.0;
    vBlk.tieAngleDeg = 0;
    const rVBlk = evaluateRCS915(vBlk, DEFAULT_RCS915_SETTINGS, DEFAULT_RCS915_STRAPS);
    expect(rVBlk.bigDiff.act).toBe(true);
    expect(rVBlk.bus1VoltBlock.open).toBe(false);
    expect(rVBlk.anyTrip).toBe(false);

    // TA 断线（电压正常且大差 > Idx）报 TA 断线并闭锁母差
    const taBlk = makeInput();
    taBlk.branches[0].currentA = 0;
    taBlk.branches[1].currentA = 0.8;
    taBlk.branches[1].angleDeg = 180;
    taBlk.tieCurrentA = 0.8;
    taBlk.tieAngleDeg = 180;
    const rTa = evaluateRCS915(taBlk, DEFAULT_RCS915_SETTINGS, DEFAULT_RCS915_STRAPS);
    expect(rTa.taBrokenBlock).toBe(true);
    expect(rTa.anyTrip).toBe(false);

    // 抗 TA 饱和闭锁
    const sat = makeInput();
    sat.branches[0].currentA = 6.0;
    sat.branches[1].currentA = 1.0;
    sat.branches[1].angleDeg = 180;
    sat.tieCurrentA = 1.0;
    sat.bus1Volt.uPhaseV = 22;
    sat.taSaturatedExternal = true;
    const rSat = evaluateRCS915(sat, DEFAULT_RCS915_SETTINGS, DEFAULT_RCS915_STRAPS);
    expect(rSat.taSatBlocked).toBe(true);
    expect(rSat.anyTrip).toBe(false);
  });

  it('母联充电保护（不经复压）、母联死区保护与断路器失灵保护动作逻辑准确', () => {
    // 母联充电保护：正常电压 57.7V 下合闸脉冲电流 > Ichg 仍瞬时跳母联
    const chg = makeInput();
    chg.tieClosingPulse = true;
    chg.tieCurrentA = 3.0;
    const rChg = evaluateRCS915(chg, DEFAULT_RCS915_SETTINGS, DEFAULT_RCS915_STRAPS);
    expect(rChg.tieChargeTrip).toBe(true);
    expect(rChg.finalTripTie).toBe(true);

    // 母联死区保护：母联跳位但 TA 仍有故障流，I母小差满足后延时跳 II 母
    const dz = makeInput();
    dz.tieBreakerClosed = false;
    dz.deadZonePersist = true;
    dz.branches[0].currentA = 3.5;
    dz.branches[1].currentA = 3.5;
    dz.branches[1].angleDeg = 0;
    dz.tieCurrentA = 3.5;
    dz.tieAngleDeg = 0;
    dz.bus1Volt.uPhaseV = 20;
    dz.bus2Volt.uPhaseV = 24;
    const rDz = evaluateRCS915(dz, DEFAULT_RCS915_SETTINGS, DEFAULT_RCS915_STRAPS);
    expect(rDz.deadZoneTripBus2).toBe(true);
    expect(rDz.finalTripBus2).toBe(true);

    // 断路器失灵保护：BR1(I母) 失灵开入 + 电流 > Isl + I母复压开放 -> 跟跳BR1 + 跳母联 + 切I母
    const bf = makeInput();
    bf.branches[0].bfStartInput = true;
    bf.branches[0].currentA = 3.0;
    bf.branches[1].currentA = 3.0;
    bf.branches[1].angleDeg = 180;
    bf.tieCurrentA = 3.0;
    bf.tieAngleDeg = 180;
    bf.bus1Volt.uPhaseV = 26;
    const rBf = evaluateRCS915(bf, DEFAULT_RCS915_SETTINGS, DEFAULT_RCS915_STRAPS);
    expect(rBf.bfRetripBranchId).toBe('BR1');
    expect(rBf.bfTripTie).toBe(true);
    expect(rBf.bfTripBus1).toBe(true);
    expect(rBf.bfTripBus2).toBe(false);
  });
});
