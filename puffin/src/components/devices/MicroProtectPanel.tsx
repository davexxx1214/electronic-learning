import React, { useState } from 'react';
import { ChevronDown, ChevronLeft, ChevronRight, ChevronUp, RotateCcw } from 'lucide-react';

export interface PanelLed {
  id: string;
  label: string;
  color: 'green' | 'red' | 'yellow';
  on: boolean;
}

export interface PanelSettingItem {
  key: string;
  label: string;
  value: number;
  unit: string;
  step: number;
  min: number;
  max: number;
}

export interface PanelStatusRow {
  label: string;
  value: string;
}

export interface PanelReportItem {
  id: number;
  timeStr: string;
  text: string;
}

interface MicroProtectPanelProps {
  modelName: string;
  subtitle: string;
  badgeText?: string;
  leds: PanelLed[];
  statusRows: PanelStatusRow[];
  settingItems: PanelSettingItem[];
  reports: PanelReportItem[];
  onChangeSetting: (key: string, nextValue: number) => void;
  onResetSignal: () => void;
}

type ScreenView = 'menu' | 'status' | 'settings' | 'reports' | 'version';

const MAIN_MENUS: { id: Exclude<ScreenView, 'menu'>; label: string }[] = [
  { id: 'status', label: '保护状态 ▶' },
  { id: 'reports', label: '显示报告 ▶' },
  { id: 'settings', label: '整定定值 ▶' },
  { id: 'version', label: '程序版本 ▶' },
];

/**
 * 拟真南瑞 RCS 系列微机继电保护装置面板（金属拉丝质感 + 液晶多级菜单 + 实体按键 + LED 指示灯）
 */
