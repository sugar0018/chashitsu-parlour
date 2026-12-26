import { DualSplitLayout } from '../layout/DualSplitLayout';
import { ScopeNote } from '../layout/ScopeNote';
import { FuhakuDrawers } from './FuhakuDrawers';
import { OrisueExperience } from './OrisueExperience';
import { BungenAndOnnakuku } from './BungenAndOnnakuku';
import { ConversationPieceAnalyzer } from './ConversationPieceAnalyzer';
import { BackstageXRaySlider } from './BackstageXRaySlider';

export function Act4PeopleSection() {
  return (
    <section
      id="act4"
      className="exhibition-section w-full border-t border-[#DFD3C6] bg-white"
      aria-labelledby="act4-heading"
    >
      <div className="bg-white px-4 sm:px-8 py-9 sm:py-11 border-b border-[#DFD3C6]">
        <div className="max-w-[1320px] mx-auto space-y-3">
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#6E4B3A] text-white text-[11px] font-semibold">
            Act 4｜人間
          </span>
          <h2
            id="act4-heading"
            className="font-heading-jp text-2xl sm:text-3xl font-semibold text-[#2B211B] leading-tight"
          >
            家元と町人の交際 vs 夫婦と使用人の協力
          </h2>
          <p className="text-sm leading-[1.8] text-[#4A3E36] max-w-2xl">
            どちらも「家の信用」や家族の役割がお茶の場を支えていました。
            ただ、日本では家元という外部のつながりを、イギリスでは家庭内の分業を軸にしていた点が違います。
          </p>
          <div className="max-w-2xl pt-1">
            <ScopeNote
              jpScope="『不白筆記』（18世紀中葉〜後期）、『女九九乃声』（1787年）、豪商の家訓。"
              ukScope="『スペクテイター』第10号、デフォー『完全なイギリス商人』、談話画3作品。"
              sourceCaveat="談話画は理想的な家族の姿として描かれているため、裏側の労働は別の記録で補います。"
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
          <div className="max-w-[1100px] mx-auto px-4 sm:px-8 py-4 text-xs sm:text-[13px] leading-relaxed text-[#2B211B]">
            <strong className="text-[#6E4B3A] mr-2">比較のポイント：</strong>
            どちらの社会でも、お茶の席の評判は「家の信用」に直結していました。
            日本は<span className="text-[#334E30] font-semibold">家元と七事式で町人どうしがつながり</span>、
            イギリスは<span className="text-[#14525B] font-semibold">夫婦のおもてなしを使用人の裏方仕事が支える</span>形が整いました。
          </div>
        }
      />
    </section>
  );
}
