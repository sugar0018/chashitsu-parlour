import { ExternalLink } from 'lucide-react';

interface ExternalSourceCardProps {
  title: string;
  subtitle: string;
  repositoryOrId?: string;
  licenseLabel: string;
  url: string;
  primaryLinkLabel?: string;
  secondaryUrl?: string;
  secondaryLinkLabel?: string;
  theme: 'jp' | 'uk';
  className?: string;
}

export function ExternalSourceCard({
  title,
  subtitle,
  repositoryOrId,
  licenseLabel,
  url,
  primaryLinkLabel,
  secondaryUrl,
  secondaryLinkLabel,
  theme,
  className = '',
}: ExternalSourceCardProps) {
  const isJp = theme === 'jp';

  if (!secondaryUrl && !primaryLinkLabel) {
    return (
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className={[
          'group flex items-start justify-between gap-3 rounded-lg border bg-white p-3.5 transition-colors shadow-xs',
          isJp
            ? 'border-[#C2D6BC] hover:border-[#4A6B46]'
            : 'border-[#B2D8DC] hover:border-[#1E6F7A]',
          className,
        ].join(' ')}
      >
        <div className="min-w-0 space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={[
                'inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold',
                isJp
                  ? 'bg-[#E6F0E3] text-[#334E30] border border-[#C2D6BC]'
                  : 'bg-[#E2F2F4] text-[#14525B] border border-[#B2D8DC]',
              ].join(' ')}
            >
              {licenseLabel}
            </span>
            {repositoryOrId && (
              <span className="text-[11px] text-[#5E5148] truncate">{repositoryOrId}</span>
            )}
          </div>
          <p className="text-sm font-semibold leading-snug text-[#2B211B] group-hover:underline underline-offset-2">
            {title}
          </p>
          <p className="text-xs leading-relaxed text-[#5E5148]">{subtitle}</p>
        </div>
        <ExternalLink
          className={`w-4 h-4 shrink-0 mt-0.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
            isJp ? 'text-[#4A6B46]' : 'text-[#1E6F7A]'
          }`}
          aria-hidden="true"
        />
      </a>
    );
  }

  return (
    <div
      className={[
        'rounded-lg border bg-white p-4 shadow-xs space-y-2.5',
        isJp ? 'border-[#C2D6BC]' : 'border-[#B2D8DC]',
        className,
      ].join(' ')}
    >
      <div className="min-w-0 space-y-1">
        <div className="flex flex-wrap items-center gap-2">
          <span
            className={[
              'inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold',
              isJp
                ? 'bg-[#E6F0E3] text-[#334E30] border border-[#C2D6BC]'
                : 'bg-[#E2F2F4] text-[#14525B] border border-[#B2D8DC]',
            ].join(' ')}
          >
            {licenseLabel}
          </span>
          {repositoryOrId && (
            <span className="text-[11px] text-[#5E5148] truncate">{repositoryOrId}</span>
          )}
        </div>
        <p className="text-sm font-semibold leading-snug text-[#2B211B]">{title}</p>
        <p className="text-xs leading-relaxed text-[#5E5148]">{subtitle}</p>
      </div>

      <div className="flex flex-wrap items-center gap-2 pt-1">
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className={[
            'inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-colors',
            isJp
              ? 'bg-[#4A6B46] text-white border-[#4A6B46] hover:bg-[#3A5737]'
              : 'bg-[#1E6F7A] text-white border-[#1E6F7A] hover:bg-[#14525B]',
          ].join(' ')}
        >
          <span>{primaryLinkLabel ?? '元データを見る'}</span>
          <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
        </a>
        {secondaryUrl && (
          <a
            href={secondaryUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={[
              'inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium border transition-colors',
              isJp
                ? 'bg-white text-[#334E30] border-[#C2D6BC] hover:bg-[#E6F0E3]'
                : 'bg-white text-[#14525B] border-[#B2D8DC] hover:bg-[#E2F2F4]',
            ].join(' ')}
          >
            <span>{secondaryLinkLabel ?? '関連ページ'}</span>
            <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          </a>
        )}
      </div>
    </div>
  );
}