export const MicroProtectPanel: React.FC<MicroProtectPanelProps> = ({
  modelName,
  subtitle,
  badgeText = 'NARI-STYLE SIM',
  leds,
  statusRows,
  settingItems,
  reports,
  onChangeSetting,
  onResetSignal,
}) => {
  const [view, setView] = useState<ScreenView>('menu');
  const [menuIdx, setMenuIdx] = useState(0);
  const [settingIdx, setSettingIdx] = useState(0);

  const handleUp = () => {
    if (view === 'menu') setMenuIdx((i) => (i - 1 + MAIN_MENUS.length) % MAIN_MENUS.length);
    else if (view === 'settings') setSettingIdx((i) => (i - 1 + settingItems.length) % settingItems.length);
  };

  const handleDown = () => {
    if (view === 'menu') setMenuIdx((i) => (i + 1) % MAIN_MENUS.length);
    else if (view === 'settings') setSettingIdx((i) => (i + 1) % settingItems.length);
  };

  const handleConfirm = () => {
    if (view === 'menu') {
      setView(MAIN_MENUS[menuIdx].id);
    }
  };

  const handleCancel = () => {
    setView('menu');
  };

  const handleStepSetting = (dir: 1 | -1) => {
    if (view !== 'settings') return;
    const item = settingItems[settingIdx];
    if (!item) return;
    const next = Number(
      Math.min(item.max, Math.max(item.min, item.value + dir * item.step)).toFixed(2)
    );
    onChangeSetting(item.key, next);
  };

  const ledBg = (led: PanelLed) => {
    if (!led.on) return 'bg-slate-600/80 shadow-inner';
    if (led.color === 'green') return 'bg-emerald-400 shadow-[0_0_8px_#34d399]';
    if (led.color === 'red') return 'bg-rose-500 shadow-[0_0_8px_#f43f5e]';
    return 'bg-amber-400 shadow-[0_0_8px_#fbbf24]';
  };

  return (
    <div className="rounded-lg border-2 border-slate-400 bg-gradient-to-b from-slate-200 via-slate-300 to-slate-200 p-3 shadow-md select-none">
      {/* 装置铭牌 */}
      <div className="mb-2 flex flex-wrap items-center justify-between gap-1.5 border-b border-slate-400/70 pb-1.5 text-xs">
        <div className="flex min-w-0 items-center gap-2">
          <span className="shrink-0 rounded bg-[#10375c] px-2 py-0.5 font-mono-num font-bold text-white">
            {modelName}
          </span>
          <span className="truncate font-semibold text-slate-700">{subtitle}</span>
        </div>
        <span className="shrink-0 font-mono-num text-[10px] text-slate-500">{badgeText}</span>
      </div>

      <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
        {/* 左侧：液晶显示屏 (LCD) */}
        <div className="md:col-span-6 flex flex-col rounded border-4 border-slate-700 bg-[#d7e6f5] text-slate-900 shadow-inner min-h-[210px]">
          {/* LCD 顶栏 */}
          <div className="flex items-center justify-between bg-[#144c7e] px-2 py-1 text-[11px] font-bold text-white">
            <span>
              {view === 'menu' && '主菜单'}
              {view === 'status' && '主菜单 > 保护状态'}
              {view === 'settings' && '主菜单 > 整定定值 (+/-修改)'}
              {view === 'reports' && '主菜单 > 动作报告'}
              {view === 'version' && '主菜单 > 程序版本'}
            </span>
            {view !== 'menu' && (
              <button
                type="button"
                onClick={handleCancel}
                className="rounded bg-white/15 px-1.5 py-0.5 text-[10px] hover:bg-white/25"
              >
                返回
              </button>
            )}
          </div>

          {/* LCD 内容区 */}
          <div className="flex-1 overflow-y-auto p-2 font-mono-num text-xs">
            {view === 'menu' && (
              <div className="space-y-1">
                {MAIN_MENUS.map((m, idx) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => {
                      setMenuIdx(idx);
                      setView(m.id);
                    }}
                    className={`flex w-full items-center justify-between rounded px-2 py-1 text-left font-sans font-semibold ${
                      idx === menuIdx
                        ? 'bg-[#144c7e] text-white'
                        : 'text-slate-800 hover:bg-sky-200/70'
                    }`}
                  >
                    <span>{m.label}</span>
                  </button>
                ))}
                <div className="mt-2 border-t border-slate-400/50 pt-1.5 text-[10px] text-slate-600 font-sans">
                  提示：可用右侧方向/确认/+/-按键操作，也可直接点击菜单项进入。
                </div>
              </div>
            )}

            {view === 'status' && (
              <div className="space-y-1">
                {statusRows.map((row) => (
                  <div key={row.label} className="flex items-center justify-between border-b border-sky-900/10 py-0.5 text-[11px]">
                    <span className="font-sans text-slate-700">{row.label}</span>
                    <span className="font-bold text-slate-900">{row.value}</span>
                  </div>
                ))}
              </div>
            )}

            {view === 'settings' && (
              <div className="space-y-1">
                {settingItems.map((it, idx) => {
                  const sel = idx === settingIdx;
                  return (
                    <div
                      key={it.key}
                      onClick={() => setSettingIdx(idx)}
                      className={`flex cursor-pointer items-center justify-between rounded px-1.5 py-0.5 text-[11px] ${
                        sel ? 'bg-[#144c7e] text-white' : 'text-slate-800 hover:bg-sky-200/60'
                      }`}
                    >
                      <span className="font-sans">{it.label}</span>
                      <span className="font-bold">
                        {it.value.toFixed(2)} {it.unit}
                      </span>
                    </div>
                  );
                })}
              </div>
            )}

            {view === 'reports' && (
              <div className="space-y-1.5">
                {reports.length === 0 ? (
                  <div className="py-6 text-center font-sans text-slate-500">暂无保护动作报告</div>
                ) : (
                  reports.slice(0, 6).map((rp) => (
                    <div key={rp.id} className="rounded bg-white/75 px-1.5 py-1 text-[10.5px] leading-snug">
                      <span className="font-bold text-rose-700">[{rp.timeStr}]</span> {rp.text}
                    </div>
                  ))
                )}
              </div>
            )}

            {view === 'version' && (
              <div className="space-y-1.5 p-1 text-[11px] text-slate-800">
                <div>装置型号：{modelName}</div>
                <div>程序版本：V2.10 Web-Sim</div>
                <div>额定频率：50.00 Hz</div>
                <div>通信校验：纯前端零后台离线内核</div>
              </div>
            )}
          </div>
        </div>

        {/* 中间：LED 状态指示灯列（手机端两列紧凑排布） */}
        <div className="md:col-span-3 flex flex-col justify-between rounded border border-slate-400/80 bg-slate-100/80 p-2">
          <div className="grid grid-cols-2 gap-1.5 md:grid-cols-1">
            {leds.map((led) => (
              <div key={led.id} className="flex items-center gap-2 text-[11px]">
                <span className={`h-3 w-3 shrink-0 rounded-full border border-slate-700 ${ledBg(led)}`} />
                <span className="truncate font-semibold text-slate-700">{led.label}</span>
              </div>
            ))}
          </div>
          <button
            type="button"
            onClick={onResetSignal}
            className="mt-2 inline-flex items-center justify-center gap-1 rounded border border-slate-500 bg-slate-700 py-1 text-[11px] font-bold text-white hover:bg-slate-800 active:scale-95"
          >
            <RotateCcw className="h-3 w-3" />
            信号复归
          </button>
        </div>

        {/* 右侧：实体键盘区（增大手机触控点击区域） */}
        <div className="md:col-span-3 flex flex-col items-center justify-center rounded border border-slate-400/80 bg-slate-200/70 p-2.5">
          <div className="grid grid-cols-3 gap-2 md:gap-1.5">
            <button
              type="button"
              onClick={handleCancel}
              className="min-h-[36px] min-w-[44px] md:min-h-0 md:min-w-0 rounded bg-rose-600 px-2.5 py-1.5 md:px-2 md:py-1 text-[11px] md:text-[10px] font-bold text-white shadow hover:bg-rose-700 active:scale-95"
            >
              取消
            </button>
            <button
              type="button"
              onClick={handleUp}
              className="flex min-h-[36px] min-w-[44px] md:min-h-0 md:min-w-0 items-center justify-center rounded bg-slate-600 p-2 md:p-1.5 text-white shadow hover:bg-slate-700 active:scale-95"
              title="向上"
            >
              <ChevronUp className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => handleStepSetting(1)}
              className="min-h-[36px] min-w-[44px] md:min-h-0 md:min-w-0 rounded bg-slate-600 px-2.5 py-1.5 md:px-2 md:py-1 text-sm md:text-xs font-bold text-white shadow hover:bg-slate-700 active:scale-95"
              title="增大选中定值"
            >
              +
            </button>

            <button
              type="button"
              onClick={handleCancel}
              className="flex min-h-[36px] min-w-[44px] md:min-h-0 md:min-w-0 items-center justify-center rounded bg-slate-600 p-2 md:p-1.5 text-white shadow hover:bg-slate-700 active:scale-95"
              title="返回上级"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={handleConfirm}
              className="mx-auto flex h-11 w-11 md:h-10 md:w-10 items-center justify-center rounded-full bg-[#144c7e] text-xs md:text-[11px] font-bold text-white shadow hover:bg-[#0f3d66] active:scale-95"
            >
              确认
            </button>
            <button
              type="button"
              onClick={handleConfirm}
              className="flex min-h-[36px] min-w-[44px] md:min-h-0 md:min-w-0 items-center justify-center rounded bg-slate-600 p-2 md:p-1.5 text-white shadow hover:bg-slate-700 active:scale-95"
              title="进入下级"
            >
              <ChevronRight className="h-4 w-4" />
            </button>

            <div />
            <button
              type="button"
              onClick={handleDown}
              className="flex min-h-[36px] min-w-[44px] md:min-h-0 md:min-w-0 items-center justify-center rounded bg-slate-600 p-2 md:p-1.5 text-white shadow hover:bg-slate-700 active:scale-95"
              title="向下"
            >
              <ChevronDown className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => handleStepSetting(-1)}
              className="min-h-[36px] min-w-[44px] md:min-h-0 md:min-w-0 rounded bg-slate-600 px-2.5 py-1.5 md:px-2 md:py-1 text-sm md:text-xs font-bold text-white shadow hover:bg-slate-700 active:scale-95"
              title="减小选中定值"
            >
              -
            </button>
          </div>
          <span className="mt-2 text-[10px] text-slate-500">进入“整定定值”后按 +/- 调参</span>
        </div>
      </div>
    </div>
  );
};
