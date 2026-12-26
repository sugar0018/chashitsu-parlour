import { DualSplitLayout } from '../layout/DualSplitLayout';
import { ActSectionHeader } from '../layout/ActSectionHeader';
import { ScopeNote } from '../layout/ScopeNote';
import { ComparisonSummaryBox } from '../common/ComparisonSummaryBox';
import { FuhakuDrawers } from './FuhakuDrawers';
import { OrisueExperience } from './OrisueExperience';
import { BungenAndOnnakuku } from './BungenAndOnnakuku';
import { ConversationPieceAnalyzer } from './ConversationPieceAnalyzer';
import { BackstageXRaySlider } from './BackstageXRaySlider';

export function Act4PeopleSection() {
  return (
    <section
      id="act4"
      className="exhibition-section w-full bg-white"
      aria-labelledby="act4-heading"
    >
      <ActSectionHeader
        headingId="act4-heading"
        chapterCode="ACT 04"
        badge="Act 4｜人間"
        title={
          <>
            <span className="inline-block">家元と町人の交際 vs </span>
            <span className="inline-block">夫婦と使用人の協力</span>
          </>
        }
        lead="どちらも「家の信用」や家族の役割がお茶の場を支えていました。ただ、日本では家元という外部のつながりを、イギリスでは家庭内の分業を軸にしていた点が違います。"
        scopeNote={
          <ScopeNote
            jpScope="『不白筆記』（18世紀中葉〜後期）、『女九九乃声』（1787年）、豪商の家訓。"
            ukScope="『スペクテイター』第10号、デフォー『完全なイギリス商人』、談話画3作品。"
            sourceCaveat="談話画は理想的な家族の姿として描かれているため、裏側の労働は別の記録で補います。"
          />
        }
      />

      <DualSplitLayout
        jpLabel="日本"
        ukLabel="イギリス"
        paneClassName="px-5 py-8 sm:px-8 sm:py-10 lg:px-12"
        jpContent={
          <div className="w-full max-w-[580px] mx-auto space-y-6">
            <FuhakuDrawers />
            <OrisueExperience />
            <BungenAndOnnakuku />
          </div>
        }
        ukContent={
          <div className="w-full max-w-[580px] mx-auto space-y-6">
            <ConversationPieceAnalyzer />
            <BackstageXRaySlider />
          </div>
        }
        summaryContent={
          <ComparisonSummaryBox
            badge="Act 4 比較まとめ"
            headline={
              <>
                <span className="inline-block">「家の信用」を守る気持ちは同じでも、</span>
                <span className="inline-block">役割の分け方が大きく異なります</span>
              </>
            }
            commonBody="18世紀の日本の商家でも、イギリスの中流家庭でも、お茶の席での評判は家族や商売の信用（暖簾やクレジット）に直結していました。そしてどちらの社会でも、女性が基礎的なマナーを身につけ、家の中で礼節や道具の管理を担うことが大切にされていました。"
            jpTitle="日本｜外部の「家元」と町人どうしの水平なつながり"
            jpBody="『不白筆記』に見られるように、家元は寸法や七事式を広く公開する一方で奥義は封印・焼却して権威を守りました。また七事式「花月」では折据のくじ引きで役割を入れ替え、身分を離れた同輩交際を楽しみました。商家の主人は現役中は分限を守って隠居後に茶を深め、一般の女性は流派に入らなくても『女九九乃声』のような市販の本で作法を学びました。"
            ukTitle="イギリス｜家庭内の分業と「見えない裏方の仕事」"
            ukBody="ホガースらの談話画が描くのは、知的な対話を取り持つ家長、茶葉の鍵と計量を預かる女主人、お湯を運ぶ使用人という家庭内の役割分担です。朝の新聞朗読や女主人の「白く滑らかな手」で演出された優雅な表舞台は、実は1〜2人の女性使用人による石炭煤の掃除、重い熱湯運び、磁器の湯水洗いという裏方の仕事に支えられていました。"
            nextBridge="ここまで見てきた空間・道具・データ・人間の違いから、2つの社会全体のかたちを総括してみましょう。"
            nextSectionId="epilogue"
            nextSectionLabel="Epilogue【まとめ】へ"
          />
        }
      />
    </section>
  );
}
