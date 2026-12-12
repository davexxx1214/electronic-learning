import React, { useEffect, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Compass,
  Moon,
  Sigma,
  Sun,
  X,
  Zap,
} from 'lucide-react';
import { LAB_FORMULAS } from '@/schema/formulas';
import { RCS978CheckLab } from '@/components/labs/RCS978CheckLab';

const THEME_STORAGE_KEY = 'transformer_protect_theme_v1';

const OBJECTIVES = [
  '掌握变压器差动保护差流 Id 与制动电流 Ir 的矢量计算原理及比率制动特性曲线。',
  '验证区外大电流穿越性故障下比率制动可靠不误动、区内短路迅速出口跳闸。',
  '验证空载合闸励磁涌流（二次谐波 ≥ 15%）可靠闭锁比率差动，而差动速断不受谐波闭锁。',
];

const GUIDE_STEPS = [
  '在 6V6I 测试仪点击“正常穿越负荷”与“区外大电流穿越”，观察 Id-Ir 图中工作点位于制动区不误动。',
  '点击“区内故障 (差动动作)”，观察工作点进入红色动作区，装置跳高压侧/低压侧红灯点亮。',
  '点击“励磁涌流 (22%谐波)”，观察谐波闭锁灯亮起且比率差动被可靠闭锁；手动拉低谐波占比至 14% 以下验证解锁动作。',
  '点击“差动速断”与“模拟重瓦斯”，检验速断与非电量保护的快速出口。',
];

/**
 * 变压器保护装置定值检验 · 独立单页应用（无大厅返回，深度适配手机与桌面屏幕）
 */
