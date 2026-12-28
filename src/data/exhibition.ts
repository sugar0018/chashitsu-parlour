export interface PrimaryQuote {
  id: string;
  region: 'jp' | 'uk';
  act: 'prologue' | 'act1' | 'act2' | 'act3' | 'act4' | 'epilogue';
  sourceTitle: string;
  authorOrSpeaker: string;
  year: string;
  originalExcerptEn?: string;
  originalText: string;
  modernNote: string;
  citationDetail?: string;
}

export const PRIMARY_QUOTES: PrimaryQuote[] = [
  {
    id: 'soujiki-roji',
    region: 'jp',
    act: 'act1',
    sourceTitle: '『山上宗二記』「客人振りの事」',
    authorOrSpeaker: '山上宗二',
    year: '1588年成立',
    originalText:
      '「道具の開き、または口切りの儀は申すに及ばず、常の茶湯なりとも、路地へはいるから立つまで、一期に一度の参会の様に、亭主をしっして威づくべきとなり。公事の儀、世間の雑談、悉く無用なり。」',
    modernNote: '露地へ入った瞬間から世俗の噂話や訴訟を禁じる規範が、空間的遮断と結びついて18世紀へ継承された。',
    citationDetail: '典拠：熊倉功夫校注『山上宗二記 付 茶話指月集』岩波文庫、2006年',
  },
  {
    id: 'shigetsushu-print',
    region: 'jp',
    act: 'act2',
    sourceTitle: '『茶話指月集』上',
    authorOrSpeaker: '藤村庸軒口授・久須見疎安筆記',
    year: '1701年刊',
    originalText:
      '「今の世、習いと号し梓に鏤む茶録の類い、可否紛然として信用しがたき事どもはいかんぞや。さるによりて、古えより何れの道も相承の正しき師を尋ね、程門の雪にたたずむ志を称す。」',
    modernNote: '商業出版ブームのただ中で公刊された茶書自身が、刊本だけでは正統性が保証されず直接師承が必要だと説いている。',
    citationDetail: '典拠：熊倉功夫校注『山上宗二記 付 茶話指月集』岩波文庫、2006年',
  },
  {
    id: 'shigetsushu-toriawase',
    region: 'jp',
    act: 'act2',
    sourceTitle: '『茶話指月集』上',
    authorOrSpeaker: '千利休（藤村庸軒伝承）',
    year: '1701年刊',
    originalText:
      '「休、数奇に出だす道具は、栗に芥子をまぜたるように組み合わせるが功者なり、といいし」',
    modernNote: '単調な揃いのセットを避け、重厚な道具と軽やかで寂びた道具、大小の対比を一席ごとに組み上げる「取り合わせ」の美学。',
    citationDetail: '典拠：熊倉功夫校注『山上宗二記 付 茶話指月集』岩波文庫、2006年',
  },
  {
    id: 'fuhaku-teshoku',
    region: 'jp',
    act: 'act1',
    sourceTitle: '『不白筆記』「床・風炉ノ手燭」配置図',
    authorOrSpeaker: '川上不白',
    year: '18世紀中葉〜後期',
    originalText: '「水指ト風炉トノ間ヘヲクハ悪し。水指ノ脇外ノ畳へ置かよし。」',
    modernNote: '夜の茶会（夜咄）においても、灯籠の灯心数や点灯時刻から室内の手燭の置き場所まで厳密に制御されていた。',
    citationDetail: '典拠：川上宗雪監修・谷晃編『不白筆記 付・孤峯川上不白道具帳写』中央公論新社、2019年',
  },
  {
    id: 'fuhaku-burn',
    region: 'jp',
    act: 'act4',
    sourceTitle: '『不白筆記』巻末',
    authorOrSpeaker: '川上不白',
    year: '18世紀中葉〜後期',
    originalText:
      '「台子真済テ後、不審庵ノ裏ノ大釜ノ下ニテ不残焼払申候。依テ書物ナシ。ヤウ／＼寸法事、七事書物ノミ残ル。其故二事サ事等之書物ナシ。」',
    modernNote: '寸法や七事式など標準化できる規矩は残す一方、奥義や所作の機微は別書封印・焼却で囲い込んだ家元制の二層論理。',
    citationDetail: '典拠：川上宗雪監修・谷晃編『不白筆記 付・孤峯川上不白道具帳写』中央公論新社、2019年',
  },
  {
    id: 'onnakuku-tea',
    region: 'jp',
    act: 'act4',
    sourceTitle: '『〈稚児教訓〉女九九乃声』「茶の湯」',
    authorOrSpeaker: '大江文坡作・下河辺拾水画',
    year: '1787年刊',
    originalText:
      '「男の此道を好むハあしきにもあらず女の此道を好けるハよろしきといふべからず されど一向にしらずといふもいかゞなれば略〔ほゞ〕その形をたしなむべき事なり」',
    modernNote: '家元への正式入門ではなく、商業出版の女訓書を通じて庶民女性が社交や奉公のための基礎作法を学んだ実態を示す。',
    citationDetail: '典拠：国文学研究資料館「国書データベース」書誌ID 300131208（第14コマ）／Corbett (2018) 参照',
  },
  {
    id: 'spectator-10',
    region: 'uk',
    act: 'act4',
    sourceTitle: 'The Spectator, No. 10',
    authorOrSpeaker: 'Joseph Addison',
    year: '1711年3月12日',
    originalExcerptEn:
      '“I shall be ambitious to have it said of me, that I have brought Philosophy out of Closets and Libraries, Schools and Colleges, to dwell in Clubs and Assemblies, at Tea-Tables, and in Coffee-Houses.” (…to look upon it as “a Part of the Tea-Equipage”)',
    originalText:
      '「哲学を書斎や図書館、学校やカレッジから引き出し、クラブや集会、ティーテーブル、そしてコーヒーハウスに住まわせたと言われたい」――同号はさらに本紙を「茶道具一式の一部」として朝の食卓に供することを推奨している。',
    modernNote: '男性中心のコーヒーハウスに対し、印刷メディアと茶器を結びつけて家庭のティーテーブルを男女同席の教養空間へ転換する試み。',
    citationDetail: '典拠：Donald F. Bond (ed.), The Spectator, Vol. 1, Oxford, 1965 (No. 10)',
  },
  {
    id: 'spectator-328',
    region: 'uk',
    act: 'act2',
    sourceTitle: 'The Spectator, No. 328 (replacement paper)',
    authorOrSpeaker: 'Joseph Addison',
    year: '1712年3月17日',
    originalExcerptEn:
      '“Coffee, Chocolate, Green, Imperial, Peco, and Bohea-Tea seem to be Trifles; but when the proper Appurtenances of the Tea-Table are added, they swell the Account higher than one would imagine.”',
    originalText:
      '「コーヒー、チョコレート、緑茶・インペリアル・ペコー・ボヒー茶は些細な出費に見えるが、ティーテーブルにふさわしい付属道具一式が加わると、勘定書きは想像以上に膨れ上がる。」',
    modernNote: '茶の浸透が単体の飲料消費ではなく、茶卓・磁器・銀器・給仕体制までを含む一式の消費文化だったことを示す風刺。',
    citationDetail: '典拠：Donald F. Bond (ed.), The Spectator, Vol. 3, Oxford, 1965 (No. 328)',
  },
  {
    id: 'defoe-credit',
    region: 'uk',
    act: 'act4',
    sourceTitle: 'The Complete English Tradesman, Letter XV',
    authorOrSpeaker: 'Daniel Defoe',
    year: '1726年',
    originalExcerptEn:
      '“…at the mercy of the tea-table…” / “We don’t inquire so nicely, you know, into the truth of stories at a tea-table. — No, Madam, that’s true; but when reputation is at stake…”',
    originalText:
      '商人の信用や家族の名声は「ティーテーブルの意向に左右される（at the mercy of the tea-table）」立場にあり、噂話の真偽が精査されない茶卓の談話が、商売上の評判（reputation / credit）を左右し得ると警鐘を鳴らしている。',
    modernNote: '男性のコーヒーハウスにおける「商人の信用 (credit)」と並置され、家庭内ティーテーブルの評判が商売の命運と直結していた現実を伝える。',
    citationDetail: '典拠：Daniel Defoe, The Complete English Tradesman, London: Charles Rivington, 1726, Letter XV',
  },
  {
    id: 'chippendale-omit',
    region: 'uk',
    act: 'act2',
    sourceTitle: "The Gentleman and Cabinet-Maker's Director (Plates XII–XV, XXI–XXII)",
    authorOrSpeaker: 'Thomas Chippendale',
    year: '1754年',
    originalExcerptEn:
      '“…can be omitted at pleasure.” (p. 7) / “Most of the ornaments may be left out if required.” (Plates XXI–XXII)',
    originalText:
      '図版解説において、過度に装飾的と思われる彫刻は「お好みに応じて省略することができる（can be omitted at pleasure）」「必要に応じて装飾の大半を省くことができる」と明記している。',
    modernNote: '印刷カタログを通じて視覚的コードを共有しつつ、各中流世帯の予算と居室へ柔軟に翻訳・供給する商業市場の仕組みを示す。',
    citationDetail: '典拠：Thomas Chippendale, The Gentleman and Cabinet-Maker’s Director, London, 1754, p. 7 ほか',
  },
];

