// Portfolio data grounded in Wang Zongze's resume, ElementRogueDemo, social-content-diagnosis Skill, and Arknights empirical study.

export const PROFILE = {
  name: '王宗泽',
  englishName: 'WANG ZONGZE',
  tagline: '一个带着童年想象力，却试图用理性和技术为自己造出一条路的人',
  personaPhrase: '理性秩序中的浪漫冒险感',
  subtitle:
    '武汉大学传播学本科（2028届） · 前米哈游用户增长创作者策略运营实习生。横跨游戏玩法与内容策划、传播数据量化建模、AI Agent 工具产品化与跨平台深度玩家洞察。',
  location: '工作地点不限',
  phone: '158 2779 5271',
  email: '3514496945@qq.com',
  university: '武汉大学 · 新闻与传播学院',
  major: '传播学（本科）',
  age: 20,
  graduation: '预计 2028.06 毕业',
  courses: [
    '数字媒介产品策划与运营',
    '传播学研究方法',
    '传播统计学',
    '传播数据分析',
    '传播理论',
    '交互设计',
    '程序设计基础',
    'Web 技术实验',
  ],
  highlights: [
    { label: '米哈游实习', value: '创作者策略运营', sub: '2026.07 – 2026.11 · AI 提效' },
    { label: '独立游戏原型', value: '310/310', sub: 'Unity 6 EditMode 测试全通过 · WebGL可玩' },
    { label: '量化传播样本', value: '23,793 → 308', sub: '《明日方舟》5届周年实证' },
    { label: '深度游戏履历', value: '1.1w h+ 采样', sub: '仅部分代表作录表 · 实际远超于此' },
  ],
};

export interface ColorProportion {
  id: string;
  name: string;
  en: string;
  hex: string;
  ratio: number;
  meaning: string;
  keywords: string[];
}

export const PERSONA_PALETTE: ColorProportion[] = [
  {
    id: 'mist',
    name: '雾霭蓝',
    en: 'MIST BLUE',
    hex: '#526C80',
    ratio: 45,
    meaning: '思考、分析与规划的一面。不是冷硬的科技蓝，而是带有一点灰度与复杂层次的理性基底。',
    keywords: ['系统规划', '量化分析', '克制秩序'],
  },
  {
    id: 'moss',
    name: '苔藓绿',
    en: 'MOSS GREEN',
    hex: '#6D9386',
    ratio: 35,
    meaning: '对新事物的好奇，以及不断生长、尚未被固定下来的生命状态。沉静却持续蔓延。',
    keywords: ['跨界连接', '持续生长', '适应演化'],
  },
  {
    id: 'amber',
    name: '琥珀橙',
    en: 'AMBER GLOW',
    hex: '#E6A45F',
    ratio: 20,
    meaning: '创作热情、深夜台灯下的行动力，以及对游戏、故事与童年想象力最温暖的偏爱。',
    keywords: ['浪漫童心', '创作驱动', '行动力'],
  },
];

export interface ImageryItem {
  id: 'compass' | 'vine' | 'puzzle' | 'plane' | 'lamp' | 'paths';
  index: string;
  title: string;
  en: string;
  color: string;
  bgTint: string;
  keywords: string[];
  description: string;
  linkedSection: string;
  linkedLabel: string;
}

export const SIX_IMAGERIES: ImageryItem[] = [
  {
    id: 'compass',
    index: '01',
    title: '黄铜指南针与未画完的地图',
    en: 'BRASS COMPASS & UNFINISHED MAP',
    color: '#526C80',
    bgTint: 'rgba(82, 108, 128, 0.14)',
    keywords: ['探索', '规划', '野心', '不确定性'],
    description: '总在主动设计抵达目标的路径，又不满足于已有道路——想探索岔路、比较选择，甚至亲手画出新地图。',
    linkedSection: 'dossier',
    linkedLabel: '查看职业路径与米哈游实战',
  },
  {
    id: 'vine',
    index: '02',
    title: '朝着窗户生长的藤蔓',
    en: 'CLIMBING VINE TOWARD LIGHT',
    color: '#6D9386',
    bgTint: 'rgba(109, 147, 134, 0.16)',
    keywords: ['生长', '适应', '连接', '生命力'],
    description: '横跨游戏策划、视觉审美、AI 技术与产品运营，像攀附试探的藤蔓，在看似分散的领域间找到连接支点。',
    linkedSection: 'skill-lab',
    linkedLabel: '体验 AI Skill 跨学科工作流',
  },
  {
    id: 'puzzle',
    index: '03',
    title: '半透明的玻璃拼图',
    en: 'TRANSLUCENT GLASS PUZZLE',
    color: '#526C80',
    bgTint: 'rgba(82, 108, 128, 0.14)',
    keywords: ['结构', '创造', '审美', '细节'],
    description: '玻璃代表审美与感性，拼图代表系统化思维——把灵光一现拆解成机制、数值、流程与可执行方案。',
    linkedSection: 'arknights-lab',
    linkedLabel: '进入传播数据量化拆解',
  },
  {
    id: 'plane',
    index: '04',
    title: '飞向远处的纸飞机',
    en: 'PAPER AIRPLANE IN THE MIST',
    color: '#E6A45F',
    bgTint: 'rgba(230, 164, 95, 0.18)',
    keywords: ['童心', '想象', '自由', '远方'],
    description: '保留尚未消失的童年感：认真对待情绪表达，愿意为了独特画面气质反复打磨，轻盈却有明确航向。',
    linkedSection: 'roguelite',
    linkedLabel: '试玩《未完的回忆》卡牌原型',
  },
  {
    id: 'lamp',
    index: '05',
    title: '深夜亮着的琥珀色台灯',
    en: 'LATE-NIGHT AMBER DESK LAMP',
    color: '#E6A45F',
    bgTint: 'rgba(230, 164, 95, 0.18)',
    keywords: ['专注', '执着', '进取', '行动力'],
    description: '反复追问作品够不够好、迭代够不够快——这份带着紧迫感的专注，是把想象推向现实的引擎。',
    linkedSection: 'roguelite',
    linkedLabel: '查看 Unity 6 310项测试与双端构建',
  },
  {
    id: 'paths',
    index: '06',
    title: '迷雾中不断分岔的小路',
    en: 'FORKING PATHS IN THE MIST',
    color: '#6D9386',
    bgTint: 'rgba(109, 147, 134, 0.16)',
    keywords: ['可能性', '选择', '未知', '成长'],
    description: '尚未被某单一标签定型，在万小时跨品类游玩与多重实验里保持开放，一边试错、一边构筑个人体系。',
    linkedSection: 'gamer-vault',
    linkedLabel: '翻阅万小时跨品类玩家档案',
  },
];

