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
            <span className="inline-block">遮断と減光の茶室 vs </span>
            <span className="inline-block">可動と採光のパーラー</span>
          </>
        }
        lead="過密化する近世都市の住居条件のなかで、日常空間から社交の場をいかにして切り出したのか。境界の設えと光環境の制御を日英で比較します。"
        scopeNote={
          <ScopeNote
            jpScope="天明大火前の不審菴露地之図・町屋敷図・『茶道便蒙鈔』（1686年）・『山上宗二記』・『不白筆記』。"
            ukScope="18世紀前半〜中葉の3〜6室規模の中流都市住宅と、Weatherill (1988) における鏡・窓カーテン所有率データ。"
            sourceCaveat="建築図面や茶書の規範的記述と日常の居住実態には一定の隔たりがある点に留意して読み解きます。"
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
            <span className="inline-block">狭小な都市住居から社交の場を切り出す</span>
            <span className="inline-block">「境界設計」と「光の方向」の分岐</span>
          </>
        }
        commonBody="18世紀の三都の町屋敷も、ロンドンや地方都市の3〜6室規模の中流住宅も、専用の大型迎賓室を備えにくい都市住居の制約を共有していました。いずれも限られた居住空間の中で、日常の生活・商務から社交の場を切り分ける空間的装置を発達させました。"
        jpTitle="日本｜音と光を段階的に絞る「複合空間」"
        jpBody="表通りから露地・中潜り・にじり口へと複数の閾を連ねることで、外部の喧騒と視線を段階的に遮断しました。しかも小間の奥には書院や広間（七事式用）が接続しており、隠遁ではなく都市社交を受け止める複合空間でした。昼は北向きの下地窓と障子で直射光を抑え、夜咄では手燭の配置則に至るまで陰影を制御しました。"
        ukTitle="イギリス｜可動家具と反射光で演出する「表舞台」"
        ukBody="室を固定的に分離せず、軽量な可動式ティーテーブルを壁際から中央へ引き出すことで、暖炉中心の居間を来客用の表舞台（Front Stage）へ転換しました。大型の上げ下げ窓と壁面鏡の反射、さらに中国白磁と銀器の光沢を連動させて室内を明るく可視化し、夜間も燭台付き鏡と保温ランプで清潔感と端正さを演出しました。"
        nextBridge="では、こうした対照的な空間に置かれた喫茶の道具は、いかなる市場構造と価値基準によって編制されていたのでしょうか。"
        nextSectionId="act2"
        nextSectionLabel="Act 2【装置】へ"
      />
    </section>
  );
}
