import { ArrowDown } from 'lucide-react';
import {
  OWNERSHIP_TREND_DATA,
  WEATHERILL_SUPPLEMENTAL_FACTS,
} from '../../data/weatherillStats';
import { ScopeNote } from '../layout/ScopeNote';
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
      className="exhibition-section w-full bg-[#FAF8F5] text-[#2B211B] border-y border-[#DFD3C6] py-12 sm:py-16 px-4 sm:px-8"
      aria-labelledby="act3-heading"
    >
      <div className="max-w-[1320px] mx-auto space-y-8 sm:space-y-10">
        <header className="space-y-3">
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#6E4B3A] text-white text-[11px] font-semibold">
            Act 3｜データ
          </span>

          <h2
            id="act3-heading"
            className="font-heading-jp text-2xl sm:text-3xl font-semibold text-[#2B211B] leading-tight"
          >
            実は、お金持ちの真似だけではなかった
          </h2>

          <p className="text-sm leading-[1.8] text-[#4A3E36] max-w-2xl">
            イギリスの遺産目録（亡くなった時の持ち物リスト）を見ると、茶器を持っていたのは大資産家だけではありませんでした。
            仕事でお客さんを迎える街の人たちが、自分の必要に合わせて取り入れていた様子をデータで確認できます。
          </p>

          <div className="max-w-2xl pt-1">
            <ScopeNote
              ukScope="1675–1725年の遺産目録データ（全体2,902件）と、1724–1754年の地方都市の個別記録。"
              jpScope="日本には同じ形式の全国統計がないため、街の町人たちの動きと構造で比べます。"
              sourceCaveat="目録に載らない品や貧しい世帯の欠落もあるため、数字と個別事例をあわせて見ます。"
            />
          </div>
        </header>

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

        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#5E5148] pt-2 border-t border-[#DFD3C6]">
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
      </div>
    </section>
  );
}
