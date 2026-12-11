import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Activity,
  Cable,
  ChevronDown,
  ChevronUp,
  ClipboardCheck,
  Play,
  ShieldAlert,
  Sliders,
  Square,
  Trash2,
  Waves,
  Zap,
} from 'lucide-react';
import {
  BusIsolatorPos,
  DEFAULT_RCS915_INPUT,
  DEFAULT_RCS915_SETTINGS,
  DEFAULT_RCS915_STRAPS,
  RCS915Settings,
  RCS915SignalInput,
  RCS915Straps,
  TvSwitchMode,
  evaluateRCS915,
} from '@/core/micro-protect/rcs915';
import { MicroProtectPanel, PanelReportItem } from '@/components/devices/MicroProtectPanel';
import { HardStrapBoard, HardStrapItem } from '@/components/devices/HardStrapBoard';
import { BusDiffRestraintChart } from '@/components/analyzers/BusDiffRestraintChart';
import { LogicDiagramView } from '@/components/analyzers/LogicDiagramView';
import { FaultRecorder } from '@/components/analyzers/FaultRecorder';
import { synthesizeFaultWaveforms } from '@/core/recorder/synthWaveform';
import { ComtradeSample } from '@/core/relay/threeStageProtection';

interface BusTestRecord {
  id: number;
  caseName: string;
  bigStr: string;
  smallStr: string;
  result: string;
}

type TesterTab915 = 'manual' | 'ramp' | 'special' | 'wiring';

function cloneInput(src: RCS915SignalInput): RCS915SignalInput {
  return {
    ...src,
    branches: src.branches.map((b) => ({ ...b })),
    bus1Volt: { ...src.bus1Volt },
    bus2Volt: { ...src.bus2Volt },
  };
}

/**
 * 【微机保护 5】母线差动与失灵保护装置定值检验（南瑞 RCS-915AB）
 * 严格对齐《RCS-915AB 型微机母线保护装置技术和使用说明书 (ZL_YJBH0301.0602)》
 */
