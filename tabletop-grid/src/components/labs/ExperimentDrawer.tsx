import React, { useEffect, useMemo } from 'react';
import {
  AlertTriangle,
  Award,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Flame,
  RotateCcw,
  Sliders,
  Zap,
} from 'lucide-react';
import { CHAPTERS, EXPERIMENTS, SeqConnectionMode, useGridStore } from '@/store/useGridStore';
import { BusId, LineId } from '@/core/powerFlow';
import {
  ShortCircuitType,
  evaluateReactiveComp,
  solveShortCircuitSymmetrical,
  solveTransientStability,
} from '@/core/powerAnalysis';
import {
  EqualAreaSwingChart,
  FrequencyScopeChart,
  PowerTriangleChart,
  SymmetricalPhasorChart,
} from '@/components/instruments/Charts';
import {
  BalancePanel,
  EconomicDispatchPanel,
  NewtonRaphsonPanel,
  PVStabilityPanel,
  PerUnitPanel,
  ThreePhaseShortPanel,
  UHVPanel,
  VoltageDropPanel,
  YBusPanel,
} from '@/components/labs/ExtendedPanels';

const EXPECTED_SEQ_CONN: Record<ShortCircuitType, SeqConnectionMode> = {
  AG: 'series',
  BC: 'pos_neg_parallel',
  BCG: 'parallel',
  ABC: 'pos_only',
};

const SEQ_CONN_OPTIONS: { id: SeqConnectionMode; label: string; desc: string }[] = [
  { id: 'series', label: '三序串联', desc: 'I1 = I2 = I0' },
  { id: 'pos_neg_parallel', label: '正负序并联', desc: 'I1 = -I2, I0 = 0' },
  { id: 'parallel', label: '三序并联', desc: 'U1 = U2 = U0' },
  { id: 'pos_only', label: '仅正序短路', desc: 'I2 = I0 = 0' },
];

/**
 * 右侧悬浮半透明毛玻璃实验台：完整承接 6 大章 × 14 个《电力系统分析》展开子实验
 */