export const PROLOGUE_FLIP_CARDS = {
  jp: {
    frontTitle: '精神・清貧の日本（緑茶の文化）',
    frontSubtitle: '定着した通念',
    frontBody: '簡素と静寂のなかに安らぎを見いだし、市場経済の外側に立つワビ・サビの精神世界。',
    backTitle: '18世紀三都の町人茶の湯',
    backSubtitle: '同時代の都市的実態',
    backBody: '名物記・価格表の商業出版、豪商による道具購買、家元の「箱書」と好み物、町役・分限と結びついた都市の物質・社交文化。',
  },
  uk: {
    frontTitle: '物質・奢侈のイギリス（紅茶の社会）',
    frontSubtitle: '定着した通念',
    frontBody: '砂糖貿易と資本主義的商品経済に直結し、贅沢と物質的誇示に傾いた消費社会。',
    backTitle: '18世紀イングランドのティーテーブル',
    backSubtitle: '同時代の都市的実態',
    backBody: '礼節（ポライトネス）、商人の信用（クレジット）、新聞朗読、夫婦と使用人の規範的協働によって支えられた半公的な社交の舞台。',
  },
} as const;

export const ACT1_TESHOKU_QUIZ = {
  question: '夜の茶会（夜咄）で風炉と水指をしつらえた小間。手燭（燭台）はどこに置くのが『不白筆記』の定法か？',
  options: [
    {
      id: 'between',
      label: 'A. 水指と風炉のあいだ',
      isCorrect: false,
      feedback: '不正解。『不白筆記』は「水指ト風炉トノ間ヘヲクハ悪し」と明記している。手元をただ明るくするのではなく、点前の動線と陰影の均衡を乱さない配置が求められた。',
    },
    {
      id: 'outside',
      label: 'B. 水指の脇外（そと）の畳',
      isCorrect: true,
      feedback: '正解。「水指ノ脇外ノ畳へ置かよし」。昼の障子光から夜の灯籠・手燭に至るまで、光は計算された空間演出として厳密に管理されていた。',
    },
  ],
} as const;

