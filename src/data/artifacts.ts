export interface HakogakiLayer {
  id: string;
  order: number;
  layerName: string;
  inscription: string;
  author: string;
  era: string;
  description: string;
}

/**
 * 楽家4代宗入作「黒茶碗 銘 烏帽子」をモデルにした箱書の重層構造データ
 * 参照: 表千家公式ウェブサイト「茶の湯 こころと美」内「道具の箱書」
 */
export const HAKOGAKI_LAYERS: HakogakiLayer[] = [
  {
    id: 'outer-box',
    order: 1,
    layerName: '外箱（裏）',
    inscription: '「了々外箱極」',
    author: '表千家13代 即中斎',
    era: '20世紀',
    description: '先代による鑑定の来歴をさらに外側から保証し、世代を超えた伝来の連続性を固定する。',
  },
  {
    id: 'middle-box',
    order: 2,
    layerName: '中箱（裏）',
    inscription: '「覚々箱書付」',
    author: '表千家9代 了々斎',
    era: '18世紀末〜19世紀前半',
    description: '6代覚々斎の箱書であることを後代の家元が極め（鑑定）書き継ぐことで、由緒が重層化する。',
  },
  {
    id: 'inner-box',
    order: 3,
    layerName: '内箱（甲・裏）',
    inscription: '甲「烏帽子」／裏「ゑほし」',
    author: '表千家6代 覚々斎',
    era: '18世紀前半',
    description: '覚々斎から7代如心斎の時代にかけ、書付は心覚えから家元による明確な鑑定・公認（極書）へと発展した。',
  },
  {
    id: 'tea-bowl',
    order: 4,
    layerName: '茶碗本体',
    inscription: '黒茶碗 銘「烏帽子」',
    author: '楽家4代 宗入',
    era: '17世紀末〜18世紀初頭',
    description: '千家出入りの職方（のちの千家十職）による製作と家元の銘・箱書が結びつき、古名物の不足を補う新たな価値体系を生んだ。',
  },
];

export interface ChippendalePlate {
  id: string;
  plateNumber: string;
  titleJa: string;
  titleEn: string;
  year: number;
  sourceCollection: string;
  accessionOrArchiveId: string;
  imageUrl?: string;
  referenceUrl: string;
  archiveUrl?: string;
  license: 'CC0' | 'Public Domain';
  aristocraticSpec: string;
  middlingSpec: string;
  functionalHighlight: string;
}

/**
 * トーマス・チッペンデール『紳士と家具師の指針』(1754年) 関連図版データ
 */