export const THREE_SYMBOLS = [
  { id: 'compass', name: '指南针', sub: '寻找方向', color: '#526C80', tag: 'DIRECTION' },
  { id: 'vine', name: '藤蔓', sub: '持续生长', color: '#6D9386', tag: 'GROWTH' },
  { id: 'amber-glass', name: '琥珀玻璃', sub: '理性与浪漫', color: '#E6A45F', tag: 'SYNTHESIS' },
];

export interface HeroCard {
  id: string;
  targetSection: string;
  tag: string;
  title: string;
  subtitle: string;
  cost: string;
  metric: string;
  image: string;
  accent: string;
  flavor: string;
}

export const HERO_CARDS: HeroCard[] = [
  {
    id: 'card-roguelite',
    targetSection: 'roguelite',
    tag: 'GAME DESIGN · PAPER PLANE',
    title: '未完的回忆',
    subtitle: '人生阶段卡牌肉鸽原型',
    cost: '01',
    metric: '三章33节点 · 133卡 · WebGL可玩',
    image: 'assets/game/card-face-forward.jpg',
    accent: '#E6A45F',
    flavor: '把品质、行为与情绪铸成卡牌，把成长中的困难具象为敌人。',
  },
  {
    id: 'card-skill',
    targetSection: 'skill-lab',
    tag: 'AI SKILL · CLIMBING VINE',
    title: '活动运营诊断 Skill',
    subtitle: '8维百分制量化评估系统',
    cost: '02',
    metric: 'Python 评分引擎 · 多平台适配',
    image: 'assets/game/card-prepare.jpg',
    accent: '#6D9386',
    flavor: '将传播学受众分析与媒介适配转化为可执行、可验证的量化闭环。',
  },
  {
    id: 'card-arknights',
    targetSection: 'arknights-lab',
    tag: 'DATA RESEARCH · GLASS PUZZLE',
    title: '二创流量量化研究',
    subtitle: '《明日方舟》5届周年实证',
    cost: '03',
    metric: '直播后预热 +180.3% (p<0.001)',
    image: 'assets/game/card-boundary.jpg',
    accent: '#526C80',
    flavor: '23,793条原始抓取池清洗与稳健回归，揭示官方触发到长尾扩散路径。',
  },
  {
    id: 'card-mihoyo',
    targetSection: 'dossier',
    tag: 'INTERNSHIP · BRASS COMPASS',
    title: '米哈游用户增长',
    subtitle: '创作者策略运营 & AI 提效',
    cost: '04',
    metric: '视频打标 Agent · 词条工坊',
    image: 'assets/game/card-courage.jpg',
    accent: '#43665A',
    flavor: '搭建内部 AI Agent 提效工具，统筹版本策略 Brief 与 New Face 生态分层。',
  },
];

// ============================================================
// Exhibit 01: 《未完的回忆》 (ElementRogueDemo / CardRoguelite)
// ============================================================
export interface GameCard {
  id: string;
  name: string;
  cost: number;
  type: '攻击' | '状态' | '资源' | '意志';
  effectSummary: string;
  detail: string;
  flavor: string;
  image: string;
  oppressDelta?: number; // reduces enemy oppression
  enemyAtkDelta?: number; // reduces enemy attack
  chaosDelta?: number; // reduces enemy/player chaos
  willDelta?: number; // restores player will/shield
  prepHeal?: number; // delayed heal / resource
}

export const ROGUELITE_CARDS: GameCard[] = [
  {
    id: 'face-forward',
    name: '正视',
    cost: 1,
    type: '攻击',
    effectSummary: '压迫感 -4',
    detail: '对目标造成 4 点压迫感削减，直面恐惧本身。',
    flavor: '他站在讲台阴影里喊你名字的时候，你第一次没有低头看自己的鞋尖。',
    image: 'assets/game/card-face-forward.jpg',
    oppressDelta: -4,
  },
  {
    id: 'courage',
    name: '鼓起勇气',
    cost: 2,
    type: '攻击',
    effectSummary: '压迫感 -7 · 意志 +2',
    detail: '大幅削减 7 点压迫感，并鼓舞自身获得 2 点意志护盾。',
    flavor: '哪怕声音还在发抖，迈出去的那半步也算数。',
    image: 'assets/game/card-courage.jpg',
    oppressDelta: -7,
    willDelta: 2,
  },
  {
    id: 'boundary',
    name: '建立边界',
    cost: 1,
    type: '状态',
    effectSummary: '敌方攻击力 -2',
    detail: '为自己划定安全距离，永久降低敌人本场 2 点攻击力（最低至 1）。',
    flavor: '温和而坚定地说出“这不在我该承担的范围内”。',
    image: 'assets/game/card-boundary.jpg',
    enemyAtkDelta: -2,
  },
  {
    id: 'breathe',
    name: '深呼吸',
    cost: 1,
    type: '状态',
    effectSummary: '混乱值 -2 · 生命 +3',
    detail: '平复急促的心跳，清除 2 点混乱值并回复 3 点生命。',
    flavor: '吸气四秒，停住两秒，世界暂时不会塌下来。',
    image: 'assets/game/card-breathe.jpg',
    chaosDelta: -2,
    prepHeal: 3,
  },
  {
    id: 'help',
    name: '求助',
    cost: 1,
    type: '意志',
    effectSummary: '意志 +4（溢出转余烬）',
    detail: '意志 +4，溢出值的 30% 转为目标意志余烬（向上取整），削弱敌方压迫。',
    flavor: '承认一个人扛不住，有时候比硬撑更需要力气。',
    image: 'assets/game/card-help.jpg',
    willDelta: 4,
    oppressDelta: -2,
  },
  {
    id: 'prepare',
    name: '提前准备',
    cost: 1,
    type: '资源',
    effectSummary: '预备恢复 +4 · 压迫 -2',
    detail: '做好万全铺垫，立即恢复 4 点生命并削减 2 点敌方压迫感。',
    flavor: '把明天的书包提前理好，夜里就不会做赶不上校车的梦。',
    image: 'assets/game/card-prepare.jpg',
    prepHeal: 4,
    oppressDelta: -2,
  },
];

