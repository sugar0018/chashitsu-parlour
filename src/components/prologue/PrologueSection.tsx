import { useState } from 'react';
import { ArrowDown } from 'lucide-react';
import { ScopeNote } from '../layout/ScopeNote';
import { PrologueFlipCards } from './PrologueFlipCards';
import { ChronologyTimeline } from './ChronologyTimeline';

export function PrologueSection() {
  const [isFlipped, setIsFlipped] = useState(false);

  const handleToggleFlip = () => {
    setIsFlipped((prev) => !prev);
  };

  const scrollToAct1 = () => {
    document.getElementById('act1')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="prologue"
      className="exhibition-section w-full bg-white"
      style={{ paddingTop: 'var(--progress-bar-height)' }}
      aria-labelledby="prologue-heading"
    >
      {/* ヒーロー導入帯：白ベースに左＝ほのかな抹茶、右＝ほのかなF&M青 */}
      <div className="relative overflow-hidden bg-white border-b border-[#DFD3C6]">
        <div
          className="absolute inset-0 hidden lg:grid grid-cols-2 pointer-events-none"
          aria-hidden="true"
        >
          <div className="bg-gradient-to-br from-[#EEF5EB] via-[#F6F9F4] to-[#FFFFFF]" />
          <div className="bg-gradient-to-bl from-[#E3F3F5] via-[#F2F9FA] to-[#FFFFFF]" />
        </div>

        <div className="relative max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 py-12 sm:py-16">
          <div className="max-w-3xl mx-auto text-center rounded-2xl px-6 py-8 sm:px-10 sm:py-10 bg-white/95 border border-[#DFD3C6] shadow-[0_16px_48px_rgba(110,75,58,0.08)]">
            <p className="text-xs font-semibold tracking-[0.16em] text-[#6E4B3A] mb-2">
              Prologue｜はじまりに
            </p>
            <h1
              id="prologue-heading"
              className="font-heading-uk text-3xl sm:text-5xl font-semibold tracking-wide text-[#2B211B] leading-[1.15] mb-2"
            >
              Chashitsu &amp; Parlour
            </h1>
            <p className="font-heading-jp text-lg sm:text-2xl text-[#6E4B3A] tracking-[0.06em] mb-4">
              光と影の18世紀喫茶空間
            </p>
            <p className="text-sm sm:text-[15px] leading-[1.85] text-[#4A3E36] max-w-2xl mx-auto mb-5">
              18世紀の京都・大坂・江戸と、ロンドンをはじめとするイギリスの街で、
              お茶は「人との信頼やマナーを育てる場」になりました。
              よく聞く「精神の日本 vs 物質のイギリス」というイメージを、同時代の暮らしから見直してみましょう。
            </p>

            <div className="text-left max-w-xl mx-auto">
              <ScopeNote
                jpScope="17世紀末〜18世紀末の三都（京・大坂・江戸）の町人たち。"
                ukScope="18世紀前半〜中葉の中流階層（統計は1675–1725年）。"
                sourceCaveat="日本は茶書や記録、イギリスは遺産目録や絵画など史料のタイプが違う点に気をつけて比べます。"
              />
            </div>
          </div>
        </div>
      </div>

      {/* 通説の反転 3Dフリップカード */}
      <PrologueFlipCards isFlipped={isFlipped} onToggleFlip={handleToggleFlip} />

      {/* 時代ズレを示すミニタイムライン */}
      <ChronologyTimeline isFlipped={isFlipped} />

      {/* 中心的な問いと Act 1 への導線 */}
      <div className="bg-[#FAF8F5] text-[#2B211B] border-t border-[#DFD3C6] px-4 sm:px-8 py-12 sm:py-14">
        <div className="max-w-3xl mx-auto text-center space-y-6">
          <p className="text-xs font-semibold tracking-[0.18em] text-[#8C624C]">
            この展示で考える問い
          </p>
          <blockquote className="font-heading-jp jp-heading-wrap text-lg sm:text-2xl leading-[1.7] text-[#2B211B] font-medium">
            <span className="inline-block">同じようにマナーや信頼を</span>
            <span className="inline-block">支えていたのに、</span>
            <span className="inline-block">なぜ日本は</span>
            <span className="text-[#334E30] font-semibold inline-block">陰影の茶室と家元</span>
            <span className="inline-block">へ、イギリスは</span>
            <span className="text-[#14525B] font-semibold inline-block">明るいパーラーと家庭の協力</span>
            <span className="inline-block">へと分かれたのでしょう？</span>
          </blockquote>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              type="button"
              onClick={scrollToAct1}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#6E4B3A] text-white text-sm font-medium hover:bg-[#593B2D] transition-colors shadow-sm"
            >
              <span>Act 1【空間】から見る</span>
              <ArrowDown className="w-4 h-4" aria-hidden="true" />
            </button>
            <a
              href="#act3"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('act3')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white border border-[#DFD3C6] text-[#6E4B3A] text-sm font-medium hover:bg-[#F5F0E8] transition-colors"
            >
              <span>先にデータ（Act 3）を見る</span>
              <ArrowDown className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
