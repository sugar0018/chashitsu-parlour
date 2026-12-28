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
      label: 'ロンドン vs 農村平均（1725年）',
      value: `${latestTrend.londonHotDrinks}% vs ${ruralAverageHotDrinks1725}%`,
      sub: '温かい飲料器具の遺産目録記載率',
      accent: 'text-[#1E6F7A]',
    },
    {
      label: 'ロンドンの鏡所有率（通期）',
      value: `${londonMirrorRateOverall}%`,
      sub: '採光・身だしなみ・室内可視化の浸透',
      accent: 'text-[#6E4B3A]',
    },
    {
      label: '茶葉取扱店の密度（1736年物品税）',
      value: `1 : ${exciseTeaDealers1736.londonRatioPerPerson}`,
      sub: `ロンドン ${exciseTeaDealers1736.londonCount.toLocaleString()}軒（地方7地域は 1:${exciseTeaDealers1736.sevenRegionsRatioPerPerson.toLocaleString()}）`,
      accent: 'text-[#8C624C]',
    },
    {
      label: '国産陶器の記載率推移',
      value: `${domesticEarthenwareGrowth.rateStart}% → ${domesticEarthenwareGrowth.rateEnd}%`,
      sub: `${domesticEarthenwareGrowth.yearStart}–${domesticEarthenwareGrowth.yearEnd}年（主標本2,902件）`,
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
            <span className="inline-block">遺産目録が覆す「上層模倣論」：</span>
            <span className="inline-block">都市商業層の主体的受容</span>
          </>
        }
        lead="17世紀末〜18世紀前半イングランドの遺産目録（probate inventories）を分析すると、茶器の早期受容を牽引したのは農村の大地主層ではなく、都市で顧客・取引先を迎える商業・職人層であったことが定量的に確認できます。"
        scopeNote={
          <ScopeNote
            ukScope="Lorna Weatherill (1988) 遺産目録統計（1675–1725年・主標本2,902件／ロンドン367件／富裕商人300件）および Barbara Caddick (2010/2013) の地方都市個別事例（1724–1754年）。"
            jpScope="近世日本には同一形式の全国横断統計が存在しないため、出版文化・道具帳・家元制の構造的対応として比較します。"
            sourceCaveat="遺産目録の評価額は原則として動産（家財・在庫・債権）のみであり、土地・不動産を含まない点に留意が必要です（農村ジェントリ・ヨーマンの総資産は過小評価されます）。また貧困層や記載漏れ、個別職種の小標本（仕立屋n=32等）による振れ幅も踏まえ、1725年以降の個別事例で補完します。"
          />
        }
      />

      <div className="max-w-[1320px] mx-auto px-4 sm:px-8 pt-10 pb-10 space-y-8 sm:space-y-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {kpis.map((kpi) => (
            <div
              key={kpi.label}
              className="rounded-xl bg-white border border-[#DFD3C6] p-4 sm:p-5 shadow-xs"
            >
              <p className="text-xs font-medium text-[#5E5148] mb-1">{kpi.label}</p>
              <p className={`font-heading-uk text-2xl sm:text-[26px] font-bold tabular-nums leading-tight ${kpi.accent}`}>
                {kpi.value}
              </p>
              <p className="text-xs text-[#5E5148] mt-1.5 leading-snug">{kpi.sub}</p>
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
            <span className="inline-block">茶の普及は上流階級の単なる模倣ではなく、</span>
            <span className="inline-block">都市の実務と信用秩序に根ざした主体的な選択だった</span>
          </>
        }
        commonBody="「上流階級の流行が下層へそのまま滴り落ちた（上層模倣論／滴下モデル）」という図式だけでは、18世紀の受容構造は説明できません。日英とも、商取引や地域社会の信用（クレジット／暖簾）が問われる都市生活のなかで、当事者が実務と社交に適した器物・作法を主体的に選び取り再編していました。"
        jpTitle="日本｜出版と道具帳による町人層の主体的再編"
        jpBody="日本にはイギリスと同形式の全国統計はありませんが、三都の町人層は武家茶の湯をそのまま模倣したわけではありません。名物記や価格表の商業出版、豪商による道具帳（鴻池家348種など）の資産・格式管理、家元制と七事式を通じた同輩交際への組み替えによって、都市町人の生活世界に適した文化へ再編しました。"
        ukTitle="イギリス｜動産規模以上に「都市の職業環境」が決定要因だった"
        ukBody="Weatherill (1988) の遺産目録統計では、動産評価額平均が農村ジェントリ（£320、土地除く）を大きく下回る小売店主（£124・11%）、仕立屋（£56・13%、n=32）、宿屋・飲食店主（£151・17%）、流通・商業層（£162・10%）が、茶器所有率でジェントリ（7%）を上回りました。ほぼ同額の動産を持つ農村ヨーマン（£165・1%）との乖離は決定的であり、さらに1754年には遺産£17余りの手袋職人世帯にも茶卓・茶箱が浸透していました。"
        nextBridge="では、こうした茶室やパーラーの日常的実践は、いかなる社会関係・規範・ジェンダー分業によって支えられていたのでしょうか。"
        nextSectionId="act4"
        nextSectionLabel="Act 4【人間】へ"
      />

      <div className="max-w-[1320px] mx-auto px-4 sm:px-8 py-4 flex flex-wrap items-center justify-between gap-2 text-xs text-[#5E5148]">
        <span>出典：Lorna Weatherill (1988) Tables 2.1, 2.2, 3.1, 3.3, 8.2, 8.4／Barbara Caddick (2010/2013)</span>
        <a
          href="#epilogue"
          onClick={(e) => {
            e.preventDefault();
            document.getElementById('epilogue')?.scrollIntoView({ behavior: 'smooth' });
          }}
          className="inline-flex items-center gap-1 text-[#6E4B3A] font-semibold hover:underline underline-offset-2"
        >
          <span>書誌詳細（Epilogue 史料アーカイブ）へ</span>
          <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
