import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  Check,
  Home,
  Layers,
  Maximize2,
  Sliders,
  Zap,
} from 'lucide-react';
import { TabletopGrid3D } from '@/components/scene/TabletopGrid3D';
import { ExperimentDrawer } from '@/components/labs/ExperimentDrawer';
import { ChapterNav } from '@/components/labs/ChapterNav';
import { CHAPTERS, EXPERIMENTS, useGridStore } from '@/store/useGridStore';

/**
 * 桌上电网 · 电力系统分析 3D 互动实验台（独立部署于 8146 端口）
 * 完整复刻 6 大章节 × 14 个可展开子实验体系、印章进度与桌面/手机双端适配
 */
export const App: React.FC = () => {
  const {
    started,
    activeExp,
    stamps,
    flow,
    panelCollapsed,
    startLab,
    goLobby,
    setActiveExp,
    togglePanel,
  } = useGridStore();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const meta = EXPERIMENTS.find((e) => e.id === activeExp) ?? EXPERIMENTS[0];
  const currentChapterLabs = EXPERIMENTS.filter((e) => e.chapter === meta.chapter);

  useEffect(() => {
    document.title = started
      ? `${meta.title} · 桌上电网`
      : '桌上电网 · 电力系统分析 3D 互动实验台';
  }, [started, meta]);

  /* ==================== 1. 开场电影感大厅封面（带 6 大章 × 14 子项可展开目录） ==================== */
  if (!started) {
    return (
      <div className="relative h-[100dvh] w-screen overflow-hidden bg-[#16120e] text-stone-100">
        {/* 全屏 3D 木桌微缩电网沙盘 */}
        <TabletopGrid3D />

        {/* 左上品牌主标题与开始按钮 */}
        <div className="pointer-events-none fixed left-5 top-5 right-5 z-20 max-w-md sm:left-10 sm:top-9">
          <h1 className="font-serif-title text-3xl font-bold tracking-wider text-amber-50 sm:text-5xl drop-shadow-[0_4px_18px_rgba(0,0,0,0.85)]">
            桌上电网
          </h1>
          <p className="mt-1.5 text-xs font-semibold tracking-[0.22em] text-amber-300/95 sm:mt-2 sm:text-sm">
            电力系统分析 · 6 章 14 项 3D 互动实验台
          </p>
          <p className="mt-2 text-xs text-stone-300/90 sm:text-sm drop-shadow">
            从发用电实时平衡、标幺值、导纳矩阵到牛顿法潮流、特高压、经济调度与等面积定则，全部亲手实操。
          </p>
          <button
            type="button"
            onClick={() => startLab('balance')}
            className="pointer-events-auto mt-4 inline-flex items-center gap-2 rounded-lg bg-gradient-to-b from-[#e0b85c] to-[#c49539] px-4 py-2 text-xs font-bold text-stone-950 shadow-[0_8px_28px_rgba(212,169,78,0.4)] hover:brightness-110 transition cursor-pointer sm:mt-5 sm:px-5 sm:py-2.5 sm:text-sm"
          >
            开始第一个实验
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        {/* 底部 6 大章可展开 14 子项总目录 */}
        <ChapterNav variant="hub" onSelectExp={(id) => startLab(id)} />
      </div>
    );
  }

  /* ==================== 2. 实验互动工作台（桌面悬浮 + 手机竖屏上下分屏） ==================== */
  return (
    <div className="relative flex h-[100dvh] w-screen flex-col overflow-hidden bg-[#16120e] text-stone-100 md:block">
      {/* 手机竖屏专属：顶部紧凑标题栏 + 4 格实时遥测 + 可展开 6 章 14 子项切换器 */}
      <header className="z-30 shrink-0 border-b border-amber-500/20 bg-[#181410]/95 px-2.5 py-2 md:hidden">
        <div className="flex items-center justify-between gap-2">
          <div className="flex min-w-0 items-center gap-1.5">
            <button
              type="button"
              onClick={goLobby}
              title="返回桌上电网大厅"
              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-amber-400/30 bg-white/5 text-amber-300 active:bg-white/15"
            >
              <Home className="h-3.5 w-3.5" />
            </button>
            <h1 className="truncate font-serif-title text-sm font-bold text-amber-50">
              {String(meta.index).padStart(2, '0')} {meta.title}
            </h1>
          </div>

          <div className="flex shrink-0 items-center gap-1.5">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className={`inline-flex items-center gap-1 rounded-full border px-2 py-1 text-[10.5px] font-semibold ${
                mobileMenuOpen
                  ? 'border-amber-300 bg-amber-400 text-stone-950'
                  : 'border-white/15 bg-white/8 text-amber-200'
              }`}
            >
              <Layers className="h-3 w-3" /> 14项
            </button>
            <button
              type="button"
              onClick={togglePanel}
              className="inline-flex items-center gap-1 rounded-full border border-amber-400/35 bg-amber-500/15 px-2.5 py-1 text-[11px] font-semibold text-amber-200 active:bg-amber-500/30"
            >
              {panelCollapsed ? (
                <>
                  <Sliders className="h-3 w-3" /> 仪表盘
                </>
              ) : (
                <>
                  <Maximize2 className="h-3 w-3" /> 全屏3D
                </>
              )}
            </button>
          </div>
        </div>

        {/* 手机端 4 格实时遥测 + 印章计数 */}
        <div className="mt-1.5 grid grid-cols-4 gap-1 rounded-lg bg-black/40 px-2 py-1 text-center font-mono-num text-[10.5px]">
          <div>
            <span className="block font-sans text-[9px] text-stone-400">总发</span>
            <strong className="text-amber-300">{flow.totalGenMw}MW</strong>
          </div>
          <div>
            <span className="block font-sans text-[9px] text-stone-400">负荷</span>
            <strong className="text-sky-300">{flow.totalLoadMw}MW</strong>
          </div>
          <div>
            <span className="block font-sans text-[9px] text-stone-400">最低电压</span>
            <strong className={flow.minVoltagePu < 0.95 ? 'text-rose-400' : 'text-emerald-300'}>
              {flow.minVoltagePu.toFixed(3)}
            </strong>
          </div>
          <div>
            <span className="block font-sans text-[9px] text-stone-400">印章</span>
            <strong className="text-amber-300">
              {stamps.length}/{EXPERIMENTS.length}
            </strong>
          </div>
        </div>

        {/* 手机端当前章节子项快捷条（横滑展示同章全部子项） */}
        <div className="mt-1.5 flex items-center gap-1 overflow-x-auto pb-0.5 text-[11px]">
          <span className="shrink-0 rounded bg-amber-500/15 px-1.5 py-0.5 font-mono-num text-[10px] font-bold text-amber-300">
            第{meta.chapter}章
          </span>
          {currentChapterLabs.map((exp) => {
            const active = exp.id === activeExp;
            const done = stamps.includes(exp.id);
            return (
              <button
                key={exp.id}
                type="button"
                onClick={() => setActiveExp(exp.id)}
                className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1 font-semibold transition ${
                  active
                    ? 'bg-amber-400 text-stone-950'
                    : 'bg-white/8 text-stone-300 active:bg-white/15'
                }`}
              >
                <span className="font-mono-num text-[10px] opacity-80">
                  {String(exp.index).padStart(2, '0')}
                </span>
                <span>{exp.shortTitle}</span>
                {done && <Check className={`h-3 w-3 ${active ? 'text-emerald-900' : 'text-emerald-400'}`} />}
              </button>
            );
          })}
        </div>

        {/* 手机端点击“14项”展开的全部 6 章 14 子项下拉菜单 */}
        {mobileMenuOpen && (
          <div className="mt-2 max-h-[58dvh] space-y-2 overflow-y-auto rounded-xl border border-amber-500/25 bg-[#120e0b]/95 p-2.5">
            {CHAPTERS.map((ch) => (
              <div key={ch.n} className="space-y-1">
                <div className="text-[11px] font-bold text-amber-300">
                  第 {ch.n} 章 · {ch.title}
                </div>
                <div className="grid grid-cols-2 gap-1">
                  {EXPERIMENTS.filter((e) => e.chapter === ch.n).map((lab) => {
                    const active = lab.id === activeExp;
                    const done = stamps.includes(lab.id);
                    return (
                      <button
                        key={lab.id}
                        type="button"
                        onClick={() => {
                          setActiveExp(lab.id);
                          setMobileMenuOpen(false);
                        }}
                        className={`flex items-center justify-between rounded-lg px-2 py-1.5 text-left text-[11px] ${
                          active
                            ? 'bg-amber-400 font-bold text-stone-950'
                            : 'bg-white/6 text-stone-200'
                        }`}
                      >
                        <span className="truncate">
                          {String(lab.index).padStart(2, '0')} {lab.shortTitle}
                        </span>
                        {done && <Check className={`h-3 w-3 shrink-0 ${active ? 'text-emerald-950' : 'text-emerald-400'}`} />}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}
      </header>

      {/* 3D 木桌沙盘视口：手机端占上半屏（收起仪表盘时全屏），桌面端全屏铺满 */}
      <div
        className={`relative w-full transition-all duration-200 md:h-full ${
          panelCollapsed ? 'flex-1 min-h-0' : 'h-[34dvh] min-h-[190px] shrink-0 md:w-[calc(100%-400px)]'
        }`}
      >
        <TabletopGrid3D />
        <div className="pointer-events-none absolute bottom-2 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded-full bg-black/55 px-2.5 py-0.5 text-[10px] text-stone-300 backdrop-blur-xs md:hidden">
          单指旋转 · 双指缩放 · 点高压线可断/合闸
        </div>
      </div>

      {/* 桌面端专属：左上品牌（可回大厅）+ 全网实时遥测浮条 */}
      <div className="glass-panel fixed left-3.5 top-3.5 z-30 hidden max-w-[calc(100vw-410px)] flex-wrap items-center gap-3 rounded-xl px-3.5 py-2 text-xs md:flex">
        <button
          type="button"
          onClick={goLobby}
          title="返回桌上电网开场大厅"
          className="flex items-center gap-1.5 border-r border-white/15 pr-2.5 hover:text-amber-300 transition cursor-pointer"
        >
          <Zap className="h-4 w-4 shrink-0 text-amber-400" />
          <span className="font-serif-title text-sm font-bold text-amber-50">桌上电网</span>
        </button>
        <div className="flex flex-wrap items-center gap-3 font-mono-num text-[11px]">
          <span className="text-stone-300">
            总发 <strong className="text-amber-300">{flow.totalGenMw}</strong> MW
          </span>
          <span className="text-stone-300">
            负荷 <strong className="text-sky-300">{flow.totalLoadMw}</strong> MW
          </span>
          <span className="text-stone-300">
            网损 <strong className="text-emerald-300">{flow.totalLossMw}</strong> MW
          </span>
          <span className="text-stone-300">
            最低电压{' '}
            <strong className={flow.minVoltagePu < 0.95 ? 'text-rose-400' : 'text-emerald-300'}>
              {flow.minVoltagePu.toFixed(3)}
            </strong>{' '}
            p.u.
          </span>
        </div>
      </div>

      {/* 右侧 / 下部 14 项实验操控与精密矢量仪表盘 */}
      <ExperimentDrawer />

      {/* 桌面端专属：底部 6 大章可展开 14 子项导航条 + 印章进度 */}
      <ChapterNav variant="bar" onSelectExp={(id) => setActiveExp(id)} />
    </div>
  );
};

export default App;
