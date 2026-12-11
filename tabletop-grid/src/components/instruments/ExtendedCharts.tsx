import React from 'react';
import {
  EDResult,
  ED_UNITS,
  PVStabilityResult,
  PerUnitResult,
  ThreePhaseFaultResult,
  UHVResult,
  VoltageDropResult,
  YBusMatrixResult,
} from '@/core/extendedLabs';
import { BusId, LineId } from '@/core/powerFlow';

/** 01. 实时平衡：发用电力学天平 + 50Hz 指针 */
export const BalanceScaleChart: React.FC<{
  genMw: number;
  loadMw: number;
  freqHz: number;
}> = ({ genMw, loadMw, freqHz }) => {
  const diff = genMw - loadMw; // >0 发多于用（左沉频升），<0 用多于发（右沉频降）
  const tiltDeg = Math.max(-16, Math.min(16, -diff * 0.25));
  const balanced = Math.abs(freqHz - 50) <= 0.1;

  return (
    <div className="rounded-lg border border-amber-500/20 bg-black/35 p-2.5">
      <div className="mb-1 flex items-center justify-between text-[11px] text-amber-200/80">
        <span>发用电实时天平</span>
        <span className={`font-mono-num font-bold ${balanced ? 'text-emerald-400' : 'text-amber-300'}`}>
          f = {freqHz.toFixed(2)} Hz
        </span>
      </div>
      <svg viewBox="0 0 280 112" className="w-full">
        {/* 底座支柱 */}
        <polygon points="124,104 156,104 146,56 134,56" fill="#44403c" />
        <circle cx="140" cy="54" r="5" fill="#d97706" />

        {/* 倾角横梁 */}
        <g transform={`rotate(${tiltDeg.toFixed(2)} 140 54)`}>
          <line x1="42" y1="54" x2="238" y2="54" stroke="#e7e5e4" strokeWidth="3.5" strokeLinecap="round" />
          {/* 左盘：发电出力 */}
          <line x1="56" y1="54" x2="46" y2="82" stroke="#a8a29e" strokeWidth="1.2" />
          <line x1="56" y1="54" x2="66" y2="82" stroke="#a8a29e" strokeWidth="1.2" />
          <rect x="34" y="82" width="44" height="7" rx="3" fill="#f59e0b" />
          <text x="56" y="77" fill="#fde68a" fontSize="9.5" textAnchor="middle" fontWeight="600">
            发 {genMw.toFixed(0)}MW
          </text>

          {/* 右盘：用电负荷 */}
          <line x1="224" y1="54" x2="214" y2="82" stroke="#a8a29e" strokeWidth="1.2" />
          <line x1="224" y1="54" x2="234" y2="82" stroke="#a8a29e" strokeWidth="1.2" />
          <rect x="202" y="82" width="44" height="7" rx="3" fill="#38bdf8" />
          <text x="224" y="77" fill="#bae6fd" fontSize="9.5" textAnchor="middle" fontWeight="600">
            用 {loadMw.toFixed(0)}MW
          </text>

          {/* 中央平衡指针 */}
          <line x1="140" y1="54" x2="140" y2="18" stroke={balanced ? '#34d399' : '#f97316'} strokeWidth="2.5" />
          <circle cx="140" cy="18" r="3.5" fill={balanced ? '#34d399' : '#f97316'} />
        </g>

        {/* 顶部 50Hz 刻度标 */}
        <line x1="140" y1="6" x2="140" y2="14" stroke="#34d399" strokeWidth="2" />
        <text x="140" y="100" fill="#a8a29e" fontSize="9" textAnchor="middle">
          ΔP = {diff >= 0 ? '+' : ''}{diff.toFixed(1)} MW {balanced ? '· 平衡稳定' : diff > 0 ? '· 发电过剩' : '· 负荷偏重'}
        </text>
      </svg>
    </div>
  );
};

