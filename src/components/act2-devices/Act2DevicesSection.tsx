import { DualSplitLayout } from '../layout/DualSplitLayout';
import { ScopeNote } from '../layout/ScopeNote';
import { RikyuReversalToggle } from './RikyuReversalToggle';
import { HakogakiUnpack } from './HakogakiUnpack';
import { ChippendaleSimulator } from './ChippendaleSimulator';
import { TeaThingsAnatomy } from './TeaThingsAnatomy';

export function Act2DevicesSection() {
  return (
    <section
      id="act2"
      className="exhibition-section w-full border-t border-[#DFD3C6] bg-white"
      aria-labelledby="act2-heading"
    >
      <div className="bg-white px-4 sm:px-8 py-9 sm:py-11 border-b border-[#DFD3C6]">
        <div className="max-w-[1320px] mx-auto space-y-3">
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#6E4B3A] text-white text-[11px] font-semibold">
            Act 2｜装置
          </span>
          <h2
            id="act2-heading"
            className="font-heading-jp text-2xl sm:text-3xl font-semibold text-[#2B211B] leading-tight"
          >
            組み合わせと箱書 vs 揃えの茶器とカタログ
          </h2>
          <p className="text-sm leading-[1.8] text-[#4A3E36] max-w-2xl">
            お茶の道具の価値はどう決められたのでしょう。
            一点ごとの「来歴」を大切にした日本と、「機能的なセット」を広げたイギリスを比べます。
          </p>
          <div className="max-w-2xl pt-1">
            <ScopeNote
              jpScope="『茶話指月集』（1701年）、『古今名物類聚』（1791年）、楽家4代宗入の黒茶碗箱書。"
              ukScope="チッペンデール『紳士と家具師の指針』（1754年）、『スペクテイター』第328号。"
              sourceCaveat="原画や公開図版は外部リンクで案内し、画面では仕組みをわかりやすく図解しています。"
            />
          </div>
        </div>
      </div>

      <DualSplitLayout
        jpLabel="日本"
        ukLabel="イギリス"
        summaryLabel="比較まとめ"
        paneClassName="px-5 py-8 sm:px-8 sm:py-10 lg:px-12"
        jpContent={
          <div className="w-full max-w-[580px] mx-auto space-y-6">
            <RikyuReversalToggle />
            <HakogakiUnpack />
          </div>
        }
        ukContent={
          <div className="w-full max-w-[580px] mx-auto space-y-6">
            <ChippendaleSimulator />
            <TeaThingsAnatomy />
          </div>
        }
        summaryContent={
          <div className="max-w-[1100px] mx-auto px-4 sm:px-8 py-4 text-xs sm:text-[13px] leading-relaxed text-[#2B211B]">
            <strong className="text-[#6E4B3A] mr-2">比較のポイント：</strong>
            どちらの社会でも、お茶は「葉」だけでなく家具や器ごと市場で取引される文化になりました。
            日本は<span className="text-[#334E30] font-semibold">取り合わせと箱書の来歴</span>に、
            イギリスは<span className="text-[#14525B] font-semibold">一式セットの使いやすさと予算別の調整</span>に工夫が表れました。
          </div>
        }
      />
    </section>
  );
}
