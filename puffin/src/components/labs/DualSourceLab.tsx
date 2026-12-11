import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Compass,
  ShieldAlert,
  Waves,
} from 'lucide-react';
import {
  DirectionalProtectionState,
  DualSourceLineId,
  solveDualSourceDirectional,
} from '@/core/power/networkSolver';
import { PhasorDiagramChart } from '@/components/analyzers/PhasorDiagramChart';
import { FaultRecorder } from '@/components/analyzers/FaultRecorder';
import { synthesizeFaultWaveforms } from '@/core/recorder/synthWaveform';

/**
 * 方向过流保护标准二次展开原理图（交流两相不完全星形 + 直流方向过流跳闸展开回路）
 */
const DualSourceSecondarySvg: React.FC<{ p: DirectionalProtectionState }> = ({ p }) => {
  const kiOn = p.overcurrentPickup;
  const kwBypass = !p.directionalEnabled;
  const kwPass = kwBypass || p.dirElementAct;
  const tripPath = p.tripped;
  const cActive = p.maloperation ? '#dc2626' : '#e11d48';

  return (
    <svg viewBox="0 0 640 205" className="w-full min-w-[540px] h-auto select-none">
      <text x={12} y={18} fontSize={11.5} fontWeight={800} fill="#0f172a">
        {p.name}（{p.forwardDir}）标准二次展开原理图 — {p.directionalEnabled ? '功率方向元件投入' : '功率方向元件退出（直通旁路）'}
      </text>

      {/* 上部：交流测量回路（TA + TV -> KI & KW） */}
      <rect x={12} y={28} width={616} height={68} rx={5} fill="#f8fafc" stroke="#cbd5e1" />
      <text x={22} y={44} fontSize={10} fontWeight={700} fill="#475569">交流电流/电压回路 (90°接线)</text>

      {/* TA 线圈 -> KI -> KW电流线圈 */}
      <line x1={34} y1={70} x2={125} y2={70} stroke={kiOn ? cActive : '#334155'} strokeWidth={kiOn ? 2.4 : 1.6} />
      <circle cx={68} cy={70} r={11} fill="#fff" stroke="#0f172a" strokeWidth={1.6} />
      <text x={68} y={73.5} textAnchor="middle" fontSize={9} fontWeight={700}>TA</text>
      <text x={68} y={91} textAnchor="middle" fontSize={8.5} fill="#475569">I={p.currentA}A</text>

      <rect x={125} y={56} width={76} height={28} rx={4} fill={kiOn ? '#ffe4e6' : '#fff'} stroke={kiOn ? cActive : '#475569'} strokeWidth={kiOn ? 2.2 : 1.5} />
      <text x={163} y={73} textAnchor="middle" fontSize={10.5} fontWeight={800} fill={kiOn ? '#be123c' : '#334155'}>KI 过流</text>

      <line x1={201} y1={70} x2={285} y2={70} stroke={kiOn ? cActive : '#334155'} strokeWidth={kiOn ? 2.2 : 1.6} />

      {/* KW 功率方向继电器 */}
      <rect
        x={285}
        y={48}
        width={126}
        height={40}
        rx={4}
        fill={!p.directionalEnabled ? '#fef3c7' : p.dirElementAct ? '#dcfce7' : '#f1f5f9'}
        stroke={!p.directionalEnabled ? '#d97706' : p.dirElementAct ? '#16a34a' : '#64748b'}
        strokeWidth={1.8}
      />
      <text x={348} y={65} textAnchor="middle" fontSize={10.5} fontWeight={800} fill="#0f172a">
        KW 功率方向 (90°)
      </text>
      <text x={348} y={79} textAnchor="middle" fontSize={9} fill="#475569">
        {p.directionalEnabled ? (p.isForward ? `正方向 φr=${p.measuredAngleDeg}°` : `反方向闭锁 φr=${p.measuredAngleDeg}°`) : '未投入 (触点短接)'}
      </text>

      {/* TV 电压参考输入 */}
      <line x1={411} y1={70} x2={580} y2={70} stroke="#0284c7" strokeWidth={1.6} />
      <circle cx={496} cy={70} r={11} fill="#fff" stroke="#0284c7" strokeWidth={1.6} />
      <text x={496} y={73.5} textAnchor="middle" fontSize={9} fontWeight={700} fill="#0369a1">TV</text>
      <text x={556} y={64} textAnchor="middle" fontSize={9} fill="#0369a1">U={p.busVoltageKv}kV</text>

      {/* 下部：直流跳闸展开回路 */}
      <rect x={12} y={104} width={616} height={92} rx={5} fill="#ffffff" stroke="#cbd5e1" />
      <text x={22} y={120} fontSize={10} fontWeight={700} fill="#475569">直流操作展开回路 (+KM → -KM)</text>

      {/* 直流正负母线 */}
      <line x1={38} y1={132} x2={38} y2={186} stroke="#dc2626" strokeWidth={2.5} />
      <text x={28} y={162} fontSize={11} fontWeight={800} fill="#dc2626">+</text>
      <line x1={604} y1={132} x2={604} y2={186} stroke="#1d4ed8" strokeWidth={2.5} />
      <text x={614} y={162} fontSize={11} fontWeight={800} fill="#1d4ed8">-</text>

      {/* 主支路：+ -> KI 触点 -> KW 触点 -> KT -> KS -> TQ -> - */}
      <line x1={38} y1={154} x2={112} y2={154} stroke={kiOn ? cActive : '#64748b'} strokeWidth={kiOn ? 2.4 : 1.6} />
      {/* KI 触点 */}
      <line x1={112} y1={154} x2={142} y2={kiOn ? 154 : 143} stroke={kiOn ? cActive : '#334155'} strokeWidth={2.2} />
      <circle cx={112} cy={154} r={2.5} fill="#334155" />
      <circle cx={142} cy={154} r={2.5} fill="#334155" />
      <text x={127} y={173} textAnchor="middle" fontSize={9.5} fontWeight={700} fill={kiOn ? cActive : '#475569'}>KI</text>

      <line x1={142} y1={154} x2={224} y2={154} stroke={kiOn ? cActive : '#64748b'} strokeWidth={kiOn ? 2.4 : 1.6} />

      {/* KW 触点（若退出方向元件，上方画黄色短接旁路线） */}
      {kwBypass && (
        <g>
          <polyline points="214,154 214,132 268,132 268,154" fill="none" stroke="#d97706" strokeWidth={2} strokeDasharray="4 2" />
          <text x={241} y={128} textAnchor="middle" fontSize={8.5} fontWeight={700} fill="#b45309">短接旁路</text>
        </g>
      )}
      <line
        x1={224}
        y1={154}
        x2={256}
        y2={kwPass ? 154 : 142}
        stroke={kiOn && kwPass ? cActive : '#334155'}
        strokeWidth={2.2}
      />
      <circle cx={224} cy={154} r={2.5} fill="#334155" />
      <circle cx={256} cy={154} r={2.5} fill="#334155" />
      <text x={240} y={173} textAnchor="middle" fontSize={9.5} fontWeight={700} fill={kwPass ? '#15803d' : '#dc2626'}>
        KW
      </text>

      <line x1={256} y1={154} x2={326} y2={154} stroke={tripPath ? cActive : '#64748b'} strokeWidth={tripPath ? 2.4 : 1.6} />

      {/* KT 延时继电器 */}
      <rect x={326} y={140} width={62} height={28} rx={4} fill={tripPath ? '#ffe4e6' : '#f8fafc'} stroke={tripPath ? cActive : '#64748b'} strokeWidth={1.8} />
      <text x={357} y={153} textAnchor="middle" fontSize={9.5} fontWeight={800} fill={tripPath ? '#be123c' : '#334155'}>KT 延时</text>
      <text x={357} y={164} textAnchor="middle" fontSize={8.5} fill="#64748b">{p.timeSec.toFixed(1)}s</text>

      <line x1={388} y1={154} x2={434} y2={154} stroke={tripPath ? cActive : '#64748b'} strokeWidth={tripPath ? 2.4 : 1.6} />

      {/* KS 信号继电器 */}
      <rect x={434} y={142} width={44} height={24} rx={4} fill={tripPath ? '#fef3c7' : '#f8fafc'} stroke={tripPath ? '#d97706' : '#64748b'} strokeWidth={1.6} />
      <text x={456} y={157.5} textAnchor="middle" fontSize={9.5} fontWeight={700} fill={tripPath ? '#b45309' : '#475569'}>KS</text>

      <line x1={478} y1={154} x2={514} y2={154} stroke={tripPath ? cActive : '#64748b'} strokeWidth={tripPath ? 2.4 : 1.6} />

      {/* TQ 断路器跳闸线圈 */}
      <rect x={514} y={140} width={64} height={28} rx={4} fill={tripPath ? cActive : '#f1f5f9'} stroke={tripPath ? '#9f1239' : '#64748b'} strokeWidth={1.8} />
      <text x={546} y={158} textAnchor="middle" fontSize={10} fontWeight={800} fill={tripPath ? '#ffffff' : '#334155'}>
        TQ {p.breaker}
      </text>
      <line x1={578} y1={154} x2={604} y2={154} stroke={tripPath ? cActive : '#64748b'} strokeWidth={tripPath ? 2.4 : 1.6} />
    </svg>
  );
};

