import React from 'react';
import {
  ReactiveCompResult,
  ShortCircuitAnalysis,
  TransientStabilityResult,
} from '@/core/powerAnalysis';

/**
 * 1. 动态矢量功率三角形（P / Q / -Qc / S）
 */
export const PowerTriangleChart: React.FC<{ data: ReactiveCompResult }> = ({ data }) => {
  const W = 320;
  const H = 165;
  const ox = 36;
  const oy = 136;
  const scale = 2.15;

  const px = ox + Math.min(220, data.pMw * scale);
  const qBeforeY = oy - Math.min(115, data.qLoadMvar * scale);
  const qAfterY = oy - Math.max(-25, Math.min(115, data.qNetMvar * scale));

  return (
    <div className="rounded-lg border border-amber-500/20 bg-black/35 p-2.5">
      <div className="mb-1 flex items-center justify-between text-[11px]">
        <span className="font-semibold text-amber-200">功率三角形 (P - Q - S)</span>
        <span className="font-mono-num text-emerald-300">
          cosφ: {data.pfBefore.toFixed(2)} → <strong>{data.pfAfter.toFixed(3)}</strong>
        </span>
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto select-none">
        {/* 补偿前虚线三角形 */}
        <line x1={ox} y1={oy} x2={px} y2={qBeforeY} stroke="#78716c" strokeWidth={1.6} strokeDasharray="4 3" />
        <line x1={px} y1={oy} x2={px} y2={qBeforeY} stroke="#78716c" strokeWidth={1.4} strokeDasharray="3 3" />

        {/* 有功底边 P */}
        <line x1={ox} y1={oy} x2={px} y2={oy} stroke="#f59e0b" strokeWidth={2.5} />
        <text x={(ox + px) / 2} y={oy + 14} textAnchor="middle" fontSize={10} fill="#fcd34d" className="font-mono-num">
          有功 P = {data.pMw} MW
        </text>

        {/* 净无功边 Q_net */}
        <line x1={px} y1={oy} x2={px} y2={qAfterY} stroke="#38bdf8" strokeWidth={2.4} />
        <text x={px + 6} y={(oy + qAfterY) / 2 + 3} fontSize={9.5} fill="#7dd3fc" className="font-mono-num">
          Q净={data.qNetMvar}
        </text>

        {/* 电容补偿向量箭头 */}
        {data.qCapMvar > 0.5 && (
          <g>
            <line x1={px - 6} y1={qBeforeY} x2={px - 6} y2={qAfterY} stroke="#34d399" strokeWidth={2.2} />
            <text x={px - 10} y={(qBeforeY + qAfterY) / 2 + 3} textAnchor="end" fontSize={9} fill="#6ee7b7">
              -Qc ({data.qCapMvar})
            </text>
          </g>
        )}

        {/* 补偿后视在功率 S */}
        <line x1={ox} y1={oy} x2={px} y2={qAfterY} stroke="#34d399" strokeWidth={2.5} />
        <text x={(ox + px) / 2 - 12} y={(oy + qAfterY) / 2 - 6} fontSize={10} fontWeight={700} fill="#6ee7b7" className="font-mono-num">
          S={data.sAfterMva} MVA
        </text>
      </svg>
    </div>
  );
};

/**
 * 2. 实时 50.00 Hz 频率示波器
 */
export const FrequencyScopeChart: React.FC<{ history: number[]; currentHz: number }> = ({
  history,
  currentHz,
}) => {
  const W = 320;
  const H = 135;
  const padL = 34;
  const padR = 10;
  const padT = 12;
  const padB = 18;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;

  const minF = 48.8;
  const maxF = 51.2;
  const yOf = (f: number) =>
    padT + plotH - ((Math.min(maxF, Math.max(minF, f)) - minF) / (maxF - minF)) * plotH;

  const pts = history
    .map((f, i) => {
      const x = padL + (i / Math.max(1, history.length - 1)) * plotW;
      return `${x.toFixed(1)},${yOf(f).toFixed(1)}`;
    })
    .join(' ');

  const dev = Math.abs(currentHz - 50);
  const strokeColor = dev <= 0.15 ? '#34d399' : dev <= 0.45 ? '#f59e0b' : '#f87171';

  return (
    <div className="rounded-lg border border-amber-500/20 bg-black/45 p-2.5">
      <div className="mb-1 flex items-center justify-between text-[11px]">
        <span className="font-semibold text-amber-200">电网实时频率示波器</span>
        <span className="font-mono-num text-sm font-bold" style={{ color: strokeColor }}>
          {currentHz.toFixed(2)} Hz
        </span>
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto select-none">
        {/* 49.8 ~ 50.2 Hz 绿安全带 */}
        <rect
          x={padL}
          y={yOf(50.2)}
          width={plotW}
          height={yOf(49.8) - yOf(50.2)}
          fill="rgba(16, 185, 129, 0.14)"
        />
        {[51.0, 50.5, 50.0, 49.5, 49.0].map((f) => (
          <g key={f}>
            <line
              x1={padL}
              y1={yOf(f)}
              x2={padL + plotW}
              y2={yOf(f)}
              stroke={f === 50 ? 'rgba(250, 204, 21, 0.5)' : 'rgba(255,255,255,0.08)'}
              strokeDasharray={f === 50 ? '4 3' : undefined}
            />
            <text x={padL - 4} y={yOf(f) + 3} textAnchor="end" fontSize={8.5} fill="#a8a29e" className="font-mono-num">
              {f.toFixed(1)}
            </text>
          </g>
        ))}
        <polyline points={pts} fill="none" stroke={strokeColor} strokeWidth={2.2} />
      </svg>
    </div>
  );
};