/** 03. 标幺值：三级基准电压升降台面可视化 */
export const PerUnitPlatformsChart: React.FC<{ res: PerUnitResult }> = ({ res }) => {
  // 把三段台面高度映射到相对参考高度（对齐点：10.5 -> 115 -> 6.3）
  const y1 = 62 - (res.ub1Kv - 10.5) * 14;
  const y2 = 62 - ((res.ub2Kv - 115) / 115) * 155;
  const y3 = 62 - ((res.ub3Kv - 6.3) / 6.3) * 155;
  const clampY = (y: number) => Math.max(24, Math.min(96, y));
  const p1 = clampY(y1);
  const p2 = clampY(y2);
  const p3 = clampY(y3);

  return (
    <div className="rounded-lg border border-amber-500/20 bg-black/35 p-2.5">
      <div className="mb-1 flex items-center justify-between text-[11px] text-amber-200/80">
        <span>三级电压基准台面（对齐即变比抵消）</span>
        <span className={`font-mono-num font-semibold ${res.allAligned ? 'text-emerald-400' : 'text-amber-300'}`}>
          {res.allAligned ? '变压器已化简' : '待调平'}
        </span>
      </div>
      <svg viewBox="0 0 280 124" className="w-full">
        {/* 水平对齐参考线 */}
        <line x1="10" y1="62" x2="270" y2="62" stroke="#34d399" strokeOpacity="0.3" strokeDasharray="3 3" />

        {/* 第 1 级：发电机 10.5 kV */}
        <rect x="14" y={p1} width="66" height="10" rx="2" fill="#d97706" />
        <text x="47" y={p1 - 5} fill="#fde68a" fontSize="9" textAnchor="middle">
          U_B1={res.ub1Kv.toFixed(1)}kV
        </text>
        <text x="47" y={p1 + 21} fill="#a8a29e" fontSize="8.5" textAnchor="middle">
          发电机级
        </text>

        {/* 变压器 T1 */}
        <g opacity={res.alignedT1 ? 0.35 : 0.95}>
          <circle cx="94" cy={(p1 + p2) * 0.5 + 5} r="8" fill="none" stroke={res.alignedT1 ? '#34d399' : '#f87171'} strokeWidth="1.6" />
          <circle cx="103" cy={(p1 + p2) * 0.5 + 5} r="8" fill="none" stroke={res.alignedT1 ? '#34d399' : '#f87171'} strokeWidth="1.6" />
        </g>
        <text x="98" y="18" fill={res.alignedT1 ? '#34d399' : '#fca5a5'} fontSize="8.5" textAnchor="middle">
          k1*={res.k1Star.toFixed(3)}
        </text>

        {/* 第 2 级：高压输电线 110/115 kV */}
        <rect x="115" y={p2} width="66" height="10" rx="2" fill="#0ea5e9" />
        <text x="148" y={p2 - 5} fill="#bae6fd" fontSize="9" textAnchor="middle">
          U_B2={res.ub2Kv.toFixed(0)}kV
        </text>
        <text x="148" y={p2 + 21} fill="#a8a29e" fontSize="8.5" textAnchor="middle">
          110kV输电级
        </text>

        {/* 变压器 T2 */}
        <g opacity={res.alignedT2 ? 0.35 : 0.95}>
          <circle cx="195" cy={(p2 + p3) * 0.5 + 5} r="8" fill="none" stroke={res.alignedT2 ? '#34d399' : '#f87171'} strokeWidth="1.6" />
          <circle cx="204" cy={(p2 + p3) * 0.5 + 5} r="8" fill="none" stroke={res.alignedT2 ? '#34d399' : '#f87171'} strokeWidth="1.6" />
        </g>
        <text x="199" y="18" fill={res.alignedT2 ? '#34d399' : '#fca5a5'} fontSize="8.5" textAnchor="middle">
          k2*={res.k2Star.toFixed(3)}
        </text>

        {/* 第 3 级：电缆 6/6.3 kV */}
        <rect x="216" y={p3} width="54" height="10" rx="2" fill="#10b981" />
        <text x="243" y={p3 - 5} fill="#a7f3d0" fontSize="9" textAnchor="middle">
          U_B3={res.ub3Kv.toFixed(1)}kV
        </text>
        <text x="243" y={p3 + 21} fill="#a8a29e" fontSize="8.5" textAnchor="middle">
          6kV电缆级
        </text>

        <text x="140" y="116" fill="#d6d3d1" fontSize="9" textAnchor="middle">
          等效串联总电抗 XΣ* = {res.xTotalPu.toFixed(3)} p.u. (S_B=100 MVA)
        </text>
      </svg>
    </div>
  );
};

