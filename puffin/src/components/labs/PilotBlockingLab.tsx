import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Radio,
  ShieldCheck,
  Waves,
  Zap,
} from 'lucide-react';
import {
  PilotConfig,
  PilotFaultLine,
  PilotProtectionUnit,
  evaluatePilotBlocking,
} from '@/core/relay/pilotBlocking';
import { FaultRecorder } from '@/components/analyzers/FaultRecorder';
import { synthesizeFaultWaveforms } from '@/core/recorder/synthWaveform';

/**
 * 闭锁式方向纵联保护高频收发信机二次展开原理图
 */
const PilotSecondarySvg: React.FC<{ u: PilotProtectionUnit; channelActive: boolean }> = ({
  u,
  channelActive,
}) => {
  const startOn = u.started;
  const fwdOn = u.direction === 'forward';
  const rNcClosed = !u.rxBlocking; // 收信继电器常闭闭锁触点：无闭锁波时闭合允许跳闸
  const tripOn = u.tripped;
  const wc = (on: boolean, color = '#e11d48') => (on ? color : '#64748b');

  return (
    <svg viewBox="0 0 640 205" className="w-full min-w-[540px] h-auto select-none">
      <text x={12} y={18} fontSize={11.5} fontWeight={800} fill="#0f172a">
        {u.name}（{u.bus} 侧 · 线路 {u.line} · {u.breaker}）高频纵联收发信机二次展开原理图
      </text>

      {/* 上部：发信控制回路（启动元件 KI-1 发信 / 正方向 KW-JJ 停信 -> 发信机 G） */}
      <rect x={12} y={26} width={616} height={74} rx={5} fill="#f8fafc" stroke="#cbd5e1" />
      <text x={22} y={42} fontSize={10} fontWeight={700} fill="#475569">
        高频发信/停信控制回路（启动先发信，正方向立即停信；反方向持续发闭锁波）
      </text>

      <line x1={32} y1={72} x2={92} y2={72} stroke={wc(startOn, '#d97706')} strokeWidth={startOn ? 2.2 : 1.5} />
      <rect x={92} y={58} width={84} height={28} rx={4} fill={startOn ? '#fef3c7' : '#fff'} stroke={wc(startOn, '#d97706')} strokeWidth={1.6} />
      <text x={134} y={75} textAnchor="middle" fontSize={9.5} fontWeight={700} fill={startOn ? '#b45309' : '#334155'}>
        KI-1 低启动
      </text>

      <line x1={176} y1={72} x2={224} y2={72} stroke={wc(startOn, '#d97706')} strokeWidth={startOn ? 2.2 : 1.5} />
      {/* 停信常闭触点 KW-JJ (正方向时断开停信！) */}
      <rect
        x={224}
        y={56}
        width={116}
        height={32}
        rx={4}
        fill={fwdOn ? '#dcfce7' : u.direction === 'reverse' ? '#fef3c7' : '#f1f5f9'}
        stroke={fwdOn ? '#16a34a' : '#d97706'}
        strokeWidth={1.6}
      />
      <text x={282} y={70} textAnchor="middle" fontSize={9.5} fontWeight={800} fill="#0f172a">
        KW-A/B/C-JJ (停信)
      </text>
      <text x={282} y={82} textAnchor="middle" fontSize={8.5} fill={fwdOn ? '#15803d' : '#b45309'}>
        {fwdOn ? '正方向→断开停信' : u.direction === 'reverse' ? '反方向→保持发信' : '待机'}
      </text>

      <line x1={340} y1={72} x2={394} y2={72} stroke={wc(u.txSending, '#d97706')} strokeWidth={u.txSending ? 2.4 : 1.5} />

      {/* 发信机 TX (G) */}
      <rect
        x={394}
        y={54}
        width={96}
        height={36}
        rx={5}
        fill={u.txSending ? '#f59e0b' : '#f1f5f9'}
        stroke={u.txSending ? '#b45309' : '#64748b'}
        strokeWidth={1.8}
      />
      <text x={442} y={70} textAnchor="middle" fontSize={10} fontWeight={800} fill={u.txSending ? '#ffffff' : '#334155'}>
        发信机 TX (G)
      </text>
      <text x={442} y={83} textAnchor="middle" fontSize={8.5} fill={u.txSending ? '#fef3c7' : '#64748b'}>
        {u.txSending ? '正在发高频载波' : '停信/静默'}
      </text>

      <line
        x1={490}
        y1={72}
        x2={534}
        y2={72}
        stroke={channelActive ? '#d97706' : '#94a3b8'}
        strokeWidth={channelActive ? 2.5 : 1.5}
        strokeDasharray={channelActive ? '6 3' : undefined}
      />
      <rect x={534} y={56} width={84} height={32} rx={4} fill={channelActive ? '#fef3c7' : '#f1f5f9'} stroke={channelActive ? '#d97706' : '#94a3b8'} />
      <text x={576} y={70} textAnchor="middle" fontSize={9} fontWeight={700} fill="#334155">线路 {u.line} 通道</text>
      <text x={576} y={82} textAnchor="middle" fontSize={8.5} fill={channelActive ? '#b45309' : '#64748b'}>
        {channelActive ? '有闭锁载波' : '无载波'}
      </text>

      {/* 下部：直流跳闸出口展开回路 */}
      <rect x={12} y={108} width={616} height={88} rx={5} fill="#ffffff" stroke="#cbd5e1" />
      <text x={22} y={124} fontSize={10} fontWeight={700} fill="#475569">
        高频纵联跳闸展开回路 (+KM → KI-2 高启动 → KW 正方向 → 收信常闭 R-NC → TQ)
      </text>

      <line x1={32} y1={134} x2={32} y2={186} stroke="#dc2626" strokeWidth={2.4} />
      <text x={22} y={162} fontSize={11} fontWeight={800} fill="#dc2626">+</text>
      <line x1={608} y1={134} x2={608} y2={186} stroke="#1d4ed8" strokeWidth={2.4} />
      <text x={616} y={162} fontSize={11} fontWeight={800} fill="#1d4ed8">-</text>

      <line x1={32} y1={158} x2={86} y2={158} stroke={wc(startOn)} strokeWidth={startOn ? 2.2 : 1.5} />
      <rect x={86} y={144} width={78} height={28} rx={4} fill={startOn ? '#ffe4e6' : '#f8fafc'} stroke={wc(startOn)} strokeWidth={1.6} />
      <text x={125} y={161} textAnchor="middle" fontSize={9.5} fontWeight={700} fill={startOn ? '#be123c' : '#334155'}>
        KI-2 高启动
      </text>

      <line x1={164} y1={158} x2={208} y2={158} stroke={wc(startOn)} strokeWidth={startOn ? 2.2 : 1.5} />
      <rect x={208} y={144} width={92} height={28} rx={4} fill={fwdOn ? '#ffe4e6' : '#f8fafc'} stroke={wc(fwdOn)} strokeWidth={1.6} />
      <text x={254} y={161} textAnchor="middle" fontSize={9.5} fontWeight={700} fill={fwdOn ? '#be123c' : '#334155'}>
        KW 正方向
      </text>

      <line x1={300} y1={158} x2={346} y2={158} stroke={wc(startOn && fwdOn)} strokeWidth={startOn && fwdOn ? 2.2 : 1.5} />

      {/* 收信机闭锁常闭触点 R-NC */}
      <rect
        x={346}
        y={140}
        width={116}
        height={36}
        rx={4}
        fill={rNcClosed ? '#dcfce7' : '#fef3c7'}
        stroke={rNcClosed ? '#16a34a' : '#d97706'}
        strokeWidth={1.8}
      />
      <text x={404} y={156} textAnchor="middle" fontSize={9.5} fontWeight={800} fill="#0f172a">
        收信机 RX (R-NC)
      </text>
      <text x={404} y={169} textAnchor="middle" fontSize={8.5} fill={rNcClosed ? '#15803d' : '#b45309'}>
        {rNcClosed ? '无闭锁波→触点闭合' : '收到闭锁波→触点断开'}
      </text>

      <line x1={462} y1={158} x2={510} y2={158} stroke={wc(tripOn)} strokeWidth={tripOn ? 2.4 : 1.5} />
      <rect x={510} y={142} width={74} height={32} rx={4} fill={tripOn ? '#e11d48' : '#f1f5f9'} stroke={tripOn ? '#9f1239' : '#64748b'} strokeWidth={1.8} />
      <text x={547} y={157} textAnchor="middle" fontSize={9.5} fontWeight={800} fill={tripOn ? '#fff' : '#334155'}>
        TQ {u.breaker}
      </text>
      <text x={547} y={169} textAnchor="middle" fontSize={8.5} fill={tripOn ? '#ffe4e6' : '#64748b'}>
        {tripOn ? '28ms速跳' : '闭锁/未动'}
      </text>
      <line x1={584} y1={158} x2={608} y2={158} stroke={wc(tripOn)} strokeWidth={tripOn ? 2.4 : 1.5} />
    </svg>
  );
};

