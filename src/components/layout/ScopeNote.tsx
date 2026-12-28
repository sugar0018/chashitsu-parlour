import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, Info } from 'lucide-react';

interface ScopeNoteProps {
  label?: string;
  jpScope: string;
  ukScope: string;
  sourceCaveat: string;
  variant?: 'jp' | 'uk' | 'neutral';
  defaultOpen?: boolean;
  className?: string;
}

export function ScopeNote({
  label = '対象時期・史料の注記（Scope Note）',
  jpScope,
  ukScope,
  sourceCaveat,
  variant = 'neutral',
  defaultOpen = false,
  className = '',
}: ScopeNoteProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  const badgeColor =
    variant === 'jp'
      ? 'text-[#4A6B46]'
      : variant === 'uk'
        ? 'text-[#1E6F7A]'
        : 'text-[#6E4B3A]';

  const borderColor =
    variant === 'jp'
      ? 'border-[#C2D6BC]'
      : variant === 'uk'
        ? 'border-[#B2D8DC]'
        : 'border-[#DFD3C6]';

  return (
    <div
      className={`rounded-lg border bg-white text-[#2B211B] overflow-hidden shadow-xs ${borderColor} ${className}`}
    >
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        className="w-full flex items-center justify-between gap-2 px-4 py-2.5 text-left text-xs sm:text-sm font-medium hover:bg-[#FAF8F5] transition-colors"
      >
        <span className="flex items-center gap-2 min-w-0">
          <Info className={`w-4 h-4 shrink-0 ${badgeColor}`} aria-hidden="true" />
          <span className="leading-snug">{label}</span>
        </span>
        <ChevronDown
          className={`w-4 h-4 shrink-0 transition-transform duration-200 ${badgeColor} ${
            isOpen ? 'rotate-180' : ''
          }`}
          aria-hidden="true"
        />
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <dl
              className={`px-4 pb-4 pt-3 border-t space-y-2 text-xs sm:text-[13px] leading-[1.75] text-[#4A3E36] ${borderColor}`}
            >
              <div className="grid grid-cols-1 sm:grid-cols-[84px_1fr] gap-0.5 sm:gap-2">
                <dt className="font-semibold text-[#334E30]">日本側対象</dt>
                <dd>{jpScope}</dd>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-[84px_1fr] gap-0.5 sm:gap-2">
                <dt className="font-semibold text-[#14525B]">英国側対象</dt>
                <dd>{ukScope}</dd>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-[84px_1fr] gap-0.5 sm:gap-2">
                <dt className="font-semibold text-[#6E4B3A]">史料上の留意</dt>
                <dd>{sourceCaveat}</dd>
              </div>
            </dl>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