export const ROGUELITE_GALLERY = [
  {
    id: 'monster-final-boss',
    title: '怪物设计 · 终章真 Boss「镜子里的三个自己」',
    tag: 'MONSTER · FINAL BOSS CLOSE-UP',
    image: 'assets/game/monster-final-boss.jpg',
    caption:
      '1536×1536 原生透明通道立绘放大特写：十岁、十六岁与二十五岁三代主角在金色立镜内重逢，集齐三枚时代信物合徽后于第 10 步港湾开启真结局路线。',
  },
  {
    id: 'monster-branch-bosses',
    title: '怪物设计 · 三阶段分支隐藏 Boss 放大检视（3 体）',
    tag: 'MONSTER · BRANCH BOSSES',
    image: 'assets/game/monster-branch-bosses.jpg',
    caption:
      '紧裁透明留白并大幅放大显示：童年「空掉的摇篮曲」、少年「站台上的最后五分钟」、青年「空掉的相框」，递交旧信物即可触发对应叙事 Boss。',
  },
  {
    id: 'monster-chapter-bosses',
    title: '怪物设计 · 三阶段核心压力怪与关底首领（4 体放大）',
    tag: 'MONSTER · CHAPTER 1–3 BOSSES',
    image: 'assets/game/monster-chapter-bosses.jpg',
    caption:
      '2×2 近景展板清晰呈现「堆成山的作业（折纸巨狼）」「划在身高上的刻度」「永远是别人家的孩子」「永远差一点的终点」每一处折纸与水彩笔触。',
  },
  {
    id: 'monster-mech-elites',
    title: '怪物设计 · 机制代表敌与职场压迫怪（4 体放大）',
    tag: 'MONSTER · MECHANIC ELITES',
    image: 'assets/game/monster-mech-elites.jpg',
    caption:
      '放大特写「沉默的螺旋（纸甲反制）」「挤满耳朵的评价（意志蚕食）」「模考放榜的红纸（双击破甲）」「退回来的简历（回形针尖翼）」。',
  },
  {
    id: 'char-evolution',
    title: '角色设计 · 三阶段手绘水彩演进与召唤伙伴',
    tag: 'CHARACTER · PROTAGONIST & PET',
    image: 'assets/game/char-evolution.jpg',
    caption:
      '去除冗余留白后将人物身高曲线放大呈现：童年（72%）→ 少年（81%）→ 青年（88%）红围巾一脉相承，搭配独立血条召唤伙伴「纸燕」。',
  },
  {
    id: 'cards-design-narrative',
    title: '藏品卡牌 · 高概念叙事与反击机制牌（4 张精选）',
    tag: 'CARD DESIGN · NARRATIVE & IMPACT',
    image: 'assets/game/cards-design-narrative.jpg',
    caption:
      '更换为最具画面张力与隐喻设计力的高阶牌面：「掀桌子」「蜕变」「瓦解权威」「咬牙硬扛」，完整标注费率、理智预算与风味叙事。',
  },
  {
    id: 'cards-design-mechanics',
    title: '藏品卡牌 · 规则博弈与流派机制创新牌（4 张精选）',
    tag: 'CARD DESIGN · SYSTEM MECHANICS',
    image: 'assets/game/cards-design-mechanics.jpg',
    caption:
      '直击核心构筑想象力：「权限接管（黑客改判）」「原路奉还（棱镜反射）」「毛茸茸的室友（召唤兜底）」「没出口的叹息（余烬反刍）」。',
  },
  {
    id: 'relics-collection',
    title: '藏品设计 · 分层回忆信物与抓周道具（6 件放大）',
    tag: 'RELIC DESIGN · 60 ITEMS & TOKENS',
    image: 'assets/game/relics-collection.jpg',
    caption:
      '蓝 75% / 紫 20% / 金 5% 分层藏品特写，展示「童年的纸飞机」「断了又接上的耳机」「写满涂改的便签」「烤焦的日记本」「一枚旧铜板」与「三枚时代信物合徽」。',
  },
  {
    id: 'cg-ending-08',
    title: 'CG 设计 · 真结局底片「与自己握手言和」',
    tag: 'CG DESIGN · ENDING-08 TRUE',
    image: 'assets/game/cg-ending-08.jpg',
    caption:
      '绘本馆真结局底片：同一场雨下的抱住过去与替少年撑伞，红围巾与黄伞构成跨章节闭环。',
  },
  {
    id: 'cg-ending-01',
    title: 'CG 设计 · 结局底片「阿尔茨海默的橡皮擦」',
    tag: 'CG DESIGN · ENDING-01',
    image: 'assets/game/cg-ending-01.jpg',
    caption:
      '绘本馆亲情守望结局底片：布满岁月褶皱的双手接住木马门牌与半颗融化水果糖，以细节刻画遗忘之外更顽固的记忆。',
  },
  {
    id: 'cg-ending-05',
    title: 'CG 设计 · 结局底片「单边声道的合唱」',
    tag: 'CG DESIGN · ENDING-05',
    image: 'assets/game/cg-ending-05.jpg',
    caption:
      '绘本馆青春共鸣结局底片：积水倒影与一根打结的单边耳机线，呼应时代信物「断了又接上的耳机」。',
  },
];

