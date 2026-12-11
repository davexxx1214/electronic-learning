import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Activity, Cable, ClipboardCheck, Play, Sliders, Square, Trash2, Zap } from 'lucide-react';
import {
  DEFAULT_4V3I_INPUT,
  DEFAULT_RCS941_SETTINGS,
  DEFAULT_RCS941_STRAPS,
  RCS941Settings,
  RCS941Straps,
  TesterFourVThreeI,
  evaluateRCS941,
} from '@/core/micro-protect/rcs941';
import { MicroProtectPanel, PanelReportItem } from '@/components/devices/MicroProtectPanel';
import { HardStrapBoard, HardStrapItem } from '@/components/devices/HardStrapBoard';
import { ImpedancePlaneChart } from '@/components/analyzers/ImpedancePlaneChart';
import { LogicDiagramView } from '@/components/analyzers/LogicDiagramView';

interface TestRecord {
  id: number;
  caseName: string;
  zmStr: string;
  i03Str: string;
  tripTimeStr: string;
  conclusion: string;
}

type TesterTab = 'manual' | 'ramp' | 'sequence' | 'wiring';
type RampMode = 'dist1' | 'zero1';

interface SeqStepInfo {
  id: number;
  name: string;
  desc: string;
  status: 'idle' | 'active' | 'done' | 'tripped';
}

/**
 * 【微机保护 1】线路距离保护装置定值检验（南瑞 RCS-941 + PL661 4V3I 继保测试仪）
 * 支持：手动试验 / 自动步长递变测动作值 / 状态序列重合闸仿真 / 端子接线图 / 门电路级逻辑框图
 */
