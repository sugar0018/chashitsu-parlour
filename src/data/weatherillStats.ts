/**
 * 17世紀後半〜18世紀前半イングランドの遺産目録統計データ
 * 出典: Lorna Weatherill, Consumer Behaviour and Material Culture in Britain 1660-1760
 * (London: Routledge, 1988), Tables 2.1, 2.2, 3.1, 3.3, 8.2, 8.4
 */

export interface OwnershipTrendPoint {
  year: number;
  /** 主標本（計2,902件、中央値£63）: 温かい飲料器具 (%) */
  mainHotDrinks: number;
  /** 主標本: 磁器 (%) */
  mainChina: number;
  /** 主標本: 鏡 (%) */
  mainMirror: number;
  /** 主標本: 窓カーテン (%) */
  mainWindowCurtains: number;
  /** ロンドン地域（367件）: 温かい飲料器具 (%) */
  londonHotDrinks: number;
  /** 富裕ロンドン商人標本（300件、各年次50件、中央値£2,034）: 温かい飲料器具 (%) */
  wealthyMerchantHotDrinks: number;
  /** 富裕ロンドン商人標本: 磁器 (%) */
  wealthyMerchantChina: number;
  /** 富裕ロンドン商人標本: 鏡 (%) */
  wealthyMerchantMirror: number;
}

export const OWNERSHIP_TREND_DATA: OwnershipTrendPoint[] = [
  {
    year: 1675,
    mainHotDrinks: 0,
    mainChina: 0,
    mainMirror: 22,
    mainWindowCurtains: 7,
    londonHotDrinks: 0,
    wealthyMerchantHotDrinks: 2,
    wealthyMerchantChina: 4,
    wealthyMerchantMirror: 88,
  },
  {
    year: 1685,
    mainHotDrinks: 0,
    mainChina: 1,
    mainMirror: 28,
    mainWindowCurtains: 10,
    londonHotDrinks: 0,
    wealthyMerchantHotDrinks: 0,
    wealthyMerchantChina: 10,
    wealthyMerchantMirror: 86,
  },
  {
    year: 1695,
    mainHotDrinks: 1,
    mainChina: 2,
    mainMirror: 31,
    mainWindowCurtains: 11,
    londonHotDrinks: 2,
    wealthyMerchantHotDrinks: 8,
    wealthyMerchantChina: 30,
    wealthyMerchantMirror: 98,
  },
  {
    year: 1705,
    mainHotDrinks: 2,
    mainChina: 4,
    mainMirror: 36,
    mainWindowCurtains: 12,
    londonHotDrinks: 6,
    wealthyMerchantHotDrinks: 48,
    wealthyMerchantChina: 48,
    wealthyMerchantMirror: 96,
  },
  {
    year: 1715,
    mainHotDrinks: 7,
    mainChina: 8,
    mainMirror: 44,
    mainWindowCurtains: 19,
    londonHotDrinks: 22,
    wealthyMerchantHotDrinks: 78,
    wealthyMerchantChina: 74,
    wealthyMerchantMirror: 96,
  },
  {
    year: 1725,
    mainHotDrinks: 15,
    mainChina: 9,
    mainMirror: 40,
    mainWindowCurtains: 21,
    londonHotDrinks: 57,
    wealthyMerchantHotDrinks: 96,
    wealthyMerchantChina: 80,
    wealthyMerchantMirror: 98,
  },
];

export interface HistoricalMilestone {
  year: number;
  label: string;
  detail: string;
}

export const TEA_TRADE_MILESTONES: HistoricalMilestone[] = [
  {
    year: 1680,
    label: '高率茶税（1ポンド2シリング）',
    detail: '最安値でも労働者の1週間分の賃金にあたる7シリングに達し、大陸からの密輸が横行した。',
  },
  {
    year: 1710,
    label: '中国磁器の大量供給',
    detail: '東インド会社4月競売でカップ&ソーサー18万組が卸値約2ペンスで市場に供給された。',
  },
  {
    year: 1711,
    label: '『スペクテイター』創刊',
    detail: '朝のティーテーブルを教養と新聞朗読の場として方向づける日刊紙がロンドンで刊行。',
  },
  {
    year: 1717,
    label: '対中国直接貿易の開始',
    detail: '東インド会社による広東直接貿易が始まり、トワイニングも女性入店可能な茶葉専門店を開業。',
  },
  {
    year: 1723,
    label: '輸入関税20%引き下げ',
    detail: '輸入量が急拡大。ロンドン地域の温かい飲料器具所有率が1715年の22%から1725年には57%へ急伸した。',
  },
];

