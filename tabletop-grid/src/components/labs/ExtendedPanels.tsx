import React, { useEffect, useMemo } from 'react';
import { ArrowRightLeft, Flame, Play, RotateCcw, Zap } from 'lucide-react';
import { useGridStore } from '@/store/useGridStore';
import { BusId, LineId } from '@/core/powerFlow';
import {
  ED_UNITS,
  buildYBusMatrix,
  evaluateNRState,
  simulateThreePhaseFault,
  solveEconomicDispatch,
  solvePVCurve,
  solvePerUnit,
  solveUHVLongLine,
  solveVoltageDropChain,
} from '@/core/extendedLabs';
import {
  BalanceScaleChart,
  EDGlassContainersChart,
  PVCurveChart,
  PerUnitPlatformsChart,
  ThreePhaseFaultWaveChart,
  UHVLightCurtainChart,
  VoltageDropProfileChart,
  YBusMatrixChart,
} from '@/components/instruments/ExtendedCharts';

/** 01. 实时平衡与单线图（逐级合闸送电 + 发用电天平） */
export const BalancePanel: React.FC = () => {
  const {
    balanceStages,
    balanceGenSetMw,
    balanceDayHour,
    toggleBalanceStage,
    setBalanceGen,
    setBalanceHour,
    unlockStamp,
  } = useGridStore();

  // 昼夜负荷曲线倍率（凌晨低谷 0.72，傍晚高峰 1.24）
  const dayFactor = 0.94 + 0.24 * Math.sin(((balanceDayHour - 8) / 24) * Math.PI * 2);
  const stageLoads = [18, 34, 48, 36]; // 厂用 / 小镇 / 工厂 / 新城基础负荷 MW
  const totalLoadMw = stageLoads.reduce(
    (acc, mw, i) => acc + (balanceStages[i] ? mw * dayFactor : 0),
    0
  );
  const freqHz = 50 + (balanceGenSetMw - totalLoadMw) * 0.015;
  const allClosed = balanceStages.every(Boolean);

  useEffect(() => {
    if (allClosed && Math.abs(freqHz - 50) <= 0.1) {
      unlockStamp('balance');
    }
  }, [allClosed, freqHz, unlockStamp]);

  const stageNames = [
    '① 发电机出口主断路器',
    '② 山谷小镇 110 kV 馈线',
    '③ 重工业工厂主干馈线',
    '④ 东郊新城联络馈线',
  ];

  return (
    <div className="space-y-3">
      <BalanceScaleChart genMw={balanceGenSetMw} loadMw={totalLoadMw} freqHz={freqHz} />

      <div className="space-y-1.5">
        <div className="text-[11px] font-semibold text-amber-200/90">单线图逐级合闸送电（须从电源侧依次合闸）</div>
        {stageNames.map((name, idx) => {
          const closed = balanceStages[idx];
          const canClose = idx === 0 || balanceStages[idx - 1];
          return (
            <button
              key={name}
              type="button"
              disabled={!closed && !canClose}
              onClick={() => toggleBalanceStage(idx)}
              className={`flex w-full items-center justify-between rounded-lg border px-2.5 py-2 text-xs transition ${
                closed
                  ? 'border-emerald-500/40 bg-emerald-500/15 text-emerald-100'
                  : canClose
                    ? 'border-amber-400/35 bg-white/5 text-stone-200 hover:bg-white/10'
                    : 'cursor-not-allowed border-white/5 bg-black/25 text-stone-500'
              }`}
            >
              <span>{name}</span>
              <span className="font-mono-num text-[10.5px] font-bold">
                {closed ? `已合闸 (+${(stageLoads[idx] * dayFactor).toFixed(0)} MW)` : canClose ? '点击合闸' : '待上级合闸'}
              </span>
            </button>
          );
        })}
      </div>

      <div className="space-y-2 rounded-lg border border-white/10 bg-white/[0.03] p-2.5 text-xs">
        <div>
          <div className="mb-1 flex justify-between">
            <span className="text-stone-300">电厂功率给定 P_gen</span>
            <span className="font-mono-num font-bold text-amber-300">{balanceGenSetMw.toFixed(0)} MW</span>
          </div>
          <input
            type="range"
            min={0}
            max={190}
            step={1}
            value={balanceGenSetMw}
            onChange={(e) => setBalanceGen(Number(e.target.value))}
            className="w-full accent-amber-400"
          />
        </div>
        <div>
          <div className="mb-1 flex justify-between">
            <span className="text-stone-300">昼夜负荷时段（模拟全天值班）</span>
            <span className="font-mono-num font-bold text-sky-300">{String(balanceDayHour).padStart(2, '0')}:00</span>
          </div>
          <input
            type="range"
            min={0}
            max={23}
            step={1}
            value={balanceDayHour}
            onChange={(e) => setBalanceHour(Number(e.target.value))}
            className="w-full accent-sky-400"
          />
        </div>
      </div>
    </div>
  );
};

