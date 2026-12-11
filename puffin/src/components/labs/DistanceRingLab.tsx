import React, { useMemo, useState } from 'react';
import { ChevronDown, ChevronUp, GitBranch, RotateCcw, Waves, Zap } from 'lucide-react';
import {
  DEFAULT_RING_PROTECTIONS,
  RingFaultBranch,
  RingProtectionResult,
  RingProtectionSetting,
  solveDistanceRingNetwork,
} from '@/core/power/networkSolver';
import { ImpedancePlaneChart } from '@/components/analyzers/ImpedancePlaneChart';
import { FaultRecorder } from '@/components/analyzers/FaultRecorder';
import { synthesizeFaultWaveforms } from '@/core/recorder/synthWaveform';

/**
 * 相间距离保护（I/II/III 段）标准二次展开原理图
 */
const DistanceSecondarySvg: React.FC<{ pr: RingProtectionResult }> = ({ pr }) => {
  const s1 = pr.stageAct === 'I段';
  const s2 = pr.stageAct === 'II段';
  const s3 = pr.stageAct === 'III段';
  const anyAct = s1 || s2 || s3;
  const wc = (on: boolean) => (on ? '#e11d48' : '#64748b');

  return (
    <svg viewBox="0 0 540 250" className="w-full min-w-[460px] h-auto select-none">
      <text x={10} y={18} fontSize={11} fontWeight={800} fill="#0f172a">
        {pr.setting.name} ({pr.setting.breaker}) 相间距离保护二次展开原理图
      </text>

      {/* 上部交流测量阻抗回路 */}
      <rect x={10} y={26} width={520} height={60} rx={5} fill="#f8fafc" stroke="#cbd5e1" />
      <text x={20} y={42} fontSize={9.5} fontWeight={700} fill="#475569">
        相间测量回路：U_AB / I_AB · U_BC / I_BC · U_CA / I_CA (Zm = {pr.zm.mag > 200 ? '>200' : pr.zm.mag}Ω ∠{pr.zm.deg}°)
      </text>
      {[
        { x: 26, label: 'KZ-AB (Uab/Iab)' },
        { x: 196, label: 'KZ-BC (Ubc/Ibc)' },
        { x: 366, label: 'KZ-CA (Uca/Ica)' },
      ].map((kz) => (
        <g key={kz.label}>
          <rect
            x={kz.x}
            y={50}
            width={142}
            height={26}
            rx={4}
            fill={anyAct ? '#ffe4e6' : '#ffffff'}
            stroke={anyAct ? '#e11d48' : '#64748b'}
            strokeWidth={anyAct ? 1.8 : 1.3}
          />
          <text x={kz.x + 71} y={66.5} textAnchor="middle" fontSize={9.5} fontWeight={700} fill={anyAct ? '#be123c' : '#334155'}>
            {kz.label}
          </text>
        </g>
      ))}

      {/* 下部直流三段式距离展开回路 */}
      <rect x={10} y={94} width={520} height={148} rx={5} fill="#ffffff" stroke="#cbd5e1" />
      <text x={20} y={109} fontSize={9.5} fontWeight={700} fill="#475569">直流出口展开回路 (+KM → -KM)</text>

      {/* 直流正负母线 */}
      <line x1={32} y1={118} x2={32} y2={232} stroke="#dc2626" strokeWidth={2.4} />
      <text x={21} y={176} fontSize={11} fontWeight={800} fill="#dc2626">+</text>
      <line x1={508} y1={118} x2={508} y2={232} stroke="#1d4ed8" strokeWidth={2.4} />
      <text x={516} y={176} fontSize={11} fontWeight={800} fill="#1d4ed8">-</text>

      {/* I 段支路（瞬时 0.03s） */}
      <line x1={32} y1={134} x2={82} y2={134} stroke={wc(s1)} strokeWidth={s1 ? 2.4 : 1.5} />
      <rect x={82} y={122} width={86} height={24} rx={3} fill={s1 ? '#ffe4e6' : '#f8fafc'} stroke={wc(s1)} strokeWidth={1.6} />
      <text x={125} y={137.5} textAnchor="middle" fontSize={9.5} fontWeight={700} fill={s1 ? '#be123c' : '#334155'}>
        KZ-I ({pr.setting.z1Ohm}Ω)
      </text>
      <line x1={168} y1={134} x2={324} y2={134} stroke={wc(s1)} strokeWidth={s1 ? 2.4 : 1.5} />
      <text x={246} y={129} textAnchor="middle" fontSize={8.5} fill="#64748b">瞬时直跳 0.03s</text>

      {/* II 段支路（串 KT2） */}
      <line x1={32} y1={174} x2={82} y2={174} stroke={wc(s2)} strokeWidth={s2 ? 2.4 : 1.5} />
      <rect x={82} y={162} width={86} height={24} rx={3} fill={s2 ? '#ffe4e6' : '#f8fafc'} stroke={wc(s2)} strokeWidth={1.6} />
      <text x={125} y={177.5} textAnchor="middle" fontSize={9.5} fontWeight={700} fill={s2 ? '#be123c' : '#334155'}>
        KZ-II ({pr.setting.z2Ohm}Ω)
      </text>
      <line x1={168} y1={174} x2={214} y2={174} stroke={wc(s2)} strokeWidth={s2 ? 2.4 : 1.5} />
      <rect x={214} y={162} width={66} height={24} rx={3} fill={s2 ? '#ffedd5' : '#f8fafc'} stroke={wc(s2)} strokeWidth={1.6} />
      <text x={247} y={177.5} textAnchor="middle" fontSize={9} fontWeight={700} fill={s2 ? '#c2410c' : '#475569'}>
        KT2 ({pr.setting.t2Sec}s)
      </text>
      <line x1={280} y1={174} x2={324} y2={174} stroke={wc(s2)} strokeWidth={s2 ? 2.4 : 1.5} />

      {/* III 段支路（串 KT3） */}
      <line x1={32} y1={214} x2={82} y2={214} stroke={wc(s3)} strokeWidth={s3 ? 2.4 : 1.5} />
      <rect x={82} y={202} width={86} height={24} rx={3} fill={s3 ? '#ffe4e6' : '#f8fafc'} stroke={wc(s3)} strokeWidth={1.6} />
      <text x={125} y={217.5} textAnchor="middle" fontSize={9.5} fontWeight={700} fill={s3 ? '#be123c' : '#334155'}>
        KZ-III ({pr.setting.z3Ohm}Ω)
      </text>
      <line x1={168} y1={214} x2={214} y2={214} stroke={wc(s3)} strokeWidth={s3 ? 2.4 : 1.5} />
      <rect x={214} y={202} width={66} height={24} rx={3} fill={s3 ? '#fef3c7' : '#f8fafc'} stroke={wc(s3)} strokeWidth={1.6} />
      <text x={247} y={217.5} textAnchor="middle" fontSize={9} fontWeight={700} fill={s3 ? '#b45309' : '#475569'}>
        KT3 ({pr.setting.t3Sec}s)
      </text>
      <line x1={280} y1={214} x2={324} y2={214} stroke={wc(s3)} strokeWidth={s3 ? 2.4 : 1.5} />

      {/* 汇流竖线 -> KOM -> KS -> TQ */}
      <line x1={324} y1={134} x2={324} y2={214} stroke={wc(anyAct)} strokeWidth={anyAct ? 2.4 : 1.5} />
      <line x1={324} y1={174} x2={352} y2={174} stroke={wc(anyAct)} strokeWidth={anyAct ? 2.4 : 1.5} />

      <rect x={352} y={160} width={52} height={28} rx={4} fill={anyAct ? '#fef3c7' : '#f8fafc'} stroke={anyAct ? '#d97706' : '#64748b'} strokeWidth={1.6} />
      <text x={378} y={177.5} textAnchor="middle" fontSize={9.5} fontWeight={700} fill={anyAct ? '#b45309' : '#475569'}>KOM</text>

      <line x1={404} y1={174} x2={428} y2={174} stroke={wc(anyAct)} strokeWidth={anyAct ? 2.4 : 1.5} />

      <rect x={428} y={158} width={60} height={32} rx={4} fill={anyAct ? '#e11d48' : '#f1f5f9'} stroke={anyAct ? '#9f1239' : '#64748b'} strokeWidth={1.8} />
      <text x={458} y={177.5} textAnchor="middle" fontSize={10} fontWeight={800} fill={anyAct ? '#ffffff' : '#334155'}>
        TQ {pr.setting.breaker}
      </text>
      <line x1={488} y1={174} x2={508} y2={174} stroke={wc(anyAct)} strokeWidth={anyAct ? 2.4 : 1.5} />
    </svg>
  );
};

