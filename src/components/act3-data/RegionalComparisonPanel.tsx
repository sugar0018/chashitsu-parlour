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
            地方の街で見つかった4つの実例（1724–1754年）
          </h3>
          <p className="text-xs sm:text-[13px] text-[#5E5148] mt-1">
            統計の時期が終わったあとも、地方の職人や未亡人の家に茶卓や茶箱が広がっていました。
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 flex-1">
          {REGIONAL_MICRO_CASES.map((micro) => (
            <article
              key={`${micro.year}-${micro.person}`}
              className="rounded-xl bg-white border border-[#B2D8DC] p-4 shadow-xs flex flex-col justify-between gap-2.5"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-[#1E6F7A] text-white text-[11px] font-semibold tabular-nums">
                    {micro.year}年
                  </span>
                  {micro.estateValue && (
                    <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-[#F5F0E8] text-[#6E4B3A] border border-[#DFD3C6] text-[11px] font-semibold tabular-nums">
                      遺産 {micro.estateValue}
                    </span>
                  )}
                </div>

                <h4 className="font-heading-jp text-base font-semibold text-[#2B211B] leading-snug">
                  {micro.person}
                </h4>
                <p className="text-xs text-[#5E5148] mt-0.5 flex items-center gap-1 flex-wrap">
                  <span>{micro.occupation}</span>
                  <span aria-hidden="true">／</span>
                  <span className="inline-flex items-center gap-0.5">
                    <MapPin className="w-3 h-3 text-[#6E4B3A]" aria-hidden="true" />
                    {micro.location}
                  </span>
                </p>

                <ul className="flex flex-wrap gap-1 mt-2.5" aria-label="記録された主な茶器・家具">
                  {micro.items.map((item) => (
                    <li
                      key={item}
                      className="text-[11px] px-2 py-0.5 rounded bg-[#F2F9FA] border border-[#B2D8DC] text-[#14525B]"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <p className="text-xs leading-relaxed text-[#4A3E36] pt-2 border-t border-[#E2F2F4]">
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
            <span>日本側と並べてみると</span>
          </p>
          <h3 className="font-heading-jp jp-heading-wrap text-lg sm:text-xl font-semibold text-[#2B211B] leading-snug">
            町人たちも自分たちに合わせて茶の湯を作り変えました
          </h3>
          <ul className="space-y-2 text-xs leading-relaxed text-[#2B211B]">
            <li className="rounded-lg bg-white border border-[#C2D6BC] p-3">
              <strong className="text-[#334E30]">本で学べる環境：</strong>
              名物記や作法の本が市販され、町人や女性にも知識が広がりました。
            </li>
            <li className="rounded-lg bg-white border border-[#C2D6BC] p-3">
              <strong className="text-[#334E30]">家の信用づくり：</strong>
              豪商は道具帳をつけ、町役や家の格を保つために茶の湯を活かしました。
            </li>
            <li className="rounded-lg bg-white border border-[#C2D6BC] p-3">
              <strong className="text-[#334E30]">広げ方の違い：</strong>
              新聞と店に広がったイギリスに対し、日本では家元が間に入ってまとまりました。
            </li>
          </ul>
        </div>

        {shigetsushuQuote && <PrimaryQuoteCard quote={shigetsushuQuote} theme="jp" />}
      </aside>
    </div>
  );
}
