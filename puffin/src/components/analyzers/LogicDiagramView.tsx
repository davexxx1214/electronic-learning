import React, { useState } from 'react';
import { LogicNodeState, RCS941EvalResult, RCS941Settings, RCS941Straps } from '@/core/micro-protect/rcs941';
import { RCS978EvalResult, RCS978Settings, RCS978Straps } from '@/core/micro-protect/rcs978';
import { RCS915EvalResult, RCS915Settings, RCS915Straps } from '@/core/micro-protect/rcs915';

interface LogicDiagramViewProps {
  title: string;
  nodes: LogicNodeState[];
  /** 可选：启用专业门电路级 SVG 矢量逻辑框图 */
  mode?: 'cards' | 'rcs941' | 'rcs978' | 'rcs915';
  rcs941Context?: {
    evalRes: RCS941EvalResult;
    settings: RCS941Settings;
    straps: RCS941Straps;
  };
  rcs978Context?: {
    evalRes: RCS978EvalResult;
    settings: RCS978Settings;
    straps: RCS978Straps;
  };
  rcs915Context?: {
    evalRes: RCS915EvalResult;
    settings: RCS915Settings;
    straps: RCS915Straps;
  };
}

/** 电平连线颜色辅助 */
const wireColor = (on: boolean) => (on ? '#e11d48' : '#94a3b8');
const wireWidth = (on: boolean) => (on ? 2.4 : 1.5);

/** 标准 IEC 逻辑门方块（& 与门 / ≥1 或门 / 延时 t） */
const GateBox: React.FC<{
  x: number;
  y: number;
  w?: number;
  h?: number;
  symbol: string;
  active: boolean;
  subLabel?: string;
}> = ({ x, y, w = 44, h = 44, symbol, active, subLabel }) => (
  <g>
    <rect
      x={x}
      y={y}
      width={w}
      height={h}
      rx={4}
      fill={active ? '#fff1f2' : '#f8fafc'}
      stroke={active ? '#e11d48' : '#64748b'}
      strokeWidth={active ? 2.2 : 1.5}
    />
    <text
      x={x + w / 2}
      y={y + h / 2 + (subLabel ? -2 : 4)}
      textAnchor="middle"
      fontSize={13}
      fontWeight={800}
      fill={active ? '#be123c' : '#334155'}
    >
      {symbol}
    </text>
    {subLabel && (
      <text
        x={x + w / 2}
        y={y + h / 2 + 12}
        textAnchor="middle"
        fontSize={9}
        fill={active ? '#e11d48' : '#64748b'}
      >
        {subLabel}
      </text>
    )}
  </g>
);

/** 输入信号节点胶囊 */
const InputPill: React.FC<{
  x: number;
  y: number;
  w?: number;
  label: string;
  active: boolean;
  inverted?: boolean;
}> = ({ x, y, w = 112, label, active, inverted }) => {
  // 若带非门取反，显示原始条件，并在右端画取反小圆圈
  return (
    <g>
      <rect
        x={x}
        y={y - 12}
        width={w}
        height={24}
        rx={4}
        fill={active ? '#ffe4e6' : '#f1f5f9'}
        stroke={active ? '#e11d48' : '#94a3b8'}
        strokeWidth={active ? 1.8 : 1.2}
      />
      <text
        x={x + w / 2}
        y={y + 3.5}
        textAnchor="middle"
        fontSize={10}
        fontWeight={700}
        fill={active ? '#9f1239' : '#475569'}
      >
        {label}
      </text>
      {inverted && (
        <circle
          cx={x + w + 5}
          cy={y}
          r={4}
          fill="#ffffff"
          stroke={wireColor(!active)}
          strokeWidth={1.8}
        />
      )}
    </g>
  );
};

/** 出口结果框 */
const OutputBox: React.FC<{
  x: number;
  y: number;
  w?: number;
  label: string;
  sub?: string;
  active: boolean;
}> = ({ x, y, w = 114, label, sub, active }) => (
  <g>
    <rect
      x={x}
      y={y - 18}
      width={w}
      height={36}
      rx={6}
      fill={active ? '#e11d48' : '#f1f5f9'}
      stroke={active ? '#9f1239' : '#64748b'}
      strokeWidth={2}
    />
    <text
      x={x + w / 2}
      y={y + (sub ? -2 : 4)}
      textAnchor="middle"
      fontSize={11}
      fontWeight={800}
      fill={active ? '#ffffff' : '#334155'}
    >
      {label}
    </text>
    {sub && (
      <text
        x={x + w / 2}
        y={y + 11}
        textAnchor="middle"
        fontSize={9}
        fill={active ? '#ffe4e6' : '#64748b'}
      >
        {sub}
      </text>
    )}
  </g>
);

/**
 * 微机保护内部数字逻辑框图实时电平追踪视图
 * 支持传统电平卡片与专业 IEC 门电路（& / ≥1 / 非门 / 延时 t）矢量框图双模式
 */
