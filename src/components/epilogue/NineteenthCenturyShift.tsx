import { ArrowUp } from 'lucide-react';
import { NINETEENTH_CENTURY_SHIFT } from '../../data/exhibition';

export function NineteenthCenturyShift() {
  const jpShifts = NINETEENTH_CENTURY_SHIFT.filter((item) => item.region === 'jp');
  const ukShifts = NINETEENTH_CENTURY_SHIFT.filter((item) => item.region === 'uk');

  const scrollToPrologue = () => {
    document.getElementById('prologue')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="bg-[#FAF8F5] text-[#2B211B] border-t border-[#DFD3C6] py-12 sm:py-14 px-4 sm:px-8">
      <div className="max-w-[1320px] mx-auto space-y-8">
        <header className="text-center max-w-2xl mx-auto space-y-2">
          <h3 className="font-heading-jp jp-heading-wrap text-2xl sm:text-3xl font-semibold text-[#2B211B]">
            19世紀の変化：今のイメージができた頃
          </h3>
          <p className="text-xs sm:text-sm leading-relaxed text-[#5E5148]">
            冒頭で見た「精神の日本 vs 物質のイギリス」という対比は、実は19世紀〜20世紀初頭に固まったものでした。
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <div className="rounded-xl bg-[#F4F8F2] border border-[#C2D6BC] p-5 sm:p-6 space-y-4">
            <div className="flex items-center gap-2 pb-2 border-b border-[#C2D6BC]">
              <span className="h-2.5 w-2.5 rounded-full bg-[#4A6B46]" aria-hidden="true" />
              <h4 className="font-heading-jp text-base sm:text-lg font-semibold text-[#334E30]">
                日本｜伝統と精神の象徴へ
              </h4>
            </div>
            <div className="space-y-3.5">
              {jpShifts.map((item) => (
                <article key={item.period} className="pl-4 border-l-2 border-[#4A6B46] space-y-1">
                  <p className="text-[11px] font-bold text-[#334E30]">{item.period}</p>
                  <h5 className="font-heading-jp text-base font-semibold text-[#2B211B]">{item.title}</h5>
                  <p className="text-xs leading-[1.75] text-[#4A3E36]">{item.detail}</p>
                </article>
              ))}
            </div>
          </div>

          <div className="rounded-xl bg-[#F2F9FA] border border-[#B2D8DC] p-5 sm:p-6 space-y-4">
            <div className="flex items-center gap-2 pb-2 border-b border-[#B2D8DC]">
              <span className="h-2.5 w-2.5 rounded-full bg-[#1E6F7A]" aria-hidden="true" />
              <h4 className="font-heading-jp text-base sm:text-lg font-semibold text-[#14525B]">
                イギリス｜帝国と国民的な飲み物へ
              </h4>
            </div>
            <div className="space-y-3.5">
              {ukShifts.map((item) => (
                <article key={item.period} className="pl-4 border-l-2 border-[#1E6F7A] space-y-1">
                  <p className="text-[11px] font-bold text-[#14525B]">{item.period}</p>
                  <h5 className="font-heading-jp text-base font-semibold text-[#2B211B]">{item.title}</h5>
                  <p className="text-xs leading-[1.75] text-[#4A3E36]">{item.detail}</p>
                </article>
              ))}
            </div>
          </div>
        </div>

        <div className="rounded-2xl bg-white border border-[#DFD3C6] p-6 sm:p-8 text-center max-w-3xl mx-auto space-y-4 shadow-xs">
          <p className="font-heading-jp text-base sm:text-xl leading-[1.75] text-[#2B211B]">
            18世紀の茶室とパーラーは、正反対の文化ではありませんでした。
            どちらも街の暮らしの中で、
            <span className="text-[#6E4B3A] font-semibold">マナーや信頼を確かめ合う大切な時間</span>
            を作っていました。
          </p>
          <button
            type="button"
            onClick={scrollToPrologue}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#6E4B3A] text-white hover:bg-[#593B2D] text-xs sm:text-sm font-medium transition-colors"
          >
            <ArrowUp className="w-4 h-4" aria-hidden="true" />
            <span>Prologue（最初のページ）へ戻る</span>
          </button>
        </div>
      </div>
    </div>
  );
}