export type SocialGroupCategory = 'consumption_tier' | 'urban_occupation';
export type EnvironmentType = 'urban' | 'rural' | 'mixed';

export interface SocialGroupStat {
  id: string;
  labelJa: string;
  labelEn: string;
  category: SocialGroupCategory;
  environment: EnvironmentType;
  inventoryCount: number;
  /** 遺産目録評価額平均（動産、土地・不動産を除く、£） */
  avgTotalWealth: number;
  /** 家財平均 (£) */
  avgHouseholdGoods: number;
  /** 鏡 所有率 (%) */
  mirrorRate: number;
  /** 磁器 所有率 (%) */
  chinaRate: number;
  /** 温かい飲料器具 所有率 (%) */
  hotDrinksRate: number;
  /** 銀・金製品 所有率 (%) */
  silverGoldRate: number;
  /** 上層模倣論反証ハイライト対象か */
  highlightReversal?: boolean;
  commentary: string;
}

export const SOCIAL_GROUP_STATS: SocialGroupStat[] = [
  {
    id: 'dealing-trades',
    labelJa: '流通・商業従事者',
    labelEn: 'Dealing trades',
    category: 'consumption_tier',
    environment: 'urban',
    inventoryCount: 452,
    avgTotalWealth: 162,
    avgHouseholdGoods: 33,
    mirrorRate: 60,
    chinaRate: 10,
    hotDrinksRate: 10,
    silverGoldRate: 43,
    highlightReversal: true,
    commentary: '遺産目録の動産評価額平均（£162）はジェントリの約半分だが、磁器（10%）と温かい飲料器具（10%）でジェントリを上回る。',
  },
  {
    id: 'gentry',
    labelJa: 'ジェントリ',
    labelEn: 'Gentry',
    category: 'consumption_tier',
    environment: 'rural',
    inventoryCount: 122,
    avgTotalWealth: 320,
    avgHouseholdGoods: 55,
    mirrorRate: 62,
    chinaRate: 6,
    hotDrinksRate: 7,
    silverGoldRate: 61,
    highlightReversal: false,
    commentary: '伝統的資産である銀・金製品（61%）は突出して高いが、新興の茶器・磁器では都市商業層を下回る（※遺産目録は動産のみで土地資産は含まない）。',
  },
  {
    id: 'craft-trades',
    labelJa: '手工業・職人層',
    labelEn: 'Craft trades',
    category: 'consumption_tier',
    environment: 'mixed',
    inventoryCount: 459,
    avgTotalWealth: 96,
    avgHouseholdGoods: 19,
    mirrorRate: 36,
    chinaRate: 4,
    hotDrinksRate: 4,
    silverGoldRate: 22,
    commentary: '動産評価額平均（£96）はヨーマンより低いが、鏡・磁器・温かい飲料器具のすべてで農村ヨーマンを上回る。',
  },
  {
    id: 'yeomen',
    labelJa: 'ヨーマン（独立自営農民）',
    labelEn: 'Yeomen',
    category: 'consumption_tier',
    environment: 'rural',
    inventoryCount: 952,
    avgTotalWealth: 165,
    avgHouseholdGoods: 23,
    mirrorRate: 20,
    chinaRate: 1,
    hotDrinksRate: 1,
    silverGoldRate: 13,
    commentary: '流通・商業従事者とほぼ同等の動産評価額（£165、土地除く）を持ちながら、茶器所有率はわずか1%にとどまる。',
  },
  {
    id: 'husbandmen',
    labelJa: 'ハズバンドマン（小農）',
    labelEn: 'Husbandmen',
    category: 'consumption_tier',
    environment: 'rural',
    inventoryCount: 332,
    avgTotalWealth: 32,
    avgHouseholdGoods: 8,
    mirrorRate: 9,
    chinaRate: 0,
    hotDrinksRate: 1,
    silverGoldRate: 2,
    commentary: '農村小農層。鏡は9%、茶器は1%にとどまり、都市部との消費環境差が鮮明に表れる。',
  },
  {
    id: 'shopkeepers',
    labelJa: '小売店主',
    labelEn: 'Shopkeepers',
    category: 'urban_occupation',
    environment: 'urban',
    inventoryCount: 87,
    avgTotalWealth: 124,
    avgHouseholdGoods: 29,
    mirrorRate: 67,
    chinaRate: 13,
    hotDrinksRate: 11,
    silverGoldRate: 45,
    highlightReversal: true,
    commentary: '顧客や取引先を迎える実践的必要から、鏡（67%）・磁器（13%）・茶器（11%）を積極的に導入（標本87件）。',
  },
  {
    id: 'innkeepers',
    labelJa: '宿屋・飲食店主',
    labelEn: 'Innkeepers etc.',
    category: 'urban_occupation',
    environment: 'urban',
    inventoryCount: 101,
    avgTotalWealth: 151,
    avgHouseholdGoods: 43,
    mirrorRate: 70,
    chinaRate: 9,
    hotDrinksRate: 17,
    silverGoldRate: 46,
    highlightReversal: true,
    commentary: '都市個別職種のなかで最高の茶器所有率（17%）。半公的な歓待空間の担い手として早期普及（標本101件）。',
  },
  {
    id: 'tailors',
    labelJa: '仕立屋',
    labelEn: 'Tailors',
    category: 'urban_occupation',
    environment: 'urban',
    inventoryCount: 32,
    avgTotalWealth: 56,
    avgHouseholdGoods: 16,
    mirrorRate: 34,
    chinaRate: 0,
    hotDrinksRate: 13,
    silverGoldRate: 17,
    highlightReversal: true,
    commentary: '動産評価額平均£56とジェントリ（£320）の5分の1以下ながら、温かい飲料器具所有率は13%に達する（※標本32件のため統計的振れ幅に留意）。',
  },
  {
    id: 'shoemakers',
    labelJa: '靴職人',
    labelEn: 'Shoemakers',
    category: 'urban_occupation',
    environment: 'urban',
    inventoryCount: 45,
    avgTotalWealth: 63,
    avgHouseholdGoods: 17,
    mirrorRate: 38,
    chinaRate: 4,
    hotDrinksRate: 2,
    silverGoldRate: 16,
    commentary: '仕立屋と同規模の動産評価額（£63）でも、職種ごとの顧客接点や社交文化の差異により所有率に差が生じる（標本45件）。',
  },
];

