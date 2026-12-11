import React from 'react';
import {
  DiffElementResult,
  RCS915Settings,
  calcBusDiffThreshold,
} from '@/core/micro-protect/rcs915';

interface BusDiffRestraintChartProps {
  settings: RCS915Settings;
  bigDiff: DiffElementResult;
  bus1Diff: DiffElementResult;
  bus2Diff: DiffElementResult;
  blocked: boolean;
}

/**
 * RCS-915AB 母线保护大差/小差比率制动特性图（严格对应说明书图 3.2）
 * 横轴 Ir = Σ|Ij|，纵轴 Id = |ΣIj|，动作区为 max(IHcd, K*Ir) 与物理界线 Id = Ir 之间的楔形区
 */
export const BusDiffRestraintChart: React.FC<BusDiffRestraintChartProps> = ({
  settings,
  bigDiff,
  bus1Diff,
  bus2Diff,
  blocked,
}) => {
  const W = 400;
  const H = 250;
  const padL = 44;
  const padR = 16;
  const padT = 18;
  const padB = 30;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;

  const peakVal = Math.max(
    8,
    bigDiff.irA * 1.2,
    bus1Diff.irA * 1.2,
    bus2Diff.irA * 1.2,
    bigDiff.idA * 1.2
  );
  const maxAxis = Math.ceil(peakVal);

  const xOf = (ir: number) => padL + (Math.min(maxAxis, Math.max(0, ir)) / maxAxis) * plotW;
  const yOf = (id: number) => padT + plotH - (Math.min(maxAxis, Math.max(0, id)) / maxAxis) * plotH;

  const kCur = bigDiff.kUsed;
  const kneeIr = kCur > 0 ? settings.iHcdA / kCur : maxAxis;
  const clampedKnee = Math.min(maxAxis, kneeIr);
  const idAtMax = calcBusDiffThreshold(maxAxis, settings.iHcdA, kCur);

  // 物理有效动作楔形区（受 Id <= Ir 限制）
  const tripPolygon = [
    `${xOf(settings.iHcdA)},${yOf(settings.iHcdA)}`,
    `${xOf(maxAxis)},${yOf(maxAxis)}`,
    `${xOf(maxAxis)},${yOf(idAtMax)}`,
    `${xOf(clampedKnee)},${yOf(settings.iHcdA)}`,
  ].join(' ');

  const curvePts = [
    `${xOf(0)},${yOf(settings.iHcdA)}`,
    `${xOf(clampedKnee)},${yOf(settings.iHcdA)}`,
    `${xOf(maxAxis)},${yOf(idAtMax)}`,
  ].join(' ');

  // 如果当前处于分列运行（K=KL），同时画出 KH 参考虚线方便对比
  const showKhRef = Math.abs(kCur - settings.kHigh) > 0.005;
  const khKnee = Math.min(maxAxis, settings.iHcdA / settings.kHigh);
  const khCurvePts = [
    `${xOf(0)},${yOf(settings.iHcdA)}`,
    `${xOf(khKnee)},${yOf(settings.iHcdA)}`,
    `${xOf(maxAxis)},${yOf(calcBusDiffThreshold(maxAxis, settings.iHcdA, settings.kHigh))}`,
  ].join(' ');

  return (
    <div className="rounded-md border border-slate-300 bg-white p-2.5 shadow-xs">
      <div className="mb-1 flex flex-wrap items-center justify-between gap-1 text-xs">
        <span className="font-bold text-slate-800">母差比率制动特性图 (说明书图 3.2 · Id - Ir)</span>
        <span className="font-mono-num text-[10.5px] text-slate-600">
          K={kCur.toFixed(2)} | 大差 {bigDiff.idA.toFixed(1)}/{bigDiff.irA.toFixed(1)}A
        </span>
      </div>

      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto select-none">
        {/* 背景网格 */}
        {[0, 0.25, 0.5, 0.75, 1].map((r) => {
          const val = maxAxis * r;
          const y = yOf(val);
          const x = xOf(val);
          return (
            <g key={r}>
              <line x1={padL} y1={y} x2={padL + plotW} y2={y} stroke="#e2e8f0" strokeWidth="1" />
              <line x1={x} y1={padT} x2={x} y2={padT + plotH} stroke="#f1f5f9" strokeWidth="1" />
              <text x={padL - 5} y={y + 3} textAnchor="end" fontSize="9" fill="#64748b" className="font-mono-num">
                {val.toFixed(1)}
              </text>
              {r > 0 && (
                <text x={x} y={padT + plotH + 12} textAnchor="middle" fontSize="9" fill="#64748b" className="font-mono-num">
                  {val.toFixed(1)}
                </text>
              )}
            </g>
          );
        })}

        {/* 物理边界线 Id = Ir（所有相量和恒满足 Id <= Ir） */}
        <line
          x1={xOf(0)}
          y1={yOf(0)}
          x2={xOf(maxAxis)}
          y2={yOf(maxAxis)}
          stroke="#94a3b8"
          strokeWidth="1.2"
          strokeDasharray="4 3"
        />
        <text x={xOf(maxAxis * 0.42)} y={yOf(maxAxis * 0.52)} fontSize="9" fill="#64748b" transform={`rotate(-32 ${xOf(maxAxis * 0.42)} ${yOf(maxAxis * 0.52)})`}>
          物理上限 Id = Ir (纯区内故障线)
        </text>

        {/* 动作楔形区阴影 */}
        <polygon points={tripPolygon} fill="rgba(225, 29, 72, 0.13)" />
        <text x={xOf(maxAxis * 0.68)} y={yOf(maxAxis * 0.78)} textAnchor="middle" fontSize="10" fontWeight="700" fill="#be123c">
          母差动作区
        </text>
        <text x={padL + plotW - 10} y={padT + plotH - 10} textAnchor="end" fontSize="10" fontWeight="700" fill="#64748b">
          制动区 (区外不误动)
        </text>

        {/* KH 参考虚线（分列运行时展示对比） */}
        {showKhRef && (
          <polyline
            points={khCurvePts}
            fill="none"
            stroke="#f59e0b"
            strokeWidth="1.4"
            strokeDasharray="4 3"
          />
        )}

        {/* 当前比率制动折线 */}
        <polyline points={curvePts} fill="none" stroke="#e11d48" strokeWidth="2.4" />
        <text x={padL + 6} y={yOf(settings.iHcdA) - 4} fontSize="9" fontWeight="700" fill="#be123c">
          IHcd={settings.iHcdA}A
        </text>

        {/* 坐标轴 */}
        <line x1={padL} y1={padT} x2={padL} y2={padT + plotH} stroke="#334155" strokeWidth="1.5" />
        <line x1={padL} y1={padT + plotH} x2={padL + plotW} y2={padT + plotH} stroke="#334155" strokeWidth="1.5" />
        <text x={padL + plotW / 2} y={H - 4} textAnchor="middle" fontSize="9.5" fill="#334155" fontWeight="700">
          制动电流 Ir = Σ|Ij| (A)
        </text>
        <text x="8" y={padT - 5} fontSize="9.5" fill="#334155" fontWeight="700">
          差流 Id (A)
        </text>

        {/* I 母小差点（琥珀色） */}
        <circle
          cx={xOf(bus1Diff.irA)}
          cy={yOf(bus1Diff.idA)}
          r="5"
          fill="#f59e0b"
          stroke="#fff"
          strokeWidth="1.6"
        />
        {/* II 母小差点（青色） */}
        <circle
          cx={xOf(bus2Diff.irA)}
          cy={yOf(bus2Diff.idA)}
          r="5"
          fill="#0d9488"
          stroke="#fff"
          strokeWidth="1.6"
        />
        {/* 大差工作点（主点：红或蓝） */}
        <circle
          cx={xOf(bigDiff.irA)}
          cy={yOf(bigDiff.idA)}
          r="6.5"
          fill={blocked ? '#d97706' : bigDiff.act ? '#e11d48' : '#2563eb'}
          stroke="#fff"
          strokeWidth="2"
        />
      </svg>

      {/* 三点图例 */}
      <div className="mt-1 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-1 text-[10px] font-mono-num">
        <span className="inline-flex items-center gap-1 font-semibold text-rose-700">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-600" />
          大差 ({bigDiff.idA.toFixed(1)}/{bigDiff.irA.toFixed(1)}A)
        </span>
        <span className="inline-flex items-center gap-1 font-semibold text-amber-700">
          <span className="h-2.5 w-2.5 rounded-full bg-amber-500" />
          I母小差 ({bus1Diff.idA.toFixed(1)}/{bus1Diff.irA.toFixed(1)}A)
        </span>
        <span className="inline-flex items-center gap-1 font-semibold text-teal-700">
          <span className="h-2.5 w-2.5 rounded-full bg-teal-600" />
          II母小差 ({bus2Diff.idA.toFixed(1)}/{bus2Diff.irA.toFixed(1)}A)
        </span>
      </div>
    </div>
  );
};