/**
 * 【继电保护原理 4】距离保护案例（5 母线 10 断路器单侧电源环网 · 保护 1~7 协同 + 二次展开图 + 故障录波）
 */
export const DistanceRingLab: React.FC = () => {
  const [faultBranch, setFaultBranch] = useState<RingFaultBranch>('L2');
  const [faultRatio, setFaultRatio] = useState(0.4);
  const [faultRf, setFaultRf] = useState(0);
  const [assistSource, setAssistSource] = useState(true);
  const [settings, setSettings] = useState<RingProtectionSetting[]>(() =>
    DEFAULT_RING_PROTECTIONS.map((s) => ({ ...s }))
  );
  const [activeProtId, setActiveProtId] = useState<number>(3);
  const [centerView, setCenterView] = useState<'mho' | 'schematic'>('mho');
  const [recorderOpen, setRecorderOpen] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1024 : false
  );

  const solved = useMemo(
    () => solveDistanceRingNetwork(faultBranch, faultRatio, faultRf, assistSource, settings),
    [faultBranch, faultRatio, faultRf, assistSource, settings]
  );

  const activeProt = solved.protections.find((p) => p.setting.id === activeProtId) ?? solved.protections[0];

  const waveData = useMemo(() => {
    const ik = Math.max(150, activeProt.currentA);
    const uKv = Math.max(2, activeProt.voltageKv);
    const stageNum =
      activeProt.stageAct === 'I段' ? 1 : activeProt.stageAct === 'II段' ? 2 : activeProt.stageAct === 'III段' ? 3 : null;
    return synthesizeFaultWaveforms({
      preCurrentA: 360,
      preVoltageKv: 63.5,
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
      tripTimeSec: activeProt.tripTimeSec,
      tripStage: stageNum,
    });
  }, [activeProt]);

  const updateProtSetting = (id: number, key: 'z1Ohm' | 'z2Ohm' | 'z3Ohm', value: number) => {
    setSettings((prev) => prev.map((s) => (s.id === id ? { ...s, [key]: value } : s)));
  };

  const faultPoint = (() => {
    if (faultBranch === 'L1') return { x: 140 + faultRatio * 200, y: 76 };
    if (faultBranch === 'L2') return { x: 340 + faultRatio * 280, y: 76 };
    if (faultBranch === 'L3') return { x: 340 + faultRatio * 280, y: 158 };
    return { x: 620 + faultRatio * 200, y: 76 };
  })();

  return (
    <div className="flex h-full flex-col overflow-y-auto bg-slate-100">
      {/* 顶部控制条 */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-300 bg-white px-4 py-2 text-xs">
        <div className="flex flex-wrap items-center gap-3">
          <span className="flex items-center gap-1 font-bold text-slate-800">
            <GitBranch className="h-4 w-4 text-sky-700" />
            110kV 环网短路设置：
          </span>
          <div className="flex overflow-hidden rounded border border-slate-300">
            {(['L1', 'L2', 'L3', 'L4'] as RingFaultBranch[]).map((br) => (
              <button
                key={br}
                type="button"
                onClick={() => setFaultBranch(br)}
                className={`px-2.5 py-1 font-bold ${
                  faultBranch === br ? 'bg-rose-600 text-white' : 'bg-slate-50 text-slate-700 hover:bg-slate-100'
                }`}
              >
                线路 {br}
              </button>
            ))}
          </div>

          <label className="flex items-center gap-1.5 font-mono-num">
            <span className="font-sans text-slate-600">位置</span>
            <input
              type="range"
              min={0.05}
              max={0.95}
              step={0.05}
              value={faultRatio}
              onChange={(e) => setFaultRatio(Number(e.target.value))}
              className="w-24 accent-rose-600"
            />
            <strong className="w-12 text-rose-600">{solved.faultDistanceKm}km</strong>
          </label>

          <label className="flex items-center gap-1.5 font-mono-num">
            <span className="font-sans text-slate-600">过渡电阻 Rf</span>
            <input
              type="range"
              min={0}
              max={10}
              step={0.5}
              value={faultRf}
              onChange={(e) => setFaultRf(Number(e.target.value))}
              className="w-20 accent-slate-600"
            />
            <strong>{faultRf}Ω</strong>
          </label>

          <label className="flex cursor-pointer items-center gap-1.5 rounded border border-sky-200 bg-sky-50 px-2 py-1 font-semibold text-sky-800">
            <input
              type="checkbox"
              checked={assistSource}
              onChange={(e) => setAssistSource(e.target.checked)}
              className="accent-sky-600"
            />
            投入母线 B 助增电源
          </label>
        </div>

        <div className="flex items-center gap-3 font-mono-num text-[11px]">
          <span className="rounded bg-slate-900 px-2 py-0.5 text-amber-300">
            总短路电流 Ik = {solved.totalFaultCurrentA} A
          </span>
          <span className="rounded bg-sky-100 px-2 py-0.5 font-semibold text-sky-800">
            助增系数 Kb(I3/I1) = {solved.branchAssistFactor}
          </span>
        </div>
      </div>

      {/* 上半部：5 母线 10 断路器环网一次主接线图 */}
      <div className="schematic-grid shrink-0 border-b-2 border-slate-300 px-3 sm:px-4 py-2 overflow-x-auto">
        <svg viewBox="0 0 980 245" className="mx-auto w-full max-w-5xl min-w-[760px] select-none">
          <g transform="translate(62, 76)">
            <circle cx="0" cy="0" r="20" fill="#fff" stroke="#0f172a" strokeWidth="2" />
            <path d="M -9 0 Q -4.5 -9 0 0 T 9 0" fill="none" stroke="#0f172a" strokeWidth="1.8" />
            <text x="0" y="34" textAnchor="middle" fontSize="9.5" fill="#475569">电源1 (X=20Ω)</text>
          </g>
          <line x1="82" y1="76" x2="140" y2="76" stroke="#0f172a" strokeWidth="2.4" />

          <g transform="translate(260, 158)" opacity={assistSource ? 1 : 0.3}>
            <circle cx="0" cy="0" r="18" fill="#fff" stroke="#0369a1" strokeWidth="2" />
            <path d="M -8 0 Q -4 -8 0 0 T 8 0" fill="none" stroke="#0369a1" strokeWidth="1.8" />
            <text x="0" y="32" textAnchor="middle" fontSize="9.5" fill="#0369a1">
              助增电源2 ({assistSource ? '投入' : '退出'})
            </text>
          </g>
          <line x1="278" y1="158" x2="340" y2="158" stroke="#0369a1" strokeWidth="2" strokeDasharray={assistSource ? undefined : '4 3'} />

          {[
            { x: 140, y1: 42, y2: 112, label: '母线 A' },
            { x: 340, y1: 42, y2: 225, label: '母线 B' },
            { x: 620, y1: 42, y2: 185, label: '母线 C' },
            { x: 820, y1: 42, y2: 112, label: '母线 D' },
            { x: 620, y1: 196, y2: 238, label: '母线 E' },
          ].map((b) => (
            <g key={b.label}>
              <line x1={b.x} y1={b.y1} x2={b.x} y2={b.y2} stroke="#0f172a" strokeWidth="5" />
              <text x={b.x} y={b.y1 - 8} textAnchor="middle" fontSize="11" fontWeight="700" fill="#0f172a">{b.label}</text>
            </g>
          ))}

          {[
            { br: 'L1' as const, x1: 140, y1: 76, x2: 340, y2: 76, label: 'L1 = 30 km' },
            { br: 'L2' as const, x1: 340, y1: 76, x2: 620, y2: 76, label: 'L2 = 60 km (双回上)' },
            { br: 'L3' as const, x1: 340, y1: 158, x2: 620, y2: 158, label: 'L3 = 60 km (双回下)' },
            { br: 'L4' as const, x1: 620, y1: 76, x2: 820, y2: 76, label: 'L4 = 30 km' },
          ].map((ln) => {
            const isFault = faultBranch === ln.br;
            return (
              <g key={ln.br} onClick={() => setFaultBranch(ln.br)} className="cursor-pointer">
                <line
                  x1={ln.x1}
                  y1={ln.y1}
                  x2={ln.x2}
                  y2={ln.y2}
                  stroke={isFault ? '#dc2626' : '#0f172a'}
                  strokeWidth={isFault ? 3.2 : 2.2}
                  className={isFault ? 'wire-flow-fast' : ''}
                />
                <text
                  x={(ln.x1 + ln.x2) / 2}
                  y={ln.y1 - 10}
                  textAnchor="middle"
                  fontSize="10.5"
                  fontWeight="700"
                  fill={isFault ? '#dc2626' : '#334155'}
                >
                  {ln.label}
                </text>
              </g>
            );
          })}

          <line x1="340" y1="215" x2="455" y2="215" stroke="#475569" strokeWidth="2" />
          <circle cx="470" cy="215" r="14" fill="#fff" stroke="#475569" strokeWidth="1.8" />
          <circle cx="490" cy="215" r="14" fill="none" stroke="#475569" strokeWidth="1.8" />
          <line x1="504" y1="215" x2="620" y2="215" stroke="#475569" strokeWidth="2" />
          <line x1="620" y1="215" x2="720" y2="215" stroke="#475569" strokeWidth="2" />
          <rect x="720" y="206" width="38" height="18" fill="#fff" stroke="#475569" strokeWidth="1.8" />
          <text x="765" y="219" fontSize="10" fill="#475569">负荷2 (200Ω)</text>

          <line x1="820" y1="76" x2="875" y2="76" stroke="#475569" strokeWidth="2" />
          <rect x="875" y="67" width="38" height="18" fill="#fff" stroke="#475569" strokeWidth="1.8" />
          <text x="894" y="100" textAnchor="middle" fontSize="10" fill="#475569">负荷1 (115Ω)</text>

          {[
            { id: 1, x: 170, y: 76 },
            { id: 2, x: 310, y: 76 },
            { id: 3, x: 372, y: 76 },
            { id: 4, x: 588, y: 76 },
            { id: 5, x: 372, y: 158 },
            { id: 6, x: 588, y: 158 },
            { id: 7, x: 652, y: 76 },
          ].map((pos) => {
            const pr = solved.protections.find((p) => p.setting.id === pos.id)!;
            const act = pr.stageAct !== '未动作';
            const sel = pos.id === activeProtId;
            return (
              <g
                key={pos.id}
                transform={`translate(${pos.x}, ${pos.y})`}
                onClick={() => setActiveProtId(pos.id)}
                className="cursor-pointer"
              >
                <rect
                  x="-14"
                  y="-12"
                  width="28"
                  height="24"
                  rx="3"
                  fill={act ? '#ef4444' : '#1e293b'}
                  stroke={sel ? '#38bdf8' : '#ffffff'}
                  strokeWidth={sel ? 3 : 1.5}
                />
                <text x="0" y="3.5" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#fff">
                  P{pos.id}
                </text>
                {act && (
                  <text x="0" y="24" textAnchor="middle" fontSize="9" fontWeight="700" fill="#dc2626">
                    {pr.stageAct}
                  </text>
                )}
              </g>
            );
          })}

          <g transform={`translate(${faultPoint.x}, ${faultPoint.y})`}>
            <circle cx="0" cy="0" r="14" fill="rgba(239,68,68,0.25)" />
            <polygon points="-4,-13 6,-2 1,-2 5,13 -7,1 -1,1" fill="#dc2626" stroke="#fff" strokeWidth="1" />
          </g>
        </svg>
      </div>

      {/* 下半部：保护 1~7 标签页 + 详情/阻抗圆/二次展开原理图 + 全网协同表 + 故障录波 */}
      <div className="flex flex-1 flex-col">
        <div className="flex shrink-0 items-center gap-1 overflow-x-auto border-b border-slate-300 bg-slate-200 px-2.5 sm:px-3 pt-1.5 text-xs">
          {solved.protections.map((pr) => {
            const sel = pr.setting.id === activeProtId;
            const act = pr.stageAct !== '未动作';
            return (
              <button
                key={pr.setting.id}
                type="button"
                onClick={() => setActiveProtId(pr.setting.id)}
                className={`inline-flex shrink-0 whitespace-nowrap items-center gap-1.5 rounded-t border border-b-0 px-3 py-1.5 font-bold transition-colors ${
                  sel
                    ? 'border-slate-300 bg-white text-sky-900'
                    : 'border-transparent bg-slate-300/60 text-slate-600 hover:bg-slate-100'
                }`}
              >
                <span>{pr.setting.name} ({pr.setting.breaker})</span>
                {act && (
                  <span className="rounded bg-rose-600 px-1.5 py-0.5 text-[10px] text-white">
                    {pr.stageAct}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 gap-3.5 p-3 sm:p-3.5 lg:grid-cols-12">
          {/* 左 4 列：电气量与定值调整 */}
          <div className="lg:col-span-4 flex flex-col gap-3 text-xs">
            <div className="rounded-md border border-slate-300 bg-white p-3 space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="font-bold text-slate-800">
                  {activeProt.setting.name}（母线 {activeProt.setting.bus} · 线路 {activeProt.setting.line}）
                </span>
                <span
                  className={`rounded px-2 py-0.5 font-bold ${
                    activeProt.stageAct !== '未动作' ? 'bg-rose-100 text-rose-700' : 'bg-slate-100 text-slate-500'
                  }`}
                >
                  {activeProt.stageAct === '未动作'
                    ? '未动作'
                    : `${activeProt.stageAct} 动作 (${activeProt.tripTimeSec?.toFixed(2)}s)`}
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2 rounded bg-slate-900 p-2.5 text-center font-mono-num text-white">
                <div>
                  <div className="text-[10px] text-slate-400">测量电流</div>
                  <div className="font-bold text-emerald-400">{activeProt.currentA} A</div>
                </div>
                <div>
                  <div className="text-[10px] text-slate-400">母线相电压</div>
                  <div className="font-bold text-amber-300">{activeProt.voltageKv} kV</div>
                </div>
                <div>
                  <div className="text-[10px] text-slate-400">测量阻抗 |Zm|</div>
                  <div className="font-bold text-sky-300">{activeProt.zm.mag > 200 ? '>200' : activeProt.zm.mag} Ω</div>
                </div>
              </div>

              <div className="space-y-2 pt-1 font-mono-num">
                <div className="flex items-center justify-between font-sans">
                  <span className="font-bold text-slate-700">距离 I/II/III 段一次定值调整</span>
                  <button
                    type="button"
                    onClick={() => setSettings(DEFAULT_RING_PROTECTIONS.map((s) => ({ ...s })))}
                    className="inline-flex items-center gap-0.5 text-[11px] text-sky-700 hover:underline"
                  >
                    <RotateCcw className="h-3 w-3" /> 恢复默认
                  </button>
                </div>

                {[
                  { key: 'z1Ohm' as const, label: 'I 段定值 Z1', color: 'accent-rose-600', max: 35 },
                  { key: 'z2Ohm' as const, label: 'II 段定值 Z2', color: 'accent-orange-600', max: 50 },
                  { key: 'z3Ohm' as const, label: 'III 段定值 Z3', color: 'accent-amber-600', max: 70 },
                ].map((item) => (
                  <div key={item.key} className="flex items-center gap-2">
                    <span className="w-24 font-sans text-slate-600">{item.label}</span>
                    <input
                      type="range"
                      min={2}
                      max={item.max}
                      step={0.5}
                      value={activeProt.setting[item.key]}
                      onChange={(e) => updateProtSetting(activeProt.setting.id, item.key, Number(e.target.value))}
                      className={`flex-1 ${item.color}`}
                    />
                    <span className="w-14 text-right font-bold">{activeProt.setting[item.key].toFixed(1)}Ω</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 中 4 列：R-X 阻抗圆 ↔ 相间阻抗二次展开原理图 切换卡 */}
          <div className="lg:col-span-4 flex flex-col gap-2">
            <div className="flex items-center gap-1 text-xs">
              <button
                type="button"
                onClick={() => setCenterView('mho')}
                className={`rounded px-2.5 py-1 font-bold ${
                  centerView === 'mho' ? 'bg-sky-700 text-white' : 'bg-white border border-slate-300 text-slate-700'
                }`}
              >
                R-X 方向阻抗圆
              </button>
              <button
                type="button"
                onClick={() => setCenterView('schematic')}
                className={`rounded px-2.5 py-1 font-bold ${
                  centerView === 'schematic' ? 'bg-sky-700 text-white' : 'bg-white border border-slate-300 text-slate-700'
                }`}
              >
                二次展开原理图
              </button>
            </div>

            {centerView === 'mho' ? (
              <ImpedancePlaneChart
                title={`${activeProt.setting.name} 复平面方向阻抗圆（一次值）`}
                z1Ohm={activeProt.setting.z1Ohm}
                z2Ohm={activeProt.setting.z2Ohm}
                z3Ohm={activeProt.setting.z3Ohm}
                lineAngleDeg={78}
                zm={{ ...activeProt.zm, label: `Zm(P${activeProt.setting.id})` }}
              />
            ) : (
              <div className="overflow-x-auto rounded-md border border-slate-300 bg-white p-2.5 shadow-xs">
                <DistanceSecondarySvg pr={activeProt} />
              </div>
            )}
          </div>

          {/* 右 4 列：保护 1~7 全网协同动作总表 */}
          <div className="lg:col-span-4 rounded-md border border-slate-300 bg-white p-3 text-xs">
            <div className="mb-2 flex items-center gap-1.5 font-bold text-slate-800">
              <Zap className="h-3.5 w-3.5 text-rose-600" />
              全网 7 套保护协同动作总览
            </div>
            <table className="w-full text-left font-mono-num text-[11px]">
              <thead>
                <tr className="border-b border-slate-200 font-sans text-slate-500">
                  <th className="py-1">保护</th>
                  <th className="py-1">I (A)</th>
                  <th className="py-1">Zm (Ω)</th>
                  <th className="py-1">动作段</th>
                  <th className="py-1">时限</th>
                </tr>
              </thead>
              <tbody>
                {solved.protections.map((pr) => (
                  <tr
                    key={pr.setting.id}
                    onClick={() => setActiveProtId(pr.setting.id)}
                    className={`cursor-pointer border-b border-slate-100 hover:bg-sky-50 ${
                      pr.setting.id === activeProtId ? 'bg-sky-50 font-semibold' : ''
                    }`}
                  >
                    <td className="py-1.5 font-sans font-bold">
                      P{pr.setting.id} ({pr.setting.line})
                    </td>
                    <td className="py-1.5">{pr.currentA}</td>
                    <td className="py-1.5">
                      {pr.zm.mag > 200 ? '>200' : `${pr.zm.mag}∠${pr.zm.deg.toFixed(0)}°`}
                    </td>
                    <td className={`py-1.5 font-sans font-bold ${pr.stageAct !== '未动作' ? 'text-rose-600' : 'text-slate-400'}`}>
                      {pr.stageAct}
                    </td>
                    <td className="py-1.5">{pr.tripTimeSec !== null ? `${pr.tripTimeSec}s` : '--'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* 底部可折叠故障录波仪 */}
        <div className="mx-3 mb-3 overflow-hidden rounded-md border border-slate-400 bg-slate-900 shadow-xs">
          <button
            type="button"
            onClick={() => setRecorderOpen((v) => !v)}
            className="flex w-full items-center justify-between bg-slate-800 px-3 py-1.5 text-xs font-semibold text-sky-300 hover:bg-slate-700"
          >
            <span className="flex items-center gap-1.5">
              <Waves className="h-3.5 w-3.5" />
              {activeProt.setting.name} 实时故障录波（I={activeProt.currentA}A / U={activeProt.voltageKv}kV / {activeProt.stageAct}）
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
  );
};
