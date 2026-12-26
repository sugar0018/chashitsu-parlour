import { ScrollText } from 'lucide-react';
import type { PrimaryQuote } from '../../data/exhibition';

interface PrimaryQuoteCardProps {
  quote: PrimaryQuote;
  theme: 'jp' | 'uk';
  className?: string;
}

export function PrimaryQuoteCard({ quote, theme, className = '' }: PrimaryQuoteCardProps) {
  const isJp = theme === 'jp';

  return (
    <figure
      className={[
        'rounded-lg border bg-white p-4 shadow-xs',
        isJp ? 'border-[#C2D6BC] border-l-4 border-l-[#4A6B46]' : 'border-[#B2D8DC] border-l-4 border-l-[#1E6F7A]',
        className,
      ].join(' ')}
    >
      <figcaption
        className={[
          'flex flex-wrap items-center justify-between gap-2 pb-2 mb-2 border-b text-[11px]',
          isJp ? 'border-[#E6F0E3] text-[#334E30]' : 'border-[#E2F2F4] text-[#14525B]',
        ].join(' ')}
      >
        <span className="inline-flex items-center gap-1.5 font-semibold">
          <ScrollText className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>{quote.sourceTitle}</span>
        </span>
        <span className="text-[#5E5148]">
          {quote.authorOrSpeaker}（{quote.year}）
        </span>
      </figcaption>

      <blockquote
        className={[
          'text-xs sm:text-[13px] leading-[1.8] text-[#2B211B] mb-2',
          isJp ? 'font-heading-jp' : 'italic',
        ].join(' ')}
      >
        {quote.originalText}
      </blockquote>

      <p className="text-[11px] leading-relaxed text-[#5E5148] pt-2 border-t border-[#F0EAE2]">
        {quote.modernNote}
      </p>
    </figure>
  );
}
