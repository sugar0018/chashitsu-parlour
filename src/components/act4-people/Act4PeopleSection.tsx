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
            <span className="inline-block">家元と町人交際の重層秩序 vs </span>
            <span className="inline-block">夫婦と使用人の家庭内分業</span>
          </>
        }
        lead="日英ともに「家」の信用とジェンダー規範が喫茶社交の基盤を支えていました。その一方で、外部の擬制家族的共同体（家元制）を媒介した日本と、家庭内の役割分業を軸にしたイギリスの構造的差異を比較します。"
        scopeNote={
          <ScopeNote
            jpScope="『不白筆記』（18世紀中葉〜後期）、『〈稚児教訓〉女九九乃声』（1787年）、三井家・鴻池家など豪商の家訓・道具帳。"
            ukScope="『スペクテイター』第10号（1711年）、デフォー『完全なイギリス商人』（1726年）、18世紀前半の談話画3作品（1720–1738年頃）。"
            sourceCaveat="談話画は一家の理想的な秩序と品格を可視化する表象メディアであるため、画面外の家事労働の実態は家政史・物質文化研究（Caddick, Vickery 等）で補完します。"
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
                <span className="inline-block">「家」の信用とジェンダー規範を基盤としつつ、</span>
                <span className="inline-block">社交を支える組織編成は対照的に分かれた</span>
              </>
            }
            commonBody="18世紀の日本の商家でもイギリスの中流世帯でも、茶席における評判は商取引上の信用（暖簾・クレジット）と直結していました。また両社会とも、女性が基礎的な礼節作法を習得し、家内の道具管理や歓待の規範を担う役割が重視されていました。"
            jpTitle="日本｜家元の外部権威と町人どうしの水平な同輩交際"
            jpBody="『不白筆記』が示すように、家元は寸法事や七事式を標準化して広める一方、奥義を別書封印・焼却することで相伝権の最終独占（完全相伝の否定）を維持しました。同時に七事式「花月」では折据の無作為抽選で主客を入れ替え、身分を離れた水平な同輩交際を実現しました。商家の主人は現役期に「分限」を守って隠居後に茶の湯を深め、一般女性は流派外の商業女訓書（『女九九乃声』等）を通じて作法を学びました。"
            ukTitle="イギリス｜談話画の家族協働と「不可視化された家事労働」"
            ukBody="ホガースらの談話画は、知的な対話を媒介する家長、茶箱の鍵と茶葉計量を管理する女主人、熱湯の運搬・給仕を担う使用人という家庭内分業を可視化しています。朝の新聞朗読や女主人の「白く滑らかな手」で演出された優雅な表舞台は、1〜2名の女性使用人による石炭煤の清掃、重い湯沸かしの運搬、輸入磁器の湯水洗浄（washing up）という舞台裏の労働に支えられていました。"
            nextBridge="空間・装置・データ・人間の4側面から見出された分岐を、都市社会の構造と受容の歴史的順序から総括します。"
            nextSectionId="epilogue"
            nextSectionLabel="Epilogue【総括と史料】へ"
          />
        }
      />
    </section>
  );
}