export const CHIPPENDALE_PLATES: ChippendalePlate[] = [
  {
    id: 'plate-33',
    plateNumber: 'Plate XXXIII',
    titleJa: 'ブレックファスト・テーブル',
    titleEn: 'Breakfast Tables',
    year: 1754,
    sourceCollection: 'Metropolitan Museum of Art (原画)',
    accessionOrArchiveId: '20.40.2(46)',
    referenceUrl: 'https://www.metmuseum.org/art/collection/search/390617',
    archiveUrl: 'https://archive.org/details/gentlemancabine00Chip/page/n114/mode/1up',
    license: 'CC0',
    aristocraticSpec: '天板下の棚に精巧な透かし彫り（フレットワーク）と複雑な交差貫・彫刻脚を全面に施した特注仕様。',
    middlingSpec: '折りたたみ天板と膝入れ切り欠きの実用構造を残しつつ、透かし彫りや脚部装飾を簡略化した端正な実用卓。',
    functionalHighlight: '朝の軽食と喫茶を兼ね、多機能なパーラーで状況に応じて開閉・移動できる可動設計。',
  },
  {
    id: 'plate-34',
    plateNumber: 'Plate XXXIV',
    titleJa: 'チャイナ・テーブル',
    titleEn: 'China Tables',
    year: 1754,
    sourceCollection: 'Metropolitan Museum of Art (原画)',
    accessionOrArchiveId: '20.40.2(92)',
    referenceUrl: 'https://www.metmuseum.org/art/collection/search/390665',
    archiveUrl: 'https://archive.org/details/gentlemancabine00Chip/page/n116/mode/1up',
    license: 'CC0',
    aristocraticSpec: 'カブリオール脚と曲線貫、繊細な透かし彫りの立ち上がり（ギャラリー）を備えた「極めて端正（extremely neat）」な意匠。',
    middlingSpec: '地方の家具師が図面の半平面図と縮尺目盛をもとに、直線脚と簡素な縁立ち上がりへ翻訳した普及仕様。',
    functionalHighlight: '天板四辺の立ち上がり（frets）が、移動や給仕の振動で破損しやすい輸入中国磁器の滑落を防ぐ。',
  },
  {
    id: 'plate-110',
    plateNumber: 'Plate CX',
    titleJa: 'チャイナ・ケース',
    titleEn: 'China Case',
    year: 1754,
    sourceCollection: 'Smithsonian Libraries / Internet Archive (1754年初版)',
    accessionOrArchiveId: 'Plate CX / n268',
    referenceUrl: 'https://archive.org/details/gentlemancabine00Chip/page/n268/mode/1up',
    license: 'Public Domain',
    aristocraticSpec: 'シノワズリ風の屋根飾りと精緻な格子ガラス扉を備えた大型磁器陳列棚。',
    middlingSpec: '壁面の隅棚（コーナーカップボード）など小規模な収納家具へ応用され、磁器を「実用と装飾の双方」として展示。',
    functionalHighlight: '「純粋に中国磁器を収納するため」に設計され、使用しない時間も家の審美眼を可視化する。',
  },
  {
    id: 'plate-128-129',
    plateNumber: 'Plates CXXVIII–CXXIX',
    titleJa: 'ティー・チェスト（施錠付き茶箱）',
    titleEn: 'Tea Chests',
    year: 1754,
    sourceCollection: 'Metropolitan Museum of Art (原画)',
    accessionOrArchiveId: '20.40.1(90) / 20.40.1(89)',
    referenceUrl: 'https://www.metmuseum.org/art/collection/search/390567',
    archiveUrl: 'https://archive.org/details/gentlemancabine00Chip/page/n306/mode/1up',
    license: 'CC0',
    aristocraticSpec: '銀製彫金やアカンサス葉・ロココ調スクロール彫刻で覆われた曲面箱と装飾鍵穴金具。',
    middlingSpec: 'マホガニーやウォルナットの無垢・化粧張りに、堅実な錠前と持ち運び用取っ手を備えた実用茶箱。',
    functionalHighlight: '内部に緑茶用・ボヒー茶用の茶筒を分け、正面の鍵穴金具（escutcheon）が主婦の茶葉管理責任を象徴する。',
  },
  {
    id: 'plate-130',
    plateNumber: 'Plate CXXX',
    titleJa: 'チャイナ・トレイ（ティー・トレイ）',
    titleEn: 'China Trays (Tea-Trays or Voiders)',
    year: 1754,
    sourceCollection: 'Smithsonian Libraries / Internet Archive (1754年初版)',
    accessionOrArchiveId: 'Plate CXXX / n308',
    referenceUrl: 'https://archive.org/details/gentlemancabine00Chip/page/n308/mode/1up',
    license: 'Public Domain',
    aristocraticSpec: '波型の輪郭と繊細な透かし彫りの立ち上がり縁を持つ高級給仕盆。',
    middlingSpec: '台所とパーラーを往復する際にも磁器一式を安全に運べる、実用重視の平盆・ハンドボード。',
    functionalHighlight: 'セット化された茶道具（tea equipage）をひとまとめに支え、卓上の視覚的枠組みをつくる。',
  },
];

export interface TeaThingHotspot {
  id: string;
  xPercent: number;
  yPercent: number;
  label: string;
  subtitle: string;
  explanation: string;
  historicalNote?: string;
}