export const ACT4_ORISUE_ROLES = [
  { fuda: '花（はな）', role: '亭主役（茶を点てる）', note: '無作為に選ばれた者が点前を担う。師弟や家格の固定を離れ、一席の調子を揃える。' },
  { fuda: '月（つき）', role: '客役（茶を喫する）', note: '茶を喫する所作を通じて主客一致の呼吸を体得する。' },
  { fuda: '松（まつ）', role: '控え・次客役', note: '折据の札により毎席役割が入れ替わるため、町人同士の水平な「同輩」の交際が生まれた。' },
] as const;

export const ACT4_FUHAKU_DRAWERS = {
  shared: {
    title: '公開・標準化された領域',
    items: [
      '茶室・露地の「寸法事」',
      '多人数稽古の「七事書物」（花月・且坐・一二三・員茶・茶カブキ・廻り炭・廻り花）',
      '棚・道具組の名目体系（丸卓・四方棚・台天目・組合点など）',
    ],
    summary: '急増した都市門弟が広間で段階的に「型」を身体化できるよう標準化し、中間教授層を通じた指導に活用した。',
  },
  sealed: {
    title: '別書封印・焼却による秘伝領域',
    items: [
      '真台子の一子相伝（『喝石岩』の掛物による伝授、別書に封じる）',
      '一二三の札を打つ秘伝（別書に封じて本文では省略）',
      '印可の作法と点前の機微（「不審菴ノ裏ノ大釜ノ下ニテ不残焼払」）',
    ],
    summary: '文字による一人歩きを封じ、相伝権の最終独占（完全相伝の否定）によって家元の権威と擬制家族的秩序を維持した。',
  },
} as const;

