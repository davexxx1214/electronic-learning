import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Compass,
  Keyboard,
  Moon,
  Sigma,
  Smartphone,
  Sun,
  X,
} from 'lucide-react';
import { LAB_CATALOG } from '@/schema/labs';
import { LAB_FORMULAS } from '@/schema/formulas';
import { useAppStore } from '@/store/useAppStore';
import { DL11Lab } from '@/components/labs/DL11Lab';
import { DS21Lab } from '@/components/labs/DS21Lab';
import { DXM2ALab } from '@/components/labs/DXM2ALab';
import { ThreeStageLab } from '@/components/labs/ThreeStageLab';
import { RCS941CheckLab } from '@/components/labs/RCS941CheckLab';
import { RCS978CheckLab } from '@/components/labs/RCS978CheckLab';
import { RCS915CheckLab } from '@/components/labs/RCS915CheckLab';
import { DualSourceLab } from '@/components/labs/DualSourceLab';
import { DistanceRingLab } from '@/components/labs/DistanceRingLab';
import { ThreeStageDesignLab } from '@/components/labs/ThreeStageDesignLab';
import { PilotBlockingLab } from '@/components/labs/PilotBlockingLab';
import { SubstationIntegratedLab } from '@/components/labs/SubstationIntegratedLab';

const ROTATE_HINT_KEY = 'puffin_rotate_hint_dismissed_v1';

/**
 * 统一专业实验台外壳：集成交互式分步引导条、双标签指导书/公式速查、实训打卡、快捷键与深浅色主题
 */