/**
 * 【继电保护原理 3】双侧电源电流保护（4 母线 A~D · 3 段线路 L1/L2/L3 · 6 套保护 QF1~QF6）
 */
export const DualSourceLab: React.FC = () => {
  const [faultLine, setFaultLine] = useState<DualSourceLineId>('L1');
  const [faultRatio, setFaultRatio] = useState(0.5);
  // 默认退出 P3 方向元件，让学生一眼看到 L1 短路时 P3 反方向误动，再投入验证！
  const [dirEnabled, setDirEnabled] = useState({ P2: true, P3: false, P4: true, P5: true });
  const [pickupA, setPickupA] = useState(500);
  const [senAngleDeg, setSenAngleDeg] = useState(-45);
  const [selectedProtId, setSelectedProtId] = useState<DirectionalProtectionState['id']>('P3');
  const [recorderOpen, setRecorderOpen] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1024 : false
  );

  const res = useMemo(
    () =>
      solveDualSourceDirectional({
        line: faultLine,
        ratio: faultRatio,
        dirEnabled,
        pickupCurrentA: pickupA,
        senAngleDeg,
      }),
    [faultLine, faultRatio, dirEnabled, pickupA, senAngleDeg]
  );

  const selectedProt = res.protections.find((p) => p.id === selectedProtId) ?? res.protections[2];
  const hasMalop = res.protections.some((p) => p.maloperation);

  // 实时为当前选中保护合成 1000Hz 三相故障录波
  const waveData = useMemo(() => {
    const ik = Math.max(120, selectedProt.currentA);
    const uKv = Math.max(2, selectedProt.busVoltageKv);
    return synthesizeFaultWaveforms({
      preCurrentA: 240,
      preVoltageKv: 20.2,
      faultI: {
        a: { mag: ik, deg: selectedProt.currentDeg },
        b: { mag: ik, deg: selectedProt.currentDeg - 120 },
        c: { mag: ik, deg: selectedProt.currentDeg + 120 },
      },
      faultU: {
        a: { mag: uKv, deg: 0 },
        b: { mag: uKv, deg: -120 },
        c: { mag: uKv, deg: 120 },
      },
      tripTimeSec: selectedProt.tripped ? Math.min(1.0, selectedProt.timeSec) : null,
      tripStage: selectedProt.tripped ? (selectedProt.maloperation ? 1 : 2) : null,
    });
  }, [selectedProt]);

  // 故障点在 4 母线 3 线路 SVG 上的 X 坐标（L1: 150..360, L2: 360..620, L3: 620..830）
  const faultX =
    faultLine === 'L1'
      ? 168 + faultRatio * 174
      : faultLine === 'L2'
        ? 378 + faultRatio * 224
        : 638 + faultRatio * 174;

  return (
    <div className="flex h-full flex-col lg:flex-row overflow-y-auto lg:overflow-hidden">
      {/* 左侧主区域：一次拓扑 + 保护 QF1~QF6 标签页（二次展开图 + 详表） + 底部录波仪 */}
      <div className="flex shrink-0 lg:shrink lg:flex-1 flex-col lg:overflow-y-auto border-b lg:border-b-0 lg:border-r border-slate-300 bg-slate-100">
        {/* 选择性诊断横幅 */}
        <div
          className={`flex shrink-0 flex-wrap items-center justify-between gap-2 border-b px-4 py-2 text-xs font-semibold ${
            hasMalop
              ? 'border-rose-300 bg-rose-50 text-rose-800'
              : 'border-emerald-300 bg-emerald-50 text-emerald-800'
          }`}
        >
          <span className="flex items-center gap-1.5">
            {hasMalop ? <AlertTriangle className="h-4 w-4 text-rose-600" /> : <CheckCircle2 className="h-4 w-4 text-emerald-600" />}
            {res.summary}
          </span>
          <span className="font-mono-num text-[11px]">35kV 双侧电源 4 母线 6 保护网络</span>
        </div>

        {/* 一次拓扑 SVG */}
        <div className="schematic-grid shrink-0 border-b border-slate-300 overflow-x-auto p-3">
          <svg viewBox="0 0 980 248" className="mx-auto w-full min-w-[760px] max-w-5xl select-none">
            <text x="16" y="20" fontSize="12.5" fontWeight="700" fill="#0f172a">
              35kV 双侧电源方向过流保护一次主接线（G1 — 母线A — L1(20km) — 母线B — L2(50km) — 母线C — L3(20km) — 母线D — G2）
            </text>

            {/* 电源 G1（左）与 电源 G2（右） */}
            <g transform="translate(56, 110)">
              <circle cx="0" cy="0" r="22" fill="#fff" stroke="#0f172a" strokeWidth="2.2" />
              <path d="M -9 0 Q -4.5 -9 0 0 T 9 0" fill="none" stroke="#0f172a" strokeWidth="1.8" />
              <text x="0" y="36" textAnchor="middle" fontSize="10" fontWeight="700" fill="#334155">G1 (5Ω)</text>
            </g>
            <line x1="78" y1="110" x2="140" y2="110" stroke="#0f172a" strokeWidth="2.4" />

            <g transform="translate(924, 110)">
              <circle cx="0" cy="0" r="22" fill="#fff" stroke="#0f172a" strokeWidth="2.2" />
              <path d="M -9 0 Q -4.5 -9 0 0 T 9 0" fill="none" stroke="#0f172a" strokeWidth="1.8" />
              <text x="0" y="36" textAnchor="middle" fontSize="10" fontWeight="700" fill="#334155">G2 (6Ω)</text>
            </g>
            <line x1="840" y1="110" x2="902" y2="110" stroke="#0f172a" strokeWidth="2.4" />

            {/* 4 条母线 A, B, C, D */}
            {[
              { x: 140, label: '母线 A' },
              { x: 360, label: '母线 B' },
              { x: 620, label: '母线 C' },
              { x: 840, label: '母线 D' },
            ].map((b) => (
              <g key={b.label}>
                <line x1={b.x} y1="62" x2={b.x} y2="158" stroke="#0f172a" strokeWidth="5" />
                <text x={b.x} y="52" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0f172a">{b.label}</text>
              </g>
            ))}

            {/* 3 段线路 L1 / L2 / L3（点击可切换短路区段） */}
            {[
              { id: 'L1' as const, x1: 140, x2: 360, label: '线路 L1 (20 km)' },
              { id: 'L2' as const, x1: 360, x2: 620, label: '线路 L2 (50 km)' },
              { id: 'L3' as const, x1: 620, x2: 840, label: '线路 L3 (20 km)' },
            ].map((ln) => {
              const isF = faultLine === ln.id;
              return (
                <g key={ln.id} onClick={() => setFaultLine(ln.id)} className="cursor-pointer">
                  <line
                    x1={ln.x1}
                    y1={110}
                    x2={ln.x2}
                    y2={110}
                    stroke={isF ? '#dc2626' : '#0f172a'}
                    strokeWidth={isF ? 3.2 : 2.4}
                    className={isF ? 'wire-flow-fast' : 'wire-flow'}
                  />
                  <text x={(ln.x1 + ln.x2) / 2} y={88} textAnchor="middle" fontSize="10.5" fontWeight="700" fill={isF ? '#dc2626' : '#334155'}>
                    {ln.label}
                  </text>
                </g>
              );
            })}

            {/* 6 套保护断路器节点 QF1 ~ QF6 */}
            {[
              { p: res.protections[0], x: 175, arrow: '→' },
              { p: res.protections[1], x: 325, arrow: '←' },
              { p: res.protections[2], x: 396, arrow: '→' },
              { p: res.protections[3], x: 584, arrow: '←' },
              { p: res.protections[4], x: 655, arrow: '→' },
              { p: res.protections[5], x: 805, arrow: '←' },
            ].map(({ p, x, arrow }) => {
              const sel = p.id === selectedProtId;
              const boxColor = p.maloperation ? '#dc2626' : p.tripped ? '#16a34a' : '#475569';
              return (
                <g
                  key={p.id}
                  transform={`translate(${x}, 110)`}
                  onClick={() => setSelectedProtId(p.id)}
                  className="cursor-pointer"
                >
                  <rect
                    x="-15"
                    y="-13"
                    width="30"
                    height="26"
                    rx="4"
                    fill={p.maloperation ? '#ef4444' : p.tripped ? '#22c55e' : '#0f172a'}
                    stroke={sel ? '#38bdf8' : '#fff'}
                    strokeWidth={sel ? 3 : 1.5}
                  />
                  <text x="0" y="3.5" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#fff">
                    {p.breaker}
                  </text>

                  {/* 下方紧凑状态卡 */}
                  <g transform="translate(0, 22)">
                    <rect
                      x="-36"
                      y="0"
                      width="72"
                      height="64"
                      rx="4"
                      fill={sel ? '#eff6ff' : '#ffffff'}
                      stroke={sel ? '#0284c7' : boxColor}
                      strokeWidth={sel ? 2 : 1.2}
                    />
                    <text x="0" y="13" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#0f172a">
                      {p.id} {arrow} {p.timeSec}s
                    </text>
                    <text x="0" y="27" textAnchor="middle" fontSize="9" fill="#334155" className="font-mono-num">
                      {p.currentA}A
                    </text>
                    <text x="0" y="41" textAnchor="middle" fontSize="8.5" fill={p.directionalEnabled ? '#0369a1' : '#b45309'}>
                      方向:{p.directionalEnabled ? '投' : '退'}
                    </text>
                    <text x="0" y="56" textAnchor="middle" fontSize="9" fontWeight="700" fill={boxColor}>
                      {p.maloperation ? '反方向误动' : p.tripped ? '正确跳闸' : '闭锁'}
                    </text>
                  </g>
                </g>
              );
            })}

            {/* 故障闪电 */}
            <g transform={`translate(${faultX}, 110)`}>
              <circle cx="0" cy="0" r="14" fill="rgba(239,68,68,0.22)" />
              <polygon points="-4,-13 6,-2 1,-2 5,13 -7,1 -1,1" fill="#dc2626" stroke="#fff" strokeWidth="1" />
              <rect x="-42" y="-42" width="84" height="20" rx="4" fill="#dc2626" />
              <text x="0" y="-28" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#fff">
                短路 {faultLine} ({Math.round(faultRatio * 100)}%)
              </text>
            </g>
          </svg>
        </div>

        {/* 保护 QF1 ~ QF6 切换标签页 + 二次展开原理图 + 总表 */}
        <div className="flex shrink-0 flex-col p-3 gap-3">
          <div className="flex items-center gap-1 overflow-x-auto border-b border-slate-300 text-xs">
            {res.protections.map((p) => {
              const sel = p.id === selectedProtId;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setSelectedProtId(p.id)}
                  className={`inline-flex shrink-0 items-center gap-1 rounded-t border border-b-0 px-3 py-1.5 font-bold ${
                    sel
                      ? 'border-slate-300 bg-white text-sky-900'
                      : 'border-transparent bg-slate-200/80 text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  <span>{p.name}</span>
                  {p.maloperation && <span className="rounded bg-rose-600 px-1 text-[9.5px] text-white">误动</span>}
                  {!p.maloperation && p.tripped && <span className="rounded bg-emerald-600 px-1 text-[9.5px] text-white">跳闸</span>}
                </button>
              );
            })}
          </div>

          {/* 选中保护的二次展开原理图 */}
          <div className="overflow-x-auto rounded-md border border-slate-300 bg-white p-2.5 shadow-xs">
            <DualSourceSecondarySvg p={selectedProt} />
          </div>

          {/* 6 套保护状态详表 */}
          <div className="overflow-x-auto rounded-md border border-slate-300 bg-white p-2.5 shadow-xs">
            <table className="w-full min-w-[560px] text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500">
                  <th className="py-1.5">保护</th>
                  <th className="py-1.5">正方向</th>
                  <th className="py-1.5">时限</th>
                  <th className="py-1.5">测量电流</th>
                  <th className="py-1.5">90°夹角 φr</th>
                  <th className="py-1.5">方向元件</th>
                  <th className="py-1.5">方向判定</th>
                  <th className="py-1.5">出口结论</th>
                </tr>
              </thead>
              <tbody className="font-mono-num">
                {res.protections.map((p) => (
                  <tr
                    key={p.id}
                    onClick={() => setSelectedProtId(p.id)}
                    className={`cursor-pointer border-b border-slate-100 hover:bg-sky-50 ${
                      p.id === selectedProtId ? 'bg-sky-50/80 font-semibold' : ''
                    }`}
                  >
                    <td className="py-1.5 font-sans font-bold text-slate-800">{p.name}</td>
                    <td className="py-1.5 font-sans text-slate-600">{p.forwardDir}</td>
                    <td className="py-1.5">{p.timeSec.toFixed(1)}s</td>
                    <td className="py-1.5">{p.currentA} A</td>
                    <td className="py-1.5">{p.measuredAngleDeg}°</td>
                    <td className="py-1.5 font-sans">{p.directionalEnabled ? '投入' : '退出'}</td>
                    <td className={`py-1.5 font-sans ${p.isForward ? 'text-emerald-700' : 'text-rose-600'}`}>
                      {p.isForward ? '正方向' : '反方向'}
                    </td>
                    <td className="py-1.5 font-sans font-bold">
                      {p.maloperation ? (
                        <span className="rounded bg-rose-100 px-1.5 py-0.5 text-rose-700">反方向误跳!</span>
                      ) : p.tripped ? (
                        <span className="rounded bg-emerald-100 px-1.5 py-0.5 text-emerald-700">选择性跳闸</span>
                      ) : (
                        <span className="text-slate-400">可靠闭锁</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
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
                {selectedProt.name} 实时故障录波（I={selectedProt.currentA}A / U={selectedProt.busVoltageKv}kV）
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

      {/* 右侧操控与相量图 */}
      <aside className="flex w-full lg:w-96 shrink-0 flex-col lg:overflow-y-auto bg-white p-3.5 sm:p-4 gap-3.5 text-xs">
        <section className="rounded-md border border-slate-200 bg-slate-50 p-3 space-y-3">
          <div className="font-bold text-slate-800">1. 短路故障区段设置（3 段线路）</div>
          <div className="grid grid-cols-3 gap-1.5">
            {(['L1', 'L2', 'L3'] as DualSourceLineId[]).map((ln) => (
              <button
                key={ln}
                type="button"
                onClick={() => setFaultLine(ln)}
                className={`rounded border py-1.5 font-bold ${
                  faultLine === ln ? 'border-rose-600 bg-rose-600 text-white' : 'border-slate-300 bg-white text-slate-700'
                }`}
              >
                线路 {ln}
              </button>
            ))}
          </div>
          <div>
            <div className="flex justify-between font-mono-num">
              <span className="text-slate-600">短路点在 {faultLine} 上的位置</span>
              <strong>{Math.round(faultRatio * 100)}%</strong>
            </div>
            <input
              type="range"
              min={0.1}
              max={0.9}
              step={0.05}
              value={faultRatio}
              onChange={(e) => setFaultRatio(Number(e.target.value))}
              className="mt-1 w-full accent-rose-600"
            />
          </div>
        </section>

        <section className="rounded-md border border-slate-200 bg-slate-50 p-3 space-y-2">
          <div className="flex items-center gap-1.5 font-bold text-slate-800">
            <ShieldAlert className="h-4 w-4 text-amber-600" />
            2. 中间保护功率方向元件投退 (P2~P5)
          </div>
          {[
            { k: 'P2' as const, label: '保护 QF2（母线B → L1）' },
            { k: 'P3' as const, label: '保护 QF3（母线B → L2）' },
            { k: 'P4' as const, label: '保护 QF4（母线C → L2）' },
            { k: 'P5' as const, label: '保护 QF5（母线C → L3）' },
          ].map((item) => (
            <label
              key={item.k}
              className="flex cursor-pointer items-center justify-between rounded border border-slate-200 bg-white px-2.5 py-1.5"
            >
              <span>{item.label}</span>
              <input
                type="checkbox"
                checked={dirEnabled[item.k]}
                onChange={(e) => setDirEnabled((prev) => ({ ...prev, [item.k]: e.target.checked }))}
                className="h-4 w-4 accent-sky-600"
              />
            </label>
          ))}

          <div className="pt-1">
            <div className="flex justify-between font-mono-num">
              <span className="text-slate-600">过流定值 Iset</span>
              <strong>{pickupA} A</strong>
            </div>
            <input
              type="range"
              min={300}
              max={1800}
              step={50}
              value={pickupA}
              onChange={(e) => setPickupA(Number(e.target.value))}
              className="mt-1 w-full accent-sky-600"
            />
          </div>
          <div>
            <div className="flex justify-between font-mono-num">
              <span className="flex items-center gap-1 text-slate-600">
                <Compass className="h-3.5 w-3.5" /> 最大灵敏角 φsen
              </span>
              <strong>{senAngleDeg}°</strong>
            </div>
            <input
              type="range"
              min={-60}
              max={-20}
              step={5}
              value={senAngleDeg}
              onChange={(e) => setSenAngleDeg(Number(e.target.value))}
              className="mt-1 w-full accent-emerald-600"
            />
          </div>
        </section>

        <PhasorDiagramChart protection={selectedProt} senAngleDeg={senAngleDeg} />
      </aside>
    </div>
  );
};
