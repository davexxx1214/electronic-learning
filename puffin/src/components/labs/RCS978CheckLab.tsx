import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Activity, Cable, ClipboardCheck, Flame, Play, RotateCcw, Sliders, Square, Trash2, Zap } from 'lucide-react';
import {
  DEFAULT_6I_INPUT,
  DEFAULT_RCS978_SETTINGS,
  DEFAULT_RCS978_STRAPS,
  RCS978Settings,
  RCS978Straps,
  TesterSixISignal,
  calcDiffThreshold,
  evaluateRCS978,
} from '@/core/micro-protect/rcs978';
import { MicroProtectPanel, PanelReportItem } from '@/components/devices/MicroProtectPanel';
import { HardStrapBoard, HardStrapItem } from '@/components/devices/HardStrapBoard';
import { DiffRestraintChart } from '@/components/analyzers/DiffRestraintChart';
import { LogicDiagramView } from '@/components/analyzers/LogicDiagramView';

interface DiffTestRecord {
  id: number;
  caseName: string;
  irA: number;
  idA: number;
  h2Pct: number;
  result: string;
}

type TesterTab978 = 'manual' | 'ramp' | 'wiring';
type MobileSectionTab = 'all' | 'tester' | 'panel' | 'logic';

interface RCS978CheckLabProps {
  /** 独立单页模式：隐藏特定厂商型号字样（如 RCS-978），并启用移动端增强交互 */
  standalone?: boolean;
}

/**
 * 【微机保护 3】变压器保护装置定值检验（微机变压器保护 + AD461 6V6I 测试仪 + 比率制动曲线）
 * 支持：手动六相试验 / 固定制动电流自动步长搜索差动门槛 / 6I 接线图 / 门电路级逻辑框图
 */
