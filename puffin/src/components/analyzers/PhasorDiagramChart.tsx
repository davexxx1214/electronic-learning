import React from 'react';
import { DirectionalProtectionState } from '@/core/power/networkSolver';

interface PhasorDiagramChartProps {
  protection: DirectionalProtectionState;
  senAngleDeg: number;
}

/**
 * 90° 接线功率方向元件相量图与动作区扇形分析图
 */
export const PhasorDiagramChart: React.FC<PhasorDiagramChartProps> = ({
  protection,
  senAngleDeg,
}) => {
  const S = 250;
  const cx = S / 2;
  const cy = S / 2;
  const R = 82;

  // 以 90° 接线参考电压 Ubc 为水平 0° 基准绘制动作区（最大灵敏角 φ_max = 90 + senAngleDeg）
  const maxSens = 90 + senAngleDeg; // 如 +45°
  const startDeg = maxSens - 85;
  const endDeg = maxSens + 85;

  const pt = (deg: number, r = R) => {
    const rad = (deg * Math.PI) / 180;
    return { x: cx + r * Math.cos(rad), y: cy - r * Math.sin(rad) };
  };

  const pStart = pt(startDeg);
  const pEnd = pt(endDeg);
  const sectorPath = `M ${cx} ${cy} L ${pStart.x.toFixed(1)} ${pStart.y.toFixed(1)} A ${R} ${R} 0 0 0 ${pEnd.x.toFixed(1)} ${pEnd.y.toFixed(1)} Z`;

  const pMax = pt(maxSens, R);
  const pUbc = pt(0, R * 0.92);
  const pCur = pt(protection.measuredAngleDeg, R * 0.85);

  return (
    <div className="rounded-md border border-slate-300 bg-white p-2.5 shadow-xs">
      <div className="mb-1 flex items-center justify-between text-xs">
        <span className="font-bold text-slate-800">{protection.name} · 90°接线方向相量图</span>
        <span
          className={`rounded px-1.5 py-0.5 text-[10px] font-bold ${
            protection.isForward ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-700'
          }`}
        >
          {protection.isForward ? '正方向动作区' : '反方向闭锁区'}
        </span>
      </div>

      <svg viewBox={`0 0 ${S} ${S}`} className="mx-auto w-full max-w-[240px] select-none">
        <circle cx={cx} cy={cy} r={R} fill="#fef2f2" stroke="#cbd5e1" strokeWidth="1.2" />
        {/* 正方向绿色动作区 */}
        <path d={sectorPath} fill="rgba(16,185,129,0.22)" stroke="#059669" strokeWidth="1.3" />
        {/* 十字参考线 */}
        <line x1={cx - R - 10} y1={cy} x2={cx + R + 10} y2={cy} stroke="#94a3b8" strokeWidth="1" strokeDasharray="3 3" />
        <line x1={cx} y1={cy - R - 10} x2={cx} y2={cy + R + 10} stroke="#94a3b8" strokeWidth="1" strokeDasharray="3 3" />

        {/* 最大灵敏线 */}
        <line x1={cx} y1={cy} x2={pMax.x} y2={pMax.y} stroke="#059669" strokeWidth="1.2" strokeDasharray="4 2" />
        <text x={pMax.x + 3} y={pMax.y - 3} fontSize="9" fill="#047857" fontWeight="600">
          最大灵敏线
        </text>

        {/* 参考线电压 Ubc */}
        <line x1={cx} y1={cy} x2={pUbc.x} y2={pUbc.y} stroke="#0284c7" strokeWidth="2.4" />
        <circle cx={pUbc.x} cy={pUbc.y} r="3.5" fill="#0284c7" />
        <text x={pUbc.x - 4} y={pUbc.y + 14} textAnchor="end" fontSize="10" fontWeight="700" fill="#0284c7">
          Ubc (0°)
        </text>

        {/* 测量电流 Ia */}
        <line
          x1={cx}
          y1={cy}
          x2={pCur.x}
          y2={pCur.y}
          stroke={protection.isForward ? '#16a34a' : '#dc2626'}
          strokeWidth="2.6"
        />
        <circle cx={pCur.x} cy={pCur.y} r="4.5" fill={protection.isForward ? '#16a34a' : '#dc2626'} stroke="#fff" strokeWidth="1.2" />
        <text
          x={Math.min(S - 46, Math.max(46, pCur.x + (pCur.x >= cx ? 6 : -6)))}
          y={Math.min(S - 10, Math.max(16, pCur.y + (pCur.y >= cy ? 14 : -8)))}
          textAnchor="middle"
          fontSize="10"
          fontWeight="700"
          fill={protection.isForward ? '#15803d' : '#b91c1c'}
          className="font-mono-num"
        >
          I ({protection.measuredAngleDeg}°)
        </text>
      </svg>
    </div>
  );
};
