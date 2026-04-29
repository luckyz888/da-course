export interface ThinkingModel {
  id: string;
  title: string;
  description: string;
  principles: string[];
  application: string;
  example: string;
}

export interface Controversy {
  id: string;
  topic: string;
  description: string;
  arguments: {
    pro: string[];
    con: string[];
  };
  conclusion: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  hint?: string;
}

export const thinkingModels: ThinkingModel[] = [
  {
    id: 'model-1',
    title: 'MECE原则',
    description: 'Mutually Exclusive, Collectively Exhaustive - 相互独立，完全穷尽。这是麦肯锡咨询顾问芭芭拉·明托在《金字塔原理》中提出的结构化思考方法。',
    principles: [
      '各部分之间相互独立，没有重叠',
      '所有部分完全穷尽，没有遗漏',
      '层次清晰，逻辑严谨'
    ],
    application: '在数据分析中，MECE原则用于：\n1. 划分分析维度，确保不重复不遗漏\n2. 构建分析框架，系统化梳理问题\n3. 设计指标体系，全面覆盖业务场景',
    example: '分析用户流失原因时，可以按以下MECE维度划分：\n• 产品因素（功能、体验）\n• 价格因素（定价、优惠）\n• 服务因素（客服、售后）\n• 竞争因素（竞品、市场）'
  },
  {
    id: 'model-2',
    title: '漏斗分析',
    description: '漏斗分析是一种转化分析方法，用于追踪用户在业务流程中的流失情况，找出转化率瓶颈。',
    principles: [
      '明确转化流程的各个环节',
      '计算每个环节的转化率',
      '定位转化率最低的环节'
    ],
    application: '在数据分析中，漏斗分析用于：\n1. 用户行为分析（注册→激活→付费）\n2. 营销效果分析（曝光→点击→转化）\n3. 产品体验优化（浏览→加购→购买）',
    example: '电商转化漏斗示例：\n浏览商品(100%) → 加入购物车(30%) → 提交订单(15%) → 完成支付(10%)\n\n发现"提交订单→完成支付"环节转化率最低，需要优化支付流程。'
  },
  {
    id: 'model-3',
    title: 'AARRR模型',
    description: 'Acquisition（获取）、Activation（激活）、Retention（留存）、Revenue（收入）、Referral（推荐）——这是增长黑客常用的用户增长模型。',
    principles: [
      '获取：如何吸引用户来到产品',
      '激活：如何让用户体验到产品价值',
      '留存：如何让用户持续使用产品',
      '收入：如何实现商业变现',
      '推荐：如何让用户主动推荐'
    ],
    application: '在数据分析中，AARRR模型用于：\n1. 系统性分析用户生命周期\n2. 定位增长瓶颈\n3. 制定针对性策略',
    example: '某产品AARRR分析：\n• 获取：通过社交媒体广告获取用户\n• 激活：引导用户完成首次订单\n• 留存：通过个性化推荐提升复购\n• 收入：推出会员订阅服务\n• 推荐：设置邀请奖励计划'
  },
  {
    id: 'model-4',
    title: 'RFM模型',
    description: 'Recency（最近一次消费）、Frequency（消费频率）、Monetary（消费金额）——这是客户价值分析的经典模型。',
    principles: [
      'Recency：用户最近一次消费的时间',
      'Frequency：用户在一定时期内的消费次数',
      'Monetary：用户在一定时期内的消费金额'
    ],
    application: '在数据分析中，RFM模型用于：\n1. 客户分群和价值评估\n2. 精准营销和个性化推荐\n3. 客户流失预警',
    example: 'RFM客户分群：\n• 高价值客户：近期消费、高频次、高金额\n• 潜力客户：近期消费、低频次、高金额\n• 沉睡客户：长期未消费、曾经高频次\n• 流失风险：长期未消费、低频次、低金额'
  },
  {
    id: 'model-5',
    title: '杜邦分析',
    description: 'DuPont Analysis是一种财务分析方法，通过拆解净资产收益率（ROE）来分析企业盈利能力。',
    principles: [
      'ROE = 净利率 × 资产周转率 × 权益乘数',
      '净利率：每一元销售收入带来的净利润',
      '资产周转率：资产利用效率',
      '权益乘数：财务杠杆水平'
    ],
    application: '在数据分析中，杜邦分析用于：\n1. 财务报表分析\n2. 企业盈利能力诊断\n3. 业务决策支持',
    example: '某公司ROE分析：\nROE = 10% × 1.5 × 2 = 30%\n\n若要提升ROE至36%，可以：\n• 提升净利率至12%\n• 或提升资产周转率至1.8\n• 或提升权益乘数至2.4'
  }
];

