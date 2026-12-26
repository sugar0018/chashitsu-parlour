import { ExternalLink } from 'lucide-react';

interface ExternalSourceCardProps {
  title: string;
  subtitle: string;
  repositoryOrId?: string;
  licenseLabel: string;
  url: string;
  theme: 'jp' | 'uk';
  className?: string;
}

export function ExternalSourceCard({
  title,
  subtitle,
  repositoryOrId,
  licenseLabel,
  url,
  theme,
  className = '',
}: ExternalSourceCardProps) {
  const isJp = theme === 'jp';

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
              'inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold',
              isJp
                ? 'bg-[#E6F0E3] text-[#334E30] border border-[#C2D6BC]'
                : 'bg-[#E2F2F4] text-[#14525B] border border-[#B2D8DC]',
            ].join(' ')}
          >
            {licenseLabel}
          </span>
          {repositoryOrId && (
            <span className="text-[10px] text-[#5E5148] truncate">{repositoryOrId}</span>
          )}
        </div>
        <p className="text-xs font-semibold leading-snug text-[#2B211B] group-hover:underline underline-offset-2">
          {title}
        </p>
        <p className="text-[11px] leading-snug text-[#5E5148]">{subtitle}</p>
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
