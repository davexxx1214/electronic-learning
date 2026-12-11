import React, { useEffect, useState } from 'react';
import { CheckCircle2, ClipboardPlus, Power, RotateCcw, Trash2 } from 'lucide-react';
import { CoilConnection, stepDL11 } from '@/core/relay/electromagnetic';

interface DL11Record {
  id: number;
  connection: CoilConnection;
  dialA: number;
  iopA: number | null;
  ireA: number | null;
  kr: number | null;
}

/**
 * 【1】DL-11 电磁型电流继电器特性实验台
 */
export const DL11Lab: React.FC = () => {
  const [dialSettingA, setDialSettingA] = useState(3.0);
  const [connection, setConnection] = useState<CoilConnection>('series');
  const [returnRatio] = useState(0.86);
  const [switchClosed, setSwitchClosed] = useState(true);
  const [sourceCurrentA, setSourceCurrentA] = useState(0.0);

  const [energized, setEnergized] = useState(false);
  const [measuredIop, setMeasuredIop] = useState<number | null>(null);
  const [measuredIre, setMeasuredIre] = useState<number | null>(null);
  const [records, setRecords] = useState<DL11Record[]>([]);

  const state = stepDL11(
    { dialSettingA, connection, returnRatio },
    energized,
    sourceCurrentA,
    switchClosed
  );

  // 监测动作瞬间与返回瞬间，自动捕获实测 Iop / Ire
  useEffect(() => {
    if (state.energized !== energized) {
      if (state.energized && !energized) {
        setMeasuredIop(Number(state.appliedCurrentA.toFixed(2)));
        setMeasuredIre(null);
      } else if (!state.energized && energized && switchClosed) {
        setMeasuredIre(Number(state.appliedCurrentA.toFixed(2)));
      }
      setEnergized(state.energized);
    }
  }, [state.energized, state.appliedCurrentA, energized, switchClosed]);

  const maxSlider = connection === 'parallel' ? 12 : 7;
  const activeFlow = switchClosed && state.appliedCurrentA > 0.05;

  const adjustCurrent = (delta: number) => {
    setSourceCurrentA((v) => Number(Math.max(0, Math.min(maxSlider, v + delta)).toFixed(2)));
  };

  const addRecord = () => {
    const kr =
      measuredIop && measuredIre && measuredIop > 0
        ? Number((measuredIre / measuredIop).toFixed(3))
        : null;
    setRecords((prev) => [
      {
        id: prev.length + 1,
        connection,
        dialA: dialSettingA,
        iopA: measuredIop,
        ireA: measuredIre,
        kr,
      },
      ...prev,
    ]);
  };

  const resetTest = () => {
    setSourceCurrentA(0);
    setEnergized(false);
    setMeasuredIop(null);
    setMeasuredIre(null);
  };

  return (
    <div className="flex h-full flex-col lg:flex-row overflow-y-auto lg:overflow-hidden">
      {/* 左侧主画布：专业工程展开图 + 实物状态指示 */}
      <div className="flex shrink-0 lg:shrink lg:flex-1 flex-col lg:overflow-hidden border-b lg:border-b-0 lg:border-r border-slate-300">
        {/* 状态摘要栏 */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-300 bg-slate-50 px-4 py-2 text-xs">
          <div className="flex items-center gap-4">
            <span className="font-semibold text-slate-700">
              线圈接法：
              <span className="ml-1 rounded bg-sky-100 px-1.5 py-0.5 text-sky-800">
                {connection === 'series' ? '串联（1× 量程）' : '并联（2× 量程）'}
              </span>
            </span>
            <span className="font-mono-num text-slate-600">
              1PA 试验电流：<strong className="text-slate-900">{state.appliedCurrentA.toFixed(2)} A</strong>
            </span>
            <span className="font-mono-num text-slate-600">
              2PA 信号电流：<strong className={state.energized ? 'text-emerald-700' : 'text-slate-400'}>
                {state.energized ? '0.12 A' : '0.00 A'}
              </strong>
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 font-semibold ${
                state.energized
                  ? 'bg-rose-100 text-rose-700 ring-1 ring-rose-300'
                  : 'bg-slate-200 text-slate-600'
              }`}
            >
              <span className={`h-2 w-2 rounded-full ${state.energized ? 'bg-rose-600 animate-pulse' : 'bg-slate-400'}`} />
              {state.energized ? '继电器已动作（触点闭合）' : '继电器未动作（触点断开）'}
            </span>
          </div>
        </div>

        {/* SVG 原理图画布 */}
        <div className="schematic-grid flex lg:flex-1 items-center justify-center overflow-x-auto p-3 sm:p-4">
          <svg viewBox="0 0 820 440" className="w-full min-w-[600px] sm:min-w-0 max-w-4xl select-none">
            {/* ==================== 上部：交流试验电流回路 ==================== */}
            <text x="26" y="30" fontSize="13" fontWeight="700" fill="#1e293b">
              一、交流试验主回路（励磁线圈侧）
            </text>

            {/* 可调交流电源 */}
            <g transform="translate(80, 115)">
              <circle cx="0" cy="0" r="24" fill="#fff" stroke="#0f172a" strokeWidth="2" />
              <path d="M -11 0 Q -5.5 -10 0 0 T 11 0" fill="none" stroke="#0f172a" strokeWidth="2" />
              {/* 可调斜箭头 */}
              <line x1="-22" y1="22" x2="22" y2="-22" stroke="#0284c7" strokeWidth="1.8" />
              <polygon points="22,-22 14,-20 20,-14" fill="#0284c7" />
              <text x="-38" y="-14" fontSize="11" fill="#475569" fontWeight="600">L</text>
              <text x="-38" y="22" fontSize="11" fill="#475569" fontWeight="600">N</text>
              <text x="0" y="42" textAnchor="middle" fontSize="11" fill="#334155">可调交流源</text>
            </g>

            {/* 电源到 ST 开关 */}
            <line x1="104" y1="100" x2="175" y2="100" stroke="#0f172a" strokeWidth="2" />
            <line x1="104" y1="130" x2="175" y2="130" stroke="#0f172a" strokeWidth="2" />

            {/* 双刀试验开关 ST（点击可切换） */}
            <g
              transform="translate(175, 100)"
              onClick={() => setSwitchClosed((s) => !s)}
              className="cursor-pointer"
            >
              <rect x="-10" y="-22" width="70" height="76" rx="6" fill="transparent" />
              <circle cx="0" cy="0" r="3.5" fill="#fff" stroke="#0f172a" strokeWidth="2" />
              <circle cx="48" cy="0" r="3.5" fill="#fff" stroke="#0f172a" strokeWidth="2" />
              <line
                x1="0"
                y1="0"
                x2={switchClosed ? 48 : 42}
                y2={switchClosed ? 0 : -16}
                stroke={switchClosed ? '#dc2626' : '#0f172a'}
                strokeWidth="2.4"
              />
              <circle cx="0" cy="30" r="3.5" fill="#fff" stroke="#0f172a" strokeWidth="2" />
              <circle cx="48" cy="30" r="3.5" fill="#fff" stroke="#0f172a" strokeWidth="2" />
              <line
                x1="0"
                y1="30"
                x2={switchClosed ? 48 : 42}
                y2={switchClosed ? 30 : 14}
                stroke={switchClosed ? '#dc2626' : '#0f172a'}
                strokeWidth="2.4"
              />
              <line x1="22" y1={switchClosed ? 0 : -8} x2="22" y2={switchClosed ? 30 : 22} stroke="#64748b" strokeWidth="1.2" strokeDasharray="3 2" />
              <text x="24" y="54" textAnchor="middle" fontSize="11" fontWeight="700" fill={switchClosed ? '#b91c1c' : '#334155'}>
                ST ({switchClosed ? '合' : '分'})
              </text>
            </g>

            {/* 开关到 1PA 电流表与限流电阻 */}
            <line
              x1="223"
              y1="100"
              x2="310"
              y2="100"
              stroke={activeFlow ? '#dc2626' : '#0f172a'}
              strokeWidth={activeFlow ? 2.5 : 2}
              className={activeFlow ? 'wire-flow' : ''}
            />

            {/* 电流表 1PA */}
            <g transform="translate(335, 100)">
              <circle cx="0" cy="0" r="24" fill="#0f172a" stroke="#334155" strokeWidth="2.2" />
              <text x="0" y="-4" textAnchor="middle" fontSize="11" fill="#38bdf8" fontWeight="700">A</text>
              <text x="0" y="12" textAnchor="middle" fontSize="11" fill="#4ade80" className="font-mono-num" fontWeight="700">
                {state.appliedCurrentA.toFixed(2)}
              </text>
              <text x="0" y="39" textAnchor="middle" fontSize="11" fill="#334155" fontWeight="600">1PA</text>
            </g>

            {/* 1PA 到滑线电阻 R */}
            <line x1="359" y1="100" x2="430" y2="100" stroke={activeFlow ? '#dc2626' : '#0f172a'} strokeWidth="2" />
            <g transform="translate(430, 91)">
              <rect x="0" y="0" width="54" height="18" fill="#fff" stroke="#0f172a" strokeWidth="2" />
              <text x="27" y="34" textAnchor="middle" fontSize="11" fill="#475569">限流电阻 R</text>
            </g>

            {/* 右侧引线进入两只 DL-11 线圈（动态展示串联 vs 并联接线！） */}
            {connection === 'series' ? (
              <g>
                {/* 串联回路：R右端 -> 线圈1 -> 线圈2 -> 回到 ST 下端 */}
                <polyline
                  points="484,100 680,100 680,185 605,185"
                  fill="none"
                  stroke={activeFlow ? '#dc2626' : '#0f172a'}
                  strokeWidth={activeFlow ? 2.4 : 2}
                  className={activeFlow ? 'wire-flow' : ''}
                />
                {/* 线圈 2 */}
                <g transform="translate(555, 169)">
                  <rect x="0" y="0" width="50" height="32" rx="3" fill={state.energized ? '#fee2e2' : '#fff'} stroke={state.energized ? '#dc2626' : '#0f172a'} strokeWidth="2" />
                  <text x="25" y="20" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0f172a">I&gt; 2</text>
                  <text x="25" y="48" textAnchor="middle" fontSize="11" fill="#475569">DL-11 线圈2</text>
                </g>
                {/* 线圈1与线圈2串联连接线 */}
                <line x1="555" y1="185" x2="435" y2="185" stroke={activeFlow ? '#dc2626' : '#0f172a'} strokeWidth="2" />
                {/* 线圈 1 */}
                <g transform="translate(385, 169)">
                  <rect x="0" y="0" width="50" height="32" rx="3" fill={state.energized ? '#fee2e2' : '#fff'} stroke={state.energized ? '#dc2626' : '#0f172a'} strokeWidth="2" />
                  <text x="25" y="20" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0f172a">I&gt; 1</text>
                  <text x="25" y="48" textAnchor="middle" fontSize="11" fill="#475569">DL-11 线圈1</text>
                </g>
                {/* 线圈1左端回 ST 下端 */}
                <polyline
                  points="385,185 265,185 265,130 223,130"
                  fill="none"
                  stroke={activeFlow ? '#dc2626' : '#0f172a'}
                  strokeWidth={activeFlow ? 2.4 : 2}
                />
              </g>
            ) : (
              <g>
                {/* 并联回路：两条支路并联 */}
                <polyline
                  points="484,100 680,100 680,198 585,198"
                  fill="none"
                  stroke={activeFlow ? '#dc2626' : '#0f172a'}
                  strokeWidth={activeFlow ? 2.4 : 2}
                  className={activeFlow ? 'wire-flow' : ''}
                />
                <polyline points="680,148 585,148" fill="none" stroke={activeFlow ? '#dc2626' : '#0f172a'} strokeWidth="2" />
                <circle cx="680" cy="148" r="3.5" fill="#0f172a" />

                {/* 支路1：线圈1 */}
                <g transform="translate(515, 132)">
                  <rect x="0" y="0" width="70" height="30" rx="3" fill={state.energized ? '#fee2e2' : '#fff'} stroke={state.energized ? '#dc2626' : '#0f172a'} strokeWidth="2" />
                  <text x="35" y="19" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0f172a">DL-11 线圈1</text>
                </g>
                {/* 支路2：线圈2 */}
                <g transform="translate(515, 182)">
                  <rect x="0" y="0" width="70" height="30" rx="3" fill={state.energized ? '#fee2e2' : '#fff'} stroke={state.energized ? '#dc2626' : '#0f172a'} strokeWidth="2" />
                  <text x="35" y="19" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0f172a">DL-11 线圈2</text>
                </g>
                {/* 左侧汇合回 ST */}
                <polyline points="515,148 455,148 455,198 515,198" fill="none" stroke={activeFlow ? '#dc2626' : '#0f172a'} strokeWidth="2" />
                <circle cx="455" cy="173" r="3.5" fill="#0f172a" />
                <polyline
                  points="455,173 265,173 265,130 223,130"
                  fill="none"
                  stroke={activeFlow ? '#dc2626' : '#0f172a'}
                  strokeWidth="2"
                />
                <text x="550" y="228" textAnchor="middle" fontSize="11" fill="#0369a1" fontWeight="600">
                  （两线圈并联：动作电流翻倍 = {state.pickupCurrentA.toFixed(1)} A）
                </text>
              </g>
            )}

            {/* ==================== 下部：直流信号与触点回路 ==================== */}
            <line x1="20" y1="252" x2="790" y2="252" stroke="#cbd5e1" strokeWidth="1" strokeDasharray="5 5" />
            <text x="26" y="278" fontSize="13" fontWeight="700" fill="#1e293b">
              二、直流触点检测回路（动作/返回指示）
            </text>

            {/* 直流电源 U2 */}
            <g transform="translate(80, 345)">
              <circle cx="0" cy="0" r="22" fill="#fff" stroke="#0f172a" strokeWidth="2" />
              <line x1="-10" y1="-5" x2="10" y2="-5" stroke="#0f172a" strokeWidth="2" />
              <line x1="-6" y1="5" x2="6" y2="5" stroke="#0f172a" strokeWidth="2" strokeDasharray="3 2" />
              <text x="0" y="38" textAnchor="middle" fontSize="11" fill="#334155">直流源 U2 (24V)</text>
            </g>

            {/* 直流回路布线 */}
            <polyline
              points="80,323 80,305 170,305"
              fill="none"
              stroke={state.energized ? '#16a34a' : '#0f172a'}
              strokeWidth="2"
            />

            {/* 电流表 2PA */}
            <g transform="translate(195, 305)">
              <circle cx="0" cy="0" r="22" fill="#0f172a" stroke="#334155" strokeWidth="2" />
              <text x="0" y="-3" textAnchor="middle" fontSize="10" fill="#38bdf8" fontWeight="700">A</text>
              <text x="0" y="11" textAnchor="middle" fontSize="10" fill={state.energized ? '#4ade80' : '#64748b'} className="font-mono-num">
                {state.energized ? '0.12' : '0.00'}
              </text>
              <text x="0" y="36" textAnchor="middle" fontSize="11" fill="#334155" fontWeight="600">2PA</text>
            </g>

            <line x1="217" y1="305" x2="310" y2="305" stroke={state.energized ? '#16a34a' : '#0f172a'} strokeWidth="2" />

            {/* DL-11-1 常开动合触点（动态吸合） */}
            <g transform="translate(310, 305)">
              <circle cx="0" cy="0" r="3.5" fill="#fff" stroke="#0f172a" strokeWidth="2" />
              <circle cx="52" cy="0" r="3.5" fill="#fff" stroke="#0f172a" strokeWidth="2" />
              <line
                x1="0"
                y1="0"
                x2={state.energized ? 52 : 46}
                y2={state.energized ? 0 : -18}
                stroke={state.energized ? '#16a34a' : '#0f172a'}
                strokeWidth="2.6"
              />
              <text x="26" y="24" textAnchor="middle" fontSize="11" fontWeight="700" fill={state.energized ? '#15803d' : '#334155'}>
                DL-11-1 常开触点
              </text>
            </g>

            {/* 触点到动作指示灯与回到负极 */}
            <polyline
              points="362,305 460,305 460,335"
              fill="none"
              stroke={state.energized ? '#16a34a' : '#0f172a'}
              strokeWidth="2"
            />
            <g transform="translate(460, 355)">
              <circle
                cx="0"
                cy="0"
                r="18"
                fill={state.energized ? '#ef4444' : '#e2e8f0'}
                stroke={state.energized ? '#991b1b' : '#475569'}
                strokeWidth="2"
              />
              <line x1="-12" y1="-12" x2="12" y2="12" stroke={state.energized ? '#fff' : '#64748b'} strokeWidth="1.6" />
              <line x1="-12" y1="12" x2="12" y2="-12" stroke={state.energized ? '#fff' : '#64748b'} strokeWidth="1.6" />
              <text x="0" y="34" textAnchor="middle" fontSize="11" fontWeight="700" fill={state.energized ? '#dc2626' : '#475569'}>
                {state.energized ? 'HL 亮（动作）' : 'HL 灭'}
              </text>
            </g>
            <polyline
              points="460,373 460,400 80,400 80,367"
              fill="none"
              stroke={state.energized ? '#16a34a' : '#0f172a'}
              strokeWidth="2"
            />

            {/* 右下角：DL-11 刻度盘与电磁衔铁动态示意 */}
            <g transform="translate(650, 340)">
              <rect x="-85" y="-65" width="170" height="120" rx="8" fill="#f8fafc" stroke="#94a3b8" strokeWidth="1.5" />
              <text x="0" y="-44" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1e293b">
                DL-11 整定刻度盘
              </text>
              {/* 半圆刻度弧 */}
              <path d="M -52 12 A 52 52 0 0 1 52 12" fill="none" stroke="#64748b" strokeWidth="2.5" />
              <text x="-56" y="26" fontSize="10" fill="#475569">2A</text>
              <text x="0" y="-30" textAnchor="middle" fontSize="10" fill="#475569">3.5A</text>
              <text x="48" y="26" fontSize="10" fill="#475569">5A</text>
              {/* 整定指针 */}
              {(() => {
                const angle = -180 + ((dialSettingA - 2) / 3) * 180;
                const rad = (angle * Math.PI) / 180;
                return (
                  <line
                    x1="0"
                    y1="12"
                    x2={Math.cos(rad) * 44}
                    y2={12 + Math.sin(rad) * 44}
                    stroke="#0284c7"
                    strokeWidth="2.5"
                  />
                );
              })()}
              <circle cx="0" cy="12" r="5" fill="#0f172a" />
              <text x="0" y="42" textAnchor="middle" fontSize="11" className="font-mono-num" fill="#0369a1" fontWeight="700">
                刻度 {dialSettingA.toFixed(1)}A → 整定 {state.pickupCurrentA.toFixed(1)}A
              </text>
            </g>
          </svg>
        </div>
      </div>

      {/* 右侧实验操控与测量记录面板 */}
      <aside className="flex w-full lg:w-96 shrink-0 flex-col lg:overflow-y-auto bg-white p-3.5 sm:p-4 gap-3.5">
        {/* 1. 继电器本体参数 */}
        <section className="rounded-md border border-slate-200 bg-slate-50 p-3">
          <h3 className="text-xs font-bold uppercase tracking-wide text-slate-700">
            1. DL-11 继电器本体整定
          </h3>
          <div className="mt-2.5 space-y-3 text-xs">
            <div>
              <span className="text-slate-600">线圈连接方式</span>
              <div className="mt-1 grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setConnection('series');
                    resetTest();
                  }}
                  className={`rounded border px-2 py-1.5 font-semibold ${
                    connection === 'series'
                      ? 'border-sky-600 bg-sky-600 text-white'
                      : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  串联（2~5A）
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setConnection('parallel');
                    resetTest();
                  }}
                  className={`rounded border px-2 py-1.5 font-semibold ${
                    connection === 'parallel'
                      ? 'border-sky-600 bg-sky-600 text-white'
                      : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  并联（4~10A）
                </button>
              </div>
            </div>

            <div>
              <div className="flex justify-between">
                <span className="text-slate-600">整定刻度盘</span>
                <span className="font-mono-num font-bold text-sky-700">
                  {dialSettingA.toFixed(1)} A（实际动作值 {state.pickupCurrentA.toFixed(2)} A）
                </span>
              </div>
              <input
                type="range"
                min={2.0}
                max={5.0}
                step={0.5}
                value={dialSettingA}
                onChange={(e) => {
                  setDialSettingA(Number(e.target.value));
                  resetTest();
                }}
                className="mt-1 w-full accent-sky-600"
              />
            </div>
          </div>
        </section>

        {/* 2. 试验电源操作台 */}
        <section className="rounded-md border border-slate-200 bg-slate-50 p-3">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold uppercase tracking-wide text-slate-700">
              2. 试验电源操作台
            </h3>
            <button
              type="button"
              onClick={() => setSwitchClosed((s) => !s)}
              className={`inline-flex items-center gap-1 rounded px-2.5 py-1 text-xs font-semibold ${
                switchClosed
                  ? 'bg-rose-600 text-white hover:bg-rose-700'
                  : 'bg-emerald-600 text-white hover:bg-emerald-700'
              }`}
            >
              <Power className="h-3.5 w-3.5" />
              {switchClosed ? '断开开关 ST' : '闭合开关 ST'}
            </button>
          </div>

          <div className="mt-3 space-y-2.5 text-xs">
            <div className="flex items-center justify-between">
              <span className="text-slate-600">输出试验电流</span>
              <span className="rounded bg-slate-900 px-2 py-0.5 font-mono-num text-sm font-bold text-emerald-400">
                {sourceCurrentA.toFixed(2)} A
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={maxSlider}
              step={0.05}
              value={sourceCurrentA}
              onChange={(e) => setSourceCurrentA(Number(e.target.value))}
              className="w-full accent-rose-600"
            />
            <div className="grid grid-cols-4 gap-1.5 font-mono-num">
              <button
                type="button"
                onClick={() => adjustCurrent(-0.2)}
                className="rounded border border-slate-300 bg-white py-1 hover:bg-slate-100"
              >
                -0.2A
              </button>
              <button
                type="button"
                onClick={() => adjustCurrent(-0.05)}
                className="rounded border border-slate-300 bg-white py-1 hover:bg-slate-100"
              >
                -0.05A
              </button>
              <button
                type="button"
                onClick={() => adjustCurrent(0.05)}
                className="rounded border border-slate-300 bg-white py-1 hover:bg-slate-100"
              >
                +0.05A
              </button>
              <button
                type="button"
                onClick={() => adjustCurrent(0.2)}
                className="rounded border border-slate-300 bg-white py-1 hover:bg-slate-100"
              >
                +0.2A
              </button>
            </div>
          </div>

          {/* 实时捕获读数 */}
          <div className="mt-3 grid grid-cols-3 gap-2 rounded border border-slate-200 bg-white p-2 text-center font-mono-num text-xs">
            <div>
              <div className="text-[10px] text-slate-400">实测动作 Iop</div>
              <div className="font-bold text-rose-600">{measuredIop !== null ? `${measuredIop.toFixed(2)} A` : '--'}</div>
            </div>
            <div>
              <div className="text-[10px] text-slate-400">实测返回 Ire</div>
              <div className="font-bold text-sky-600">{measuredIre !== null ? `${measuredIre.toFixed(2)} A` : '--'}</div>
            </div>
            <div>
              <div className="text-[10px] text-slate-400">返回系数 Kr</div>
              <div className="font-bold text-emerald-700">
                {measuredIop && measuredIre ? (measuredIre / measuredIop).toFixed(3) : '--'}
              </div>
            </div>
          </div>

          <div className="mt-2.5 flex gap-2">
            <button
              type="button"
              onClick={addRecord}
              disabled={measuredIop === null}
              className="flex flex-1 items-center justify-center gap-1.5 rounded bg-[#144c7e] py-1.5 text-xs font-semibold text-white hover:bg-[#0f3d66] disabled:opacity-40"
            >
              <ClipboardPlus className="h-3.5 w-3.5" />
              记录本次测量
            </button>
            <button
              type="button"
              onClick={resetTest}
              className="inline-flex items-center gap-1 rounded border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-slate-700 hover:bg-slate-100"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              归零
            </button>
          </div>
        </section>

        {/* 3. 实验数据记录表 */}
        <section className="flex flex-1 flex-col rounded-md border border-slate-200 bg-white p-3">
          <div className="mb-2 flex items-center justify-between">
            <h3 className="text-xs font-bold uppercase tracking-wide text-slate-700">
              3. 实验数据记录表 ({records.length})
            </h3>
            {records.length > 0 && (
              <button
                type="button"
                onClick={() => setRecords([])}
                className="inline-flex items-center gap-1 text-[11px] text-slate-400 hover:text-rose-600"
              >
                <Trash2 className="h-3 w-3" />
                清空
              </button>
            )}
          </div>
          {records.length === 0 ? (
            <p className="py-4 text-center text-xs text-slate-400">
              逐步升流测得 Iop 后再降流测得 Ire，点击“记录本次测量”自动计算返回系数。
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left font-mono-num text-[11px]">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-500">
                    <th className="py-1">接法</th>
                    <th className="py-1">刻度</th>
                    <th className="py-1">Iop</th>
                    <th className="py-1">Ire</th>
                    <th className="py-1">Kr</th>
                  </tr>
                </thead>
                <tbody>
                  {records.map((r) => (
                    <tr key={r.id} className="border-b border-slate-100">
                      <td className="py-1">{r.connection === 'series' ? '串联' : '并联'}</td>
                      <td className="py-1">{r.dialA.toFixed(1)}A</td>
                      <td className="py-1 text-rose-600">{r.iopA?.toFixed(2) ?? '--'}</td>
                      <td className="py-1 text-sky-600">{r.ireA?.toFixed(2) ?? '--'}</td>
                      <td className="py-1 font-bold text-emerald-700">
                        {r.kr !== null ? (
                          <span className="inline-flex items-center gap-0.5">
                            {r.kr.toFixed(3)}
                            {r.kr >= 0.85 && <CheckCircle2 className="h-3 w-3 text-emerald-600" />}
                          </span>
                        ) : (
                          '--'
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </aside>
    </div>
  );
};