export const RCS915CheckLab: React.FC = () => {
  const [settings, setSettings] = useState<RCS915Settings>(() => ({ ...DEFAULT_RCS915_SETTINGS }));
  const [straps, setStraps] = useState<RCS915Straps>(() => ({ ...DEFAULT_RCS915_STRAPS }));
  const [input, setInput] = useState<RCS915SignalInput>(() => cloneInput(DEFAULT_RCS915_INPUT));
  const [outputOn, setOutputOn] = useState(false);

  const [testerTab, setTesterTab] = useState<TesterTab915>('manual');

  // 自动步长搜索比率制动斜率参数
  const [rampBaseI, setRampBaseI] = useState(2.5);
  const [rampStepA, setRampStepA] = useState(0.2);
  const [rampRunning, setRampRunning] = useState(false);
  const [rampCurI2, setRampCurI2] = useState<number | null>(null);
  const [rampMsg, setRampMsg] = useState('');
  const rampTimerRef = useRef<number | null>(null);

  // 装置动作锁存信号灯（按信号复归清除）
  const [latchedBus1, setLatchedBus1] = useState(false);
  const [latchedBus2, setLatchedBus2] = useState(false);
  const [latchedTie, setLatchedTie] = useState(false);
  const [latchedBf1, setLatchedBf1] = useState(false);
  const [latchedBf2, setLatchedBf2] = useState(false);
  const [latchedRetrip, setLatchedRetrip] = useState(false);
  const [reports, setReports] = useState<PanelReportItem[]>([]);
  const [records, setRecords] = useState<BusTestRecord[]>([]);

  // 底部 1000Hz 故障录波
  const [waveData, setWaveData] = useState<{ samples: ComtradeSample[]; trigger: number | null }>({
    samples: [],
    trigger: null,
  });
  const [recorderOpen, setRecorderOpen] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1280 : false
  );

  const stopRamp = () => {
    if (rampTimerRef.current !== null) {
      window.clearInterval(rampTimerRef.current);
      rampTimerRef.current = null;
    }
    setRampRunning(false);
  };

  useEffect(() => () => stopRamp(), []);

  // 待机时仅保留当前刀闸/母联/TV切换状态，电流电压回归正常穿越负荷
  const effectiveInput = useMemo<RCS915SignalInput>(() => {
    if (outputOn) return input;
    return {
      ...DEFAULT_RCS915_INPUT,
      branches: DEFAULT_RCS915_INPUT.branches.map((b, idx) => ({
        ...b,
        isolator: input.branches[idx]?.isolator ?? b.isolator,
      })),
      tieBreakerClosed: input.tieBreakerClosed,
      tvSwitch: input.tvSwitch,
    };
  }, [outputOn, input]);

  const evalRes = useMemo(
    () => evaluateRCS915(effectiveInput, settings, straps),
    [effectiveInput, settings, straps]
  );

  const triggerWave = (idPeakA: number, uRemainV: number, tripTimeSec: number | null) => {
    const ik = Math.max(200, Math.round(idPeakA * 800));
    const uKv = Number(((uRemainV / 57.7) * 127).toFixed(1));
    const rec = synthesizeFaultWaveforms({
      preCurrentA: 400,
      preVoltageKv: 127,
      faultI: {
        a: { mag: ik, deg: -78 },
        b: { mag: ik, deg: 162 },
        c: { mag: ik, deg: 42 },
      },
      faultU: {
        a: { mag: uKv, deg: 0 },
        b: { mag: uKv, deg: -120 },
        c: { mag: uKv, deg: 120 },
      },
      tripTimeSec,
      tripStage: tripTimeSec !== null ? (tripTimeSec <= 0.05 ? 1 : 2) : null,
    });
    setWaveData({ samples: rec.samples, trigger: rec.faultTriggerTimeSec });
  };

  const runTest = (nextInput?: RCS915SignalInput, caseName = '手动加量整组试验') => {
    stopRamp();
    const target = nextInput ? cloneInput(nextInput) : cloneInput(input);
    if (nextInput) setInput(target);
    setOutputOn(true);

    const res = evaluateRCS915(target, settings, straps);
    const nowStr = new Date().toLocaleTimeString('zh-CN', { hour12: false });

    if (res.finalTripBus1) setLatchedBus1(true);
    if (res.finalTripBus2) setLatchedBus2(true);
    if (res.finalTripTie) setLatchedTie(true);
    if (res.bfTripBus1) setLatchedBf1(true);
    if (res.bfTripBus2) setLatchedBf2(true);
    if (res.bfRetripBranchId) setLatchedRetrip(true);

    if (res.anyTrip || res.taBrokenBlock || res.taSatBlocked) {
      setReports((prev) => [
        { id: Date.now() + Math.random(), timeStr: nowStr, text: res.actionSummary },
        ...prev.slice(0, 14),
      ]);
    }

    const resShort = res.taBrokenBlock
      ? 'TA断线闭锁'
      : res.taSatBlocked
        ? '抗TA饱和闭锁'
        : res.anyTrip
          ? [
              res.finalTripBus1 ? '跳I母' : '',
              res.finalTripBus2 ? '跳II母' : '',
              res.finalTripTie ? '跳母联' : '',
            ]
              .filter(Boolean)
              .join('+')
          : '制动/闭锁不动';

    setRecords((prev) => [
      {
        id: prev.length + 1,
        caseName,
        bigStr: `${res.bigDiff.idA.toFixed(1)}/${res.bigDiff.irA.toFixed(1)}A`,
        smallStr: `I:${res.bus1Diff.idA.toFixed(1)} / II:${res.bus2Diff.idA.toFixed(1)}`,
        result: resShort,
      },
      ...prev.slice(0, 14),
    ]);

    triggerWave(
      Math.max(res.bigDiff.idA, target.tieCurrentA),
      Math.min(target.bus1Volt.uPhaseV, target.bus2Volt.uPhaseV),
      res.expectedTripTimeSec
    );
  };

  // 说明书 7.4.1 典型母差整组试验一键预设
  const applyPreset = (
    preset:
      | 'normal'
      | 'external'
      | 'bus1_fault'
      | 'bus2_fault'
      | 'double_cross'
      | 'volt_block'
      | 'ta_broken'
      | 'ta_sat'
  ) => {
    const base = cloneInput(DEFAULT_RCS915_INPUT);
    switch (preset) {
      case 'normal':
        stopRamp();
        setOutputOn(false);
        setInput(base);
        break;
      case 'external':
        // 区外大短路穿越：BR1(I母)=5A∠0°, BR2(II母)=5A∠180°, 母联=5A∠180° -> 大/小差全为 0
        base.branches[0].currentA = 5.0;
        base.branches[0].angleDeg = 0;
        base.branches[1].currentA = 5.0;
        base.branches[1].angleDeg = 180;
        base.tieCurrentA = 5.0;
        base.tieAngleDeg = 180;
        base.bus1Volt.uPhaseV = 28;
        base.bus2Volt.uPhaseV = 28;
        runTest(base, '区外大电流穿越 (7.4.1-1)');
        break;
      case 'bus1_fault':
        // I 母区内短路：BR1(I母)=4A∠0°, BR2(II母)=4A∠0°, 母联=4A∠0° -> 大差=8A, I母小差=8A, II母小差=0A
        base.branches[0].currentA = 4.0;
        base.branches[0].angleDeg = 0;
        base.branches[1].currentA = 4.0;
        base.branches[1].angleDeg = 0;
        base.tieCurrentA = 4.0;
        base.tieAngleDeg = 0;
        base.bus1Volt.uPhaseV = 22;
        base.bus2Volt.uPhaseV = 26;
        runTest(base, 'I 母区内故障 (选跳I母)');
        break;
      case 'bus2_fault':
        // II 母区内短路：BR1(I母)=4A∠0°, BR2(II母)=4A∠0°, 母联=4A∠180° -> 大差=8A, I母小差=0A, II母小差=8A
        base.branches[0].currentA = 4.0;
        base.branches[0].angleDeg = 0;
        base.branches[1].currentA = 4.0;
        base.branches[1].angleDeg = 0;
        base.tieCurrentA = 4.0;
        base.tieAngleDeg = 180;
        base.bus1Volt.uPhaseV = 26;
        base.bus2Volt.uPhaseV = 22;
        runTest(base, 'II 母区内故障 (选跳II母)');
        break;
      case 'double_cross':
        // 支路 1 刀闸双跨（倒闸互联）：发生 I 母短路时自动识别为单母互联，切除 I/II 双母
        base.branches[0].isolator = 'both';
        base.branches[0].currentA = 3.5;
        base.branches[0].angleDeg = 0;
        base.branches[1].currentA = 3.5;
        base.branches[1].angleDeg = 0;
        base.tieCurrentA = 2.0;
        base.tieAngleDeg = 0;
        base.bus1Volt.uPhaseV = 24;
        base.bus2Volt.uPhaseV = 24;
        runTest(base, '刀闸双跨互联 (同时切双母)');
        break;
      case 'volt_block':
        // 仅差流满足但电压正常（U=57.7V, 3U0=0, U2=0）：校验复压闭锁功能
        base.branches[0].currentA = 3.0;
        base.branches[0].angleDeg = 0;
        base.branches[1].currentA = 3.0;
        base.branches[1].angleDeg = 0;
        base.tieCurrentA = 3.0;
        base.tieAngleDeg = 0;
        base.bus1Volt = { uPhaseV: 57.7, u03V: 0, u2V: 0 };
        base.bus2Volt = { uPhaseV: 57.7, u03V: 0, u2V: 0 };
        runTest(base, '复压闭锁校验 (电压正常闭锁)');
        break;
      case 'ta_broken':
        // 模拟支路 1 TA 二次断线（大差 0.8A > Idx 0.4A 且三相电压正常）-> 报 TA 断线闭锁母差
        base.branches[0].currentA = 0.0;
        base.branches[1].currentA = 0.8;
        base.branches[1].angleDeg = 180;
        base.tieCurrentA = 0.8;
        base.tieAngleDeg = 180;
        base.bus1Volt = { uPhaseV: 57.7, u03V: 0, u2V: 0 };
        base.bus2Volt = { uPhaseV: 57.7, u03V: 0, u2V: 0 };
        runTest(base, '支路 TA 断线报警与闭锁');
        break;
      case 'ta_sat':
        // 区外严重短路伴随 TA 深度饱和（触发抗饱和检测元件闭锁）
        base.branches[0].currentA = 6.0;
        base.branches[0].angleDeg = 0;
        base.branches[1].currentA = 1.0;
        base.branches[1].angleDeg = 180;
        base.tieCurrentA = 1.0;
        base.tieAngleDeg = 180;
        base.bus1Volt.uPhaseV = 25;
        base.bus2Volt.uPhaseV = 25;
        base.taSaturatedExternal = true;
        runTest(base, '区外 TA 饱和抗饱和闭锁');
        break;
    }
  };

  // 说明书 7.4.2~7.4.7 母联专项与断路器失灵一键试验
  const applySpecialTest = (kind: 'charge' | 'deadzone' | 'tiefail' | 'bf_br1') => {
    const base = cloneInput(DEFAULT_RCS915_INPUT);
    if (kind === 'charge') {
      base.branches[0].currentA = 3.2;
      base.branches[1].currentA = 0;
      base.tieCurrentA = 3.2;
      base.tieAngleDeg = 0;
      base.tieBreakerClosed = true;
      base.tieClosingPulse = true;
      // 母联充电保护不经复压闭锁，故意保持正常电压验证照样动作！
      base.bus1Volt = { uPhaseV: 57.7, u03V: 0, u2V: 0 };
      base.bus2Volt = { uPhaseV: 57.7, u03V: 0, u2V: 0 };
      runTest(base, '母联充电保护 (不经复压)');
    } else if (kind === 'deadzone') {
      // 母联已跳开 TWJ=1，但死区故障使母联 TA 仍有 3.5A 电流且大差/I母小差不返回 -> 延时 Tsq 跳 II 母
      base.tieBreakerClosed = false;
      base.deadZonePersist = true;
      base.branches[0].currentA = 3.5;
      base.branches[0].angleDeg = 0;
      base.branches[1].currentA = 3.5;
      base.branches[1].angleDeg = 0;
      base.tieCurrentA = 3.5;
      base.tieAngleDeg = 0;
      base.bus1Volt.uPhaseV = 20;
      base.bus2Volt.uPhaseV = 24;
      runTest(base, '母联死区保护 (延时Tsq切II母)');
    } else if (kind === 'tiefail') {
      // I 母故障母差跳母联后母联拒动，母联持续有流 > Imsl 且双母复压开放 -> 延时 Tmsl 切双母
      base.tieBreakerClosed = true;
      base.tieFailPersist = true;
      base.branches[0].currentA = 4.0;
      base.branches[0].angleDeg = 0;
      base.branches[1].currentA = 4.0;
      base.branches[1].angleDeg = 0;
      base.tieCurrentA = 4.0;
      base.tieAngleDeg = 0;
      base.bus1Volt.uPhaseV = 20;
      base.bus2Volt.uPhaseV = 22;
      runTest(base, '母联失灵保护 (切I/II双母)');
    } else {
      // 支路 01 (I母) 线路出口短路断路器拒动：外部发来失灵启动开入 + 电流 3.0A > Isl + I母失压
      base.branches[0].currentA = 3.0;
      base.branches[0].angleDeg = 0;
      base.branches[0].bfStartInput = true;
      base.branches[1].currentA = 3.0;
      base.branches[1].angleDeg = 180;
      base.tieCurrentA = 3.0;
      base.tieAngleDeg = 180;
      base.bus1Volt.uPhaseV = 28;
      base.bus2Volt.uPhaseV = 30;
      runTest(base, '支路01断路器失灵 (跟跳→母联→I母)');
    }
  };

  // 自动步长搜索比率制动斜率（说明书 7.4.1-3：BR1 与 BR2 同挂 I 母反相通流）
  const startSlopeRamp = () => {
    stopRamp();
    setRampRunning(true);
    setOutputOn(true);
    const kTarget = input.tieBreakerClosed && !straps.lpSingleBus ? settings.kHigh : settings.kLow;
    setRampMsg(`BR1/BR2 同挂 I 母反相通流，固定 I1=${rampBaseI}A∠180°，递增 I2∠0° 搜索斜率 K=${kTarget}...`);

    let i2 = rampBaseI;
    const maxI2 = Math.max(18, rampBaseI * 9);

    const tick = () => {
      const sig = cloneInput(DEFAULT_RCS915_INPUT);
      sig.tieBreakerClosed = input.tieBreakerClosed;
      sig.branches[0].isolator = 'bus1';
      sig.branches[1].isolator = 'bus1';
      sig.branches[0].currentA = rampBaseI;
      sig.branches[0].angleDeg = 180;
      sig.branches[1].currentA = Number(i2.toFixed(2));
      sig.branches[1].angleDeg = 0;
      sig.tieCurrentA = 0;
      sig.bus1Volt.uPhaseV = 22; // 保证复压开放
      sig.bus2Volt.uPhaseV = 22;

      setRampCurI2(Number(i2.toFixed(2)));
      setInput(sig);

      const res = evaluateRCS915(sig, settings, straps);
      if (res.diffTripBus1) {
        stopRamp();
        setLatchedBus1(true);
        const kMeasured = res.bigDiff.idA / Math.max(0.01, res.bigDiff.irA);
        const errPct = ((kMeasured - kTarget) / kTarget) * 100;
        const msg = `母差动作停机！实测 Id=${res.bigDiff.idA.toFixed(2)}A, Ir=${res.bigDiff.irA.toFixed(2)}A → 实测制动斜率 K=${kMeasured.toFixed(3)}（定值 ${kTarget.toFixed(2)}，误差 ${errPct >= 0 ? '+' : ''}${errPct.toFixed(1)}%）`;
        setRampMsg(msg);
        const nowStr = new Date().toLocaleTimeString('zh-CN', { hour12: false });
        setReports((prev) => [{ id: Date.now() + Math.random(), timeStr: nowStr, text: msg }, ...prev.slice(0, 14)]);
        setRecords((prev) => [
          {
            id: prev.length + 1,
            caseName: `自动搜斜率(K=${kTarget})`,
            bigStr: `${res.bigDiff.idA.toFixed(1)}/${res.bigDiff.irA.toFixed(1)}A`,
            smallStr: `K实测=${kMeasured.toFixed(3)}`,
            result: `误差 ${errPct.toFixed(1)}%`,
          },
          ...prev.slice(0, 14),
        ]);
        triggerWave(res.bigDiff.idA, 22, 0.014);
        return;
      }

      i2 = Number((i2 + Math.max(0.1, rampStepA)).toFixed(2));
      if (i2 > maxI2) {
        stopRamp();
        setRampMsg('已达最大搜索电流未动作（请检查 1LP1 与 8LP1 压板是否投入）。');
      }
    };

    tick();
    rampTimerRef.current = window.setInterval(tick, 180);
  };

  // 切换支路刀闸位置（I母 -> II母 -> 双跨 -> I母）
  const cycleIsolator = (idx: number, nextPos?: BusIsolatorPos) => {
    setInput((prev) => {
      const next = cloneInput(prev);
      const cur = next.branches[idx].isolator;
      const order: BusIsolatorPos[] = ['bus1', 'bus2', 'both'];
      next.branches[idx].isolator = nextPos ?? order[(order.indexOf(cur) + 1) % order.length];
      return next;
    });
  };

  const strapItems: HardStrapItem[] = [
    { id: 'lpBusDiff', code: '1LP1', label: '母差保护', color: 'yellow', engaged: straps.lpBusDiff },
    { id: 'lpSingleBus', code: '1LP2', label: '投单母方式', color: 'yellow', engaged: straps.lpSingleBus },
    { id: 'lpTieCharge', code: '1LP3', label: '母联充电', color: 'yellow', engaged: straps.lpTieCharge },
    { id: 'lpBreakerFail', code: '1LP4', label: '断路器失灵', color: 'yellow', engaged: straps.lpBreakerFail },
    { id: 'lpVoltBlock', code: '1LP5', label: '投复压闭锁', color: 'yellow', engaged: straps.lpVoltBlock },
    { id: 'lpTieOvercurrent', code: '1LP6', label: '母联过流', color: 'yellow', engaged: straps.lpTieOvercurrent },
    { id: 'lpTripBus1', code: '8LP1', label: '跳 I 母', color: 'red', engaged: straps.lpTripBus1 },
    { id: 'lpTripBus2', code: '8LP2', label: '跳 II 母', color: 'red', engaged: straps.lpTripBus2 },
    { id: 'lpTripTie', code: '8LP3', label: '跳母联', color: 'red', engaged: straps.lpTripTie },
  ];

  const isAnyBlocked = evalRes.taBrokenBlock || evalRes.taSatBlocked;

  return (
    <div className="flex h-full flex-col overflow-y-auto bg-slate-100 p-3.5 gap-3.5">
      {/* 顶部实时结论横幅 */}
      <div
        className={`flex flex-wrap items-center justify-between gap-2 rounded-md border px-4 py-2 text-xs font-semibold ${
          evalRes.anyTrip
            ? 'border-rose-400 bg-rose-50 text-rose-800'
            : isAnyBlocked || evalRes.isolatorAlarm
              ? 'border-amber-400 bg-amber-50 text-amber-900'
              : 'border-slate-300 bg-white text-slate-700'
        }`}
      >
        <div className="flex items-center gap-2">
          <Zap className="h-4 w-4 shrink-0" />
          <span>{evalRes.actionSummary}</span>
        </div>
        <div className="font-mono-num text-[11px]">
          大差 {evalRes.bigDiff.idA.toFixed(2)}/{evalRes.bigDiff.irA.toFixed(2)}A (K={evalRes.bigDiff.kUsed}) | I母小差 {evalRes.bus1Diff.idA.toFixed(2)}A | II母小差 {evalRes.bus2Diff.idA.toFixed(2)}A
        </div>
      </div>

      {/* 主体两栏 */}
      <div className="grid grid-cols-1 gap-3.5 xl:grid-cols-12">
        {/* 左侧 6 列：RCS-915AB 装置面板（10盏指示灯）+ TV电压切换 + 硬压板 + 门电路逻辑框图 */}
        <div className="xl:col-span-6 flex flex-col gap-3.5">
          <MicroProtectPanel
            modelName="RCS-915AB"
            subtitle="双母线成套微机母线及失灵保护装置 (V3.30)"
            leds={[
              { id: 'run', label: '运行', color: 'green', on: true },
              { id: 'tb1', label: '跳 I 母', color: 'red', on: latchedBus1 || evalRes.finalTripBus1 },
              { id: 'tb2', label: '跳 II 母', color: 'red', on: latchedBus2 || evalRes.finalTripBus2 },
              { id: 'tie', label: '母联保护', color: 'red', on: latchedTie || evalRes.finalTripTie },
              { id: 'bf1', label: 'I母失灵', color: 'red', on: latchedBf1 || evalRes.bfTripBus1 },
              { id: 'bf2', label: 'II母失灵', color: 'red', on: latchedBf2 || evalRes.bfTripBus2 },
              { id: 'gt', label: '线路跟跳', color: 'red', on: latchedRetrip || Boolean(evalRes.bfRetripBranchId) },
              { id: 'dx', label: '断线报警', color: 'yellow', on: evalRes.taBrokenBlock || evalRes.tieTaBroken || evalRes.tvBrokenAlarm },
              { id: 'wz', label: '位置报警', color: 'yellow', on: evalRes.isolatorAlarm },
              { id: 'alm', label: '报警', color: 'yellow', on: evalRes.taSatBlocked || evalRes.bus1VoltBlock.open || evalRes.bus2VoltBlock.open },
            ]}
            statusRows={[
              { label: '当前运行方式', value: evalRes.runModeLabel },
              { label: '大差 Id / 制动 Ir', value: `${evalRes.bigDiff.idA.toFixed(2)} / ${evalRes.bigDiff.irA.toFixed(2)} A (K=${evalRes.bigDiff.kUsed})` },
              { label: 'I母小差 Id1 / Ir1', value: `${evalRes.bus1Diff.idA.toFixed(2)} / ${evalRes.bus1Diff.irA.toFixed(2)} A` },
              { label: 'II母小差 Id2 / Ir2', value: `${evalRes.bus2Diff.idA.toFixed(2)} / ${evalRes.bus2Diff.irA.toFixed(2)} A` },
              { label: 'I / II 母复压闭锁', value: `${evalRes.bus1VoltBlock.open ? 'I开放' : 'I闭锁'} / ${evalRes.bus2VoltBlock.open ? 'II开放' : 'II闭锁'}` },
              { label: 'TV 电压切换开关', value: input.tvSwitch === 'dual' ? '双母独立' : input.tvSwitch === 'bus1' ? '切至 I 母 TV' : '切至 II 母 TV' },
            ]}
            settingItems={[
              { key: 'iHcdA', label: '差动起动高值 IHcd', value: settings.iHcdA, unit: 'A', step: 0.1, min: 0.4, max: 5.0 },
              { key: 'kHigh', label: '比率制动高值 KH', value: settings.kHigh, unit: '', step: 0.05, min: 0.5, max: 0.8 },
              { key: 'kLow', label: '比率制动低值 KL', value: settings.kLow, unit: '', step: 0.05, min: 0.3, max: 0.8 },
              { key: 'uLowBlockV', label: '低电压闭锁 Ubs', value: settings.uLowBlockV, unit: 'V', step: 2, min: 20, max: 50 },
              { key: 'u0BlockV', label: '零序电压闭锁 U0bs', value: settings.u0BlockV, unit: 'V', step: 1, min: 4, max: 20 },
              { key: 'u2BlockV', label: '负序电压闭锁 U2bs', value: settings.u2BlockV, unit: 'V', step: 1, min: 2, max: 15 },
              { key: 'iTaBrokenA', label: 'TA 断线定值 Idx', value: settings.iTaBrokenA, unit: 'A', step: 0.1, min: 0.2, max: 2.0 },
              { key: 'iChargeA', label: '母联充电定值 Ichg', value: settings.iChargeA, unit: 'A', step: 0.2, min: 0.5, max: 8.0 },
              { key: 'tDeadZoneSec', label: '母联死区延时 Tsq', value: settings.tDeadZoneSec, unit: 's', step: 0.05, min: 0.05, max: 0.5 },
            ]}
            reports={reports}
            onChangeSetting={(k, v) => setSettings((prev) => ({ ...prev, [k]: v }))}
            onResetSignal={() => {
              stopRamp();
              setLatchedBus1(false);
              setLatchedBus2(false);
              setLatchedTie(false);
              setLatchedBf1(false);
              setLatchedBf2(false);
              setLatchedRetrip(false);
              setOutputOn(false);
            }}
          />

          {/* 屏上 TV 三位置电压切换开关 + 硬压板阵列 */}
          <div className="rounded-md border border-slate-300 bg-white p-2.5 text-xs flex flex-wrap items-center justify-between gap-2">
            <span className="font-bold text-slate-800">屏上母线 TV 电压切换把手（说明书 3.2.12）：</span>
            <div className="flex gap-1">
              {(
                [
                  { id: 'dual', label: '双母独立' },
                  { id: 'bus1', label: 'I 母 TV (并列)' },
                  { id: 'bus2', label: 'II 母 TV (并列)' },
                ] as { id: TvSwitchMode; label: string }[]
              ).map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setInput((p) => ({ ...p, tvSwitch: m.id }))}
                  className={`rounded border px-2 py-1 text-[11px] font-bold ${
                    input.tvSwitch === m.id
                      ? 'border-sky-700 bg-sky-700 text-white'
                      : 'border-slate-300 bg-slate-50 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>

          <HardStrapBoard
            title="RCS-915AB 功能与出口硬压板阵列（点击拨动投/退）"
            straps={strapItems}
            onToggle={(id) => setStraps((prev) => ({ ...prev, [id]: !prev[id as keyof RCS915Straps] }))}
          />

          <LogicDiagramView
            title="RCS-915AB 母线保护内部门电路逻辑框图（说明书图 3.4 ~ 3.9）"
            nodes={evalRes.logicNodes}
            mode="rcs915"
            rcs915Context={{ evalRes, settings, straps }}
          />
        </div>

        {/* 右侧 6 列：双母线刀闸模拟盘 + 多路母差测试仪 + 比率制动曲线 + 检验记录 */}
        <div className="xl:col-span-6 flex flex-col gap-3.5">
          {/* 双母线拓扑与刀闸模拟盘 */}
          <div className="rounded-md border border-slate-300 bg-white p-2.5 shadow-xs">
            <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-bold text-slate-800">
                双母线主接线与刀闸模拟盘（点击支路标签切 I母/II母/双跨，点击母联切换分列/并列）
              </span>
              <span className="rounded bg-slate-100 px-2 py-0.5 text-[10.5px] font-semibold text-slate-700">
                {evalRes.runModeLabel}
              </span>
            </div>

            <div className="schematic-grid overflow-x-auto rounded border border-slate-200 p-2">
              <svg viewBox="0 0 640 190" className="w-full min-w-[520px] h-auto select-none">
                {/* I 母线（上） */}
                <line
                  x1={56}
                  y1={36}
                  x2={610}
                  y2={36}
                  stroke={evalRes.finalTripBus1 ? '#dc2626' : '#b91c1c'}
                  strokeWidth={evalRes.finalTripBus1 ? 5.5 : 4}
                  strokeDasharray={evalRes.finalTripBus1 ? '8 4' : undefined}
                />
                <text x={14} y={40} fontSize={11} fontWeight={800} fill="#b91c1c">I 母</text>
                {evalRes.finalTripBus1 && (
                  <text x={560} y={26} fontSize={10} fontWeight={800} fill="#dc2626">⚡ 已跳 I 母!</text>
                )}

                {/* II 母线（下） */}
                <line
                  x1={56}
                  y1={96}
                  x2={610}
                  y2={96}
                  stroke={evalRes.finalTripBus2 ? '#dc2626' : '#ea580c'}
                  strokeWidth={evalRes.finalTripBus2 ? 5.5 : 4}
                  strokeDasharray={evalRes.finalTripBus2 ? '8 4' : undefined}
                />
                <text x={10} y={100} fontSize={11} fontWeight={800} fill="#c2410c">II 母</text>
                {evalRes.finalTripBus2 && (
                  <text x={560} y={114} fontSize={10} fontWeight={800} fill="#dc2626">⚡ 已跳 II 母!</text>
                )}

                {/* 母联 QF0 支路（含母联 TA，同名端 * 在 I 母侧） */}
                <g
                  onClick={() => setInput((p) => ({ ...p, tieBreakerClosed: !p.tieBreakerClosed }))}
                  className="cursor-pointer"
                >
                  <line x1={335} y1={36} x2={335} y2={96} stroke="#0f172a" strokeWidth={2.2} />
                  <circle cx={335} cy={49} r={5} fill="#fff" stroke="#0284c7" strokeWidth={1.6} />
                  <text x={346} y={52} fontSize={10} fontWeight={800} fill="#0284c7">* TA</text>
                  <rect
                    x={314}
                    y={58}
                    width={42}
                    height={20}
                    rx={3}
                    fill={evalRes.finalTripTie ? '#22c55e' : input.tieBreakerClosed ? '#ef4444' : '#22c55e'}
                    stroke="#0f172a"
                  />
                  <text x={335} y={71.5} textAnchor="middle" fontSize={9.5} fontWeight={800} fill="#fff">
                    {input.tieBreakerClosed ? '母联合' : '母联分'}
                  </text>
                  <text x={335} y={120} textAnchor="middle" fontSize={9} fontWeight={700} fill="#334155" className="font-mono-num">
                    Iml={effectiveInput.tieCurrentA.toFixed(1)}A∠{effectiveInput.tieAngleDeg}°
                  </text>
                </g>

                {/* 4 条支路（左 2 条 + 右 2 条） */}
                {[
                  { idx: 0, x: 115 },
                  { idx: 1, x: 225 },
                  { idx: 2, x: 450 },
                  { idx: 3, x: 555 },
                ].map(({ idx, x }) => {
                  const br = effectiveInput.branches[idx];
                  const on1 = br.isolator === 'bus1' || br.isolator === 'both';
                  const on2 = br.isolator === 'bus2' || br.isolator === 'both';
                  const isBoth = br.isolator === 'both';
                  return (
                    <g key={br.id} onClick={() => cycleIsolator(idx)} className="cursor-pointer">
                      {/* I 母刀闸引线 */}
                      <line
                        x1={x - 12}
                        y1={36}
                        x2={x - 12}
                        y2={124}
                        stroke={on1 ? '#b91c1c' : '#cbd5e1'}
                        strokeWidth={on1 ? 2.2 : 1.2}
                        strokeDasharray={on1 ? undefined : '3 3'}
                      />
                      <circle cx={x - 12} cy={36} r={3.5} fill={on1 ? '#b91c1c' : '#cbd5e1'} />

                      {/* II 母刀闸引线 */}
                      <line
                        x1={x + 12}
                        y1={96}
                        x2={x + 12}
                        y2={124}
                        stroke={on2 ? '#ea580c' : '#cbd5e1'}
                        strokeWidth={on2 ? 2.2 : 1.2}
                        strokeDasharray={on2 ? undefined : '3 3'}
                      />
                      <circle cx={x + 12} cy={96} r={3.5} fill={on2 ? '#ea580c' : '#cbd5e1'} />

                      {/* 汇合断路器与信息牌 */}
                      <line x1={x - 12} y1={124} x2={x + 12} y2={124} stroke="#0f172a" strokeWidth={2} />
                      <line x1={x} y1={124} x2={x} y2={140} stroke="#0f172a" strokeWidth={2} />
                      <rect
                        x={x - 42}
                        y={140}
                        width={84}
                        height={42}
                        rx={4}
                        fill={isBoth ? '#fef3c7' : '#ffffff'}
                        stroke={isBoth ? '#d97706' : '#64748b'}
                        strokeWidth={1.5}
                      />
                      <text x={x} y={154} textAnchor="middle" fontSize={9.5} fontWeight={800} fill="#0f172a">
                        {br.name.split(' ')[0]} · {isBoth ? '双跨!' : on1 ? '挂I母' : '挂II母'}
                      </text>
                      <text x={x} y={168} textAnchor="middle" fontSize={9} fill="#334155" className="font-mono-num">
                        {br.currentA.toFixed(1)}A ∠{br.angleDeg}°
                      </text>
                      <text x={x} y={179} textAnchor="middle" fontSize={8} fill="#0369a1">
                        点击切换刀闸
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>

          {/* 青绿工业风格多路母差继保测试仪 */}
          <div className="rounded-lg border-2 border-teal-700 bg-gradient-to-b from-teal-700 via-teal-800 to-teal-900 p-3 shadow-md text-white">
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-xs">
              <div className="flex items-center gap-2">
                <span className="rounded bg-teal-950/70 px-2 py-0.5 font-mono-num font-bold text-teal-200">
                  PL915 / 6I+2TV
                </span>
                <span className="font-bold">微机母差继电保护测试仪</span>
              </div>
              <div className="flex items-center gap-1.5">
                {testerTab === 'manual' && (
                  <button
                    type="button"
                    onClick={() => runTest()}
                    className="inline-flex items-center gap-1 rounded bg-emerald-500 px-3 py-1 font-bold text-slate-950 hover:bg-emerald-400"
                  >
                    <Play className="h-3.5 w-3.5 fill-current" />
                    施加试验量
                  </button>
                )}
                {testerTab === 'ramp' && (
                  <button
                    type="button"
                    onClick={startSlopeRamp}
                    disabled={rampRunning}
                    className="inline-flex items-center gap-1 rounded bg-emerald-500 px-3 py-1 font-bold text-slate-950 hover:bg-emerald-400 disabled:opacity-50"
                  >
                    <Play className="h-3.5 w-3.5 fill-current" />
                    {rampRunning ? '搜索斜率中...' : '启动斜率搜点'}
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => {
                    stopRamp();
                    setOutputOn(false);
                  }}
                  className="inline-flex items-center gap-1 rounded bg-rose-500 px-2.5 py-1 font-bold text-white hover:bg-rose-600"
                >
                  <Square className="h-3 w-3 fill-current" />
                  停止
                </button>
              </div>
            </div>

            {/* 测试仪 4 大子模式页签 */}
            <div className="mb-2 flex flex-wrap gap-1 text-[11px]">
              {[
                { id: 'manual' as const, label: '母差整组试验', icon: Sliders },
                { id: 'ramp' as const, label: '自动搜比率斜率', icon: Activity },
                { id: 'special' as const, label: '母联与失灵专项', icon: ShieldAlert },
                { id: 'wiring' as const, label: 'TA 极性接线图', icon: Cable },
              ].map((t) => {
                const Icon = t.icon;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => {
                      stopRamp();
                      setTesterTab(t.id);
                    }}
                    className={`inline-flex items-center gap-1 rounded px-2.5 py-1 font-semibold transition-colors ${
                      testerTab === t.id
                        ? 'bg-slate-50 text-teal-900 shadow-xs'
                        : 'bg-teal-950/50 text-teal-100 hover:bg-teal-950/80'
                    }`}
                  >
                    <Icon className="h-3 w-3" />
                    {t.label}
                  </button>
                );
              })}
            </div>

            <div className="rounded border-2 border-slate-700 bg-slate-50 p-3 text-slate-900 text-xs space-y-3">
              {/* Tab 1: 母差整组与手动加量 */}
              {testerTab === 'manual' && (
                <>
                  <div className="flex flex-wrap gap-1.5">
                    {[
                      { id: 'external', label: '区外大电流穿越' },
                      { id: 'bus1_fault', label: 'I 母区内短路' },
                      { id: 'bus2_fault', label: 'II 母区内短路' },
                      { id: 'double_cross', label: '刀闸双跨互联' },
                      { id: 'volt_block', label: '复压闭锁校验' },
                      { id: 'ta_broken', label: 'TA 断线闭锁' },
                      { id: 'ta_sat', label: '区外 TA 饱和' },
                      { id: 'normal', label: '恢复正常态' },
                    ].map((b) => (
                      <button
                        key={b.id}
                        type="button"
                        onClick={() => applyPreset(b.id as Parameters<typeof applyPreset>[0])}
                        className="rounded border border-teal-300 bg-teal-50 px-2 py-1 text-[11px] font-semibold text-teal-900 hover:bg-teal-100"
                      >
                        {b.label}
                      </button>
                    ))}
                  </div>

                  {/* 支路 1、支路 2、母联电流与 I/II 母电压精密微调 */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 font-mono-num text-[11px]">
                    <div className="rounded border border-slate-200 bg-white p-2 space-y-1">
                      <div className="font-sans font-bold text-slate-700">支路01 (BR1)</div>
                      <div className="flex justify-between">
                        <span>幅值</span>
                        <strong>{input.branches[0].currentA.toFixed(1)}A</strong>
                      </div>
                      <input
                        type="range"
                        min={0}
                        max={8}
                        step={0.2}
                        value={input.branches[0].currentA}
                        onChange={(e) => {
                          const v = Number(e.target.value);
                          setInput((p) => {
                            const n = cloneInput(p);
                            n.branches[0].currentA = v;
                            return n;
                          });
                        }}
                        className="w-full accent-teal-600"
                      />
                      <div className="flex justify-between">
                        <span>相位</span>
                        <strong>{input.branches[0].angleDeg}°</strong>
                      </div>
                      <input
                        type="range"
                        min={-180}
                        max={180}
                        step={30}
                        value={input.branches[0].angleDeg}
                        onChange={(e) => {
                          const v = Number(e.target.value);
                          setInput((p) => {
                            const n = cloneInput(p);
                            n.branches[0].angleDeg = v;
                            return n;
                          });
                        }}
                        className="w-full accent-teal-600"
                      />
                    </div>

                    <div className="rounded border border-slate-200 bg-white p-2 space-y-1">
                      <div className="font-sans font-bold text-slate-700">支路02 (BR2)</div>
                      <div className="flex justify-between">
                        <span>幅值</span>
                        <strong>{input.branches[1].currentA.toFixed(1)}A</strong>
                      </div>
                      <input
                        type="range"
                        min={0}
                        max={8}
                        step={0.2}
                        value={input.branches[1].currentA}
                        onChange={(e) => {
                          const v = Number(e.target.value);
                          setInput((p) => {
                            const n = cloneInput(p);
                            n.branches[1].currentA = v;
                            return n;
                          });
                        }}
                        className="w-full accent-sky-600"
                      />
                      <div className="flex justify-between">
                        <span>相位</span>
                        <strong>{input.branches[1].angleDeg}°</strong>
                      </div>
                      <input
                        type="range"
                        min={-180}
                        max={180}
                        step={30}
                        value={input.branches[1].angleDeg}
                        onChange={(e) => {
                          const v = Number(e.target.value);
                          setInput((p) => {
                            const n = cloneInput(p);
                            n.branches[1].angleDeg = v;
                            return n;
                          });
                        }}
                        className="w-full accent-sky-600"
                      />
                    </div>

                    <div className="rounded border border-slate-200 bg-white p-2 space-y-1">
                      <div className="font-sans font-bold text-slate-700">母联 TA (QF0)</div>
                      <div className="flex justify-between">
                        <span>幅值</span>
                        <strong>{input.tieCurrentA.toFixed(1)}A</strong>
                      </div>
                      <input
                        type="range"
                        min={0}
                        max={8}
                        step={0.2}
                        value={input.tieCurrentA}
                        onChange={(e) => setInput((p) => ({ ...p, tieCurrentA: Number(e.target.value) }))}
                        className="w-full accent-amber-600"
                      />
                      <div className="flex justify-between">
                        <span>相位</span>
                        <strong>{input.tieAngleDeg}°</strong>
                      </div>
                      <input
                        type="range"
                        min={-180}
                        max={180}
                        step={30}
                        value={input.tieAngleDeg}
                        onChange={(e) => setInput((p) => ({ ...p, tieAngleDeg: Number(e.target.value) }))}
                        className="w-full accent-amber-600"
                      />
                    </div>
                  </div>

                  {/* I/II 母复合电压调节 */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 font-mono-num text-[11px]">
                    <div className="rounded border border-slate-200 bg-white p-2">
                      <div className="flex justify-between">
                        <span className="font-sans font-semibold text-slate-700">I 母相电压 U1 (≤{settings.uLowBlockV}V开放)</span>
                        <strong className={input.bus1Volt.uPhaseV <= settings.uLowBlockV ? 'text-rose-600' : 'text-slate-700'}>
                          {input.bus1Volt.uPhaseV.toFixed(1)} V
                        </strong>
                      </div>
                      <input
                        type="range"
                        min={0}
                        max={60}
                        step={2}
                        value={input.bus1Volt.uPhaseV}
                        onChange={(e) =>
                          setInput((p) => ({
                            ...p,
                            bus1Volt: { ...p.bus1Volt, uPhaseV: Number(e.target.value) },
                          }))
                        }
                        className="mt-1 w-full accent-rose-600"
                      />
                    </div>

                    <div className="rounded border border-slate-200 bg-white p-2">
                      <div className="flex justify-between">
                        <span className="font-sans font-semibold text-slate-700">II 母相电压 U2 (≤{settings.uLowBlockV}V开放)</span>
                        <strong className={input.bus2Volt.uPhaseV <= settings.uLowBlockV ? 'text-rose-600' : 'text-slate-700'}>
                          {input.bus2Volt.uPhaseV.toFixed(1)} V
                        </strong>
                      </div>
                      <input
                        type="range"
                        min={0}
                        max={60}
                        step={2}
                        value={input.bus2Volt.uPhaseV}
                        onChange={(e) =>
                          setInput((p) => ({
                            ...p,
                            bus2Volt: { ...p.bus2Volt, uPhaseV: Number(e.target.value) },
                          }))
                        }
                        className="mt-1 w-full accent-orange-600"
                      />
                    </div>
                  </div>
                </>
              )}

              {/* Tab 2: 自动步长搜比率制动斜率 */}
              {testerTab === 'ramp' && (
                <div className="space-y-2.5">
                  <p className="text-[11px] text-slate-600">
                    依据说明书 7.4.1(3)：支路 01 与支路 02 同挂 I 母反相通流，固定 I1∠180° 并自动递增 I2∠0°，直至母差动作停机并核算实测比率制动斜率（母联合位校验 KH={settings.kHigh}，母联分位校验 KL={settings.kLow}）。
                  </p>
                  <div className="grid grid-cols-2 gap-2 font-mono-num text-[11px]">
                    <label className="rounded border border-slate-200 bg-white p-2">
                      <span className="block font-sans text-slate-500">固定反相电流 I1 (A)</span>
                      <input
                        type="number"
                        step="0.5"
                        min="1"
                        max="5"
                        value={rampBaseI}
                        onChange={(e) => setRampBaseI(Number(e.target.value))}
                        className="mt-1 w-full rounded border border-slate-300 px-1.5 py-0.5 font-bold"
                      />
                    </label>
                    <label className="rounded border border-slate-200 bg-white p-2">
                      <span className="block font-sans text-slate-500">I2 递增步长 (A)</span>
                      <input
                        type="number"
                        step="0.1"
                        min="0.1"
                        max="1"
                        value={rampStepA}
                        onChange={(e) => setRampStepA(Number(e.target.value))}
                        className="mt-1 w-full rounded border border-slate-300 px-1.5 py-0.5 font-bold"
                      />
                    </label>
                  </div>
                  <div className="rounded border border-teal-200 bg-teal-50/70 p-2.5 text-[11px] text-teal-950">
                    <div className="flex justify-between font-mono-num">
                      <span className="font-sans font-bold">当前递增电流 I2：</span>
                      <strong>{rampCurI2 !== null ? `${rampCurI2.toFixed(2)} A` : '待启动'}</strong>
                    </div>
                    {rampMsg && <p className="mt-1 font-medium text-rose-700">{rampMsg}</p>}
                  </div>
                </div>
              )}

              {/* Tab 3: 母联充电/死区/失灵与断路器失灵专项 */}
              {testerTab === 'special' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {[
                    {
                      id: 'charge' as const,
                      title: '1. 母联充电保护 (7.4.2)',
                      desc: '母联合闸充电至故障母线，不经复压闭锁，300ms 窗口内 20ms 瞬跳母联。',
                    },
                    {
                      id: 'deadzone' as const,
                      title: '2. 母联死区保护 (7.4.5)',
                      desc: '母联开关与母联 TA 间短路，母联已跳位但 TA 仍有流，延时 Tsq 跳另一母线。',
                    },
                    {
                      id: 'tiefail' as const,
                      title: '3. 母联失灵保护 (7.4.4)',
                      desc: '母差跳母联后母联拒动，母联持续有流且双母复压开放，延时 Tmsl 切双母。',
                    },
                    {
                      id: 'bf_br1' as const,
                      title: '4. 支路01断路器失灵 (7.4.7)',
                      desc: '外部失灵开入启动：0.15s 跟跳本线路 → 0.30s 跳母联 → 0.55s 切 I 母。',
                    },
                  ].map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => applySpecialTest(item.id)}
                      className="rounded border border-teal-300 bg-white p-2.5 text-left hover:bg-teal-50 transition"
                    >
                      <div className="font-bold text-teal-900">{item.title}</div>
                      <div className="mt-0.5 text-[10.5px] text-slate-600 leading-snug">{item.desc}</div>
                    </button>
                  ))}
                </div>
              )}

              {/* Tab 4: TA 极性接线图（说明书 3.2.2） */}
              {testerTab === 'wiring' && (
                <div className="overflow-x-auto rounded border border-slate-200 bg-white p-2">
                  <svg viewBox="0 0 520 185" className="w-full min-w-[440px] h-auto select-none">
                    <rect x={14} y={14} width={154} height={158} rx={6} fill="#f0fdfa" stroke="#0f766e" strokeWidth={1.8} />
                    <text x={91} y={32} textAnchor="middle" fontSize={11} fontWeight={800} fill="#115e59">PL915 母差测试仪</text>
                    <rect x={352} y={14} width={154} height={158} rx={6} fill="#f8fafc" stroke="#334155" strokeWidth={1.8} />
                    <text x={429} y={32} textAnchor="middle" fontSize={11} fontWeight={800} fill="#1e293b">RCS-915AB 背板</text>

                    {[
                      { y: 52, l: '支路1/2 电流 (*母线侧)', r: '1C/2C 支路交流插件', c: '#dc2626', desc: '同名端均指向母线侧' },
                      { y: 86, l: '母联 TA (*在 I 母侧)', r: '5C 母联交流插件', c: '#d97706', desc: 'I母小差+Iml / II母-Iml' },
                      { y: 120, l: 'I母 / II母 TV (57.7V)', r: '电压插件 (复压闭锁)', c: '#2563eb', desc: '经三位置切换把手接入' },
                      { y: 154, l: '刀闸/失灵开入与跳闸', r: '1A~4A 开入 / 1B~5B 出口', c: '#059669', desc: 'I/II母及母联分相跳闸' },
                    ].map((row) => (
                      <g key={row.y}>
                        <rect x={22} y={row.y - 10} width={138} height={20} rx={3} fill="#ffffff" stroke="#99f6e4" />
                        <text x={91} y={row.y + 3.5} textAnchor="middle" fontSize={9} fontWeight={700} fill="#0f766e">{row.l}</text>

                        <line x1={160} y1={row.y} x2={360} y2={row.y} stroke={row.c} strokeWidth={2} />
                        <circle cx={160} cy={row.y} r={3} fill={row.c} />
                        <circle cx={360} cy={row.y} r={3} fill={row.c} />
                        <text x={260} y={row.y - 4} textAnchor="middle" fontSize={8.8} fill="#475569">{row.desc}</text>

                        <rect x={360} y={row.y - 10} width={138} height={20} rx={3} fill="#ffffff" stroke="#cbd5e1" />
                        <text x={429} y={row.y + 3.5} textAnchor="middle" fontSize={9} fontWeight={700} fill="#334155">{row.r}</text>
                      </g>
                    ))}
                  </svg>
                </div>
              )}
            </div>
          </div>

          {/* 比率制动曲线（说明书图 3.2） + 检验记录表 */}
          <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2">
            <BusDiffRestraintChart
              settings={settings}
              bigDiff={evalRes.bigDiff}
              bus1Diff={evalRes.bus1Diff}
              bus2Diff={evalRes.bus2Diff}
              blocked={isAnyBlocked}
            />

            <div className="flex flex-col rounded-md border border-slate-300 bg-white p-2.5 shadow-xs text-xs">
              <div className="mb-2 flex items-center justify-between">
                <span className="flex items-center gap-1 font-bold text-slate-800">
                  <ClipboardCheck className="h-3.5 w-3.5 text-sky-700" />
                  母差整组校验记录 ({records.length})
                </span>
                {records.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setRecords([])}
                    className="inline-flex items-center gap-0.5 text-[11px] text-slate-400 hover:text-rose-600"
                  >
                    <Trash2 className="h-3 w-3" /> 清空
                  </button>
                )}
              </div>
              {records.length === 0 ? (
                <p className="py-10 text-center text-slate-400">
                  点击测试仪上方“区外穿越 / I母短路 / II母短路 / 母联死区 / 断路器失灵”或自动搜斜率，记录整组试验结果。
                </p>
              ) : (
                <div className="flex-1 overflow-y-auto max-h-[250px]">
                  <table className="w-full text-left font-mono-num text-[10.5px]">
                    <thead>
                      <tr className="border-b border-slate-200 text-slate-500 font-sans">
                        <th className="py-1">工况</th>
                        <th className="py-1">大差 Id/Ir</th>
                        <th className="py-1">小差/斜率</th>
                        <th className="py-1">出口</th>
                      </tr>
                    </thead>
                    <tbody>
                      {records.map((r) => (
                        <tr key={r.id} className="border-b border-slate-100">
                          <td className="py-1 font-sans text-slate-700">{r.caseName}</td>
                          <td className="py-1">{r.bigStr}</td>
                          <td className="py-1">{r.smallStr}</td>
                          <td className="py-1 font-sans font-semibold text-rose-700">{r.result}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* 底部可折叠 1000Hz 母差故障录波仪 */}
      <div className="overflow-hidden rounded-md border border-slate-400 bg-slate-900 shadow-xs">
        <button
          type="button"
          onClick={() => setRecorderOpen((v) => !v)}
          className="flex w-full items-center justify-between bg-slate-800 px-3 py-1.5 text-xs font-semibold text-sky-300 hover:bg-slate-700"
        >
          <span className="flex items-center gap-1.5">
            <Waves className="h-3.5 w-3.5" />
            RCS-915AB 母线故障录波仪（COMTRADE 兼容 · {waveData.samples.length > 0 ? `已捕获 ${waveData.samples.length} 点` : '执行试验自动录波'}）
          </span>
          {recorderOpen ? <ChevronDown className="h-4 w-4" /> : <ChevronUp className="h-4 w-4" />}
        </button>
        {recorderOpen && (
          <div className="h-[210px]">
            <FaultRecorder
              samples={waveData.samples}
              faultTriggerTimeSec={waveData.trigger}
              onClear={() => setWaveData({ samples: [], trigger: null })}
            />
          </div>
        )}
      </div>
    </div>
  );
};
