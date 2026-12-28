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
        'rounded-lg border bg-white p-4 sm:p-5 shadow-xs',
        isJp ? 'border-[#C2D6BC] border-l-4 border-l-[#4A6B46]' : 'border-[#B2D8DC] border-l-4 border-l-[#1E6F7A]',
        className,
      ].join(' ')}
    >
      <figcaption
        className={[
          'flex flex-wrap items-center justify-between gap-2 pb-2 mb-2.5 border-b text-xs',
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

      {quote.originalExcerptEn && (
        <blockquote
          lang="en"
          className="font-heading-uk italic text-[15px] sm:text-base leading-[1.6] text-[#14525B] bg-[#F2F9FA] border border-[#D4E9EC] rounded-md px-3 py-2 mb-2.5"
        >
          {quote.originalExcerptEn}
        </blockquote>
      )}

      <blockquote
        className={[
          'text-sm leading-[1.85] text-[#2B211B] mb-2.5',
          isJp ? 'font-heading-jp' : '',
        ].join(' ')}
      >
        {quote.originalText}
      </blockquote>

      <div className="pt-2.5 border-t border-[#F0EAE2] space-y-1">
        <p className="text-xs leading-[1.75] text-[#4A3E36]">{quote.modernNote}</p>
        {quote.citationDetail && (
          <p className="text-xs text-[#6E4B3A]/90 font-medium">{quote.citationDetail}</p>
        )}
      </div>
    </figure>
  );
}