/**
 * 3. 对称分量与三相短路相量对比图
 */
export const SymmetricalPhasorChart: React.FC<{ data: ShortCircuitAnalysis }> = ({ data }) => {
  const maxI = Math.max(1.5, data.maxFaultCurrentKa);
  const drawCircle = (
    title: string,
    items: { label: string; mag: number; deg: number; color: string }[]
  ) => {
    const cx = 75;
    const cy = 72;
    const R = 50;
    return (
      <div className="rounded border border-white/10 bg-black/30 p-1.5 text-center">
        <div className="text-[10.5px] font-semibold text-stone-300 mb-0.5">{title}</div>
        <svg viewBox="0 0 150 144" className="w-full h-auto select-none">
          <circle cx={cx} cy={cy} r={R} fill="none" stroke="rgba(255,255,255,0.12)" strokeDasharray="3 3" />
          <line x1={cx - R} y1={cy} x2={cx + R} y2={cy} stroke="rgba(255,255,255,0.1)" />
          <line x1={cx} y1={cy - R} x2={cx} y2={cy + R} stroke="rgba(255,255,255,0.1)" />
          {items.map((it) => {
            if (it.mag < 0.05) return null;
            const len = (Math.min(maxI, it.mag) / maxI) * (R - 4);
            const rad = (it.deg * Math.PI) / 180;
            const x2 = cx + len * Math.cos(rad);
            const y2 = cy - len * Math.sin(rad);
            return (
              <g key={it.label}>
                <line x1={cx} y1={cy} x2={x2} y2={y2} stroke={it.color} strokeWidth={2.2} />
                <circle cx={x2} cy={y2} r={2.8} fill={it.color} />
                <text x={x2 + (x2 >= cx ? 5 : -5)} y={y2 + (y2 >= cy ? 9 : -4)} textAnchor={x2 >= cx ? 'start' : 'end'} fontSize={8.5} fontWeight={700} fill={it.color}>
                  {it.label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    );
  };

  return (
    <div className="grid grid-cols-2 gap-2">
      {drawCircle('三相故障电流 (kA)', [
        { label: `Ia ${data.iaKa.mag}`, ...data.iaKa, color: '#facc15' },
        { label: `Ib ${data.ibKa.mag}`, ...data.ibKa, color: '#34d399' },
        { label: `Ic ${data.icKa.mag}`, ...data.icKa, color: '#f87171' },
      ])}
      {drawCircle('正 / 负 / 零序分量', [
        { label: `I1 ${data.i1Ka.mag}`, ...data.i1Ka, color: '#38bdf8' },
        { label: `I2 ${data.i2Ka.mag}`, ...data.i2Ka, color: '#fb923c' },
        { label: `I0 ${data.i0Ka.mag}`, ...data.i0Ka, color: '#e879f9' },
      ])}
    </div>
  );
};

/**
 * 4. 暂态功角稳定双图：P-δ 等面积定则图 + δ(t) 摇摆曲线
 */
export const EqualAreaSwingChart: React.FC<{ data: TransientStabilityResult; pmPu: number }> = ({
  data,
  pmPu,
}) => {
  const W = 320;
  const H1 = 132;
  const padL = 30;
  const padR = 10;
  const padT = 12;
  const padB = 20;
  const plotW = W - padL - padR;
  const plotH = H1 - padT - padB;

  const xDeg = (deg: number) => padL + (Math.min(180, Math.max(0, deg)) / 180) * plotW;
  const yP = (p: number) => padT + plotH - (Math.min(2.3, Math.max(0, p)) / 2.3) * plotH;

  const sinCurve = (pMax: number) =>
    Array.from({ length: 46 }, (_, i) => {
      const deg = i * 4;
      return `${xDeg(deg).toFixed(1)},${yP(pMax * Math.sin((deg * Math.PI) / 180)).toFixed(1)}`;
    }).join(' ');

  // 构造加速面积多边形 (δ0 → δc)
  const d0 = data.delta0Deg;
  const dc = Math.min(175, data.deltaClearDeg);
  const dLimit = 180 - (Math.asin(Math.min(0.98, pmPu / data.pMaxPost)) * 180) / Math.PI;

  const accPts: string[] = [`${xDeg(d0)},${yP(pmPu)}`, `${xDeg(dc)},${yP(pmPu)}`];
  for (let d = dc; d >= d0; d -= 3) {
    accPts.push(`${xDeg(d)},${yP(data.pMaxFault * Math.sin((d * Math.PI) / 180))}`);
  }

  const decPts: string[] = [];
  if (dc < dLimit) {
    decPts.push(`${xDeg(dc)},${yP(pmPu)}`, `${xDeg(dLimit)},${yP(pmPu)}`);
    for (let d = dLimit; d >= dc; d -= 3) {
      decPts.push(`${xDeg(d)},${yP(data.pMaxPost * Math.sin((d * Math.PI) / 180))}`);
    }
  }

  // 下图：δ(t) 功角摇摆轨迹
  const H2 = 108;
  const pH2 = H2 - padT - padB;
  const xT = (t: number) => padL + (Math.min(2.2, t) / 2.2) * plotW;
  const yDeg = (deg: number) => padT + pH2 - (Math.min(210, Math.max(0, deg)) / 210) * pH2;
  const swingPts = data.samples.map((s) => `${xT(s.t).toFixed(1)},${yDeg(s.deltaDeg).toFixed(1)}`).join(' ');

  return (
    <div className="space-y-2">
      {/* 上图：等面积定则 */}
      <div className="rounded-lg border border-amber-500/20 bg-black/40 p-2">
        <div className="mb-1 flex items-center justify-between text-[10.5px]">
          <span className="font-semibold text-amber-200">等面积定则 P(δ) 特性曲线</span>
          <span className="font-mono-num text-stone-300">
            A加={data.accelArea.toFixed(2)} | A减max={data.maxDecelArea.toFixed(2)}
          </span>
        </div>
        <svg viewBox={`0 0 ${W} ${H1}`} className="w-full h-auto select-none">
          {/* 加速区与最大减速区填充 */}
          <polygon points={accPts.join(' ')} fill="rgba(239,68,68,0.38)" />
          {decPts.length > 2 && <polygon points={decPts.join(' ')} fill="rgba(16,185,129,0.32)" />}

          {/* 三条正弦曲线 */}
          <polyline points={sinCurve(data.pMaxPre)} fill="none" stroke="#60a5fa" strokeWidth={1.3} strokeDasharray="3 3" />
          <polyline points={sinCurve(data.pMaxFault)} fill="none" stroke="#f87171" strokeWidth={1.8} />
          <polyline points={sinCurve(data.pMaxPost)} fill="none" stroke="#34d399" strokeWidth={1.8} />

          {/* 机械功率水平线 Pm */}
          <line x1={padL} y1={yP(pmPu)} x2={padL + plotW} y2={yP(pmPu)} stroke="#facc15" strokeWidth={1.6} />
          <text x={padL + 3} y={yP(pmPu) - 3} fontSize={8.5} fill="#fde047">Pm={pmPu.toFixed(2)}</text>

          {/* 切除角竖线 δc */}
          <line x1={xDeg(dc)} y1={padT} x2={xDeg(dc)} y2={padT + plotH} stroke="#f59e0b" strokeDasharray="3 2" />
          <text x={xDeg(dc) + 3} y={padT + 10} fontSize={8.5} fill="#fcd34d">δc={dc.toFixed(0)}°</text>

          <line x1={padL} y1={padT + plotH} x2={padL + plotW} y2={padT + plotH} stroke="#78716c" />
          <text x={xDeg(90)} y={H1 - 4} textAnchor="middle" fontSize={8.5} fill="#a8a29e">90°</text>
          <text x={xDeg(180)} y={H1 - 4} textAnchor="end" fontSize={8.5} fill="#a8a29e">180°</text>
        </svg>
      </div>

      {/* 下图：RK4 功角摇摆轨迹 δ(t) */}
      <div className="rounded-lg border border-amber-500/20 bg-black/40 p-2">
        <div className="mb-1 flex items-center justify-between text-[10.5px]">
          <span className="font-semibold text-amber-200">转子功角摇摆轨迹 δ(t)</span>
          <span className={`font-bold ${data.stable ? 'text-emerald-400' : 'text-rose-400'}`}>
            {data.stable ? `✓ 同步稳定 (δmax=${data.deltaMaxDeg}°)` : '✕ 失步解列!'}
          </span>
        </div>
        <svg viewBox={`0 0 ${W} ${H2}`} className="w-full h-auto select-none">
          <line x1={padL} y1={yDeg(180)} x2={padL + plotW} y2={yDeg(180)} stroke="rgba(248,113,113,0.4)" strokeDasharray="4 3" />
          <text x={padL - 3} y={yDeg(180) + 3} textAnchor="end" fontSize={8} fill="#fca5a5">180°</text>
          <text x={padL - 3} y={yDeg(90) + 3} textAnchor="end" fontSize={8} fill="#a8a29e">90°</text>
          <line x1={padL} y1={padT + pH2} x2={padL + plotW} y2={padT + pH2} stroke="#78716c" />
          <polyline
            points={swingPts}
            fill="none"
            stroke={data.stable ? '#34d399' : '#f87171'}
            strokeWidth={2.2}
          />
          <text x={padL + plotW} y={H2 - 4} textAnchor="end" fontSize={8} fill="#a8a29e">t = 2.2s</text>
        </svg>
      </div>
    </div>
  );
};