/**
 * 【继电保护原理 5】闭锁式方向纵联保护实验（4 母线 M1~M4 · 3 段 100km 线路 · 6 套保护 + 收发信机二次展开图 + 故障录波）
 */
export const PilotBlockingLab: React.FC = () => {
  const [faultLine, setFaultLine] = useState<PilotFaultLine>('L2');
  const [channelFault, setChannelFault] = useState<PilotConfig['channelFault']>('normal');
  const [selectedId, setSelectedId] = useState<number>(3);
  const [recorderOpen, setRecorderOpen] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1024 : false
  );

  const res = useMemo(
    () => evaluatePilotBlocking({ faultLine, channelFault }),
    [faultLine, channelFault]
  );

  const selectedUnit = res.protections.find((p) => p.id === selectedId) ?? res.protections[2];

  // 合成选中保护的 28ms 纵联速动故障录波
  const waveData = useMemo(() => {
    const hasFault = faultLine !== 'none';
    const ik = hasFault ? (selectedUnit.line === faultLine ? 4800 : 2100) : 320;
    const uKv = hasFault ? (selectedUnit.line === faultLine ? 38 : 86) : 127;
    return synthesizeFaultWaveforms({
      preCurrentA: 320,
      preVoltageKv: 127,
      faultI: {
        a: { mag: ik, deg: selectedUnit.direction === 'reverse' ? 105 : -75 },
        b: { mag: ik, deg: selectedUnit.direction === 'reverse' ? -15 : 165 },
        c: { mag: ik, deg: selectedUnit.direction === 'reverse' ? -135 : 45 },
      },
      faultU: {
        a: { mag: uKv, deg: 0 },
        b: { mag: uKv, deg: -120 },
        c: { mag: uKv, deg: 120 },
      },
      tripTimeSec: hasFault && selectedUnit.tripped ? 0.028 : null,
      tripStage: hasFault && selectedUnit.tripped ? 1 : null,
    });
  }, [faultLine, selectedUnit]);

  const faultX = faultLine === 'L1' ? 235 : faultLine === 'L2' ? 490 : faultLine === 'L3' ? 745 : null;

  return (
    <div className="flex h-full flex-col lg:flex-row overflow-y-auto lg:overflow-hidden bg-slate-100">
      {/* 左侧主区域：4母线3段高频纵联系统图 + 保护1~6页签(二次展开图 + 时序) + 底部录波 */}
      <div className="flex shrink-0 lg:shrink lg:flex-1 flex-col lg:overflow-y-auto border-b lg:border-b-0 lg:border-r border-slate-300">
        {/* 顶部结论横幅 */}
        <div
          className={`flex shrink-0 flex-wrap items-center justify-between gap-2 border-b px-4 py-2 text-xs font-semibold ${
            !res.selectiveOk
              ? 'border-rose-300 bg-rose-50 text-rose-800'
              : faultLine !== 'none'
                ? 'border-emerald-300 bg-emerald-50 text-emerald-800'
                : 'border-slate-300 bg-white text-slate-700'
          }`}
        >
          <span className="flex items-center gap-1.5">
            {res.selectiveOk ? (
              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
            ) : (
              <AlertTriangle className="h-4 w-4 shrink-0 text-rose-600" />
            )}
            {res.conclusion}
          </span>
          <span className="font-mono-num text-[11px]">
            载波状态：L1[{res.channels.L1 ? '闭锁1' : '0'}] · L2[{res.channels.L2 ? '闭锁1' : '0'}] · L3[{res.channels.L3 ? '闭锁1' : '0'}]
          </span>
        </div>

        {/* 4 母线 3 段 100km 线路 + 高频阻波器 + 6 保护 SVG */}
        <div className="schematic-grid shrink-0 border-b border-slate-300 overflow-x-auto p-3">
          <svg viewBox="0 0 980 265" className="mx-auto w-full min-w-[780px] max-w-5xl select-none">
            <text x="16" y="20" fontSize="12.5" fontWeight="700" fill="#0f172a">
              220kV 闭锁式方向纵联保护全网拓扑（4 母线 M1~M4 · 3 段 100km 线路 · 高频阻波器 ZB1~ZB4 · 保护 1~6）
            </text>

            {/* 左右系统电源 */}
            <circle cx="48" cy="105" r="20" fill="#fff" stroke="#0f172a" strokeWidth="2" />
            <text x="48" y="109" textAnchor="middle" fontSize="10.5" fontWeight="700">G1</text>
            <line x1="68" y1="105" x2="110" y2="105" stroke="#0f172a" strokeWidth="2.4" />

            <circle cx="932" cy="105" r="20" fill="#fff" stroke="#0f172a" strokeWidth="2" />
            <text x="932" y="109" textAnchor="middle" fontSize="10.5" fontWeight="700">G2</text>
            <line x1="870" y1="105" x2="912" y2="105" stroke="#0f172a" strokeWidth="2.4" />

            {/* 4 条母线 M1 ~ M4 */}
            {[
              { x: 110, label: '母线 M1' },
              { x: 360, label: '母线 M2' },
              { x: 620, label: '母线 M3' },
              { x: 870, label: '母线 M4' },
            ].map((b) => (
              <g key={b.label}>
                <line x1={b.x} y1="58" x2={b.x} y2="152" stroke="#0f172a" strokeWidth="5" />
                <text x={b.x} y="48" textAnchor="middle" fontSize="11" fontWeight="700">{b.label}</text>
              </g>
            ))}

            {/* 3 段 100km 线路 + 各自独立高频通道轨道 */}
            {[
              { id: 'L1' as const, x1: 110, x2: 360, label: 'L1 (100 km)', hasCarrier: res.channels.L1 },
              { id: 'L2' as const, x1: 360, x2: 620, label: 'L2 (100 km)', hasCarrier: res.channels.L2 },
              { id: 'L3' as const, x1: 620, x2: 870, label: 'L3 (100 km)', hasCarrier: res.channels.L3 },
            ].map((ln) => {
              const isF = faultLine === ln.id;
              const isRxLost = channelFault === 'rx_lost' && faultLine !== 'none' && !isF;
              const mid = (ln.x1 + ln.x2) / 2;
              return (
                <g key={ln.id}>
                  <line
                    x1={ln.x1}
                    y1={105}
                    x2={ln.x2}
                    y2={105}
                    stroke={isF ? '#dc2626' : '#0f172a'}
                    strokeWidth={isF ? 3.2 : 2.4}
                    className={faultLine !== 'none' ? 'wire-flow-fast' : ''}
                    onClick={() => setFaultLine(ln.id)}
                    style={{ cursor: 'pointer' }}
                  />
                  <text x={mid} y={84} textAnchor="middle" fontSize="10.5" fontWeight="700" fill={isF ? '#dc2626' : '#334155'}>
                    {ln.label}
                  </text>

                  {/* 阻波器 ZB 小线圈标志 */}
                  <rect x={ln.x1 + 52} y={98} width={16} height={14} rx={2} fill="#e0f2fe" stroke="#0284c7" strokeWidth={1.3} />
                  <rect x={ln.x2 - 68} y={98} width={16} height={14} rx={2} fill="#e0f2fe" stroke="#0284c7" strokeWidth={1.3} />
                  <text x={ln.x1 + 60} y={93} textAnchor="middle" fontSize="8" fill="#0369a1">ZB</text>
                  <text x={ln.x2 - 60} y={93} textAnchor="middle" fontSize="8" fill="#0369a1">ZB</text>

                  {/* 下方独立高频载波通道轨 */}
                  <line
                    x1={ln.x1 + 60}
                    y1={112}
                    x2={ln.x1 + 60}
                    y2={215}
                    stroke="#0284c7"
                    strokeWidth={1.3}
                    strokeDasharray="3 2"
                  />
                  <line
                    x1={ln.x2 - 60}
                    y1={112}
                    x2={ln.x2 - 60}
                    y2={215}
                    stroke="#0284c7"
                    strokeWidth={1.3}
                    strokeDasharray="3 2"
                  />
                  <line
                    x1={ln.x1 + 60}
                    y1={215}
                    x2={ln.x2 - 60}
                    y2={215}
                    stroke={isRxLost ? '#dc2626' : ln.hasCarrier ? '#f59e0b' : '#cbd5e1'}
                    strokeWidth={ln.hasCarrier ? 3.5 : 2}
                    strokeDasharray={isRxLost ? '5 5' : ln.hasCarrier ? '9 4' : '4 4'}
                    className={ln.hasCarrier ? 'wire-flow-fast' : ''}
                  />
                  <rect
                    x={mid - 58}
                    y={202}
                    width={116}
                    height={24}
                    rx={4}
                    fill={isRxLost ? '#fee2e2' : ln.hasCarrier ? '#fef3c7' : '#f1f5f9'}
                    stroke={isRxLost ? '#dc2626' : ln.hasCarrier ? '#d97706' : '#94a3b8'}
                  />
                  <text
                    x={mid}
                    y={217.5}
                    textAnchor="middle"
                    fontSize={9.5}
                    fontWeight={700}
                    fill={isRxLost ? '#b91c1c' : ln.hasCarrier ? '#b45309' : '#475569'}
                  >
                    {isRxLost ? '通道中断 (丢闭锁!)' : ln.hasCarrier ? '高频闭锁波 ≈≈≈' : '无载波 (允许速跳)'}
                  </text>
                </g>
              );
            })}

            {/* 6 套保护与断路器节点 */}
            {[
              { u: res.protections[0], x: 140 },
              { u: res.protections[1], x: 330 },
              { u: res.protections[2], x: 390 },
              { u: res.protections[3], x: 590 },
              { u: res.protections[4], x: 650 },
              { u: res.protections[5], x: 840 },
            ].map(({ u, x }) => {
              const sel = u.id === selectedId;
              const color =
                u.abnormal === 'malop' || u.abnormal === 'refuse'
                  ? '#dc2626'
                  : u.tripped
                    ? '#16a34a'
                    : u.rxBlocking
                      ? '#d97706'
                      : '#334155';
              return (
                <g
                  key={u.id}
                  transform={`translate(${x}, 105)`}
                  onClick={() => setSelectedId(u.id)}
                  className="cursor-pointer"
                >
                  <rect
                    x="-15"
                    y="-12"
                    width="30"
                    height="24"
                    rx="4"
                    fill={u.abnormal !== 'none' ? '#ef4444' : u.tripped ? '#22c55e' : '#0f172a'}
                    stroke={sel ? '#38bdf8' : '#fff'}
                    strokeWidth={sel ? 3 : 1.5}
                  />
                  <text x="0" y="3.5" textAnchor="middle" fontSize="9" fontWeight="700" fill="#fff">
                    P{u.id}
                  </text>
                  <rect
                    x="-34"
                    y="20"
                    width="68"
                    height="46"
                    rx="4"
                    fill={sel ? '#eff6ff' : '#ffffff'}
                    stroke={sel ? '#0284c7' : color}
                    strokeWidth={sel ? 1.8 : 1.1}
                  />
                  <text x="0" y="33" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#0f172a">
                    {u.direction === 'forward' ? '正方向' : u.direction === 'reverse' ? '反方向' : '正常'}
                  </text>
                  <text x="0" y="46" textAnchor="middle" fontSize="8" fill={u.txSending ? '#b45309' : '#64748b'}>
                    TX:{u.txSending ? '发信' : '停信'}
                  </text>
                  <text x="0" y="59" textAnchor="middle" fontSize="8.5" fontWeight="700" fill={color}>
                    {u.abnormal === 'malop'
                      ? '误跳!'
                      : u.abnormal === 'refuse'
                        ? '拒动!'
                        : u.tripped
                          ? '28ms跳闸'
                          : u.rxBlocking
                            ? '高频闭锁'
                            : '待机'}
                  </text>
                </g>
              );
            })}

            {/* 故障点标志 */}
            {faultX !== null && (
              <g transform={`translate(${faultX}, 105)`}>
                <circle cx="0" cy="0" r="14" fill="rgba(239,68,68,0.22)" />
                <polygon points="-4,-13 6,-2 1,-2 5,13 -7,1 -1,1" fill="#dc2626" stroke="#fff" strokeWidth="1" />
                <rect x="-34" y="-42" width="68" height="20" rx="4" fill="#dc2626" />
                <text x="0" y="-28" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#fff">
                  {faultLine} 短路
                </text>
              </g>
            )}
          </svg>
        </div>

        {/* 保护 1 ~ 保护 6 切换标签页 + 二次展开图 + 时序 + 故障录波 */}
        <div className="flex shrink-0 flex-col p-3 gap-3">
          <div className="flex items-center gap-1 overflow-x-auto border-b border-slate-300 text-xs">
            {res.protections.map((u) => {
              const sel = u.id === selectedId;
              return (
                <button
                  key={u.id}
                  type="button"
                  onClick={() => setSelectedId(u.id)}
                  className={`inline-flex shrink-0 items-center gap-1 rounded-t border border-b-0 px-3 py-1.5 font-bold ${
                    sel
                      ? 'border-slate-300 bg-white text-sky-900'
                      : 'border-transparent bg-slate-200/80 text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  <span>{u.name} ({u.line})</span>
                  {u.abnormal !== 'none' && (
                    <span className="rounded bg-rose-600 px-1 text-[9.5px] text-white">
                      {u.abnormal === 'malop' ? '误动' : '拒动'}
                    </span>
                  )}
                  {u.abnormal === 'none' && u.tripped && (
                    <span className="rounded bg-emerald-600 px-1 text-[9.5px] text-white">跳闸</span>
                  )}
                </button>
              );
            })}
          </div>

          {/* 选中保护的高频收发信机二次展开图 */}
          <div className="overflow-x-auto rounded-md border border-slate-300 bg-white p-2.5 shadow-xs">
            <PilotSecondarySvg u={selectedUnit} channelActive={res.channels[selectedUnit.line]} />
            <div className="mt-2 rounded bg-slate-50 px-2.5 py-1.5 text-xs text-slate-700 border border-slate-200">
              <strong>{selectedUnit.name} 当前动作分析：</strong> {selectedUnit.statusText}
            </div>
          </div>

          {/* 毫秒级动作时序表 */}
          <div className="rounded-md border border-slate-300 bg-white p-3 shadow-xs">
            <div className="mb-2 text-xs font-bold text-slate-800">闭锁式高频纵联动作时序追踪 (0ms → 28ms)</div>
            <div className="space-y-1.5 text-xs">
              {res.timeline.map((step, i) => (
                <div
                  key={i}
                  className={`flex items-start gap-3 rounded border px-2.5 py-1.5 ${
                    step.level === 'trip'
                      ? 'border-emerald-300 bg-emerald-50 text-emerald-900'
                      : step.level === 'block'
                        ? 'border-amber-300 bg-amber-50 text-amber-900'
                        : step.level === 'warn'
                          ? 'border-sky-200 bg-sky-50 text-sky-900'
                          : 'border-slate-200 bg-slate-50 text-slate-700'
                  }`}
                >
                  <span className="shrink-0 rounded bg-slate-900 px-1.5 py-0.5 font-mono-num text-[11px] font-bold text-amber-300">
                    t = {step.timeMs} ms
                  </span>
                  <span className="leading-snug">{step.event}</span>
                </div>
              ))}
            </div>
          </div>

          {/* 底部可折叠故障录波仪 */}
          <div className="overflow-hidden rounded-md border border-slate-400 bg-slate-900 shadow-xs">
            <button
              type="button"
              onClick={() => setRecorderOpen((v) => !v)}
              className="flex w-full items-center justify-between bg-slate-800 px-3 py-1.5 text-xs font-semibold text-sky-300 hover:bg-slate-700"
            >
              <span className="flex items-center gap-1.5">
                <Waves className="h-3.5 w-3.5" />
                {selectedUnit.name} 纵联保护故障录波（{selectedUnit.tripped ? '28ms 高速切除' : '未跳闸'}）
              </span>
              {recorderOpen ? <ChevronDown className="h-4 w-4" /> : <ChevronUp className="h-4 w-4" />}
            </button>
            {recorderOpen && (
              <div className="h-[200px]">
                <FaultRecorder samples={waveData.samples} faultTriggerTimeSec={waveData.faultTriggerTimeSec} />
              </div>
            )}
          </div>
        </div>
      </div>

      {/* 右侧工况与高频通道故障控制栏 */}
      <aside className="flex w-full lg:w-96 shrink-0 flex-col lg:overflow-y-auto bg-white p-3.5 sm:p-4 gap-3.5 text-xs">
        <section className="rounded-md border border-slate-200 bg-slate-50 p-3 space-y-2.5">
          <div className="flex items-center gap-1.5 font-bold text-slate-800">
            <Zap className="h-4 w-4 text-rose-600" />
            1. 故障区段注入（3 段 220kV 线路）
          </div>
          <div className="grid grid-cols-2 gap-2">
            {[
              { id: 'L1' as const, label: '线路 L1 短路 (M1-M2)' },
              { id: 'L2' as const, label: '线路 L2 短路 (M2-M3)' },
              { id: 'L3' as const, label: '线路 L3 短路 (M3-M4)' },
              { id: 'none' as const, label: '恢复正常运行' },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setFaultLine(item.id)}
                className={`rounded border px-2 py-2 font-semibold ${
                  faultLine === item.id
                    ? 'border-sky-600 bg-sky-600 text-white'
                    : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </section>

        <section className="rounded-md border border-slate-200 bg-slate-50 p-3 space-y-2.5">
          <div className="flex items-center gap-1.5 font-bold text-slate-800">
            <Radio className="h-4 w-4 text-amber-600" />
            2. 高频通道异常模拟
          </div>
          {[
            { id: 'normal' as const, title: '通道正常', desc: '3 段高频阻波器与收发信机完好，区外可靠闭锁、区内 28ms 速跳。' },
            { id: 'rx_lost' as const, title: '收信中断 / 通道断线', desc: '区外段闭锁波丢失，演示闭锁式保护可能发生的区外非选择性误动。' },
            { id: 'tx_stuck' as const, title: '发信机卡死常发闭锁波', desc: '故障线路左端发信机卡死常发，演示区内故障时保护发生拒动。' },
          ].map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => setChannelFault(opt.id)}
              className={`w-full rounded border p-2.5 text-left transition ${
                channelFault === opt.id
                  ? 'border-amber-500 bg-amber-50 text-amber-950'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              <div className="font-bold">{opt.title}</div>
              <div className="mt-0.5 text-[11px] opacity-80">{opt.desc}</div>
            </button>
          ))}
        </section>

        <section className="rounded-md border border-sky-200 bg-sky-50/70 p-3 text-[11px] leading-relaxed text-sky-900">
          <div className="mb-1 flex items-center gap-1 font-bold">
            <ShieldCheck className="h-4 w-4 text-sky-700" />
            原理核心要点
          </div>
          闭锁式纵联保护每段线路通过高频阻波器（ZB）隔离出独立载波通道。平时不发信，故障时仅反方向端持续发闭锁波闭锁本段对侧；故障线路两侧均为正方向并停信，通道无载波即 28ms 全线速跳。
        </section>
      </aside>
    </div>
  );
};