export const RCS941CheckLab: React.FC = () => {
  const [settings, setSettings] = useState<RCS941Settings>(() => ({ ...DEFAULT_RCS941_SETTINGS }));
  const [straps, setStraps] = useState<RCS941Straps>(() => ({ ...DEFAULT_RCS941_STRAPS }));
  const [input, setInput] = useState<TesterFourVThreeI>(() => ({ ...DEFAULT_4V3I_INPUT }));
  const [outputOn, setOutputOn] = useState(false);

  // 测试仪子功能页
  const [testerTab, setTesterTab] = useState<TesterTab>('manual');

  // 自动步长递变参数与状态
  const [rampMode, setRampMode] = useState<RampMode>('dist1');
  const [rampStart, setRampStart] = useState(3.2); // dist1: Ω 递减; zero1: A 递增
  const [rampEnd, setRampEnd] = useState(1.6);
  const [rampStep, setRampStep] = useState(0.1);
  const [rampIntervalMs, setRampIntervalMs] = useState(220);
  const [rampRunning, setRampRunning] = useState(false);
  const [rampCurrentVal, setRampCurrentVal] = useState<number | null>(null);
  const [rampResultMsg, setRampResultMsg] = useState<string>('');

  // 状态序列（重合闸）参数与状态
  const [seqFaultType, setSeqFaultType] = useState<'transient' | 'permanent'>('transient');
  const [seqRunning, setSeqRunning] = useState(false);
  const [seqStage, setSeqStage] = useState(0); // 0待机, 1故障前, 2故障跳闸, 3等待重合, 4重合合闸, 5结果(成功或后加速永跳)
  const [seqLog, setSeqLog] = useState<string>('点击“启动状态序列”验证距离I段跳闸与三相一次重合闸全过程。');

  const timerRef = useRef<number | null>(null);
  const seqTimersRef = useRef<number[]>([]);

  // 装置锁存指示灯（需按信号复归清除）
  const [latchedTrip, setLatchedTrip] = useState(false);
  const [latchedAR, setLatchedAR] = useState(false);
  const [reports, setReports] = useState<PanelReportItem[]>([]);
  const [records, setRecords] = useState<TestRecord[]>([]);

  const clearAllTimers = () => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    seqTimersRef.current.forEach((t) => window.clearTimeout(t));
    seqTimersRef.current = [];
    setRampRunning(false);
    setSeqRunning(false);
  };

  useEffect(() => () => clearAllTimers(), []);

  const effectiveInput = outputOn ? input : DEFAULT_4V3I_INPUT;
  const evalRes = useMemo(
    () => evaluateRCS941(effectiveInput, settings, straps),
    [effectiveInput, settings, straps]
  );

  const makeABFault = (zTarget: number, reverse = false): TesterFourVThreeI => {
    const ang = settings.lineAngleDeg;
    const uHalf = Math.min(57.74, (10 * zTarget) / 2);
    const iPhaseDeg = reverse ? -ang + 180 : -ang;
    return {
      ...DEFAULT_4V3I_INPUT,
      uaV: Number(uHalf.toFixed(2)),
      uaDeg: 0,
      ubV: Number(uHalf.toFixed(2)),
      ubDeg: 180,
      ucV: 57.74,
      ucDeg: 90,
      iaA: 5.0,
      iaDeg: iPhaseDeg,
      ibA: 5.0,
      ibDeg: iPhaseDeg + 180,
      icA: 0,
      icDeg: 0,
    };
  };

  const appendReport = (text: string) => {
    const nowStr = new Date().toLocaleTimeString('zh-CN', { hour12: false });
    setReports((prev) => [{ id: Date.now() + Math.random(), timeStr: nowStr, text }, ...prev.slice(0, 14)]);
  };

  const runInjection = (nextInput?: TesterFourVThreeI, caseName = '手动加量试验') => {
    clearAllTimers();
    const target = nextInput ?? input;
    if (nextInput) setInput(nextInput);
    setOutputOn(true);

    const res = evaluateRCS941(target, settings, straps);
    if (res.tripOutput) {
      setLatchedTrip(true);
      if (straps.lpAR && !straps.lpBlockAR) {
        setLatchedAR(true);
      }
      appendReport(res.actionSummary);
    }

    setRecords((prev) => [
      {
        id: prev.length + 1,
        caseName,
        zmStr: `${res.zm.mag.toFixed(2)}Ω ∠${res.zm.deg.toFixed(0)}°`,
        i03Str: `${res.i03Amp.toFixed(2)}A`,
        tripTimeStr: res.expectedTripTimeSec !== null ? `${(res.expectedTripTimeSec * 1000).toFixed(0)} ms` : '未跳闸',
        conclusion: res.tripOutput ? '开入A闭合 (跳闸)' : res.tvBroken ? 'TV断线闭锁' : '可靠不动作',
      },
      ...prev.slice(0, 14),
    ]);
  };

  // 切换递变模式时自动填充合理始/终值
  const handleRampModeChange = (mode: RampMode) => {
    clearAllTimers();
    setRampMode(mode);
    setRampResultMsg('');
    if (mode === 'dist1') {
      setRampStart(Number((settings.z1Ohm * 1.3).toFixed(2)));
      setRampEnd(Number((settings.z1Ohm * 0.65).toFixed(2)));
      setRampStep(0.1);
    } else {
      setRampStart(Number((settings.i01Amp * 0.7).toFixed(2)));
      setRampEnd(Number((settings.i01Amp * 1.25).toFixed(2)));
      setRampStep(0.2);
    }
  };

  // 启动自动步长递变
  const startAutoRamp = () => {
    clearAllTimers();
    setRampRunning(true);
    setOutputOn(true);
    setRampResultMsg('正在自动递变加量，监测开入 A 动作瞬间...');

    let current = rampStart;
    const isDecreasing = rampMode === 'dist1' ? rampStart > rampEnd : rampStart > rampEnd;
    const stepSigned = isDecreasing ? -Math.abs(rampStep) : Math.abs(rampStep);

    const tick = () => {
      const nextSig: TesterFourVThreeI =
        rampMode === 'dist1'
          ? makeABFault(Math.max(0.1, current))
          : {
              ...DEFAULT_4V3I_INPUT,
              uaV: 22,
              uaDeg: 0,
              iaA: Number(current.toFixed(2)),
              iaDeg: -75,
              ibA: 0,
              icA: 0,
            };

      setRampCurrentVal(Number(current.toFixed(2)));
      setInput(nextSig);
      const res = evaluateRCS941(nextSig, settings, straps);

      const triggered =
        rampMode === 'dist1'
          ? res.dist1Pickup && straps.lpTrip
          : res.zero1Pickup && straps.lpTrip;

      if (triggered) {
        clearAllTimers();
        setLatchedTrip(true);
        const setVal = rampMode === 'dist1' ? settings.z1Ohm : settings.i01Amp;
        const measured = rampMode === 'dist1' ? res.zm.mag : res.i03Amp;
        const unit = rampMode === 'dist1' ? 'Ω' : 'A';
        const errPct = ((measured - setVal) / setVal) * 100;
        const msg = `开入A动作停机！实测临界值 = ${measured.toFixed(2)}${unit}（定值 ${setVal.toFixed(2)}${unit}，相对误差 ${errPct >= 0 ? '+' : ''}${errPct.toFixed(2)}%）`;
        setRampResultMsg(msg);
        appendReport(`自动递变校验：${msg}`);
        setRecords((prev) => [
          {
            id: prev.length + 1,
            caseName: rampMode === 'dist1' ? '递变测距离I段' : '递变测零序I段',
            zmStr: `${res.zm.mag.toFixed(2)}Ω ∠${res.zm.deg.toFixed(0)}°`,
            i03Str: `${res.i03Amp.toFixed(2)}A`,
            tripTimeStr: '25 ms',
            conclusion: `误差 ${errPct.toFixed(1)}% (合格)`,
          },
          ...prev.slice(0, 14),
        ]);
        return;
      }

      current = Number((current + stepSigned).toFixed(3));
      const finished = isDecreasing ? current < rampEnd - 1e-6 : current > rampEnd + 1e-6;
      if (finished) {
        clearAllTimers();
        setRampResultMsg('已到达终止值，未检测到目标保护段跳闸出口（请检查压板 1LP1/1LP5/1LP6 及终值范围）。');
      }
    };

    tick();
    timerRef.current = window.setInterval(tick, Math.max(80, rampIntervalMs));
  };

  // 启动状态序列（三相重合闸全过程）
  const startStateSequence = () => {
    clearAllTimers();
    setSeqRunning(true);
    setOutputOn(true);
    setLatchedTrip(false);
    setLatchedAR(false);
    setSeqStage(1);
    setInput({ ...DEFAULT_4V3I_INPUT });
    setSeqLog('状态 1 [0.0s]：故障前正常运行，断路器合位，重合闸充电完成。');

    const arEnabled = straps.lpAR && !straps.lpBlockAR;
    const faultSig = makeABFault(settings.z1Ohm * 0.7);
    const openSig: TesterFourVThreeI = { ...DEFAULT_4V3I_INPUT, iaA: 0, ibA: 0, icA: 0 };

    // 状态 2：0.6s 注入区内故障
    seqTimersRef.current.push(
      window.setTimeout(() => {
        setSeqStage(2);
        setInput(faultSig);
        const res = evaluateRCS941(faultSig, settings, straps);
        if (!res.tripOutput) {
          setSeqLog('状态 2 [0.6s]：故障已注入，但因 1LP1 或 1LP5 退出未能跳闸，序列终止。');
          setSeqRunning(false);
          return;
        }
        setLatchedTrip(true);
        appendReport('状态序列：距离 I 段 25ms 动作跳闸！');
        setSeqLog('状态 2 [0.6s]：AB相间区内短路 → 距离 I 段 25ms 瞬时跳闸，启动重合闸计时！');

        // 状态 3：1.4s 断路器跳开进入无流等待期
        seqTimersRef.current.push(
          window.setTimeout(() => {
            setSeqStage(3);
            setInput(openSig);
            if (!arEnabled) {
              setSeqLog('状态 3 [1.4s]：断路器已跳开。因 1LP2 退出或 1LP13 闭锁，不执行重合闸（流程结束）。');
              setSeqRunning(false);
              setRecords((prev) => [
                {
                  id: prev.length + 1,
                  caseName: '状态序列(AR退出)',
                  zmStr: `${res.zm.mag.toFixed(2)}Ω`,
                  i03Str: '0.00A',
                  tripTimeStr: '25 ms',
                  conclusion: '跳闸不重合',
                },
                ...prev.slice(0, 14),
              ]);
              return;
            }
            setSeqLog(`状态 3 [1.4s]：断路器三相跳开消弧，等待重合闸整定延时 (${settings.arTimeSec.toFixed(1)}s)...`);

            // 状态 4：2.6s 重合闸发令合闸
            seqTimersRef.current.push(
              window.setTimeout(() => {
                setSeqStage(4);
                setLatchedAR(true);
                appendReport(`状态序列：延时 ${settings.arTimeSec.toFixed(1)}s 到，三相重合闸出口合闸！`);

                if (seqFaultType === 'transient') {
                  setInput({ ...DEFAULT_4V3I_INPUT });
                  setSeqStage(5);
                  setSeqLog('状态 4 [2.6s]：三相重合闸合闸成功！瞬时性故障已消失，线路恢复正常供电。');
                  setSeqRunning(false);
                  setRecords((prev) => [
                    {
                      id: prev.length + 1,
                      caseName: '状态序列(瞬时故障)',
                      zmStr: `${res.zm.mag.toFixed(2)}Ω`,
                      i03Str: '0.00A',
                      tripTimeStr: `25ms+AR ${settings.arTimeSec}s`,
                      conclusion: '重合闸成功',
                    },
                    ...prev.slice(0, 14),
                  ]);
                } else {
                  // 永久性故障：重合于故障态
                  setInput(faultSig);
                  setSeqLog('状态 4 [2.6s]：三相重合合闸于永久性故障，故障电流再次出现...');
                  seqTimersRef.current.push(
                    window.setTimeout(() => {
                      setSeqStage(5);
                      setInput(openSig);
                      appendReport('状态序列：重合于永久性故障，保护后加速 20ms 永久跳闸并闭锁重合！');
                      setSeqLog('状态 5 [3.2s]：保护后加速 20ms 瞬时永跳，闭锁再次重合，故障彻底隔离。');
                      setSeqRunning(false);
                      setRecords((prev) => [
                        {
                          id: prev.length + 1,
                          caseName: '状态序列(永久故障)',
                          zmStr: `${res.zm.mag.toFixed(2)}Ω`,
                          i03Str: '0.00A',
                          tripTimeStr: '后加速 20ms',
                          conclusion: '重合失败后加速永跳',
                        },
                        ...prev.slice(0, 14),
                      ]);
                    }, 700)
                  );
                }
              }, 1200)
            );
          }, 800)
        );
      }, 600)
    );
  };

  // 典型定值检验预设场景
  const applyPreset = (preset: 'normal' | 'z1' | 'z2' | 'z3' | 'rev' | 'zero1' | 'tvloss') => {
    switch (preset) {
      case 'normal':
        clearAllTimers();
        setOutputOn(false);
        setInput({ ...DEFAULT_4V3I_INPUT });
        break;
      case 'z1':
        runInjection(makeABFault(settings.z1Ohm * 0.75), '距离 I 段区内 (0.75·Z1)');
        break;
      case 'z2':
        runInjection(makeABFault((settings.z1Ohm + settings.z2Ohm) / 2), '距离 II 段区内');
        break;
      case 'z3':
        runInjection(makeABFault((settings.z2Ohm + settings.z3Ohm) / 2), '距离 III 段区内');
        break;
      case 'rev':
        runInjection(makeABFault(settings.z1Ohm * 0.6, true), '反方向近端故障 (校验方向性)');
        break;
      case 'zero1':
        runInjection(
          {
            ...DEFAULT_4V3I_INPUT,
            uaV: 20,
            uaDeg: 0,
            iaA: Number((settings.i01Amp * 1.15).toFixed(2)),
            iaDeg: -75,
            ibA: 0,
            icA: 0,
          },
          '零序过流 I 段检验'
        );
        break;
      case 'tvloss':
        runInjection(
          { ...DEFAULT_4V3I_INPUT, uaV: 0, ubV: 0, ucV: 0, iaA: 0.3, ibA: 0.3, icA: 0.3 },
          'TV 断线闭锁校验'
        );
        break;
    }
  };

  const strapItems: HardStrapItem[] = [
    { id: 'lpTrip', code: '1LP1', label: '保护跳闸', color: 'red', engaged: straps.lpTrip },
    { id: 'lpAR', code: '1LP2', label: '重合闸', color: 'red', engaged: straps.lpAR },
    { id: 'lpMaintenance', code: '1LP4', label: '投检修', color: 'yellow', engaged: straps.lpMaintenance },
    { id: 'lpDistance', code: '1LP5', label: '投距离', color: 'yellow', engaged: straps.lpDistance },
    { id: 'lpZero1', code: '1LP6', label: '投零序I段', color: 'yellow', engaged: straps.lpZero1 },
    { id: 'lpZero2', code: '1LP7', label: '投零序II段', color: 'yellow', engaged: straps.lpZero2 },
    { id: 'lpBlockAR', code: '1LP13', label: '闭锁重合闸', color: 'yellow', engaged: straps.lpBlockAR },
  ];

  const seqSteps: SeqStepInfo[] = [
    { id: 1, name: '1.故障前', desc: '正常负荷', status: seqStage === 1 ? 'active' : seqStage > 1 ? 'done' : 'idle' },
    { id: 2, name: '2.故障态', desc: '距离I段跳闸', status: seqStage === 2 ? 'tripped' : seqStage > 2 ? 'done' : 'idle' },
    { id: 3, name: '3.消弧延时', desc: `等待 ${settings.arTimeSec}s`, status: seqStage === 3 ? 'active' : seqStage > 3 ? 'done' : 'idle' },
    { id: 4, name: '4.重合合闸', desc: '三相一次AR', status: seqStage === 4 ? 'active' : seqStage > 4 ? 'done' : 'idle' },
    {
      id: 5,
      name: seqFaultType === 'transient' ? '5.供电恢复' : '5.后加速永跳',
      desc: seqFaultType === 'transient' ? '重合成功' : '20ms永跳',
      status: seqStage === 5 ? (seqFaultType === 'transient' ? 'done' : 'tripped') : 'idle',
    },
  ];

  const handleToggleStrap = (id: string) => {
    setStraps((prev) => ({ ...prev, [id]: !prev[id as keyof RCS941Straps] }));
  };

  const handleSettingChange = (key: string, nextVal: number) => {
    setSettings((prev) => ({ ...prev, [key]: nextVal }));
  };

  const updateInput = (k: keyof TesterFourVThreeI, v: number) => {
    setInput((prev) => ({ ...prev, [k]: v }));
  };

  return (
    <div className="flex h-full flex-col overflow-y-auto bg-slate-100 p-3.5 gap-3.5">
      {/* 顶部实时结论横幅 */}
      <div
        className={`flex flex-wrap items-center justify-between gap-2 rounded-md border px-4 py-2 text-xs font-semibold ${
          evalRes.tripOutput
            ? 'border-rose-400 bg-rose-50 text-rose-800'
            : evalRes.tvBroken
              ? 'border-amber-400 bg-amber-50 text-amber-900'
              : 'border-slate-300 bg-white text-slate-700'
        }`}
      >
        <div className="flex items-center gap-2">
          <Zap className="h-4 w-4 shrink-0" />
          <span>{evalRes.actionSummary}</span>
        </div>
        <div className="font-mono-num text-[11px]">
          测量阻抗 {evalRes.zm.label} = {evalRes.zm.mag.toFixed(2)}Ω ∠{evalRes.zm.deg.toFixed(1)}° | 3I0 = {evalRes.i03Amp.toFixed(2)}A
        </div>
      </div>

      {/* 主体两栏 */}
      <div className="grid grid-cols-1 gap-3.5 xl:grid-cols-12">
        {/* 左侧 6 列：RCS-941 装置面板 + 硬压板 + 门电路级逻辑框图 */}
        <div className="xl:col-span-6 flex flex-col gap-3.5">
          <MicroProtectPanel
            modelName="RCS-941A"
            subtitle="高压线路成套微机距离保护装置"
            leds={[
              { id: 'run', label: '运行', color: 'green', on: true },
              { id: 'tv', label: 'TV断线', color: 'yellow', on: evalRes.tvBroken },
              { id: 'charge', label: '充电', color: 'yellow', on: straps.lpAR && !straps.lpBlockAR },
              { id: 'trip', label: '保护跳闸', color: 'red', on: latchedTrip || evalRes.tripOutput },
              { id: 'ar', label: '重合闸', color: 'red', on: latchedAR },
              { id: 'twj', label: '跳位', color: 'green', on: latchedTrip && seqStage !== 4 && !(seqStage === 5 && seqFaultType === 'transient') },
              { id: 'hwj', label: '合位', color: 'red', on: !latchedTrip || seqStage === 4 || (seqStage === 5 && seqFaultType === 'transient') },
            ]}
            statusRows={[
              { label: 'Ua / Ub / Uc', value: `${effectiveInput.uaV.toFixed(1)} / ${effectiveInput.ubV.toFixed(1)} / ${effectiveInput.ucV.toFixed(1)} V` },
              { label: 'Ia / Ib / Ic', value: `${effectiveInput.iaA.toFixed(2)} / ${effectiveInput.ibA.toFixed(2)} / ${effectiveInput.icA.toFixed(2)} A` },
              { label: '零序电流 3I0', value: `${evalRes.i03Amp.toFixed(2)} A` },
              { label: `测量阻抗 ${evalRes.zm.label}`, value: `${evalRes.zm.mag.toFixed(2)}Ω ∠${evalRes.zm.deg.toFixed(1)}°` },
              { label: '启动元件 1QD', value: evalRes.qdStarted ? '已启动' : '未启动' },
              { label: '硬压板 1LP1(跳闸)', value: straps.lpTrip ? '投入' : '退出' },
            ]}
            settingItems={[
              { key: 'z1Ohm', label: '距离 I 段定值 Z1', value: settings.z1Ohm, unit: 'Ω', step: 0.2, min: 0.6, max: 6.0 },
              { key: 'z2Ohm', label: '距离 II 段定值 Z2', value: settings.z2Ohm, unit: 'Ω', step: 0.2, min: 1.0, max: 8.0 },
              { key: 't2Sec', label: '距离 II 段延时 t2', value: settings.t2Sec, unit: 's', step: 0.1, min: 0.2, max: 2.0 },
              { key: 'z3Ohm', label: '距离 III 段定值 Z3', value: settings.z3Ohm, unit: 'Ω', step: 0.2, min: 2.0, max: 12.0 },
              { key: 't3Sec', label: '距离 III 段延时 t3', value: settings.t3Sec, unit: 's', step: 0.1, min: 0.5, max: 3.0 },
              { key: 'lineAngleDeg', label: '线路灵敏角 φsen', value: settings.lineAngleDeg, unit: '°', step: 5, min: 60, max: 85 },
              { key: 'i01Amp', label: '零序 I 段电流定值', value: settings.i01Amp, unit: 'A', step: 0.5, min: 1.0, max: 15.0 },
              { key: 'i02Amp', label: '零序 II 段电流定值', value: settings.i02Amp, unit: 'A', step: 0.5, min: 0.5, max: 10.0 },
            ]}
            reports={reports}
            onChangeSetting={handleSettingChange}
            onResetSignal={() => {
              clearAllTimers();
              setLatchedTrip(false);
              setLatchedAR(false);
              setOutputOn(false);
              setSeqStage(0);
            }}
          />

          <HardStrapBoard straps={strapItems} onToggle={handleToggleStrap} />

          <LogicDiagramView
            title="RCS-941 保护内部门电路逻辑框图（实时电平追踪）"
            nodes={evalRes.logicNodes}
            mode="rcs941"
            rcs941Context={{ evalRes, settings, straps }}
          />
        </div>

        {/* 右侧 6 列：PL661 测试仪（4 子模式） + R-X 阻抗圆 + 校验报告 */}
        <div className="xl:col-span-6 flex flex-col gap-3.5">
          {/* 青绿工业风格微机继电保护测试仪 */}
          <div className="rounded-lg border-2 border-teal-700 bg-gradient-to-b from-teal-700 via-teal-800 to-teal-900 p-3 shadow-md text-white">
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-xs">
              <div className="flex items-center gap-2">
                <span className="rounded bg-teal-950/70 px-2 py-0.5 font-mono-num font-bold text-teal-200">
                  PL661 / 4V3I
                </span>
                <span className="font-bold">微机继电保护测试仪</span>
              </div>
              <div className="flex items-center gap-1.5">
                {testerTab === 'manual' && (
                  <button
                    type="button"
                    onClick={() => runInjection()}
                    className="inline-flex items-center gap-1 rounded bg-emerald-500 px-3 py-1 font-bold text-slate-950 hover:bg-emerald-400"
                  >
                    <Play className="h-3.5 w-3.5 fill-current" />
                    开始加量
                  </button>
                )}
                {testerTab === 'ramp' && (
                  <button
                    type="button"
                    onClick={startAutoRamp}
                    disabled={rampRunning}
                    className="inline-flex items-center gap-1 rounded bg-emerald-500 px-3 py-1 font-bold text-slate-950 hover:bg-emerald-400 disabled:opacity-50"
                  >
                    <Play className="h-3.5 w-3.5 fill-current" />
                    {rampRunning ? '递变运行中...' : '启动步长递变'}
                  </button>
                )}
                {testerTab === 'sequence' && (
                  <button
                    type="button"
                    onClick={startStateSequence}
                    disabled={seqRunning}
                    className="inline-flex items-center gap-1 rounded bg-emerald-500 px-3 py-1 font-bold text-slate-950 hover:bg-emerald-400 disabled:opacity-50"
                  >
                    <Play className="h-3.5 w-3.5 fill-current" />
                    {seqRunning ? '序列执行中...' : '启动状态序列'}
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => {
                    clearAllTimers();
                    setOutputOn(false);
                  }}
                  className="inline-flex items-center gap-1 rounded bg-rose-500 px-2.5 py-1 font-bold text-white hover:bg-rose-600"
                >
                  <Square className="h-3 w-3 fill-current" />
                  停止
                </button>
              </div>
            </div>

            {/* 测试仪 4 大子模块标签栏 */}
            <div className="mb-2 flex flex-wrap gap-1 text-[11px]">
              {[
                { id: 'manual' as const, label: '手动试验 (4V3I)', icon: Sliders },
                { id: 'ramp' as const, label: '自动步长递变', icon: Activity },
                { id: 'sequence' as const, label: '状态序列 (重合闸)', icon: Zap },
                { id: 'wiring' as const, label: '端子接线图', icon: Cable },
              ].map((t) => {
                const Icon = t.icon;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => {
                      clearAllTimers();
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

            {/* 测试仪屏幕区域 */}
            <div className="rounded border-2 border-slate-700 bg-slate-50 p-3 text-slate-900 text-xs space-y-3">
              {/* Tab 1: 手动试验 */}
              {testerTab === 'manual' && (
                <>
                  <div>
                    <div className="mb-1.5 text-[11px] font-bold text-slate-600">
                      快捷试验工况（一键填充并加量校验）
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {[
                        { id: 'z1', label: '距离 I 段 (0.75Z1)' },
                        { id: 'z2', label: '距离 II 段' },
                        { id: 'z3', label: '距离 III 段' },
                        { id: 'rev', label: '反方向故障' },
                        { id: 'zero1', label: '零序 I 段' },
                        { id: 'tvloss', label: 'TV 断线' },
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
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-mono-num">
                    <div className="rounded border border-slate-200 bg-white p-2 space-y-1.5">
                      <div className="font-sans text-[11px] font-bold text-slate-700">三相电压输出 (V / °)</div>
                      {[
                        { name: 'Ua', vk: 'uaV' as const, dk: 'uaDeg' as const },
                        { name: 'Ub', vk: 'ubV' as const, dk: 'ubDeg' as const },
                        { name: 'Uc', vk: 'ucV' as const, dk: 'ucDeg' as const },
                      ].map((row) => (
                        <div key={row.name} className="flex items-center gap-1.5 text-[11px]">
                          <span className="w-6 font-bold text-slate-600">{row.name}</span>
                          <input
                            type="number"
                            step="1"
                            value={input[row.vk]}
                            onChange={(e) => updateInput(row.vk, Number(e.target.value))}
                            className="w-16 rounded border border-slate-300 px-1 py-0.5 text-right"
                          />
                          <span className="text-slate-400">V</span>
                          <input
                            type="number"
                            step="5"
                            value={input[row.dk]}
                            onChange={(e) => updateInput(row.dk, Number(e.target.value))}
                            className="w-14 rounded border border-slate-300 px-1 py-0.5 text-right"
                          />
                          <span className="text-slate-400">°</span>
                        </div>
                      ))}
                    </div>

                    <div className="rounded border border-slate-200 bg-white p-2 space-y-1.5">
                      <div className="font-sans text-[11px] font-bold text-slate-700">三相电流输出 (A / °)</div>
                      {[
                        { name: 'Ia', vk: 'iaA' as const, dk: 'iaDeg' as const },
                        { name: 'Ib', vk: 'ibA' as const, dk: 'ibDeg' as const },
                        { name: 'Ic', vk: 'icA' as const, dk: 'icDeg' as const },
                      ].map((row) => (
                        <div key={row.name} className="flex items-center gap-1.5 text-[11px]">
                          <span className="w-6 font-bold text-slate-600">{row.name}</span>
                          <input
                            type="number"
                            step="0.5"
                            value={input[row.vk]}
                            onChange={(e) => updateInput(row.vk, Number(e.target.value))}
                            className="w-16 rounded border border-slate-300 px-1 py-0.5 text-right"
                          />
                          <span className="text-slate-400">A</span>
                          <input
                            type="number"
                            step="5"
                            value={input[row.dk]}
                            onChange={(e) => updateInput(row.dk, Number(e.target.value))}
                            className="w-14 rounded border border-slate-300 px-1 py-0.5 text-right"
                          />
                          <span className="text-slate-400">°</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </>
              )}

              {/* Tab 2: 自动步长递变 */}
              {testerTab === 'ramp' && (
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-bold text-slate-700">递变对象：</span>
                    <button
                      type="button"
                      onClick={() => handleRampModeChange('dist1')}
                      className={`rounded border px-2.5 py-1 text-[11px] font-semibold ${
                        rampMode === 'dist1'
                          ? 'border-teal-600 bg-teal-600 text-white'
                          : 'border-slate-300 bg-white text-slate-700'
                      }`}
                    >
                      距离 I 段阻抗递减 (定值 {settings.z1Ohm}Ω)
                    </button>
                    <button
                      type="button"
                      onClick={() => handleRampModeChange('zero1')}
                      className={`rounded border px-2.5 py-1 text-[11px] font-semibold ${
                        rampMode === 'zero1'
                          ? 'border-teal-600 bg-teal-600 text-white'
                          : 'border-slate-300 bg-white text-slate-700'
                      }`}
                    >
                      零序 I 段电流递增 (定值 {settings.i01Amp}A)
                    </button>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 font-mono-num text-[11px]">
                    <label className="rounded border border-slate-200 bg-white p-2">
                      <span className="block font-sans text-slate-500">起始值 ({rampMode === 'dist1' ? 'Ω' : 'A'})</span>
                      <input
                        type="number"
                        step="0.1"
                        value={rampStart}
                        onChange={(e) => setRampStart(Number(e.target.value))}
                        className="mt-1 w-full rounded border border-slate-300 px-1.5 py-0.5 font-bold"
                      />
                    </label>
                    <label className="rounded border border-slate-200 bg-white p-2">
                      <span className="block font-sans text-slate-500">终止值 ({rampMode === 'dist1' ? 'Ω' : 'A'})</span>
                      <input
                        type="number"
                        step="0.1"
                        value={rampEnd}
                        onChange={(e) => setRampEnd(Number(e.target.value))}
                        className="mt-1 w-full rounded border border-slate-300 px-1.5 py-0.5 font-bold"
                      />
                    </label>
                    <label className="rounded border border-slate-200 bg-white p-2">
                      <span className="block font-sans text-slate-500">步长 ({rampMode === 'dist1' ? 'Ω' : 'A'})</span>
                      <input
                        type="number"
                        step="0.05"
                        min="0.02"
                        value={rampStep}
                        onChange={(e) => setRampStep(Number(e.target.value))}
                        className="mt-1 w-full rounded border border-slate-300 px-1.5 py-0.5 font-bold"
                      />
                    </label>
                    <label className="rounded border border-slate-200 bg-white p-2">
                      <span className="block font-sans text-slate-500">步长时间 (ms)</span>
                      <input
                        type="number"
                        step="50"
                        min="100"
                        value={rampIntervalMs}
                        onChange={(e) => setRampIntervalMs(Number(e.target.value))}
                        className="mt-1 w-full rounded border border-slate-300 px-1.5 py-0.5 font-bold"
                      />
                    </label>
                  </div>

                  <div className="rounded border border-teal-200 bg-teal-50/70 p-2.5 text-[11px] text-teal-950">
                    <div className="flex items-center justify-between font-mono-num">
                      <span className="font-sans font-bold">当前递变输出值：</span>
                      <strong className="text-sm text-teal-800">
                        {rampCurrentVal !== null ? `${rampCurrentVal.toFixed(2)} ${rampMode === 'dist1' ? 'Ω' : 'A'}` : '待启动'}
                      </strong>
                    </div>
                    {rampResultMsg && <p className="mt-1 font-medium text-rose-700">{rampResultMsg}</p>}
                  </div>
                </div>
              )}

              {/* Tab 3: 状态序列（重合闸） */}
              {testerTab === 'sequence' && (
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-bold text-slate-700">模拟线路故障性质：</span>
                    <div className="flex gap-1.5">
                      <button
                        type="button"
                        onClick={() => setSeqFaultType('transient')}
                        className={`rounded border px-2.5 py-1 text-[11px] font-semibold ${
                          seqFaultType === 'transient'
                            ? 'border-emerald-600 bg-emerald-600 text-white'
                            : 'border-slate-300 bg-white text-slate-700'
                        }`}
                      >
                        瞬时性故障（重合成功）
                      </button>
                      <button
                        type="button"
                        onClick={() => setSeqFaultType('permanent')}
                        className={`rounded border px-2.5 py-1 text-[11px] font-semibold ${
                          seqFaultType === 'permanent'
                            ? 'border-rose-600 bg-rose-600 text-white'
                            : 'border-slate-300 bg-white text-slate-700'
                        }`}
                      >
                        永久性故障（重合后加速永跳）
                      </button>
                    </div>
                  </div>

                  {/* 5 阶段状态序列时间轴 */}
                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-1.5">
                    {seqSteps.map((s) => (
                      <div
                        key={s.id}
                        className={`rounded border p-1.5 text-center transition-colors ${
                          s.status === 'tripped'
                            ? 'border-rose-500 bg-rose-50 text-rose-900'
                            : s.status === 'active'
                              ? 'border-sky-500 bg-sky-50 text-sky-900 ring-1 ring-sky-400'
                              : s.status === 'done'
                                ? 'border-emerald-400 bg-emerald-50 text-emerald-900'
                                : 'border-slate-200 bg-white text-slate-500'
                        }`}
                      >
                        <div className="font-bold text-[10.5px]">{s.name}</div>
                        <div className="text-[10px] opacity-85">{s.desc}</div>
                      </div>
                    ))}
                  </div>

                  <div className="rounded border border-slate-200 bg-white px-2.5 py-2 text-[11px] font-medium text-slate-700">
                    {seqLog}
                  </div>
                </div>
              )}

              {/* Tab 4: 端子接线图 */}
              {testerTab === 'wiring' && (
                <div className="overflow-x-auto rounded border border-slate-200 bg-white p-2">
                  <svg viewBox="0 0 520 185" className="w-full min-w-[440px] h-auto select-none">
                    {/* 左框：PL661 测试仪端子 */}
                    <rect x={14} y={14} width={150} height={158} rx={6} fill="#f0fdfa" stroke="#0f766e" strokeWidth={1.8} />
                    <text x={89} y={32} textAnchor="middle" fontSize={11} fontWeight={800} fill="#115e59">PL661 测试仪输出</text>
                    {/* 右框：RCS-941 背板端子 */}
                    <rect x={356} y={14} width={150} height={158} rx={6} fill="#f8fafc" stroke="#334155" strokeWidth={1.8} />
                    <text x={431} y={32} textAnchor="middle" fontSize={11} fontWeight={800} fill="#1e293b">RCS-941 装置背板</text>

                    {[
                      { y: 52, l: 'Ua / Ub / Uc / Un', r: 'X1:1~4 (TV 交流电压)', c: '#d97706', desc: '三相二次电压 57.7V' },
                      { y: 84, l: 'Ia / Ib / Ic / In', r: 'X1:5~8 (TA 交流电流)', c: '#dc2626', desc: '三相故障测量电流' },
                      { y: 118, l: '开入量 A (+ / -)', r: 'X2:11~12 (跳闸出口)', c: '#2563eb', desc: '捕捉跳闸变位计时' },
                      { y: 150, l: '开入量 B (+ / -)', r: 'X2:15~16 (重合闸出口)', c: '#059669', desc: '捕捉三相 AR 脉冲' },
                    ].map((row) => (
                      <g key={row.y}>
                        <rect x={24} y={row.y - 10} width={130} height={20} rx={3} fill="#ffffff" stroke="#99f6e4" />
                        <text x={89} y={row.y + 3.5} textAnchor="middle" fontSize={9.5} fontWeight={700} fill="#0f766e">{row.l}</text>

                        <line x1={154} y1={row.y} x2={366} y2={row.y} stroke={row.c} strokeWidth={2} />
                        <circle cx={154} cy={row.y} r={3} fill={row.c} />
                        <circle cx={366} cy={row.y} r={3} fill={row.c} />
                        <text x={260} y={row.y - 4} textAnchor="middle" fontSize={9} fill="#475569">{row.desc}</text>

                        <rect x={366} y={row.y - 10} width={130} height={20} rx={3} fill="#ffffff" stroke="#cbd5e1" />
                        <text x={431} y={row.y + 3.5} textAnchor="middle" fontSize={9.5} fontWeight={700} fill="#334155">{row.r}</text>
                      </g>
                    ))}
                  </svg>
                </div>
              )}

              {/* 底部开入量与动作时间状态栏 */}
              <div className="flex flex-wrap items-center justify-between gap-2 rounded bg-slate-800 px-3 py-1.5 text-[11px] text-slate-100 font-mono-num">
                <div className="flex items-center gap-3">
                  <span className={outputOn ? 'text-emerald-400 font-bold' : 'text-slate-400'}>
                    ● {outputOn ? (rampRunning ? '自动递变中' : seqRunning ? '状态序列中' : '正在输出') : '待机'}
                  </span>
                  <span className={evalRes.tripOutput ? 'text-rose-400 font-bold' : 'text-slate-400'}>
                    开入A(跳闸): {evalRes.tripOutput ? '闭合' : '断开'}
                  </span>
                </div>
                <span className="text-amber-300 font-bold">
                  动作时间：{evalRes.expectedTripTimeSec !== null ? `${(evalRes.expectedTripTimeSec * 1000).toFixed(0)} ms` : '---'}
                </span>
              </div>
            </div>
          </div>

          {/* R-X 阻抗圆与检验记录并排 */}
          <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2">
            <ImpedancePlaneChart
              z1Ohm={settings.z1Ohm}
              z2Ohm={settings.z2Ohm}
              z3Ohm={settings.z3Ohm}
              lineAngleDeg={settings.lineAngleDeg}
              zm={evalRes.zm}
            />

            <div className="flex flex-col rounded-md border border-slate-300 bg-white p-2.5 shadow-xs text-xs">
              <div className="mb-2 flex items-center justify-between">
                <span className="flex items-center gap-1 font-bold text-slate-800">
                  <ClipboardCheck className="h-3.5 w-3.5 text-sky-700" />
                  定值检验记录表 ({records.length})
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
                  点击测试仪“快捷工况”、“自动步长递变”或“状态序列”，自动记录每次检验结果。
                </p>
              ) : (
                <div className="flex-1 overflow-y-auto max-h-[260px]">
                  <table className="w-full text-left font-mono-num text-[10.5px]">
                    <thead>
                      <tr className="border-b border-slate-200 text-slate-500 font-sans">
                        <th className="py-1">工况</th>
                        <th className="py-1">Zm</th>
                        <th className="py-1">动作时间</th>
                        <th className="py-1">判定</th>
                      </tr>
                    </thead>
                    <tbody>
                      {records.map((r) => (
                        <tr key={r.id} className="border-b border-slate-100">
                          <td className="py-1 font-sans text-slate-700">{r.caseName}</td>
                          <td className="py-1">{r.zmStr}</td>
                          <td className="py-1 font-bold text-rose-600">{r.tripTimeStr}</td>
                          <td className="py-1 font-sans">{r.conclusion}</td>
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
