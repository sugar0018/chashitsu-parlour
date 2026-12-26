import { DualSplitLayout } from '../layout/DualSplitLayout';
import { ActSectionHeader } from '../layout/ActSectionHeader';
import { ScopeNote } from '../layout/ScopeNote';
import { ComparisonSummaryBox } from '../common/ComparisonSummaryBox';
import { MachiyaBoundarySvg } from './MachiyaBoundarySvg';
import { ParlourStageSvg } from './ParlourStageSvg';
import { LightingComparison } from './LightingComparison';
import { TeshokuQuiz } from './TeshokuQuiz';

export function Act1SpaceSection() {
  return (
    <section
      id="act1"
      className="exhibition-section w-full bg-white"
      aria-labelledby="act1-heading"
    >
      <ActSectionHeader
        headingId="act1-heading"
        chapterCode="ACT 01"
        badge="Act 1｜空間"
        title={
          <>
            <span className="inline-block">光を絞る茶室と、</span>
            <span className="inline-block">光を取り込むパーラー</span>
          </>
        }
        lead="狭い街中の家で、どうやって「お客さまを迎える場所」を作ったのでしょうか。入口の工夫と光の使い方を日本とイギリスで比べてみましょう。"
        scopeNote={
          <ScopeNote
            jpScope="天明大火前の不審菴・町屋敷図・『山上宗二記』・『不白筆記』。"
            ukScope="18世紀前半〜中葉の3〜6室の中流住宅と鏡の統計データ。"
            sourceCaveat="図面や作法書の理想と、毎日の暮らしには少し差があることも念頭に置きます。"
          />
        }
      />

      <DualSplitLayout
        jpLabel="日本"
        ukLabel="イギリス"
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
      />

      <LightingComparison />
      <TeshokuQuiz />

      <ComparisonSummaryBox
        badge="Act 1 比較まとめ"
        headline={
          <>
            <span className="inline-block">同じ「狭い都市の家」で、</span>
            <span className="inline-block">切り替える方法と光の向きが</span>
            <span className="inline-block">分かれます</span>
          </>
        }
        commonBody="18世紀の三都の町屋敷も、ロンドンや地方都市の3〜6部屋の住宅も、専用の広い迎賓室を持てない点は共通していました。どちらも限られた住まいの中で、日常の暮らしや商売からいったん離れ、お客さまを気持ちよく迎える「特別な場」を工夫して切り出していました。"
        jpTitle="日本｜音と光を絞って切り替える「複合空間」"
        jpBody="表通りから露地・中潜り・にじり口へと少しずつ通り抜けることで、外の喧騒や視線を段階的に遮りました。しかも小間の奥には書院や広間（七事式用）がつながっており、隠遁ではなく大人の社交を受け止める場でした。昼は北向きの下地窓と障子で光を柔らかくし、夜咄では手燭の置き場まで決めて陰影を整えていました。"
        ukTitle="イギリス｜家具を動かし光を増やす「表舞台」"
        ukBody="部屋そのものを分けるのではなく、可動式のティーテーブルを壁際から中央へ引き出すだけで、暖炉中心の居間をティータイムの表舞台へ切り替えました。大きなガラス窓や壁面鏡の反射、さらに白磁と銀器のつやを使って室内を明るく保ち、夜は燭台付き鏡と保温ランプで清潔感と華やかさを見せていました。"
        nextBridge="では、こうした対照的な空間の中に置かれた「お茶の道具」そのものは、どう作られ、どう価値が決められていたのでしょう。"
        nextSectionId="act2"
        nextSectionLabel="Act 2【装置】へ"
      />
    </section>
  );
}
