import React, { Suspense, lazy, useMemo, useState } from 'react';
import { Box, ChevronDown, ChevronUp, LayoutGrid, Power, RotateCcw, Sliders, Waves, Zap, ZapOff } from 'lucide-react';
import {
  DEFAULT_SUBSTATION_FAULT_PARAMS,
  INITIAL_SUBSTATION_BREAKERS,
  SubstationBreakers,
  SubstationFaultId,
  SubstationFaultParams,
  SubstationFaultType,
  evaluateSubstation,
} from '@/core/power/substationSim';
import { MicroProtectPanel, PanelReportItem } from '@/components/devices/MicroProtectPanel';
import { HardStrapBoard, HardStrapItem } from '@/components/devices/HardStrapBoard';
import { FaultRecorder } from '@/components/analyzers/FaultRecorder';
import { synthesizeFaultWaveforms } from '@/core/recorder/synthWaveform';
import { ComtradeSample } from '@/core/relay/threeStageProtection';

// 路由/视图级懒加载 3D 变电站沙盘，避免拖慢非 3D 实验的首屏速度
const Substation3DSandbox = lazy(() => import('@/components/sandbox3d/Substation3DSandbox'));

interface SubstationIntegratedLabProps {
  variant: 'line-941' | 'trans-978';
}

/**
 * 220kV / 110kV / 11kV 变电站一次回路与微机保护综合联动实验台
 * 同时承接：【微机保护 2】线路距离保护综合实验（RCS-941） 与 【微机保护 4】变压器保护综合实验（RCS-978）
 */
