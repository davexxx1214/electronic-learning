import React, { useMemo, useState } from 'react';
import {
  Activity,
  Award,
  CheckCircle2,
  Cpu,
  Moon,
  Play,
  Search,
  ShieldCheck,
  Sliders,
  Sun,
  X,
  Zap,
} from 'lucide-react';
import { LAB_CATALOG, LAB_CATEGORIES, LabCategory } from '@/schema/labs';
import { useAppStore } from '@/store/useAppStore';

const categoryIcon: Record<LabCategory, React.ReactNode> = {
  relay: <Sliders className="h-4 w-4 md:h-5 md:w-5" />,
  principle: <Activity className="h-4 w-4 md:h-5 md:w-5" />,
  micro: <Cpu className="h-4 w-4 md:h-5 md:w-5" />,
};

/**
 * 专业工程实验台首页大厅：支持三板块切换、跨板块关键词检索、实训进度追踪与深浅色主题切换
 */
export const HomeLabHub: React.FC = () => {
  const {
    activeCategory,
    setActiveCategory,
    openLab,
    theme,
    toggleTheme,
    completedLabs,
  } = useAppStore();
  const [query, setQuery] = useState('');

  const trimmedQuery = query.trim().toLowerCase();
  const labs = useMemo(() => {
    if (trimmedQuery) {
      return LAB_CATALOG.filter(
        (l) =>
          l.title.toLowerCase().includes(trimmedQuery) ||
          l.subtitle.toLowerCase().includes(trimmedQuery)
      );
    }
    return LAB_CATALOG.filter((l) => l.category === activeCategory);
  }, [activeCategory, trimmedQuery]);

  const totalCount = LAB_CATALOG.length;
  const doneCount = completedLabs.length;
  const progressPct = Math.round((doneCount / totalCount) * 100);

  return (
    <div className="flex h-full flex-col bg-slate-100 overflow-hidden">
      {/* 顶部工业蓝标题栏 */}
      <header className="shrink-0 bg-gradient-to-r from-[#0e3459] via-[#154c7e] to-[#1a5d96] px-4 py-2.5 md:px-5 md:py-3 text-white shadow-sm">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="flex h-8 w-8 md:h-9 md:w-9 shrink-0 items-center justify-center rounded-md bg-amber-400/20 border border-amber-300/40 text-amber-300">
              <Zap className="h-4 w-4 md:h-5 md:w-5" />
            </div>
            <div className="min-w-0">
              <h1 className="truncate text-sm md:text-base font-bold tracking-wide">
                电力系统继电保护教学仿真实验台
              </h1>
              <p className="truncate text-[11px] md:text-xs text-sky-100/80">
                Web 专业工程实操版 · 纯前端零后台 · 12 项全量实验离线仿真
              </p>
            </div>
          </div>

          <div className="flex items-center justify-between sm:justify-end gap-2 text-[11px] md:text-xs">
            <span className="inline-flex items-center gap-1.5 rounded bg-emerald-500/20 border border-emerald-300/40 px-2.5 py-1 text-emerald-200 whitespace-nowrap">
              <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
              全量 {totalCount}/{totalCount} 就绪 · 已完成 {doneCount} 项
            </span>
            <button
              type="button"
              onClick={toggleTheme}
              title="切换浅色 / 护眼深色主题"
              className="inline-flex shrink-0 items-center gap-1 rounded bg-white/15 px-2.5 py-1 font-semibold text-white hover:bg-white/25"
            >
              {theme === 'dark' ? <Sun className="h-3.5 w-3.5 text-amber-300" /> : <Moon className="h-3.5 w-3.5" />}
              <span className="hidden sm:inline">{theme === 'dark' ? '浅色' : '深色'}</span>
            </button>
          </div>
        </div>
      </header>

      {/* 手机竖屏专属：顶部三板块水平切换标签栏 */}
      <nav className="grid shrink-0 grid-cols-3 gap-1.5 border-b border-slate-300 bg-slate-200/90 p-2 md:hidden">
        {LAB_CATEGORIES.map((cat) => {
          const active = cat.id === activeCategory && !trimmedQuery;
          const catLabs = LAB_CATALOG.filter((l) => l.category === cat.id);
          const catDone = catLabs.filter((l) => completedLabs.includes(l.id)).length;
          const shortName =
            cat.id === 'relay' ? '继电器' : cat.id === 'principle' ? '保护原理' : '微机保护';
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => {
                setQuery('');
                setActiveCategory(cat.id);
              }}
              className={`min-w-0 flex flex-col items-center justify-center rounded-md border px-1 py-1.5 text-center transition-all ${
                active
                  ? 'border-sky-600 bg-white text-sky-900 shadow-xs ring-1 ring-sky-500/30'
                  : 'border-slate-300 bg-slate-50 text-slate-700'
              }`}
            >
              <div className="flex max-w-full items-center gap-1 text-xs font-bold">
                <span className={`shrink-0 ${active ? 'text-sky-600' : 'text-slate-500'}`}>
                  {categoryIcon[cat.id]}
                </span>
                <span className="truncate">{shortName}</span>
              </div>
              <span className="mt-1 rounded bg-emerald-100 px-1.5 py-0.5 text-[10px] font-mono-num text-emerald-800">
                {catDone}/{catLabs.length} 完成
              </span>
            </button>
          );
        })}
      </nav>

      {/* 主体：桌面端左侧分类 + 右侧列表；手机端全宽单列滚动 */}
      <div className="flex flex-1 overflow-hidden">
        {/* 桌面端左侧分类导航 */}
        <aside className="hidden md:flex w-64 shrink-0 flex-col border-r border-slate-300 bg-slate-200/80 p-3 gap-2.5 overflow-y-auto">
          <div className="px-1 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
            实验教学板块
          </div>
          {LAB_CATEGORIES.map((cat) => {
            const active = cat.id === activeCategory && !trimmedQuery;
            const catLabs = LAB_CATALOG.filter((l) => l.category === cat.id);
            const catDone = catLabs.filter((l) => completedLabs.includes(l.id)).length;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  setQuery('');
                  setActiveCategory(cat.id);
                }}
                className={`group flex flex-col rounded-md border p-3.5 text-left transition-all ${
                  active
                    ? 'border-sky-600 bg-white text-sky-900 shadow-sm ring-1 ring-sky-500/30'
                    : 'border-slate-300 bg-slate-50/90 text-slate-700 hover:border-slate-400 hover:bg-white'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 font-bold text-sm">
                    <span className={active ? 'text-sky-600' : 'text-slate-500'}>
                      {categoryIcon[cat.id]}
                    </span>
                    {cat.name}
                  </div>
                  <span className="rounded bg-emerald-100 px-1.5 py-0.5 text-[11px] font-mono-num text-emerald-800">
                    {catDone}/{catLabs.length}
                  </span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-500">{cat.desc}</p>
              </button>
            );
          })}

          {/* 实训总进度卡片 */}
          <div className="mt-auto rounded-md border border-slate-300 bg-white p-3 text-xs text-slate-600 space-y-2">
            <div className="flex items-center justify-between font-semibold text-slate-800">
              <span className="flex items-center gap-1">
                <Award className="h-4 w-4 text-amber-500" />
                个人实训进度
              </span>
              <span className="font-mono-num text-sky-700">{progressPct}%</span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200">
              <div
                className="h-full rounded-full bg-gradient-to-r from-sky-500 to-emerald-500 transition-all"
                style={{ width: `${progressPct}%` }}
              />
            </div>
            <p className="leading-relaxed text-[11px] text-slate-500">
              所有电力短路求解、微机保护算法与 3D 沙盘均纯本地离线运行，无需登录服务器。
            </p>
          </div>
        </aside>

        {/* 右侧 / 手机主区域：搜索栏 + 实验卡片 */}
        <main className="flex-1 overflow-y-auto p-3.5 sm:p-5 md:p-6">
          <div className="mx-auto max-w-5xl">
            <div className="mb-3.5 flex flex-col gap-2.5 border-b border-slate-300 pb-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2 className="text-base md:text-lg font-bold text-slate-800">
                  {trimmedQuery
                    ? `搜索结果：“${query.trim()}”（共 ${labs.length} 项）`
                    : LAB_CATEGORIES.find((c) => c.id === activeCategory)?.name}
                </h2>
                <p className="mt-0.5 text-xs text-slate-500">
                  {trimmedQuery
                    ? '已跨三大教学板块检索匹配实验'
                    : LAB_CATEGORIES.find((c) => c.id === activeCategory)?.desc}
                </p>
              </div>

              {/* 跨板块快速搜索框 */}
              <div className="relative w-full sm:w-64">
                <Search className="pointer-events-none absolute left-2.5 top-2 h-3.5 w-3.5 text-slate-400" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="搜索实验（如 距离 / 差动 / DL-11）"
                  className="w-full rounded-md border border-slate-300 bg-white py-1.5 pl-8 pr-7 text-xs text-slate-800 placeholder:text-slate-400 focus:border-sky-500 focus:outline-none"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    className="absolute right-2 top-1.5 rounded p-0.5 text-slate-400 hover:text-slate-700"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>

            {labs.length === 0 ? (
              <div className="rounded-md border border-slate-200 bg-white py-12 text-center text-xs text-slate-400">
                未找到匹配的实验，请更换关键词或清空搜索框。
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                {labs.map((lab) => {
                  const isDone = completedLabs.includes(lab.id);
                  return (
                    <div
                      key={lab.id}
                      className="flex flex-col justify-between rounded-md border border-slate-300 bg-white p-3.5 md:p-4 shadow-xs transition-all hover:border-sky-500 hover:shadow-md"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="text-sm font-bold text-slate-900 leading-snug">
                            <span className="text-sky-700">{lab.code}</span> {lab.title}
                          </h3>
                          {isDone ? (
                            <span className="inline-flex shrink-0 items-center gap-1 rounded bg-emerald-600 px-2 py-0.5 text-[11px] font-semibold text-white">
                              <CheckCircle2 className="h-3 w-3" />
                              已完成
                            </span>
                          ) : (
                            <span className="inline-flex shrink-0 items-center gap-1 rounded bg-sky-50 border border-sky-200 px-2 py-0.5 text-[11px] font-medium text-sky-700">
                              可实操
                            </span>
                          )}
                        </div>
                        <p className="mt-2 text-xs leading-relaxed text-slate-600">{lab.subtitle}</p>
                      </div>

                      <div className="mt-3.5 flex items-center justify-between border-t border-slate-100 pt-2.5">
                        <span className="text-[11px] text-slate-400">
                          包含 {lab.objectives.length} 项教学目标 · 含公式速查
                        </span>
                        <button
                          type="button"
                          onClick={() => openLab(lab.id)}
                          className="inline-flex items-center gap-1.5 rounded bg-[#144c7e] px-3 py-1.5 text-xs font-semibold text-white shadow-xs hover:bg-[#0f3d66] active:scale-[0.98]"
                        >
                          <Play className="h-3.5 w-3.5 fill-current" />
                          进入实验台
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {/* 手机端底部进度摘要 */}
            <div className="mt-4 rounded-md border border-slate-300 bg-white/90 p-3 text-[11px] text-slate-600 md:hidden">
              <div className="flex items-center justify-between font-semibold text-slate-800">
                <span>个人实训进度：{doneCount} / {totalCount} 项</span>
                <span className="font-mono-num text-sky-700">{progressPct}%</span>
              </div>
              <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-200">
                <div className="h-full rounded-full bg-emerald-500" style={{ width: `${progressPct}%` }} />
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};