/** 03. 标幺值（三级基准电压台面调平） */
export const PerUnitPanel: React.FC = () => {
  const { puUb1Kv, puUb2Kv, puUb3Kv, setPuBases, unlockStamp } = useGridStore();
  const res = useMemo(() => solvePerUnit(puUb1Kv, puUb2Kv, puUb3Kv), [puUb1Kv, puUb2Kv, puUb3Kv]);

  useEffect(() => {
    if (res.allAligned) unlockStamp('pu');
  }, [res.allAligned, unlockStamp]);

  return (
    <div className="space-y-3">
      <PerUnitPlatformsChart res={res} />

      <div className="space-y-2.5 rounded-lg border border-white/10 bg-white/[0.03] p-2.5 text-xs">
        <div>
          <div className="mb-1 flex justify-between">
            <span className="text-stone-300">① 发电机级基准电压 U_B1</span>
            <span className="font-mono-num font-bold text-amber-300">{puUb1Kv.toFixed(1)} kV</span>
          </div>
          <input
            type="range"
            min={9.5}
            max={11.5}
            step={0.1}
            value={puUb1Kv}
            onChange={(e) => setPuBases({ puUb1Kv: Number(e.target.value) })}
            className="w-full accent-amber-400"
          />
        </div>

        <div>
          <div className="mb-1 flex justify-between">
            <span className="text-stone-300">② 输电线级基准电压 U_B2（提示：平均额定 115 kV）</span>
            <span className="font-mono-num font-bold text-sky-300">{puUb2Kv.toFixed(0)} kV</span>
          </div>
          <input
            type="range"
            min={100}
            max={125}
            step={1}
            value={puUb2Kv}
            onChange={(e) => setPuBases({ puUb2Kv: Number(e.target.value) })}
            className="w-full accent-sky-400"
          />
        </div>

        <div>
          <div className="mb-1 flex justify-between">
            <span className="text-stone-300">③ 电缆级基准电压 U_B3（提示：平均额定 6.3 kV）</span>
            <span className="font-mono-num font-bold text-emerald-300">{puUb3Kv.toFixed(1)} kV</span>
          </div>
          <input
            type="range"
            min={5.5}
            max={7.2}
            step={0.1}
            value={puUb3Kv}
            onChange={(e) => setPuBases({ puUb3Kv: Number(e.target.value) })}
            className="w-full accent-emerald-400"
          />
        </div>
      </div>

      <div className="grid grid-cols-3 gap-1.5 rounded-lg border border-white/10 bg-black/30 p-2 text-center font-mono-num text-[10.5px]">
        <div>
          <div className="text-stone-400">X_T1*</div>
          <div className="font-bold text-amber-200">{res.xT1Pu.toFixed(3)}</div>
        </div>
        <div>
          <div className="text-stone-400">X_line*</div>
          <div className="font-bold text-sky-200">{res.xLinePu.toFixed(3)}</div>
        </div>
        <div>
          <div className="text-stone-400">X_cable*</div>
          <div className="font-bold text-emerald-200">{res.xCablePu.toFixed(3)}</div>
        </div>
      </div>

      <button
        type="button"
        onClick={() => setPuBases({ puUb1Kv: 10.5, puUb2Kv: 115, puUb3Kv: 6.3 })}
        className="w-full rounded-lg border border-amber-400/35 bg-amber-500/15 py-1.5 text-xs font-semibold text-amber-200 hover:bg-amber-500/25"
      >
        采用各电压等级平均额定电压 (10.5 / 115 / 6.3 kV)
      </button>
    </div>
  );
};

