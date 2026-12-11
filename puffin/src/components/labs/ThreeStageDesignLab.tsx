import React, { useEffect, useRef, useState } from 'react';
import {
  Award,
  CheckCircle2,
  Download,
  Plus,
  Printer,
  RotateCcw,
  Sparkles,
  Trash2,
  Upload,
  XCircle,
} from 'lucide-react';
import {
  DesignComponent,
  DesignGradeReport,
  DesignNodeKind,
  DesignSettings,
  DesignWire,
  createBlankDesignCircuit,
  createReferenceDesignCircuit,
  gradeThreeStageDesign,
} from '@/core/circuit/designGrader';
import { useAppStore } from '@/store/useAppStore';

const STORAGE_KEY = 'puffin_design_three_stage_v1';

const PALETTE: { kind: DesignNodeKind; label: string; short: string; color: string }[] = [
  { kind: 'KI_1', label: 'KI-I 速断继电器', short: 'KI-I', color: '#dc2626' },
  { kind: 'KI_2', label: 'KI-II 限时速断', short: 'KI-II', color: '#ea580c' },
  { kind: 'KT_2', label: 'KT-II 时间继电器', short: 'KT-II', color: '#0284c7' },
  { kind: 'KS', label: 'KS 信号继电器', short: 'KS', color: '#ca8a04' },
  { kind: 'KA', label: 'KA 中间继电器', short: 'KA', color: '#7c3aed' },
];

/**
 * 【继电保护原理 2】三段式电流保护设计题（自主拖放连线 + 网表自动评分 + 存档导出）
 */
