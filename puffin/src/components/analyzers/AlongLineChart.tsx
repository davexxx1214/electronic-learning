import React, { useMemo } from 'react';
import { LineSystemParams, computeAlongLineCurve } from '@/core/power/faultSolver';
import { ThreeStageSettings } from '@/core/relay/threeStageProtection';

interface AlongLineChartProps {
  params: LineSystemParams;
  settings: ThreeStageSettings;
  faultLocationRatio: number;
  faultActive: boolean;
  currentMaxA: number;
}

/**
 * 三段式电流保护沿线短路电流分布与整定配合分析图（纯 SVG）
 */
export const AlongLineChart: React.FC<AlongLineChartProps> = ({
  params,
  settings,
  faultLocationRatio,
  faultActive,
  currentMaxA,
}) => {
  const curve = useMemo(() => computeAlongLineCurve(params, 40), [params]);

  const W = 540;
  const H = 260;
  const padL = 54;
  const padR = 20;
  const padT = 22;
  const padB = 34;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;

  const maxKm = params.lineLengthKm * 1.3;
  const maxI = useMemo(() => {
    const peak = Math.max(
      curve[0]?.ik3MaxA ?? 4000,
      settings.stage1CurrentPrimaryA * 1.15,
      currentMaxA * 1.1
    );
    return Math.ceil(peak / 1000) * 1000;
  }, [curve, settings.stage1CurrentPrimaryA, currentMaxA]);

  const xOfKm = (km: number) => padL + (Math.min(maxKm, Math.max(0, km)) / maxKm) * plotW;
  const yOfI = (amp: number) => padT + plotH - (Math.min(maxI, Math.max(0, amp)) / maxI) * plotH;

  const pathMax3 = curve
    .map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${xOfKm(p.distanceKm).toFixed(1)} ${yOfI(p.ik3MaxA).toFixed(1)}`)
    .join(' ');
  const pathMin2 = curve
    .map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${xOfKm(p.distanceKm).toFixed(1)} ${yOfI(p.ik2MinA).toFixed(1)}`)
    .join(' ');

  const busBX = xOfKm(params.lineLengthKm);
  const faultX = xOfKm(faultLocationRatio * params.lineLengthKm);

  return (
    <div className="flex flex-col rounded border border-slate-300 bg-white p-2.5 shadow-xs">
      <div className="mb-1.5 flex items-center justify-between text-xs">
        <span className="font-semibold text-slate-800">沿线短路电流分布与三段式整定配合图</span>
        <div className="flex items-center gap-3 text-[11px]">
          <span className="text-rose-600">━━ Ik.max(3)</span>
          <span className="text-sky-600">━━ Ik.min(2)</span>
        </div>
      </div>

      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto select-none">
        {/* 区外阴影背景（母线 B 之后） */}
        <rect
          x={busBX}
          y={padT}
          width={padL + plotW - busBX}
          height={plotH}
          fill="#f1f5f9"
        />
        <text x={busBX + 6} y={padT + 14} fontSize="10" fill="#64748b">
          下级线路（区外）
        </text>

        {/* 水平网格与电流刻度 */}
        {[0, 0.25, 0.5, 0.75, 1].map((r) => {
          const val = Math.round(maxI * r);
          const y = yOfI(val);
          return (
            <g key={r}>
              <line x1={padL} y1={y} x2={padL + plotW} y2={y} stroke="#e2e8f0" strokeWidth="1" />
              <text x={padL - 6} y={y + 3} textAnchor="end" fontSize="10" fill="#475569" className="font-mono-num">
                {val}
              </text>
            </g>
          );
        })}

        {/* 坐标轴 */}
        <line x1={padL} y1={padT} x2={padL} y2={padT + plotH} stroke="#334155" strokeWidth="1.5" />
        <line x1={padL} y1={padT + plotH} x2={padL + plotW} y2={padT + plotH} stroke="#334155" strokeWidth="1.5" />

        {/* 母线 B 竖线 */}
        <line x1={busBX} y1={padT} x2={busBX} y2={padT + plotH} stroke="#334155" strokeWidth="1.2" strokeDasharray="4 3" />
        <text x={padL} y={H - 8} textAnchor="middle" fontSize="10" fill="#0f172a" fontWeight="600">
          母线A (0km)
        </text>
        <text x={busBX} y={H - 8} textAnchor="middle" fontSize="10" fill="#0f172a" fontWeight="600">
          母线B ({params.lineLengthKm}km)
        </text>
        <text x={padL + plotW} y={H - 8} textAnchor="end" fontSize="10" fill="#64748b">
          {maxKm.toFixed(0)}km
        </text>
        <text x={14} y={padT - 6} fontSize="10" fill="#475569">
          一次电流 (A)
        </text>

        {/* 三段整定值水平线 */}
        {settings.stage1Enabled && (
          <g>
            <line
              x1={padL}
              y1={yOfI(settings.stage1CurrentPrimaryA)}
              x2={busBX}
              y2={yOfI(settings.stage1CurrentPrimaryA)}
              stroke="#dc2626"
              strokeWidth="1.5"
              strokeDasharray="6 3"
            />
            <text
              x={busBX - 4}
              y={yOfI(settings.stage1CurrentPrimaryA) - 4}
              textAnchor="end"
              fontSize="10"
              fill="#dc2626"
              fontWeight="600"
            >
              I段={settings.stage1CurrentPrimaryA}A (0s)
            </text>
          </g>
        )}

        {settings.stage2Enabled && (
          <g>
            <line
              x1={padL}
              y1={yOfI(settings.stage2CurrentPrimaryA)}
              x2={padL + plotW}
              y2={yOfI(settings.stage2CurrentPrimaryA)}
              stroke="#ea580c"
              strokeWidth="1.5"
              strokeDasharray="5 3"
            />
            <text
              x={padL + plotW - 4}
              y={yOfI(settings.stage2CurrentPrimaryA) - 4}
              textAnchor="end"
              fontSize="10"
              fill="#ea580c"
              fontWeight="600"
            >
              II段={settings.stage2CurrentPrimaryA}A ({settings.stage2TimeSec}s)
            </text>
          </g>
        )}

        {settings.stage3Enabled && (
          <g>
            <line
              x1={padL}
              y1={yOfI(settings.stage3CurrentPrimaryA)}
              x2={padL + plotW}
              y2={yOfI(settings.stage3CurrentPrimaryA)}
              stroke="#ca8a04"
              strokeWidth="1.5"
              strokeDasharray="3 3"
            />
            <text
              x={padL + plotW - 4}
              y={yOfI(settings.stage3CurrentPrimaryA) - 4}
              textAnchor="end"
              fontSize="10"
              fill="#a16207"
              fontWeight="600"
            >
              III段={settings.stage3CurrentPrimaryA}A ({settings.stage3TimeSec}s)
            </text>
          </g>
        )}

        {/* 短路电流曲线 */}
        <path d={pathMax3} fill="none" stroke="#e11d48" strokeWidth="2.2" />
        <path d={pathMin2} fill="none" stroke="#0284c7" strokeWidth="2" />

        {/* 当前故障点竖线与落点 */}
        {faultActive && (
          <g>
            <line
              x1={faultX}
              y1={padT}
              x2={faultX}
              y2={padT + plotH}
              stroke="#7c3aed"
              strokeWidth="1.5"
              strokeDasharray="3 2"
            />
            <circle cx={faultX} cy={yOfI(currentMaxA)} r="5" fill="#7c3aed" stroke="#fff" strokeWidth="1.5" />
            <text
              x={Math.min(padL + plotW - 70, faultX + 8)}
              y={Math.max(padT + 14, yOfI(currentMaxA) - 6)}
              fontSize="10"
              fill="#6d28d9"
              fontWeight="700"
              className="font-mono-num"
            >
              实测 {currentMaxA.toFixed(0)}A
            </text>
          </g>
        )}
      </svg>
    </div>
  );
};