export const ExperimentDrawer: React.FC = () => {
  const {
    activeExp,
    stamps,
    panelCollapsed,
    togglePanel,
    setActiveExp,
    grid,
    flow,
    freq,
    faultActive,
    faultBus,
    faultType,
    faultDistPct,
    faultRfOhm,
    seqConnMode,
    transientPmPu,
    transientClearSec,
    transientInertiaH,
    transientSawUnstable,
    toggleLine,
    setBusCap,
    setBusGen,
    resetGrid,
    tickFrequency,
    setFreqControl,
    triggerUnitTrip,
    resetFrequency,
    setFaultConfig,
    setTransientConfig,
    unlockStamp,
  } = useGridStore();

  const meta = EXPERIMENTS.find((e) => e.id === activeExp) ?? EXPERIMENTS[0];
  const chapter = CHAPTERS.find((c) => c.n === meta.chapter) ?? CHAPTERS[0];
  const isStamped = stamps.includes(activeExp);
  const expPos = EXPERIMENTS.findIndex((e) => e.id === activeExp);
  const prevExp = expPos > 0 ? EXPERIMENTS[expPos - 1] : null;
  const nextExp = expPos < EXPERIMENTS.length - 1 ? EXPERIMENTS[expPos + 1] : null;

  // 09. 调频实验激活时以 100ms 驱动摇摆方程实时积分
  useEffect(() => {
    if (activeExp !== 'freq') return;
    const id = window.setInterval(() => tickFrequency(0.1), 100);
    return () => window.clearInterval(id);
  }, [activeExp, tickFrequency]);

  // 02. 复功率与功率因数
  const reactiveData = useMemo(
    () =>
      evaluateReactiveComp(
        grid.buses.B4.pLoadMw,
        grid.buses.B4.qLoadMvar,
        grid.buses.B4.qCapMvar
      ),
    [grid.buses.B4]
  );

  // 12. 对称分量短路计算
  const scData = useMemo(
    () => solveShortCircuitSymmetrical(faultType, faultDistPct, faultRfOhm),
    [faultType, faultDistPct, faultRfOhm]
  );
  const seqMatched = seqConnMode === EXPECTED_SEQ_CONN[faultType];

  useEffect(() => {
    if (activeExp === 'seq' && faultActive && faultType === 'AG' && seqMatched) {
      unlockStamp('seq');
    }
  }, [activeExp, faultActive, faultType, seqMatched, unlockStamp]);

  // 13. 等面积定则与极限切除角
  const transData = useMemo(
    () =>
      solveTransientStability({
        pmPu: transientPmPu,
        clearTimeSec: transientClearSec,
        inertiaH: transientInertiaH,
      }),
    [transientPmPu, transientClearSec, transientInertiaH]
  );

  useEffect(() => {
    if (activeExp !== 'eac') return;
    if (!transData.stable && !transientSawUnstable) {
      setTransientConfig({ transientSawUnstable: true });
    } else if (transData.stable && transientSawUnstable) {
      unlockStamp('eac');
    }
  }, [activeExp, transData.stable, transientSawUnstable, setTransientConfig, unlockStamp]);

  if (panelCollapsed) {
    return (
      <>
        <button
          type="button"
          onClick={togglePanel}
          className="glass-panel fixed right-4 top-4 z-30 hidden items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold text-amber-200 hover:bg-stone-800/90 md:flex cursor-pointer"
        >
          <Sliders className="h-3.5 w-3.5" />
          展开实验仪表盘
        </button>
        <button
          type="button"
          onClick={togglePanel}
          className="glass-panel fixed bottom-3.5 left-1/2 z-30 flex -translate-x-1/2 items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold text-amber-200 shadow-lg md:hidden"
        >
          <Sliders className="h-3.5 w-3.5" />
          展开实验控制与仪表盘
        </button>
      </>
    );
  }

  return (
    <aside className="glass-panel z-30 flex min-h-0 flex-1 w-full flex-col overflow-hidden border-t border-amber-500/30 text-stone-100 md:fixed md:right-3.5 md:top-3.5 md:bottom-16 md:w-[372px] md:flex-none md:rounded-xl md:border">
      {/* 顶部标题与所属章节（桌面端完整头部） */}
      <div className="hidden items-start justify-between gap-2 border-b border-amber-500/20 bg-black/30 px-4 py-3 md:flex">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-mono-num text-amber-300">
            <span>
              第{chapter.n}章 · 实验 {String(meta.index).padStart(2, '0')} / {EXPERIMENTS.length}
            </span>
            {isStamped && (
              <span className="inline-flex items-center gap-0.5 rounded-full bg-emerald-500/20 px-2 py-0.5 text-[10px] font-bold text-emerald-300">
                <Award className="h-3 w-3" /> 已获印章
              </span>
            )}
          </div>
          <h2 className="mt-0.5 font-serif-title text-base font-bold text-amber-50">{meta.title}</h2>
          <p className="mt-0.5 text-[11px] leading-snug text-stone-400">{meta.subtitle}</p>
        </div>
        <button
          type="button"
          onClick={togglePanel}
          title="收起仪表盘欣赏全屏 3D 沙盘"
          className="rounded p-1 text-stone-400 hover:bg-white/10 hover:text-amber-200 cursor-pointer"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>

      {/* 实验目标提示条 */}
      <div
        className={`flex shrink-0 items-start gap-2 border-b px-3.5 py-2 text-[11px] ${
          isStamped
            ? 'border-emerald-500/25 bg-emerald-950/35 text-emerald-200'
            : 'border-amber-500/15 bg-amber-950/25 text-amber-200/90'
        }`}
      >
        {isStamped ? (
          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
        ) : (
          <Zap className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-400" />
        )}
        <span>{isStamped ? `目标达成！${meta.goalText}` : `目标：${meta.goalText}`}</span>
      </div>

      {/* 实验专属交互区（可滚） */}
      <div className="flex-1 space-y-3 overflow-y-auto px-3.5 py-3">
        {/* 01. 实时平衡与单线图 */}
        {activeExp === 'balance' && <BalancePanel />}

        {/* 02. 复功率与功率因数 */}
        {activeExp === 'pf' && (
          <div className="space-y-3">
            <PowerTriangleChart data={reactiveData} />

            <div className="space-y-2.5 rounded-lg border border-white/10 bg-white/[0.03] p-2.5 text-xs">
              <div>
                <div className="mb-1 flex justify-between">
                  <span className="text-stone-300">重工业站 (B4) 并联电容器 Qc</span>
                  <span className="font-mono-num font-bold text-emerald-300">{grid.buses.B4.qCapMvar} Mvar</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={48}
                  step={2}
                  value={grid.buses.B4.qCapMvar}
                  onChange={(e) => setBusCap('B4', Number(e.target.value))}
                  className="w-full accent-emerald-400"
                />
                <div className="mt-1 flex gap-1.5">
                  {[0, 12, 24, 36].map((q) => (
                    <button
                      key={q}
                      type="button"
                      onClick={() => setBusCap('B4', q)}
                      className="flex-1 rounded border border-white/15 bg-white/5 py-1 font-mono-num text-[10.5px] text-stone-200 hover:bg-emerald-500/20"
                    >
                      {q === 0 ? '全切' : `${q} Mvar`}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="mb-1 flex justify-between">
                  <span className="text-stone-300">山谷小镇 (B3) 并联电容器 Qc</span>
                  <span className="font-mono-num font-bold text-emerald-300">{grid.buses.B3.qCapMvar} Mvar</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={30}
                  step={2}
                  value={grid.buses.B3.qCapMvar}
                  onChange={(e) => setBusCap('B3', Number(e.target.value))}
                  className="w-full accent-emerald-400"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 rounded-lg border border-white/10 bg-black/30 p-2.5 font-mono-num text-[11px]">
              <div>
                <div className="text-stone-400">重工业站功率因数</div>
                <div className="mt-0.5 text-sm font-bold text-emerald-300">
                  cosφ = {flow.buses.B4.powerFactor.toFixed(3)}
                </div>
              </div>
              <div>
                <div className="text-stone-400">实际发出无功 (∝V²)</div>
                <div className="mt-0.5 text-sm font-bold text-amber-300">
                  {(grid.buses.B4.qCapMvar * flow.buses.B4.vPu * flow.buses.B4.vPu).toFixed(1)} Mvar
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 03. 标幺值 */}
        {activeExp === 'pu' && <PerUnitPanel />}

        {/* 04. 节点导纳矩阵 */}
        {activeExp === 'ybus' && <YBusPanel />}

        {/* 05. 电压降落与功率传输 */}
        {activeExp === 'drop' && <VoltageDropPanel />}

        {/* 06. 潮流方程与牛顿-拉夫逊法 */}
        {activeExp === 'nr' && <NewtonRaphsonPanel />}

        {/* 07. N-1 静态安全校核 */}
        {activeExp === 'n1' && (
          <div className="space-y-3">
            <p className="text-[11px] leading-relaxed text-stone-300">
              点击 3D 沙盘中的高压线或下方线路开关进行 N−1 断线校核，观察全网潮流重分布与过载预警（迭代 {flow.iterations} 次收敛）。
            </p>

            <div className="space-y-1.5">
              {(Object.keys(flow.lines) as LineId[]).map((lid) => {
                const lr = flow.lines[lid];
                return (
                  <button
                    key={lid}
                    type="button"
                    onClick={() => toggleLine(lid)}
                    className={`w-full rounded-lg border px-2.5 py-2 text-left transition ${
                      !lr.closed
                        ? 'border-stone-600/50 bg-stone-900/70 opacity-75'
                        : lr.overloaded
                          ? 'border-rose-500/60 bg-rose-950/40'
                          : 'border-white/10 bg-black/30 hover:border-amber-400/40'
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-stone-100">
                        <span className="font-mono-num text-amber-300">{lid}</span> {lr.name}
                      </span>
                      <span
                        className={`rounded px-1.5 py-0.5 font-mono-num text-[10px] font-bold ${
                          !lr.closed
                            ? 'bg-stone-700 text-stone-300'
                            : lr.overloaded
                              ? 'bg-rose-500/30 text-rose-200'
                              : 'bg-emerald-500/20 text-emerald-300'
                        }`}
                      >
                        {!lr.closed ? '已断开' : `负载 ${lr.loadingPct.toFixed(1)}%`}
                      </span>
                    </div>
                    <div className="mt-1 flex justify-between font-mono-num text-[10.5px] text-stone-400">
                      <span>P = {lr.pFromMw >= 0 ? `+${lr.pFromMw}` : lr.pFromMw} MW</span>
                      <span>Q = {lr.qFromMvar} Mvar</span>
                      <span>损 {lr.pLossMw} MW</span>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="rounded-lg border border-white/10 bg-white/[0.03] p-2.5 text-xs">
              <div className="mb-1 flex justify-between">
                <span className="text-stone-300">水风电站 (B2) 再调度出力</span>
                <span className="font-mono-num font-bold text-amber-300">{grid.buses.B2.pGenMw} MW</span>
              </div>
              <input
                type="range"
                min={10}
                max={95}
                step={5}
                value={grid.buses.B2.pGenMw}
                onChange={(e) => setBusGen('B2', Number(e.target.value))}
                className="w-full accent-amber-400"
              />
            </div>

            <button
              type="button"
              onClick={resetGrid}
              className="flex w-full items-center justify-center gap-1.5 rounded-lg border border-white/15 bg-white/5 py-1.5 text-xs text-stone-200 hover:bg-white/10"
            >
              <RotateCcw className="h-3.5 w-3.5" /> 恢复全部线路合闸
            </button>
          </div>
        )}

        {/* 08. 长线路、自然功率与特高压 */}
        {activeExp === 'uhv' && <UHVPanel />}

        {/* 09. 频率：惯量、一次调频与二次调频 */}
        {activeExp === 'freq' && (
          <div className="space-y-3">
            <FrequencyScopeChart history={freq.history} currentHz={freq.freqHz} />

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={triggerUnitTrip}
                className="flex items-center justify-center gap-1.5 rounded-lg border border-rose-500/50 bg-rose-500/20 px-2.5 py-2 text-xs font-bold text-rose-200 hover:bg-rose-500/30"
              >
                <AlertTriangle className="h-3.5 w-3.5" /> 模拟大机组跳闸
              </button>
              <button
                type="button"
                onClick={resetFrequency}
                className="flex items-center justify-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-2.5 py-2 text-xs text-stone-200 hover:bg-white/10"
              >
                <RotateCcw className="h-3.5 w-3.5" /> 重置 50.00 Hz
              </button>
            </div>

            <div className="space-y-2.5 rounded-lg border border-white/10 bg-white/[0.03] p-2.5 text-xs">
              <div>
                <div className="mb-1 flex justify-between">
                  <span className="text-stone-300">二次调频 · 火电出力设定</span>
                  <span className="font-mono-num font-bold text-amber-300">{freq.thermalSetMw.toFixed(0)} MW</span>
                </div>
                <input
                  type="range"
                  min={40}
                  max={160}
                  step={1}
                  value={freq.thermalSetMw}
                  onChange={(e) => setFreqControl({ thermalSetMw: Number(e.target.value) })}
                  className="w-full accent-amber-400"
                />
              </div>

              <div>
                <div className="mb-1 flex justify-between">
                  <span className="text-stone-300">二次调频 · 水风出力设定</span>
                  <span className="font-mono-num font-bold text-sky-300">{freq.hydroSetMw.toFixed(0)} MW</span>
                </div>
                <input
                  type="range"
                  min={20}
                  max={110}
                  step={1}
                  value={freq.hydroSetMw}
                  onChange={(e) => setFreqControl({ hydroSetMw: Number(e.target.value) })}
                  className="w-full accent-sky-400"
                />
              </div>

              <div>
                <div className="mb-1 flex justify-between">
                  <span className="text-stone-300">系统等值飞轮惯量常数 H</span>
                  <span className="font-mono-num font-bold text-stone-200">{freq.inertiaH.toFixed(1)} s</span>
                </div>
                <input
                  type="range"
                  min={1.5}
                  max={8.0}
                  step={0.5}
                  value={freq.inertiaH}
                  onChange={(e) => setFreqControl({ inertiaH: Number(e.target.value) })}
                  className="w-full accent-stone-300"
                />
              </div>

              <label className="flex cursor-pointer items-center justify-between pt-1">
                <span className="text-stone-300">投入一次调频有差调速器 (R={freq.droopPct}%)</span>
                <input
                  type="checkbox"
                  checked={freq.primaryEnabled}
                  onChange={(e) => setFreqControl({ primaryEnabled: e.target.checked })}
                  className="h-4 w-4 accent-emerald-400"
                />
              </label>
            </div>
          </div>
        )}

        {/* 10. 经济调度与等微增率准则 */}
        {activeExp === 'ed' && <EconomicDispatchPanel />}

        {/* 11. 三相短路的暂态过程 */}
        {activeExp === 'sc' && <ThreePhaseShortPanel />}

        {/* 12. 对称分量与故障序网连接 */}
        {activeExp === 'seq' && (
          <div className="space-y-3">
            <SymmetricalPhasorChart data={scData} />

            {/* 故障类型选择 */}
            <div className="grid grid-cols-4 gap-1.5 text-xs">
              {(['AG', 'BC', 'BCG', 'ABC'] as ShortCircuitType[]).map((ft) => (
                <button
                  key={ft}
                  type="button"
                  onClick={() => setFaultConfig({ faultType: ft, faultActive: true })}
                  className={`rounded-lg border py-1.5 font-mono-num font-bold transition ${
                    faultType === ft
                      ? 'border-rose-400 bg-rose-500/30 text-rose-100'
                      : 'border-white/10 bg-black/30 text-stone-300 hover:bg-white/10'
                  }`}
                >
                  {ft}
                </button>
              ))}
            </div>

            {/* 三序网拓扑接线板（还原原站“给正/负/零序接跳线”） */}
            <div className="space-y-1.5 rounded-lg border border-amber-500/25 bg-black/30 p-2.5 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-semibold text-amber-200">故障序网连接方式</span>
                <span className={`font-mono-num text-[10.5px] font-bold ${seqMatched ? 'text-emerald-400' : 'text-amber-300'}`}>
                  {seqMatched ? '✓ 序网接线正确' : '请匹配该故障的序网接法'}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-1.5">
                {SEQ_CONN_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setFaultConfig({ seqConnMode: opt.id, faultActive: true })}
                    className={`rounded-lg border px-2 py-1.5 text-left transition ${
                      seqConnMode === opt.id
                        ? 'border-amber-400 bg-amber-500/20 text-amber-100'
                        : 'border-white/10 bg-white/5 text-stone-300 hover:bg-white/10'
                    }`}
                  >
                    <div className="font-semibold">{opt.label}</div>
                    <div className="font-mono-num text-[10px] opacity-75">{opt.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2 rounded-lg border border-white/10 bg-white/[0.03] p-2.5 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-stone-300">故障点 3D 电弧位置</span>
                <select
                  value={faultBus}
                  onChange={(e) => setFaultConfig({ faultBus: e.target.value as BusId })}
                  className="rounded border border-white/15 bg-stone-900 px-2 py-1 font-mono-num text-xs text-amber-200"
                >
                  {(['B3', 'B4', 'B5'] as BusId[]).map((bid) => (
                    <option key={bid} value={bid}>
                      {bid} {grid.buses[bid].name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <div className="mb-1 flex justify-between">
                  <span className="text-stone-300">故障距离线路首端</span>
                  <span className="font-mono-num font-bold text-amber-300">{faultDistPct}%</span>
                </div>
                <input
                  type="range"
                  min={5}
                  max={95}
                  step={5}
                  value={faultDistPct}
                  onChange={(e) => setFaultConfig({ faultDistPct: Number(e.target.value) })}
                  className="w-full accent-rose-400"
                />
              </div>
            </div>

            <button
              type="button"
              onClick={() => setFaultConfig({ faultActive: !faultActive })}
              className={`flex w-full items-center justify-center gap-1.5 rounded-lg border py-2 text-xs font-bold ${
                faultActive
                  ? 'border-rose-400/60 bg-rose-500/25 text-rose-100'
                  : 'border-emerald-400/40 bg-emerald-500/15 text-emerald-200'
              }`}
            >
              <Flame className="h-3.5 w-3.5" />
              {faultActive ? '故障电弧注入中（点击切除故障）' : '点击重新注入短路故障'}
            </button>
          </div>
        )}

        {/* 13. 等面积定则与极限切除角 */}
        {activeExp === 'eac' && (
          <div className="space-y-3">
            <EqualAreaSwingChart data={transData} pmPu={transientPmPu} />

            <div className="space-y-2.5 rounded-lg border border-white/10 bg-white/[0.03] p-2.5 text-xs">
              <div>
                <div className="mb-1 flex justify-between">
                  <span className="text-stone-300">保护故障切除时间 tc</span>
                  <span className="font-mono-num font-bold text-amber-300">
                    {(transientClearSec * 1000).toFixed(0)} ms
                  </span>
                </div>
                <input
                  type="range"
                  min={0.06}
                  max={0.34}
                  step={0.01}
                  value={transientClearSec}
                  onChange={(e) => setTransientConfig({ transientClearSec: Number(e.target.value) })}
                  className="w-full accent-amber-400"
                />
              </div>

              <div>
                <div className="mb-1 flex justify-between">
                  <span className="text-stone-300">发电机原动机机械功率 Pm</span>
                  <span className="font-mono-num font-bold text-sky-300">{transientPmPu.toFixed(2)} p.u.</span>
                </div>
                <input
                  type="range"
                  min={0.5}
                  max={1.25}
                  step={0.05}
                  value={transientPmPu}
                  onChange={(e) => setTransientConfig({ transientPmPu: Number(e.target.value) })}
                  className="w-full accent-sky-400"
                />
              </div>

              <div>
                <div className="mb-1 flex justify-between">
                  <span className="text-stone-300">转子惯性时间常数 H</span>
                  <span className="font-mono-num font-bold text-stone-200">{transientInertiaH.toFixed(1)} s</span>
                </div>
                <input
                  type="range"
                  min={1.5}
                  max={7.0}
                  step={0.5}
                  value={transientInertiaH}
                  onChange={(e) => setTransientConfig({ transientInertiaH: Number(e.target.value) })}
                  className="w-full accent-stone-300"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setTransientConfig({ transientClearSec: 0.28 })}
                className="rounded-lg border border-rose-500/40 bg-rose-500/15 py-1.5 text-xs font-semibold text-rose-200 hover:bg-rose-500/25"
              >
                演示延时失步 (280ms)
              </button>
              <button
                type="button"
                onClick={() => setTransientConfig({ transientClearSec: 0.11 })}
                className="rounded-lg border border-emerald-500/40 bg-emerald-500/15 py-1.5 text-xs font-semibold text-emerald-200 hover:bg-emerald-500/25"
              >
                演示快切同步 (110ms)
              </button>
            </div>
          </div>
        )}

        {/* 14. 电压稳定与 P–V 曲线 */}
        {activeExp === 'pv' && <PVStabilityPanel />}
      </div>

      {/* 抽屉底栏：上一项 / 下一项顺次闯关切换 */}
      <div className="flex shrink-0 items-center justify-between border-t border-white/10 bg-black/35 px-3 py-2 text-[11px]">
        <button
          type="button"
          disabled={!prevExp}
          onClick={() => prevExp && setActiveExp(prevExp.id)}
          className="inline-flex items-center gap-1 rounded px-2 py-1 text-stone-300 hover:bg-white/10 disabled:opacity-30 cursor-pointer"
        >
          <ChevronLeft className="h-3.5 w-3.5" />
          <span className="max-w-[115px] truncate">{prevExp ? `${String(prevExp.index).padStart(2, '0')} ${prevExp.shortTitle}` : '已是首项'}</span>
        </button>

        <button
          type="button"
          disabled={!nextExp}
          onClick={() => nextExp && setActiveExp(nextExp.id)}
          className="inline-flex items-center gap-1 rounded px-2 py-1 text-amber-200 hover:bg-amber-500/15 disabled:opacity-30 cursor-pointer"
        >
          <span className="max-w-[115px] truncate">{nextExp ? `${String(nextExp.index).padStart(2, '0')} ${nextExp.shortTitle}` : '已是末项'}</span>
          <ChevronRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </aside>
  );
};