export const ThreeStageDesignLab: React.FC = () => {
  const initial = (() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed.components) && Array.isArray(parsed.wires) && parsed.settings) {
          return parsed as {
            components: DesignComponent[];
            wires: DesignWire[];
            settings: DesignSettings;
          };
        }
      }
    } catch {
      // 忽略损坏缓存
    }
    return createBlankDesignCircuit();
  })();

  const [components, setComponents] = useState<DesignComponent[]>(initial.components);
  const [wires, setWires] = useState<DesignWire[]>(initial.wires);
  const [settings, setSettings] = useState<DesignSettings>(initial.settings);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [wireStart, setWireStart] = useState<{ id: string; port: 'in' | 'out' } | null>(null);
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const [report, setReport] = useState<DesignGradeReport | null>(null);

  const svgRef = useRef<SVGSVGElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // 自动保存到本地 localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ components, wires, settings }));
    } catch {
      // 忽略配额限制
    }
  }, [components, wires, settings]);

  const addComponent = (kind: DesignNodeKind, label: string) => {
    const id = `${kind.toLowerCase()}_${Date.now().toString(36).slice(-4)}`;
    const offset = (components.length % 5) * 30;
    setComponents((prev) => [
      ...prev,
      { id, kind, label, x: 240 + offset, y: 110 + (components.length % 3) * 70 },
    ]);
    setReport(null);
  };

  const deleteSelected = () => {
    if (!selectedId) return;
    const comp = components.find((c) => c.id === selectedId);
    if (comp?.locked) return;
    setComponents((prev) => prev.filter((c) => c.id !== selectedId));
    setWires((prev) => prev.filter((w) => w.fromId !== selectedId && w.toId !== selectedId));
    setSelectedId(null);
    setReport(null);
  };

  const handlePortClick = (id: string, port: 'in' | 'out', e: React.MouseEvent) => {
    e.stopPropagation();
    if (!wireStart) {
      setWireStart({ id, port });
      return;
    }
    if (wireStart.id === id && wireStart.port === port) {
      setWireStart(null);
      return;
    }
    if (wireStart.id !== id) {
      const exists = wires.some(
        (w) =>
          (w.fromId === wireStart.id && w.fromPort === wireStart.port && w.toId === id && w.toPort === port) ||
          (w.toId === wireStart.id && w.toPort === wireStart.port && w.fromId === id && w.fromPort === port)
      );
      if (!exists) {
        setWires((prev) => [
          ...prev,
          {
            id: `w_${Date.now().toString(36)}_${prev.length}`,
            fromId: wireStart.id,
            fromPort: wireStart.port,
            toId: id,
            toPort: port,
          },
        ]);
        setReport(null);
      }
    }
    setWireStart(null);
  };

  const handleSvgPointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!draggingId || !svgRef.current) return;
    const rect = svgRef.current.getBoundingClientRect();
    const x = Math.round((((e.clientX - rect.left) / rect.width) * 860) / 10) * 10;
    const y = Math.round((((e.clientY - rect.top) / rect.height) * 370) / 10) * 10;
    setComponents((prev) =>
      prev.map((c) =>
        c.id === draggingId && !c.locked
          ? { ...c, x: Math.max(120, Math.min(720, x)), y: Math.max(45, Math.min(325, y)) }
          : c
      )
    );
  };

  const getPortXY = (id: string, port: 'in' | 'out'): { x: number; y: number } => {
    const c = components.find((item) => item.id === id);
    if (!c) return { x: 0, y: 0 };
    if (c.kind === 'BUS_POS') return { x: c.x + 38, y: c.y };
    if (c.kind === 'BUS_NEG') return { x: c.x - 38, y: c.y };
    return { x: port === 'in' ? c.x - 46 : c.x + 46, y: c.y };
  };

  const markLabCompleted = useAppStore((s) => s.markLabCompleted);

  const runGrade = () => {
    const res = gradeThreeStageDesign(components, wires, settings);
    setReport(res);
    if (res.passed) {
      markLabCompleted('prin-three-stage-design', true);
    }
  };

  const loadReference = () => {
    const ref = createReferenceDesignCircuit();
    setComponents(ref.components);
    setWires(ref.wires);
    setSettings(ref.settings);
    setWireStart(null);
    setReport(gradeThreeStageDesign(ref.components, ref.wires, ref.settings));
  };

  const resetBlank = () => {
    const blank = createBlankDesignCircuit();
    setComponents(blank.components);
    setWires(blank.wires);
    setSettings(blank.settings);
    setWireStart(null);
    setReport(null);
  };

  const exportJson = () => {
    const payload = {
      lab: 'three-stage-design',
      exportedAt: new Date().toISOString(),
      components,
      wires,
      settings,
      grade: report ?? gradeThreeStageDesign(components, wires, settings),
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `three-stage-design-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const importJson = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        if (Array.isArray(parsed.components) && Array.isArray(parsed.wires) && parsed.settings) {
          setComponents(parsed.components);
          setWires(parsed.wires);
          setSettings(parsed.settings);
          setReport(null);
        }
      } catch {
        // 忽略无效文件
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <div className="flex h-full flex-col lg:flex-row overflow-y-auto lg:overflow-hidden bg-slate-100">
      {/* 左侧/主编辑画布区 */}
      <div className="flex shrink-0 lg:shrink lg:flex-1 flex-col lg:overflow-hidden border-b lg:border-b-0 lg:border-r border-slate-300">
        {/* 元件箱与操作工具条 */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-300 bg-white px-3 py-2 text-xs">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="font-bold text-slate-700">添加元件：</span>
            {PALETTE.map((item) => (
              <button
                key={item.kind}
                type="button"
                onClick={() => addComponent(item.kind, item.label)}
                className="inline-flex items-center gap-1 rounded border border-slate-300 bg-slate-50 px-2 py-1 font-semibold text-slate-800 hover:border-sky-500 hover:bg-sky-50"
              >
                <Plus className="h-3 w-3 text-sky-600" />
                {item.short}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={deleteSelected}
              disabled={!selectedId || components.find((c) => c.id === selectedId)?.locked}
              className="inline-flex items-center gap-1 rounded border border-rose-300 bg-rose-50 px-2 py-1 font-semibold text-rose-700 hover:bg-rose-100 disabled:opacity-40"
            >
              <Trash2 className="h-3.5 w-3.5" />
              删除选中
            </button>
            <button
              type="button"
              onClick={loadReference}
              className="inline-flex items-center gap-1 rounded border border-sky-300 bg-sky-50 px-2 py-1 font-semibold text-sky-800 hover:bg-sky-100"
            >
              <Sparkles className="h-3.5 w-3.5" />
              参考接线
            </button>
            <button
              type="button"
              onClick={resetBlank}
              className="inline-flex items-center gap-1 rounded border border-slate-300 bg-white px-2 py-1 text-slate-700 hover:bg-slate-100"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              清空
            </button>
          </div>
        </div>

        {/* 操作指引提示条 */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-amber-50/90 px-3 py-1.5 text-[11px] text-amber-900">
          <span>
            {wireStart
              ? '连线模式：请点击另一个元件的蓝色/橙色圆点端口完成连线（点击画布空白取消）'
              : '操作说明：① 顶部添加保护元件并拖拽摆放；② 依次点击两个端口圆点连线；③ 点击导线可直接删除。'}
          </span>
          <span className="font-mono-num text-amber-800">
            元件 {components.length} 个 · 导线 {wires.length} 条
          </span>
        </div>

        {/* SVG 自主连线画布 */}
        <div className="schematic-grid flex lg:flex-1 items-center justify-center overflow-x-auto p-3">
          <svg
            ref={svgRef}
            viewBox="0 0 860 370"
            onPointerMove={handleSvgPointerMove}
            onPointerUp={() => setDraggingId(null)}
            onClick={() => {
              setWireStart(null);
              setSelectedId(null);
            }}
            className="w-full min-w-[680px] max-w-4xl select-none"
          >
            {/* 导线层（正交折线路由，点击即可删除） */}
            {wires.map((w) => {
              const p1 = getPortXY(w.fromId, w.fromPort);
              const p2 = getPortXY(w.toId, w.toPort);
              const midX = (p1.x + p2.x) / 2;
              const pathD = `M ${p1.x} ${p1.y} L ${midX} ${p1.y} L ${midX} ${p2.y} L ${p2.x} ${p2.y}`;
              return (
                <g
                  key={w.id}
                  onClick={(e) => {
                    e.stopPropagation();
                    setWires((prev) => prev.filter((item) => item.id !== w.id));
                    setReport(null);
                  }}
                  className="group cursor-pointer"
                >
                  {/* 扩大点击热区 */}
                  <path d={pathD} fill="none" stroke="transparent" strokeWidth="12" />
                  <path
                    d={pathD}
                    fill="none"
                    stroke="#0f172a"
                    strokeWidth="2.3"
                    className="group-hover:stroke-rose-600"
                  />
                </g>
              );
            })}

            {/* 元件层 */}
            {components.map((c) => {
              const sel = c.id === selectedId;
              const isPos = c.kind === 'BUS_POS';
              const isNeg = c.kind === 'BUS_NEG';
              const isYt = c.kind === 'QF_YT';

              const fill = isPos
                ? '#fee2e2'
                : isNeg
                  ? '#dbeafe'
                  : isYt
                    ? '#fef3c7'
                    : '#ffffff';
              const stroke = sel
                ? '#0284c7'
                : isPos
                  ? '#dc2626'
                  : isNeg
                    ? '#2563eb'
                    : isYt
                      ? '#d97706'
                      : '#334155';

              return (
                <g
                  key={c.id}
                  transform={`translate(${c.x}, ${c.y})`}
                  onPointerDown={(e) => {
                    e.stopPropagation();
                    setSelectedId(c.id);
                    if (!c.locked) setDraggingId(c.id);
                  }}
                  onClick={(e) => e.stopPropagation()}
                  className={c.locked ? 'cursor-default' : 'cursor-move'}
                >
                  <rect
                    x={isPos || isNeg ? -38 : -46}
                    y="-24"
                    width={isPos || isNeg ? 76 : 92}
                    height="48"
                    rx="6"
                    fill={fill}
                    stroke={stroke}
                    strokeWidth={sel ? 2.6 : 1.8}
                  />
                  <text x="0" y="-3" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0f172a">
                    {c.label.split(' ')[0]}
                  </text>
                  <text x="0" y="13" textAnchor="middle" fontSize="9.5" fill="#475569">
                    {c.label.split(' ')[1] ?? (c.locked ? '固定' : '继电器')}
                  </text>

                  {/* 左侧输入端口 in（+KM 无左端口） */}
                  {!isPos && (
                    <circle
                      cx={isNeg ? -38 : -46}
                      cy="0"
                      r="6.5"
                      fill={wireStart?.id === c.id && wireStart.port === 'in' ? '#f59e0b' : '#38bdf8'}
                      stroke="#0f172a"
                      strokeWidth="1.6"
                      onClick={(e) => handlePortClick(c.id, 'in', e)}
                      className="cursor-crosshair"
                    />
                  )}

                  {/* 右侧输出端口 out（-KM 无右端口） */}
                  {!isNeg && (
                    <circle
                      cx={isPos ? 38 : 46}
                      cy="0"
                      r="6.5"
                      fill={wireStart?.id === c.id && wireStart.port === 'out' ? '#f59e0b' : '#fb923c'}
                      stroke="#0f172a"
                      strokeWidth="1.6"
                      onClick={(e) => handlePortClick(c.id, 'out', e)}
                      className="cursor-crosshair"
                    />
                  )}
                </g>
              );
            })}
          </svg>
        </div>
      </div>

      {/* 右侧定值整定 + 自动评分报告 + 本地存档/打印 */}
      <aside className="flex w-full lg:w-96 shrink-0 flex-col lg:overflow-y-auto bg-white p-3.5 sm:p-4 gap-3.5 text-xs">
        <section className="rounded-md border border-slate-200 bg-slate-50 p-3 space-y-2.5">
          <div className="font-bold text-slate-800">1. 保护定值整定（10.5kV 线路 AB=10km）</div>
          <div className="space-y-2 font-mono-num">
            <div>
              <div className="flex justify-between">
                <span className="font-sans text-slate-600">I 段瞬时速断定值 (A)</span>
                <strong className="text-rose-600">{settings.i1PrimaryA} A</strong>
              </div>
              <input
                type="range"
                min={1000}
                max={3200}
                step={50}
                value={settings.i1PrimaryA}
                onChange={(e) => setSettings((p) => ({ ...p, i1PrimaryA: Number(e.target.value) }))}
                className="w-full accent-rose-600"
              />
            </div>
            <div>
              <div className="flex justify-between">
                <span className="font-sans text-slate-600">II 段限时速断定值 (A)</span>
                <strong className="text-orange-600">{settings.i2PrimaryA} A</strong>
              </div>
              <input
                type="range"
                min={400}
                max={1600}
                step={20}
                value={settings.i2PrimaryA}
                onChange={(e) => setSettings((p) => ({ ...p, i2PrimaryA: Number(e.target.value) }))}
                className="w-full accent-orange-600"
              />
            </div>
            <div>
              <div className="flex justify-between">
                <span className="font-sans text-slate-600">II 段动作延时 t2 (s)</span>
                <strong className="text-sky-700">{settings.t2Sec.toFixed(1)} s</strong>
              </div>
              <input
                type="range"
                min={0.1}
                max={1.2}
                step={0.1}
                value={settings.t2Sec}
                onChange={(e) => setSettings((p) => ({ ...p, t2Sec: Number(e.target.value) }))}
                className="w-full accent-sky-600"
              />
            </div>
          </div>

          <button
            type="button"
            onClick={runGrade}
            className="flex w-full items-center justify-center gap-1.5 rounded bg-[#144c7e] py-2 font-bold text-white shadow-xs hover:bg-[#0f3d66]"
          >
            <Award className="h-4 w-4" />
            提交拓扑并自动评分
          </button>

          {/* 存档导入/导出与打印报告 */}
          <div className="grid grid-cols-3 gap-1.5 pt-1">
            <button
              type="button"
              onClick={exportJson}
              className="inline-flex items-center justify-center gap-1 rounded border border-slate-300 bg-white py-1.5 text-[11px] font-medium text-slate-700 hover:bg-slate-100"
            >
              <Download className="h-3 w-3" /> 导出存档
            </button>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center justify-center gap-1 rounded border border-slate-300 bg-white py-1.5 text-[11px] font-medium text-slate-700 hover:bg-slate-100"
            >
              <Upload className="h-3 w-3" /> 导入存档
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center justify-center gap-1 rounded border border-slate-300 bg-white py-1.5 text-[11px] font-medium text-slate-700 hover:bg-slate-100"
            >
              <Printer className="h-3 w-3" /> 打印报告
            </button>
            <input ref={fileInputRef} type="file" accept=".json" onChange={importJson} className="hidden" />
          </div>
        </section>

        {/* 自动评分诊断报告 */}
        <section className="flex flex-1 flex-col rounded-md border border-slate-200 bg-white p-3">
          <div className="mb-2 flex items-center justify-between">
            <span className="font-bold text-slate-800">2. 网表校验与自动评分报告</span>
            {report && (
              <span
                className={`rounded px-2 py-0.5 font-mono-num font-bold ${
                  report.passed ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-700'
                }`}
              >
                {report.totalScore} / {report.maxScore} 分
              </span>
            )}
          </div>

          {!report ? (
            <p className="py-6 text-center text-slate-400 leading-relaxed">
              搭建完成 I/II 段保护二次跳闸回路并整定定值后，点击“提交拓扑并自动评分”。
              <br />
              （亦可点击顶部“参考接线”一键载入标准拓扑学习）
            </p>
          ) : (
            <div className="space-y-2">
              <div
                className={`rounded border p-2 text-[11px] font-semibold ${
                  report.passed
                    ? 'border-emerald-300 bg-emerald-50 text-emerald-800'
                    : 'border-rose-300 bg-rose-50 text-rose-800'
                }`}
              >
                {report.summary}
              </div>

              {report.checks.map((ck) => (
                <div key={ck.id} className="rounded border border-slate-200 bg-slate-50 p-2">
                  <div className="flex items-center justify-between font-semibold">
                    <span className="flex items-center gap-1 text-slate-800">
                      {ck.passed ? (
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                      ) : (
                        <XCircle className="h-3.5 w-3.5 text-rose-600 shrink-0" />
                      )}
                      {ck.title}
                    </span>
                    <span className="font-mono-num text-[11px] text-slate-600">
                      {ck.score}/{ck.maxScore}
                    </span>
                  </div>
                  <p className="mt-1 text-[11px] text-slate-600 leading-snug">{ck.detail}</p>
                </div>
              ))}
            </div>
          )}
        </section>
      </aside>
    </div>
  );
};