export const controversies: Controversy[] = [
  {
    id: 'controversy-1',
    topic: '数据驱动 vs 经验驱动',
    description: '在企业决策中，应该更依赖数据分析还是业务经验？',
    arguments: {
      pro: [
        '数据是客观事实的反映，能避免主观偏见',
        '大数据分析能发现人类难以察觉的模式',
        '数据驱动决策可量化、可验证',
        '在数字化时代，数据是核心资产'
      ],
      con: [
        '数据可能存在偏差或误导性',
        '数据分析需要时间，可能错过最佳决策时机',
        '业务经验包含隐性知识，难以量化',
        '过度依赖数据可能导致"分析瘫痪"'
      ]
    },
    conclusion: '最佳实践是"数据驱动 + 经验判断"的结合。数据提供客观依据和洞察，经验提供行业直觉和上下文理解。关键在于建立数据驱动的文化，同时尊重业务专家的判断。'
  },
  {
    id: 'controversy-2',
    topic: '标准化报表 vs 自助分析',
    description: '企业应该提供标准化报表还是让业务人员自助分析？',
    arguments: {
      pro: [
        '标准化报表保证数据一致性和准确性',
        '减少重复工作，提高效率',
        '适合日常运营监控场景',
        '降低业务人员使用门槛'
      ],
      con: [
        '标准化报表灵活性不足，难以满足个性化需求',
        '业务人员需要等待IT部门支持',
        '自助分析能激发业务创新',
        '数据民主化是趋势，赋能业务人员'
      ]
    },
    conclusion: '理想方案是"标准化报表 + 自助分析平台"双轨制。标准化报表覆盖80%的常规需求，自助分析平台满足20%的个性化、探索性分析需求。同时需要提供数据治理和培训支持。'
  },
  {
    id: 'controversy-3',
    topic: '相关性 vs 因果性',
    description: '数据分析中，应该追求相关性还是因果性？',
    arguments: {
      pro: [
        '相关性分析简单快速，易于实施',
        '在很多场景下，相关性已足够支持决策',
        '大数据时代，相关性发现是重要价值',
        '因果推断难度大，成本高'
      ],
      con: [
        '相关性不代表因果，可能导致错误决策',
        '只知其然不知其所以然，难以复制成功',
        '缺乏因果理解，无法进行有效的干预',
        '长期来看，因果理解更有价值'
      ]
    },
    conclusion: '在探索阶段，相关性分析是很好的起点，能快速发现潜在模式。但在决策和干预阶段，必须深入探索因果关系。AB测试、实验设计是验证因果关系的有效方法。'
  }
];