export const EPILOGUE_STRUCTURES = {
  jp: {
    type: '重層構造（二層モデル）',
    baseLayer: '商業出版・道具市場（名物記・価格表・商業女訓書による知識の拡散）',
    upperLayer: '家元制度（相伝権独占・箱書・好み物・中間教授層による公認と囲い込み）',
    urbanContext: '株仲間・暖簾・大店「出入中」・幕府の「徒党」禁止を枠組みに、非政治的で擬制家族的な媒介組織が成熟した三都社会。',
    historicalOrder: '16世紀以来の茶の湯の伝統と師承の系譜が先行して存在し、17世紀末以降の市場拡大を受けて既存系譜を核に家元制が再編された。',
  },
  uk: {
    type: '分散構造（ネットワークモデル）',
    nodes: [
      '定期刊行物（『スペクテイター』等）',
      '意匠書カタログ（チッペンデール『指針』等）',
      '視覚表象（ホガース等の談話画）',
      '開放的な小売・輸入市場（東インド会社・都市商店）',
      '私宅パーラーでの実践（夫婦と使用人の協働）',
    ],
    urbanContext: '一元的な公認組織が存在せず、印刷メディア・店舗陳列・商業市場を軸に「洗練（ポライトネス）」が横断的に流通した都市社会。',
    historicalOrder: '茶は17世紀半ば以降に流入した新奇な外来商品であり、先行する伝統的公認組織がない状態から市場と印刷文化そのものが規範を形づくった。',
  },
} as const;

export const NINETEENTH_CENTURY_SHIFT = [
  {
    region: 'jp' as const,
    period: '明治期（19世紀後半）',
    title: '女子教育・良妻賢母理念への再編',
    detail: '18世紀商業女訓書の素地の上に近代の家庭観が接ぎ木され、懐紙で飲み口を拭う作法や表千家の女子点前が確立。茶の湯は「伝統的・日本的・女性的」な国民文化へ再定義された。',
  },
  {
    region: 'jp' as const,
    period: '1906年',
    title: '岡倉覚三『茶の本』刊行',
    detail: '欧米市場での茶競争や黄禍論を背景に、茶道を「審美主義の宗教（Teaism）」と定式化。市場の外側にある精神世界としての日本茶像が定着した。',
  },
  {
    region: 'uk' as const,
    period: '1833年〜1880年代',
    title: '帝国とプランテーションへの転換',
    detail: '東インド会社の対中貿易独占廃止後、アッサム・セイロン産紅茶が中国茶を凌駕。家庭の茶卓は「帝国を家庭化する」場へと結びついた。',
  },
  {
    region: 'uk' as const,
    period: 'ヴィクトリア朝（19世紀中葉〜後半）',
    title: '国民的飲料とアフタヌーンティー',
    detail: '茶が全階層へ普及し、中産階級の節度を示す「必需的奢侈品（necessary luxury）」として定型化。この19世紀像が、後世の「物質・奢侈のイギリス」観の起点となった。',
  },
];