export const LogicDiagramView: React.FC<LogicDiagramViewProps> = ({
  title,
  nodes,
  mode = 'cards',
  rcs941Context,
  rcs978Context,
  rcs915Context,
}) => {
  const [tab941, setTab941] = useState<'dp' | 'zero' | 'ar' | 'trip'>('dp');
  const [tab978, setTab978] = useState<'diff' | 'trip'>('diff');
  const [tab915, setTab915] = useState<'busdiff' | 'tie' | 'bf'>('busdiff');

  const renderRCS941Svg = () => {
    if (!rcs941Context) return null;
    const { evalRes, settings, straps } = rcs941Context;
    const distPermit = evalRes.qdStarted && !evalRes.tvBroken && straps.lpDistance;
    const distAny = evalRes.dist1Pickup || evalRes.dist2Pickup || evalRes.dist3Pickup;
    const zeroAny = evalRes.zero1Pickup || evalRes.zero2Pickup;
    const arPermit = straps.lpAR && !straps.lpBlockAR;
    const arStart = arPermit && evalRes.tripOutput;

    if (tab941 === 'dp') {
      return (
        <svg viewBox="0 0 600 220" className="w-full min-w-[540px] h-auto select-none">
          {/* 左侧：开放条件与门 */}
          <InputPill x={12} y={32} label="启动元件 1QD" active={evalRes.qdStarted} />
          <InputPill x={12} y={64} label="TV 断线告警" active={evalRes.tvBroken} inverted />
          <InputPill x={12} y={96} label="1LP5 投距离" active={straps.lpDistance} />

          <line x1={124} y1={32} x2={160} y2={32} stroke={wireColor(evalRes.qdStarted)} strokeWidth={wireWidth(evalRes.qdStarted)} />
          <line x1={160} y1={32} x2={160} y2={52} stroke={wireColor(evalRes.qdStarted)} strokeWidth={wireWidth(evalRes.qdStarted)} />
          <line x1={160} y1={52} x2={176} y2={52} stroke={wireColor(evalRes.qdStarted)} strokeWidth={wireWidth(evalRes.qdStarted)} />

          <line x1={133} y1={64} x2={176} y2={64} stroke={wireColor(!evalRes.tvBroken)} strokeWidth={wireWidth(!evalRes.tvBroken)} />

          <line x1={124} y1={96} x2={160} y2={96} stroke={wireColor(straps.lpDistance)} strokeWidth={wireWidth(straps.lpDistance)} />
          <line x1={160} y1={96} x2={160} y2={76} stroke={wireColor(straps.lpDistance)} strokeWidth={wireWidth(straps.lpDistance)} />
          <line x1={160} y1={76} x2={176} y2={76} stroke={wireColor(straps.lpDistance)} strokeWidth={wireWidth(straps.lpDistance)} />

          <GateBox x={176} y={40} w={42} h={48} symbol="&" subLabel="开放" active={distPermit} />

          {/* 开放许可竖母线分给 I/II/III 段与门 */}
          <line x1={218} y1={64} x2={244} y2={64} stroke={wireColor(distPermit)} strokeWidth={wireWidth(distPermit)} />
          <line x1={244} y1={42} x2={244} y2={182} stroke={wireColor(distPermit)} strokeWidth={wireWidth(distPermit)} />
          <line x1={244} y1={42} x2={278} y2={42} stroke={wireColor(distPermit)} strokeWidth={wireWidth(distPermit)} />
          <line x1={244} y1={112} x2={278} y2={112} stroke={wireColor(distPermit)} strokeWidth={wireWidth(distPermit)} />
          <line x1={244} y1={182} x2={278} y2={182} stroke={wireColor(distPermit)} strokeWidth={wireWidth(distPermit)} />

          {/* 阻抗元件输入 */}
          <InputPill x={12} y={136} w={118} label={`Z_I ≤ ${settings.z1Ohm}Ω`} active={evalRes.dist1Pickup} />
          <InputPill x={12} y={168} w={118} label={`Z_II ≤ ${settings.z2Ohm}Ω`} active={evalRes.dist2Pickup} />
          <InputPill x={12} y={200} w={118} label={`Z_III ≤ ${settings.z3Ohm}Ω`} active={evalRes.dist3Pickup} />

          {/* 连接到三段与门下输入端 */}
          <polyline points="130,136 254,136 254,58 278,58" fill="none" stroke={wireColor(evalRes.dist1Pickup)} strokeWidth={wireWidth(evalRes.dist1Pickup)} />
          <polyline points="130,168 262,168 262,128 278,128" fill="none" stroke={wireColor(evalRes.dist2Pickup)} strokeWidth={wireWidth(evalRes.dist2Pickup)} />
          <polyline points="130,200 268,200 268,196 278,196" fill="none" stroke={wireColor(evalRes.dist3Pickup)} strokeWidth={wireWidth(evalRes.dist3Pickup)} />

          <GateBox x={278} y={32} w={36} h={36} symbol="&" subLabel="I段" active={evalRes.dist1Pickup} />
          <GateBox x={278} y={102} w={36} h={36} symbol="&" subLabel="II段" active={evalRes.dist2Pickup} />
          <GateBox x={278} y={172} w={36} h={36} symbol="&" subLabel="III段" active={evalRes.dist3Pickup} />

          {/* 延时块 */}
          <line x1={314} y1={50} x2={410} y2={50} stroke={wireColor(evalRes.dist1Pickup)} strokeWidth={wireWidth(evalRes.dist1Pickup)} />
          <text x={360} y={44} textAnchor="middle" fontSize={9} fill="#64748b">瞬时 0s</text>

          <line x1={314} y1={120} x2={340} y2={120} stroke={wireColor(evalRes.dist2Pickup)} strokeWidth={wireWidth(evalRes.dist2Pickup)} />
          <GateBox x={340} y={104} w={48} h={32} symbol="t2" subLabel={`${settings.t2Sec}s`} active={evalRes.dist2Pickup} />
          <line x1={388} y1={120} x2={410} y2={120} stroke={wireColor(evalRes.dist2Pickup)} strokeWidth={wireWidth(evalRes.dist2Pickup)} />

          <line x1={314} y1={190} x2={340} y2={190} stroke={wireColor(evalRes.dist3Pickup)} strokeWidth={wireWidth(evalRes.dist3Pickup)} />
          <GateBox x={340} y={174} w={48} h={32} symbol="t3" subLabel={`${settings.t3Sec}s`} active={evalRes.dist3Pickup} />
          <line x1={388} y1={190} x2={410} y2={190} stroke={wireColor(evalRes.dist3Pickup)} strokeWidth={wireWidth(evalRes.dist3Pickup)} />

          {/* 汇总到或门 ≥1 */}
          <polyline points="410,50 410,104 424,104" fill="none" stroke={wireColor(evalRes.dist1Pickup)} strokeWidth={wireWidth(evalRes.dist1Pickup)} />
          <line x1={410} y1={120} x2={424} y2={120} stroke={wireColor(evalRes.dist2Pickup)} strokeWidth={wireWidth(evalRes.dist2Pickup)} />
          <polyline points="410,190 410,136 424,136" fill="none" stroke={wireColor(evalRes.dist3Pickup)} strokeWidth={wireWidth(evalRes.dist3Pickup)} />

          <GateBox x={424} y={94} w={42} h={52} symbol="≥1" active={distAny} />
          <line x1={466} y1={120} x2={482} y2={120} stroke={wireColor(distAny)} strokeWidth={wireWidth(distAny)} />
          <OutputBox x={482} y={120} w={106} label="距离保护动作" sub={distAny ? '送总跳闸逻辑' : '未动作'} active={distAny} />
        </svg>
      );
    }

    if (tab941 === 'zero') {
      return (
        <svg viewBox="0 0 600 185" className="w-full min-w-[540px] h-auto select-none">
          <InputPill x={14} y={36} w={122} label="启动元件 1QD" active={evalRes.qdStarted} />
          <InputPill x={14} y={70} w={122} label={`3I0 ≥ ${settings.i01Amp}A (I段)`} active={evalRes.i03Amp >= settings.i01Amp} />
          <InputPill x={14} y={102} w={122} label="1LP6 零序I段" active={straps.lpZero1} />
          <InputPill x={14} y={136} w={122} label={`3I0 ≥ ${settings.i02Amp}A (II段)`} active={evalRes.i03Amp >= settings.i02Amp} />
          <InputPill x={14} y={168} w={122} label="1LP7 零序II段" active={straps.lpZero2} />

          {/* 启动母线 */}
          <polyline points="136,36 178,36 178,130 218,130" fill="none" stroke={wireColor(evalRes.qdStarted)} strokeWidth={wireWidth(evalRes.qdStarted)} />
          <line x1={178} y1={56} x2={218} y2={56} stroke={wireColor(evalRes.qdStarted)} strokeWidth={wireWidth(evalRes.qdStarted)} />

          <line x1={136} y1={70} x2={218} y2={70} stroke={wireColor(evalRes.i03Amp >= settings.i01Amp)} strokeWidth={wireWidth(evalRes.i03Amp >= settings.i01Amp)} />
          <polyline points="136,102 192,102 192,84 218,84" fill="none" stroke={wireColor(straps.lpZero1)} strokeWidth={wireWidth(straps.lpZero1)} />

          <polyline points="136,136 198,136 198,144 218,144" fill="none" stroke={wireColor(evalRes.i03Amp >= settings.i02Amp)} strokeWidth={wireWidth(evalRes.i03Amp >= settings.i02Amp)} />
          <polyline points="136,168 206,168 206,158 218,158" fill="none" stroke={wireColor(straps.lpZero2)} strokeWidth={wireWidth(straps.lpZero2)} />

          <GateBox x={218} y={46} w={42} h={48} symbol="&" subLabel="零序I" active={evalRes.zero1Pickup} />
          <GateBox x={218} y={120} w={42} h={48} symbol="&" subLabel="零序II" active={evalRes.zero2Pickup} />

          <line x1={260} y1={70} x2={296} y2={70} stroke={wireColor(evalRes.zero1Pickup)} strokeWidth={wireWidth(evalRes.zero1Pickup)} />
          <GateBox x={296} y={54} w={50} h={32} symbol="t01" subLabel={`${settings.t01Sec}s`} active={evalRes.zero1Pickup} />

          <line x1={260} y1={144} x2={296} y2={144} stroke={wireColor(evalRes.zero2Pickup)} strokeWidth={wireWidth(evalRes.zero2Pickup)} />
          <GateBox x={296} y={128} w={50} h={32} symbol="t02" subLabel={`${settings.t02Sec}s`} active={evalRes.zero2Pickup} />

          <polyline points="346,70 388,70 388,96 410,96" fill="none" stroke={wireColor(evalRes.zero1Pickup)} strokeWidth={wireWidth(evalRes.zero1Pickup)} />
          <polyline points="346,144 388,144 388,118 410,118" fill="none" stroke={wireColor(evalRes.zero2Pickup)} strokeWidth={wireWidth(evalRes.zero2Pickup)} />

          <GateBox x={410} y={82} w={42} h={50} symbol="≥1" active={zeroAny} />
          <line x1={452} y1={107} x2={478} y2={107} stroke={wireColor(zeroAny)} strokeWidth={wireWidth(zeroAny)} />
          <OutputBox x={478} y={107} w={108} label="零序过流动作" sub={`3I0=${evalRes.i03Amp.toFixed(2)}A`} active={zeroAny} />
        </svg>
      );
    }

    if (tab941 === 'ar') {
      return (
        <svg viewBox="0 0 600 170" className="w-full min-w-[540px] h-auto select-none">
          <InputPill x={16} y={36} w={132} label="1LP2 投重合闸" active={straps.lpAR} />
          <InputPill x={16} y={72} w={132} label="1LP13 闭锁重合闸" active={straps.lpBlockAR} inverted />
          <InputPill x={16} y={108} w={132} label="重合闸充电完成" active={arPermit} />
          <InputPill x={16} y={144} w={132} label="保护跳闸启动 AR" active={evalRes.tripOutput} />

          <polyline points="148,36 206,36 206,68 232,68" fill="none" stroke={wireColor(straps.lpAR)} strokeWidth={wireWidth(straps.lpAR)} />
          <line x1={157} y1={72} x2={232} y2={72} stroke={wireColor(!straps.lpBlockAR)} strokeWidth={wireWidth(!straps.lpBlockAR)} />
          <polyline points="148,108 196,108 196,94 232,94" fill="none" stroke={wireColor(arPermit)} strokeWidth={wireWidth(arPermit)} />
          <polyline points="148,144 214,144 214,112 232,112" fill="none" stroke={wireColor(evalRes.tripOutput)} strokeWidth={wireWidth(evalRes.tripOutput)} />

          <GateBox x={232} y={56} w={48} h={68} symbol="&" subLabel="AR启动" active={arStart} />

          <line x1={280} y1={90} x2={330} y2={90} stroke={wireColor(arStart)} strokeWidth={wireWidth(arStart)} />
          <GateBox x={330} y={70} w={68} h={40} symbol="t_AR" subLabel={`${settings.arTimeSec.toFixed(1)}s`} active={arStart} />

          <line x1={398} y1={90} x2={456} y2={90} stroke={wireColor(arStart)} strokeWidth={wireWidth(arStart)} />
          <OutputBox
            x={456}
            y={90}
            w={126}
            label="三相重合闸出口"
            sub={arStart ? '计时重合断路器' : arPermit ? '充电待命' : '已退出/闭锁'}
            active={arStart}
          />
        </svg>
      );
    }

    // 总跳闸逻辑
    const anyProt = distAny || zeroAny;
    return (
      <svg viewBox="0 0 600 165" className="w-full min-w-[540px] h-auto select-none">
        <InputPill x={18} y={42} w={132} label="距离保护动作" active={distAny} />
        <InputPill x={18} y={84} w={132} label="零序过流动作" active={zeroAny} />
        <InputPill x={18} y={134} w={132} label="1LP1 跳闸硬压板" active={straps.lpTrip} />

        <polyline points="150,42 196,42 196,54 218,54" fill="none" stroke={wireColor(distAny)} strokeWidth={wireWidth(distAny)} />
        <polyline points="150,84 196,84 196,74 218,74" fill="none" stroke={wireColor(zeroAny)} strokeWidth={wireWidth(zeroAny)} />

        <GateBox x={218} y={40} w={44} h={48} symbol="≥1" active={anyProt} />
        <polyline points="262,64 310,64 310,82 332,82" fill="none" stroke={wireColor(anyProt)} strokeWidth={wireWidth(anyProt)} />
        <polyline points="150,134 310,134 310,108 332,108" fill="none" stroke={wireColor(straps.lpTrip)} strokeWidth={wireWidth(straps.lpTrip)} />

        <GateBox x={332} y={70} w={46} h={52} symbol="&" subLabel="出口" active={evalRes.tripOutput} />
        <line x1={378} y1={96} x2={446} y2={96} stroke={wireColor(evalRes.tripOutput)} strokeWidth={wireWidth(evalRes.tripOutput)} />

        <OutputBox
          x={446}
          y={96}
          w={136}
          label="断路器跳闸线圈 TQ"
          sub={
            evalRes.expectedTripTimeSec !== null
              ? `动作时间 ${(evalRes.expectedTripTimeSec * 1000).toFixed(0)} ms`
              : '未出口'
          }
          active={evalRes.tripOutput}
        />
      </svg>
    );
  };

  const renderRCS978Svg = () => {
    if (!rcs978Context) return null;
    const { evalRes, settings, straps } = rcs978Context;
    const ratioEffective = evalRes.ratioDiffRawAct && !evalRes.harmonicBlocked;
    const diffAny = evalRes.diffFastAct || ratioEffective;
    const anyProt = diffAny || evalRes.overcurrentAct || evalRes.heavyGasAct;
    const tripHigh = anyProt && straps.lpTripHigh;
    const tripLow = anyProt && straps.lpTripLow;

    if (tab978 === 'diff') {
      return (
        <svg viewBox="0 0 600 210" className="w-full min-w-[540px] h-auto select-none">
          {/* 上支路：差动速断（不受谐波闭锁） */}
          <InputPill x={12} y={32} w={132} label="1LP2 投差动速断" active={straps.lpDiffFast} />
          <InputPill x={12} y={64} w={132} label={`Id ≥ Isd (${settings.isdA}A)`} active={evalRes.maxIdA >= settings.isdA} />
          <line x1={144} y1={32} x2={220} y2={32} stroke={wireColor(straps.lpDiffFast)} strokeWidth={wireWidth(straps.lpDiffFast)} />
          <line x1={220} y1={32} x2={220} y2={42} stroke={wireColor(straps.lpDiffFast)} strokeWidth={wireWidth(straps.lpDiffFast)} />
          <line x1={144} y1={64} x2={220} y2={64} stroke={wireColor(evalRes.maxIdA >= settings.isdA)} strokeWidth={wireWidth(evalRes.maxIdA >= settings.isdA)} />
          <line x1={220} y1={64} x2={220} y2={58} stroke={wireColor(evalRes.maxIdA >= settings.isdA)} strokeWidth={wireWidth(evalRes.maxIdA >= settings.isdA)} />
          <GateBox x={220} y={28} w={46} h={42} symbol="&" subLabel="速断" active={evalRes.diffFastAct} />

          {/* 下支路：比率差动 + 二次谐波制动闭锁（带非门圆圈） */}
          <InputPill x={12} y={114} w={132} label="1LP1 投比率差动" active={straps.lpDiff} />
          <InputPill x={12} y={148} w={132} label={`Id ≥ ${evalRes.thresholdAtWorkPointA.toFixed(2)}A`} active={evalRes.ratioDiffRawAct} />
          <InputPill x={12} y={182} w={132} label={`2次谐波 ≥ ${settings.harmonic2BlockPct}%`} active={evalRes.harmonicBlocked} inverted />

          <polyline points="144,114 196,114 196,132 220,132" fill="none" stroke={wireColor(straps.lpDiff)} strokeWidth={wireWidth(straps.lpDiff)} />
          <line x1={144} y1={148} x2={220} y2={148} stroke={wireColor(evalRes.ratioDiffRawAct)} strokeWidth={wireWidth(evalRes.ratioDiffRawAct)} />
          <polyline points="153,182 196,182 196,164 220,164" fill="none" stroke={wireColor(!evalRes.harmonicBlocked)} strokeWidth={wireWidth(!evalRes.harmonicBlocked)} />
          <GateBox x={220} y={120} w={46} h={56} symbol="&" subLabel="比率" active={ratioEffective} />

          {/* 合并到或门 ≥1 */}
          <polyline points="266,49 344,49 344,86 376,86" fill="none" stroke={wireColor(evalRes.diffFastAct)} strokeWidth={wireWidth(evalRes.diffFastAct)} />
          <polyline points="266,148 344,148 344,112 376,112" fill="none" stroke={wireColor(ratioEffective)} strokeWidth={wireWidth(ratioEffective)} />

          <GateBox x={376} y={74} w={46} h={50} symbol="≥1" active={diffAny} />
          <line x1={422} y1={99} x2={456} y2={99} stroke={wireColor(diffAny)} strokeWidth={wireWidth(diffAny)} />
          <OutputBox
            x={456}
            y={99}
            w={130}
            label="变压器差动出口"
            sub={evalRes.harmonicBlocked && evalRes.ratioDiffRawAct && !evalRes.diffFastAct ? '二次谐波闭锁' : diffAny ? '送各侧跳闸' : '制动可靠'}
            active={diffAny}
          />
        </svg>
      );
    }

    // 主变总跳闸出口逻辑
    return (
      <svg viewBox="0 0 600 195" className="w-full min-w-[540px] h-auto select-none">
        <InputPill x={12} y={34} w={122} label="差动保护出口" active={diffAny} />
        <InputPill x={12} y={74} w={122} label="复压过流后备" active={evalRes.overcurrentAct} />
        <InputPill x={12} y={114} w={122} label="本体重瓦斯" active={evalRes.heavyGasAct} />

        <polyline points="134,34 198,34 198,58 220,58" fill="none" stroke={wireColor(diffAny)} strokeWidth={wireWidth(diffAny)} />
        <line x1={134} y1={74} x2={156} y2={74} stroke={wireColor(evalRes.overcurrentAct)} strokeWidth={wireWidth(evalRes.overcurrentAct)} />
        <GateBox x={156} y={59} w={42} h={30} symbol="t" subLabel={`${settings.overcurrentTimeSec}s`} active={evalRes.overcurrentAct} />
        <line x1={198} y1={74} x2={220} y2={74} stroke={wireColor(evalRes.overcurrentAct)} strokeWidth={wireWidth(evalRes.overcurrentAct)} />
        <polyline points="134,114 198,114 198,90 220,90" fill="none" stroke={wireColor(evalRes.heavyGasAct)} strokeWidth={wireWidth(evalRes.heavyGasAct)} />

        <GateBox x={220} y={48} w={44} h={54} symbol="≥1" active={anyProt} />

        {/* 分两路接 8LP1 / 8LP2 */}
        <line x1={264} y1={75} x2={316} y2={75} stroke={wireColor(anyProt)} strokeWidth={wireWidth(anyProt)} />
        <line x1={316} y1={48} x2={316} y2={132} stroke={wireColor(anyProt)} strokeWidth={wireWidth(anyProt)} />
        <line x1={316} y1={48} x2={352} y2={48} stroke={wireColor(anyProt)} strokeWidth={wireWidth(anyProt)} />
        <line x1={316} y1={132} x2={352} y2={132} stroke={wireColor(anyProt)} strokeWidth={wireWidth(anyProt)} />

        <InputPill x={182} y={156} w={116} label="8LP1 跳高压侧" active={straps.lpTripHigh} />
        <InputPill x={182} y={182} w={116} label="8LP2 跳低压侧" active={straps.lpTripLow} />

        <polyline points="298,156 330,156 330,66 352,66" fill="none" stroke={wireColor(straps.lpTripHigh)} strokeWidth={wireWidth(straps.lpTripHigh)} />
        <polyline points="298,182 340,182 340,150 352,150" fill="none" stroke={wireColor(straps.lpTripLow)} strokeWidth={wireWidth(straps.lpTripLow)} />

        <GateBox x={352} y={38} w={40} h={38} symbol="&" active={tripHigh} />
        <GateBox x={352} y={122} w={40} h={38} symbol="&" active={tripLow} />

        <line x1={392} y1={57} x2={448} y2={57} stroke={wireColor(tripHigh)} strokeWidth={wireWidth(tripHigh)} />
        <line x1={392} y1={141} x2={448} y2={141} stroke={wireColor(tripLow)} strokeWidth={wireWidth(tripLow)} />

        <OutputBox x={448} y={57} w={132} label="跳高压侧断路器" sub={tripHigh ? '出口动作' : '未动作'} active={tripHigh} />
        <OutputBox x={448} y={141} w={132} label="跳低压侧断路器" sub={tripLow ? '出口动作' : '未动作'} active={tripLow} />
      </svg>
    );
  };

  const renderRCS915Svg = () => {
    if (!rcs915Context) return null;
    const { evalRes, settings, straps } = rcs915Context;
    const taBlocked = evalRes.taBrokenBlock || evalRes.taSatBlocked;
    const bigPermit = straps.lpBusDiff && evalRes.bigDiff.act && !taBlocked;
    const v1Permit = !straps.lpVoltBlock || evalRes.bus1VoltBlock.open;
    const v2Permit = !straps.lpVoltBlock || evalRes.bus2VoltBlock.open;
    const b1Sel = evalRes.runMode === 'single_interconnect' || evalRes.bus1Diff.act;
    const b2Sel = evalRes.runMode === 'single_interconnect' || evalRes.bus2Diff.act;

    if (tab915 === 'busdiff') {
      return (
        <svg viewBox="0 0 620 225" className="w-full min-w-[540px] h-auto select-none">
          {/* 左：大差开放总条件 */}
          <InputPill x={10} y={32} w={122} label="1LP1 母差投入" active={straps.lpBusDiff} />
          <InputPill x={10} y={66} w={122} label={`大差 Id>K·Ir (${evalRes.bigDiff.kUsed})`} active={evalRes.bigDiff.act} />
          <InputPill x={10} y={100} w={122} label="TA断线/抗饱和闭锁" active={taBlocked} inverted />

          <polyline points="132,32 162,32 162,54 176,54" fill="none" stroke={wireColor(straps.lpBusDiff)} strokeWidth={wireWidth(straps.lpBusDiff)} />
          <line x1={132} y1={66} x2={176} y2={66} stroke={wireColor(evalRes.bigDiff.act)} strokeWidth={wireWidth(evalRes.bigDiff.act)} />
          <polyline points="141,100 162,100 162,78 176,78" fill="none" stroke={wireColor(!taBlocked)} strokeWidth={wireWidth(!taBlocked)} />

          <GateBox x={176} y={40} w={44} h={52} symbol="&" subLabel="大差" active={bigPermit} />

          {/* 大差母线分给 I母与 II母选母与门 */}
          <line x1={220} y1={66} x2={244} y2={66} stroke={wireColor(bigPermit)} strokeWidth={wireWidth(bigPermit)} />
          <line x1={244} y1={48} x2={244} y2={166} stroke={wireColor(bigPermit)} strokeWidth={wireWidth(bigPermit)} />
          <line x1={244} y1={48} x2={292} y2={48} stroke={wireColor(bigPermit)} strokeWidth={wireWidth(bigPermit)} />
          <line x1={244} y1={166} x2={292} y2={166} stroke={wireColor(bigPermit)} strokeWidth={wireWidth(bigPermit)} />

          {/* 小差与复压输入 */}
          <InputPill x={10} y={136} w={122} label={evalRes.runMode === 'single_interconnect' ? '单母互联(无选母)' : 'I母小差 + I母复压'} active={b1Sel && v1Permit} />
          <InputPill x={10} y={176} w={122} label={evalRes.runMode === 'single_interconnect' ? '单母互联(无选母)' : 'II母小差 + II母复压'} active={b2Sel && v2Permit} />
          <InputPill x={10} y={208} w={122} label="8LP1/8LP2 跳闸压板" active={straps.lpTripBus1 || straps.lpTripBus2} />

          <polyline points="132,136 260,136 260,72 292,72" fill="none" stroke={wireColor(b1Sel && v1Permit)} strokeWidth={wireWidth(b1Sel && v1Permit)} />
          <polyline points="132,176 268,176 268,186 292,186" fill="none" stroke={wireColor(b2Sel && v2Permit)} strokeWidth={wireWidth(b2Sel && v2Permit)} />

          <GateBox x={292} y={38} w={44} h={46} symbol="&" subLabel="选I母" active={evalRes.diffTripBus1} />
          <GateBox x={292} y={154} w={44} h={46} symbol="&" subLabel="选II母" active={evalRes.diffTripBus2} />

          {/* 出口至跳I母、跳II母与跳母联(或门) */}
          <line x1={336} y1={61} x2={488} y2={61} stroke={wireColor(evalRes.diffTripBus1)} strokeWidth={wireWidth(evalRes.diffTripBus1)} />
          <line x1={336} y1={177} x2={488} y2={177} stroke={wireColor(evalRes.diffTripBus2)} strokeWidth={wireWidth(evalRes.diffTripBus2)} />

          {/* 中间或门 -> 跳母联 */}
          <polyline points="366,61 366,110 392,110" fill="none" stroke={wireColor(evalRes.diffTripBus1)} strokeWidth={wireWidth(evalRes.diffTripBus1)} />
          <polyline points="366,177 366,128 392,128" fill="none" stroke={wireColor(evalRes.diffTripBus2)} strokeWidth={wireWidth(evalRes.diffTripBus2)} />
          <GateBox x={392} y={98} w={40} h={42} symbol="≥1" active={evalRes.diffTripTie} />
          <line x1={432} y1={119} x2={488} y2={119} stroke={wireColor(evalRes.diffTripTie)} strokeWidth={wireWidth(evalRes.diffTripTie)} />

          <OutputBox x={488} y={61} w={118} label="跳 I 母出口" sub={evalRes.finalTripBus1 ? '14ms 切除I母' : '未出口'} active={evalRes.finalTripBus1} />
          <OutputBox x={488} y={119} w={118} label="跳母联开关" sub={evalRes.finalTripTie ? '快速解列母联' : '未出口'} active={evalRes.finalTripTie} />
          <OutputBox x={488} y={177} w={118} label="跳 II 母出口" sub={evalRes.finalTripBus2 ? '14ms 切除II母' : '未出口'} active={evalRes.finalTripBus2} />
        </svg>
      );
    }

    if (tab915 === 'tie') {
      const dzAny = evalRes.deadZoneTripBus1 || evalRes.deadZoneTripBus2;
      return (
        <svg viewBox="0 0 620 205" className="w-full min-w-[540px] h-auto select-none">
          {/* 上：母联充电保护 */}
          <InputPill x={12} y={36} w={156} label={`母联合闸300ms + I≥${settings.iChargeA}A`} active={evalRes.tieChargeTrip} />
          <line x1={168} y1={36} x2={466} y2={36} stroke={wireColor(evalRes.tieChargeTrip)} strokeWidth={wireWidth(evalRes.tieChargeTrip)} />
          <text x={315} y={30} textAnchor="middle" fontSize={9} fill="#64748b">不经复压闭锁 · 瞬时动作</text>
          <OutputBox x={466} y={36} w={138} label="充电保护跳母联" sub={evalRes.tieChargeTrip ? '20ms 跳母联' : '未动作'} active={evalRes.tieChargeTrip} />

          {/* 中：母联死区保护 */}
          <InputPill x={12} y={102} w={156} label="母联TWJ=1 + 母联TA有流" active={dzAny} />
          <line x1={168} y1={102} x2={244} y2={102} stroke={wireColor(dzAny)} strokeWidth={wireWidth(dzAny)} />
          <GateBox x={244} y={84} w={54} h={36} symbol="Tsq" subLabel={`${(settings.tDeadZoneSec * 1000).toFixed(0)}ms`} active={dzAny} />
          <line x1={298} y1={102} x2={466} y2={102} stroke={wireColor(dzAny)} strokeWidth={wireWidth(dzAny)} />
          <OutputBox x={466} y={102} w={138} label="死区跳另一母线" sub={dzAny ? '切除死区侧母线' : '未动作'} active={dzAny} />

          {/* 下：母联失灵保护 */}
          <InputPill x={12} y={168} w={156} label={`跳母联后 I≥${settings.iTieBreakerFailA}A + 双复压`} active={evalRes.tieFailTripBoth} />
          <line x1={168} y1={168} x2={244} y2={168} stroke={wireColor(evalRes.tieFailTripBoth)} strokeWidth={wireWidth(evalRes.tieFailTripBoth)} />
          <GateBox x={244} y={150} w={54} h={36} symbol="Tmsl" subLabel={`${settings.tTieBreakerFailSec}s`} active={evalRes.tieFailTripBoth} />
          <line x1={298} y1={168} x2={466} y2={168} stroke={wireColor(evalRes.tieFailTripBoth)} strokeWidth={wireWidth(evalRes.tieFailTripBoth)} />
          <OutputBox x={466} y={168} w={138} label="母联失灵切双母" sub={evalRes.tieFailTripBoth ? '切除 I/II 母' : '未动作'} active={evalRes.tieFailTripBoth} />
        </svg>
      );
    }

    // 断路器失灵保护 (图 3.9)
    const bfAct = Boolean(evalRes.bfRetripBranchId);
    return (
      <svg viewBox="0 0 620 190" className="w-full min-w-[540px] h-auto select-none">
        <InputPill x={12} y={38} w={142} label="1LP4 断路器失灵压板" active={straps.lpBreakerFail} />
        <InputPill x={12} y={78} w={142} label="支路保护跳闸开入" active={bfAct} />
        <InputPill x={12} y={118} w={142} label={`失灵电流 I ≥ ${settings.iBfCurrentA}A`} active={bfAct} />
        <InputPill x={12} y={158} w={142} label="所在母线复压闭锁开放" active={bfAct} />

        <polyline points="154,38 194,38 194,74 216,74" fill="none" stroke={wireColor(straps.lpBreakerFail)} strokeWidth={wireWidth(straps.lpBreakerFail)} />
        <polyline points="154,78 194,78 194,88 216,88" fill="none" stroke={wireColor(bfAct)} strokeWidth={wireWidth(bfAct)} />
        <polyline points="154,118 194,118 194,104 216,104" fill="none" stroke={wireColor(bfAct)} strokeWidth={wireWidth(bfAct)} />
        <polyline points="154,158 194,158 194,120 216,120" fill="none" stroke={wireColor(bfAct)} strokeWidth={wireWidth(bfAct)} />

        <GateBox x={216} y={62} w={46} h={68} symbol="&" subLabel="失灵" active={bfAct} />

        <line x1={262} y1={96} x2={294} y2={96} stroke={wireColor(bfAct)} strokeWidth={wireWidth(bfAct)} />
        <line x1={294} y1={36} x2={294} y2={156} stroke={wireColor(bfAct)} strokeWidth={wireWidth(bfAct)} />
        <line x1={294} y1={36} x2={326} y2={36} stroke={wireColor(bfAct)} strokeWidth={wireWidth(bfAct)} />
        <line x1={294} y1={96} x2={326} y2={96} stroke={wireColor(bfAct)} strokeWidth={wireWidth(bfAct)} />
        <line x1={294} y1={156} x2={326} y2={156} stroke={wireColor(bfAct)} strokeWidth={wireWidth(bfAct)} />

        <GateBox x={326} y={20} w={56} h={32} symbol="Tgt" subLabel={`${settings.tBfRetripSec}s`} active={bfAct} />
        <GateBox x={326} y={80} w={56} h={32} symbol="Tml" subLabel={`${settings.tBfTieSec}s`} active={evalRes.bfTripTie} />
        <GateBox x={326} y={140} w={56} h={32} symbol="Tsl" subLabel={`${settings.tBfBusSec}s`} active={evalRes.bfTripBus1 || evalRes.bfTripBus2} />

        <line x1={382} y1={36} x2={460} y2={36} stroke={wireColor(bfAct)} strokeWidth={wireWidth(bfAct)} />
        <line x1={382} y1={96} x2={460} y2={96} stroke={wireColor(evalRes.bfTripTie)} strokeWidth={wireWidth(evalRes.bfTripTie)} />
        <line x1={382} y1={156} x2={460} y2={156} stroke={wireColor(evalRes.bfTripBus1 || evalRes.bfTripBus2)} strokeWidth={wireWidth(evalRes.bfTripBus1 || evalRes.bfTripBus2)} />

        <OutputBox x={460} y={36} w={144} label="跟跳本线路断路器" sub={evalRes.bfRetripBranchId ?? '未启动'} active={bfAct} />
        <OutputBox x={460} y={96} w={144} label="失灵先跳母联" sub={evalRes.bfTripTie ? '隔离非故障母线' : '未启动'} active={evalRes.bfTripTie} />
        <OutputBox x={460} y={156} w={144} label="切除故障所在母线" sub={evalRes.bfTripBus1 ? '切I母各单元' : evalRes.bfTripBus2 ? '切II母各单元' : '未启动'} active={evalRes.bfTripBus1 || evalRes.bfTripBus2} />
      </svg>
    );
  };

  return (
    <div className="rounded-md border border-slate-300 bg-white p-3 shadow-xs">
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-xs">
        <span className="font-bold text-slate-800">{title}</span>
        <div className="flex items-center gap-2 text-[10px]">
          <span className="inline-flex items-center gap-1 text-rose-700 font-semibold">
            <span className="h-2 w-2 rounded-full bg-rose-600" /> 电平 1（动作）
          </span>
          <span className="inline-flex items-center gap-1 text-slate-500">
            <span className="h-2 w-2 rounded-full bg-slate-300" /> 电平 0
          </span>
        </div>
      </div>

      {/* 门电路级 SVG 逻辑框图（支持多子逻辑 Tab） */}
      {mode === 'rcs941' && rcs941Context && (
        <div className="mb-2.5 space-y-2">
          <div className="flex flex-wrap gap-1 border-b border-slate-200 pb-1.5 text-[11px]">
            {[
              { id: 'dp' as const, label: '距离保护 (DP)' },
              { id: 'zero' as const, label: '零序过流 (I0)' },
              { id: 'ar' as const, label: '三相重合闸 (AR)' },
              { id: 'trip' as const, label: '总跳闸逻辑' },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab941(t.id)}
                className={`rounded px-2 py-0.5 font-semibold transition-colors ${
                  tab941 === t.id
                    ? 'bg-sky-700 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
          <div className="overflow-x-auto rounded border border-slate-200 bg-slate-50/70 p-2">
            {renderRCS941Svg()}
          </div>
        </div>
      )}

      {mode === 'rcs978' && rcs978Context && (
        <div className="mb-2.5 space-y-2">
          <div className="flex flex-wrap gap-1 border-b border-slate-200 pb-1.5 text-[11px]">
            {[
              { id: 'diff' as const, label: '比率差动与谐波制动' },
              { id: 'trip' as const, label: '主变总跳闸出口' },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab978(t.id)}
                className={`rounded px-2 py-0.5 font-semibold transition-colors ${
                  tab978 === t.id
                    ? 'bg-sky-700 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
          <div className="overflow-x-auto rounded border border-slate-200 bg-slate-50/70 p-2">
            {renderRCS978Svg()}
          </div>
        </div>
      )}

      {mode === 'rcs915' && rcs915Context && (
        <div className="mb-2.5 space-y-2">
          <div className="flex flex-wrap gap-1 border-b border-slate-200 pb-1.5 text-[11px]">
            {[
              { id: 'busdiff' as const, label: '母差选母逻辑 (图3.4)' },
              { id: 'tie' as const, label: '母联充电/死区/失灵 (图3.5~3.7)' },
              { id: 'bf' as const, label: '断路器失灵保护 (图3.9)' },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab915(t.id)}
                className={`rounded px-2 py-0.5 font-semibold transition-colors ${
                  tab915 === t.id
                    ? 'bg-sky-700 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
          <div className="overflow-x-auto rounded border border-slate-200 bg-slate-50/70 p-2">
            {renderRCS915Svg()}
          </div>
        </div>
      )}

      {/* 底部各关键节点电平总览胶囊 */}
      <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-5">
        {nodes.map((n) => (
          <div
            key={n.id}
            className={`flex flex-col justify-between rounded border px-2 py-1 text-[10.5px] transition-colors ${
              n.active
                ? 'border-rose-500 bg-rose-50 text-rose-900 shadow-xs'
                : 'border-slate-200 bg-slate-50 text-slate-600'
            }`}
          >
            <div className="flex items-center justify-between gap-1">
              <span className="font-semibold leading-tight">{n.label}</span>
              <span
                className={`shrink-0 rounded px-1 font-mono-num text-[9.5px] font-bold ${
                  n.active ? 'bg-rose-600 text-white' : 'bg-slate-200 text-slate-500'
                }`}
              >
                {n.active ? '1' : '0'}
              </span>
            </div>
            {n.detail && (
              <div className="mt-0.5 truncate font-mono-num text-[9.5px] opacity-80">{n.detail}</div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