export const LabWorkbench: React.FC = () => {
  const {
    activeLabId,
    goHome,
    theme,
    toggleTheme,
    completedLabs,
    markLabCompleted,
  } = useAppStore();

  const [guideOpen, setGuideOpen] = useState(false);
  const [guideTab, setGuideTab] = useState<'steps' | 'formulas'>('steps');
  const [walkthroughOpen, setWalkthroughOpen] = useState(false);
  const [stepIdx, setStepIdx] = useState(0);
  const [shortcutsOpen, setShortcutsOpen] = useState(false);
  const [showRotateHint, setShowRotateHint] = useState(() => {
    if (typeof window === 'undefined') return false;
    return !localStorage.getItem(ROTATE_HINT_KEY);
  });

  const lab = LAB_CATALOG.find((l) => l.id === activeLabId);

  // 切换实验时重置分步引导序号
  useEffect(() => {
    setStepIdx(0);
  }, [activeLabId]);

  // 全局桌面键盘快捷键（输入控件聚焦时不拦截）
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

      if (e.key === 'Escape') {
        if (shortcutsOpen) setShortcutsOpen(false);
        else if (guideOpen) setGuideOpen(false);
        else if (walkthroughOpen) setWalkthroughOpen(false);
      } else if (e.key === 'g' || e.key === 'G') {
        setGuideOpen((v) => !v);
      } else if (e.key === 'w' || e.key === 'W') {
        setWalkthroughOpen((v) => !v);
      } else if (e.key === 't' || e.key === 'T') {
        toggleTheme();
      } else if (e.key === '?') {
        setShortcutsOpen((v) => !v);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [guideOpen, shortcutsOpen, walkthroughOpen, toggleTheme]);

  if (!lab) return null;

  const isCompleted = completedLabs.includes(lab.id);
  const formulas = LAB_FORMULAS[lab.id] ?? [];

  const renderLabBody = () => {
    switch (lab.id) {
      case 'relay-dl11':
        return <DL11Lab />;
      case 'relay-ds21':
        return <DS21Lab />;
      case 'relay-dxm2a':
        return <DXM2ALab />;
      case 'prin-three-stage':
        return <ThreeStageLab />;
      case 'prin-three-stage-design':
        return <ThreeStageDesignLab />;
      case 'prin-dual-source':
        return <DualSourceLab />;
      case 'prin-distance-ring':
        return <DistanceRingLab />;
      case 'prin-pilot-blocking':
        return <PilotBlockingLab />;
      case 'micro-rcs941-check':
        return <RCS941CheckLab />;
      case 'micro-rcs941-primary':
        return <SubstationIntegratedLab variant="line-941" />;
      case 'micro-rcs978-check':
        return <RCS978CheckLab />;
      case 'micro-rcs978-primary':
        return <SubstationIntegratedLab variant="trans-978" />;
      case 'micro-rcs915-check':
        return <RCS915CheckLab />;
      default:
        return null;
    }
  };

  return (
    <div className="relative flex h-full flex-col overflow-hidden bg-slate-100">
      {/* 顶部工业蓝实验台标题栏（适配桌面与手机窄屏） */}
      <header className="no-print flex h-11 shrink-0 items-center justify-between gap-2 bg-gradient-to-r from-[#0e3459] to-[#195a91] px-2.5 sm:px-3 text-white shadow-xs">
        <div className="flex items-center gap-2 min-w-0">
          <button
            type="button"
            onClick={goHome}
            className="inline-flex shrink-0 items-center gap-1 rounded bg-white/10 px-2 py-1 text-xs font-semibold hover:bg-white/20"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">返回大厅</span>
            <span className="sm:hidden">返回</span>
          </button>
          <span className="h-4 w-px shrink-0 bg-white/25" />
          <h1 className="truncate text-xs sm:text-sm font-bold tracking-wide">
            {lab.code} {lab.title}
          </h1>
        </div>

        <div className="flex shrink-0 items-center gap-1.5">
          {/* 交互式分步引导开关 */}
          <button
            type="button"
            onClick={() => setWalkthroughOpen((v) => !v)}
            title="开启/关闭交互式分步引导 (快捷键 W)"
            className={`inline-flex items-center gap-1 rounded px-2 py-1 text-xs font-semibold transition-colors ${
              walkthroughOpen
                ? 'bg-emerald-400 text-slate-950'
                : 'bg-white/15 text-white hover:bg-white/25'
            }`}
          >
            <Compass className="h-3.5 w-3.5" />
            <span className="hidden md:inline">分步引导</span>
          </button>

          {/* 指导书与公式抽屉 */}
          <button
            type="button"
            onClick={() => setGuideOpen((v) => !v)}
            title="实验指导书与公式速查 (快捷键 G)"
            className={`inline-flex items-center gap-1 rounded px-2 sm:px-2.5 py-1 text-xs font-semibold transition-colors ${
              guideOpen
                ? 'bg-amber-400 text-slate-900'
                : 'bg-white/15 text-white hover:bg-white/25'
            }`}
          >
            <BookOpen className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">指导与公式</span>
            <span className="sm:hidden">指导</span>
          </button>

          {/* 实验完成打卡 */}
          <button
            type="button"
            onClick={() => markLabCompleted(lab.id, !isCompleted)}
            title={isCompleted ? '已标记完成（点击可取消）' : '标记本实验已完成'}
            className={`hidden sm:inline-flex items-center gap-1 rounded px-2 py-1 text-xs font-semibold transition-colors ${
              isCompleted
                ? 'bg-emerald-500 text-white'
                : 'bg-white/15 text-white hover:bg-white/25'
            }`}
          >
            <CheckCircle2 className="h-3.5 w-3.5" />
            {isCompleted ? '已完成' : '打卡'}
          </button>

          {/* 主题切换 */}
          <button
            type="button"
            onClick={toggleTheme}
            title="切换浅色 / 深色主题 (快捷键 T)"
            className="inline-flex items-center justify-center rounded bg-white/15 p-1.5 text-white hover:bg-white/25"
          >
            {theme === 'dark' ? <Sun className="h-3.5 w-3.5 text-amber-300" /> : <Moon className="h-3.5 w-3.5" />}
          </button>

          {/* 快捷键速查 */}
          <button
            type="button"
            onClick={() => setShortcutsOpen(true)}
            title="快捷键速查 (?)"
            className="hidden lg:inline-flex items-center justify-center rounded bg-white/15 p-1.5 text-white hover:bg-white/25"
          >
            <Keyboard className="h-3.5 w-3.5" />
          </button>
        </div>
      </header>

      {/* 手机竖屏横屏友好轻提示（可关闭并永久记住） */}
      {showRotateHint && (
        <div className="no-print flex items-center justify-between gap-2 border-b border-sky-300 bg-sky-50 px-3 py-1.5 text-[11px] text-sky-900 md:hidden">
          <span className="flex items-center gap-1.5">
            <Smartphone className="h-3.5 w-3.5 shrink-0 rotate-90 text-sky-600" />
            手机支持竖屏上下滚动，横屏旋转可获得更宽原理图与录波视野
          </span>
          <button
            type="button"
            onClick={() => {
              setShowRotateHint(false);
              try {
                localStorage.setItem(ROTATE_HINT_KEY, '1');
              } catch {
                // ignore
              }
            }}
            className="shrink-0 rounded p-0.5 text-sky-700 hover:bg-sky-200"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      {/* 交互式分步引导浮条（不遮挡画布，逐条推进操作） */}
      {walkthroughOpen && (
        <div className="no-print flex flex-wrap items-center justify-between gap-2 border-b border-emerald-400 bg-emerald-50 px-3 py-2 text-xs text-emerald-950">
          <div className="flex items-center gap-2 min-w-0 flex-1">
            <span className="shrink-0 rounded bg-emerald-600 px-2 py-0.5 font-mono-num font-bold text-white">
              步骤 {stepIdx + 1} / {lab.guideSteps.length}
            </span>
            <span className="leading-snug font-medium">{lab.guideSteps[stepIdx]}</span>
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
            {stepIdx < lab.guideSteps.length - 1 ? (
              <button
                type="button"
                onClick={() => setStepIdx((i) => Math.min(lab.guideSteps.length - 1, i + 1))}
                className="inline-flex items-center gap-0.5 rounded bg-emerald-600 px-2.5 py-1 font-semibold text-white hover:bg-emerald-700"
              >
                下一步 <ChevronRight className="h-3.5 w-3.5" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  markLabCompleted(lab.id, true);
                  setWalkthroughOpen(false);
                }}
                className="inline-flex items-center gap-1 rounded bg-emerald-600 px-2.5 py-1 font-semibold text-white hover:bg-emerald-700"
              >
                <CheckCircle2 className="h-3.5 w-3.5" /> 完成并打卡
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
        {renderLabBody()}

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

            {/* 抽屉双标签 */}
            <div className="grid grid-cols-2 border-b border-slate-200 bg-slate-100 text-xs font-semibold">
              <button
                type="button"
                onClick={() => setGuideTab('steps')}
                className={`flex items-center justify-center gap-1 py-2 border-b-2 ${
                  guideTab === 'steps' ? 'border-sky-600 bg-white text-sky-800' : 'border-transparent text-slate-600'
                }`}
              >
                <BookOpen className="h-3.5 w-3.5" /> 实操步骤
              </button>
              <button
                type="button"
                onClick={() => setGuideTab('formulas')}
                className={`flex items-center justify-center gap-1 py-2 border-b-2 ${
                  guideTab === 'formulas' ? 'border-sky-600 bg-white text-sky-800' : 'border-transparent text-slate-600'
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
                      {lab.objectives.map((obj, idx) => (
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
                      {lab.guideSteps.map((step, idx) => (
                        <li key={idx} className="flex items-start gap-2 rounded border border-slate-200 bg-slate-50 p-2.5 leading-relaxed">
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
                    <div key={i} className="rounded-md border border-sky-200 bg-sky-50/60 p-3 space-y-1.5">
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

            {/* 抽屉底部快捷打卡按钮 */}
            <div className="border-t border-slate-200 bg-slate-50 p-3">
              <button
                type="button"
                onClick={() => markLabCompleted(lab.id, !isCompleted)}
                className={`flex w-full items-center justify-center gap-1.5 rounded py-2 text-xs font-bold transition ${
                  isCompleted
                    ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                    : 'bg-[#144c7e] text-white hover:bg-[#0f3d66]'
                }`}
              >
                <CheckCircle2 className="h-4 w-4" />
                {isCompleted ? '本实验已打卡完成（点击取消）' : '标记本实验已完成'}
              </button>
            </div>
          </div>
        )}

        {/* 键盘快捷键弹窗 */}
        {shortcutsOpen && (
          <div
            onClick={() => setShortcutsOpen(false)}
            className="no-print fixed inset-0 z-40 flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-xs"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-sm rounded-lg border border-slate-300 bg-white p-4 shadow-xl text-xs"
            >
              <div className="mb-3 flex items-center justify-between border-b border-slate-200 pb-2">
                <span className="flex items-center gap-1.5 font-bold text-sm text-slate-800">
                  <Keyboard className="h-4 w-4 text-sky-700" />
                  实验台键盘快捷键
                </span>
                <button type="button" onClick={() => setShortcutsOpen(false)} className="rounded p-1 hover:bg-slate-100">
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="space-y-2 font-mono-num">
                {[
                  { key: 'W', desc: '开启 / 关闭交互式分步引导条' },
                  { key: 'G', desc: '打开 / 收起实验指导书与公式速查' },
                  { key: 'T', desc: '切换专业浅色 / 护眼深色主题' },
                  { key: '?', desc: '显示本快捷键速查弹窗' },
                  { key: 'Esc', desc: '关闭当前抽屉或弹窗' },
                ].map((row) => (
                  <div key={row.key} className="flex items-center justify-between border-b border-slate-100 py-1">
                    <span className="font-sans text-slate-600">{row.desc}</span>
                    <kbd className="rounded border border-slate-300 bg-slate-100 px-2 py-0.5 font-bold text-slate-800">
                      {row.key}
                    </kbd>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
