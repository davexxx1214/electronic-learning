import React from 'react';

interface ImpedancePlaneChartProps {
  title?: string;
  z1Ohm: number;
  z2Ohm: number;
  z3Ohm: number;
  lineAngleDeg?: number;
  zm: { r: number; x: number; mag: number; deg: number; label?: string };
  unitLabel?: string;
}

/**
 * 距离保护 R-X 复平面方向阻抗圆（Mho 圆）特性分析图
 */
export const ImpedancePlaneChart: React.FC<ImpedancePlaneChartProps> = ({
  title = '距离保护 R-X 复平面动作特性图（方向阻抗圆）',
  z1Ohm,
  z2Ohm,
  z3Ohm,
  lineAngleDeg = 75,
  zm,
  unitLabel = 'Ω',
}) => {
  const size = 320;
  const maxRange = Math.max(z3Ohm * 1.25, 4);
  // 原点设在偏左下（第 I 象限占主要区域，兼顾第 II/III/IV 象限看反方向短路）
  const ox = 110;
  const oy = 245;
  const scale = 200 / maxRange; // 1Ω 对应像素

  const toX = (r: number) => ox + r * scale;
  const toY = (x: number) => oy - x * scale;

  const rad = (lineAngleDeg * Math.PI) / 180;
  const cosA = Math.cos(rad);
  const sinA = Math.sin(rad);

  const circles = [
    { label: 'III段', z: z3Ohm, stroke: '#ca8a04', fill: 'rgba(234,179,8,0.08)' },
    { label: 'II段', z: z2Ohm, stroke: '#ea580c', fill: 'rgba(234,88,12,0.10)' },
    { label: 'I段', z: z1Ohm, stroke: '#dc2626', fill: 'rgba(220,38,38,0.14)' },
  ];

  // 将测量阻抗点钳制在可视区域内并标记是否超出视窗
  const clampedR = Math.max(-maxRange * 0.45, Math.min(maxRange * 0.95, zm.r));
  const clampedX = Math.max(-maxRange * 0.3, Math.min(maxRange * 1.12, zm.x));
  const outOfView = Math.abs(zm.r - clampedR) > 0.01 || Math.abs(zm.x - clampedX) > 0.01;
  const px = toX(clampedR);
  const py = toY(clampedX);

  return (
    <div className="rounded-md border border-slate-300 bg-white p-2.5 shadow-xs">
      <div className="mb-1.5 flex items-center justify-between text-xs">
        <span className="font-bold text-slate-800">{title}</span>
        <span className="font-mono-num text-[11px] text-slate-600">
          Zm = {zm.mag.toFixed(2)}{unitLabel} ∠{zm.deg.toFixed(1)}°
        </span>
      </div>

      <svg viewBox={`0 0 ${size} ${size}`} className="mx-auto w-full max-w-[300px] select-none">
        <rect x="0" y="0" width={size} height={size} rx="4" fill="#f8fafc" stroke="#e2e8f0" />

        {/* 坐标轴与网格 */}
        <line x1="12" y1={oy} x2={size - 12} y2={oy} stroke="#475569" strokeWidth="1.3" />
        <line x1={ox} y1="12" x2={ox} y2={size - 12} stroke="#475569" strokeWidth="1.3" />
        <text x={size - 14} y={oy - 6} textAnchor="end" fontSize="10" fontWeight="700" fill="#334155">+R ({unitLabel})</text>
        <text x={ox + 6} y="22" fontSize="10" fontWeight="700" fill="#334155">+jX ({unitLabel})</text>
        <text x="16" y={size - 12} fontSize="9.5" fill="#94a3b8">反方向闭锁区 (III象限)</text>

        {/* 最大灵敏角虚线 */}
        <line
          x1={ox}
          y1={oy}
          x2={toX(maxRange * 1.05 * cosA)}
          y2={toY(maxRange * 1.05 * sinA)}
          stroke="#64748b"
          strokeWidth="1"
          strokeDasharray="4 3"
        />

        {/* I / II / III 段方向阻抗圆（圆心在 Zset/2 ∠φsen，半径 Zset/2） */}
        {circles.map((c) => {
          const cx = toX((c.z / 2) * cosA);
          const cy = toY((c.z / 2) * sinA);
          const rPx = (c.z / 2) * scale;
          return (
            <g key={c.label}>
              <circle cx={cx} cy={cy} r={rPx} fill={c.fill} stroke={c.stroke} strokeWidth="1.7" />
              <text
                x={toX(c.z * cosA) + 6}
                y={toY(c.z * sinA) + 4}
                fontSize="9.5"
                fontWeight="700"
                fill={c.stroke}
                className="font-mono-num"
              >
                {c.label}({c.z.toFixed(1)})
              </text>
            </g>
          );
        })}

        {/* 测量阻抗矢量 Zm */}
        <line x1={ox} y1={oy} x2={px} y2={py} stroke="#7c3aed" strokeWidth="2.2" strokeDasharray={outOfView ? '4 2' : undefined} />
        <circle cx={px} cy={py} r="5" fill="#7c3aed" stroke="#ffffff" strokeWidth="1.6" />
        <text
          x={Math.min(size - 62, Math.max(16, px + 8))}
          y={Math.max(20, py - 6)}
          fontSize="10"
          fontWeight="700"
          fill="#6d28d9"
          className="font-mono-num"
        >
          {zm.label ?? 'Zm'}{outOfView ? '(远)' : ''}
        </text>
      </svg>
    </div>
  );
};
