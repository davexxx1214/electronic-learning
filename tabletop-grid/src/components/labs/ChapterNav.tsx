import React, { useState } from 'react';
import { Award, Check, ChevronDown, ChevronUp, Compass, Layers } from 'lucide-react';
import { CHAPTERS, EXPERIMENTS, ExperimentId, useGridStore } from '@/store/useGridStore';

interface ChapterNavProps {
  /** hub=开场大厅底部 6 章可展开总目录；bar=实验工作台底部 6 章可展开切换条 */
  variant: 'hub' | 'bar';
  onSelectExp: (id: ExperimentId) => void;
}

/**
 * 1:1 复刻原站底部 6 大章 × 14 个可展开子实验目录
 * 点击任意章节标题可展开该章（或全部 6 章）下的子实验清单，带进度小圆点与印章徽标
 */
export const ChapterNav: React.FC<ChapterNavProps> = ({ variant, onSelectExp }) => {
  const { activeExp, stamps } = useGridStore();
  // 大厅支持一键展开全部 6 章（与原站 click h4 -> toggle .open 一致），工作台支持按章弹出或全展开
  const [allOpen, setAllOpen] = useState(false);
  const [openChapter, setOpenChapter] = useState<number | null>(null);

  const activeMeta = EXPERIMENTS.find((e) => e.id === activeExp);

  const handleSelect = (id: ExperimentId) => {
    setAllOpen(false);
    setOpenChapter(null);
    onSelectExp(id);
  };

  /* ==================== 1. 大厅底部 6 大章可展开网格目录 ==================== */
  if (variant === 'hub') {
    return (
      <div className="fixed bottom-3 left-3 right-3 z-20 flex flex-col gap-2 sm:bottom-5 sm:left-6 sm:right-6">
        {/* 展开态：6 章 × 14 子实验完整总览面板 */}
        {allOpen && (
          <div className="glass-panel max-h-[56dvh] overflow-y-auto rounded-2xl p-3 shadow-2xl sm:p-4">
            <div className="mb-2.5 flex items-center justify-between border-b border-white/10 pb-2">
              <div className="flex items-center gap-2 text-xs font-semibold text-amber-200">
                <Layers className="h-3.5 w-3.5 text-amber-400" />
                <span>全部 6 章 · 14 项电力系统分析互动实验</span>
              </div>
              <button
                type="button"
                onClick={() => setAllOpen(false)}
                className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-0.5 text-[11px] text-stone-300 hover:bg-white/20 cursor-pointer"
              >
                收起目录 <ChevronDown className="h-3 w-3" />
              </button>
            </div>

            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
              {CHAPTERS.map((ch) => {
                const labs = EXPERIMENTS.filter((e) => e.chapter === ch.n);
                return (
                  <section
                    key={ch.n}
                    className="flex flex-col rounded-xl border border-amber-500/15 bg-black/30 p-2.5"
                  >
                    <div className="mb-2 flex items-center justify-between gap-1 border-b border-white/10 pb-1.5">
                      <div className="flex min-w-0 items-center gap-1.5">
                        <span className="flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full bg-amber-500/20 font-mono-num text-[10px] font-bold text-amber-300">
                          {ch.n}
                        </span>
                        <h4 className="truncate text-xs font-bold text-amber-50">{ch.title}</h4>
                      </div>
                    </div>
                    <div className="flex flex-col gap-1">
                      {labs.map((lab) => {
                        const done = stamps.includes(lab.id);
                        return (
                          <button
                            key={lab.id}
                            type="button"
                            onClick={() => handleSelect(lab.id)}
                            className="group flex items-center justify-between gap-1.5 rounded-lg px-2 py-1.5 text-left text-[11.5px] text-stone-200 hover:bg-amber-400 hover:text-stone-950 transition cursor-pointer"
                          >
                            <span className="flex min-w-0 items-center gap-1.5">
                              <span className="font-mono-num text-[10px] text-amber-300 group-hover:text-stone-900">
                                {String(lab.index).padStart(2, '0')}
                              </span>
                              <span className="truncate font-medium">{lab.title}</span>
                            </span>
                            {done ? (
                              <Check className="h-3.5 w-3.5 shrink-0 text-emerald-400 group-hover:text-emerald-950" />
                            ) : (
                              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-white/20 group-hover:bg-stone-900/40" />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </section>
                );
              })}
            </div>
          </div>
        )}

        {/* 常驻底栏：6 大章按钮（点任意一章展开全部子项，与原站手风琴一致） */}
        <div className="glass-panel flex items-center gap-1.5 overflow-x-auto rounded-2xl px-2 py-1.5 text-xs">
          {CHAPTERS.map((ch) => {
            const labs = EXPERIMENTS.filter((e) => e.chapter === ch.n);
            return (
              <button
                key={ch.n}
                type="button"
                onClick={() => setAllOpen((v) => !v)}
                className={`group flex shrink-0 items-center gap-1.5 rounded-xl px-2.5 py-1.5 transition cursor-pointer ${
                  allOpen
                    ? 'bg-amber-500/20 text-amber-100'
                    : 'bg-white/[0.04] text-stone-200 hover:bg-white/12'
                }`}
              >
                <span className="font-mono-num text-[10.5px] font-bold text-amber-400">{ch.n}</span>
                <span className="font-semibold">{ch.title}</span>
                <span className="ml-0.5 flex items-center gap-0.5">
                  {labs.map((lab) => (
                    <i
                      key={lab.id}
                      className={`block h-1.5 w-1.5 rounded-full ${
                        stamps.includes(lab.id) ? 'bg-emerald-400' : 'bg-white/25'
                      }`}
                    />
                  ))}
                </span>
              </button>
            );
          })}

          <button
            type="button"
            onClick={() => setAllOpen((v) => !v)}
            className="ml-auto inline-flex shrink-0 items-center gap-1 rounded-xl border border-amber-400/35 bg-amber-500/15 px-2.5 py-1.5 text-[11px] font-semibold text-amber-200 hover:bg-amber-500/25 cursor-pointer"
          >
            {allOpen ? (
              <>
                收起 <ChevronDown className="h-3.5 w-3.5" />
              </>
            ) : (
              <>
                展开 14 项 <ChevronUp className="h-3.5 w-3.5" />
              </>
            )}
          </button>
        </div>

        <div className="flex items-center justify-between px-1 text-[11px] text-stone-400">
          <span className="truncate">点击任意章节展开全部 14 项子实验 · 拖拽旋转缩放 3D 沙盘</span>
          <span className="inline-flex shrink-0 items-center gap-1 font-mono-num font-bold text-amber-300">
            <Award className="h-3.5 w-3.5" />
            印章 {stamps.length} / {EXPERIMENTS.length}
          </span>
        </div>
      </div>
    );
  }

  /* ==================== 2. 桌面实验工作台底部 6 章可展开切换条 ==================== */
  return (
    <nav className="fixed bottom-3 left-3.5 right-3.5 z-30 hidden flex-col gap-2 md:flex">
      {/* 向上弹出的展开子实验清单 */}
      {openChapter !== null && (
        <div className="glass-panel max-w-4xl rounded-2xl p-3 shadow-2xl">
          <div className="mb-2 flex items-center justify-between border-b border-white/10 pb-1.5">
            <span className="text-xs font-bold text-amber-200">
              {openChapter === 0
                ? '全部 6 章 · 14 项子实验目录'
                : `第 ${openChapter} 章 · ${CHAPTERS.find((c) => c.n === openChapter)?.title ?? ''}`}
            </span>
            <button
              type="button"
              onClick={() => setOpenChapter(null)}
              className="text-[11px] text-stone-400 hover:text-amber-200 cursor-pointer"
            >
              关闭 ✕
            </button>
          </div>

          {openChapter === 0 ? (
            <div className="grid grid-cols-3 gap-2">
              {CHAPTERS.map((ch) => (
                <div key={ch.n} className="rounded-lg border border-white/10 bg-black/25 p-2">
                  <div className="mb-1 text-[11px] font-bold text-amber-300">
                    {ch.n}. {ch.title}
                  </div>
                  <div className="flex flex-col gap-0.5">
                    {EXPERIMENTS.filter((e) => e.chapter === ch.n).map((lab) => {
                      const active = lab.id === activeExp;
                      const done = stamps.includes(lab.id);
                      return (
                        <button
                          key={lab.id}
                          type="button"
                          onClick={() => handleSelect(lab.id)}
                          className={`flex items-center justify-between rounded px-2 py-1 text-left text-[11px] transition cursor-pointer ${
                            active
                              ? 'bg-amber-400 font-bold text-stone-950'
                              : 'text-stone-200 hover:bg-white/10'
                          }`}
                        >
                          <span className="truncate">
                            {String(lab.index).padStart(2, '0')} {lab.title}
                          </span>
                          {done && <Check className={`h-3 w-3 shrink-0 ${active ? 'text-emerald-950' : 'text-emerald-400'}`} />}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex flex-wrap gap-1.5">
              {EXPERIMENTS.filter((e) => e.chapter === openChapter).map((lab) => {
                const active = lab.id === activeExp;
                const done = stamps.includes(lab.id);
                return (
                  <button
                    key={lab.id}
                    type="button"
                    onClick={() => handleSelect(lab.id)}
                    className={`flex items-center gap-2 rounded-xl border px-3 py-2 text-left text-xs transition cursor-pointer ${
                      active
                        ? 'border-amber-300 bg-amber-400 font-bold text-stone-950'
                        : 'border-white/10 bg-white/5 text-stone-100 hover:border-amber-400/50 hover:bg-white/12'
                    }`}
                  >
                    <span className={`font-mono-num text-[11px] ${active ? 'text-stone-900' : 'text-amber-300'}`}>
                      {String(lab.index).padStart(2, '0')}
                    </span>
                    <div>
                      <div className="font-semibold">{lab.title}</div>
                      <div className={`text-[10px] ${active ? 'text-stone-800' : 'text-stone-400'}`}>
                        {lab.shortTitle}
                      </div>
                    </div>
                    {done && <Check className={`h-3.5 w-3.5 ${active ? 'text-emerald-950' : 'text-emerald-400'}`} />}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* 底部常驻 6 大章胶囊条 + 全部目录按钮 + 印章进度 */}
      <div className="flex items-center justify-between gap-2">
        <div className="glass-panel flex items-center gap-1 overflow-x-auto rounded-full px-2 py-1.5 text-xs">
          {CHAPTERS.map((ch) => {
            const labs = EXPERIMENTS.filter((e) => e.chapter === ch.n);
            const isCurrentCh = activeMeta?.chapter === ch.n;
            const isOpen = openChapter === ch.n;
            return (
              <button
                key={ch.n}
                type="button"
                onClick={() => setOpenChapter(isOpen ? null : ch.n)}
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 font-semibold transition cursor-pointer ${
                  isOpen
                    ? 'bg-amber-400 text-stone-950 shadow'
                    : isCurrentCh
                      ? 'bg-amber-500/25 text-amber-100 ring-1 ring-amber-400/50'
                      : 'text-stone-300 hover:bg-white/10 hover:text-amber-100'
                }`}
              >
                <span className={`font-mono-num text-[10.5px] ${isOpen ? 'text-stone-900' : 'text-amber-400'}`}>
                  {ch.n}
                </span>
                <span>{ch.shortTitle}</span>
                <span className="flex items-center gap-0.5">
                  {labs.map((lab) => (
                    <i
                      key={lab.id}
                      className={`block h-1.5 w-1.5 rounded-full ${
                        lab.id === activeExp
                          ? isOpen
                            ? 'bg-stone-950'
                            : 'bg-amber-300'
                          : stamps.includes(lab.id)
                            ? 'bg-emerald-400'
                            : isOpen
                              ? 'bg-stone-900/35'
                              : 'bg-white/25'
                      }`}
                    />
                  ))}
                </span>
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => setOpenChapter(openChapter === 0 ? null : 0)}
            className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold transition cursor-pointer ${
              openChapter === 0
                ? 'bg-amber-400 text-stone-950'
                : 'bg-white/8 text-amber-200 hover:bg-white/15'
            }`}
          >
            <Layers className="h-3 w-3" /> 14项
          </button>
        </div>

        <div className="glass-panel hidden shrink-0 items-center gap-2 rounded-full px-3.5 py-1.5 text-xs lg:flex">
          <Compass className="h-3.5 w-3.5 text-amber-400" />
          <span className="text-stone-400">点击 3D 线路可断/合闸</span>
          <span className="h-3.5 w-px bg-white/15" />
          <span className="inline-flex items-center gap-1 font-mono-num font-bold text-amber-300">
            <Award className="h-3.5 w-3.5" />
            印章 {stamps.length} / {EXPERIMENTS.length}
          </span>
        </div>
      </div>
    </nav>
  );
};
