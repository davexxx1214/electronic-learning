import React, { useEffect, useRef, useState } from 'react';
import {
  Activity,
  ChevronDown,
  ChevronUp,
  ListChecks,
  Pause,
  Play,
  Power,
  RotateCcw,
  SlidersHorizontal,
  StepForward,
  Zap,
  ZapOff,
} from 'lucide-react';
import {
  FaultType,
  calcRecommendedSettings,
} from '@/core/power/faultSolver';
import {
  ThreeStageState,
  createInitialThreeStageState,
} from '@/core/relay/threeStageProtection';
import type { SimWorkerRequest, SimWorkerResponse } from '@/worker/sim.worker';
import { AlongLineChart } from '@/components/analyzers/AlongLineChart';
import { FaultRecorder } from '@/components/analyzers/FaultRecorder';

const FAULT_OPTIONS: { value: FaultType; label: string }[] = [
  { value: 'ABC', label: '三相短路 (ABC)' },
  { value: 'BC', label: '两相短路 (BC)' },
  { value: 'AB', label: '两相短路 (AB)' },
  { value: 'AG', label: '单相接地 (AG)' },
  { value: 'ABG', label: '两相接地 (ABG)' },
];

/**
 * 【1】三段式电流保护原理与整定配合实验台（Web Worker 独立线程实时仿真）
 */