export const RCS978CheckLab: React.FC<RCS978CheckLabProps> = ({ standalone = false }) => {
  const [settings, setSettings] = useState<RCS978Settings>(() => ({ ...DEFAULT_RCS978_SETTINGS }));
  const [straps, setStraps] = useState<RCS978Straps>(() => ({ ...DEFAULT_RCS978_STRAPS }));
  const [input, setInput] = useState<TesterSixISignal>(() => ({ ...DEFAULT_6I_INPUT }));
  const [outputOn, setOutputOn] = useState(false);

  const [testerTab, setTesterTab] = useState<TesterTab978>('manual');
  const [mobileSection, setMobileSection] = useState<MobileSectionTab>('all');
  // 自动步长搜索制动曲线参数
  const [fixedIrA, setFixedIrA] = useState(2.0);
  const [idStartA, setIdStartA] = useState(0.2);
  const [idStepA, setIdStepA] = useState(0.1);
  const [rampRunning, setRampRunning] = useState(false);
  const [rampCurId, setRampCurId] = useState<number | null>(null);
  const [rampMsg, setRampMsg] = useState('');
  const rampTimerRef = useRef<number | null>(null);

  const [latchedTrip, setLatchedTrip] = useState(false);
  const [reports, setReports] = useState<PanelReportItem[]>([]);
  const [records, setRecords] = useState<DiffTestRecord[]>([]);

  const stopRamp = () => {
    if (rampTimerRef.current !== null) {
      window.clearInterval(rampTimerRef.current);
      rampTimerRef.current = null;
    }
    setRampRunning(false);
  };

  useEffect(() => () => stopRamp(), []);

  const effectiveInput = outputOn ? input : DEFAULT_6I_INPUT;
  const evalRes = useMemo(
    () => evaluateRCS978(effectiveInput, settings, straps),
    [effectiveInput, settings, straps]
  );

  const runTest = (nextInput?: TesterSixISignal, caseName = '6I 差动手动校验') => {
    stopRamp();
    const target = nextInput ?? input;
    if (nextInput) setInput(nextInput);
    setOutputOn(true);

    const res = evaluateRCS978(target, settings, straps);
    const nowStr = new Date().toLocaleTimeString('zh-CN', { hour12: false });
    if (res.tripOutput) {
      setLatchedTrip(true);
      setReports((prev) => [
        { id: Date.now() + Math.random(), timeStr: nowStr, text: res.actionSummary },
        ...prev.slice(0, 14),
      ]);
    }
    setRecords((prev) => [
      {
        id: prev.length + 1,
        caseName,
        irA: res.correspondingIrA,
        idA: res.maxIdA,
        h2Pct: target.harmonic2Pct,
        result: res.tripOutput ? '动作跳闸' : res.harmonicBlocked ? '二次谐波闭锁' : '制动不动作',
      },
      ...prev.slice(0, 14),
    ]);
  };

  /**
   * 固定制动电流 Ir，从 idStartA 步进增加差流 Id，自动搜索比率制动动作门槛点
   * 利用精确合成：I1 = (Ir + Id/2)∠0°；若 Ir >= Id/2 则 I2 = (Ir - Id/2)∠180°，否则 I2 = (Id/2 - Ir)∠0°
   * 恒满足 |I1 + I2| = Id 且 0.5|I1 - I2| = Ir
   */
  const startDiffRamp = () => {
    stopRamp();
    setRampRunning(true);
    setOutputOn(true);
    setRampMsg(`固定制动电流 Ir = ${fixedIrA.toFixed(1)} A，正在递增差流 Id 搜索动作门槛...`);

    let curId = idStartA;
    const step = Math.max(0.05, idStepA);
    const maxId = Math.max(settings.isdA + 0.5, calcDiffThreshold(fixedIrA, settings) * 1.6);

    const tick = () => {
      const ia1A = Number((fixedIrA + curId / 2).toFixed(3));
      const sameDir = curId / 2 > fixedIrA;
      const ia2A = Number(Math.abs(fixedIrA - curId / 2).toFixed(3));
      const ia2Deg = sameDir ? 0 : 180;

      const sig: TesterSixISignal = {
        ...DEFAULT_6I_INPUT,
        ia1A,
        ia1Deg: 0,
        ia2A,
        ia2Deg,
        harmonic2Pct: 0,
        heavyGasInput: false,
      };
      setRampCurId(Number(curId.toFixed(2)));
      setInput(sig);

      const res = evaluateRCS978(sig, settings, straps);
      if (res.tripOutput) {
        stopRamp();
        setLatchedTrip(true);
        const theo = calcDiffThreshold(fixedIrA, settings);
        const errPct = ((res.maxIdA - theo) / theo) * 100;
        const msg = `动作停机！Ir=${fixedIrA.toFixed(1)}A 时实测差动门槛 Id=${res.maxIdA.toFixed(2)}A（理论 ${theo.toFixed(2)}A，误差 ${errPct >= 0 ? '+' : ''}${errPct.toFixed(1)}%）`;
        setRampMsg(msg);
        const nowStr = new Date().toLocaleTimeString('zh-CN', { hour12: false });
        setReports((prev) => [{ id: Date.now() + Math.random(), timeStr: nowStr, text: msg }, ...prev.slice(0, 14)]);
        setRecords((prev) => [
          {
            id: prev.length + 1,
            caseName: `自动搜点(Ir=${fixedIrA.toFixed(1)}A)`,
            irA: res.correspondingIrA,
            idA: res.maxIdA,
            h2Pct: 0,
            result: `实测门槛 (误差${errPct.toFixed(1)}%)`,
          },
          ...prev.slice(0, 14),
        ]);
        return;
      }

      curId = Number((curId + step).toFixed(3));
      if (curId > maxId) {
        stopRamp();
        setRampMsg('已达到最大搜索差流仍未出口跳闸（请检查 1LP1 与 8LP1/8LP2 压板是否投入）。');
      }
    };

    tick();
    rampTimerRef.current = window.setInterval(tick, 180);
  };

  const applyPreset = (preset: 'through' | 'external' | 'internal' | 'inrush' | 'fast' | 'gas') => {
    switch (preset) {
      case 'through':
        runTest({ ...DEFAULT_6I_INPUT }, '正常穿越性负荷');
        break;
      case 'external':
        runTest(
          {
            ...DEFAULT_6I_INPUT,
            ia1A: 5.0,
            ia1Deg: 0,
            ia2A: 4.6,
            ia2Deg: 180,
            harmonic2Pct: 0,
            heavyGasInput: false,
          },
          '区外大短路穿越 (校验制动)'
        );
        break;
      case 'internal':
        runTest(
          {
            ...DEFAULT_6I_INPUT,
            ia1A: 2.5,
            ia1Deg: 0,
            ia2A: 1.5,
            ia2Deg: 0,
            harmonic2Pct: 0,
            heavyGasInput: false,
          },
          '主变区内短路 (比率差动)'
        );
        break;
      case 'inrush':
        runTest(
          {
            ...DEFAULT_6I_INPUT,
            ia1A: 3.0,
            ia1Deg: 0,
            ia2A: 0,
            harmonic2Pct: 22,
            heavyGasInput: false,
          },
          '励磁涌流 22%二次谐波'
        );
        break;
      case 'fast':
        runTest(
          {
            ...DEFAULT_6I_INPUT,
            ia1A: 7.2,
            ia1Deg: 0,
            ia2A: 0,
            harmonic2Pct: 18,
            heavyGasInput: false,
          },
          '严重内部短路 (差动速断)'
        );
        break;
      case 'gas':
        runTest({ ...DEFAULT_6I_INPUT, heavyGasInput: true }, '重瓦斯非电量试验');
        break;
    }
  };

  const strapItems: HardStrapItem[] = [
    { id: 'lpDiff', code: '1LP1', label: '比率差动', color: 'yellow', engaged: straps.lpDiff },
    { id: 'lpDiffFast', code: '1LP2', label: '差动速断', color: 'yellow', engaged: straps.lpDiffFast },
    { id: 'lpHarmonic2', code: '1LP3', label: '二次谐波制动', color: 'yellow', engaged: straps.lpHarmonic2 },
    { id: 'lpOvercurrent', code: '1LP4', label: '复压过流', color: 'yellow', engaged: straps.lpOvercurrent },
    { id: 'lpHeavyGas', code: '1LP5', label: '重瓦斯', color: 'yellow', engaged: straps.lpHeavyGas },
    { id: 'lpTripHigh', code: '8LP1', label: '跳高压侧', color: 'red', engaged: straps.lpTripHigh },
    { id: 'lpTripLow', code: '8LP2', label: '跳低压侧', color: 'red', engaged: straps.lpTripLow },
  ];

  const handleResetSignal = () => {
    stopRamp();
    setLatchedTrip(false);
    setOutputOn(false);
    setInput((prev) => ({ ...prev, heavyGasInput: false }));
  };

  const showPanel = mobileSection === 'all' || mobileSection === 'panel';
  const showTester = mobileSection === 'all' || mobileSection === 'tester';
  const showLogic = mobileSection === 'all' || mobileSection === 'logic';

  return (
    <div className="flex h-full flex-col overflow-y-auto bg-slate-100 p-2.5 sm:p-3.5 gap-3 sm:gap-3.5">
      {/* 顶部实时结论（移动端吸顶，滚动调参时始终可见保护动作结论与电气量） */}
      <div
        className={`sticky top-0 z-20 flex flex-col sm:flex-row sm:flex-wrap sm:items-center sm:justify-between gap-1.5 sm:gap-2 rounded-md border px-3 sm:px-4 py-2 text-xs font-semibold shadow-xs ${
          evalRes.tripOutput
            ? 'border-rose-400 bg-rose-50 text-rose-800'
            : evalRes.harmonicBlocked
              ? 'border-amber-400 bg-amber-50 text-amber-900'
              : 'border-slate-300 bg-white text-slate-700'
        }`}
      >
        <div className="flex items-start sm:items-center gap-1.5 min-w-0">
          <Zap className="mt-0.5 sm:mt-0 h-4 w-4 shrink-0" />
          <span className="leading-snug">{evalRes.actionSummary}</span>
        </div>
        <div className="flex items-center justify-between sm:justify-end gap-2">
          <div className="font-mono-num text-[11px] leading-tight">
            差流 Id={evalRes.maxIdA.toFixed(2)}A | 制动 Ir={evalRes.correspondingIrA.toFixed(2)}A | 门槛 {evalRes.thresholdAtWorkPointA.toFixed(2)}A
          </div>
          {(latchedTrip || outputOn) && (
            <button
              type="button"
              onClick={handleResetSignal}
              className="inline-flex shrink-0 items-center gap-1 rounded bg-slate-700 px-2 py-0.5 text-[11px] font-bold text-white hover:bg-slate-800 active:scale-95 xl:hidden"
            >
              <RotateCcw className="h-3 w-3" />
              复归
            </button>
          )}
        </div>
      </div>

      {/* 移动端视图快捷切换栏（桌面大屏自动隐藏，避免手机端反复长距离上下滚动） */}
      <div className="grid grid-cols-4 gap-1 rounded-lg border border-slate-300 bg-white p-1 text-[11px] font-semibold shadow-xs xl:hidden">
        {(
          [
            { id: 'all', label: '全部视图' },
            { id: 'tester', label: '测试与曲线' },
            { id: 'panel', label: '保护装置' },
            { id: 'logic', label: '逻辑与记录' },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setMobileSection(tab.id)}
            className={`rounded-md py-1.5 text-center transition-colors ${
              mobileSection === tab.id
                ? 'bg-[#144c7e] text-white shadow-xs'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-3 sm:gap-3.5 xl:grid-cols-12">
        {/* 左侧：保护装置面板 + 压板 + 门电路级逻辑框图 */}
        <div className={`xl:col-span-6 flex flex-col gap-3 sm:gap-3.5 ${!showPanel && !showLogic ? 'hidden xl:flex' : ''}`}>
          <div className={!showPanel ? 'hidden xl:block' : ''}>
            <MicroProtectPanel
              modelName={standalone ? '微机保护' : 'RCS-978H'}
              subtitle="变压器成套微机保护装置（差动 + 后备 + 非电量）"
              badgeText={standalone ? 'DIGITAL RELAY' : 'NARI-STYLE SIM'}
              leds={[
                { id: 'run', label: '运行', color: 'green', on: true },
                { id: 'h2', label: '谐波闭锁', color: 'yellow', on: evalRes.harmonicBlocked },
                {
                  id: 'diff',
                  label: '差动跳闸',
                  color: 'red',
                  on: latchedTrip || evalRes.diffFastAct || (evalRes.ratioDiffRawAct && !evalRes.harmonicBlocked),
                },
                { id: 'oc', label: '后备过流', color: 'red', on: evalRes.overcurrentAct },
                { id: 'gas', label: '重瓦斯', color: 'red', on: evalRes.heavyGasAct },
                { id: 'th', label: '跳高压侧', color: 'red', on: (latchedTrip || evalRes.tripOutput) && straps.lpTripHigh },
                { id: 'tl', label: '跳低压侧', color: 'red', on: (latchedTrip || evalRes.tripOutput) && straps.lpTripLow },
              ]}
              statusRows={[
                { label: 'A相 差流/制动', value: `${evalRes.phases.a.idA.toFixed(2)} / ${evalRes.phases.a.irA.toFixed(2)} A` },
                { label: 'B相 差流/制动', value: `${evalRes.phases.b.idA.toFixed(2)} / ${evalRes.phases.b.irA.toFixed(2)} A` },
                { label: 'C相 差流/制动', value: `${evalRes.phases.c.idA.toFixed(2)} / ${evalRes.phases.c.irA.toFixed(2)} A` },
                { label: '二次谐波占比', value: `${effectiveInput.harmonic2Pct.toFixed(0)} %` },
                { label: '重瓦斯开入', value: effectiveInput.heavyGasInput ? '动作' : '正常' },
              ]}
              settingItems={[
                { key: 'icdMinA', label: '差动启动 Icdqd', value: settings.icdMinA, unit: 'A', step: 0.1, min: 0.2, max: 2.0 },
                { key: 'isdA', label: '差动速断 Isd', value: settings.isdA, unit: 'A', step: 0.5, min: 3.0, max: 12.0 },
                { key: 'irKneeA', label: '制动拐点 Ir0', value: settings.irKneeA, unit: 'A', step: 0.2, min: 0.4, max: 3.0 },
                { key: 'slopeK1', label: '制动斜率 K1', value: settings.slopeK1, unit: '', step: 0.05, min: 0.2, max: 0.8 },
                { key: 'harmonic2BlockPct', label: '二次谐波制动比', value: settings.harmonic2BlockPct, unit: '%', step: 1, min: 10, max: 25 },
                { key: 'overcurrentA', label: '高压侧过流定值', value: settings.overcurrentA, unit: 'A', step: 0.5, min: 1.5, max: 10.0 },
              ]}
              reports={reports}
              onChangeSetting={(k, v) => setSettings((prev) => ({ ...prev, [k]: v }))}
              onResetSignal={handleResetSignal}
            />
          </div>

          <div className={!showPanel ? 'hidden xl:block' : ''}>
            <HardStrapBoard
              title={standalone ? '变压器差动/非电量及各侧出口硬压板' : 'RCS-978 差动/非电量及各侧出口硬压板'}
              straps={strapItems}
              onToggle={(id) => setStraps((prev) => ({ ...prev, [id]: !prev[id as keyof RCS978Straps] }))}
            />
          </div>

          <div className={!showLogic ? 'hidden xl:block' : ''}>
            <LogicDiagramView
              title={standalone ? '变压器差动保护门电路逻辑框图' : 'RCS-978 变压器差动保护门电路逻辑框图'}
              nodes={evalRes.logicNodes}
              mode="rcs978"
              rcs978Context={{ evalRes, settings, straps }}
            />
          </div>
        </div>

        {/* 右侧：AD461 测试仪（3 子模式） + Id-Ir 比率制动曲线 + 检验表 */}
        <div className={`xl:col-span-6 flex flex-col gap-3 sm:gap-3.5 ${!showTester && !showLogic ? 'hidden xl:flex' : ''}`}>
          <div className={`${!showTester ? 'hidden xl:block' : ''} rounded-lg border-2 border-teal-700 bg-gradient-to-b from-teal-700 via-teal-800 to-teal-900 p-2.5 sm:p-3 shadow-md text-white`}>
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-xs">
              <div className="flex items-center gap-2">
                <span className="rounded bg-teal-950/70 px-2 py-0.5 font-mono-num font-bold text-teal-200">
                  AD461 / 6V6I
                </span>
                <span className="font-bold">六相微机继电保护测试仪</span>
              </div>
              <div className="flex items-center gap-1.5">
                {testerTab === 'manual' && (
                  <button
                    type="button"
                    onClick={() => runTest()}
                    className="inline-flex items-center gap-1 rounded bg-emerald-500 px-3 py-1 font-bold text-slate-950 hover:bg-emerald-400"
                  >
                    <Play className="h-3.5 w-3.5 fill-current" />
                    施加六相电流
                  </button>
                )}
                {testerTab === 'ramp' && (
                  <button
                    type="button"
                    onClick={startDiffRamp}
                    disabled={rampRunning}
                    className="inline-flex items-center gap-1 rounded bg-emerald-500 px-3 py-1 font-bold text-slate-950 hover:bg-emerald-400 disabled:opacity-50"
                  >
                    <Play className="h-3.5 w-3.5 fill-current" />
                    {rampRunning ? '搜索门槛中...' : '启动步长搜索'}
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

            {/* 3 个子模式页签 */}
            <div className="mb-2 flex flex-wrap gap-1 text-[11px]">
              {[
                { id: 'manual' as const, label: '手动差动试验 (6I)', icon: Sliders },
                { id: 'ramp' as const, label: '自动步长搜制动门槛', icon: Activity },
                { id: 'wiring' as const, label: '6I 差动接线图', icon: Cable },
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
              {/* Tab 1: 手动差动 */}
              {testerTab === 'manual' && (
                <>
                  <div className="grid grid-cols-2 gap-1.5 sm:flex sm:flex-wrap">
                    {[
                      { id: 'through', label: '正常穿越负荷' },
                      { id: 'external', label: '区外大电流穿越' },
                      { id: 'internal', label: '区内故障 (差动动作)' },
                      { id: 'inrush', label: '励磁涌流 (22%谐波)' },
                      { id: 'fast', label: '差动速断' },
                      { id: 'gas', label: '模拟重瓦斯' },
                    ].map((b) => (
                      <button
                        key={b.id}
                        type="button"
                        onClick={() => applyPreset(b.id as Parameters<typeof applyPreset>[0])}
                        className="rounded border border-teal-300 bg-teal-50 px-2 py-1.5 sm:py-1 text-[11px] font-semibold text-teal-900 hover:bg-teal-100 active:scale-95"
                      >
                        {b.label}
                      </button>
                    ))}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-mono-num">
                    <div className="rounded border border-slate-200 bg-white p-2 space-y-1.5">
                      <div className="font-sans text-[11px] font-bold text-slate-700">第一组：高压侧 A 相 (Ia1)</div>
                      <div className="flex items-center justify-between text-[11px]">
                        <span>幅值</span>
                        <strong>{input.ia1A.toFixed(1)} A</strong>
                      </div>
                      <input
                        type="range"
                        min={0}
                        max={9}
                        step={0.1}
                        value={input.ia1A}
                        onChange={(e) => setInput((p) => ({ ...p, ia1A: Number(e.target.value) }))}
                        className="w-full accent-teal-600"
                      />
                      <div className="flex items-center justify-between text-[11px]">
                        <span>相位</span>
                        <strong>{input.ia1Deg}°</strong>
                      </div>
                      <input
                        type="range"
                        min={-180}
                        max={180}
                        step={15}
                        value={input.ia1Deg}
                        onChange={(e) => setInput((p) => ({ ...p, ia1Deg: Number(e.target.value) }))}
                        className="w-full accent-teal-600"
                      />
                    </div>

                    <div className="rounded border border-slate-200 bg-white p-2 space-y-1.5">
                      <div className="font-sans text-[11px] font-bold text-slate-700">第二组：低压侧 A 相 (Ia2)</div>
                      <div className="flex items-center justify-between text-[11px]">
                        <span>幅值</span>
                        <strong>{input.ia2A.toFixed(1)} A</strong>
                      </div>
                      <input
                        type="range"
                        min={0}
                        max={9}
                        step={0.1}
                        value={input.ia2A}
                        onChange={(e) => setInput((p) => ({ ...p, ia2A: Number(e.target.value) }))}
                        className="w-full accent-sky-600"
                      />
                      <div className="flex items-center justify-between text-[11px]">
                        <span>相位（穿越=180° / 区内=0°）</span>
                        <strong>{input.ia2Deg}°</strong>
                      </div>
                      <input
                        type="range"
                        min={-180}
                        max={180}
                        step={15}
                        value={input.ia2Deg}
                        onChange={(e) => setInput((p) => ({ ...p, ia2Deg: Number(e.target.value) }))}
                        className="w-full accent-sky-600"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    <div className="rounded border border-slate-200 bg-white p-2 text-[11px]">
                      <div className="flex justify-between font-mono-num">
                        <span className="font-sans font-semibold text-slate-700">叠加二次谐波含量</span>
                        <strong className={input.harmonic2Pct >= settings.harmonic2BlockPct ? 'text-amber-700' : 'text-slate-700'}>
                          {input.harmonic2Pct}%（门槛 {settings.harmonic2BlockPct}%）
                        </strong>
                      </div>
                      <input
                        type="range"
                        min={0}
                        max={35}
                        step={1}
                        value={input.harmonic2Pct}
                        onChange={(e) => setInput((p) => ({ ...p, harmonic2Pct: Number(e.target.value) }))}
                        className="mt-1 w-full accent-amber-600"
                      />
                    </div>

                    <div className="flex items-center justify-between rounded border border-slate-200 bg-white p-2 text-[11px]">
                      <span className="flex items-center gap-1 font-semibold text-slate-700">
                        <Flame className="h-3.5 w-3.5 text-rose-600" />
                        本体重瓦斯开入
                      </span>
                      <button
                        type="button"
                        onClick={() => setInput((p) => ({ ...p, heavyGasInput: !p.heavyGasInput }))}
                        className={`rounded px-2.5 py-1 font-bold ${
                          input.heavyGasInput ? 'bg-rose-600 text-white' : 'bg-slate-200 text-slate-700'
                        }`}
                      >
                        {input.heavyGasInput ? '已触发动作' : '正常未动作'}
                      </button>
                    </div>
                  </div>
                </>
              )}

              {/* Tab 2: 自动步长搜制动门槛 */}
              {testerTab === 'ramp' && (
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                    <span className="font-bold text-slate-700">快捷设定制动点 Ir：</span>
                    {[0.5, 1.5, 2.5, 4.0].map((v) => (
                      <button
                        key={v}
                        type="button"
                        onClick={() => setFixedIrA(v)}
                        className={`rounded border px-2 py-0.5 font-mono-num font-bold ${
                          fixedIrA === v
                            ? 'border-teal-600 bg-teal-600 text-white'
                            : 'border-slate-300 bg-white text-slate-700'
                        }`}
                      >
                        Ir = {v.toFixed(1)}A
                      </button>
                    ))}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 font-mono-num text-[11px]">
                    <label className="rounded border border-slate-200 bg-white p-2">
                      <span className="block font-sans text-slate-500">固定制动 Ir (A)</span>
                      <input
                        type="number"
                        step="0.2"
                        min="0"
                        max="6"
                        value={fixedIrA}
                        onChange={(e) => setFixedIrA(Number(e.target.value))}
                        className="mt-1 w-full rounded border border-slate-300 px-1.5 py-0.5 font-bold"
                      />
                    </label>
                    <label className="rounded border border-slate-200 bg-white p-2">
                      <span className="block font-sans text-slate-500">起始差流 Id (A)</span>
                      <input
                        type="number"
                        step="0.1"
                        min="0"
                        value={idStartA}
                        onChange={(e) => setIdStartA(Number(e.target.value))}
                        className="mt-1 w-full rounded border border-slate-300 px-1.5 py-0.5 font-bold"
                      />
                    </label>
                    <label className="rounded border border-slate-200 bg-white p-2">
                      <span className="block font-sans text-slate-500">差流步长 ΔId (A)</span>
                      <input
                        type="number"
                        step="0.05"
                        min="0.05"
                        value={idStepA}
                        onChange={(e) => setIdStepA(Number(e.target.value))}
                        className="mt-1 w-full rounded border border-slate-300 px-1.5 py-0.5 font-bold"
                      />
                    </label>
                  </div>

                  <div className="rounded border border-teal-200 bg-teal-50/70 p-2.5 text-[11px] text-teal-950">
                    <div className="flex flex-wrap items-center justify-between gap-2 font-mono-num">
                      <span className="font-sans font-bold">
                        理论门槛 Id_op({fixedIrA.toFixed(1)}A) = {calcDiffThreshold(fixedIrA, settings).toFixed(2)} A
                      </span>
                      <strong className="text-teal-800">
                        当前扫描差流：{rampCurId !== null ? `${rampCurId.toFixed(2)} A` : '待启动'}
                      </strong>
                    </div>
                    {rampMsg && <p className="mt-1 font-medium text-rose-700">{rampMsg}</p>}
                  </div>
                </div>
              )}

              {/* Tab 3: 6I 差动接线图 */}
              {testerTab === 'wiring' && (
                <div className="overflow-x-auto rounded border border-slate-200 bg-white p-2">
                  <svg viewBox="0 0 520 185" className="w-full min-w-[440px] h-auto select-none">
                    <rect x={14} y={14} width={154} height={158} rx={6} fill="#f0fdfa" stroke="#0f766e" strokeWidth={1.8} />
                    <text x={91} y={32} textAnchor="middle" fontSize={11} fontWeight={800} fill="#115e59">AD461 六相测试仪</text>
                    <rect x={352} y={14} width={154} height={158} rx={6} fill="#f8fafc" stroke="#334155" strokeWidth={1.8} />
                    <text x={429} y={32} textAnchor="middle" fontSize={11} fontWeight={800} fill="#1e293b">
                      {standalone ? '变压器保护装置背板' : 'RCS-978 装置背板'}
                    </text>

                    {[
                      { y: 54, l: '第1组 Ia1/Ib1/Ic1', r: 'X1:1~6 (高压侧 TA)', c: '#dc2626', desc: '模拟主变高压侧电流' },
                      { y: 88, l: '第2组 Ia2/Ib2/Ic2', r: 'X2:1~6 (低压侧 TA)', c: '#2563eb', desc: '模拟主变低压侧电流' },
                      { y: 122, l: '开出接点 (重瓦斯)', r: 'X4:3~4 (非电量开入)', c: '#d97706', desc: '重瓦斯直跳回路模拟' },
                      { y: 154, l: '开入量 A / B', r: 'X5:1~4 (高/低压跳闸)', c: '#059669', desc: '采集各侧跳闸变位' },
                    ].map((row) => (
                      <g key={row.y}>
                        <rect x={22} y={row.y - 10} width={138} height={20} rx={3} fill="#ffffff" stroke="#99f6e4" />
                        <text x={91} y={row.y + 3.5} textAnchor="middle" fontSize={9.5} fontWeight={700} fill="#0f766e">{row.l}</text>

                        <line x1={160} y1={row.y} x2={360} y2={row.y} stroke={row.c} strokeWidth={2} />
                        <circle cx={160} cy={row.y} r={3} fill={row.c} />
                        <circle cx={360} cy={row.y} r={3} fill={row.c} />
                        <text x={260} y={row.y - 4} textAnchor="middle" fontSize={9} fill="#475569">{row.desc}</text>

                        <rect x={360} y={row.y - 10} width={138} height={20} rx={3} fill="#ffffff" stroke="#cbd5e1" />
                        <text x={429} y={row.y + 3.5} textAnchor="middle" fontSize={9.5} fontWeight={700} fill="#334155">{row.r}</text>
                      </g>
                    ))}
                  </svg>
                </div>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:gap-3.5 md:grid-cols-2">
            <div className={!showTester ? 'hidden xl:block' : ''}>
              <DiffRestraintChart
                settings={settings}
                workIrA={evalRes.correspondingIrA}
                workIdA={evalRes.maxIdA}
                harmonicBlocked={evalRes.harmonicBlocked}
                tripOutput={evalRes.tripOutput}
              />
            </div>

            <div className={`${!showLogic ? 'hidden xl:flex' : 'flex'} flex-col rounded-md border border-slate-300 bg-white p-2.5 shadow-xs text-xs`}>
              <div className="mb-2 flex items-center justify-between">
                <span className="flex items-center gap-1 font-bold text-slate-800">
                  <ClipboardCheck className="h-3.5 w-3.5 text-sky-700" />
                  差动定值校验记录 ({records.length})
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
                  使用“手动差动试验”或“自动步长搜制动门槛”，自动记录制动曲线实测动作点。
                </p>
              ) : (
                <div className="flex-1 overflow-y-auto max-h-[240px]">
                  <table className="w-full text-left font-mono-num text-[10.5px]">
                    <thead>
                      <tr className="border-b border-slate-200 text-slate-500 font-sans">
                        <th className="py-1">工况</th>
                        <th className="py-1">Ir/Id</th>
                        <th className="py-1">2次谐波</th>
                        <th className="py-1">结果</th>
                      </tr>
                    </thead>
                    <tbody>
                      {records.map((r) => (
                        <tr key={r.id} className="border-b border-slate-100">
                          <td className="py-1 font-sans text-slate-700">{r.caseName}</td>
                          <td className="py-1">{r.irA.toFixed(1)}/{r.idA.toFixed(1)}</td>
                          <td className="py-1">{r.h2Pct}%</td>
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
    </div>
  );
};
