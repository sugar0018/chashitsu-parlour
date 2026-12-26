import { DualSplitLayout } from '../layout/DualSplitLayout';
import { ScopeNote } from '../layout/ScopeNote';
import { MachiyaBoundarySvg } from './MachiyaBoundarySvg';
import { ParlourStageSvg } from './ParlourStageSvg';
import { LightingComparison } from './LightingComparison';
import { TeshokuQuiz } from './TeshokuQuiz';

export function Act1SpaceSection() {
  return (
    <section
      id="act1"
      className="exhibition-section w-full border-t border-[#DFD3C6] bg-white"
      aria-labelledby="act1-heading"
    >
      <div className="bg-white px-4 sm:px-8 py-9 sm:py-11 border-b border-[#DFD3C6]">
        <div className="max-w-[1320px] mx-auto space-y-3">
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#6E4B3A] text-white text-[11px] font-semibold">
            Act 1｜空間
          </span>
          <h2
            id="act1-heading"
            className="font-heading-jp text-2xl sm:text-3xl font-semibold text-[#2B211B] leading-tight"
          >
            光を絞る茶室と、光を取り込むパーラー
          </h2>
          <p className="text-sm leading-[1.8] text-[#4A3E36] max-w-2xl">
            狭い街中の家で、どうやって「お客さまを迎える場所」を作ったのでしょうか。
            入口の工夫と光の使い方を左右で比べてみましょう。
          </p>
          <div className="max-w-2xl pt-1">
            <ScopeNote
              jpScope="天明大火前の不審菴・町屋敷図・『山上宗二記』・『不白筆記』。"
              ukScope="18世紀前半〜中葉の3〜6室の中流住宅と鏡の統計データ。"
              sourceCaveat="図面や作法書の理想と、毎日の暮らしには少し差があることも念頭に置きます。"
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
          <div className="w-full max-w-[580px] mx-auto">
            <MachiyaBoundarySvg />
          </div>
        }
        ukContent={
          <div className="w-full max-w-[580px] mx-auto">
            <ParlourStageSvg />
          </div>
        }
        summaryContent={
          <div className="max-w-[1100px] mx-auto px-4 sm:px-8 py-4 text-xs sm:text-[13px] leading-relaxed text-[#2B211B]">
            <strong className="text-[#6E4B3A] mr-2">比較のポイント：</strong>
            どちらも狭い都市の住宅の中で、日常と社交の場を分ける工夫がありました。
            日本は<span className="text-[#334E30] font-semibold">露地やにじり口で音を遮って</span>切り替え、
            イギリスは<span className="text-[#14525B] font-semibold">テーブルを中央へ動かして光で照らす</span>ことで同じ部屋をお客さま仕様に変えました。
          </div>
        }
      />

      <LightingComparison />
      <TeshokuQuiz />
    </section>
  );
}
