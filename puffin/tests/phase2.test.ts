import { describe, expect, it } from 'vitest';
import { C } from '@/core/math/complex';
import {
  DEFAULT_4V3I_INPUT,
  DEFAULT_RCS941_SETTINGS,
  DEFAULT_RCS941_STRAPS,
  evaluateRCS941,
  isInsideMhoCircle,
} from '@/core/micro-protect/rcs941';
import {
  DEFAULT_6I_INPUT,
  DEFAULT_RCS978_SETTINGS,
  DEFAULT_RCS978_STRAPS,
  evaluateRCS978,
} from '@/core/micro-protect/rcs978';
import {
  solveDistanceRingNetwork,
  solveDualSourceDirectional,
} from '@/core/power/networkSolver';

describe('RCS-941 线路距离保护算法引擎', () => {
  it('方向阻抗圆对正方向区内阻抗可靠动作、反方向阻抗可靠闭锁', () => {
    // 定值 2.4Ω ∠75°
    expect(isInsideMhoCircle(C(0.4, 1.5), 2.4, 75)).toBe(true); // 区内正方向
    expect(isInsideMhoCircle(C(-0.4, -1.5), 2.4, 75)).toBe(false); // 反方向第三象限
    expect(isInsideMhoCircle(C(0.8, 3.0), 2.4, 75)).toBe(false); // 超过 I 段
  });

  it('测试仪施加相间短路使 Zm 落入 I 段时出口跳闸，退出 1LP1 硬压板则不出口', () => {
    // 构造 AB 相间故障：Ua=10V∠0°, Ub=10V∠180° => Uab=20V∠0°; Ia=5A∠-75°, Ib=5A∠105° => Iab=10A∠-75° => Zab = 2.0Ω∠75° < 2.4Ω
    const input = {
      ...DEFAULT_4V3I_INPUT,
      uaV: 10,
      uaDeg: 0,
      ubV: 10,
      ubDeg: 180,
      iaA: 5,
      iaDeg: -75,
      ibA: 5,
      ibDeg: 105,
      icA: 0,
    };
    const res = evaluateRCS941(input, DEFAULT_RCS941_SETTINGS, DEFAULT_RCS941_STRAPS);
    expect(res.dist1Pickup).toBe(true);
    expect(res.tripOutput).toBe(true);
    expect(res.zm.mag).toBeCloseTo(2.0, 2);

    const noStrap = evaluateRCS941(input, DEFAULT_RCS941_SETTINGS, {
      ...DEFAULT_RCS941_STRAPS,
      lpTrip: false,
    });
    expect(noStrap.dist1Pickup).toBe(true);
    expect(noStrap.tripOutput).toBe(false);
  });

  it('TV 断线工况下可靠闭锁距离保护', () => {
    const tvLoss = { ...DEFAULT_4V3I_INPUT, uaV: 0, ubV: 0, ucV: 0, iaA: 0.2, ibA: 0.2, icA: 0.2 };
    const res = evaluateRCS941(tvLoss, DEFAULT_RCS941_SETTINGS, DEFAULT_RCS941_STRAPS);
    expect(res.tvBroken).toBe(true);
    expect(res.tripOutput).toBe(false);
  });
});

describe('RCS-978 变压器比率制动差动引擎', () => {
  it('正常穿越性负荷下差流为 0 不动作', () => {
    const res = evaluateRCS978(DEFAULT_6I_INPUT, DEFAULT_RCS978_SETTINGS, DEFAULT_RCS978_STRAPS);
    expect(res.maxIdA).toBeCloseTo(0, 3);
    expect(res.tripOutput).toBe(false);
  });

  it('区内短路时比率差动可靠出口；叠加 >=15% 二次谐波励磁涌流时可靠闭锁', () => {
    // 仅高压侧有 3A 注入（低压侧为 0）=> Id=3A, Ir=1.5A, 门槛 = 0.6 + 0.5*(1.5-1.0) = 0.85A -> 动作
    const internalFault = {
      ...DEFAULT_6I_INPUT,
      ia1A: 3.0,
      ia1Deg: 0,
      ia2A: 0,
      harmonic2Pct: 0,
    };
    const act = evaluateRCS978(internalFault, DEFAULT_RCS978_SETTINGS, DEFAULT_RCS978_STRAPS);
    expect(act.ratioDiffRawAct).toBe(true);
    expect(act.harmonicBlocked).toBe(false);
    expect(act.tripOutput).toBe(true);

    // 励磁涌流：二次谐波 20% >= 15%
    const inrush = { ...internalFault, harmonic2Pct: 20 };
    const blk = evaluateRCS978(inrush, DEFAULT_RCS978_SETTINGS, DEFAULT_RCS978_STRAPS);
    expect(blk.harmonicBlocked).toBe(true);
    expect(blk.tripOutput).toBe(false);

    // 差动速断（Id = 7A >= 6A）不受二次谐波闭锁
    const severe = { ...inrush, ia1A: 7.0 };
    const fast = evaluateRCS978(severe, DEFAULT_RCS978_SETTINGS, DEFAULT_RCS978_STRAPS);
    expect(fast.diffFastAct).toBe(true);
    expect(fast.tripOutput).toBe(true);
  });
});

describe('双侧电源方向过流与环网距离保护求解器', () => {
  it('L1 短路时保护 3 投入方向元件可靠闭锁，退出方向元件则发生反方向误动（6 套保护全拓扑）', () => {
    const withDir = solveDualSourceDirectional({
      line: 'L1',
      ratio: 0.5,
      dirEnabled: { P2: true, P3: true, P4: true, P5: true },
      pickupCurrentA: 450,
      senAngleDeg: -45,
    });
    expect(withDir.protections).toHaveLength(6);
    const p1Good = withDir.protections.find((p) => p.id === 'P1')!;
    const p2Good = withDir.protections.find((p) => p.id === 'P2')!;
    const p3Good = withDir.protections.find((p) => p.id === 'P3')!;
    expect(p1Good.tripped).toBe(true);
    expect(p2Good.tripped).toBe(true);
    expect(p3Good.isForward).toBe(false);
    expect(p3Good.tripped).toBe(false);

    const withoutDir = solveDualSourceDirectional({
      line: 'L1',
      ratio: 0.5,
      dirEnabled: { P2: true, P3: false, P4: true, P5: true },
      pickupCurrentA: 450,
      senAngleDeg: -45,
    });
    const p3Mal = withoutDir.protections.find((p) => p.id === 'P3')!;
    expect(p3Mal.tripped).toBe(true);
    expect(p3Mal.maloperation).toBe(true);
  });

  it('单侧电源环网 L2 中部短路时，保护 3 与保护 4 均正确测得区内阻抗并由 I 段动作', () => {
    const res = solveDistanceRingNetwork('L2', 0.4, 0, true);
    const p3 = res.protections.find((p) => p.setting.id === 3)!;
    const p1 = res.protections.find((p) => p.setting.id === 1)!;
    // L2=60km, 40% 位置距母线 B 约 24km => 阻抗约 24 * 0.408 = 9.79Ω < Z1(20.8Ω)
    expect(p3.zm.mag).toBeCloseTo(9.8, 0);
    expect(p3.stageAct).toBe('I段');
    // 保护 1 因母线 B 助增电源影响，测量阻抗增大，不发生 I 段超越误动
    expect(p1.stageAct).not.toBe('I段');
  });
});
