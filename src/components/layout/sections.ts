export type SectionId = 'prologue' | 'act1' | 'act2' | 'act3' | 'act4' | 'epilogue';

export interface ExhibitionSectionMeta {
  id: SectionId;
  shortLabel: string;
  title: string;
  contrastKeyword: string;
  layoutMode: 'split' | 'full';
}

export const EXHIBITION_SECTIONS: readonly ExhibitionSectionMeta[] = [
  {
    id: 'prologue',
    shortLabel: 'Prologue',
    title: '通説の反転',
    contrastKeyword: '「精神の日本 vs 物質のイギリス」を18世紀から見直す',
    layoutMode: 'split',
  },
  {
    id: 'act1',
    shortLabel: 'Act 1 空間',
    title: '光と境界',
    contrastKeyword: '陰影の茶室（日本） vs 明るいパーラー（イギリス）',
    layoutMode: 'split',
  },
  {
    id: 'act2',
    shortLabel: 'Act 2 装置',
    title: '道具の工夫',
    contrastKeyword: '取り合わせと箱書 vs 揃えの茶器と家具カタログ',
    layoutMode: 'split',
  },
  {
    id: 'act3',
    shortLabel: 'Act 3 データ',
    title: 'データで見る普及',
    contrastKeyword: '遺産目録からわかる、都市のふつうの人々の茶の湯・紅茶',
    layoutMode: 'full',
  },
  {
    id: 'act4',
    shortLabel: 'Act 4 人間',
    title: '支えた人々',
    contrastKeyword: '家元・町人の交際 vs 夫婦と使用人の分業',
    layoutMode: 'split',
  },
  {
    id: 'epilogue',
    shortLabel: 'Epilogue',
    title: 'まとめと史料',
    contrastKeyword: '2つの構造の違い・19世紀の変化・史料一覧',
    layoutMode: 'split',
  },
] as const;