/** 04. 节点导纳矩阵 Ybus（5×5 实时联动账本） */
export const YBusPanel: React.FC = () => {
  const { grid, ybusLastLine, toggleLine, resetGrid } = useGridStore();
  const ybus = useMemo(() => buildYBusMatrix(grid), [grid]);
  const highlightPair: [BusId, BusId] | null = ybusLastLine
    ? [grid.lines[ybusLastLine].from, grid.lines[ybusLastLine].to]
    : null;

  return (
    <div className="space-y-3">
      <YBusMatrixChart ybus={ybus} highlightPair={highlightPair} lastLineId={ybusLastLine} />

      <div className="space-y-1.5">
        <div className="text-[11px] text-stone-300">
          点击 3D 沙盘中的高压线或下方按钮切换投停，验证矩阵的对称性与稀疏性：
        </div>
        <div className="grid grid-cols-2 gap-1.5">
          {(Object.keys(grid.lines) as LineId[]).map((lid) => {
            const ln = grid.lines[lid];
            return (
              <button
                key={lid}
                type="button"
                onClick={() => toggleLine(lid)}
                className={`rounded-lg border px-2 py-1.5 text-left text-[11px] transition ${
                  ln.closed
                    ? 'border-emerald-500/35 bg-emerald-500/12 text-emerald-100'
                    : 'border-rose-500/40 bg-rose-500/12 text-rose-200'
                }`}
              >
                <div className="flex items-center justify-between font-mono-num font-bold">
                  <span>{lid}</span>
                  <span>{ln.closed ? '投运' : '停运'}</span>
                </div>
                <div className="text-[10px] opacity-80">
                  {ln.from} ↔ {ln.to}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <button
        type="button"
        onClick={resetGrid}
        className="flex w-full items-center justify-center gap-1.5 rounded-lg border border-white/15 bg-white/5 py-1.5 text-xs text-stone-200 hover:bg-white/10"
      >
        <RotateCcw className="h-3.5 w-3.5" /> 恢复全部 6 条线路投运
      </button>
    </div>
  );
};

/** 05. 电压降落与功率传输（主变分接头 + 三村无功补偿联调） */
export const VoltageDropPanel: React.FC = () => {
  const {
    dropTapStep,
    dropCapLiuwan,
    dropCapShiqiao,
    dropCapDongping,
    setDropConfig,
    unlockStamp,
  } = useGridStore();

  const res = useMemo(
    () => solveVoltageDropChain(dropTapStep, dropCapLiuwan, dropCapShiqiao, dropCapDongping),
    [dropTapStep, dropCapLiuwan, dropCapShiqiao, dropCapDongping]
  );

  useEffect(() => {
    if (res.allInBand && res.totalLossMw <= 3.4) {
      unlockStamp('drop');
    }
  }, [res.allInBand, res.totalLossMw, unlockStamp]);

  return (
    <div className="space-y-3">
      <VoltageDropProfileChart res={res} />

      <div className="grid grid-cols-2 gap-1.5 rounded-lg border border-white/10 bg-black/30 p-2 font-mono-num text-[11px]">
        <div>
          <span className="text-stone-400">纵分量 ΔU：</span>
          <strong className="text-amber-300">{res.longitudinalKv.toFixed(2)} kV</strong>
        </div>
        <div>
          <span className="text-stone-400">横分量 δU：</span>
          <strong className="text-sky-300">{res.transverseKv.toFixed(2)} kV</strong>
        </div>
      </div>

      <div className="space-y-2 rounded-lg border border-white/10 bg-white/[0.03] p-2.5 text-xs">
        <div>
          <div className="mb-1 flex justify-between">
            <span className="text-stone-300">主变分接头挡位（整体平移电压）</span>
            <span className="font-mono-num font-bold text-amber-300">
              {dropTapStep >= 0 ? `+${dropTapStep}` : dropTapStep} 档 ({res.sendingVKv.toFixed(1)} kV)
            </span>
          </div>
          <input
            type="range"
            min={-4}
            max={5}
            step={1}
            value={dropTapStep}
            onChange={(e) => setDropConfig({ dropTapStep: Number(e.target.value) })}
            className="w-full accent-amber-400"
          />
        </div>

        <div>
          <div className="mb-1 flex justify-between">
            <span className="text-stone-300">柳湾村口并联电容器</span>
            <span className="font-mono-num font-bold text-emerald-300">{dropCapLiuwan} Mvar</span>
          </div>
          <input
            type="range"
            min={0}
            max={12}
            step={3}
            value={dropCapLiuwan}
            onChange={(e) => setDropConfig({ dropCapLiuwan: Number(e.target.value) })}
            className="w-full accent-emerald-400"
          />
        </div>

        <div>
          <div className="mb-1 flex justify-between">
            <span className="text-stone-300">石桥镇口并联电容器</span>
            <span className="font-mono-num font-bold text-emerald-300">{dropCapShiqiao} Mvar</span>
          </div>
          <input
            type="range"
            min={0}
            max={12}
            step={3}
            value={dropCapShiqiao}
            onChange={(e) => setDropConfig({ dropCapShiqiao: Number(e.target.value) })}
            className="w-full accent-emerald-400"
          />
        </div>

        <div>
          <div className="mb-1 flex justify-between">
            <span className="text-stone-300">东坪乡末端并联电容器</span>
            <span className="font-mono-num font-bold text-emerald-300">{dropCapDongping} Mvar</span>
          </div>
          <input
            type="range"
            min={0}
            max={12}
            step={3}
            value={dropCapDongping}
            onChange={(e) => setDropConfig({ dropCapDongping: Number(e.target.value) })}
            className="w-full accent-emerald-400"
          />
        </div>
      </div>

      <p className="text-[11px] leading-relaxed text-stone-400">
        提示：只调主变分接头不产生无功、降损有限且首端不能超过 115.5 kV；结合村口就地电容补偿既能抬平末端电压又能大幅压低网损。
      </p>
    </div>
  );
};

/** 06. 潮流方程与牛顿–拉夫逊法（手动调相量 + 单步雅可比二次收敛） */
export const NewtonRaphsonPanel: React.FC = () => {
  const { nrState, nrIterCount, setNRState, stepNROnce, resetNR, unlockStamp } = useGridStore();
  const ev = useMemo(() => evaluateNRState(nrState), [nrState]);

  useEffect(() => {
    if (ev.converged) unlockStamp('nr');
  }, [ev.converged, unlockStamp]);

  const meterRow = (label: string, calc: number, target: number, unit: string) => {
    const err = target - calc;
    const ok = Math.abs(err) <= 8;
    return (
      <div className="rounded-lg border border-white/10 bg-black/30 px-2.5 py-1.5 text-xs">
        <div className="flex justify-between">
          <span className="text-stone-300">{label}</span>
          <span className={`font-mono-num font-bold ${ok ? 'text-emerald-400' : 'text-amber-300'}`}>
            Δ = {err >= 0 ? '+' : ''}
            {err.toFixed(2)} {unit}
          </span>
        </div>
        <div className="mt-0.5 flex justify-between font-mono-num text-[10.5px] text-stone-400">
          <span>当前计算：{calc.toFixed(1)} {unit}</span>
          <span>目标给定：{target.toFixed(1)} {unit}</span>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-2.5">
      <div className="space-y-1.5">
        {meterRow('水电站有功 P2（受相角 δ2 主导）', ev.p2CalcMw, ev.p2TargetMw, 'MW')}
        {meterRow('负荷站有功 P3（受相角 δ3 主导）', ev.p3CalcMw, ev.p3TargetMw, 'MW')}
        {meterRow('负荷站无功 Q3（受幅值 V3 主导）', ev.q3CalcMvar, ev.q3TargetMvar, 'Mvar')}
      </div>

      <div className="space-y-2 rounded-lg border border-white/10 bg-white/[0.03] p-2.5 text-xs">
        <div>
          <div className="mb-0.5 flex justify-between">
            <span className="text-stone-300">节点 2 相角 δ2</span>
            <span className="font-mono-num font-bold text-amber-300">{nrState.delta2Deg.toFixed(2)}°</span>
          </div>
          <input
            type="range"
            min={-15}
            max={15}
            step={0.2}
            value={nrState.delta2Deg}
            onChange={(e) => setNRState({ delta2Deg: Number(e.target.value) })}
            className="w-full accent-amber-400"
          />
        </div>
        <div>
          <div className="mb-0.5 flex justify-between">
            <span className="text-stone-300">节点 3 相角 δ3</span>
            <span className="font-mono-num font-bold text-sky-300">{nrState.delta3Deg.toFixed(2)}°</span>
          </div>
          <input
            type="range"
            min={-18}
            max={10}
            step={0.2}
            value={nrState.delta3Deg}
            onChange={(e) => setNRState({ delta3Deg: Number(e.target.value) })}
            className="w-full accent-sky-400"
          />
        </div>
        <div>
          <div className="mb-0.5 flex justify-between">
            <span className="text-stone-300">节点 3 电压幅值 V3</span>
            <span className="font-mono-num font-bold text-emerald-300">{nrState.v3Pu.toFixed(4)} p.u.</span>
          </div>
          <input
            type="range"
            min={0.82}
            max={1.08}
            step={0.005}
            value={nrState.v3Pu}
            onChange={(e) => setNRState({ v3Pu: Number(e.target.value) })}
            className="w-full accent-emerald-400"
          />
        </div>
      </div>

      {/* 3×3 实时雅可比矩阵快照 */}
      <div className="rounded-lg border border-amber-500/20 bg-black/35 p-2">
        <div className="mb-1 flex justify-between text-[10.5px] text-amber-200/80">
          <span>当前 3×3 雅可比矩阵 J (∂P,Q / ∂δ,V)</span>
          <span className="font-mono-num">已迭代 {nrIterCount} 步</span>
        </div>
        <div className="grid grid-cols-3 gap-1 text-center font-mono-num text-[10px]">
          {ev.jacobian.flat().map((v, idx) => (
            <div key={idx} className="rounded bg-white/5 py-1 text-stone-200">
              {v.toFixed(0)}
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={stepNROnce}
          className="flex items-center justify-center gap-1.5 rounded-lg bg-amber-400 py-2 text-xs font-bold text-stone-950 hover:bg-amber-300"
        >
          <Play className="h-3.5 w-3.5" /> 牛顿法迭代一步
        </button>
        <button
          type="button"
          onClick={resetNR}
          className="flex items-center justify-center gap-1.5 rounded-lg border border-white/15 bg-white/5 py-2 text-xs text-stone-200 hover:bg-white/10"
        >
          <RotateCcw className="h-3.5 w-3.5" /> 平启动重置
        </button>
      </div>
    </div>
  );
};

/** 08. 长线路、自然功率与 1000 kV 特高压 */
export const UHVPanel: React.FC = () => {
  const {
    uhvLoadMw,
    uhvShuntSend,
    uhvShuntMid,
    uhvShuntEnd,
    uhvSeriesCompPct,
    setUHVConfig,
    unlockStamp,
  } = useGridStore();

  const res = useMemo(
    () => solveUHVLongLine(uhvLoadMw, uhvShuntSend, uhvShuntMid, uhvShuntEnd, uhvSeriesCompPct),
    [uhvLoadMw, uhvShuntSend, uhvShuntMid, uhvShuntEnd, uhvSeriesCompPct]
  );

  useEffect(() => {
    if (res.withinLimit && (uhvShuntMid + uhvShuntEnd > 0 || uhvSeriesCompPct > 0 || uhvLoadMw > 2000)) {
      unlockStamp('uhv');
    }
  }, [res.withinLimit, uhvShuntMid, uhvShuntEnd, uhvSeriesCompPct, uhvLoadMw, unlockStamp]);

  const shuntBtn = (label: string, val: number, key: 'uhvShuntSend' | 'uhvShuntMid' | 'uhvShuntEnd') => (
    <div className="flex items-center justify-between rounded-lg border border-white/10 bg-black/30 px-2.5 py-1.5 text-xs">
      <span className="text-stone-300">{label}</span>
      <div className="flex items-center gap-1.5 font-mono-num">
        <button
          type="button"
          onClick={() => setUHVConfig({ [key]: Math.max(0, val - 1) })}
          className="h-6 w-6 rounded bg-white/10 font-bold hover:bg-white/20"
        >
          -
        </button>
        <span className="w-8 text-center font-bold text-amber-300">{val} 组</span>
        <button
          type="button"
          onClick={() => setUHVConfig({ [key]: Math.min(2, val + 1) })}
          className="h-6 w-6 rounded bg-white/10 font-bold hover:bg-white/20"
        >
          +
        </button>
      </div>
    </div>
  );

  return (
    <div className="space-y-3">
      <UHVLightCurtainChart res={res} />

      <div className="grid grid-cols-2 gap-1.5 rounded-lg border border-white/10 bg-black/30 p-2 font-mono-num text-[11px]">
        <div>
          <span className="text-stone-400">自然功率 SIL：</span>
          <strong className="text-sky-300">{res.silMw.toFixed(0)} MW</strong>
        </div>
        <div>
          <span className="text-stone-400">末端电压：</span>
          <strong className={res.vEndKv > 1100 || res.vEndKv < 950 ? 'text-rose-400' : 'text-emerald-400'}>
            {res.vEndKv.toFixed(0)} kV
          </strong>
        </div>
      </div>

      <div className="space-y-2 rounded-lg border border-white/10 bg-white/[0.03] p-2.5 text-xs">
        <div>
          <div className="mb-1 flex justify-between">
            <span className="text-stone-300">受端输送功率 P（0=空载费兰蒂效应）</span>
            <span className="font-mono-num font-bold text-amber-300">{uhvLoadMw} MW</span>
          </div>
          <input
            type="range"
            min={0}
            max={5400}
            step={100}
            value={uhvLoadMw}
            onChange={(e) => setUHVConfig({ uhvLoadMw: Number(e.target.value) })}
            className="w-full accent-amber-400"
          />
        </div>
        <div>
          <div className="mb-1 flex justify-between">
            <span className="text-stone-300">串联电容补偿度（缩短电气距离、提升 SIL）</span>
            <span className="font-mono-num font-bold text-sky-300">{uhvSeriesCompPct}%</span>
          </div>
          <input
            type="range"
            min={0}
            max={45}
            step={5}
            value={uhvSeriesCompPct}
            onChange={(e) => setUHVConfig({ uhvSeriesCompPct: Number(e.target.value) })}
            className="w-full accent-sky-400"
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <div className="text-[11px] font-semibold text-amber-200/85">并联高压电抗器配置（每组 600 Mvar）</div>
        {shuntBtn('首端电抗器（接恒压电源侧）', uhvShuntSend, 'uhvShuntSend')}
        {shuntBtn('线路中点电抗器（325 km）', uhvShuntMid, 'uhvShuntMid')}
        {shuntBtn('线路末端电抗器（650 km）', uhvShuntEnd, 'uhvShuntEnd')}
      </div>
    </div>
  );
};

/** 10. 经济调度与等微增率准则（3 台机组手泵挪出力） */
export const EconomicDispatchPanel: React.FC = () => {
  const { edP, transferEDPower, resetED, unlockStamp } = useGridStore();
  const res = useMemo(() => solveEconomicDispatch(edP[0], edP[1], edP[2]), [edP]);

  useEffect(() => {
    if (res.isOptimal) unlockStamp('ed');
  }, [res.isOptimal, unlockStamp]);

  return (
    <div className="space-y-3">
      <EDGlassContainersChart res={res} />

      <div className="grid grid-cols-2 gap-1.5 rounded-lg border border-white/10 bg-black/30 p-2 font-mono-num text-[11px]">
        <div>
          <span className="text-stone-400">当前总费用：</span>
          <strong className="text-amber-300">{res.totalCost.toFixed(0)} 元/h</strong>
        </div>
        <div>
          <span className="text-stone-400">理论最低：</span>
          <strong className="text-emerald-400">{res.optimalCost.toFixed(0)} 元/h</strong>
        </div>
      </div>

      {/* 手泵按钮：在三台机组间保持总负荷 540 MW 不变转移出力 */}
      <div className="space-y-1.5">
        <div className="flex items-center gap-1.5 text-[11px] font-semibold text-amber-200/90">
          <ArrowRightLeft className="h-3.5 w-3.5" /> 管道手泵：把高 λ 机组出力挪向低 λ 机组（总负荷恒定 540 MW）
        </div>
        <div className="grid grid-cols-2 gap-1.5 text-[11px]">
          <button
            type="button"
            onClick={() => transferEDPower(1, 0, 15)}
            className="rounded-lg border border-sky-400/30 bg-sky-500/15 px-2 py-1.5 font-semibold text-sky-200 hover:bg-sky-500/25"
          >
            G2 → G1 (+15 MW)
          </button>
          <button
            type="button"
            onClick={() => transferEDPower(0, 1, 15)}
            className="rounded-lg border border-white/15 bg-white/5 px-2 py-1.5 text-stone-200 hover:bg-white/12"
          >
            G1 → G2 (+15 MW)
          </button>
          <button
            type="button"
            onClick={() => transferEDPower(2, 0, 15)}
            className="rounded-lg border border-sky-400/30 bg-sky-500/15 px-2 py-1.5 font-semibold text-sky-200 hover:bg-sky-500/25"
          >
            G3 → G1 (+15 MW)
          </button>
          <button
            type="button"
            onClick={() => transferEDPower(2, 1, 15)}
            className="rounded-lg border border-amber-400/30 bg-amber-500/15 px-2 py-1.5 font-semibold text-amber-200 hover:bg-amber-500/25"
          >
            G3 → G2 (+15 MW)
          </button>
        </div>
      </div>

      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => {
            // 演示连通阀自动平衡到最优等微增率
            const target = res.optimalP;
            const cur = [...edP] as [number, number, number];
            const d0 = Math.round(target[0] - cur[0]);
            const d2 = Math.round(cur[2] - target[2]);
            if (d2 > 0) transferEDPower(2, 0, d2);
            const after = useGridStore.getState().edP;
            const rem1 = Math.round(after[1] - target[1]);
            if (rem1 > 0) transferEDPower(1, 0, rem1);
            else if (rem1 < 0) transferEDPower(0, 1, -rem1);
            if (d0 === 0 && rem1 === 0) unlockStamp('ed');
          }}
          className="flex-1 rounded-lg border border-emerald-400/40 bg-emerald-500/15 py-1.5 text-xs font-semibold text-emerald-200 hover:bg-emerald-500/25"
        >
          打开等微增率连通阀
        </button>
        <button
          type="button"
          onClick={resetED}
          className="rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs text-stone-300 hover:bg-white/10"
        >
          平均分摊
        </button>
      </div>

      <div className="text-[10.5px] text-stone-400">
        {ED_UNITS.map((u, i) => `${u.id}: λ=${res.lambda[i].toFixed(1)}`).join(' · ')}
      </div>
    </div>
  );
};

/** 11. 三相短路的暂态过程（合闸初相角 α 决定直流分量与冲击电流） */
export const ThreePhaseShortPanel: React.FC = () => {
  const { scAlphaDeg, scTaMs, setSCConfig, unlockStamp } = useGridStore();
  const res = useMemo(() => simulateThreePhaseFault(scAlphaDeg, scTaMs), [scAlphaDeg, scTaMs]);

  useEffect(() => {
    if (res.isWorstCase) unlockStamp('sc');
  }, [res.isWorstCase, unlockStamp]);

  return (
    <div className="space-y-3">
      <ThreePhaseFaultWaveChart res={res} />

      <div className="space-y-2 rounded-lg border border-white/10 bg-white/[0.03] p-2.5 text-xs">
        <div>
          <div className="mb-1 flex justify-between">
            <span className="text-stone-300">短路合闸电压初相角 α</span>
            <span className="font-mono-num font-bold text-amber-300">{scAlphaDeg}°</span>
          </div>
          <input
            type="range"
            min={0}
            max={360}
            step={5}
            value={scAlphaDeg}
            onChange={(e) => setSCConfig({ scAlphaDeg: Number(e.target.value), scTriggered: true })}
            className="w-full accent-amber-400"
          />
          <div className="mt-1 flex gap-1.5">
            {[
              { label: '电压过零 0°', deg: 0 },
              { label: '电压峰值 90°', deg: 90 },
              { label: '反向过零 180°', deg: 180 },
            ].map((b) => (
              <button
                key={b.deg}
                type="button"
                onClick={() => setSCConfig({ scAlphaDeg: b.deg, scTriggered: true })}
                className="flex-1 rounded border border-white/15 bg-white/5 py-1 text-[10.5px] text-stone-200 hover:bg-amber-500/20"
              >
                {b.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <div className="mb-1 flex justify-between">
            <span className="text-stone-300">非周期直流衰减时间常数 Ta</span>
            <span className="font-mono-num font-bold text-sky-300">{scTaMs} ms</span>
          </div>
          <input
            type="range"
            min={15}
            max={100}
            step={5}
            value={scTaMs}
            onChange={(e) => setSCConfig({ scTaMs: Number(e.target.value) })}
            className="w-full accent-sky-400"
          />
        </div>
      </div>

      <div className="flex items-start gap-2 rounded-lg border border-rose-500/25 bg-rose-500/10 p-2 text-[11px] text-rose-100/90">
        <Flame className="mt-0.5 h-3.5 w-3.5 shrink-0 text-rose-400" />
        <span>
          冲击系数 K_M = <strong className="font-mono-num">{res.kImpulse.toFixed(2)}</strong>。电感电流不能突变：当电压过零（0°/180°）合闸时直流偏置最大，半周期（10 ms）后冲出近 2 倍最大冲击电流！
        </span>
      </div>
    </div>
  );
};

/** 14. 电压稳定与 P–V 曲线（越过鼻点亲历电压崩溃） */
export const PVStabilityPanel: React.FC = () => {
  const { pvLoadIdx, pvDoubleCircuit, pvQCompMvar, setPVConfig, unlockStamp } = useGridStore();
  const res = useMemo(
    () => solvePVCurve(pvLoadIdx, pvDoubleCircuit, pvQCompMvar),
    [pvLoadIdx, pvDoubleCircuit, pvQCompMvar]
  );

  useEffect(() => {
    if (res.nearNose) unlockStamp('pv');
  }, [res.nearNose, unlockStamp]);

  return (
    <div className="space-y-3">
      <PVCurveChart res={res} />

      <div className="space-y-2.5 rounded-lg border border-white/10 bg-white/[0.03] p-2.5 text-xs">
        <div>
          <div className="mb-1 flex justify-between">
            <span className="text-stone-300">小镇接入用电设备数量（负荷导纳）</span>
            <span className="font-mono-num font-bold text-amber-300">{pvLoadIdx} 台</span>
          </div>
          <input
            type="range"
            min={0}
            max={100}
            step={1}
            value={pvLoadIdx}
            onChange={(e) => setPVConfig({ pvLoadIdx: Number(e.target.value) })}
            className="w-full accent-amber-400"
          />
        </div>

        <div>
          <div className="mb-1 flex justify-between">
            <span className="text-stone-300">小镇末端并联无功补偿</span>
            <span className="font-mono-num font-bold text-emerald-300">{pvQCompMvar} Mvar</span>
          </div>
          <input
            type="range"
            min={0}
            max={36}
            step={4}
            value={pvQCompMvar}
            onChange={(e) => setPVConfig({ pvQCompMvar: Number(e.target.value) })}
            className="w-full accent-emerald-400"
          />
        </div>

        <button
          type="button"
          onClick={() => setPVConfig({ pvDoubleCircuit: !pvDoubleCircuit })}
          className={`flex w-full items-center justify-center gap-1.5 rounded-lg border py-1.5 text-xs font-semibold transition ${
            pvDoubleCircuit
              ? 'border-sky-400/50 bg-sky-500/20 text-sky-200'
              : 'border-white/15 bg-white/5 text-stone-300 hover:bg-white/10'
          }`}
        >
          <Zap className="h-3.5 w-3.5" />
          {pvDoubleCircuit ? '当前：双回 110 kV 线路并列（电抗减半，鼻点翻倍）' : '当前：单回线供电（点击合上二回线）'}
        </button>
      </div>

      <div
        className={`rounded-lg border p-2 text-[11px] ${
          res.collapsed
            ? 'border-rose-500/40 bg-rose-500/15 text-rose-200'
            : 'border-emerald-500/25 bg-emerald-500/10 text-emerald-100'
        }`}
      >
        {res.collapsed
          ? '已越过 P–V 鼻点进入电压崩溃区！继续接入设备反而让电压暴跌、3D 小镇灯火黯淡且实得功率下降。'
          : `距鼻点极限功率还差 ${(res.nosePMw - res.currentPMw).toFixed(1)} MW；继续右拉体会“先增后降”的极限折返。`}
      </div>
    </div>
  );
};