export const ROGUELITE_SPECS = [
  { label: '引擎与测试', value: 'Unity 6 / C# · EditMode 310/310 通过（0 失败）' },
  { label: '内容体量', value: '3 阶段 33 节点 · 10 流派 133 卡 · 60 藏品 · 47 敌人 · 8 结局 CG' },
  { label: '架构纪律', value: '纯 C# 规则层与 uGUI 解耦 · 34 参数效果枚举 · 新增卡牌 0 脚本' },
  { label: 'AI 协作与交付', value: 'AGENTS.md + 120 项机制台账协同 Codex · WebGL & Windows 双端实测可玩' },
];

export const ROGUELITE_SYSTEMS = [
  {
    tag: '双资源 × 储备精力',
    title: '生命继承 + 意志失能 + 精力 3+1',
    desc: '生命跨战继承、意志开战回满但归零失能 1 回合；未用精力最多储备 1 点带入下回合，创造攻防与跨回合节奏博弈。',
  },
  {
    tag: '构筑预算约束',
    title: '100 理智配牌 + 回血≤2 + 三合一',
    desc: '出战 1–10 张逐副本扣理智（普通 10 / 核心 25），每战胜利上限 +2；道中 3 张同名卡合 1 张升级卡（强化 25% 而理智仅 +1）。',
  },
  {
    tag: '整组排牌推演',
    title: '统一结算 + 每回合 1 次思索撤回',
    desc: '取消单独结束回合键与预计伤害透视；TurnPlanEngine 借确定性快照支持全量撤回未确认选牌，不回拨限时时钟与随机序列。',
  },
  {
    tag: '33 节点拓扑',
    title: '11 节点 DAG 位掩码路径校验',
    desc: '每章 3–4 线前中期强制 3→2→3 收束展开，位掩码校验保证每条路径严格包含 3 战 3 事件 1 商店 1 港湾，4 步外隐藏迷雾。',
  },
];

export const ROGUELITE_DEVLOG = [
  {
    version: 'v0.16 → v0.18',
    title: '余烬溢出爆表与额外伤害乘区隔离',
    problem: '1200 场等投入仿真暴露：1:1 溢出 + 0 费恢复导致 DOT 均回合低至 3.11，吸血在 N10 压力样本达成 15/15 全胜。',
    change: '收敛为 30% 溢出、50% 衰减、恢复卡 ≥1 费；引爆/伙伴/接管等额外伤害脱离通用增伤与吸血乘区。',
    result: 'DOT 回归 3.77 回合，控制/黑客启动压缩 32%–35%，吸血 N10 回归 3/15。',
  },
  {
    version: 'v0.15 → v0.21',
    title: '商店经济通胀治理与 20% 卖卡循环',
    problem: '100 局收支采样显示首章进店中位数达 28、第三章达 76，玩家无需取舍即可搬空整个商店。',
    change: '三章收入收紧至 2/3/4 经验，加入商店 20% 卖卡删牌与蓝/紫/金藏品三级定价（6/10/14）及动态刷新概率。',
    result: '首章进店中位数降至 20，首章搬空店次降至 0 / 50，经济博弈成型。',
  },
  {
    version: 'v0.17 → v0.21',
    title: '封堵拖尾刷血漏洞与引入 100 理智配牌',
    problem: '留残血小怪可无限刷满血带入下战；无质量预算导致配牌坍缩为无脑堆高稀有核心卡。',
    change: '11 张固定治疗限每战 2 次有效恢复 + 出战回血≤2；引入 100 理智预算与道中三合一升级。',
    result: '回归测试彻底消除刷血闭环，普通功能卡与核心卡形成清晰混编性价比梯度。',
  },
  {
    version: 'v0.21 实测复盘',
    title: '800 局 + 400 局对照诚实暴露核心依赖靶点',
    problem: '在 800 局跨难度复查基础上追加 400 局「取消开局赠送 BuildCore」对照实验。',
    change: '烧血（15/20→0/20）与多动（11/20→1/20）强依赖起手核心；经济/增益在无三合一自动策略下偏弱。',
    result: '坚持「仿真通过 ≠ 真人好玩」，将缺陷透明记录进 120 项机制台账指导下一轮真人调优。',
  },
];

// ============================================================
// Exhibit 02: 企业活动运营辅助 AI Skill (social-content-diagnosis)
// ============================================================
export interface SkillDimension {
  key:
    | 'goal_clarity'
    | 'audience_fit'
    | 'core_benefit'
    | 'content_appeal'
    | 'activity_mechanism'
    | 'action_path'
    | 'channel_fit'
    | 'risk_control';
  label: string;
  weight: number;
  focus: string;
  tip: string;
}

