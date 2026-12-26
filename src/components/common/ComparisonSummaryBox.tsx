import type { ReactNode } from 'react';
import { ArrowDown, Scale } from 'lucide-react';

interface ComparisonSummaryBoxProps {
  badge: string;
  headline: ReactNode;
  commonTitle?: string;
  commonBody: string;
  jpTitle: string;
  jpBody: string;
  ukTitle: string;
  ukBody: string;
  nextBridge?: string;
  nextSectionId?: string;
  nextSectionLabel?: string;
}

export function ComparisonSummaryBox({
  badge,
  headline,
  commonTitle = '共通する土台',
  commonBody,
  jpTitle,
  jpBody,
  ukTitle,
  ukBody,
  nextBridge,
  nextSectionId,
  nextSectionLabel,
}: ComparisonSummaryBoxProps) {
  return (
    <div className="w-full bg-[#F5F0E8] border-y border-[#DFD3C6] py-9 sm:py-11 px-4 sm:px-8">
      <div className="max-w-[1120px] mx-auto rounded-2xl bg-white border border-[#DFD3C6] shadow-[0_10px_28px_rgba(110,75,58,0.07)] overflow-hidden">
        {/* 上縁の抹茶 → 茶 → F&M青ライン */}
        <div
          className="h-[4px] w-full"
          style={{
            background: 'linear-gradient(90deg, #4A6B46 0%, #6E4B3A 50%, #5FA8B0 100%)',
          }}
          aria-hidden="true"
        />

        <div className="p-5 sm:p-7 space-y-5">
          {/* 見出し */}
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#F5F0E8] border border-[#DFD3C6] text-[#6E4B3A] text-[11px] font-semibold">
              <Scale className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{badge}</span>
            </span>
            <h3 className="font-heading-jp jp-heading-wrap text-lg sm:text-xl font-semibold text-[#2B211B] leading-snug">
              {headline}
            </h3>
          </div>

          {/* 上段：共通する土台（茶色アクセント） */}
          <div className="rounded-xl bg-[#FAF8F5] border border-[#DFD3C6] border-l-4 border-l-[#6E4B3A] p-4 space-y-1">
            <p className="text-xs font-bold text-[#6E4B3A]">{commonTitle}</p>
            <p className="text-xs sm:text-[13px] leading-[1.85] text-[#2B211B]">{commonBody}</p>
          </div>

          {/* 中段：日英それぞれの特徴 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-xl bg-[#F4F8F2] border border-[#C2D6BC] p-4 sm:p-5 space-y-1.5">
              <p className="text-xs font-bold text-[#334E30] flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#4A6B46] shrink-0" aria-hidden="true" />
                <span>{jpTitle}</span>
              </p>
              <p className="text-xs sm:text-[13px] leading-[1.85] text-[#2B211B]">{jpBody}</p>
            </div>

            <div className="rounded-xl bg-[#F2F9FA] border border-[#B2D8DC] p-4 sm:p-5 space-y-1.5">
              <p className="text-xs font-bold text-[#14525B] flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#1E6F7A] shrink-0" aria-hidden="true" />
                <span>{ukTitle}</span>
              </p>
              <p className="text-xs sm:text-[13px] leading-[1.85] text-[#2B211B]">{ukBody}</p>
            </div>
          </div>

          {/* 下段：次のセクションへの橋渡し */}
          {nextBridge && (
            <div className="pt-3.5 border-t border-[#EFE8DF] flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 text-xs sm:text-[13px] text-[#5E5148]">
              <p className="leading-relaxed">
                <strong className="text-[#6E4B3A] mr-1.5">次の問いへ：</strong>
                {nextBridge}
              </p>
              {nextSectionId && nextSectionLabel && (
                <a
                  href={`#${nextSectionId}`}
                  onClick={(e) => {
                    e.preventDefault();
                    document
                      .getElementById(nextSectionId)
                      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }}
                  className="shrink-0 inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-[#6E4B3A] text-white hover:bg-[#593B2D] text-xs font-medium transition-colors self-start sm:self-auto"
                >
                  <span>{nextSectionLabel}</span>
                  <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
