import type { ReactNode } from 'react';

interface ActSectionHeaderProps {
  headingId: string;
  chapterCode: string;
  badge: string;
  title: ReactNode;
  lead: string;
  scopeNote?: ReactNode;
}

export function ActSectionHeader({
  headingId,
  chapterCode,
  badge,
  title,
  lead,
  scopeNote,
}: ActSectionHeaderProps) {
  return (
    <div className="w-full">
      {/* Act ごとの区切りを明確にするサンドベージュ帯＋濃茶ボーダー */}
      <div className="h-6 sm:h-8 bg-[#EFE8DF] border-t-[3px] border-[#6E4B3A]" aria-hidden="true" />

      <div className="bg-gradient-to-b from-[#F6F1EA] to-[#FFFFFF] px-4 sm:px-8 pt-9 pb-9 sm:pt-11 sm:pb-11 relative">
        <div className="max-w-[1320px] mx-auto space-y-3.5">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#6E4B3A] text-white text-[11px] sm:text-xs font-semibold tracking-wide shadow-xs">
              {badge}
            </span>
            <span
              className="font-heading-uk text-3xl sm:text-4xl font-semibold tracking-[0.14em] text-[#6E4B3A]/25 select-none leading-none"
              aria-hidden="true"
            >
              {chapterCode}
            </span>
          </div>

          <h2
            id={headingId}
            className="font-heading-jp jp-heading-wrap text-2xl sm:text-[34px] font-semibold text-[#2B211B] leading-snug"
          >
            {title}
          </h2>

          <p className="text-sm sm:text-[15px] leading-[1.85] text-[#4A3E36] max-w-2xl">
            {lead}
          </p>

          {scopeNote && <div className="max-w-2xl pt-1">{scopeNote}</div>}
        </div>

        {/* 下縁の抹茶×F&M青アクセントライン */}
        <div className="absolute bottom-0 inset-x-0 h-[2px] flex pointer-events-none" aria-hidden="true">
          <div className="w-1/2 h-full bg-[#4A6B46]/35" />
          <div className="w-1/2 h-full bg-[#5FA8B0]/45" />
        </div>
      </div>
    </div>
  );
}
