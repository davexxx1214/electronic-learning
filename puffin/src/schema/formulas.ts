/**
 * 继电保护核心理论公式与整定速查知识库（按实验 ID 索引，内置于实验指导抽屉）
 */

export interface FormulaCard {
  title: string;
  formula: string;
  note: string;
}

export const LAB_FORMULAS: Record<string, FormulaCard[]> = {
  'relay-dl11': [
    {
      title: '过流继电器返回系数 Kr',
      formula: 'Kr = Ire / Iop （标准要求 0.85 ≤ Kr ≤ 0.90）',
      note: '返回电流 Ire 与动作电流 Iop 之比。Kr 越高，故障切除后继电器越能可靠返回，减少误动。',
    },
    {
      title: 'DL-11 线圈串/并联倍程关系',
      formula: 'Iop(并联) = 2 × Iop(串联)',
      note: '电磁吸力正比于总磁势 NI；两线圈并联时每只线圈仅分得一半电流，因此总电流需翻倍才能达到相同动作磁势。',
    },
  ],
  'relay-ds21': [
    {
      title: '时间继电器电压指标',
      formula: 'Uop ≤ 70% Un ， Ure ≥ 5% Un',
      note: '保证直流母线电压偏低时可靠吸合，电源切除或残留感应电压下能可靠返回复位。',
    },
  ],
  'relay-dxm2a': [
    {
      title: '信号继电器掉牌自保持特性',
      formula: 'I ≥ 0.85~0.90 In 动作掉牌 → 失电保持 → 手动复归',
      note: '串接于跳闸回路中，确保瞬时脉冲跳闸后运行人员仍能通过红色掉牌准确查明动作保护段。',
    },
  ],
  'prin-three-stage': [
    {
      title: 'I 段瞬时电流速断整定公式',
      formula: 'Iset.I = Krel.I × Ik.max(3)（本线末端），Krel.I = 1.2 ~ 1.3',
      note: '躲过本线路末端最大运行方式三相短路电流，保证选择性（不能保护全线，无附加延时 0s）。',
    },
    {
      title: 'II 段限时电流速断灵敏度校验',
      formula: 'Ksen.II = Ik.min(2)（本线末端） / Iset.II ≥ 1.3 ~ 1.5',
      note: '保护范围延伸至下一级线路首端，延时 tII = 0.5s，确保本线路全长（含末端）均有灵敏保护。',
    },
    {
      title: 'III 段定时限过电流整定公式',
      formula: 'Iset.III = (Krel × Kss / Kre) × Iload.max',
      note: '躲过最大负荷电流及电动机自启动电流，既作本线近后备，又作相邻下级线路远后备。',
    },
  ],
  'prin-three-stage-design': [
    {
      title: '直流跳闸回路安全准则',
      formula: '+KM → 保护启动触点(KI) → [延时触点 KT] → 信号(KS) → 跳闸线圈(QF-YT) → -KM',
      note: '严禁 +KM 与 -KM 直接短接；II 段启动触点 KI-II 必须经 KT-II 延时后方可接通跳闸线圈。',
    },
    {
      title: 'I / II 段定值校核要点',
      formula: 'Iset.I ≥ 1.15·Ik.end.max(3) ； Ksen.II = Ik.end.min(2) / Iset.II ≥ 1.25',
      note: '网表评分器会同时检验直流拓扑等价性与多工况黑盒故障切除效果。',
    },
  ],
  'prin-dual-source': [
    {
      title: '90° 接线功率方向元件',
      formula: 'A相：Ia 与 Ubc ； B相：Ib 与 Uca ； C相：Ic 与 Uab',
      note: '采用非故障相间电压作为参考电压，消除近端三相/两相短路时的电压死区，最大灵敏角 φsen = -30° 或 -45°。',
    },
  ],
  'prin-distance-ring': [
    {
      title: '方向阻抗圆（Mho 圆）动作方程',
      formula: '|Zm - Zset / 2| ≤ |Zset| / 2 （圆过原点，直径 Zset∠φsen）',
      note: '天生具有方向性，反方向第三象限阻抗可靠闭锁；过渡电阻 Rf 增大将使 Zm 沿 +R 轴右移。',
    },
    {
      title: '分支助增系数 Kb',
      formula: 'Kb = I_下游 / I_上游 = 1 + I_助增 / I_上游',
      note: '母线 B 助增电源使上游保护 1 测得阻抗 Zm = Z1 + Kb·Z2 视在增大，导致保护范围缩短、需在整定时计入最小助增系数。',
    },
  ],
  'prin-pilot-blocking': [
    {
      title: '闭锁式纵联保护动作逻辑',
      formula: 'Trip = 启动(Iqd) ∧ 正方向(S+) ∧ ¬收信(Rx)',
      note: '平时不发信；故障启动时双端发信，正方向侧 5ms 后停信。区内故障双端停信无载波→28ms 全线速跳；区外故障反方向侧持续发信闭锁对侧。',
    },
  ],
  'micro-rcs941-check': [
    {
      title: '接地距离零序电流补偿',
      formula: 'Zm = Uφ / (Iφ + K × 3I0)，K = (Z0 - Z1) / (3·Z1)',
      note: '加入零序补偿后，单相接地短路时测量阻抗准确等于保护安装处至故障点的正序阻抗 Z1f。',
    },
    {
      title: 'TV 断线闭锁原则',
      formula: '三相电压骤降且无对应故障电流突变量 → 发 TV 断线告警并闭锁距离保护',
      note: '防止电压互感器二次熔丝熔断导致测量阻抗骤降为 0 引起距离保护误跳闸。',
    },
  ],
  'micro-rcs941-primary': [
    {
      title: '一/二次协同事故处理流程',
      formula: '故障发生 → 保护跳闸(QF3分) → 查报告/核故障 → 清除故障 → 把手合闸 → 信号复归',
      note: '退出 1LP1 跳闸硬压板时保护仅告警不出口，便于检修态安全调试。',
    },
  ],
  'micro-rcs978-check': [
    {
      title: '变压器差动与制动电流',
      formula: 'Id = |I1 + I2| ， Ir = 0.5 × |I1 - I2|',
      note: '归算相位后穿越性负荷两侧反相 180°，差流 Id ≈ 0；区内短路同向流入，差流跃升突破折线门槛。',
    },
    {
      title: '比率制动折线与二次谐波闭锁',
      formula: 'Id ≥ Icdqd + K1·(Ir - Ir0) （Ir > Ir0）； K2xb = I2次 / I基波 ≥ 15% 闭锁',
      note: '利用空载合闸励磁涌流富含二次谐波的特点可靠闭锁比率差动，而严重内部短路触发差动速断不受谐波闭锁。',
    },
  ],
  'micro-rcs978-primary': [
    {
      title: '主变差动与重瓦斯联跳原则',
      formula: '主变内部短路 / 重瓦斯动作 → 同时联跳高(QF8)、中(QF9)、低(QF10)三侧断路器',
      note: '彻底隔离所有电源侧向主变内部故障点倒送短路电流，防止油箱爆裂事故扩大。',
    },
  ],
  'micro-rcs915-check': [
    {
      title: '母差大差与小差比率制动判据（说明书 3.2.2）',
      formula: 'Id = |Σ Ij| > IHcd 且 Id > K · Ir ，其中 Ir = Σ |Ij|',
      note: '大差不含母联（判区内/区外），母联合位取高系数 KH=0.7，分列运行自动切低系数 KL=0.6；小差含母联（选故障母线），固定取 KH。',
    },
    {
      title: '复合电压闭锁三判据（I/II 母独立）',
      formula: 'Uφ ≤ Ubs (38V) 或 3U0 ≥ U0bs (8V) 或 U2 ≥ U2bs (6V)',
      note: '母差跳对应母线与断路器失灵保护均须经相应母线电压闭锁开放；母联充电与母联过流不经复压闭锁。',
    },
    {
      title: '母联死区与断路器失灵阶梯延时',
      formula: '母联死区：TWJ=1 且 Iml>0.1In 延时 Tsq(0.1s) 跳另一母；失灵：Tgt(0.15s)→Tml(0.3s)→Tsl(0.55s)',
      note: '母联 TA 同名端在 I 母侧，I 母小差取 +Iml、II 母小差取 -Iml；刀闸双跨时自动切单母互联不选母。',
    },
  ],
};