/** 04. 5×5 节点导纳矩阵 Ybus 实时联动账本 */
export const YBusMatrixChart: React.FC<{
  ybus: YBusMatrixResult;
  highlightPair: [BusId, BusId] | null;
  lastLineId: LineId | null;
}> = ({ ybus, highlightPair, lastLineId }) => {
  const idxOf = (b: BusId) => ybus.busIds.indexOf(b);
  const hiSet = new Set<string>();
  if (highlightPair) {
    const i = idxOf(highlightPair[0]);
    const j = idxOf(highlightPair[1]);
    hiSet.add(`${i}-${i}`);
    hiSet.add(`${j}-${j}`);
    hiSet.add(`${i}-${j}`);
    hiSet.add(`${j}-${i}`);
  }

  return (
    <div className="rounded-lg border border-amber-500/20 bg-black/35 p-2.5">
      <div className="mb-1.5 flex items-center justify-between text-[11px] text-amber-200/80">
        <span>5×5 节点导纳矩阵 Y_bus (|Y_ij| p.u.)</span>
        <span className="font-mono-num text-stone-300">
          稀疏度 {ybus.sparsityPct.toFixed(0)}% {lastLineId ? `· 刚操作 ${lastLineId}` : ''}
        </span>
      </div>
      <div className="grid grid-cols-6 gap-1 text-center font-mono-num text-[10px]">
        <div className="text-stone-500">i\j</div>
        {ybus.busIds.map((b) => (
          <div key={b} className="font-semibold text-amber-300/90">
            {b}
          </div>
        ))}
        {ybus.cells.map((row, r) => (
          <React.Fragment key={ybus.busIds[r]}>
            <div className="flex items-center justify-center font-semibold text-amber-300/90">
              {ybus.busIds[r]}
            </div>
            {row.map((cell) => {
              const key = `${cell.row}-${cell.col}`;
              const isHi = hiSet.has(key);
              const isDiag = cell.row === cell.col;
              return (
                <div
                  key={key}
                  className={`rounded px-1 py-1.5 transition-all ${
                    isHi
                      ? 'border border-amber-400 bg-amber-500/30 font-bold text-amber-100 shadow-sm'
                      : cell.nonZero
                        ? isDiag
                          ? 'bg-emerald-500/20 text-emerald-200'
                          : 'bg-sky-500/20 text-sky-200'
                        : 'bg-white/[0.03] text-stone-600'
                  }`}
                  title={`Y[${cell.row + 1},${cell.col + 1}] = ${cell.g.toFixed(2)} ${cell.b >= 0 ? '+' : ''}${cell.b.toFixed(2)}j`}
                >
                  {cell.nonZero ? cell.mag.toFixed(1) : '0'}
                </div>
              );
            })}
          </React.Fragment>
        ))}
      </div>
      <div className="mt-1.5 text-[10px] text-stone-400">
        规律：每切换 1 条支路 (i, j)，矩阵中 <span className="text-amber-300">Y_ii、Y_jj、Y_ij、Y_ji</span> 这 4 格呈方框四角联动变化。
      </div>
    </div>
  );
};