export const TransformerApp: React.FC = () => {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      if (saved === 'dark') return 'dark';
    } catch {
      // ignore
    }
    return 'light';
  });

  const [guideOpen, setGuideOpen] = useState(false);
  const [guideTab, setGuideTab] = useState<'steps' | 'formulas'>('steps');
  const [walkthroughOpen, setWalkthroughOpen] = useState(false);
  const [stepIdx, setStepIdx] = useState(0);

  const formulas = LAB_FORMULAS['micro-rcs978-check'] ?? [];

  useEffect(() => {
    document.documentElement.classList.toggle('theme-dark', theme === 'dark');
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // ignore
    }
  }, [theme]);

  const toggleTheme = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));

  return (
    <div className="relative flex h-[100dvh] w-full flex-col overflow-hidden bg-slate-100">
      {/* 顶部工业蓝单页标题栏（无返回大厅按钮，精简适配手机窄屏） */}
      <header className="no-print flex h-12 sm:h-11 shrink-0 items-center justify-between gap-2 bg-gradient-to-r from-[#0e3459] to-[#195a91] px-3 text-white shadow-xs">
        <div className="flex items-center gap-2 min-w-0">
          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded bg-amber-400/20 text-amber-300">
            <Zap className="h-3.5 w-3.5" />
          </span>
          <h1 className="truncate text-sm font-bold tracking-wide">
            变压器保护装置定值检验
          </h1>
        </div>

        <div className="flex shrink-0 items-center gap-1.5">
          <button
            type="button"
            onClick={() => setWalkthroughOpen((v) => !v)}
            title="开启/关闭交互式分步引导"
            className={`inline-flex items-center gap-1 rounded px-2 py-1.5 sm:py-1 text-xs font-semibold transition-colors ${
              walkthroughOpen
                ? 'bg-emerald-400 text-slate-950'
                : 'bg-white/15 text-white hover:bg-white/25'
            }`}
          >
            <Compass className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">分步引导</span>
          </button>

          <button
            type="button"
            onClick={() => setGuideOpen((v) => !v)}
            title="实验指导书与公式速查"
            className={`inline-flex items-center gap-1 rounded px-2.5 py-1.5 sm:py-1 text-xs font-semibold transition-colors ${
              guideOpen
                ? 'bg-amber-400 text-slate-900'
                : 'bg-white/15 text-white hover:bg-white/25'
            }`}
          >
            <BookOpen className="h-3.5 w-3.5" />
            <span>指导</span>
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            title="切换浅色 / 深色主题"
            className="inline-flex items-center justify-center rounded bg-white/15 p-1.5 text-white hover:bg-white/25"
          >
            {theme === 'dark' ? (
              <Sun className="h-3.5 w-3.5 text-amber-300" />
            ) : (
              <Moon className="h-3.5 w-3.5" />
            )}
          </button>
        </div>
      </header>

      {/* 交互式分步引导浮条 */}
      {walkthroughOpen && (
        <div className="no-print flex flex-wrap items-center justify-between gap-2 border-b border-emerald-400 bg-emerald-50 px-3 py-2 text-xs text-emerald-950">
          <div className="flex items-start sm:items-center gap-2 min-w-0 flex-1">
            <span className="shrink-0 rounded bg-emerald-600 px-2 py-0.5 font-mono-num font-bold text-white">
              步骤 {stepIdx + 1}/{GUIDE_STEPS.length}
            </span>
            <span className="leading-snug font-medium">{GUIDE_STEPS[stepIdx]}</span>
          </div>
          <div className="flex shrink-0 items-center gap-1.5">
            <button
              type="button"
              disabled={stepIdx === 0}
              onClick={() => setStepIdx((i) => Math.max(0, i - 1))}
              className="inline-flex items-center gap-0.5 rounded border border-emerald-300 bg-white px-2 py-1 font-semibold text-emerald-800 hover:bg-emerald-100 disabled:opacity-40"
            >
              <ChevronLeft className="h-3.5 w-3.5" /> 上一步
            </button>
            {stepIdx < GUIDE_STEPS.length - 1 ? (
              <button
                type="button"
                onClick={() => setStepIdx((i) => Math.min(GUIDE_STEPS.length - 1, i + 1))}
                className="inline-flex items-center gap-0.5 rounded bg-emerald-600 px-2.5 py-1 font-semibold text-white hover:bg-emerald-700"
              >
                下一步 <ChevronRight className="h-3.5 w-3.5" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setWalkthroughOpen(false)}
                className="inline-flex items-center gap-1 rounded bg-emerald-600 px-2.5 py-1 font-semibold text-white hover:bg-emerald-700"
              >
                <CheckCircle2 className="h-3.5 w-3.5" /> 完成引导
              </button>
            )}
            <button
              type="button"
              onClick={() => setWalkthroughOpen(false)}
              className="rounded p-1 text-emerald-700 hover:bg-emerald-200"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* 实验主体区 */}
      <div className="relative flex-1 overflow-hidden">
        <RCS978CheckLab standalone />

        {/* 实验指导书 & 核心公式速查抽屉 */}
        {guideOpen && (
          <div className="no-print absolute right-0 top-0 z-30 flex h-full w-96 max-w-full flex-col border-l border-slate-300 bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-4 py-2.5">
              <div className="flex items-center gap-2 font-bold text-sm text-slate-800">
                <BookOpen className="h-4 w-4 text-sky-700" />
                实验指导书与公式速查
              </div>
              <button
                type="button"
                onClick={() => setGuideOpen(false)}
                className="rounded p-1 text-slate-500 hover:bg-slate-200"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="grid grid-cols-2 border-b border-slate-200 bg-slate-100 text-xs font-semibold">
              <button
                type="button"
                onClick={() => setGuideTab('steps')}
                className={`flex items-center justify-center gap-1 py-2 border-b-2 ${
                  guideTab === 'steps'
                    ? 'border-sky-600 bg-white text-sky-800'
                    : 'border-transparent text-slate-600'
                }`}
              >
                <BookOpen className="h-3.5 w-3.5" /> 实操步骤
              </button>
              <button
                type="button"
                onClick={() => setGuideTab('formulas')}
                className={`flex items-center justify-center gap-1 py-2 border-b-2 ${
                  guideTab === 'formulas'
                    ? 'border-sky-600 bg-white text-sky-800'
                    : 'border-transparent text-slate-600'
                }`}
              >
                <Sigma className="h-3.5 w-3.5" /> 核心公式 ({formulas.length})
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 text-xs space-y-4">
              {guideTab === 'steps' ? (
                <>
                  <div>
                    <h3 className="font-bold text-slate-800">一、实验目的</h3>
                    <ul className="mt-2 space-y-1.5 text-slate-600">
                      {OBJECTIVES.map((obj, idx) => (
                        <li key={idx} className="flex items-start gap-1.5 leading-relaxed">
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                          <span>{obj}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-800">二、推荐实操步骤</h3>
                    <ol className="mt-2 space-y-2 text-slate-600">
                      {GUIDE_STEPS.map((step, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2 rounded border border-slate-200 bg-slate-50 p-2.5 leading-relaxed"
                        >
                          <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-sky-700 text-[11px] font-bold text-white">
                            {idx + 1}
                          </span>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                </>
              ) : (
                <div className="space-y-3">
                  {formulas.map((fc, i) => (
                    <div
                      key={i}
                      className="rounded-md border border-sky-200 bg-sky-50/60 p-3 space-y-1.5"
                    >
                      <div className="font-bold text-sky-900">{fc.title}</div>
                      <div className="rounded bg-slate-900 px-2.5 py-1.5 font-mono-num text-[11.5px] font-semibold text-amber-300">
                        {fc.formula}
                      </div>
                      <p className="text-[11px] leading-relaxed text-slate-600">{fc.note}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default TransformerApp;
