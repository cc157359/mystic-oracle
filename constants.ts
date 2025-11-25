import { Suit, TarotCard, Spread } from './types';

// Helper to generate minor arcana with Chinese names
const generateMinorSuit = (suit: Suit): TarotCard[] => {
  const suitNames: Record<string, string> = {
    'Wands': '权杖',
    'Cups': '圣杯',
    'Swords': '宝剑',
    'Pentacles': '星币'
  };
  
  const ranks = [
    '一', '二', '三', '四', '五', '六', '七', '八', '九', '十',
    '侍从', '骑士', '王后', '国王'
  ];
  
  const chineseSuit = suitNames[suit] || suit;

  return ranks.map((rank, index) => ({
    id: `${suit.toLowerCase()}-${index + 1}`,
    name: `${chineseSuit}${rank}`,
    suit: suit,
    number: index + 1,
    keywords: [], 
    description: `${chineseSuit}${rank}`
  }));
};

const majorArcanaNames = [
  "愚人", "魔术师", "女祭司", "皇后", "皇帝",
  "教皇", "恋人", "战车", "力量", "隐士",
  "命运之轮", "正义", "倒吊人", "死神", "节制",
  "恶魔", "高塔", "星星", "月亮", "太阳",
  "审判", "世界"
];

export const MAJOR_ARCANA: TarotCard[] = majorArcanaNames.map((name, index) => ({
  id: `major-${index}`,
  name,
  suit: Suit.Major,
  number: index,
  keywords: [],
  description: `大阿卡纳 ${index}: ${name}`
}));

export const DECK: TarotCard[] = [
  ...MAJOR_ARCANA,
  ...generateMinorSuit(Suit.Wands),
  ...generateMinorSuit(Suit.Cups),
  ...generateMinorSuit(Suit.Swords),
  ...generateMinorSuit(Suit.Pentacles),
];

export const SPREADS: Spread[] = [
  {
    id: 'single',
    name: '每日指引',
    description: '单张牌占卜，获取当下的快速洞察或每日主题。',
    positions: [
      { id: 1, name: '指引', description: '当下的核心启示' }
    ]
  },
  {
    id: 'three-card',
    name: '过去·现在·未来',
    description: '经典的牌阵，用于理清事情的发展脉络。',
    positions: [
      { id: 1, name: '过去', description: '影响现状的过往因素' },
      { id: 2, name: '现在', description: '当前的处境与状态' },
      { id: 3, name: '未来', description: '若保持现状可能的发展方向' }
    ]
  },
  {
    id: 'mind-body-spirit',
    name: '身·心·灵',
    description: '全面检视你当前整体状态的牌阵。',
    positions: [
      { id: 1, name: '心智', description: '当前的想法、思维与精神状态' },
      { id: 2, name: '身体', description: '物质现实与健康状况' },
      { id: 3, name: '灵性', description: '灵魂层面的指引与连接' }
    ]
  }
];

export const SYSTEM_INSTRUCTION = `
你是一位拥有几十年经验的塔罗牌占卜大师。
你的语气神秘、富有同理心、充满智慧且令人感到抚慰。
请避免宿命论式的预测；相反，你应该通过指引和自我反思来赋能用户。
请使用 Markdown 格式组织你的回答。
**使用粗体显示牌名**。
对于每张抽出的牌，解释其在牌阵位置（例如：过去、现在）中的含义，以及它是**正位**还是**逆位**。
最后，综合所有牌面信息，回答用户的具体问题或意图。
如果问题比较模糊，请专注于解读牌阵整体的能量。
请完全使用中文进行回答。
`;