export const ThreeStageLab: React.FC = () => {
  const workerRef = useRef<Worker | null>(null);
  const [running, setRunning] = useState(false);
  const [sim, setSim] = useState<ThreeStageState>(() => createInitialThreeStageState());

  // 故障预选参数（用户可先设参数，点“注入故障”立即触发，或故障激活中实时拖动改变位置）
  const [selectedFaultType, setSelectedFaultType] = useState<FaultType>('ABC');
  const [faultRatio, setFaultRatio] = useState(0.25);
  const [faultRf, setFaultRf] = useState(0);

  const [rightTab, setRightTab] = useState<'control' | 'setting' | 'soe'>('control');
  const [recorderOpen, setRecorderOpen] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1024 : true
  );

  const sendWorker = (msg: SimWorkerRequest) => {
    workerRef.current?.postMessage(msg);
  };

  useEffect(() => {
    const worker = new Worker(new URL('@/worker/sim.worker.ts', import.meta.url), {
      type: 'module',
    });
    workerRef.current = worker;
    worker.onmessage = (ev: MessageEvent<SimWorkerResponse>) => {
      if (ev.data.type === 'SNAPSHOT') {
        setRunning(ev.data.running);
        setSim(ev.data.state);
      }
    };
    // 进入实验台默认自动启动仿真运行，方便直接交互体验
    worker.postMessage({ type: 'SET_RUNNING', running: true } satisfies SimWorkerRequest);
    return () => {
      worker.terminate();
      workerRef.current = null;
    };
  }, []);

  const faultActive = sim.fault.type !== 'none';

  const triggerFault = (ratioOverride?: number, typeOverride?: FaultType) => {
    const r = ratioOverride ?? faultRatio;
    const t = typeOverride ?? selectedFaultType;
    setFaultRatio(r);
    setSelectedFaultType(t);
    if (!running) {
      sendWorker({ type: 'SET_RUNNING', running: true });
    }
    sendWorker({
      type: 'SET_FAULT',
      fault: { type: t, locationRatio: r, faultResistanceOhm: faultRf },
    });
  };

  const clearFault = () => {
    sendWorker({
      type: 'SET_FAULT',
      fault: { type: 'none', locationRatio: faultRatio, faultResistanceOhm: 0 },
    });
  };

  const restoreRecommendedSettings = () => {
    const rec = calcRecommendedSettings(sim.params);
    sendWorker({
      type: 'SET_SETTINGS',
      settings: {
        stage1Enabled: true,
        stage1CurrentPrimaryA: rec.i1PrimaryA,
        stage2Enabled: true,
        stage2CurrentPrimaryA: rec.i2PrimaryA,
        stage2TimeSec: rec.i2TimeSec,
        stage3Enabled: true,
        stage3CurrentPrimaryA: rec.i3PrimaryA,
        stage3TimeSec: rec.i3TimeSec,
      },
    });
  };

  // 点击一次线路 SVG 直接定位故障位置
  const handleLineClick = (e: React.MouseEvent<SVGRectElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const rel = Math.max(0.05, Math.min(1.25, ((e.clientY - rect.top) / rect.height) * 1.3));
    const rounded = Number(rel.toFixed(2));
    triggerFault(rounded);
  };

  const { electrical, relaysI, timers, kaTrip, ksFlag, settings } = sim;
  const s1Any = relaysI.s1.a || relaysI.s1.b || relaysI.s1.c;
  const s2Any = relaysI.s2.a || relaysI.s2.b || relaysI.s2.c;
  const s3Any = relaysI.s3.a || relaysI.s3.b || relaysI.s3.c;

  // 一次线路上故障点的 Y 坐标（线路 A: y=150 -> B: y=335，区外延伸到 y=390）
  const faultY = 150 + Math.min(1.3, faultRatio) * 185;

  return (
    <div className="flex h-full flex-col overflow-hidden">
      {/* 顶部仿真运行控制条 */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-300 bg-slate-100 px-3 py-1.5 text-xs">
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => sendWorker({ type: 'SET_RUNNING', running: !running })}
            className={`inline-flex items-center gap-1 rounded px-2.5 py-1 font-semibold text-white shadow-xs ${
              running ? 'bg-amber-600 hover:bg-amber-700' : 'bg-emerald-600 hover:bg-emerald-700'
            }`}
          >
            {running ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5 fill-current" />}
            {running ? '暂停仿真' : '运行仿真'}
          </button>

          <button
            type="button"
            onClick={() => sendWorker({ type: 'SINGLE_STEP', dtSec: 0.01 })}
            className="inline-flex items-center gap-1 rounded border border-slate-300 bg-white px-2.5 py-1 font-medium text-slate-700 hover:bg-slate-50"
            title="推进 10ms（半周波）用于单步追踪保护动作"
          >
            <StepForward className="h-3.5 w-3.5 text-sky-600" />
            单步 (+10ms)
          </button>

          <button
            type="button"
            onClick={() => sendWorker({ type: 'RESET' })}
            className="inline-flex items-center gap-1 rounded border border-slate-300 bg-white px-2.5 py-1 font-medium text-slate-700 hover:bg-slate-50"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            系统复位
          </button>

          <span className="mx-1 h-4 w-px bg-slate-300" />

          {/* 快捷一键操作 */}
          <button
            type="button"
            onClick={() => (faultActive ? clearFault() : triggerFault())}
            className={`inline-flex items-center gap-1 rounded px-2.5 py-1 font-semibold text-white ${
              faultActive ? 'bg-slate-700 hover:bg-slate-800' : 'bg-rose-600 hover:bg-rose-700'
            }`}
          >
            {faultActive ? <ZapOff className="h-3.5 w-3.5" /> : <Zap className="h-3.5 w-3.5" />}
            {faultActive ? '清除短路故障' : '注入短路故障'}
          </button>

          <button
            type="button"
            onClick={() => sendWorker({ type: 'CLOSE_BREAKER' })}
            disabled={sim.qfClosed}
            className="inline-flex items-center gap-1 rounded border border-emerald-600 bg-emerald-50 px-2.5 py-1 font-semibold text-emerald-800 hover:bg-emerald-100 disabled:opacity-40"
          >
            <Power className="h-3.5 w-3.5" />
            合闸 QF
          </button>

          <button
            type="button"
            onClick={() => sendWorker({ type: 'RESET_SIGNALS' })}
            disabled={!ksFlag.s1 && !ksFlag.s2 && !ksFlag.s3}
            className="inline-flex items-center gap-1 rounded border border-amber-500 bg-amber-50 px-2.5 py-1 font-semibold text-amber-800 hover:bg-amber-100 disabled:opacity-40"
          >
            信号复位
          </button>
        </div>

        {/* 右侧实时运行状态指示 */}
        <div className="flex items-center gap-3 font-mono-num">
          <span className="text-slate-600">t = {sim.simTimeSec.toFixed(2)}s</span>
          <span
            className={`rounded px-2 py-0.5 font-semibold ${
              sim.qfClosed ? 'bg-rose-100 text-rose-700' : 'bg-emerald-100 text-emerald-700'
            }`}
          >
            QF: {sim.qfClosed ? '合闸' : '分闸'}
          </span>
          <span className="hidden rounded bg-slate-900 px-2 py-0.5 text-amber-300 md:inline">
            Imax = {electrical.maxPrimaryCurrentA.toFixed(0)} A (二次 {electrical.maxSecondaryCurrentA.toFixed(2)} A)
          </span>
        </div>
      </div>

      {/* 中间核心区域：桌面左右分栏，手机竖屏上下堆叠自然滚动 */}
      <div className="flex flex-1 flex-col lg:flex-row overflow-y-auto lg:overflow-hidden">
        {/* 专业工程一二次展开图画布 */}
        <div className="schematic-grid relative shrink-0 lg:shrink lg:flex-1 overflow-x-auto lg:overflow-auto p-2.5 sm:p-3">
          <div className="mb-1 text-[10px] text-slate-500 lg:hidden">
            提示：左右滑动查看完整一/二次原理展开图，向下滑动操作故障控制台
          </div>
          <svg viewBox="0 0 1120 470" className="w-full min-w-[820px] select-none">
            {/* ==================== 区域 1：一次系统（左侧） ==================== */}
            <text x="18" y="24" fontSize="13" fontWeight="700" fill="#0f172a">
              一、10.5kV 一次线路系统
            </text>
            <text x="18" y="42" fontSize="11" fill="#475569" className="font-mono-num">
              Un=10.5kV | {sim.mode === 'max' ? '最大方式 Xs=0.5Ω' : '最小方式 Xs=0.8Ω'}
            </text>

            {/* 电源符号 */}
            <g transform="translate(52, 82)">
              <circle cx="0" cy="0" r="20" fill="#fff" stroke="#0f172a" strokeWidth="2" />
              <path d="M -9 0 Q -4.5 -9 0 0 T 9 0" fill="none" stroke="#0f172a" strokeWidth="2" />
              <text x="0" y="34" textAnchor="middle" fontSize="10" fill="#475569">系统电源</text>
            </g>
            <line x1="72" y1="82" x2="112" y2="82" stroke="#0f172a" strokeWidth="2.5" />

            {/* 母线 A */}
            <line x1="88" y1="82" x2="152" y2="82" stroke="#0f172a" strokeWidth="5" />
            <text x="158" y="86" fontSize="12" fontWeight="700" fill="#0f172a">母线 A</text>

            {/* 断路器 QF */}
            <line x1="120" y1="82" x2="120" y2="108" stroke="#0f172a" strokeWidth="2.4" />
            <g
              transform="translate(106, 108)"
              onClick={() => !sim.qfClosed && sendWorker({ type: 'CLOSE_BREAKER' })}
              className="cursor-pointer"
            >
              <rect
                x="0"
                y="0"
                width="28"
                height="28"
                rx="3"
                fill={sim.qfClosed ? '#ef4444' : '#22c55e'}
                stroke="#0f172a"
                strokeWidth="2"
              />
              <text x="14" y="18" textAnchor="middle" fontSize="11" fontWeight="700" fill="#fff">
                QF
              </text>
              <text x="-8" y="18" textAnchor="end" fontSize="10" fontWeight="700" fill={sim.qfClosed ? '#dc2626' : '#15803d'}>
                {sim.qfClosed ? '合' : '分'}
              </text>
            </g>

            {/* 电流互感器 TA */}
            <line x1="120" y1="136" x2="120" y2="335" stroke={sim.qfClosed ? (faultActive ? '#dc2626' : '#0f172a') : '#94a3b8'} strokeWidth={faultActive && sim.qfClosed ? 3 : 2.4} className={faultActive && sim.qfClosed ? 'wire-flow-fast' : ''} />
            <g transform="translate(120, 168)">
              <circle cx="0" cy="-6" r="8" fill="none" stroke="#0369a1" strokeWidth="2" />
              <circle cx="0" cy="6" r="8" fill="none" stroke="#0369a1" strokeWidth="2" />
              <text x="-14" y="4" textAnchor="end" fontSize="11" fontWeight="700" fill="#0369a1">TA</text>
              <text x="-14" y="18" textAnchor="end" fontSize="9" fill="#64748b">300/5</text>
            </g>

            {/* 线路标签与可点击故障热区 */}
            <text x="134" y="248" fontSize="11" fill="#334155" fontWeight="600">
              LAB = {sim.params.lineLengthKm} km
            </text>
            <text x="134" y="264" fontSize="10" fill="#0284c7">
              （点击线路设故障）
            </text>
            <rect
              x="92"
              y="150"
              width="62"
              height="240"
              fill="transparent"
              onClick={handleLineClick}
              className="cursor-crosshair"
            />

            {/* 母线 B */}
            <line x1="88" y1="335" x2="152" y2="335" stroke="#0f172a" strokeWidth="5" />
            <text x="158" y="339" fontSize="12" fontWeight="700" fill="#0f172a">母线 B</text>

            {/* 下级线路延伸与末端负荷 */}
            <line x1="120" y1="335" x2="120" y2="390" stroke={sim.qfClosed ? '#334155' : '#94a3b8'} strokeWidth="2" strokeDasharray="5 3" />
            <g transform="translate(106, 390)">
              <rect x="0" y="0" width="28" height="36" fill="#fff" stroke="#0f172a" strokeWidth="2" />
              <line x1="-6" y1="30" x2="34" y2="6" stroke="#0f172a" strokeWidth="1.5" />
              <text x="36" y="18" fontSize="10" fill="#475569">负荷 Z=15Ω</text>
              <text x="36" y="32" fontSize="9" fill="#64748b">（区外延伸）</text>
            </g>
            {/* 接地符号 */}
            <line x1="120" y1="426" x2="120" y2="444" stroke="#0f172a" strokeWidth="2" />
            <line x1="108" y1="444" x2="132" y2="444" stroke="#0f172a" strokeWidth="2" />
            <line x1="113" y1="449" x2="127" y2="449" stroke="#0f172a" strokeWidth="1.8" />
            <line x1="117" y1="454" x2="123" y2="454" stroke="#0f172a" strokeWidth="1.5" />

            {/* 故障点闪烁标记 */}
            {faultActive && (
              <g transform={`translate(120, ${faultY})`}>
                <circle cx="0" cy="0" r="14" fill="rgba(239,68,68,0.22)" className="animate-ping" />
                <polygon points="-4,-13 7,-2 1,-2 6,13 -8,1 -1,1" fill="#dc2626" stroke="#fff" strokeWidth="1" />
                <rect x="16" y="-12" width="102" height="24" rx="4" fill="#dc2626" />
                <text x="67" y="4" textAnchor="middle" fontSize="10" fontWeight="700" fill="#fff" className="font-mono-num">
                  {sim.fault.type} @ {electrical.faultDistanceKm.toFixed(1)}km
                </text>
              </g>
            )}

            {/* ==================== 区域 2：三段式电流保护二次原理展开图（中间） ==================== */}
            <text x="270" y="24" fontSize="13" fontWeight="700" fill="#0f172a">
              二、三段式电流保护二次原理展开图（I段速断 / II段限时速断 / III段定时限过流）
            </text>

            {/* 直流操作母线 +KM / -KM */}
            <line x1="270" y1="54" x2="860" y2="54" stroke="#dc2626" strokeWidth="2.4" />
            <text x="250" y="58" fontSize="11" fontWeight="700" fill="#dc2626">+KM</text>
            <line x1="270" y1="226" x2="860" y2="226" stroke="#2563eb" strokeWidth="2.4" />
            <text x="250" y="230" fontSize="11" fontWeight="700" fill="#2563eb">-KM</text>

            {/* 三段逻辑块：I段、II段、III段 */}
            {[
              {
                key: 's1',
                title: 'I 段：瞬时电流速断',
                x: 295,
                enabled: settings.stage1Enabled,
                setStr: `${settings.stage1CurrentPrimaryA}A / 0s`,
                relays: relaysI.s1,
                any: s1Any,
                hasTimer: false,
                timerElapsed: 0,
                timerTarget: 0,
                timerDone: s1Any,
                ka: kaTrip.s1,
                ks: ksFlag.s1,
                tag: 'I',
                accent: '#dc2626',
              },
              {
                key: 's2',
                title: 'II 段：限时电流速断',
                x: 495,
                enabled: settings.stage2Enabled,
                setStr: `${settings.stage2CurrentPrimaryA}A / ${settings.stage2TimeSec}s`,
                relays: relaysI.s2,
                any: s2Any,
                hasTimer: true,
                timerElapsed: timers.kt2Elapsed,
                timerTarget: settings.stage2TimeSec,
                timerDone: timers.kt2Done,
                ka: kaTrip.s2,
                ks: ksFlag.s2,
                tag: 'II',
                accent: '#ea580c',
              },
              {
                key: 's3',
                title: 'III 段：定时限过电流',
                x: 695,
                enabled: settings.stage3Enabled,
                setStr: `${settings.stage3CurrentPrimaryA}A / ${settings.stage3TimeSec}s`,
                relays: relaysI.s3,
                any: s3Any,
                hasTimer: true,
                timerElapsed: timers.kt3Elapsed,
                timerTarget: settings.stage3TimeSec,
                timerDone: timers.kt3Done,
                ka: kaTrip.s3,
                ks: ksFlag.s3,
                tag: 'III',
                accent: '#ca8a04',
              },
            ].map((st) => (
              <g key={st.key} opacity={st.enabled ? 1 : 0.4}>
                {/* 区域框 */}
                <rect
                  x={st.x - 16}
                  y="64"
                  width="180"
                  height="152"
                  rx="6"
                  fill={st.ka ? 'rgba(254,226,226,0.55)' : '#ffffff'}
                  stroke={st.ka ? st.accent : '#cbd5e1'}
                  strokeWidth={st.ka ? 2 : 1.2}
                />
                <text x={st.x + 74} y="82" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0f172a">
                  {st.title}
                </text>
                <text x={st.x + 74} y="96" textAnchor="middle" fontSize="10" fill="#475569" className="font-mono-num">
                  {st.enabled ? st.setStr : '压板已退出'}
                </text>

                {/* A/B/C 三相启动继电器常开触点并联 */}
                {(['a', 'b', 'c'] as const).map((ph, idx) => {
                  const cx = st.x + 18 + idx * 54;
                  const on = st.relays[ph];
                  return (
                    <g key={ph} transform={`translate(${cx}, 110)`}>
                      <rect
                        x="-20"
                        y="0"
                        width="40"
                        height="22"
                        rx="3"
                        fill={on ? st.accent : '#f1f5f9'}
                        stroke={on ? st.accent : '#64748b'}
                        strokeWidth="1.5"
                      />
                      <text x="0" y="14" textAnchor="middle" fontSize="9.5" fontWeight="700" fill={on ? '#fff' : '#334155'}>
                        KI{ph.toUpperCase()}-{st.tag}
                      </text>
                    </g>
                  );
                })}

                {/* 时间继电器 KT（II/III 段）或直接导通（I段） */}
                {st.hasTimer ? (
                  <g transform={`translate(${st.x + 4}, 142)`}>
                    <rect
                      x="0"
                      y="0"
                      width="140"
                      height="24"
                      rx="3"
                      fill="#f8fafc"
                      stroke={st.any ? st.accent : '#94a3b8'}
                      strokeWidth="1.5"
                    />
                    {/* 走时进度条 */}
                    {st.timerTarget > 0 && st.timerElapsed > 0 && (
                      <rect
                        x="1"
                        y="1"
                        width={Math.min(138, (st.timerElapsed / st.timerTarget) * 138)}
                        height="22"
                        rx="2"
                        fill={st.timerDone ? 'rgba(239,68,68,0.3)' : 'rgba(56,189,248,0.35)'}
                      />
                    )}
                    <text x="70" y="15" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0f172a" className="font-mono-num">
                      KT-{st.tag}: {st.timerElapsed.toFixed(2)}s / {st.timerTarget.toFixed(1)}s
                    </text>
                  </g>
                ) : (
                  <g transform={`translate(${st.x + 4}, 142)`}>
                    <rect x="0" y="0" width="140" height="24" rx="3" fill="#f8fafc" stroke="#cbd5e1" strokeDasharray="3 2" />
                    <text x="70" y="15" textAnchor="middle" fontSize="10" fill="#64748b">
                      无附加延时（瞬时出口）
                    </text>
                  </g>
                )}

                {/* 出口中间继电器 KA 与信号继电器 KS */}
                <g transform={`translate(${st.x + 6}, 176)`}>
                  <rect
                    x="0"
                    y="0"
                    width="62"
                    height="28"
                    rx="3"
                    fill={st.ka ? '#ef4444' : '#f1f5f9'}
                    stroke={st.ka ? '#991b1b' : '#475569'}
                    strokeWidth="1.5"
                  />
                  <text x="31" y="18" textAnchor="middle" fontSize="10" fontWeight="700" fill={st.ka ? '#fff' : '#1e293b'}>
                    KA-{st.tag}
                  </text>

                  <rect
                    x="74"
                    y="0"
                    width="62"
                    height="28"
                    rx="3"
                    fill={st.ks ? '#dc2626' : '#f1f5f9'}
                    stroke={st.ks ? '#7f1d1d' : '#475569'}
                    strokeWidth="1.5"
                  />
                  <text x="105" y="14" textAnchor="middle" fontSize="9.5" fontWeight="700" fill={st.ks ? '#fff' : '#1e293b'}>
                    KS-{st.tag}
                  </text>
                  <text x="105" y="24" textAnchor="middle" fontSize="8.5" fill={st.ks ? '#fef08a' : '#64748b'}>
                    {st.ks ? '已掉牌' : '正常'}
                  </text>
                </g>
              </g>
            ))}

            {/* 电流二次回路与 A/B/C 三相电流表（下方） */}
            <g transform="translate(270, 254)">
              <rect x="0" y="0" width="590" height="195" rx="6" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.4" />
              <text x="14" y="22" fontSize="12" fontWeight="700" fill="#0f172a">
                TA 二次交流电流测量回路（星形接线 · 变比 300/5A）
              </text>

              {/* 三相电流表卡片 */}
              {[
                { ph: 'A相', color: '#d97706', bg: '#fef3c7', prim: electrical.primaryCurrent.a, sec: electrical.secondaryCurrent.a, x: 24 },
                { ph: 'B相', color: '#059669', bg: '#d1fae5', prim: electrical.primaryCurrent.b, sec: electrical.secondaryCurrent.b, x: 210 },
                { ph: 'C相', color: '#dc2626', bg: '#fee2e2', prim: electrical.primaryCurrent.c, sec: electrical.secondaryCurrent.c, x: 396 },
              ].map((m) => (
                <g key={m.ph} transform={`translate(${m.x}, 40)`}>
                  <rect x="0" y="0" width="168" height="136" rx="6" fill="#0f172a" stroke={m.color} strokeWidth="2" />
                  <rect x="0" y="0" width="168" height="24" rx="4" fill={m.bg} />
                  <text x="84" y="16" textAnchor="middle" fontSize="11" fontWeight="700" fill={m.color}>
                    {m.ph} 电流表（{m.ph[0]}）
                  </text>
                  <text x="12" y="52" fontSize="10" fill="#94a3b8">一次电流</text>
                  <text x="156" y="55" textAnchor="end" fontSize="16" fontWeight="700" fill="#4ade80" className="font-mono-num">
                    {m.prim.mag.toFixed(1)} A
                  </text>
                  <text x="12" y="84" fontSize="10" fill="#94a3b8">二次电流</text>
                  <text x="156" y="86" textAnchor="end" fontSize="14" fontWeight="700" fill="#38bdf8" className="font-mono-num">
                    {m.sec.mag.toFixed(2)} A
                  </text>
                  <text x="12" y="116" fontSize="10" fill="#94a3b8">相角</text>
                  <text x="156" y="116" textAnchor="end" fontSize="12" fill="#e2e8f0" className="font-mono-num">
                    {m.prim.deg.toFixed(1)}°
                  </text>
                </g>
              ))}
            </g>

            {/* ==================== 区域 3：断路器控制与信号回路（右侧） ==================== */}
            <g transform="translate(888, 24)">
              <rect x="0" y="0" width="214" height="425" rx="6" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
              <rect x="0" y="0" width="214" height="32" rx="6" fill="#144c7e" />
              <text x="107" y="21" textAnchor="middle" fontSize="12" fontWeight="700" fill="#fff">
                三、断路器控制与信号屏
              </text>

              {/* 断路器位置指示灯 */}
              <g transform="translate(24, 52)">
                <circle cx="24" cy="14" r="11" fill={sim.qfClosed ? '#ef4444' : '#334155'} stroke="#0f172a" strokeWidth="1.5" />
                <text x="24" y="40" textAnchor="middle" fontSize="10" fontWeight="700" fill="#334155">合位红灯</text>

                <circle cx="142" cy="14" r="11" fill={!sim.qfClosed ? '#22c55e' : '#334155'} stroke="#0f172a" strokeWidth="1.5" />
                <text x="142" y="40" textAnchor="middle" fontSize="10" fontWeight="700" fill="#334155">跳位绿灯</text>
              </g>

              {/* 信号掉牌光字牌 */}
              <text x="16" y="122" fontSize="11" fontWeight="700" fill="#334155">保护动作光字牌（掉牌锁存）</text>
              {[
                { label: 'KS-I 速断动作', on: ksFlag.s1, y: 132 },
                { label: 'KS-II 限时速断动作', on: ksFlag.s2, y: 168 },
                { label: 'KS-III 过电流动作', on: ksFlag.s3, y: 204 },
              ].map((lamp) => (
                <g key={lamp.label} transform={`translate(16, ${lamp.y})`}>
                  <rect
                    x="0"
                    y="0"
                    width="182"
                    height="28"
                    rx="4"
                    fill={lamp.on ? '#dc2626' : '#f1f5f9'}
                    stroke={lamp.on ? '#7f1d1d' : '#94a3b8'}
                    strokeWidth="1.5"
                  />
                  <text x="91" y="18" textAnchor="middle" fontSize="11" fontWeight="700" fill={lamp.on ? '#fef08a' : '#64748b'}>
                    {lamp.label}
                  </text>
                </g>
              ))}

              {/* 操动机构线圈状态 */}
              <g transform="translate(16, 250)">
                <rect x="0" y="0" width="182" height="58" rx="5" fill="#f8fafc" stroke="#cbd5e1" />
                <text x="10" y="20" fontSize="10.5" fill="#475569">
                  跳闸线圈 QF-YT：
                  <tspan fontWeight="700" fill={sim.tripCoilEnergized ? '#dc2626' : '#64748b'}>
                    {sim.tripCoilEnergized ? '励磁跳闸中' : '未励磁'}
                  </tspan>
                </text>
                <text x="10" y="42" fontSize="10.5" fill="#475569">
                  弹簧储能机构 M：
                  <tspan fontWeight="700" fill="#15803d">已储能</tspan>
                </text>
              </g>

              {/* 就地按钮：合闸 & 信号复位 */}
              <g
                transform="translate(16, 324)"
                onClick={() => sendWorker({ type: 'CLOSE_BREAKER' })}
                className="cursor-pointer"
              >
                <rect x="0" y="0" width="182" height="36" rx="5" fill={sim.qfClosed ? '#cbd5e1' : '#16a34a'} />
                <text x="91" y="23" textAnchor="middle" fontSize="12" fontWeight="700" fill={sim.qfClosed ? '#64748b' : '#ffffff'}>
                  {sim.qfClosed ? '断路器 QF 已在合位' : '按下合闸按钮（QF-YC）'}
                </text>
              </g>

              <g
                transform="translate(16, 372)"
                onClick={() => sendWorker({ type: 'RESET_SIGNALS' })}
                className="cursor-pointer"
              >
                <rect
                  x="0"
                  y="0"
                  width="182"
                  height="36"
                  rx="5"
                  fill={ksFlag.s1 || ksFlag.s2 || ksFlag.s3 ? '#f59e0b' : '#e2e8f0'}
                />
                <text
                  x="91"
                  y="23"
                  textAnchor="middle"
                  fontSize="12"
                  fontWeight="700"
                  fill={ksFlag.s1 || ksFlag.s2 || ksFlag.s3 ? '#0f172a' : '#64748b'}
                >
                  信号复归按钮
                </text>
              </g>
            </g>
          </svg>
        </div>

        {/* 右侧专业控制与整定配合栏 */}
        <aside className="flex w-full lg:w-96 shrink-0 flex-col border-t lg:border-t-0 lg:border-l border-slate-300 bg-white lg:overflow-hidden">
          {/* 标签头 */}
          <div className="grid grid-cols-3 border-b border-slate-300 bg-slate-100 text-xs font-semibold">
            <button
              type="button"
              onClick={() => setRightTab('control')}
              className={`flex items-center justify-center gap-1 py-2 border-b-2 ${
                rightTab === 'control' ? 'border-sky-600 bg-white text-sky-800' : 'border-transparent text-slate-600'
              }`}
            >
              <Zap className="h-3.5 w-3.5" />
              故障与操控
            </button>
            <button
              type="button"
              onClick={() => setRightTab('setting')}
              className={`flex items-center justify-center gap-1 py-2 border-b-2 ${
                rightTab === 'setting' ? 'border-sky-600 bg-white text-sky-800' : 'border-transparent text-slate-600'
              }`}
            >
              <SlidersHorizontal className="h-3.5 w-3.5" />
              整定与配合
            </button>
            <button
              type="button"
              onClick={() => setRightTab('soe')}
              className={`flex items-center justify-center gap-1 py-2 border-b-2 ${
                rightTab === 'soe' ? 'border-sky-600 bg-white text-sky-800' : 'border-transparent text-slate-600'
              }`}
            >
              <ListChecks className="h-3.5 w-3.5" />
              SOE ({sim.soe.length})
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-3.5 text-xs space-y-3.5">
            {rightTab === 'control' && (
              <>
                {/* 系统运行方式 */}
                <section className="rounded border border-slate-200 bg-slate-50 p-3 space-y-2">
                  <div className="font-bold text-slate-700">1. 系统运行方式</div>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => sendWorker({ type: 'SET_MODE', mode: 'max' })}
                      className={`rounded border py-1.5 font-semibold ${
                        sim.mode === 'max'
                          ? 'border-sky-600 bg-sky-600 text-white'
                          : 'border-slate-300 bg-white text-slate-700'
                      }`}
                    >
                      最大方式 (Xs=0.5Ω)
                    </button>
                    <button
                      type="button"
                      onClick={() => sendWorker({ type: 'SET_MODE', mode: 'min' })}
                      className={`rounded border py-1.5 font-semibold ${
                        sim.mode === 'min'
                          ? 'border-sky-600 bg-sky-600 text-white'
                          : 'border-slate-300 bg-white text-slate-700'
                      }`}
                    >
                      最小方式 (Xs=0.8Ω)
                    </button>
                  </div>
                </section>

                {/* 短路故障注入控制台 */}
                <section className="rounded border border-slate-200 bg-slate-50 p-3 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-700">2. 短路故障注入控制台</span>
                    <span className="rounded bg-slate-200 px-1.5 py-0.5 text-[10px] font-medium text-slate-700">
                      {faultRatio <= 1 ? 'AB 线路区内' : '下级线路区外'}
                    </span>
                  </div>

                  <div>
                    <label className="text-slate-600">故障类型</label>
                    <select
                      value={selectedFaultType}
                      onChange={(e) => {
                        const t = e.target.value as FaultType;
                        setSelectedFaultType(t);
                        if (faultActive) triggerFault(faultRatio, t);
                      }}
                      className="mt-1 w-full rounded border border-slate-300 bg-white px-2 py-1.5 text-slate-800"
                    >
                      {FAULT_OPTIONS.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <div className="flex justify-between font-mono-num">
                      <span className="text-slate-600">故障点位置（距母线A）</span>
                      <strong className="text-rose-600">
                        {(faultRatio * sim.params.lineLengthKm).toFixed(1)} km ({Math.round(faultRatio * 100)}%)
                      </strong>
                    </div>
                    <input
                      type="range"
                      min={0.05}
                      max={1.3}
                      step={0.05}
                      value={faultRatio}
                      onChange={(e) => {
                        const r = Number(e.target.value);
                        setFaultRatio(r);
                        if (faultActive) triggerFault(r);
                      }}
                      className="mt-1 w-full accent-rose-600"
                    />
                    <div className="mt-1 grid grid-cols-3 gap-1.5 text-[11px]">
                      <button
                        type="button"
                        onClick={() => triggerFault(0.2, 'ABC')}
                        className="rounded border border-rose-200 bg-rose-50 py-1 font-medium text-rose-700 hover:bg-rose-100"
                      >
                        首端2km三相
                      </button>
                      <button
                        type="button"
                        onClick={() => triggerFault(0.9, 'BC')}
                        className="rounded border border-amber-200 bg-amber-50 py-1 font-medium text-amber-800 hover:bg-amber-100"
                      >
                        末端9km两相
                      </button>
                      <button
                        type="button"
                        onClick={() => triggerFault(1.25, 'BC')}
                        className="rounded border border-slate-300 bg-white py-1 font-medium text-slate-700 hover:bg-slate-100"
                      >
                        区外12.5km
                      </button>
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between font-mono-num">
                      <span className="text-slate-600">过渡电阻 Rf</span>
                      <strong>{faultRf.toFixed(1)} Ω</strong>
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={10}
                      step={0.5}
                      value={faultRf}
                      onChange={(e) => setFaultRf(Number(e.target.value))}
                      className="mt-1 w-full accent-slate-600"
                    />
                  </div>

                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => triggerFault()}
                      className="flex flex-1 items-center justify-center gap-1.5 rounded bg-rose-600 py-2 font-bold text-white hover:bg-rose-700"
                    >
                      <Zap className="h-4 w-4" />
                      立即注入故障
                    </button>
                    <button
                      type="button"
                      onClick={clearFault}
                      disabled={!faultActive}
                      className="rounded border border-slate-300 bg-white px-3 py-2 font-semibold text-slate-700 hover:bg-slate-100 disabled:opacity-40"
                    >
                      清除
                    </button>
                  </div>
                </section>

                {/* 实时序分量与母线电压监测 */}
                <section className="rounded border border-slate-200 bg-slate-900 p-3 text-slate-100 font-mono-num space-y-2">
                  <div className="flex items-center justify-between text-[11px] text-sky-300 font-sans font-semibold">
                    <span className="flex items-center gap-1">
                      <Activity className="h-3.5 w-3.5" />
                      保护安装处对称分量与电压
                    </span>
                    <span className="text-slate-400">{electrical.zoneLabel}</span>
                  </div>
                  <div className="grid grid-cols-3 gap-2 text-center">
                    <div className="rounded bg-slate-800 p-1.5">
                      <div className="text-[10px] text-slate-400">正序 I1</div>
                      <div className="font-bold text-emerald-400">{electrical.seqCurrentA.i1.toFixed(0)} A</div>
                    </div>
                    <div className="rounded bg-slate-800 p-1.5">
                      <div className="text-[10px] text-slate-400">负序 I2</div>
                      <div className="font-bold text-amber-400">{electrical.seqCurrentA.i2.toFixed(0)} A</div>
                    </div>
                    <div className="rounded bg-slate-800 p-1.5">
                      <div className="text-[10px] text-slate-400">零序 I0</div>
                      <div className="font-bold text-rose-400">{electrical.seqCurrentA.i0.toFixed(0)} A</div>
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-2 text-center text-[11px]">
                    <div>Ua: <span className="text-yellow-300">{electrical.primaryVoltageKv.a.mag.toFixed(2)}kV</span></div>
                    <div>Ub: <span className="text-emerald-300">{electrical.primaryVoltageKv.b.mag.toFixed(2)}kV</span></div>
                    <div>Uc: <span className="text-rose-300">{electrical.primaryVoltageKv.c.mag.toFixed(2)}kV</span></div>
                  </div>
                </section>
              </>
            )}

            {rightTab === 'setting' && (
              <>
                <AlongLineChart
                  params={sim.params}
                  settings={settings}
                  faultLocationRatio={faultRatio}
                  faultActive={faultActive}
                  currentMaxA={electrical.maxPrimaryCurrentA}
                />

                <section className="rounded border border-slate-200 bg-slate-50 p-3 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-800">保护定值整定与硬压板</span>
                    <button
                      type="button"
                      onClick={restoreRecommendedSettings}
                      className="rounded border border-sky-300 bg-sky-50 px-2 py-0.5 text-[11px] font-semibold text-sky-700 hover:bg-sky-100"
                    >
                      恢复推荐整定值
                    </button>
                  </div>

                  {/* I段 */}
                  <div className="rounded border border-slate-200 bg-white p-2.5 space-y-1.5">
                    <div className="flex items-center justify-between">
                      <label className="flex items-center gap-1.5 font-bold text-rose-700">
                        <input
                          type="checkbox"
                          checked={settings.stage1Enabled}
                          onChange={(e) => sendWorker({ type: 'SET_SETTINGS', settings: { stage1Enabled: e.target.checked } })}
                        />
                        I 段瞬时电流速断
                      </label>
                      <span className="font-mono-num text-[11px] text-slate-500">
                        二次 {(settings.stage1CurrentPrimaryA / sim.params.taRatio).toFixed(2)} A
                      </span>
                    </div>
                    <div className="flex items-center gap-2 font-mono-num">
                      <input
                        type="range"
                        min={1000}
                        max={4000}
                        step={50}
                        value={settings.stage1CurrentPrimaryA}
                        onChange={(e) => sendWorker({ type: 'SET_SETTINGS', settings: { stage1CurrentPrimaryA: Number(e.target.value) } })}
                        className="flex-1 accent-rose-600"
                      />
                      <span className="w-16 text-right font-bold">{settings.stage1CurrentPrimaryA} A</span>
                    </div>
                  </div>

                  {/* II段 */}
                  <div className="rounded border border-slate-200 bg-white p-2.5 space-y-1.5">
                    <div className="flex items-center justify-between">
                      <label className="flex items-center gap-1.5 font-bold text-orange-700">
                        <input
                          type="checkbox"
                          checked={settings.stage2Enabled}
                          onChange={(e) => sendWorker({ type: 'SET_SETTINGS', settings: { stage2Enabled: e.target.checked } })}
                        />
                        II 段限时电流速断
                      </label>
                      <span className="font-mono-num text-[11px] text-slate-500">
                        二次 {(settings.stage2CurrentPrimaryA / sim.params.taRatio).toFixed(2)} A
                      </span>
                    </div>
                    <div className="flex items-center gap-2 font-mono-num">
                      <input
                        type="range"
                        min={500}
                        max={2200}
                        step={20}
                        value={settings.stage2CurrentPrimaryA}
                        onChange={(e) => sendWorker({ type: 'SET_SETTINGS', settings: { stage2CurrentPrimaryA: Number(e.target.value) } })}
                        className="flex-1 accent-orange-600"
                      />
                      <span className="w-16 text-right font-bold">{settings.stage2CurrentPrimaryA} A</span>
                    </div>
                    <div className="flex items-center gap-2 font-mono-num">
                      <span className="text-slate-500">延时</span>
                      <input
                        type="range"
                        min={0.2}
                        max={1.5}
                        step={0.1}
                        value={settings.stage2TimeSec}
                        onChange={(e) => sendWorker({ type: 'SET_SETTINGS', settings: { stage2TimeSec: Number(e.target.value) } })}
                        className="flex-1 accent-orange-600"
                      />
                      <span className="w-16 text-right font-bold">{settings.stage2TimeSec.toFixed(1)} s</span>
                    </div>
                  </div>

                  {/* III段 */}
                  <div className="rounded border border-slate-200 bg-white p-2.5 space-y-1.5">
                    <div className="flex items-center justify-between">
                      <label className="flex items-center gap-1.5 font-bold text-amber-700">
                        <input
                          type="checkbox"
                          checked={settings.stage3Enabled}
                          onChange={(e) => sendWorker({ type: 'SET_SETTINGS', settings: { stage3Enabled: e.target.checked } })}
                        />
                        III 段定时限过电流
                      </label>
                      <span className="font-mono-num text-[11px] text-slate-500">
                        二次 {(settings.stage3CurrentPrimaryA / sim.params.taRatio).toFixed(2)} A
                      </span>
                    </div>
                    <div className="flex items-center gap-2 font-mono-num">
                      <input
                        type="range"
                        min={300}
                        max={1400}
                        step={20}
                        value={settings.stage3CurrentPrimaryA}
                        onChange={(e) => sendWorker({ type: 'SET_SETTINGS', settings: { stage3CurrentPrimaryA: Number(e.target.value) } })}
                        className="flex-1 accent-amber-600"
                      />
                      <span className="w-16 text-right font-bold">{settings.stage3CurrentPrimaryA} A</span>
                    </div>
                    <div className="flex items-center gap-2 font-mono-num">
                      <span className="text-slate-500">延时</span>
                      <input
                        type="range"
                        min={0.5}
                        max={2.5}
                        step={0.1}
                        value={settings.stage3TimeSec}
                        onChange={(e) => sendWorker({ type: 'SET_SETTINGS', settings: { stage3TimeSec: Number(e.target.value) } })}
                        className="flex-1 accent-amber-600"
                      />
                      <span className="w-16 text-right font-bold">{settings.stage3TimeSec.toFixed(1)} s</span>
                    </div>
                  </div>
                </section>
              </>
            )}

            {rightTab === 'soe' && (
              <div className="space-y-2">
                {sim.soe.map((ev) => (
                  <div
                    key={ev.id}
                    className={`rounded border p-2 text-[11px] ${
                      ev.level === 'trip'
                        ? 'border-rose-300 bg-rose-50 text-rose-900'
                        : ev.level === 'warn' || ev.level === 'action'
                          ? 'border-amber-300 bg-amber-50 text-amber-900'
                          : 'border-slate-200 bg-slate-50 text-slate-700'
                    }`}
                  >
                    <div className="flex items-center justify-between font-mono-num text-[10px] opacity-80">
                      <span className="font-bold">{ev.source}</span>
                      <span>t = {ev.timeSec.toFixed(3)} s</span>
                    </div>
                    <div className="mt-0.5 leading-snug">{ev.message}</div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </aside>
      </div>

      {/* 底部可折叠故障录波仪 */}
      <div className={`flex flex-col border-t-2 border-slate-400 transition-all ${recorderOpen ? 'h-56' : 'h-8'}`}>
        <button
          type="button"
          onClick={() => setRecorderOpen((v) => !v)}
          className="flex h-8 shrink-0 items-center justify-between bg-slate-800 px-3 text-xs font-semibold text-slate-200 hover:bg-slate-700"
        >
          <span>故障录波面板（点击展开/收起 · 支持拖拽 A/B 双游标测算切除时间）</span>
          {recorderOpen ? <ChevronDown className="h-4 w-4" /> : <ChevronUp className="h-4 w-4" />}
        </button>
        {recorderOpen && (
          <div className="flex-1 overflow-hidden">
            <FaultRecorder
              samples={sim.waveforms}
              faultTriggerTimeSec={sim.faultTriggerTimeSec}
              onClear={() => sendWorker({ type: 'RESET' })}
            />
          </div>
        )}
      </div>
    </div>
  );
};