export const TEA_THINGS_HOTSPOTS: TeaThingHotspot[] = [
  {
    id: 'gallery-rim',
    xPercent: 26,
    yPercent: 58,
    label: '透かし彫りの立ち上がり（Gallery / Frets）',
    subtitle: '安全機構と視覚的縁取りの両立',
    explanation: '多機能なパーラーで茶卓を出し入れする際、繊細な磁器や銀器が滑り落ちるのを防ぐ実用的な縁であり、同時に茶器一式を額縁のように際立たせる。',
  },
  {
    id: 'chinese-porcelain',
    xPercent: 54,
    yPercent: 42,
    label: '小容量・無取っ手の中国磁器カップ',
    subtitle: '耐熱性と無臭性が生んだ身体作法',
    explanation: '金属は熱すぎて口をつけられず、当時の英産施釉陶器は熱湯でひび割れたため、高温焼成の中国磁器が不可欠だった。大さじ3〜4杯分の小椀の縁と底をつまんで飲み、冷めた茶はスロップ・ボウルへ空ける。',
    historicalNote: '18世紀前半〜中葉は無乳飲用が基本であり、ミルク差しが茶器セットの定番となるのは1760年代以降。',
  },
  {
    id: 'alcohol-lamp',
    xPercent: 72,
    yPercent: 46,
    label: '保温用アルコールランプ＆銀ケトル',
    subtitle: '光沢の演出と適温維持',
    explanation: '台所から運ばれた湯を卓上で保温する装置。銀器の輝きが大型ガラス窓や鏡の光を受け止め、清潔で端正な「表舞台」の視覚的インパクトを高めた。',
  },
  {
    id: 'locked-tea-chest',
    xPercent: 44,
    yPercent: 84,
    label: '正面に鍵穴金具を備えた茶箱（Tea Chest）',
    subtitle: '高価な茶葉と主婦の管理権',
    explanation: '高率茶税のもとで貴重品だった緑茶やボヒー茶を臭気移りしないよう2〜3本の茶筒に分けて収めた。開錠と計量は使用人ではなく女主人が自ら行う誇るべき特権だった。',
  },
];

export interface PaintingNode {
  id: string;
  xPercent: number;
  yPercent: number;
  role: string;
  actor: string;
  detail: string;
}

export interface ConversationPieceAnalysis {
  id: string;
  titleJa: string;
  titleEn: string;
  artist: string;
  year: string;
  museum: string;
  accessionNo: string;
  officialUrl: string;
  hasFireplace: false;
  spatialKeyPoint: string;
  nodes: PaintingNode[];
}

/**
 * 18世紀前半の英国喫茶談話画3作品の構造分析データ
 * ※ 展示UIではオリジナルSVG構図図解＋美術館公式リンクカードとして表示
 */