export interface RegionalMicroCase {
  year: number;
  person: string;
  occupation: string;
  location: string;
  estateValue?: string;
  items: string[];
  significance: string;
}

/** 1725年以降の地方都市における茶器浸透を示す個別遺産目録事例（Barbara Caddick 2010/2013 による） */
export const REGIONAL_MICRO_CASES: RegionalMicroCase[] = [
  {
    year: 1724,
    person: 'プリシラ・ピュー (Priscilla Pugh)',
    occupation: '寡婦',
    location: 'シュルーズベリー',
    items: ['ティーテーブル2台', '椅子12脚', '鏡1面', '隅棚', '丸テーブル'],
    significance: '最大12名の来客を着席させ、台所から湯を運ばせて女主人がもてなす地方都市のパーラー実態を示す。',
  },
  {
    year: 1733,
    person: 'ジョン・エドワーズ (John Edwards)',
    occupation: 'トイマン（小間物・金属細工商）',
    location: 'バーミンガム',
    items: ['銀ティースプーン7本', '茶漉し', "燭台付き鏡 (looking glasse w'th sconces)"],
    significance: '店舗上階の居室に茶器と燭台付き鏡を備え、光演出と社交を兼ねた店舗併用住宅の典型例。',
  },
  {
    year: 1745,
    person: 'ヘンリー・アダムズ (Henry Adams)',
    occupation: 'ブラシ職人',
    location: 'ウェスト・ミッドランズ',
    items: ['磁器茶道具', '銀茶道具'],
    significance: '中流以下の職人層へ磁器・銀茶器が浸透した事例。',
  },
  {
    year: 1754,
    person: 'リチャード・マルパス (Richard Malpas)',
    occupation: '手袋職人',
    location: 'ブリッジノース',
    estateValue: '£17 6s 8d',
    items: ['ティーケトル', 'ティーテーブル', '茶箱 (tea chest)', 'ハンドボード'],
    significance: '総遺産わずか17ポンド余りの小規模職人世帯でも、茶卓と茶箱を備えた喫茶環境が定着していた。',
  },
];

export const WEATHERILL_SUPPLEMENTAL_FACTS = {
  ruralAverageHotDrinks1725: 6,
  londonMirrorRateOverall: 74,
  exciseTeaDealers1736: {
    londonCount: 3415,
    londonRatioPerPerson: 176,
    sevenRegionsCount: 402,
    sevenRegionsRatioPerPerson: 2602,
  },
  domesticEarthenwareGrowth: {
    yearStart: 1675,
    rateStart: 27,
    yearEnd: 1725,
    rateEnd: 57,
  },
} as const;