export const SKILL_DIMENSIONS: SkillDimension[] = [
  {
    key: 'goal_clarity',
    label: '目标明确度',
    weight: 0.15,
    focus: '业务目标、量化目标值、活动周期与基线说明',
    tip: '补充可验证主指标与历史基线，无基线时显式标记为“待验证”',
  },
  {
    key: 'audience_fit',
    label: '受众匹配度',
    weight: 0.15,
    focus: '目标人群特征、核心动机与转化阻力',
    tip: '细化受众场景与心理抗拒点，避免泛人群话术',
  },
  {
    key: 'core_benefit',
    label: '核心利益点',
    weight: 0.15,
    focus: '用户收益是否具体、可感知、可信任',
    tip: '将抽象卖点转化为具体场景体验或限时价格锚点',
  },
  {
    key: 'content_appeal',
    label: '内容吸引力',
    weight: 0.1,
    focus: '标题钩子、开头张力与叙事结构',
    tip: '前置核心场景或利益钩子，设计 A/B 标题对照测试',
  },
  {
    key: 'activity_mechanism',
    label: '活动机制',
    weight: 0.15,
    focus: '参与规则、门槛、时间窗口与适用范围',
    tip: '补齐适用门店/渠道边界、使用次数限制与核销规则',
  },
  {
    key: 'action_path',
    label: '行动路径',
    weight: 0.15,
    focus: '从曝光触达到最终转化的顺滑度与追踪闭环',
    tip: '统一追踪链接或活动核销码，缩短用户决策跳转步骤',
  },
  {
    key: 'channel_fit',
    label: '渠道适配度',
    weight: 0.1,
    focus: '小红书 / 公众号 / 微博 / 私域社群的差异化分工',
    tip: '拒绝一稿多发：小红书重种草，公众号重规则，社群重即时转化',
  },
  {
    key: 'risk_control',
    label: '风险控制',
    weight: 0.05,
    focus: '合规边界、夸大功效规避、隐私与舆情风险',
    tip: '规避绝对化功效词与歧义表述，提前备好客服澄清话术',
  },
];

export type ScoreMap = Record<SkillDimension['key'], number>;

export interface SkillPreset {
  id: string;
  name: string;
  tag: string;
  summary: string;
  scores: ScoreMap;
  highlightNote: string;
}

export const SKILL_PRESETS: SkillPreset[] = [
  {
    id: 'coffee',
    name: '咖啡品牌夏季冷萃新品上市',
    tag: '原 Skill 实测案例',
    summary: '预算 10,000 元 · 7天限时第二杯半价 · 主指标：7天新品购买 500 人（待验证）',
    scores: {
      goal_clarity: 85,
      audience_fit: 80,
      core_benefit: 85,
      content_appeal: 75,
      activity_mechanism: 80,
      action_path: 75,
      channel_fit: 85,
      risk_control: 90,
    },
    highlightNote: '优先补充：适用门店范围、优惠核销限制、线上至门店 POS 统一追踪码。',
  },
  {
    id: 'game-ugc',
    name: '二次元游戏周年庆 UGC 激励征集',
    tag: '游戏运营高分范例',
    summary: '直播后 3–7 天黄金承接窗口 · 设攻略/手书/整活三赛道 · 分层激励 New Face 创作者',
    scores: {
      goal_clarity: 92,
      audience_fit: 90,
      core_benefit: 88,
      content_appeal: 85,
      activity_mechanism: 90,
      action_path: 86,
      channel_fit: 92,
      risk_control: 85,
    },
    highlightNote: '高完整度方案：可直接进入上线排期，建议重点监控投稿审核标准与素材包分发时效。',
  },
  {
    id: 'draft-brief',
    name: '粗略版新品推广 Brief（典型缺口）',
    tag: '待补全预警样本',
    summary: '仅有“想火一下、全平台发同一篇文案、预算待定”的模糊需求，缺失核销路径与合规边界',
    scores: {
      goal_clarity: 35,
      audience_fit: 45,
      core_benefit: 60,
      content_appeal: 55,
      activity_mechanism: 40,
      action_path: 30,
      channel_fit: 25,
      risk_control: 50,
    },
    highlightNote: 'Skill 自动拦截：存在关键缺口，要求先补全主指标、差异化渠道分工与追踪路径。',
  },
];

export const SKILL_CHANNELS = [
  {
    id: 'xhs',
    name: '小红书 · 场景化种草',
    role: '降低理解成本，激发打卡与尝鲜欲',
    headline: '夏天第一杯冷萃，我想把它留给这杯',
    copy: '从通勤、午休或周末逛街切入，突出清爽不甜腻的口感体验、高颜值杯身视觉以及“第二杯半价适合约朋友一起喝”的社交契机。少用官方口号，强个人体验感。',
    kpi: '点击率 / 收藏率',
  },
  {
    id: 'wechat',
    name: '微信公众号 · 规则与信任背书',
    role: '完整承接产品故事、活动细则与门店指引',
    headline: '夏季新品冷萃上市，7 天尝鲜活动开启',
    copy: '采用“风味拆解 → 饮用场景 → 活动时间与适用门店 → 点单核销指引”四段式结构，保证信息无歧义、可查证，承接外部种草流量。',
    kpi: '图文打开率 / 规则页跳转率',
  },
  {
    id: 'community',
    name: '私域社群 · 即时转化临门一脚',
    role: '缩短决策路径，激活熟人拼单',
    headline: '今天新品冷萃上架！7 天内第二杯半价，适合拉同事拼一单',
    copy: '精简为三要素：核心利益（第二杯半价）+ 明确期限（本周一至周日）+ 极简行动（到店点单说明参加新品活动即可），第 4–6 天二次倒计时唤醒。',
    kpi: '社群链接点击 / 门店核销率',
  },
  {
    id: 'abtest',
    name: 'A/B 实验与 KPI 量化闭环',
    role: '拒绝拍脑袋，用实验验证传播假设',
    headline: '假设检验：优惠信息前置能否提升小红书点击率 ≥15%？',
    copy: '控制图片、正文、受众与投放时段恒定，仅测试标题变量——版本 A（氛围型：夏天第一杯冷萃…）vs 版本 B（利益型：新品冷萃上市，第二杯半价）。每组 ≥1,000 曝光，跑满 3 天，成功标准：B 点击率提升 ≥15% 且核销率不下降。',
    kpi: '主指标：7天购买人数（POS实测）',
  },
];

