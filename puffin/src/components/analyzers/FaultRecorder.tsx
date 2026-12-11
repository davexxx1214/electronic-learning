import React, { useEffect, useRef, useState } from 'react';
import { Download, RotateCcw, Waves } from 'lucide-react';
import { ComtradeSample } from '@/core/relay/threeStageProtection';

interface FaultRecorderProps {
  samples: ComtradeSample[];
  faultTriggerTimeSec: number | null;
  onClear?: () => void;
}

/**
 * 专业电力系统故障录波仪（Canvas 2D 高帧率渲染 + 双游标精确测时）
 */
export const FaultRecorder: React.FC<FaultRecorderProps> = ({
  samples,
  faultTriggerTimeSec,
  onClear,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [showVoltage, setShowVoltage] = useState(false);
  // 双游标相对位置 (0 ~ 1)
  const [cursorA, setCursorA] = useState(0.25);
  const [cursorB, setCursorB] = useState(0.65);
  const [dragging, setDragging] = useState<'A' | 'B' | null>(null);

  const sampleAt = (ratio: number): ComtradeSample | null => {
    if (samples.length === 0) return null;
    const idx = Math.min(samples.length - 1, Math.max(0, Math.round(ratio * (samples.length - 1))));
    return samples[idx];
  };

  const sA = sampleAt(cursorA);
  const sB = sampleAt(cursorB);
  const deltaMs = sA && sB ? Math.abs(sB.t - sA.t) * 1000 : 0;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    const w = Math.max(320, Math.floor(rect.width));
    const h = Math.max(180, Math.floor(rect.height));
    if (canvas.width !== Math.floor(w * dpr) || canvas.height !== Math.floor(h * dpr)) {
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
    }

    ctx.save();
    ctx.scale(dpr, dpr);

    // 专业黑底录波背景
    ctx.fillStyle = '#090f19';
    ctx.fillRect(0, 0, w, h);

    const padL = 62;
    const padR = 14;
    const padT = 14;
    const padB = 22;
    const plotW = w - padL - padR;
    const plotH = h - padT - padB;

    // 划分区域：模拟量占 68%，开关量占 32%
    const analogH = Math.floor(plotH * 0.66);
    const digitalTop = padT + analogH + 8;
    const digitalH = plotH - analogH - 8;

    // 背景网格
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.14)';
    ctx.lineWidth = 1;
    for (let i = 0; i <= 10; i++) {
      const x = padL + (plotW * i) / 10;
      ctx.beginPath();
      ctx.moveTo(x, padT);
      ctx.lineTo(x, padT + plotH);
      ctx.stroke();
    }

    const analogMidY = padT + analogH / 2;
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.3)';
    ctx.beginPath();
    ctx.moveTo(padL, analogMidY);
    ctx.lineTo(padL + plotW, analogMidY);
    ctx.stroke();

    // 左侧标签
    ctx.fillStyle = '#94a3b8';
    ctx.font = '11px Consolas, monospace';
    ctx.textAlign = 'right';
    ctx.fillText(showVoltage ? 'U (kV)' : 'I (A)', padL - 8, padT + 12);

    if (samples.length < 2) {
      ctx.fillStyle = '#64748b';
      ctx.font = '13px "Microsoft YaHei", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('暂无录波数据 — 请点击“运行仿真”并注入短路故障查看波形', padL + plotW / 2, analogMidY + 4);
      ctx.restore();
      return;
    }

    // 计算纵轴量程
    let maxVal = showVoltage ? 10 : 500;
    for (const s of samples) {
      if (showVoltage) {
        maxVal = Math.max(maxVal, Math.abs(s.ua), Math.abs(s.ub), Math.abs(s.uc));
      } else {
        maxVal = Math.max(maxVal, Math.abs(s.ia), Math.abs(s.ib), Math.abs(s.ic));
      }
    }
    maxVal = Math.ceil(maxVal * 1.15);

    ctx.fillStyle = '#94a3b8';
    ctx.font = '10px Consolas, monospace';
    ctx.textAlign = 'right';
    ctx.fillText(`+${maxVal}`, padL - 6, padT + 26);
    ctx.fillText('0', padL - 6, analogMidY + 3);
    ctx.fillText(`-${maxVal}`, padL - 6, padT + analogH - 4);

    const t0 = samples[0].t;
    const t1 = samples[samples.length - 1].t;
    const tSpan = Math.max(0.01, t1 - t0);
    const xOfT = (t: number) => padL + ((t - t0) / tSpan) * plotW;

    // 故障触发基准竖线
    if (faultTriggerTimeSec !== null && faultTriggerTimeSec >= t0 && faultTriggerTimeSec <= t1) {
      const fx = xOfT(faultTriggerTimeSec);
      ctx.save();
      ctx.setLineDash([4, 3]);
      ctx.strokeStyle = 'rgba(248, 113, 113, 0.75)';
      ctx.beginPath();
      ctx.moveTo(fx, padT);
      ctx.lineTo(fx, padT + plotH);
      ctx.stroke();
      ctx.fillStyle = '#fca5a5';
      ctx.font = '10px "Microsoft YaHei", sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText('故障触发', fx + 4, padT + 10);
      ctx.restore();
    }

    // 绘制三相模拟波形（国标相色：A黄、B绿、C红）
    const channels: { key: keyof ComtradeSample; color: string }[] = showVoltage
      ? [
          { key: 'ua', color: '#facc15' },
          { key: 'ub', color: '#34d399' },
          { key: 'uc', color: '#f87171' },
        ]
      : [
          { key: 'ia', color: '#facc15' },
          { key: 'ib', color: '#34d399' },
          { key: 'ic', color: '#f87171' },
        ];

    for (const ch of channels) {
      ctx.strokeStyle = ch.color;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      for (let i = 0; i < samples.length; i++) {
        const s = samples[i];
        const x = padL + (i / (samples.length - 1)) * plotW;
        const val = s[ch.key] as number;
        const y = analogMidY - (val / maxVal) * (analogH / 2 - 4);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }

    // 绘制 4 条开关量通道
    const digChannels: { label: string; key: keyof ComtradeSample; color: string }[] = [
      { label: 'I段出口', key: 'stage1Trip', color: '#ef4444' },
      { label: 'II段出口', key: 'stage2Trip', color: '#f97316' },
      { label: 'III段出口', key: 'stage3Trip', color: '#eab308' },
      { label: 'QF合位', key: 'qfClosed', color: '#22c55e' },
    ];
    const rowH = digitalH / digChannels.length;

    digChannels.forEach((dch, idx) => {
      const yBase = digitalTop + idx * rowH + rowH * 0.78;
      const yHigh = digitalTop + idx * rowH + rowH * 0.22;

      ctx.fillStyle = '#cbd5e1';
      ctx.font = '10px "Microsoft YaHei", sans-serif';
      ctx.textAlign = 'right';
      ctx.fillText(dch.label, padL - 6, yBase - 1);

      ctx.strokeStyle = dch.color;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      for (let i = 0; i < samples.length; i++) {
        const x = padL + (i / (samples.length - 1)) * plotW;
        const on = Boolean(samples[i][dch.key]);
        const y = on ? yHigh : yBase;
        if (i === 0) ctx.moveTo(x, y);
        else {
          const prevOn = Boolean(samples[i - 1][dch.key]);
          if (prevOn !== on) ctx.lineTo(x, prevOn ? yHigh : yBase);
          ctx.lineTo(x, y);
        }
      }
      ctx.stroke();
    });

    // 横轴时间刻度
    ctx.fillStyle = '#94a3b8';
    ctx.font = '10px Consolas, monospace';
    ctx.textAlign = 'center';
    for (let i = 0; i <= 5; i++) {
      const ratio = i / 5;
      const tVal = t0 + ratio * tSpan;
      ctx.fillText(`${tVal.toFixed(2)}s`, padL + ratio * plotW, h - 6);
    }

    // 绘制双游标 A / B
    const drawCursor = (ratio: number, color: string, tag: string) => {
      const cx = padL + ratio * plotW;
      ctx.save();
      ctx.strokeStyle = color;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(cx, padT);
      ctx.lineTo(cx, padT + plotH);
      ctx.stroke();
      ctx.fillStyle = color;
      ctx.fillRect(cx - 8, padT, 16, 13);
      ctx.fillStyle = '#090f19';
      ctx.font = 'bold 10px Consolas, monospace';
      ctx.textAlign = 'center';
      ctx.fillText(tag, cx, padT + 10);
      ctx.restore();
    };

    drawCursor(cursorA, '#38bdf8', 'A');
    drawCursor(cursorB, '#e879f9', 'B');

    ctx.restore();
  }, [samples, showVoltage, cursorA, cursorB, faultTriggerTimeSec]);

  const handlePointer = (e: React.PointerEvent<HTMLCanvasElement>, isDown: boolean) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const padL = 62;
    const padR = 14;
    const plotW = Math.max(1, rect.width - padL - padR);
    const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left - padL) / plotW));

    if (isDown) {
      const distA = Math.abs(ratio - cursorA);
      const distB = Math.abs(ratio - cursorB);
      const target = distA <= distB ? 'A' : 'B';
      setDragging(target);
      if (target === 'A') setCursorA(ratio);
      else setCursorB(ratio);
    } else if (dragging) {
      if (dragging === 'A') setCursorA(ratio);
      else setCursorB(ratio);
    }
  };

  const exportCsv = () => {
    if (samples.length === 0) return;
    const header = 't_s,ia_A,ib_A,ic_A,ua_kV,ub_kV,uc_kV,stage1,stage2,stage3,qf_closed\n';
    const body = samples
      .map((s) =>
        [
          s.t.toFixed(4),
          s.ia.toFixed(1),
          s.ib.toFixed(1),
          s.ic.toFixed(1),
          s.ua.toFixed(3),
          s.ub.toFixed(3),
          s.uc.toFixed(3),
          s.stage1Trip ? 1 : 0,
          s.stage2Trip ? 1 : 0,
          s.stage3Trip ? 1 : 0,
          s.qfClosed ? 1 : 0,
        ].join(',')
      )
      .join('\n');
    const blob = new Blob([header + body], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `fault-record-${Date.now()}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="flex h-full flex-col bg-slate-900 text-slate-100">
      {/* 录波仪控制条 */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-700 bg-slate-800 px-3 py-1.5 text-xs">
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1.5 font-semibold text-sky-300">
            <Waves className="h-3.5 w-3.5" />
            故障录波仪（1000Hz / 20点每周波）
          </span>
          <div className="flex overflow-hidden rounded border border-slate-600">
            <button
              type="button"
              onClick={() => setShowVoltage(false)}
              className={`px-2 py-0.5 ${!showVoltage ? 'bg-sky-600 text-white' : 'bg-slate-700 text-slate-300 hover:bg-slate-600'}`}
            >
              三相电流 Ia/Ib/Ic
            </button>
            <button
              type="button"
              onClick={() => setShowVoltage(true)}
              className={`px-2 py-0.5 ${showVoltage ? 'bg-sky-600 text-white' : 'bg-slate-700 text-slate-300 hover:bg-slate-600'}`}
            >
              三相电压 Ua/Ub/Uc
            </button>
          </div>
          <div className="hidden items-center gap-2 text-[11px] sm:flex">
            <span className="text-yellow-400">● A相</span>
            <span className="text-emerald-400">● B相</span>
            <span className="text-rose-400">● C相</span>
          </div>
        </div>

        {/* 双游标读数 */}
        <div className="flex flex-wrap items-center gap-3 font-mono-num text-[11px]">
          <span className="text-sky-300">
            游标A: {sA ? `${sA.t.toFixed(3)}s` : '--'}
          </span>
          <span className="text-fuchsia-300">
            游标B: {sB ? `${sB.t.toFixed(3)}s` : '--'}
          </span>
          <span className="rounded bg-slate-900 px-1.5 py-0.5 font-semibold text-amber-300">
            Δt = {deltaMs.toFixed(1)} ms
          </span>
          <button
            type="button"
            onClick={exportCsv}
            disabled={samples.length === 0}
            className="flex items-center gap-1 rounded border border-slate-600 bg-slate-700 px-2 py-0.5 text-slate-200 hover:bg-slate-600 disabled:opacity-40"
          >
            <Download className="h-3 w-3" />
            导出CSV
          </button>
          {onClear && (
            <button
              type="button"
              onClick={onClear}
              className="flex items-center gap-1 rounded border border-slate-600 bg-slate-700 px-2 py-0.5 text-slate-200 hover:bg-slate-600"
            >
              <RotateCcw className="h-3 w-3" />
              清屏
            </button>
          )}
        </div>
      </div>

      {/* Canvas 波形区 */}
      <div className="relative flex-1 overflow-hidden">
        <canvas
          ref={canvasRef}
          onPointerDown={(e) => handlePointer(e, true)}
          onPointerMove={(e) => handlePointer(e, false)}
          onPointerUp={() => setDragging(null)}
          onPointerLeave={() => setDragging(null)}
          className="h-full w-full cursor-crosshair block"
        />
      </div>
    </div>
  );
};
