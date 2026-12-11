import React, { useEffect, useRef, useState } from 'react';
import { ClipboardPlus, Power, RotateCcw, Timer, Trash2 } from 'lucide-react';
import { DS21State, stepDS21 } from '@/core/relay/electromagnetic';

interface DS21Record {
  id: number;
  setSec: number;
  measuredSec: number;
  voltageV: number;
  errorMs: number;
}

/**
 * 【2】DS-21 电磁型时间继电器特性实验台
 */
export const DS21Lab: React.FC = () => {
  const [timeSettingSec, setTimeSettingSec] = useState(1.5);
  const [voltageV, setVoltageV] = useState(220);
  const [switchClosed, setSwitchClosed] = useState(false);
  const [records, setRecords] = useState<DS21Record[]>([]);

  const paramsRef = useRef({
    ratedVoltageV: 220,
    timeSettingSec,
    pickupRatio: 0.65,
    dropoutRatio: 0.12,
  });
  paramsRef.current.timeSettingSec = timeSettingSec;

  const [state, setState] = useState<DS21State>(() =>
    stepDS21(paramsRef.current, { coilPickedUp: false, elapsedSec: 0 }, 220, false, 0)
  );

  // 20ms 高精度计时步进
  useEffect(() => {
    const id = setInterval(() => {
      setState((prev) =>
        stepDS21(
          paramsRef.current,
          { coilPickedUp: prev.coilPickedUp, elapsedSec: prev.elapsedSec },
          voltageV,
          switchClosed,
          0.02
        )
      );
    }, 20);
    return () => clearInterval(id);
  }, [voltageV, switchClosed]);

  const addRecord = () => {
    const errMs = Math.round((state.elapsedSec - timeSettingSec) * 1000);
    setRecords((prev) => [
      {
        id: prev.length + 1,
        setSec: timeSettingSec,
        measuredSec: state.elapsedSec,
        voltageV: state.appliedVoltageV,
        errorMs: errMs,
      },
      ...prev,
    ]);
  };

  return (
    <div className="flex h-full flex-col lg:flex-row overflow-y-auto lg:overflow-hidden">
      {/* 左侧动态原理图与钟表延时机构 */}
      <div className="flex shrink-0 lg:shrink lg:flex-1 flex-col lg:overflow-hidden border-b lg:border-b-0 lg:border-r border-slate-300">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-300 bg-slate-50 px-4 py-2 text-xs">
          <div className="flex items-center gap-4 font-mono-num">
            <span>
              施加直流电压：<strong>{state.appliedVoltageV.toFixed(0)} V</strong>
            </span>
            <span>
              瞬动触点：
              <strong className={state.instantContactClosed ? 'text-emerald-700' : 'text-slate-400'}>
                {state.instantContactClosed ? '闭合' : '断开'}
              </strong>
            </span>
            <span>
              延时触点：
              <strong className={state.delayedContactClosed ? 'text-rose-600' : 'text-slate-400'}>
                {state.delayedContactClosed ? '闭合' : '断开'}
              </strong>
            </span>
          </div>
          <div className="flex items-center gap-2 rounded bg-slate-900 px-2.5 py-1 font-mono-num text-amber-300">
            <Timer className="h-3.5 w-3.5" />
            电秒表：{state.elapsedSec.toFixed(3)} s
          </div>
        </div>

        <div className="schematic-grid flex lg:flex-1 items-center justify-center overflow-x-auto p-3 sm:p-4">
          <svg viewBox="0 0 820 510" className="w-full min-w-[600px] sm:min-w-0 max-w-4xl select-none">
            <text x="26" y="28" fontSize="13" fontWeight="700" fill="#1e293b">
              DS-21 电磁型时间继电器直流励磁与触点时序回路
            </text>

            {/* 直流母线 +KM / -KM */}
            <line x1="60" y1="68" x2="760" y2="68" stroke="#dc2626" strokeWidth="2.5" />
            <text x="35" y="72" fontSize="12" fontWeight="700" fill="#dc2626">+KM</text>
            <line x1="60" y1="360" x2="760" y2="360" stroke="#2563eb" strokeWidth="2.5" />
            <text x="35" y="364" fontSize="12" fontWeight="700" fill="#2563eb">-KM</text>

            {/* 支路 1：试验开关 K1 + 电压表 PV + DS-21 线圈 */}
            <line x1="150" y1="68" x2="150" y2="120" stroke="#0f172a" strokeWidth="2" />
            <g
              transform="translate(150, 120)"
              onClick={() => setSwitchClosed((s) => !s)}
              className="cursor-pointer"
            >
              <rect x="-25" y="-6" width="50" height="58" fill="transparent" />
              <circle cx="0" cy="0" r="3.5" fill="#fff" stroke="#0f172a" strokeWidth="2" />
              <circle cx="0" cy="46" r="3.5" fill="#fff" stroke="#0f172a" strokeWidth="2" />
              <line
                x1="0"
                y1="0"
                x2={switchClosed ? 0 : -16}
                y2={switchClosed ? 46 : 40}
                stroke={switchClosed ? '#dc2626' : '#0f172a'}
                strokeWidth="2.6"
              />
              <text x="-38" y="26" fontSize="11" fontWeight="700" fill={switchClosed ? '#b91c1c' : '#334155'}>
                K1({switchClosed ? '合' : '分'})
              </text>
            </g>

            {/* 电压表支路 */}
            <line x1="150" y1="166" x2="150" y2="360" stroke={state.coilPickedUp ? '#dc2626' : '#0f172a'} strokeWidth="2" />
            <line x1="150" y1="185" x2="255" y2="185" stroke={switchClosed ? '#dc2626' : '#0f172a'} strokeWidth="2" />
            <line x1="255" y1="185" x2="255" y2="360" stroke={switchClosed ? '#dc2626' : '#0f172a'} strokeWidth="2" />
            <g transform="translate(255, 255)">
              <circle cx="0" cy="0" r="24" fill="#0f172a" stroke="#334155" strokeWidth="2" />
              <text x="0" y="-4" textAnchor="middle" fontSize="10" fill="#38bdf8" fontWeight="700">PV</text>
              <text x="0" y="11" textAnchor="middle" fontSize="11" fill="#facc15" className="font-mono-num" fontWeight="700">
                {state.appliedVoltageV}V
              </text>
            </g>

            {/* DS-21 线圈（含延时半圆标记） */}
            <g transform="translate(124, 225)">
              <rect
                x="0"
                y="0"
                width="52"
                height="62"
                rx="3"
                fill={state.coilPickedUp ? '#fef3c7' : '#fff'}
                stroke={state.coilPickedUp ? '#d97706' : '#0f172a'}
                strokeWidth="2.2"
              />
              <line x1="0" y1="42" x2="52" y2="42" stroke="#0f172a" strokeWidth="1.5" />
              <text x="26" y="26" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0f172a">KT</text>
              <text x="26" y="56" textAnchor="middle" fontSize="10" fill="#475569">DS-21</text>
            </g>

            {/* 支路 2：瞬动触点 KT-1 + 指示灯 HL1 */}
            <line x1="395" y1="68" x2="395" y2="130" stroke="#0f172a" strokeWidth="2" />
            <g transform="translate(395, 130)">
              <circle cx="0" cy="0" r="3.5" fill="#fff" stroke="#0f172a" strokeWidth="2" />
              <circle cx="0" cy="46" r="3.5" fill="#fff" stroke="#0f172a" strokeWidth="2" />
              <line
                x1="0"
                y1="0"
                x2={state.instantContactClosed ? 0 : -16}
                y2={state.instantContactClosed ? 46 : 40}
                stroke={state.instantContactClosed ? '#16a34a' : '#0f172a'}
                strokeWidth="2.6"
              />
              <text x="14" y="26" fontSize="11" fontWeight="600" fill="#334155">KT 瞬动触点</text>
            </g>
            <line x1="395" y1="176" x2="395" y2="360" stroke={state.instantContactClosed ? '#16a34a' : '#0f172a'} strokeWidth="2" />
            <g transform="translate(395, 275)">
              <circle cx="0" cy="0" r="18" fill={state.instantContactClosed ? '#22c55e' : '#e2e8f0'} stroke="#334155" strokeWidth="2" />
              <text x="0" y="4" textAnchor="middle" fontSize="10" fontWeight="700" fill={state.instantContactClosed ? '#fff' : '#475569'}>HL1</text>
              <text x="0" y="34" textAnchor="middle" fontSize="11" fill="#334155">瞬动指示</text>
            </g>

            {/* 支路 3：延时闭合动合触点 KT-2 + 指示灯 HL2 */}
            <line x1="535" y1="68" x2="535" y2="130" stroke="#0f172a" strokeWidth="2" />
            <g transform="translate(535, 130)">
              <circle cx="0" cy="0" r="3.5" fill="#fff" stroke="#0f172a" strokeWidth="2" />
              <circle cx="0" cy="46" r="3.5" fill="#fff" stroke="#0f172a" strokeWidth="2" />
              <line
                x1="0"
                y1="0"
                x2={state.delayedContactClosed ? 0 : -16}
                y2={state.delayedContactClosed ? 46 : 40}
                stroke={state.delayedContactClosed ? '#dc2626' : '#0f172a'}
                strokeWidth="2.6"
              />
              {/* 延时伞形符号 */}
              <path d="M -22 23 A 10 10 0 0 1 -6 23" fill="none" stroke="#0f172a" strokeWidth="1.6" />
              <text x="14" y="26" fontSize="11" fontWeight="600" fill="#334155">KT 延时触点</text>
            </g>
            <line x1="535" y1="176" x2="535" y2="360" stroke={state.delayedContactClosed ? '#dc2626' : '#0f172a'} strokeWidth="2" />
            <g transform="translate(535, 275)">
              <circle cx="0" cy="0" r="18" fill={state.delayedContactClosed ? '#ef4444' : '#e2e8f0'} stroke="#334155" strokeWidth="2" />
              <text x="0" y="4" textAnchor="middle" fontSize="10" fontWeight="700" fill={state.delayedContactClosed ? '#fff' : '#475569'}>HL2</text>
              <text x="0" y="34" textAnchor="middle" fontSize="11" fill="#334155">延时出口</text>
            </g>

            {/* 右侧：DS-21 钟表机构实时走时表盘 */}
            <g transform="translate(700, 215)">
              <circle cx="0" cy="0" r="76" fill="#0f172a" stroke="#64748b" strokeWidth="3" />
              <circle cx="0" cy="0" r="64" fill="none" stroke="#334155" strokeWidth="1.5" strokeDasharray="4 4" />
              {/* 进度圆弧 */}
              {state.progress > 0 && (
                <circle
                  cx="0"
                  cy="0"
                  r="58"
                  fill="none"
                  stroke={state.delayedContactClosed ? '#ef4444' : '#38bdf8'}
                  strokeWidth="6"
                  strokeDasharray={`${state.progress * 364.4} 364.4`}
                  transform="rotate(-90)"
                />
              )}
              <text x="0" y="-14" textAnchor="middle" fontSize="10" fill="#94a3b8">
                整定 {timeSettingSec.toFixed(1)} s
              </text>
              <text x="0" y="10" textAnchor="middle" fontSize="18" fontWeight="700" fill="#4ade80" className="font-mono-num">
                {state.elapsedSec.toFixed(2)}s
              </text>
              <text x="0" y="30" textAnchor="middle" fontSize="10" fill={state.delayedContactClosed ? '#f87171' : '#cbd5e1'}>
                {state.delayedContactClosed ? '延时触点已闭' : state.coilPickedUp ? '钟表机构走时中…' : '待机复位'}
              </text>
            </g>

            {/* 底部：原版外接数字毫秒计实体接线图（瞬动触点接启动、延时触点接停止） */}
            <line x1="20" y1="386" x2="790" y2="386" stroke="#cbd5e1" strokeWidth="1" strokeDasharray="5 5" />
            <text x="26" y="408" fontSize="12" fontWeight="700" fill="#1e293b">
              外接数字电秒表（毫秒计）测时接线回路（KT瞬动触点启动计时 → KT延时触点停止计时）
            </text>
            <g transform="translate(290, 418)">
              <rect x="0" y="0" width="220" height="72" rx="6" fill="#0f172a" stroke="#475569" strokeWidth="2" />
              <text x="110" y="18" textAnchor="middle" fontSize="10" fill="#94a3b8">数字电秒表 (MS-METER)</text>
              <text x="110" y="44" textAnchor="middle" fontSize="18" fontWeight="700" fill="#facc15" className="font-mono-num">
                {(state.elapsedSec * 1000).toFixed(0)} ms
              </text>
              {/* 3个接线柱：启动 / 公共 / 停止 */}
              <circle cx="45" cy="64" r="4" fill={state.instantContactClosed ? '#22c55e' : '#64748b'} />
              <circle cx="110" cy="64" r="4" fill="#38bdf8" />
              <circle cx="175" cy="64" r="4" fill={state.delayedContactClosed ? '#ef4444' : '#64748b'} />
              <text x="45" y="57" textAnchor="middle" fontSize="8.5" fill="#cbd5e1">启动</text>
              <text x="110" y="57" textAnchor="middle" fontSize="8.5" fill="#cbd5e1">COM</text>
              <text x="175" y="57" textAnchor="middle" fontSize="8.5" fill="#cbd5e1">停止</text>
            </g>
            {/* 瞬动启动支路与延时停止支路 */}
            <polyline points="335,482 335,500 180,500 180,455 245,455" fill="none" stroke={state.instantContactClosed ? '#16a34a' : '#334155'} strokeWidth="1.8" />
            <text x="170" y="458" textAnchor="end" fontSize="10" fontWeight="600" fill={state.instantContactClosed ? '#15803d' : '#475569'}>
              KT 瞬动常开 ({state.instantContactClosed ? '闭合启动' : '断开'})
            </text>
            <polyline points="465,482 465,500 620,500 620,455 555,455" fill="none" stroke={state.delayedContactClosed ? '#dc2626' : '#334155'} strokeWidth="1.8" />
            <text x="630" y="458" fontSize="10" fontWeight="600" fill={state.delayedContactClosed ? '#dc2626' : '#475569'}>
              KT 延时常开 ({state.delayedContactClosed ? '闭合停表' : '断开'})
            </text>
          </svg>
        </div>
      </div>

      {/* 右侧操控与数据记录 */}
      <aside className="flex w-full lg:w-96 shrink-0 flex-col lg:overflow-y-auto bg-white p-3.5 sm:p-4 gap-3.5">
        <section className="rounded-md border border-slate-200 bg-slate-50 p-3 space-y-3 text-xs">
          <h3 className="font-bold uppercase tracking-wide text-slate-700">1. DS-21 延时整定与直流源</h3>
          <div>
            <div className="flex justify-between">
              <span className="text-slate-600">整定延时 t_set</span>
              <span className="font-mono-num font-bold text-sky-700">{timeSettingSec.toFixed(1)} s</span>
            </div>
            <input
              type="range"
              min={0.5}
              max={5.0}
              step={0.5}
              value={timeSettingSec}
              onChange={(e) => {
                setTimeSettingSec(Number(e.target.value));
                setSwitchClosed(false);
              }}
              className="mt-1 w-full accent-sky-600"
            />
          </div>

          <div>
            <div className="flex justify-between">
              <span className="text-slate-600">直流电源电压 (额定 220V)</span>
              <span className="font-mono-num font-bold text-amber-700">{voltageV} V</span>
            </div>
            <input
              type="range"
              min={0}
              max={240}
              step={5}
              value={voltageV}
              onChange={(e) => setVoltageV(Number(e.target.value))}
              className="mt-1 w-full accent-amber-600"
            />
            <div className="mt-1.5 flex gap-1.5 font-mono-num">
              {[0, 110, 154, 220].map((v) => (
                <button
                  key={v}
                  type="button"
                  onClick={() => setVoltageV(v)}
                  className="flex-1 rounded border border-slate-300 bg-white py-1 hover:bg-slate-100"
                >
                  {v}V
                </button>
              ))}
            </div>
          </div>

          <div className="flex gap-2 pt-1">
            <button
              type="button"
              onClick={() => setSwitchClosed((s) => !s)}
              className={`flex flex-1 items-center justify-center gap-1.5 rounded py-2 font-semibold text-white ${
                switchClosed ? 'bg-rose-600 hover:bg-rose-700' : 'bg-emerald-600 hover:bg-emerald-700'
              }`}
            >
              <Power className="h-4 w-4" />
              {switchClosed ? '断开 K1（复位）' : '闭合 K1（启动计时）'}
            </button>
          </div>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={addRecord}
              disabled={!state.delayedContactClosed}
              className="flex flex-1 items-center justify-center gap-1.5 rounded bg-[#144c7e] py-1.5 font-semibold text-white hover:bg-[#0f3d66] disabled:opacity-40"
            >
              <ClipboardPlus className="h-3.5 w-3.5" />
              记录延时测试
            </button>
            <button
              type="button"
              onClick={() => {
                setSwitchClosed(false);
                setVoltageV(220);
              }}
              className="inline-flex items-center gap-1 rounded border border-slate-300 bg-white px-2.5 py-1.5 text-slate-700 hover:bg-slate-100"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              重置
            </button>
          </div>
          <p className="text-[11px] text-slate-500">
            提示：动作电压门槛 {state.pickupVoltageV}V（65% Un），返回电压 {state.dropoutVoltageV}V（12% Un）。
          </p>
        </section>

        <section className="flex flex-1 flex-col rounded-md border border-slate-200 bg-white p-3 text-xs">
          <div className="mb-2 flex items-center justify-between">
            <h3 className="font-bold uppercase tracking-wide text-slate-700">2. 实测记录 ({records.length})</h3>
            {records.length > 0 && (
              <button type="button" onClick={() => setRecords([])} className="inline-flex items-center gap-1 text-[11px] text-slate-400 hover:text-rose-600">
                <Trash2 className="h-3 w-3" /> 清空
              </button>
            )}
          </div>
          {records.length === 0 ? (
            <p className="py-4 text-center text-slate-400">闭合 K1 待延时触点动作后点击“记录延时测试”。</p>
          ) : (
            <table className="w-full text-left font-mono-num text-[11px]">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500">
                  <th className="py-1">整定</th>
                  <th className="py-1">电压</th>
                  <th className="py-1">实测</th>
                  <th className="py-1">误差</th>
                </tr>
              </thead>
              <tbody>
                {records.map((r) => (
                  <tr key={r.id} className="border-b border-slate-100">
                    <td className="py-1">{r.setSec.toFixed(1)}s</td>
                    <td className="py-1">{r.voltageV}V</td>
                    <td className="py-1 font-bold text-emerald-700">{r.measuredSec.toFixed(3)}s</td>
                    <td className="py-1 text-slate-600">{r.errorMs >= 0 ? `+${r.errorMs}` : r.errorMs}ms</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </section>
      </aside>
    </div>
  );
};