// ============================================================
// Exhibit 03: 《明日方舟》周年活动周期与二创流量量化研究
// ============================================================
export interface ArknightsStage {
  id: string;
  name: string;
  shortName: string;
  density: number | null; // posts per stage day
  medianViews: number; // raw views
  engagementRate: number; // % from matched 141 detail subsample
  coef: number | null; // OLS log(views+1) coef relative to non-event
  ciLow: number | null;
  ciHigh: number | null;
  pValue: number | null;
  pctChange: string;
  significant: boolean;
  insight: string;
}

export const ARKNIGHTS_STAGES: ArknightsStage[] = [
  {
    id: 'pre',
    name: '活动前',
    shortName: '活动前',
    density: 0.12,
    medianViews: 88000,
    engagementRate: 16.5,
    coef: 0.577,
    ciLow: -0.307,
    ciHigh: 1.46,
    pValue: 0.2008,
    pctChange: '+78.0%',
    significant: false,
    insight: '核心粉丝提前蓄水、猜想与怀旧情绪浓厚，真实互动率中位数高达 16.5%（全周期最高）。',
  },
  {
    id: 'livestream',
    name: '周年直播日',
    shortName: '直播日',
    density: 2.0,
    medianViews: 153000,
    engagementRate: 5.2,
    coef: 1.452,
    ciLow: 0.03,
    ciHigh: 2.873,
    pValue: 0.0453,
    pctChange: '+327.1%',
    significant: true,
    insight:
      '全周期投稿密度最高点（2.00 条/日）与播放量中位数峰值（15.3万）。但泛流量围观拉低了互动率（5.2%），体现“规模与互动不同步”。',
  },
  {
    id: 'post-live',
    name: '直播后预热',
    shortName: '直播后预热',
    density: 1.44,
    medianViews: 133000,
    engagementRate: 7.0,
    coef: 1.031,
    ciLow: 0.443,
    ciHigh: 1.618,
    pValue: 0.0006,
    pctChange: '+180.3%',
    significant: true,
    insight:
      '黄金运营承接窗！控制视频类型、周末效应与积累时长后，播放量显著高于非活动期 180.3%（p<0.001），建议作为官方素材与二创激励核心发力期（直播后 3–7 天）。',
  },
  {
    id: 'launch',
    name: '活动开启期',
    shortName: '开启期(T0+3)',
    density: 1.73,
    medianViews: 81000,
    engagementRate: 7.9,
    coef: 0.389,
    ciLow: -0.235,
    ciHigh: 1.012,
    pValue: 0.2216,
    pctChange: '+47.5%',
    significant: false,
    insight:
      '版本正式上线前 3 天，投稿密度维持 1.73 条/日高位，信息型内容（攻略/抽卡/剧情解析）占比跃升，但供给井喷导致单条流量被注意力稀释。',
  },
  {
    id: 'ongoing',
    name: '活动进行期',
    shortName: '进行期',
    density: 0.8,
    medianViews: 8926,
    engagementRate: 8.4,
    coef: -0.266,
    ciLow: -0.997,
    ciHigh: 0.466,
    pValue: 0.4766,
    pctChange: '-23.3%',
    significant: false,
    insight:
      '从“新信息围观”转向攻略拆解、强度争议与联动复盘，单条视频中位播放回落至 8,926，评论讨论度却在关键话题上走高。',
  },
  {
    id: 'post-diff',
    name: '活动后扩散期',
    shortName: '后扩散(30d)',
    density: 0.06,
    medianViews: 96000,
    engagementRate: 11.8,
    coef: -0.377,
    ciLow: -0.948,
    ciHigh: 0.194,
    pValue: 0.1955,
    pctChange: '-31.4%',
    significant: false,
    insight:
      '文化长尾发酵期：高精良度同人动画与手书在此阶段涌现，真实互动率回升至 11.8%，维系社区情感沉淀。',
  },
  {
    id: 'baseline',
    name: '非活动期（参照组）',
    shortName: '非活动期',
    density: null,
    medianViews: 102500,
    engagementRate: 11.0,
    coef: 0,
    ciLow: null,
    ciHigh: null,
    pValue: null,
    pctChange: 'Baseline',
    significant: false,
    insight:
      '回归参照组。中位播放量仍达 10.25 万、互动率 11.0%，说明长青优质创作者与垂直作品在日常期同样具备稳健生命力。',
  },
];

export const ARKNIGHTS_FUNNEL = [
  { label: '原始 B 站抓取池', count: '23,793', width: 100, note: '3 份关键词搜索表 + 5 届周年日历' },
  { label: '有效日期与播放（独立质检）', count: '21,862', width: 92, note: '完全去重独立口径为 1,208 条' },
  { label: '标题 + 作者去重', count: '457', width: 22, note: '优先保留有效视频链接记录' },
  { label: '剔除 21 条广告链接', count: '436', width: 18, note: '含 193 条匹配公开视频详情' },
  { label: '核心玩家二创样本', count: '308', width: 14, note: '剥离 6 条官方触发 + 122 条低相关；141 条含互动详情' },
];

export const ARKNIGHTS_CONTENT_TYPES = [
  { label: '其他二创', pct: 69.5, color: '#2EA67A', note: '泛二创与话题衍生' },
  { label: '视听创作', pct: 15.8, color: '#FF6B2C', note: 'MMD / 手书动画 / 音乐 / 混剪 / 绘画 / COS' },
  { label: '信息型内容', pct: 14.1, color: '#6EC1E4', note: '抽卡寻访 / 剧情考据 / 攻略评测（开启期跃升）' },
  { label: '娱乐整活', pct: 0.6, color: '#FF8C42', note: '搞笑整活与玩梗' },
];

export const ARKNIGHTS_YEAR_DIST = [
  { year: '2020', count: 10 },
  { year: '2021', count: 13 },
  { year: '2022', count: 21 },
  { year: '2023', count: 33 },
  { year: '2024', count: 44 },
  { year: '2025', count: 51 },
  { year: '2026', count: 136 },
];

