import React from 'react';

export interface HardStrapItem {
  id: string;
  code: string;
  label: string;
  color: 'red' | 'yellow';
  engaged: boolean;
}

interface HardStrapBoardProps {
  title?: string;
  straps: HardStrapItem[];
  onToggle: (id: string) => void;
}

/**
 * 保护屏硬压板实体阵列组件（红=跳闸出口压板，黄=功能/检修压板，点击拨动投退）
 */
export const HardStrapBoard: React.FC<HardStrapBoardProps> = ({
  title = '保护屏硬压板阵列（点击拨动投/退）',
  straps,
  onToggle,
}) => {
  return (
    <div className="rounded-lg border-2 border-slate-400 bg-gradient-to-b from-slate-200 to-slate-300 p-3 shadow-xs select-none">
      <div className="mb-2 flex items-center justify-between text-xs">
        <span className="font-bold text-slate-800">{title}</span>
        <span className="text-[11px] text-slate-500">竖直=投入 / 倾斜=退出</span>
      </div>

      <div className="grid grid-cols-3 gap-2 sm:grid-cols-4 lg:grid-cols-7">
        {straps.map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => onToggle(s.id)}
            className="group flex flex-col items-center rounded border border-slate-400/80 bg-slate-100 p-1.5 shadow-xs transition hover:border-sky-600 hover:bg-white"
          >
            {/* 实体压板连片 SVG */}
            <svg viewBox="0 0 40 44" className="h-9 w-9">
              {/* 上下端子座 */}
              <circle cx="20" cy="8" r="5" fill="#94a3b8" stroke="#475569" strokeWidth="1.5" />
              <circle cx="20" cy="36" r="5" fill="#94a3b8" stroke="#475569" strokeWidth="1.5" />
              {/* 可旋转铜片 */}
              <g
                transform={s.engaged ? 'rotate(0 20 36)' : 'rotate(-38 20 36)'}
                style={{ transition: 'transform 0.16s ease-out' }}
              >
                <rect
                  x="16.5"
                  y="7"
                  width="7"
                  height="30"
                  rx="2.5"
                  fill={s.engaged ? (s.color === 'red' ? '#dc2626' : '#eab308') : '#cbd5e1'}
                  stroke="#334155"
                  strokeWidth="1.2"
                />
              </g>
            </svg>

            {/* 压板标牌 */}
            <div
              className={`mt-1 w-full rounded px-1 py-0.5 text-center text-[10px] font-bold leading-tight ${
                s.color === 'red'
                  ? 'bg-rose-600 text-white'
                  : 'bg-amber-300 text-slate-900'
              }`}
            >
              <div>{s.code}</div>
              <div className="truncate text-[9.5px] font-medium">{s.label}</div>
            </div>
            <span
              className={`mt-0.5 text-[9.5px] font-semibold ${
                s.engaged ? 'text-emerald-700' : 'text-slate-400'
              }`}
            >
              {s.engaged ? '● 已投入' : '○ 已退出'}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
};