export const SubstationIntegratedLab: React.FC<SubstationIntegratedLabProps> = ({ variant }) => {
  const isLine = variant === 'line-941';

  const [viewMode, setViewMode] = useState<'2d' | '3d'>('2d');
  const [breakers, setBreakers] = useState<SubstationBreakers>(() => ({
    ...INITIAL_SUBSTATION_BREAKERS,
  }));
  const [fault, setFault] = useState<SubstationFaultId>('none');
  const [faultParams, setFaultParams] = useState<SubstationFaultParams>(() => ({
    ...DEFAULT_SUBSTATION_FAULT_PARAMS,
  }));
  const [latchedTrip, setLatchedTrip] = useState(false);
  const [latchedHarmonicBlock, setLatchedHarmonicBlock] = useState(false);
  const [reports, setReports] = useState<PanelReportItem[]>([]);

  // 倒闸四位置操作态记录（预分/分位/预合/合位）
  const [lastSwitchInfo, setLastSwitchInfo] = useState<string>('全站运行态：220kV 母联 QF2 合位，主变三侧合位');

  // 故障录波数据与折叠状态（桌面默认展开、手机默认折叠）
  const [waveData, setWaveData] = useState<{ samples: ComtradeSample[]; trigger: number | null }>({
    samples: [],
    trigger: null,
  });
  const [recorderOpen, setRecorderOpen] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1024 : true
  );

  // 装置定值与硬压板状态
  const [settings, setSettings] = useState({
    z1Ohm: 2.4,
    z2Ohm: 3.6,
    icdMinA: 0.6,
    h2Pct: 15,
  });

  const [lineStraps, setLineStraps] = useState({
    lpTrip: true,
    lpAR: true,
    lpDistance: true,
    lpZero1: true,
  });

  const [transStraps, setTransStraps] = useState({
    lpDiff: true,
    lpHarmonic2: true,
    lpHeavyGas: true,
    lpTripHigh: true,
    lpTripMid: true,
    lpTripLow: true,
  });

  const status = useMemo(
    () => evaluateSubstation(breakers, fault, faultParams),
    [breakers, fault, faultParams]
  );

  const addReport = (text: string) => {
    const timeStr = new Date().toLocaleTimeString('zh-CN', { hour12: false });
    setReports((prev) => [{ id: Date.now() + Math.random(), timeStr, text }, ...prev.slice(0, 14)]);
  };

  /** 生成当前故障工况的 1000Hz 三相故障录波 */
  const generateWave = (
    ikAmp: number,
    ft: SubstationFaultType,
    tripTimeSec: number | null,
    tripStage: 1 | 2 | 3 | null
  ) => {
    const baseKv = isLine ? 63.5 : 127.0; // 相电压有效值
    const faultI =
      ft === 'ABC'
        ? {
            a: { mag: ikAmp, deg: -75 },
            b: { mag: ikAmp, deg: 165 },
            c: { mag: ikAmp, deg: 45 },
          }
        : ft === 'BC'
          ? {
              a: { mag: 320, deg: -20 },
              b: { mag: ikAmp, deg: -165 },
              c: { mag: ikAmp, deg: 15 },
            }
          : {
              a: { mag: ikAmp, deg: -75 },
              b: { mag: 320, deg: -140 },
              c: { mag: 320, deg: 100 },
            };

    const faultU =
      ft === 'ABC'
        ? {
            a: { mag: baseKv * 0.25, deg: 0 },
            b: { mag: baseKv * 0.25, deg: -120 },
            c: { mag: baseKv * 0.25, deg: 120 },
          }
        : ft === 'BC'
          ? {
              a: { mag: baseKv, deg: 0 },
              b: { mag: baseKv * 0.45, deg: -150 },
              c: { mag: baseKv * 0.45, deg: 150 },
            }
          : {
              a: { mag: baseKv * 0.22, deg: 0 },
              b: { mag: baseKv * 0.95, deg: -120 },
              c: { mag: baseKv * 0.95, deg: 120 },
            };

    const rec = synthesizeFaultWaveforms({
      preCurrentA: 420,
      preVoltageKv: baseKv,
      faultI,
      faultU,
      tripTimeSec,
      tripStage,
    });
    setWaveData({ samples: rec.samples, trigger: rec.faultTriggerTimeSec });
  };

  /** 注入故障并实时联动微机保护装置动作跳闸 */
  const injectFault = (nextFault: SubstationFaultId) => {
    setFault(nextFault);
    setLatchedHarmonicBlock(false);
    if (nextFault === 'none') {
      addReport('故障已清除，可操作控制把手恢复送电。');
      return;
    }

    const st = evaluateSubstation(breakers, nextFault, faultParams);
    const ikAmp = Math.max(450, Math.round(st.faultCurrentKa * 1000));
    const ftLabel = faultParams.faultType === 'ABC' ? '三相' : faultParams.faultType === 'BC' ? '两相' : '单相接地';

    if (isLine) {
      if (nextFault === 'line_L3') {
        if (!st.l3Live) {
          addReport('线路 L3 当前处于停电状态（QF3 已分闸或母线失压），保护无故障电流。');
          return;
        }
        if (lineStraps.lpDistance && lineStraps.lpTrip && st.l3ZmOhm <= settings.z1Ohm) {
          setBreakers((prev) => ({ ...prev, QF3: false }));
          setLatchedTrip(true);
          addReport(
            `RCS-941 距离 I 段动作 [${ftLabel} @${faultParams.locationPct}%, Rf=${faultParams.rfOhm}Ω, Zm=${st.l3ZmOhm}Ω ≤ ${settings.z1Ohm}Ω]，30ms 跳开 QF3！`
          );
          generateWave(ikAmp, faultParams.faultType, 0.03, 1);
        } else if (lineStraps.lpDistance && lineStraps.lpTrip && st.l3ZmOhm <= settings.z2Ohm) {
          setBreakers((prev) => ({ ...prev, QF3: false }));
          setLatchedTrip(true);
          addReport(
            `RCS-941 距离 II 段动作 [${ftLabel} @${faultParams.locationPct}%, Rf=${faultParams.rfOhm}Ω, Zm=${st.l3ZmOhm}Ω ≤ ${settings.z2Ohm}Ω]，0.50s 跳开 QF3！`
          );
          generateWave(ikAmp, faultParams.faultType, 0.5, 2);
        } else if (!lineStraps.lpTrip) {
          addReport(`RCS-941 测量阻抗 Zm=${st.l3ZmOhm}Ω，但 1LP1 跳闸压板未投入，未跳开 QF3！`);
          generateWave(ikAmp, faultParams.faultType, null, null);
        } else {
          addReport(
            `RCS-941 未动作（Zm=${st.l3ZmOhm}Ω 超出 II 段定值 ${settings.z2Ohm}Ω 或距离压板退出），过渡电阻/远端造成测量阻抗增大！`
          );
          generateWave(ikAmp, faultParams.faultType, null, null);
        }
      } else {
        addReport(`发生 ${nextFault === 'trans_internal' ? '主变内部' : nextFault} 故障（对 L3 线路保护属区外），RCS-941 可靠不误动。`);
        generateWave(ikAmp, faultParams.faultType, null, null);
      }
    } else {
      // RCS-978 主变保护监控 SFPZ7 主变压器
      if (nextFault === 'trans_internal') {
        if (!st.transLive) {
          addReport('主变当前停电，保护无动作。');
          return;
        }
        const diffThreshold = settings.icdMinA + 0.5 * Math.max(0, st.diffIrA - 1.0);
        if (
          transStraps.lpDiff &&
          st.diffIdA >= diffThreshold &&
          (transStraps.lpTripHigh || transStraps.lpTripMid || transStraps.lpTripLow)
        ) {
          setBreakers((prev) => ({
            ...prev,
            QF8: transStraps.lpTripHigh ? false : prev.QF8,
            QF9: transStraps.lpTripMid ? false : prev.QF9,
            QF10: transStraps.lpTripLow ? false : prev.QF10,
          }));
          setLatchedTrip(true);
          addReport(
            `RCS-978 比率差动动作 [${ftLabel}, Rf=${faultParams.rfOhm}Ω, Id=${st.diffIdA}A ≥ 门槛${diffThreshold.toFixed(2)}A]，30ms 联跳三侧开关！`
          );
          generateWave(ikAmp, faultParams.faultType, 0.03, 1);
        } else {
          addReport(`主变内部短路 (Id=${st.diffIdA}A) 因高阻衰减或压板退出未满足差动跳闸条件！`);
          generateWave(ikAmp, faultParams.faultType, null, null);
        }
      } else if (nextFault === 'trans_gas') {
        if (transStraps.lpHeavyGas) {
          setBreakers((prev) => ({ ...prev, QF8: false, QF9: false, QF10: false }));
          setLatchedTrip(true);
          addReport('RCS-978 重瓦斯非电量保护动作，15ms 联跳主变三侧断路器 QF8/QF9/QF10！');
          generateWave(420, 'ABC', 0.02, 1);
        } else {
          addReport('重瓦斯告警，但 1LP5 重瓦斯压板未投入。');
        }
      } else if (nextFault === 'trans_inrush') {
        if (transStraps.lpHarmonic2) {
          setLatchedHarmonicBlock(true);
          addReport(`空载合闸励磁涌流 (二次谐波 24% ≥ ${settings.h2Pct}%)：RCS-978 二次谐波制动可靠闭锁，未误跳！`);
          generateWave(3200, 'ABC', null, null);
        } else {
          setBreakers((prev) => ({ ...prev, QF8: false, QF9: false, QF10: false }));
          setLatchedTrip(true);
          addReport('警告：1LP3 二次谐波制动压板已退出，励磁涌流引起主变差动误跳闸！');
          generateWave(3200, 'ABC', 0.03, 1);
        }
      } else {
        addReport(`区外线路 (${nextFault}) 穿越性短路 (Id=${st.diffIdA}A, Ir=${st.diffIrA}A)：主变比率制动可靠不误动！`);
        generateWave(ikAmp, faultParams.faultType, null, null);
      }
    }
  };

  const toggleBreaker = (key: keyof SubstationBreakers) => {
    setBreakers((prev) => {
      const next = !prev[key];
      const posDesc = next ? '预合 → 合位（红灯亮）' : '预分 → 分位（绿灯亮）';
      setLastSwitchInfo(`就地把手操作 ${key}：${posDesc}`);
      addReport(`手动倒闸操作：断路器 ${key} ${next ? '合闸' : '分闸'}（${posDesc}）。`);
      return { ...prev, [key]: next };
    });
  };

  const resetAll = () => {
    setBreakers({ ...INITIAL_SUBSTATION_BREAKERS });
    setFault('none');
    setLatchedTrip(false);
    setLatchedHarmonicBlock(false);
    setLastSwitchInfo('全站复电复位：220kV 母联 QF2 及三侧断路器均处于合位');
    addReport('已恢复全站正常运行方式与所有断路器合位。');
  };

  const strapsUI: HardStrapItem[] = isLine
    ? [
        { id: 'lpTrip', code: '1LP1', label: '保护跳闸', color: 'red', engaged: lineStraps.lpTrip },
        { id: 'lpAR', code: '1LP2', label: '重合闸', color: 'red', engaged: lineStraps.lpAR },
        { id: 'lpDistance', code: '1LP5', label: '投距离', color: 'yellow', engaged: lineStraps.lpDistance },
        { id: 'lpZero1', code: '1LP6', label: '投零序I段', color: 'yellow', engaged: lineStraps.lpZero1 },
      ]
    : [
        { id: 'lpDiff', code: '1LP1', label: '比率差动', color: 'yellow', engaged: transStraps.lpDiff },
        { id: 'lpHarmonic2', code: '1LP3', label: '谐波制动', color: 'yellow', engaged: transStraps.lpHarmonic2 },
        { id: 'lpHeavyGas', code: '1LP5', label: '重瓦斯', color: 'yellow', engaged: transStraps.lpHeavyGas },
        { id: 'lpTripHigh', code: '8LP1', label: '跳220kV侧', color: 'red', engaged: transStraps.lpTripHigh },
        { id: 'lpTripMid', code: '8LP2', label: '跳110kV侧', color: 'red', engaged: transStraps.lpTripMid },
        { id: 'lpTripLow', code: '8LP3', label: '跳11kV侧', color: 'red', engaged: transStraps.lpTripLow },
      ];

  const handleToggleStrap = (id: string) => {
    if (isLine) {
      setLineStraps((p) => ({ ...p, [id]: !p[id as keyof typeof lineStraps] }));
    } else {
      setTransStraps((p) => ({ ...p, [id]: !p[id as keyof typeof transStraps] }));
    }
  };

  const faultButtons: { id: SubstationFaultId; label: string }[] = isLine
    ? [
        { id: 'line_L3', label: '注入 110kV 线路 L3 故障 (保护区内)' },
        { id: 'line_L4', label: '注入 110kV 线路 L4 故障 (相邻线)' },
        { id: 'trans_internal', label: '注入主变内部故障 (区外)' },
        { id: 'line_L5', label: '注入 11kV 线路 L5 故障 (区外)' },
      ]
    : [
        { id: 'trans_internal', label: '主变内部短路 (差动联跳三侧)' },
        { id: 'trans_gas', label: '主变重瓦斯动作 (非电量)' },
        { id: 'trans_inrush', label: '空载合闸励磁涌流 (谐波闭锁)' },
        { id: 'line_L3', label: '110kV L3 区外穿越短路 (校验制动)' },
        { id: 'line_L5', label: '11kV L5 区外穿越短路 (校验制动)' },
      ];

  return (
    <div className="flex h-full flex-col overflow-y-auto bg-slate-100 p-3 sm:p-3.5 gap-3.5">
      {/* 顶部模式切换（2D主接线 ↔ 3D沙盘）与全站状态条 */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-slate-300 bg-white px-3 py-2 text-xs">
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex overflow-hidden rounded border border-slate-300">
            <button
              type="button"
              onClick={() => setViewMode('2d')}
              className={`inline-flex items-center gap-1 px-2.5 py-1 font-bold ${
                viewMode === '2d' ? 'bg-[#144c7e] text-white' : 'bg-slate-50 text-slate-700 hover:bg-slate-100'
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" />
              2D 主接线图
            </button>
            <button
              type="button"
              onClick={() => setViewMode('3d')}
              className={`inline-flex items-center gap-1 px-2.5 py-1 font-bold ${
                viewMode === '3d' ? 'bg-[#144c7e] text-white' : 'bg-slate-50 text-slate-700 hover:bg-slate-100'
              }`}
            >
              <Box className="h-3.5 w-3.5" />
              3D 变电站沙盘
            </button>
          </div>

          <button
            type="button"
            onClick={() => injectFault('none')}
            disabled={fault === 'none'}
            className="inline-flex items-center gap-1 rounded border border-slate-300 bg-slate-50 px-2.5 py-1 font-semibold text-slate-700 hover:bg-slate-100 disabled:opacity-40"
          >
            <ZapOff className="h-3.5 w-3.5" />
            清除故障
          </button>

          <button
            type="button"
            onClick={resetAll}
            className="inline-flex items-center gap-1 rounded border border-emerald-500 bg-emerald-50 px-2.5 py-1 font-semibold text-emerald-800 hover:bg-emerald-100"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            全站复电复位
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2 font-mono-num text-[11px]">
          <span className="rounded bg-slate-900 px-2 py-0.5 text-amber-300">
            一次等效电流：{status.faultCurrentKa.toFixed(2)} kA
          </span>
          <span className="rounded bg-sky-100 px-2 py-0.5 font-semibold text-sky-900">
            {isLine ? `L3 测量阻抗 Zm = ${status.l3ZmOhm} Ω` : `主变差流/制动 = ${status.diffIdA} / ${status.diffIrA} A`}
          </span>
        </div>
      </div>

      {/* 主体两栏：左=微机保护装置屏+硬压板；右=变电站2D/3D一次回路 + 参数化故障注入 + 倒闸把手 */}
      <div className="grid grid-cols-1 gap-3.5 xl:grid-cols-12">
        {/* 左侧 5 列 */}
        <div className="xl:col-span-5 flex flex-col gap-3.5">
          <MicroProtectPanel
            modelName={isLine ? 'RCS-941A' : 'RCS-978H'}
            subtitle={isLine ? '110kV 线路 L3 微机距离保护屏' : '220kV 主变 SFPZ7 成套保护屏'}
            leds={
              isLine
                ? [
                    { id: 'run', label: '运行', color: 'green', on: true },
                    { id: 'trip', label: '保护跳闸', color: 'red', on: latchedTrip },
                    { id: 'twj', label: 'QF3 跳位', color: 'green', on: !breakers.QF3 },
                    { id: 'hwj', label: 'QF3 合位', color: 'red', on: breakers.QF3 },
                    { id: 'ar', label: '重合闸充电', color: 'yellow', on: lineStraps.lpAR && breakers.QF3 },
                  ]
                : [
                    { id: 'run', label: '运行', color: 'green', on: true },
                    { id: 'diff', label: '主变跳闸', color: 'red', on: latchedTrip },
                    { id: 'h2', label: '谐波闭锁', color: 'yellow', on: latchedHarmonicBlock },
                    { id: 'q8', label: '220kV QF8合', color: 'red', on: breakers.QF8 },
                    { id: 'q9', label: '110kV QF9合', color: 'red', on: breakers.QF9 },
                    { id: 'q10', label: '11kV QF10合', color: 'red', on: breakers.QF10 },
                  ]
            }
            statusRows={
              isLine
                ? [
                    { label: 'L3 带电状态', value: status.l3Live ? '运行带电' : '已跳闸停电' },
                    { label: 'L3 测量阻抗 Zm', value: `${status.l3ZmOhm.toFixed(2)} Ω` },
                    { label: '断路器 QF3', value: breakers.QF3 ? '合闸' : '分闸' },
                    { label: '故障参数', value: `${faultParams.faultType} / ${faultParams.locationPct}% / Rf=${faultParams.rfOhm}Ω` },
                  ]
                : [
                    { label: '主变带电状态', value: status.transLive ? '运行带电' : '已停电' },
                    { label: '主变差流 Id', value: `${status.diffIdA.toFixed(2)} A` },
                    { label: '制动电流 Ir', value: `${status.diffIrA.toFixed(2)} A` },
                    { label: '220kV 母联 QF2', value: breakers.QF2 ? '合位 (并列)' : '分位 (解列)' },
                  ]
            }
            settingItems={
              isLine
                ? [
                    { key: 'z1Ohm', label: '距离 I 段定值 Z1', value: settings.z1Ohm, unit: 'Ω', step: 0.2, min: 0.8, max: 5.0 },
                    { key: 'z2Ohm', label: '距离 II 段定值 Z2', value: settings.z2Ohm, unit: 'Ω', step: 0.2, min: 1.5, max: 8.0 },
                  ]
                : [
                    { key: 'icdMinA', label: '差动启动 Icdqd', value: settings.icdMinA, unit: 'A', step: 0.1, min: 0.3, max: 1.5 },
                    { key: 'h2Pct', label: '二次谐波制动比', value: settings.h2Pct, unit: '%', step: 1, min: 10, max: 25 },
                  ]
            }
            reports={reports}
            onChangeSetting={(k, v) => setSettings((p) => ({ ...p, [k]: v }))}
            onResetSignal={() => {
              setLatchedTrip(false);
              setLatchedHarmonicBlock(false);
            }}
          />

          <HardStrapBoard straps={strapsUI} onToggle={handleToggleStrap} />
        </div>

        {/* 右侧 7 列 */}
        <div className="xl:col-span-7 flex flex-col gap-3.5">
          {/* 2D 主接线图或 3D 变电站沙盘 */}
          <div className="rounded-md border border-slate-300 bg-white p-2.5 shadow-xs">
            {viewMode === '3d' ? (
              <div className="h-[340px] sm:h-[380px]">
                <Suspense
                  fallback={
                    <div className="flex h-full items-center justify-center rounded bg-slate-900 text-xs text-sky-300">
                      正在加载 3D 变电站沙盘引擎…
                    </div>
                  }
                >
                  <Substation3DSandbox breakers={breakers} fault={fault} />
                </Suspense>
              </div>
            ) : (
              <div className="schematic-grid overflow-x-auto rounded border border-slate-200 p-2">
                <svg viewBox="0 0 760 350" className="mx-auto w-full min-w-[600px] select-none">
                  <text x="14" y="20" fontSize="12" fontWeight="700" fill="#0f172a">
                    220kV（含母联 QF2）/ 110kV / 11kV 三电压等级变电站一次主接线图
                  </text>

                  {/* 220kV I段母线 & II段母线（中间经母联 QF2 连接） */}
                  <line x1="110" y1="54" x2="232" y2="54" stroke={status.bus220ILive ? '#dc2626' : '#94a3b8'} strokeWidth="4.5" />
                  <line x1="268" y1="54" x2="480" y2="54" stroke={status.bus220Live ? '#dc2626' : '#94a3b8'} strokeWidth="4.5" />
                  <text x="48" y="58" fontSize="10.5" fontWeight="700" fill="#b91c1c">220kV I/II母</text>

                  {/* 220kV 进线 QF1 */}
                  <line x1="170" y1="26" x2="170" y2="54" stroke="#0f172a" strokeWidth="2" />
                  <g transform="translate(170, 40)" onClick={() => toggleBreaker('QF1')} className="cursor-pointer">
                    <rect x="-14" y="-9" width="28" height="18" rx="3" fill={breakers.QF1 ? '#ef4444' : '#22c55e'} stroke="#0f172a" />
                    <text x="0" y="3.5" textAnchor="middle" fontSize="9" fontWeight="700" fill="#fff">QF1</text>
                  </g>

                  {/* 220kV 母联 QF2 */}
                  <g transform="translate(250, 54)" onClick={() => toggleBreaker('QF2')} className="cursor-pointer">
                    <rect x="-17" y="-10" width="34" height="20" rx="3" fill={breakers.QF2 ? '#ef4444' : '#22c55e'} stroke="#0f172a" />
                    <text x="0" y="3.5" textAnchor="middle" fontSize="9" fontWeight="700" fill="#fff">QF2</text>
                    <text x="0" y="-14" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#475569">母联</text>
                  </g>

                  {/* 主变高压侧 QF8 -> SFPZ7 三绕组变压器 */}
                  <line x1="330" y1="54" x2="330" y2="145" stroke={status.transLive ? '#dc2626' : '#94a3b8'} strokeWidth="2.4" />
                  <g transform="translate(330, 96)" onClick={() => toggleBreaker('QF8')} className="cursor-pointer">
                    <rect x="-15" y="-10" width="30" height="20" rx="3" fill={breakers.QF8 ? '#ef4444' : '#22c55e'} stroke="#0f172a" />
                    <text x="0" y="4" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#fff">QF8</text>
                  </g>

                  {/* 三绕组主变 SFPZ7 */}
                  <g transform="translate(330, 172)">
                    <circle cx="0" cy="-14" r="18" fill="#fff" stroke={fault === 'trans_internal' || fault === 'trans_gas' ? '#dc2626' : '#0f172a'} strokeWidth="2.2" />
                    <circle cx="-12" cy="10" r="18" fill="none" stroke={fault === 'trans_internal' ? '#dc2626' : '#0f172a'} strokeWidth="2.2" />
                    <circle cx="12" cy="10" r="18" fill="none" stroke="#0f172a" strokeWidth="2.2" />
                    <text x="-44" y="4" textAnchor="end" fontSize="11" fontWeight="700" fill="#1e293b">主变 SFPZ7</text>
                    {(fault === 'trans_internal' || fault === 'trans_gas' || fault === 'trans_inrush') && (
                      <text x="38" y="-12" fontSize="10.5" fontWeight="700" fill="#dc2626">
                        ⚡ {fault === 'trans_gas' ? '重瓦斯!' : fault === 'trans_inrush' ? '励磁涌流' : '内部短路!'}
                      </text>
                    )}
                  </g>

                  {/* 主变中压侧 QF9 -> 110kV 母线 */}
                  <line x1="330" y1="200" x2="330" y2="262" stroke={status.bus110Live ? '#ea580c' : '#94a3b8'} strokeWidth="2.4" />
                  <g transform="translate(330, 232)" onClick={() => toggleBreaker('QF9')} className="cursor-pointer">
                    <rect x="-15" y="-10" width="30" height="20" rx="3" fill={breakers.QF9 ? '#ef4444' : '#22c55e'} stroke="#0f172a" />
                    <text x="0" y="4" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#fff">QF9</text>
                  </g>
                  <line x1="120" y1="262" x2="480" y2="262" stroke={status.bus110Live ? '#ea580c' : '#94a3b8'} strokeWidth="4.5" />
                  <text x="58" y="266" fontSize="11" fontWeight="700" fill="#c2410c">110kV母线</text>

                  {/* 出线 L3 (QF3) & L4 (QF4) */}
                  {[
                    { key: 'QF3' as const, x: 210, label: '110kV 线路 L3', live: status.l3Live, isFault: fault === 'line_L3' },
                    { key: 'QF4' as const, x: 400, label: '110kV 线路 L4', live: status.l4Live, isFault: fault === 'line_L4' },
                  ].map((ln) => (
                    <g key={ln.key}>
                      <line
                        x1={ln.x}
                        y1="262"
                        x2={ln.x}
                        y2="335"
                        stroke={ln.isFault && ln.live ? '#dc2626' : ln.live ? '#ea580c' : '#94a3b8'}
                        strokeWidth={ln.isFault && ln.live ? 3.2 : 2.2}
                        className={ln.isFault && ln.live ? 'wire-flow-fast' : ''}
                      />
                      <g transform={`translate(${ln.x}, 296)`} onClick={() => toggleBreaker(ln.key)} className="cursor-pointer">
                        <rect x="-15" y="-10" width="30" height="20" rx="3" fill={breakers[ln.key] ? '#ef4444' : '#22c55e'} stroke="#0f172a" />
                        <text x="0" y="4" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#fff">{ln.key}</text>
                      </g>
                      <text x={ln.x + 20} y="328" fontSize="10.5" fontWeight="700" fill={ln.isFault ? '#dc2626' : '#334155'}>
                        {ln.label}{ln.isFault ? ` ⚡${faultParams.faultType}@${faultParams.locationPct}%` : ''}
                      </text>
                    </g>
                  ))}

                  {/* 主变低压侧 QF10 -> 11kV 母线 */}
                  <line x1="360" y1="176" x2="540" y2="176" stroke={status.bus11Live ? '#0284c7' : '#94a3b8'} strokeWidth="2.4" />
                  <g transform="translate(455, 176)" onClick={() => toggleBreaker('QF10')} className="cursor-pointer">
                    <rect x="-18" y="-10" width="36" height="20" rx="3" fill={breakers.QF10 ? '#ef4444' : '#22c55e'} stroke="#0f172a" />
                    <text x="0" y="4" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#fff">QF10</text>
                  </g>
                  <line x1="540" y1="100" x2="540" y2="255" stroke={status.bus11Live ? '#0284c7' : '#94a3b8'} strokeWidth="4.5" />
                  <text x="540" y="90" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0369a1">11kV母线</text>

                  {[
                    { key: 'QF5' as const, y: 135, label: '11kV L5', live: status.l5Live, isFault: fault === 'line_L5' },
                    { key: 'QF6' as const, y: 220, label: '11kV L6', live: status.l6Live, isFault: fault === 'line_L6' },
                  ].map((ln) => (
                    <g key={ln.key}>
                      <line
                        x1="540"
                        y1={ln.y}
                        x2="720"
                        y2={ln.y}
                        stroke={ln.isFault && ln.live ? '#dc2626' : ln.live ? '#0284c7' : '#94a3b8'}
                        strokeWidth={ln.isFault && ln.live ? 3.2 : 2.2}
                      />
                      <g transform={`translate(610, ${ln.y})`} onClick={() => toggleBreaker(ln.key)} className="cursor-pointer">
                        <rect x="-15" y="-10" width="30" height="20" rx="3" fill={breakers[ln.key] ? '#ef4444' : '#22c55e'} stroke="#0f172a" />
                        <text x="0" y="4" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#fff">{ln.key}</text>
                      </g>
                      <text x="640" y={ln.y - 12} fontSize="10.5" fontWeight="700" fill={ln.isFault ? '#dc2626' : '#334155'}>
                        {ln.label}{ln.isFault ? ' ⚡短路!' : ''}
                      </text>
                    </g>
                  ))}
                </svg>
              </div>
            )}
          </div>

          {/* 故障参数配置 + 注入操作区 */}
          <div className="rounded-md border border-slate-300 bg-white p-3 text-xs space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="flex items-center gap-1.5 font-bold text-slate-800">
                <Sliders className="h-4 w-4 text-sky-700" />
                故障参数配置（类型 / 故障点位置 / 过渡电阻 Rf）
              </span>
              <div className="flex gap-1">
                {(['ABC', 'BC', 'AG'] as SubstationFaultType[]).map((ft) => (
                  <button
                    key={ft}
                    type="button"
                    onClick={() => setFaultParams((p) => ({ ...p, faultType: ft }))}
                    className={`rounded border px-2 py-0.5 text-[11px] font-bold ${
                      faultParams.faultType === ft
                        ? 'border-sky-600 bg-sky-600 text-white'
                        : 'border-slate-300 bg-slate-50 text-slate-700'
                    }`}
                  >
                    {ft === 'ABC' ? '三相 ABC' : ft === 'BC' ? '两相 BC' : '单相接地 AG'}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 rounded border border-slate-200 bg-slate-50 p-2 font-mono-num text-[11px]">
              <div>
                <div className="flex justify-between">
                  <span className="font-sans font-semibold text-slate-700">故障点位置 (距母线)</span>
                  <strong className="text-sky-800">{faultParams.locationPct}%</strong>
                </div>
                <input
                  type="range"
                  min={10}
                  max={95}
                  step={5}
                  value={faultParams.locationPct}
                  onChange={(e) => setFaultParams((p) => ({ ...p, locationPct: Number(e.target.value) }))}
                  className="mt-1 w-full accent-sky-600"
                />
              </div>
              <div>
                <div className="flex justify-between">
                  <span className="font-sans font-semibold text-slate-700">过渡电阻 Rf (影响测量阻抗)</span>
                  <strong className={faultParams.rfOhm >= 5 ? 'text-amber-700' : 'text-slate-800'}>
                    {faultParams.rfOhm.toFixed(1)} Ω
                  </strong>
                </div>
                <input
                  type="range"
                  min={0}
                  max={10}
                  step={0.5}
                  value={faultParams.rfOhm}
                  onChange={(e) => setFaultParams((p) => ({ ...p, rfOhm: Number(e.target.value) }))}
                  className="mt-1 w-full accent-amber-600"
                />
              </div>
            </div>

            <div className="flex items-center gap-1.5 font-bold text-slate-800 pt-0.5">
              <Zap className="h-4 w-4 text-rose-600" />
              变电站故障注入台（应用上方参数并触发录波与联跳）
            </div>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {faultButtons.map((btn) => (
                <button
                  key={btn.id}
                  type="button"
                  onClick={() => injectFault(btn.id)}
                  className={`rounded border px-3 py-2 text-left font-semibold transition ${
                    fault === btn.id
                      ? 'border-rose-600 bg-rose-600 text-white shadow-xs'
                      : 'border-rose-200 bg-rose-50/70 text-rose-900 hover:bg-rose-100'
                  }`}
                >
                  ⚡ {btn.label}
                </button>
              ))}
            </div>
          </div>

          {/* 高/中/低压侧就地控制把手（含 220kV 母联 QF2） */}
          <div className="rounded-md border border-slate-300 bg-slate-200/80 p-3 text-xs">
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
              <span className="flex items-center gap-1.5 font-bold text-slate-800">
                <Power className="h-4 w-4 text-sky-700" />
                就地四位置控制把手（含 220kV 母联 QF2）
              </span>
              <span className="rounded bg-slate-800 px-2 py-0.5 text-[10.5px] font-mono-num text-amber-300">
                {lastSwitchInfo}
              </span>
            </div>
            <div className="grid grid-cols-3 gap-2 sm:grid-cols-5 lg:grid-cols-9">
              {(
                [
                  { k: 'QF1', name: '220进线' },
                  { k: 'QF2', name: '220母联' },
                  { k: 'QF8', name: '主变高压' },
                  { k: 'QF9', name: '主变中压' },
                  { k: 'QF10', name: '主变低压' },
                  { k: 'QF3', name: '110kV L3' },
                  { k: 'QF4', name: '110kV L4' },
                  { k: 'QF5', name: '11kV L5' },
                  { k: 'QF6', name: '11kV L6' },
                ] as { k: keyof SubstationBreakers; name: string }[]
              ).map((sw) => {
                const on = breakers[sw.k];
                return (
                  <button
                    key={sw.k}
                    type="button"
                    onClick={() => toggleBreaker(sw.k)}
                    className="flex flex-col items-center rounded border border-slate-400 bg-slate-100 p-1.5 hover:bg-white"
                  >
                    <div
                      className={`flex h-7 w-7 items-center justify-center rounded-full border-2 text-[10px] font-bold text-white transition ${
                        on
                          ? 'border-rose-800 bg-rose-600 rotate-45'
                          : 'border-emerald-800 bg-emerald-600 -rotate-45'
                      }`}
                    >
                      ▬
                    </div>
                    <span className="mt-1 font-mono-num font-bold text-slate-900">{sw.k}</span>
                    <span className="text-[9.5px] text-slate-600">{sw.name}</span>
                    <span className={`text-[9px] font-bold ${on ? 'text-rose-600' : 'text-emerald-700'}`}>
                      {on ? '合位' : '分位'}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* 底部可折叠 1000Hz 故障录波仪 */}
      <div className="overflow-hidden rounded-md border border-slate-400 bg-slate-900 shadow-xs">
        <button
          type="button"
          onClick={() => setRecorderOpen((v) => !v)}
          className="flex w-full items-center justify-between bg-slate-800 px-3 py-1.5 text-xs font-semibold text-sky-300 hover:bg-slate-700"
        >
          <span className="flex items-center gap-1.5">
            <Waves className="h-3.5 w-3.5" />
            变电站综合故障录波仪（{waveData.samples.length > 0 ? `已捕获 ${waveData.samples.length} 点` : '注入故障自动录波'}）
          </span>
          {recorderOpen ? <ChevronDown className="h-4 w-4" /> : <ChevronUp className="h-4 w-4" />}
        </button>
        {recorderOpen && (
          <div className="h-[220px]">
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