export const ARKNIGHTS_DATA_SOURCES = [
  { category: 'B 站关键词搜索结果', scale: '3 个 Excel · 23,793 条', purpose: '标题、作者、发布时间、播放量、弹幕量及链接' },
  { category: '公开视频详情补充表', scale: 'supplement_video_details · 193 条', purpose: '评论、点赞、投币、收藏、分享、时长与真实互动率' },
  { category: '评论补充样本', scale: 'supplement_comments_sample · 119 条', purpose: '保留评论样本及匿名化用户标识' },
  { category: '官方活动日历', scale: 'event_calendar · 2022–2026 五届周年', purpose: '以官方开启日 T0 校准直播、预热、开启、扩散 7 阶段' },
];

export const ARKNIGHTS_CASES = [
  {
    title: '2026年最伟大的联动！明日方舟×小马宝莉…',
    stage: '直播后预热',
    views: '886,000',
    comments: '3,741',
    likes: '46,584',
    pathRole: '2026.04.25 直播次日极速响应 · 流量爆发领跑',
  },
  {
    title: '以防你不知道这次明日方舟联动的含金量…',
    stage: '直播后预热',
    views: '871,000',
    comments: '2,606',
    likes: '32,829',
    pathRole: '跨圈层背景科普 · 承接直播外溢好奇心',
  },
  {
    title: '【明日方舟/同人动画】MUDROCK 泥岩',
    stage: '活动后扩散期',
    views: '376,000',
    comments: '272',
    likes: '52,394',
    pathRole: '真实互动率 24.2% · 强节点之外的高粘性文化长尾',
  },
  {
    title: '【明日方舟×女神异闻录3 Reload】联动…',
    stage: '活动前',
    views: '311,000',
    comments: '882',
    likes: '11,359',
    pathRole: '预热蓄水期高频前瞻与联动预期讨论',
  },
  {
    title: '【明日方舟】怪猎联动六一上线，六分钟看懂…',
    stage: '活动进行期',
    views: '253,000',
    comments: '4,080',
    likes: '12,594',
    pathRole: '05.18 信息服务期 · 攻略评测与高密度评论讨论',
  },
  {
    title: '怪猎复活！夜刀复刻！2期联动池突袭…',
    stage: '活动进行期',
    views: '238,000',
    comments: '4,565',
    likes: '7,496',
    pathRole: '卡池决策建议与复刻舆论拆解',
  },
  {
    title: '莱茵生命群像手书（2023 周年代表案例）',
    stage: '直播后预热',
    views: '184,000',
    comments: '—',
    likes: '高赞手书',
    pathRole: '真实互动率 29.2% · 视听二创深度情感共鸣',
  },
];

export const ARKNIGHTS_ANNIVERSARIES = [
  { year: '2022 三周年', event: '愚人号', url: 'https://ak.hypergryph.com/news/2022046448.html' },
  { year: '2023 四周年', event: '孤星', url: 'https://ak.hypergryph.com/news/2023043128.html' },
  { year: '2024 五周年', event: '慈悲灯塔', url: 'https://ak.hypergryph.com/news/2024041632' },
  { year: '2025 六周年', event: '众生行记', url: 'https://ak.hypergryph.com/news/3062.html' },
  { year: '2026 七周年', event: '相变临界', url: 'https://ak.hypergryph.com/news/3046' },
];

// ============================================================
// Resume Dossier: miHoYo Internship, Practice, Skills
// ============================================================
export const MIHOYO_PILLARS = [
  {
    id: 'ai-tools',
    title: 'AI Agent 工具落地与产品化',
    tag: 'INTERNAL AI TOOLING',
    summary: '主导内部视频打标与数据看板、数值计算产品方向的需求梳理与工作流落地。',
    bullets: [
      '调研业务痛点，设计自动化打标工作流、数据监控看板与「词条工坊」。',
      '围绕游戏机制拆解与策略建议大幅降低人工处理成本，提升内容运营效率与版本宣传准确性。',
    ],
  },
  {
    id: 'creator-strategy',
    title: '创作者生态运营与策略制定',
    tag: 'UGC STRATEGY & SOP',
    summary: '负责游戏版本创作者对接、卖点提炼与高质量 UGC 传播声量拉动。',
    bullets: [
      '提炼版本核心内容卖点并输出可执行策略 Brief，引导创作者产出契合节点的高质内容。',
      '制定并持续迭代创作者视频审核与打标标准化 SOP，通过案例复盘提升审核准确率，守住生态质量底线。',
    ],
  },
  {
    id: 'user-tiering',
    title: '用户分层与精细化运营',
    tag: 'CREATOR PROFILING',
    summary: '搭建创作者画像体系，负责 New Face 准入门槛与高潜创作者挖掘。',
    bullets: [
      '设定 New Face 准入标准与内容质量检验机制，沉淀创作者特征画像。',
      '结合数据表现与内容风格进行分层判定，发掘高潜腰尾部创作者并促成长期合作。',
    ],
  },
  {
    id: 'beta-feedback',
    title: '深度产品体验与需求反哺',
    tag: 'PRODUCT & BETA QA',
    summary: '深度参与新版本 Beta 测试，以高浓度玩家直觉反哺版本体验与传播预判。',
    bullets: [
      '基于多年二游及多品类深度游玩经验，系统输出版本测试报告、机制体验痛点与舆情风险前置反馈。',
    ],
  },
];

export const PRACTICES = [
  {
    org: '中国健康与养老追踪调查（CHARLS）',
    role: '江西一队调研员',
    period: '2025.07 – 2025.09',
    desc: '深入基层对接居委会、村委会及居民，独立完成 20 户入户沟通、结构化问卷访谈、全程录音与数据上传，并依据平台质检反馈完成材料核查与补正。',
  },
  {
    org: '《狐说》微信公众号',
    role: '独立作者 · 校园内容实践',
    period: '校园内容创作',
    desc: '独立撰写深度长文《中国互联网深研 网络游戏：从边缘娱乐到数字文化产业》，获公众号《再建巴别塔》全文转载，为《狐说》当年首次获外部转载内容。',
  },
];

