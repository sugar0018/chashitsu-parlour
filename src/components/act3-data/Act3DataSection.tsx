import { ArrowDown } from 'lucide-react';
import {
  OWNERSHIP_TREND_DATA,
  WEATHERILL_SUPPLEMENTAL_FACTS,
} from '../../data/weatherillStats';
import { ActSectionHeader } from '../layout/ActSectionHeader';
import { ScopeNote } from '../layout/ScopeNote';
import { ComparisonSummaryBox } from '../common/ComparisonSummaryBox';
import { OwnershipTrendChart } from './OwnershipTrendChart';
import { ReversalBubbleChart } from './ReversalBubbleChart';
import { RegionalComparisonPanel } from './RegionalComparisonPanel';

export function Act3DataSection() {
  const latestTrend = OWNERSHIP_TREND_DATA[OWNERSHIP_TREND_DATA.length - 1];
  const {
    ruralAverageHotDrinks1725,
    londonMirrorRateOverall,
    exciseTeaDealers1736,
    domesticEarthenwareGrowth,
  } = WEATHERILL_SUPPLEMENTAL_FACTS;

  const kpis = [
    {
      label: 'ロンドン vs 農村（1725年）',
      value: `${latestTrend.londonHotDrinks}% vs ${ruralAverageHotDrinks1725}%`,
      sub: '茶器を持っている割合の差',
      accent: 'text-[#1E6F7A]',
    },
    {
      label: 'ロンドンの鏡の普及率',
      value: `${londonMirrorRateOverall}%`,
      sub: '光や身だしなみへの高い関心',
      accent: 'text-[#6E4B3A]',
    },
    {
      label: '茶葉のお店の多さ（1736年）',
      value: `1 : ${exciseTeaDealers1736.londonRatioPerPerson}`,
      sub: `ロンドン ${exciseTeaDealers1736.londonCount.toLocaleString()}軒（地方は1:${exciseTeaDealers1736.sevenRegionsRatioPerPerson.toLocaleString()}）`,
      accent: 'text-[#8C624C]',
    },
    {
      label: '国内の陶器の普及',
      value: `${domesticEarthenwareGrowth.rateStart}% → ${domesticEarthenwareGrowth.rateEnd}%`,
      sub: `${domesticEarthenwareGrowth.yearStart}–${domesticEarthenwareGrowth.yearEnd}年`,
      accent: 'text-[#4A6B46]',
    },
  ];

  return (
    <section
      id="act3"
      className="exhibition-section w-full bg-[#FAF8F5] text-[#2B211B]"
      aria-labelledby="act3-heading"
    >
      <ActSectionHeader
        headingId="act3-heading"
        chapterCode="ACT 03"
        badge="Act 3｜データ"
        title={
          <>
            <span className="inline-block">実は、お金持ちの真似だけでは</span>
            <span className="inline-block">なかった</span>
          </>
        }
        lead="イギリスの遺産目録（亡くなった時の持ち物リスト）を見ると、茶器を持っていたのは大資産家だけではありませんでした。仕事でお客さんを迎える街の人たちが、自分の必要に合わせて取り入れていた様子をデータで確認できます。"
        scopeNote={
          <ScopeNote
            ukScope="1675–1725年の遺産目録データ（全体2,902件）と、1724–1754年の地方都市の個別記録。"
            jpScope="日本には同じ形式の全国統計がないため、街の町人たちの動きと構造で比べます。"
            sourceCaveat="目録に載らない品や貧しい世帯の欠落もあるため、数字と個別事例をあわせて見ます。"
          />
        }
      />

      <div className="max-w-[1320px] mx-auto px-4 sm:px-8 pt-10 pb-10 space-y-8 sm:space-y-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {kpis.map((kpi) => (
            <div
              key={kpi.label}
              className="rounded-xl bg-white border border-[#DFD3C6] p-4 shadow-xs"
            >
              <p className="text-[11px] font-medium text-[#5E5148] mb-1">{kpi.label}</p>
              <p className={`font-heading-uk text-2xl font-bold tabular-nums leading-tight ${kpi.accent}`}>
                {kpi.value}
              </p>
              <p className="text-[11px] text-[#5E5148] mt-1">{kpi.sub}</p>
            </div>
          ))}
        </div>

        <OwnershipTrendChart />
        <ReversalBubbleChart />
        <RegionalComparisonPanel />
      </div>

      <ComparisonSummaryBox
        badge="Act 3 比較まとめ"
        headline={
          <>
            <span className="inline-block">お茶を広めたのは上流階級の模倣ではなく、</span>
            <span className="inline-block">街で働く人たちの実践でした</span>
          </>
        }
        commonBody="「上流階級が流行らせたものを、庶民がただ真似して広がった」という説明だけでは、18世紀の普及はうまく説明できません。日英とも、商売や人づきあいで信用が求められる都市の暮らしの中で、自分たちに必要な道具や作法を選び取って広めたことが見えてきます。"
        jpTitle="日本｜出版と道具帳で主体的に組み替えた町人たち"
        jpBody="日本にはイギリスと同じ形の全国統計はありませんが、三都の町人が武家の作法をそのままコピーしていたわけではありません。名物記や価格表の本が市販され、豪商は道具帳をつけて資産と格式を管理し、さらに家元や七事式を通じて、町人どうしの交流に合う形へ主体的に作り変えていきました。"
        ukTitle="イギリス｜資産額より「都市での仕事」がカギだった"
        ukBody="遺産目録を見ると、資産が農村ジェントリ（£320）よりずっと少ない小売店主（£124・11%）、仕立屋（£56・13%）、宿屋・飲食店主（£151・17%）、流通・商業層（£162・10%）のほうが、茶器所有率でジェントリ（7%）を上回っていました。資産額がほぼ同じヨーマン（£165・1%）との差は決定的で、さらに1754年には遺産£17余りの手袋職人まで茶卓と茶箱を持っていたことがわかります。"
        nextBridge="では、こうした茶室やティーテーブルの日常を、具体的に「どんな人たち」がどんなルールと役割で支えていたのでしょう。"
        nextSectionId="act4"
        nextSectionLabel="Act 4【人間】へ"
      />

      <div className="max-w-[1320px] mx-auto px-4 sm:px-8 py-4 flex flex-wrap items-center justify-between gap-2 text-xs text-[#5E5148]">
        <span>出典：ウェザリル（1988）遺産目録統計・キャディック（2010/2013）地方事例</span>
        <a
          href="#epilogue"
          onClick={(e) => {
            e.preventDefault();
            document.getElementById('epilogue')?.scrollIntoView({ behavior: 'smooth' });
          }}
          className="inline-flex items-center gap-1 text-[#6E4B3A] font-semibold hover:underline underline-offset-2"
        >
          <span>詳しい文献リストは Epilogue へ</span>
          <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
