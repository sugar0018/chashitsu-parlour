import { RotateCcw, Sparkles } from 'lucide-react';
import { PROLOGUE_FLIP_CARDS } from '../../data/exhibition';
import { DualSplitLayout } from '../layout/DualSplitLayout';

interface PrologueFlipCardsProps {
  isFlipped: boolean;
  onToggleFlip: () => void;
}

interface FlipCardProps {
  side: 'jp' | 'uk';
  isFlipped: boolean;
  onToggleFlip: () => void;
  frontSubtitle: string;
  frontTitle: string;
  frontBody: string;
  backSubtitle: string;
  backTitle: string;
  backBody: string;
}

function PerspectiveFlipCard({
  side,
  isFlipped,
  onToggleFlip,
  frontSubtitle,
  frontTitle,
  frontBody,
  backSubtitle,
  backTitle,
  backBody,
}: FlipCardProps) {
  const isJp = side === 'jp';

  const frontClasses = isJp
    ? 'bg-white border-[#C2D6BC] text-[#2B211B] shadow-[0_12px_28px_rgba(74,107,70,0.08)]'
    : 'bg-white border-[#B2D8DC] text-[#2B211B] shadow-[0_12px_28px_rgba(30,111,122,0.08)]';

  const backClasses = isJp
    ? 'bg-[#EAF2E7] border-[#4A6B46] text-[#2B211B] shadow-[0_16px_34px_rgba(74,107,70,0.14)]'
    : 'bg-[#E3F3F5] border-[#1E6F7A] text-[#2B211B] shadow-[0_16px_34px_rgba(30,111,122,0.14)]';

  const frontBadge = isJp
    ? 'bg-[#F4F8F2] text-[#334E30] border-[#C2D6BC]'
    : 'bg-[#F2F9FA] text-[#14525B] border-[#B2D8DC]';

  const backBadge = isJp
    ? 'bg-[#4A6B46] text-white border-[#4A6B46]'
    : 'bg-[#1E6F7A] text-white border-[#1E6F7A]';

  const accentText = isJp ? 'text-[#334E30]' : 'text-[#14525B]';
  const headingFont = isJp ? 'font-heading-jp' : 'font-heading-uk';

  return (
    <div className="flip-scene w-full max-w-[500px] mx-auto">
      <button
        type="button"
        onClick={onToggleFlip}
        aria-pressed={isFlipped}
        aria-label={`${isJp ? '日本' : 'イギリス'}のカード: ${
          isFlipped ? backTitle : frontTitle
        }。クリックで反転`}
        className="block w-full text-left rounded-xl"
      >
        <div
          className={`flip-card-inner min-h-[270px] sm:min-h-[290px] ${
            isFlipped ? 'is-flipped' : ''
          }`}
        >
          {/* 表面：よくあるイメージ */}
          <div
            className={`flip-face absolute inset-0 rounded-xl border p-6 sm:p-7 flex flex-col justify-between ${frontClasses}`}
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-4">
                <span
                  className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-medium border ${frontBadge}`}
                >
                  {frontSubtitle}
                </span>
                <span className="text-[11px] font-medium text-[#5E5148]">
                  {isJp ? '日本' : 'イギリス'}
                </span>
              </div>

              <h3
                className={`${headingFont} text-xl sm:text-2xl font-semibold leading-snug mb-3 text-[#2B211B]`}
              >
                {frontTitle}
              </h3>

              <p className="text-sm leading-[1.8] text-[#4A3E36]">{frontBody}</p>
            </div>

            <div className="pt-3 mt-4 border-t border-[#ECE4DA] flex items-center justify-between text-xs text-[#5E5148]">
              <span>近代以降に定着した通念</span>
              <span className={`font-semibold underline underline-offset-4 ${accentText}`}>
                18世紀の実態へ反転
              </span>
            </div>
          </div>

          {/* 裏面：18世紀の実際 */}
          <div
            className={`flip-face flip-face-back absolute inset-0 rounded-xl border-2 p-6 sm:p-7 flex flex-col justify-between ${backClasses}`}
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-4">
                <span
                  className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${backBadge}`}
                >
                  {backSubtitle}
                </span>
                <span className={`text-[11px] font-semibold ${accentText}`}>1700–1780s</span>
              </div>

              <h3
                className={`${headingFont} text-xl sm:text-2xl font-semibold leading-snug mb-3 text-[#2B211B]`}
              >
                {backTitle}
              </h3>

              <p className="text-sm leading-[1.85] text-[#2B211B]">{backBody}</p>
            </div>

            <div
              className={`pt-3 mt-4 border-t flex items-center justify-between text-xs font-medium ${
                isJp
                  ? 'border-[#4A6B46]/25 text-[#334E30]'
                  : 'border-[#1E6F7A]/25 text-[#14525B]'
              }`}
            >
              <span>礼節と信用を媒介する都市社交</span>
              <span className="underline underline-offset-4">通念へ戻す</span>
            </div>
          </div>
        </div>
      </button>
    </div>
  );
}

export function PrologueFlipCards({ isFlipped, onToggleFlip }: PrologueFlipCardsProps) {
  return (
    <div className="w-full">
      {/* 反転アクションバー */}
      <div className="bg-[#F5F0E8] border-b border-[#DFD3C6] px-4 py-4 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-5">
        <p className="text-sm text-[#4A3E36] text-center sm:text-left">
          {isFlipped
            ? '18世紀の都市的実態を表示中――日英とも市場経済と礼節規範が交差する社交の場でした。'
            : 'カードを反転させ、通念の背後にある18世紀の都市的実態を比較します。'}
        </p>

        <button
          type="button"
          onClick={onToggleFlip}
          aria-pressed={isFlipped}
          className={[
            'shrink-0 inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-all shadow-sm',
            isFlipped
              ? 'bg-white text-[#6E4B3A] border border-[#6E4B3A] hover:bg-[#FAF8F5]'
              : 'bg-[#6E4B3A] text-white hover:bg-[#593B2D]',
          ].join(' ')}
        >
          {isFlipped ? (
            <>
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              <span>通念の表示へ戻す</span>
            </>
          ) : (
            <>
              <Sparkles className="w-4 h-4" aria-hidden="true" />
              <span>18世紀の都市へ視点を合わせる（1700–1780s）</span>
            </>
          )}
        </button>
      </div>

      <DualSplitLayout
        jpLabel="日本"
        ukLabel="イギリス"
        paneClassName="px-5 py-9 sm:px-8 sm:py-11 lg:px-12"
        jpContent={
          <div className="w-full">
            <p className="max-w-[500px] mx-auto text-xs font-semibold text-[#334E30] mb-3 flex items-center gap-2">
              <span className="h-px w-6 bg-[#4A6B46]" aria-hidden="true" />
              <span>日本｜茶の湯</span>
            </p>
            <PerspectiveFlipCard
              side="jp"
              isFlipped={isFlipped}
              onToggleFlip={onToggleFlip}
              frontSubtitle={PROLOGUE_FLIP_CARDS.jp.frontSubtitle}
              frontTitle={PROLOGUE_FLIP_CARDS.jp.frontTitle}
              frontBody={PROLOGUE_FLIP_CARDS.jp.frontBody}
              backSubtitle={PROLOGUE_FLIP_CARDS.jp.backSubtitle}
              backTitle={PROLOGUE_FLIP_CARDS.jp.backTitle}
              backBody={PROLOGUE_FLIP_CARDS.jp.backBody}
            />
          </div>
        }
        ukContent={
          <div className="w-full">
            <p className="max-w-[500px] mx-auto text-xs font-semibold text-[#14525B] mb-3 flex items-center gap-2">
              <span className="h-px w-6 bg-[#1E6F7A]" aria-hidden="true" />
              <span>イギリス｜ティーテーブル</span>
            </p>
            <PerspectiveFlipCard
              side="uk"
              isFlipped={isFlipped}
              onToggleFlip={onToggleFlip}
              frontSubtitle={PROLOGUE_FLIP_CARDS.uk.frontSubtitle}
              frontTitle={PROLOGUE_FLIP_CARDS.uk.frontTitle}
              frontBody={PROLOGUE_FLIP_CARDS.uk.frontBody}
              backSubtitle={PROLOGUE_FLIP_CARDS.uk.backSubtitle}
              backTitle={PROLOGUE_FLIP_CARDS.uk.backTitle}
              backBody={PROLOGUE_FLIP_CARDS.uk.backBody}
            />
          </div>
        }
      />
    </div>
  );
}
