import React, { useEffect, useState } from 'react';
import { BellRing, Power, RotateCcw, Zap } from 'lucide-react';
import { stepDXM2A } from '@/core/relay/electromagnetic';

/**
 * 【3】DXM-2A 信号继电器动作特性实验台
 * 精确还原原版双线圈试验回路：电流启动支路（K1+R1+PA+KS-启动） + 电压电动复归支路（K2+R2+PV+KS-复归） + 信号触点 KS-1/KS-HL
 */
export const DXM2ALab: React.FC = () => {
  // 启动电流支路 K1
  const [k1Closed, setK1Closed] = useState(true);
  const [startCurrentA, setStartCurrentA] = useState(0);
  // 电动复归电压支路 K2（额定 220V，>=154V 即 70% Un 可靠电动复归）
  const [k2Closed, setK2Closed] = useState(false);
  const [resetVoltageV, setResetVoltageV] = useState(220);

  const [flagDropped, setFlagDropped] = useState(false);
  const [lastTriggerA, setLastTriggerA] = useState<number | null>(null);
  const [lastResetMode, setLastResetMode] = useState<string>('--');

  const ratedCurrentA = 0.05;
  const pickupFactor = 0.86; // 动作值 0.043A
  const electricResetReady = k2Closed && resetVoltageV >= 154;

  const state = stepDXM2A(
    { kind: 'current', ratedValue: ratedCurrentA, pickupFactor },
    flagDropped,
    startCurrentA,
    k1Closed,
    electricResetReady
  );

  useEffect(() => {
    if (state.flagDropped && !flagDropped) {
      setFlagDropped(true);
      setLastTriggerA(state.appliedValue);
    } else if (!state.flagDropped && flagDropped && electricResetReady) {
      setFlagDropped(false);
      setLastResetMode(`电动复归 (${resetVoltageV}V)`);
    }
  }, [state.flagDropped, state.appliedValue, flagDropped, electricResetReady, resetVoltageV]);

  const handleManualReset = () => {
    const res = stepDXM2A(
      { kind: 'current', ratedValue: ratedCurrentA, pickupFactor },
      flagDropped,
      startCurrentA,
      k1Closed,
      true
    );
    if (!res.flagDropped && flagDropped) {
      setFlagDropped(false);
      setLastResetMode('手动机械复归');
    }
  };

  const triggerElectricReset = () => {
    if (state.coilEnergized) return;
    setK2Closed(true);
    setTimeout(() => setK2Closed(false), 650);
  };

  return (
    <div className="flex h-full flex-col lg:flex-row overflow-y-auto lg:overflow-hidden">
      <div className="flex shrink-0 lg:shrink lg:flex-1 flex-col lg:overflow-hidden border-b lg:border-b-0 lg:border-r border-slate-300">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-300 bg-slate-50 px-4 py-2 text-xs">
          <div className="flex flex-wrap items-center gap-4 font-mono-num">
            <span>
              启动电流 PA：<strong>{state.appliedValue.toFixed(3)} A</strong>
            </span>
            <span>
              复归电压 PV：<strong>{k2Closed ? `${resetVoltageV} V` : '0 V'}</strong>
            </span>
            <span className="font-sans text-slate-500">上次复归：{lastResetMode}</span>
          </div>
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 font-semibold ${
              flagDropped ? 'bg-rose-100 text-rose-700 ring-1 ring-rose-300' : 'bg-slate-200 text-slate-600'
            }`}
          >
            <BellRing className="h-3.5 w-3.5" />
            {flagDropped ? '红牌落下（机械自锁保持）' : '信号牌正常归位'}
          </span>
        </div>

        <div className="schematic-grid flex lg:flex-1 items-center justify-center overflow-x-auto p-3 sm:p-5">
          <svg viewBox="0 0 820 400" className="w-full min-w-[620px] sm:min-w-0 max-w-4xl select-none">
            <text x="18" y="24" fontSize="13" fontWeight="700" fill="#1e293b">
              DXM-2A 信号继电器双线圈试验回路（电流启动 K1 + 电压电动复归 K2 + 信号指示 KS-HL）
            </text>

            {/* 左侧：直流源 U 与信号指示支路 KS-1 / KS-HL */}
            <g transform="translate(88, 225)">
              <circle cx="0" cy="0" r="22" fill="#fff" stroke="#0f172a" strokeWidth="2" />
              <line x1="-10" y1="-5" x2="10" y2="-5" stroke="#0f172a" strokeWidth="2" />
              <line x1="-6" y1="5" x2="6" y2="5" stroke="#0f172a" strokeWidth="2" strokeDasharray="3 2" />
              <text x="0" y="38" textAnchor="middle" fontSize="11" fontWeight="700" fill="#334155">直流源 U</text>
            </g>

            {/* 信号灯支路（最左） */}
            <polyline points="88,203 88,160 32,160 32,290 88,290 88,247" fill="none" stroke={flagDropped ? '#dc2626' : '#0f172a'} strokeWidth="2" />
            <g transform="translate(32, 160)">
              <circle cx="0" cy="0" r="3" fill="#fff" stroke="#0f172a" strokeWidth="1.5" />
              <circle cx="34" cy="0" r="3" fill="#fff" stroke="#0f172a" strokeWidth="1.5" />
              <line x1="0" y1="0" x2={flagDropped ? 34 : 28} y2={flagDropped ? 0 : -14} stroke={flagDropped ? '#dc2626' : '#0f172a'} strokeWidth="2.4" />
              <text x="17" y="-18" textAnchor="middle" fontSize="10" fontWeight="700" fill="#334155">KS-1</text>
            </g>
            <g transform="translate(32, 245)">
              <circle cx="0" cy="0" r="14" fill={flagDropped ? '#ef4444' : '#e2e8f0'} stroke="#334155" strokeWidth="1.8" />
              <text x="0" y="28" textAnchor="middle" fontSize="10" fontWeight="700" fill={flagDropped ? '#dc2626' : '#475569'}>KS-HL</text>
            </g>

            {/* 上支路：K2 电动复归按钮 -> R2 -> KS-复归(U) + PV 电压表 */}
            <polyline points="88,160 120,160 120,95 160,95" fill="none" stroke={k2Closed ? '#0284c7' : '#0f172a'} strokeWidth="2" />
            <g transform="translate(160, 95)" onClick={triggerElectricReset} className="cursor-pointer">
              <circle cx="0" cy="0" r="3.5" fill="#fff" stroke="#0f172a" strokeWidth="2" />
              <circle cx="42" cy="0" r="3.5" fill="#fff" stroke="#0f172a" strokeWidth="2" />
              <line x1="0" y1="0" x2={k2Closed ? 42 : 36} y2={k2Closed ? 0 : -14} stroke={k2Closed ? '#0284c7' : '#0f172a'} strokeWidth="2.4" />
              <text x="21" y="-18" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#0369a1">K2 (电复归)</text>
            </g>
            <line x1="202" y1="95" x2="235" y2="95" stroke={k2Closed ? '#0284c7' : '#0f172a'} strokeWidth="2" />
            <rect x="235" y="86" width="44" height="18" fill="#fff" stroke="#0f172a" strokeWidth="1.8" />
            <text x="257" y="118" textAnchor="middle" fontSize="10" fill="#475569">R2</text>
            <line x1="279" y1="95" x2="365" y2="95" stroke={k2Closed ? '#0284c7' : '#0f172a'} strokeWidth="2" />

            {/* KS-复归 电压线圈 */}
            <g transform="translate(365, 76)">
              <rect x="0" y="0" width="58" height="38" rx="4" fill={k2Closed ? '#dbeafe' : '#fff'} stroke={k2Closed ? '#0284c7' : '#0f172a'} strokeWidth="2" />
              <text x="29" y="18" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0f172a">U</text>
              <text x="29" y="31" textAnchor="middle" fontSize="9.5" fill="#0369a1">KS-复归</text>
            </g>

            {/* 复归电压表 PV */}
            <polyline points="423,95 478,95 478,165" fill="none" stroke={k2Closed ? '#0284c7' : '#0f172a'} strokeWidth="2" />
            <g transform="translate(478, 128)">
              <circle cx="0" cy="0" r="20" fill="#0f172a" stroke="#334155" strokeWidth="2" />
              <text x="0" y="-3" textAnchor="middle" fontSize="9.5" fill="#38bdf8" fontWeight="700">PV</text>
              <text x="0" y="10" textAnchor="middle" fontSize="10" fill="#facc15" className="font-mono-num">
                {k2Closed ? `${resetVoltageV}V` : '0V'}
              </text>
            </g>

            {/* 中支路：K1 启动开关 -> R1 -> 电流表 PA -> KS-启动(I) 电流线圈 */}
            <line x1="120" y1="160" x2="160" y2="160" stroke="#0f172a" strokeWidth="2" />
            <g transform="translate(160, 160)" onClick={() => setK1Closed((s) => !s)} className="cursor-pointer">
              <circle cx="0" cy="0" r="3.5" fill="#fff" stroke="#0f172a" strokeWidth="2" />
              <circle cx="42" cy="0" r="3.5" fill="#fff" stroke="#0f172a" strokeWidth="2" />
              <line x1="0" y1="0" x2={k1Closed ? 42 : 36} y2={k1Closed ? 0 : -14} stroke={k1Closed ? '#dc2626' : '#0f172a'} strokeWidth="2.4" />
              <text x="21" y="-18" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={k1Closed ? '#dc2626' : '#334155'}>
                K1 ({k1Closed ? '合' : '分'})
              </text>
            </g>
            <line x1="202" y1="160" x2="235" y2="160" stroke={state.coilEnergized ? '#dc2626' : '#0f172a'} strokeWidth="2" />
            <rect x="235" y="151" width="44" height="18" fill="#fff" stroke="#0f172a" strokeWidth="1.8" />
            <text x="257" y="183" textAnchor="middle" fontSize="10" fill="#475569">R1</text>
            <line x1="279" y1="160" x2="310" y2="160" stroke={state.coilEnergized ? '#dc2626' : '#0f172a'} strokeWidth="2" />

            {/* 电流表 PA */}
            <g transform="translate(332, 160)">
              <circle cx="0" cy="0" r="22" fill="#0f172a" stroke="#334155" strokeWidth="2" />
              <text x="0" y="-3" textAnchor="middle" fontSize="9.5" fill="#38bdf8" fontWeight="700">PA</text>
              <text x="0" y="10" textAnchor="middle" fontSize="9.5" fill="#4ade80" className="font-mono-num">
                {state.appliedValue.toFixed(3)}
              </text>
            </g>
            <line x1="354" y1="160" x2="394" y2="160" stroke={state.coilEnergized ? '#dc2626' : '#0f172a'} strokeWidth="2" />
            <line x1="394" y1="160" x2="394" y2="210" stroke={state.coilEnergized ? '#dc2626' : '#0f172a'} strokeWidth="2" />

            {/* KS-启动 电流线圈 */}
            <g transform="translate(365, 210)">
              <rect x="0" y="0" width="58" height="38" rx="4" fill={state.coilEnergized ? '#fee2e2' : '#fff'} stroke={state.coilEnergized ? '#dc2626' : '#0f172a'} strokeWidth="2" />
              <text x="29" y="18" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0f172a">I</text>
              <text x="29" y="31" textAnchor="middle" fontSize="9.5" fill="#dc2626">KS-启动</text>
            </g>

            {/* 公共回负极总线 */}
            <polyline points="478,165 478,290 88,290" fill="none" stroke="#0f172a" strokeWidth="2" />
            <line x1="394" y1="248" x2="394" y2="290" stroke={state.coilEnergized ? '#dc2626' : '#0f172a'} strokeWidth="2" />

            {/* 右侧：实体掉牌指示窗口 */}
            <g transform="translate(535, 62)">
              <rect x="0" y="0" width="260" height="278" rx="8" fill="#1e293b" stroke="#475569" strokeWidth="2" />
              <text x="130" y="28" textAnchor="middle" fontSize="13" fontWeight="700" fill="#e2e8f0">
                DXM-2A 实体掉牌窗
              </text>
              <rect x="42" y="48" width="176" height="102" rx="6" fill="#0f172a" stroke="#64748b" strokeWidth="2" />
              <rect
                x="50"
                y="56"
                width="160"
                height={flagDropped ? 86 : 20}
                rx="3"
                fill={flagDropped ? '#dc2626' : '#334155'}
                style={{ transition: 'all 0.18s ease-out' }}
              />
              <text
                x="130"
                y={flagDropped ? 106 : 118}
                textAnchor="middle"
                fontSize={flagDropped ? 17 : 13}
                fontWeight="700"
                fill={flagDropped ? '#ffffff' : '#64748b'}
              >
                {flagDropped ? '保 护 动 作' : '未 掉 牌'}
              </text>
              <text x="130" y="176" textAnchor="middle" fontSize="10.5" fill={flagDropped ? '#4ade80' : '#94a3b8'}>
                信号常开触点 KS-1：{flagDropped ? '闭合 (KS-HL 亮)' : '断开'}
              </text>
              <g transform="translate(60, 198)" onClick={handleManualReset} className="cursor-pointer">
                <rect x="0" y="0" width="140" height="38" rx="6" fill={flagDropped ? '#f59e0b' : '#334155'} stroke="#fbbf24" strokeWidth="1.4" />
                <text x="70" y="23" textAnchor="middle" fontSize="12" fontWeight="700" fill={flagDropped ? '#0f172a' : '#94a3b8'}>
                  手动机械复归
                </text>
              </g>
            </g>
          </svg>
        </div>
      </div>

      {/* 右侧双线圈控制台 */}
      <aside className="flex w-full lg:w-96 shrink-0 flex-col lg:overflow-y-auto bg-white p-3.5 sm:p-4 gap-3.5 text-xs">
        <section className="rounded-md border border-slate-200 bg-slate-50 p-3 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-slate-800">1. 电流启动线圈（KS-启动 · 0.05A）</h3>
            <button
              type="button"
              onClick={() => setK1Closed((s) => !s)}
              className={`inline-flex items-center gap-1 rounded px-2 py-1 font-semibold text-white ${
                k1Closed ? 'bg-rose-600' : 'bg-emerald-600'
              }`}
            >
              <Power className="h-3.5 w-3.5" />
              {k1Closed ? '断开 K1' : '闭合 K1'}
            </button>
          </div>
          <div className="flex justify-between font-mono-num">
            <span className="text-slate-600">调节 R1 启动电流</span>
            <strong className="text-rose-700">{startCurrentA.toFixed(3)} A</strong>
          </div>
          <input
            type="range"
            min={0}
            max={0.08}
            step={0.002}
            value={startCurrentA}
            onChange={(e) => setStartCurrentA(Number(e.target.value))}
            className="w-full accent-rose-600"
          />
          <div className="rounded border border-slate-200 bg-white p-2 font-mono-num space-y-1 text-[11px]">
            <div className="flex justify-between">
              <span className="text-slate-500">最小启动电流理论值：</span>
              <strong>{state.pickupThreshold} A</strong>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">本次实测掉牌电流：</span>
              <strong className="text-rose-600">{lastTriggerA !== null ? `${lastTriggerA.toFixed(3)} A` : '--'}</strong>
            </div>
          </div>
        </section>

        <section className="rounded-md border border-slate-200 bg-slate-50 p-3 space-y-3">
          <h3 className="font-bold text-slate-800">2. 电压电动复归线圈（KS-复归 · 220V）</h3>
          <div className="flex justify-between font-mono-num">
            <span className="text-slate-600">复归直流电压（门槛 ≥ 154V）</span>
            <strong className="text-sky-700">{resetVoltageV} V</strong>
          </div>
          <input
            type="range"
            min={0}
            max={240}
            step={5}
            value={resetVoltageV}
            onChange={(e) => setResetVoltageV(Number(e.target.value))}
            className="w-full accent-sky-600"
          />
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={triggerElectricReset}
              disabled={!flagDropped || state.coilEnergized}
              className="inline-flex items-center justify-center gap-1 rounded bg-sky-600 py-2 font-bold text-white hover:bg-sky-700 disabled:opacity-40"
            >
              <Zap className="h-3.5 w-3.5" />
              按 K2 电动复归
            </button>
            <button
              type="button"
              onClick={handleManualReset}
              disabled={!flagDropped || state.coilEnergized}
              className="inline-flex items-center justify-center gap-1 rounded bg-amber-500 py-2 font-bold text-slate-900 hover:bg-amber-400 disabled:opacity-40"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              手动机械复归
            </button>
          </div>
          {state.coilEnergized && (
            <p className="text-[11px] text-amber-700">
              提示：当前 K1 启动电流仍高于动作值，请先断开 K1 撤除启动激励，再测试电动或手动复归！
            </p>
          )}
        </section>
      </aside>
    </div>
  );
};