/** 05. 电压降落：首端→三村沿线电压分布与 ±5% 合格绿带 */
export const VoltageDropProfileChart: React.FC<{ res: VoltageDropResult }> = ({ res }) => {
  const xFor = (km: number) => 30 + (km / 72) * 230;
  // 电压范围 96 kV ~ 118 kV
  const yFor = (vKv: number) => 112 - ((vKv - 96) / 22) * 92;
  const pts = res.nodes.map((n) => `${xFor(n.distKm).toFixed(1)},${yFor(n.vKv).toFixed(1)}`).join(' ');

  return (
    <div className="rounded-lg border border-amber-500/20 bg-black/35 p-2.5">
      <div className="mb-1 flex items-center justify-between text-[11px] text-amber-200/80">
        <span>110 kV 沿线三村电压分布</span>
        <span className="font-mono-num text-stone-300">线损 {res.totalLossMw.toFixed(2)} MW</span>
      </div>
      <svg viewBox="0 0 280 132" className="w-full">
        {/* ±5% 绿色合格带：104.5 ~ 115.5 kV */}
        <rect
          x="26"
          y={yFor(115.5)}
          width="240"
          height={yFor(104.5) - yFor(115.5)}
          fill="#10b981"
          fillOpacity="0.14"
        />
        <line x1="26" y1={yFor(115.5)} x2="266" y2={yFor(115.5)} stroke="#34d399" strokeOpacity="0.45" strokeDasharray="3 3" />
        <line x1="26" y1={yFor(104.5)} x2="266" y2={yFor(104.5)} stroke="#34d399" strokeOpacity="0.45" strokeDasharray="3 3" />
        <line x1="26" y1={yFor(110)} x2="266" y2={yFor(110)} stroke="#a8a29e" strokeOpacity="0.3" />

        <text x="23" y={yFor(115.5) + 3} fill="#6ee7b7" fontSize="8" textAnchor="end">115.5</text>
        <text x="23" y={yFor(110) + 3} fill="#a8a29e" fontSize="8" textAnchor="end">110</text>
        <text x="23" y={yFor(104.5) + 3} fill="#6ee7b7" fontSize="8" textAnchor="end">104.5</text>

        <polyline fill="none" stroke="#f59e0b" strokeWidth="2.4" points={pts} />
        {res.nodes.map((n) => {
          const cx = xFor(n.distKm);
          const cy = yFor(n.vKv);
          return (
            <g key={n.name}>
              <circle cx={cx} cy={cy} r="4" fill={n.inBand ? '#34d399' : '#f87171'} stroke="#111" strokeWidth="1" />
              <text x={cx} y={cy - 7} fill={n.inBand ? '#a7f3d0' : '#fca5a5'} fontSize="8.5" textAnchor="middle" fontWeight="600">
                {n.vKv.toFixed(1)}
              </text>
              <text x={cx} y="126" fill="#d6d3d1" fontSize="8.5" textAnchor="middle">
                {n.name.replace('变电站', '')}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
};

/** 08. 1000 kV 特高压沿线电压光幕剖面图 */
export const UHVLightCurtainChart: React.FC<{ res: UHVResult }> = ({ res }) => {
  const xFor = (km: number) => 30 + (km / res.lengthKm) * 234;
  // 800 ~ 1250 kV 纵轴
  const yFor = (vKv: number) => 116 - ((Math.max(800, Math.min(1250, vKv)) - 800) / 450) * 98;
  const linePts = res.profile.map((p) => `${xFor(p.km).toFixed(1)},${yFor(p.vKv).toFixed(1)}`).join(' ');
  const areaPts = `30,116 ${linePts} 264,116`;
  const overVolt = res.vMaxKv > 1100;

  return (
    <div className="rounded-lg border border-amber-500/20 bg-black/35 p-2.5">
      <div className="mb-1 flex items-center justify-between text-[11px] text-amber-200/80">
        <span>1000 kV 沿线电压光幕 (650 km)</span>
        <span className={`font-mono-num font-semibold ${overVolt ? 'text-rose-400' : 'text-emerald-400'}`}>
          峰值 {res.vMaxKv.toFixed(0)} kV
        </span>
      </div>
      <svg viewBox="0 0 280 132" className="w-full">
        <defs>
          <linearGradient id="uhvCurtain" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={overVolt ? '#f43f5e' : '#38bdf8'} stopOpacity="0.52" />
            <stop offset="100%" stopColor={overVolt ? '#f43f5e' : '#38bdf8'} stopOpacity="0.04" />
          </linearGradient>
        </defs>
        {/* 1100 kV 上限红线与 1000 kV 额定基线 */}
        <line x1="28" y1={yFor(1100)} x2="266" y2={yFor(1100)} stroke="#f43f5e" strokeWidth="1.2" strokeDasharray="4 3" />
        <line x1="28" y1={yFor(1000)} x2="266" y2={yFor(1000)} stroke="#34d399" strokeOpacity="0.5" strokeDasharray="2 2" />
        <line x1="28" y1={yFor(950)} x2="266" y2={yFor(950)} stroke="#f59e0b" strokeOpacity="0.4" strokeDasharray="2 3" />
        <text x="26" y={yFor(1100) + 3} fill="#fda4af" fontSize="8" textAnchor="end">1100</text>
        <text x="26" y={yFor(1000) + 3} fill="#6ee7b7" fontSize="8" textAnchor="end">1000</text>
        <text x="26" y={yFor(950) + 3} fill="#fcd34d" fontSize="8" textAnchor="end">950</text>

        <polygon points={areaPts} fill="url(#uhvCurtain)" />
        <polyline fill="none" stroke={overVolt ? '#fb7185' : '#38bdf8'} strokeWidth="2.4" points={linePts} />

        <text x="34" y="128" fill="#a8a29e" fontSize="8.5">首端 0km</text>
        <text x="147" y="128" fill="#a8a29e" fontSize="8.5" textAnchor="middle">中点 325km</text>
        <text x="264" y="128" fill="#a8a29e" fontSize="8.5" textAnchor="end">末端 650km</text>
      </svg>
    </div>
  );
};

/** 10. 经济调度：3 只玻璃连通器容器（水高即耗量微增率 λ） */
export const EDGlassContainersChart: React.FC<{ res: EDResult }> = ({ res }) => {
  // 微增率范围 160 ~ 310 元/MWh
  const yForLam = (lam: number) => 104 - ((Math.max(150, Math.min(315, lam)) - 150) / 165) * 84;
  const optY = yForLam(res.optimalLambda);
  const colors = ['#38bdf8', '#f59e0b', '#fb7185'];

  return (
    <div className="rounded-lg border border-amber-500/20 bg-black/35 p-2.5">
      <div className="mb-1 flex items-center justify-between text-[11px] text-amber-200/80">
        <span>等微增率连通器（水面高度 = λ 元/MWh）</span>
        <span className={`font-mono-num font-bold ${res.isOptimal ? 'text-emerald-400' : 'text-amber-300'}`}>
          多花 +{res.extraCost.toFixed(0)} 元/h
        </span>
      </div>
      <svg viewBox="0 0 280 126" className="w-full">
        {/* 最优等微增率水平参考虚线 */}
        <line x1="16" y1={optY} x2="264" y2={optY} stroke="#34d399" strokeWidth="1.2" strokeDasharray="4 3" />
        <text x="264" y={optY - 3} fill="#6ee7b7" fontSize="8" textAnchor="end">
          λ*={res.optimalLambda.toFixed(1)}
        </text>

        {ED_UNITS.map((u, i) => {
          const x = 26 + i * 86;
          const wy = yForLam(res.lambda[i]);
          const h = Math.max(4, 104 - wy);
          return (
            <g key={u.id}>
              {/* 玻璃容器外壳 */}
              <rect x={x} y="18" width="56" height="86" rx="4" fill="#ffffff08" stroke="#78716c" strokeWidth="1.4" />
              {/* 微增率液柱 */}
              <rect x={x + 2} y={wy} width="52" height={h} rx="2" fill={colors[i]} fillOpacity="0.58" />
              <line x1={x + 2} y1={wy} x2={x + 54} y2={wy} stroke={colors[i]} strokeWidth="2" />
              <text x={x + 28} y={wy - 4} fill="#f5f5f4" fontSize="9" textAnchor="middle" fontWeight="600">
                λ={res.lambda[i].toFixed(1)}
              </text>
              <text x={x + 28} y="96" fill="#fef3c7" fontSize="9.5" textAnchor="middle" fontWeight="700">
                {res.pMw[i].toFixed(0)} MW
              </text>
              <text x={x + 28} y="118" fill="#d6d3d1" fontSize="8.5" textAnchor="middle">
                {u.id} 机组
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
};

/** 11. 三相短路暂态波形示波器（A/B/C 三相电流 + 直流偏置中心线 + 铜标极限） */
export const ThreePhaseFaultWaveChart: React.FC<{ res: ThreePhaseFaultResult }> = ({ res }) => {
  const xFor = (tMs: number) => 28 + (tMs / 120) * 240;
  // 电流纵轴 -32 kA ~ +32 kA
  const yFor = (ka: number) => 66 - (Math.max(-32, Math.min(32, ka)) / 32) * 54;
  const poly = (fn: (s: ThreePhaseFaultResult['samples'][number]) => number) =>
    res.samples.map((s) => `${xFor(s.tMs).toFixed(1)},${yFor(fn(s)).toFixed(1)}`).join(' ');

  return (
    <div className="rounded-lg border border-amber-500/20 bg-black/35 p-2.5">
      <div className="mb-1 flex items-center justify-between text-[11px] text-amber-200/80">
        <span>三相短路暂态电流 (0~120 ms)</span>
        <span className={`font-mono-num font-bold ${res.isWorstCase ? 'text-rose-400' : 'text-amber-300'}`}>
          A相冲击 {res.iImpulseAKa.toFixed(1)} kA
        </span>
      </div>
      <svg viewBox="0 0 280 136" className="w-full">
        {/* 零轴与 ±26.8 kA 冲击铜标线 */}
        <line x1="28" y1="66" x2="268" y2="66" stroke="#57534e" strokeWidth="1" />
        <line x1="28" y1={yFor(26.8)} x2="268" y2={yFor(26.8)} stroke="#f59e0b" strokeDasharray="3 3" strokeOpacity="0.65" />
        <line x1="28" y1={yFor(-26.8)} x2="268" y2={yFor(-26.8)} stroke="#f59e0b" strokeDasharray="3 3" strokeOpacity="0.65" />
        <text x="25" y={yFor(26.8) + 3} fill="#fcd34d" fontSize="7.5" textAnchor="end">+26.8</text>
        <text x="25" y="69" fill="#a8a29e" fontSize="7.5" textAnchor="end">0</text>
        <text x="25" y={yFor(-26.8) + 3} fill="#fcd34d" fontSize="7.5" textAnchor="end">-26.8</text>

        {/* B/C 相细线 */}
        <polyline fill="none" stroke="#34d399" strokeWidth="1.2" strokeOpacity="0.55" points={poly((s) => s.ibKa)} />
        <polyline fill="none" stroke="#fb7185" strokeWidth="1.2" strokeOpacity="0.55" points={poly((s) => s.icKa)} />
        {/* A 相非周期直流分量虚线 */}
        <polyline fill="none" stroke="#fde047" strokeWidth="1.3" strokeDasharray="4 2" strokeOpacity="0.85" points={poly((s) => s.iDcAKa)} />
        {/* A 相主暂态电流 */}
        <polyline fill="none" stroke="#facc15" strokeWidth="2.1" points={poly((s) => s.iaKa)} />

        <text x="28" y="131" fill="#facc15" fontSize="8">■ A相(黄) + 虚线直流分量</text>
        <text x="154" y="131" fill="#34d399" fontSize="8">■ B相</text>
        <text x="192" y="131" fill="#fb7185" fontSize="8">■ C相</text>
      </svg>
    </div>
  );
};

/** 14. 电压稳定 P-V “鼻子”曲线记录仪 */
export const PVCurveChart: React.FC<{ res: PVStabilityResult }> = ({ res }) => {
  const maxP = Math.max(120, Math.ceil((res.nosePMw + 15) / 20) * 20);
  const xFor = (p: number) => 30 + (p / maxP) * 234;
  const yFor = (v: number) => 114 - (Math.max(0, Math.min(1.15, v)) / 1.15) * 96;

  const pts = res.curve.map((pt) => `${xFor(pt.pMw).toFixed(1)},${yFor(pt.vPu).toFixed(1)}`).join(' ');
  const curX = xFor(res.currentPMw);
  const curY = yFor(res.currentVPu);
  const noseX = xFor(res.nosePMw);
  const noseY = yFor(res.noseVPu);

  return (
    <div className="rounded-lg border border-amber-500/20 bg-black/35 p-2.5">
      <div className="mb-1 flex items-center justify-between text-[11px] text-amber-200/80">
        <span>110 kV 负荷母线 P–V 鼻子曲线</span>
        <span className={`font-mono-num font-bold ${res.collapsed ? 'text-rose-400' : 'text-emerald-400'}`}>
          鼻点 Pmax={res.nosePMw.toFixed(1)} MW
        </span>
      </div>
      <svg viewBox="0 0 280 132" className="w-full">
        <line x1="30" y1="114" x2="266" y2="114" stroke="#57534e" />
        <line x1="30" y1="14" x2="30" y2="114" stroke="#57534e" />

        {/* 崩溃下半支提示虚线 */}
        <line x1="30" y1={noseY} x2={noseX} y2={noseY} stroke="#f43f5e" strokeDasharray="3 3" strokeOpacity="0.55" />
        <line x1={noseX} y1={noseY} x2={noseX} y2="114" stroke="#f59e0b" strokeDasharray="3 3" strokeOpacity="0.55" />

        <polyline fill="none" stroke="#38bdf8" strokeWidth="2.3" points={pts} />

        {/* 理论鼻点标记 */}
        <circle cx={noseX} cy={noseY} r="4" fill="#f59e0b" />
        <text x={Math.min(256, noseX + 5)} y={noseY - 4} fill="#fcd34d" fontSize="8" textAnchor={noseX > 220 ? 'end' : 'start'}>
          鼻点({res.nosePMw.toFixed(0)}MW)
        </text>

        {/* 当前实时记录笔工作点 */}
        <circle
          cx={curX}
          cy={curY}
          r="5.5"
          fill={res.collapsed ? '#f43f5e' : '#34d399'}
          stroke="#fff"
          strokeWidth="1.5"
        />

        <text x="26" y={yFor(1.0) + 3} fill="#a8a29e" fontSize="8" textAnchor="end">1.0</text>
        <text x="26" y={yFor(0.5) + 3} fill="#a8a29e" fontSize="8" textAnchor="end">0.5</text>
        <text x="150" y="128" fill="#a8a29e" fontSize="8.5" textAnchor="middle">
          实得有功功率 P (MW) · 当前 {res.currentPMw.toFixed(1)} MW / V={res.currentVPu.toFixed(3)} p.u.
        </text>
      </svg>
    </div>
  );
};
