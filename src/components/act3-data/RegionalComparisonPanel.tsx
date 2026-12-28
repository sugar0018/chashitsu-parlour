import { MapPin } from 'lucide-react';
import { REGIONAL_MICRO_CASES } from '../../data/weatherillStats';
import { PRIMARY_QUOTES } from '../../data/exhibition';
import { PrimaryQuoteCard } from '../common/PrimaryQuoteCard';

export function RegionalComparisonPanel() {
  const shigetsushuQuote = PRIMARY_QUOTES.find((q) => q.id === 'shigetsushu-print');

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
      <div className="lg:col-span-7 flex flex-col gap-3.5">
        <div>
          <h3 className="font-heading-jp jp-heading-wrap text-lg sm:text-xl font-semibold text-[#2B211B]">
            3. 1725年以降の地方都市における個別遺産目録事例（1724–1754年）
          </h3>
          <p className="text-sm text-[#4A3E36] mt-1 leading-relaxed">
            Weatherill統計の対象期以降も、地方都市の寡婦や小規模職人世帯へ茶卓・茶箱・銀茶器が浸透していたことが確認されます（Caddick 2010/2013）。
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 flex-1">
          {REGIONAL_MICRO_CASES.map((micro) => (
            <article
              key={`${micro.year}-${micro.person}`}
              className="rounded-xl bg-white border border-[#B2D8DC] p-4 sm:p-5 shadow-xs flex flex-col justify-between gap-2.5"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#1E6F7A] text-white text-xs font-semibold tabular-nums">
                    {micro.year}年
                  </span>
                  {micro.estateValue && (
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#F5F0E8] text-[#6E4B3A] border border-[#DFD3C6] text-xs font-semibold tabular-nums">
                      遺産評価額 {micro.estateValue}
                    </span>
                  )}
                </div>

                <h4 className="font-heading-jp text-base font-semibold text-[#2B211B] leading-snug">
                  {micro.person}
                </h4>
                <p className="text-xs text-[#5E5148] mt-1 flex items-center gap-1 flex-wrap">
                  <span>{micro.occupation}</span>
                  <span aria-hidden="true">／</span>
                  <span className="inline-flex items-center gap-0.5">
                    <MapPin className="w-3 h-3 text-[#6E4B3A]" aria-hidden="true" />
                    {micro.location}
                  </span>
                </p>

                <ul className="flex flex-wrap gap-1.5 mt-3" aria-label="記録された主な茶器・家具">
                  {micro.items.map((item) => (
                    <li
                      key={item}
                      className="text-xs px-2 py-0.5 rounded bg-[#F2F9FA] border border-[#B2D8DC] text-[#14525B]"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <p className="text-sm leading-[1.75] text-[#4A3E36] pt-2.5 border-t border-[#E2F2F4]">
                {micro.significance}
              </p>
            </article>
          ))}
        </div>
      </div>

      {/* 日本側対比：淡抹茶白の明るいカード */}
      <aside className="lg:col-span-5 rounded-xl bg-[#F4F8F2] border border-[#C2D6BC] p-5 sm:p-6 shadow-xs flex flex-col justify-between gap-4">
        <div className="space-y-3">
          <p className="text-xs font-semibold text-[#334E30] flex items-center gap-2">
            <span className="h-px w-5 bg-[#4A6B46]" aria-hidden="true" />
            <span>日本側との構造比較</span>
          </p>
          <h3 className="font-heading-jp jp-heading-wrap text-lg sm:text-xl font-semibold text-[#2B211B] leading-snug">
            三都の町人層による茶の湯の主体的再編
          </h3>
          <ul className="space-y-2.5 text-sm leading-[1.75] text-[#2B211B]">
            <li className="rounded-lg bg-white border border-[#C2D6BC] p-3.5">
              <strong className="text-[#334E30]">商業出版による知識流通：</strong>
              名物記・茶書・女訓書が刊行され、武家以外の上層・中層町人や女性にも作法知識が開かれました。
            </li>
            <li className="rounded-lg bg-white border border-[#C2D6BC] p-3.5">
              <strong className="text-[#334E30]">家産と信用の管理：</strong>
              豪商は道具帳を編纂し、町役・暖簾の格式と信用を支える文化的資本として茶の湯を運用しました。
            </li>
            <li className="rounded-lg bg-white border border-[#C2D6BC] p-3.5">
              <strong className="text-[#334E30]">媒介構造の分岐：</strong>
              新聞と小売市場に分散したイギリスに対し、日本では既存の師承系譜を核とする家元制が市場を媒介しました。
            </li>
          </ul>
        </div>

        {shigetsushuQuote && <PrimaryQuoteCard quote={shigetsushuQuote} theme="jp" />}
      </aside>
    </div>
  );
}
