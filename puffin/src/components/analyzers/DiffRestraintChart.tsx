import React from 'react';
import { RCS978Settings, calcDiffThreshold } from '@/core/micro-protect/rcs978';

interface DiffRestraintChartProps {
  settings: RCS978Settings;
  workIrA: number;
  workIdA: number;
  harmonicBlocked: boolean;
  tripOutput: boolean;
}

/**
 * 变压器比率制动差动特性曲线（Id - Ir 图）
 */
export const DiffRestraintChart: React.FC<DiffRestraintChartProps> = ({
  settings,
  workIrA,
  workIdA,
  harmonicBlocked,
  tripOutput,
}) => {
  const W = 380;
  const H = 240;
  const padL = 44;
  const padR = 16;
  const padT = 18;
  const padB = 30;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;

  const maxIr = Math.max(8, workIrA * 1.25);
  const maxId = Math.max(settings.isdA * 1.25, workIdA * 1.2, 8);

  const xOf = (ir: number) => padL + (Math.min(maxIr, Math.max(0, ir)) / maxIr) * plotW;
  const yOf = (id: number) => padT + plotH - (Math.min(maxId, Math.max(0, id)) / maxId) * plotH;

  // 计算比率制动折线与差动速断线的交点 Ir_fast
  const irAtIsd =
    settings.slopeK1 > 0
      ? settings.irKneeA + (settings.isdA - settings.icdMinA) / settings.slopeK1
      : maxIr;
  const clampedIrFast = Math.min(maxIr, irAtIsd);
  const idAtMaxIr = Math.min(settings.isdA, calcDiffThreshold(maxIr, settings));

  // 动作区多边形路径
  const tripAreaPts = [
    `${xOf(0)},${yOf(maxId)}`,
    `${xOf(maxIr)},${yOf(maxId)}`,
    `${xOf(maxIr)},${yOf(idAtMaxIr)}`,
    ...(clampedIrFast < maxIr ? [`${xOf(clampedIrFast)},${yOf(settings.isdA)}`] : []),
    `${xOf(settings.irKneeA)},${yOf(settings.icdMinA)}`,
    `${xOf(0)},${yOf(settings.icdMinA)}`,
  ].join(' ');

  const curvePts = [
    `${xOf(0)},${yOf(settings.icdMinA)}`,
    `${xOf(settings.irKneeA)},${yOf(settings.icdMinA)}`,
    ...(clampedIrFast < maxIr
      ? [`${xOf(clampedIrFast)},${yOf(settings.isdA)}`, `${xOf(maxIr)},${yOf(settings.isdA)}`]
      : [`${xOf(maxIr)},${yOf(idAtMaxIr)}`]),
  ].join(' ');

  return (
    <div className="rounded-md border border-slate-300 bg-white p-2.5 shadow-xs">
      <div className="mb-1 flex items-center justify-between text-xs">
        <span className="font-bold text-slate-800">变压器比率制动差动特性图 (Id - Ir)</span>
        <span className="font-mono-num text-[11px] text-slate-600">
          Ir={workIrA.toFixed(2)}A, Id={workIdA.toFixed(2)}A
        </span>
      </div>

      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto select-none">
        {/* 网格 */}
        {[0, 0.25, 0.5, 0.75, 1].map((r) => {
          const valY = maxId * r;
          const y = yOf(valY);
          return (
            <g key={r}>
              <line x1={padL} y1={y} x2={padL + plotW} y2={y} stroke="#e2e8f0" strokeWidth="1" />
              <text x={padL - 6} y={y + 3} textAnchor="end" fontSize="9.5" fill="#64748b" className="font-mono-num">
                {valY.toFixed(1)}
              </text>
            </g>
          );
        })}

        {/* 动作区阴影 */}
        <polygon points={tripAreaPts} fill="rgba(239,68,68,0.10)" />
        <text x={padL + 16} y={padT + 20} fontSize="10.5" fontWeight="700" fill="#dc2626">
          动作区（跳闸）
        </text>
        <text x={padL + plotW - 14} y={padT + plotH - 12} textAnchor="end" fontSize="10.5" fontWeight="700" fill="#64748b">
          制动区（可靠不误动）
        </text>

        {/* 差动速断水平虚线 */}
        <line
          x1={padL}
          y1={yOf(settings.isdA)}
          x2={padL + plotW}
          y2={yOf(settings.isdA)}
          stroke="#b91c1c"
          strokeWidth="1.2"
          strokeDasharray="4 3"
        />
        <text x={padL + plotW - 4} y={yOf(settings.isdA) - 4} textAnchor="end" fontSize="9.5" fill="#b91c1c" fontWeight="600">
          差动速断 Isd={settings.isdA}A
        </text>

        {/* 比率制动折线 */}
        <polyline points={curvePts} fill="none" stroke="#dc2626" strokeWidth="2.4" />

        {/* 坐标轴 */}
        <line x1={padL} y1={padT} x2={padL} y2={padT + plotH} stroke="#334155" strokeWidth="1.5" />
        <line x1={padL} y1={padT + plotH} x2={padL + plotW} y2={padT + plotH} stroke="#334155" strokeWidth="1.5" />
        <text x={padL + plotW / 2} y={H - 6} textAnchor="middle" fontSize="10" fill="#334155" fontWeight="600">
          制动电流 Ir (A)
        </text>
        <text x="10" y={padT - 5} fontSize="10" fill="#334155" fontWeight="600">
          差流 Id (A)
        </text>

        {/* 实时工作点 */}
        <circle
          cx={xOf(workIrA)}
          cy={yOf(workIdA)}
          r="6"
          fill={harmonicBlocked ? '#f59e0b' : tripOutput ? '#dc2626' : '#0284c7'}
          stroke="#fff"
          strokeWidth="2"
        />
        <text
          x={Math.min(padL + plotW - 76, xOf(workIrA) + 9)}
          y={Math.max(padT + 14, yOf(workIdA) - 6)}
          fontSize="10"
          fontWeight="700"
          fill={harmonicBlocked ? '#b45309' : tripOutput ? '#b91c1c' : '#0369a1'}
        >
          {harmonicBlocked ? '谐波闭锁' : tripOutput ? '差动动作点' : '当前工作点'}
        </text>
      </svg>
    </div>
  );
};
