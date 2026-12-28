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
    title: '通説の検証',
    contrastKeyword: '「精神の日本 vs 物質のイギリス」という二項対立を18世紀から再検討する',
    layoutMode: 'split',
  },
  {
    id: 'act1',
    shortLabel: 'Act 1 空間',
    title: '境界と採光',
    contrastKeyword: '遮断・減光の町屋茶室（日本） vs 可動・採光の都市パーラー（イギリス）',
    layoutMode: 'split',
  },
  {
    id: 'act2',
    shortLabel: 'Act 2 装置',
    title: '道具と価値編制',
    contrastKeyword: '取り合わせと箱書の来歴価値 vs 意匠カタログと機能的セット化',
    layoutMode: 'split',
  },
  {
    id: 'act3',
    shortLabel: 'Act 3 データ',
    title: '遺産目録による検証',
    contrastKeyword: '1675–1725年遺産目録統計から検証する「上層模倣論」の限界',
    layoutMode: 'full',
  },
  {
    id: 'act4',
    shortLabel: 'Act 4 人間',
    title: '秩序と家庭内分業',
    contrastKeyword: '家元制・町人交際の重層秩序 vs 夫婦と使用人の協働体制',
    layoutMode: 'split',
  },
  {
    id: 'epilogue',
    shortLabel: 'Epilogue',
    title: '総括と史料一覧',
    contrastKeyword: '重層構造 vs 分散構造・19世紀の転換・史料および参考文献アーカイブ',
    layoutMode: 'split',
  },
] as const;