export const CONVERSATION_PIECES: ConversationPieceAnalysis[] = [
  {
    id: 'hogarth-strode',
    titleJa: 'ストロード家の人々',
    titleEn: 'The Strode Family',
    artist: 'ウィリアム・ホガース (William Hogarth)',
    year: '1738年頃',
    museum: 'Tate Britain',
    accessionNo: 'N01153',
    officialUrl: 'https://www.tate.org.uk/art/artworks/hogarth-the-strode-family-n01153',
    hasFireplace: false,
    spatialKeyPoint: '画面内に暖炉はなく、左奥の書棚から中央の軽量三脚茶卓へ視線が誘導される。『スペクテイター』第10号の「哲学を書斎からティーテーブルへ」を空間化した構図。',
    nodes: [
      {
        id: 'smith',
        xPercent: 14,
        yPercent: 62,
        role: '来客（知識人）',
        actor: 'アーサー・スミス博士',
        detail: '左奥の書棚を背に開いた本を膝に載せ、知的な対話の文脈を茶席へ持ち込む。',
      },
      {
        id: 'william',
        xPercent: 31,
        yPercent: 56,
        role: '家長（ホスト）',
        actor: 'ウィリアム・ストロード',
        detail: '右手で博士の手を取りつつ左手を茶卓へ差し出し、学問の語らいから喫茶の歓待へと導く。',
      },
      {
        id: 'powell',
        xPercent: 46,
        yPercent: 48,
        role: '使用人（給仕）',
        actor: '執事ジョナサン・パウエル',
        detail: '派手な仕着せを着ず落ち着いた自前の服で、重い銀ケトルから磁器ポットへ湯を注ぎ、主客を熱湯の労苦から解放する。',
      },
      {
        id: 'anne',
        xPercent: 67,
        yPercent: 55,
        role: '女主人（茶席の主宰）',
        actor: 'レディ・アン・セシル',
        detail: '白いサテン姿で背筋を伸ばし、取っ手のない磁器茶碗と受け皿を保持。足元には正面の鍵穴金具を見せた茶箱が置かれる。',
      },
      {
        id: 'samuel',
        xPercent: 83,
        yPercent: 52,
        role: '親族（家の威信）',
        actor: 'サミュエル・ストロード大佐',
        detail: '剣と杖を手に立ち、新興の商業的富と貴族の血統が結びついた一家の格式を添える。',
      },
    ],
  },
  {
    id: 'van-aken-family',
    titleJa: '喫茶を楽しむイギリスの家族',
    titleEn: 'An English Family at Tea',
    artist: 'ジョセフ・ヴァン・アーケン (Joseph van Aken)',
    year: '1720年頃',
    museum: 'Tate Britain',
    accessionNo: 'N04500',
    officialUrl: 'https://www.tate.org.uk/art/artworks/van-aken-an-english-family-at-tea-n04500',
    hasFireplace: false,
    spatialKeyPoint: '古典的列柱と彫像を備えた理想空間の床に、蓋を開いた茶箱と赤い角型茶筒が置かれ、女主人の計量と使用人の湯運びが明瞭に分業されている。',
    nodes: [
      {
        id: 'mistress-measuring',
        xPercent: 24,
        yPercent: 56,
        role: '女主人（計量と管理）',
        actor: '着席する女主人',
        detail: '足元の開いた茶箱から取り出した赤い茶筒を持ち、丸い金属蓋で自ら茶葉を計量する。',
      },
      {
        id: 'maid-pouring',
        xPercent: 51,
        yPercent: 52,
        role: '女性使用人（湯注ぎ）',
        actor: '白いエプロンのメイド',
        detail: '重い銀ケトルを傾けて朱泥急須へ湯を注ぐ。表舞台の優雅さを支える使用人労働の存在が画面中央に可視化されている。',
      },
      {
        id: 'footman-refill',
        xPercent: 92,
        yPercent: 54,
        role: '男性使用人（補給）',
        actor: '入室する男性従僕',
        detail: '補給用の湯ポットを携えて右端から入室し、台所の「舞台裏」と広間の「表舞台」をつなぐ。',
      },
    ],
  },
  {
    id: 'collins-three',
    titleJa: '喫茶を楽しむ三人家族',
    titleEn: 'A Family of Three at Tea',
    artist: 'リチャード・コリンズ（帰属）',
    year: '1727年頃',
    museum: 'Victoria and Albert Museum',
    accessionNo: 'P.9&:1-1934 / O56103',
    officialUrl: 'https://collections.vam.ac.uk/item/O56103/a-family-of-three-at-tea-oil-painting-collins-richard/',
    hasFireplace: false,
    spatialKeyPoint: '使用人を描かない家族団欒の構図。暗い背景との明暗対比で銀器群と輸入白磁が浮かび上がり、正しい喫茶作法の次世代継承が描かれる。',
    nodes: [
      {
        id: 'daughter',
        xPercent: 18,
        yPercent: 48,
        role: '次世代への作法継承',
        actor: '幼い娘',
        detail: '母親とまったく同じ指先の手つきで、取っ手のない小椀と受け皿を構えて茶を飲む。',
      },
      {
        id: 'lamp-pot',
        xPercent: 48,
        yPercent: 64,
        role: '自律的保温装置',
        actor: 'アルコールランプ付き銀ポット',
        detail: '使用人が常駐しない場面でも家族だけで温かい茶を淹れ続けられる道具の機能連関を示す。',
      },
      {
        id: 'mother',
        xPercent: 74,
        yPercent: 46,
        role: '身体作法の体現者',
        actor: '母親',
        detail: '熱い中国磁器の縁を右手の指先でつまみ、左手で受け皿を胸元に添える「正しい作法」を示す。',
      },
    ],
  },
];