export const SKILL_GROUPS = [
  {
    title: 'AI Agent & Harness',
    items: ['Codex', 'Antigravity', 'Workbuddy', 'DeepseekHarness', '任务拆解与 Prompt 工程', '产出校验与 QA 闭环'],
  },
  {
    title: '研究方法与数据工具',
    items: ['Python (pandas / Matplotlib)', 'Jupyter Notebook', 'OLS 回归与稳健估计', 'SPSS', 'Gephi 社会网络分析', 'Excel / 数据可视化'],
  },
  {
    title: '游戏开发与内容制作',
    items: ['Unity 6 / C#', 'Godot', '剪映视频剪辑', 'Photoshop', '中英文视频配音', 'PowerPoint / Word'],
  },
  {
    title: '语言与文化储备',
    items: ['CET-4 / CET-6', '普通话流利', '欧美乐坛文化深度观察', '二游社区与舆情节奏洞察'],
  },
];

// ============================================================
// Gamer Telemetry Vault (Resume Page 2)
// ============================================================
export type GameCategory = '全部' | '二游' | '竞技' | '单机' | '页游';

export interface GameRecord {
  name: string;
  category: Exclude<GameCategory, '全部'>;
  genre: string;
  durationText: string;
  hoursNum: number;
  spend: string;
  status: '在玩' | '深度通关' | '已退坑' | '长期体验';
  achievement: string;
  highlight?: boolean;
}

export const GAME_RECORDS: GameRecord[] = [
  {
    name: '原神',
    category: '二游',
    genre: '开放世界 ARPG',
    durationText: '1300 天 / 2000h+',
    hoursNum: 2000,
    spend: '4000 元+',
    status: '在玩',
    achievement: '高难深渊均满星',
    highlight: true,
  },
  {
    name: '王者荣耀',
    category: '竞技',
    genre: 'MOBA',
    durationText: '8 年 / 2000h+',
    hoursNum: 2000,
    spend: '2000 元+',
    status: '在玩',
    achievement: '多赛季达到最强王者段位',
    highlight: true,
  },
  {
    name: '阴阳师及其衍生 IP',
    category: '二游',
    genre: '回合制养成',
    durationText: '8 年 / 1500h+',
    hoursNum: 1500,
    spend: '300 元+',
    status: '在玩',
    achievement: '全式神收集度约 95%',
  },
  {
    name: '奥奇传说 / 奥拉星',
    category: '页游',
    genre: '收集养成类页游',
    durationText: '合计 1500h+',
    hoursNum: 1500,
    spend: '合计 1000 元+',
    status: '长期体验',
    achievement: '长期参与角色与精灵收集养成（《洛克王国：世界》已单列至二游栏）',
  },
  {
    name: '崩坏：星穹铁道',
    category: '二游',
    genre: '回合制 RPG',
    durationText: '880 天 / 1000h+',
    hoursNum: 1000,
    spend: '1500 元+',
    status: '在玩',
    achievement: '高难玩法均满星',
    highlight: true,
  },
  {
    name: '生死狙击 / 火线精英',
    category: '页游',
    genre: 'FPS 页游',
    durationText: '合计 1000h+',
    hoursNum: 1000,
    spend: '合计 2000 元+',
    status: '长期体验',
    achievement: '多年核心射击体验',
  },
  {
    name: '明日方舟',
    category: '二游',
    genre: '塔防策略',
    durationText: '400 天 / 500h+',
    hoursNum: 500,
    spend: '800 元+',
    status: '在玩',
    achievement: '主线全通 · 量化研究对象',
    highlight: true,
  },
  {
    name: '无畏契约',
    category: '竞技',
    genre: '战术竞技 FPS',
    durationText: '500h+',
    hoursNum: 500,
    spend: '2000 元+',
    status: '在玩',
    achievement: '铂金段位 · 平均 ACS 约 280',
  },
  {
    name: '穿越火线手游',
    category: '竞技',
    genre: '战术竞技 FPS',
    durationText: '7 年 / 500h+',
    hoursNum: 500,
    spend: '500 元+',
    status: '长期体验',
    achievement: '枪神段位',
  },
  {
    name: '明日方舟：终末地',
    category: '二游',
    genre: '3D 即时策略 RPG',
    durationText: '150 天 / 300h+',
    hoursNum: 300,
    spend: '300 元+',
    status: '在玩',
    achievement: '截至 1.2 版本全干员收集',
    highlight: true,
  },
  {
    name: '洛克王国：世界',
    category: '二游',
    genre: '精灵收集与养成',
    durationText: '开服至今全勤 / 300h+',
    hoursNum: 300,
    spend: '300 元+',
    status: '在玩',
    achievement: '精灵全收集 · PVP 大师段位',
  },
  {
    name: '绝区零',
    category: '二游',
    genre: '动作 RPG',
    durationText: '150 天 / 200h+',
    hoursNum: 200,
    spend: '300 元+',
    status: '已退坑',
    achievement: '退坑前高难玩法均满星',
  },
  {
    name: '黑神话：悟空',
    category: '单机',
    genre: '单机动作 RPG',
    durationText: '90h',
    hoursNum: 90,
    spend: '买断制',
    status: '深度通关',
    achievement: '完成四周目全体验',
    highlight: true,
  },
  {
    name: 'GTA5 & 赛博朋克 2077',
    category: '单机',
    genre: '开放世界 RPG',
    durationText: '合计 40h',
    hoursNum: 40,
    spend: '买断制',
    status: '深度通关',
    achievement: '开放世界叙事与交互机制体验',
  },
];