export const quizQuestions: QuizQuestion[] = [
  {
    id: 'quiz-1',
    question: '以下哪个不是MECE原则的要求？',
    options: [
      '各部分相互独立',
      '所有部分完全穷尽',
      '层次清晰逻辑严谨',
      '数据必须量化'
    ],
    correctAnswer: 3,
    explanation: 'MECE原则强调的是结构化思考的完整性和独立性，并不要求数据必须量化。量化是数据分析的要求，而非MECE原则本身的要求。',
    hint: 'MECE是一种思考框架，不是数据要求'
  },
  {
    id: 'quiz-2',
    question: '在AARRR模型中，"Retention"指的是什么？',
    options: [
      '用户获取',
      '用户激活',
      '用户留存',
      '用户推荐'
    ],
    correctAnswer: 2,
    explanation: 'AARRR模型中：\n• Acquisition = 获取\n• Activation = 激活\n• Retention = 留存\n• Revenue = 收入\n• Referral = 推荐',
    hint: '注意英文单词的含义'
  },
  {
    id: 'quiz-3',
    question: 'RFM模型中的"M"代表什么？',
    options: [
      'Marketing（营销）',
      'Monetary（金额）',
      'Monthly（月度）',
      'Margin（利润）'
    ],
    correctAnswer: 1,
    explanation: 'RFM模型：\n• R = Recency（最近一次消费时间）\n• F = Frequency（消费频率）\n• M = Monetary（消费金额）',
    hint: '想想客户价值的三个维度'
  },
  {
    id: 'quiz-4',
    question: '漏斗分析主要用于分析什么？',
    options: [
      '客户满意度',
      '转化流失情况',
      '市场份额',
      '竞争对手分析'
    ],
    correctAnswer: 1,
    explanation: '漏斗分析是一种转化分析方法，用于追踪用户在业务流程中的流失情况，找出转化率瓶颈。',
    hint: '漏斗的特点是从上到下逐渐变窄'
  },
  {
    id: 'quiz-5',
    question: '杜邦分析中，ROE的计算公式是？',
    options: [
      '净利率 × 资产周转率 × 权益乘数',
      '毛利率 × 资产负债率 × 流动比率',
      '营收增长率 × 净利润率',
      '总资产 × 净资产收益率'
    ],
    correctAnswer: 0,
    explanation: '杜邦分析将ROE拆解为三个因子：\nROE = 净利率 × 资产周转率 × 权益乘数\n这三个因子分别反映了企业的盈利能力、运营效率和财务杠杆。',
    hint: '记住杜邦三角的三个组成部分'
  },
  {
    id: 'quiz-6',
    question: '以下哪个场景最适合使用相关性分析？',
    options: [
      '验证广告投放与销售额的因果关系',
      '快速发现数据中的潜在模式',
      '评估新功能的实际效果',
      '确定最佳产品定价策略'
    ],
    correctAnswer: 1,
    explanation: '相关性分析适合快速探索数据，发现变量之间的关联模式。而因果关系验证需要通过实验设计（如AB测试）来完成。',
    hint: '相关性是探索性的，因果性需要验证'
  },
  {
    id: 'quiz-7',
    question: '当发现冰淇淋销量和游泳溺水人数高度相关时，应该？',
    options: [
      '禁止销售冰淇淋以减少溺水',
      '分析背后的共同因素（如气温）',
      '忽略这个发现，因为不合理',
      '建立预警系统'
    ],
    correctAnswer: 1,
    explanation: '这是典型的"伪相关"案例。冰淇淋销量和溺水人数都受气温影响，高温天气下两者都会增加，但它们之间没有直接因果关系。需要深入分析背后的共同驱动因素。',
    hint: '相关性不代表因果性'
  },
  {
    id: 'quiz-8',
    question: '在数据分析中，"分析瘫痪"指的是什么？',
    options: [
      '数据量太大导致系统瘫痪',
      '过度分析导致无法决策',
      '分析结果互相矛盾',
      '数据质量差无法分析'
    ],
    correctAnswer: 1,
    explanation: '"分析瘫痪"指的是因为过度追求完美数据和完美分析，导致迟迟无法做出决策的现象。在实际工作中，需要在分析深度和决策效率之间找到平衡。',
    hint: '想想"瘫痪"在这里的比喻意义'
  }
];

export const getThinkingModelById = (id: string): ThinkingModel | undefined => {
  return thinkingModels.find(m => m.id === id);
};

export const getControversyById = (id: string): Controversy | undefined => {
  return controversies.find(c => c.id === id);
};

export const getQuizQuestionById = (id: string): QuizQuestion | undefined => {
  return quizQuestions.find(q => q.id === id);
};