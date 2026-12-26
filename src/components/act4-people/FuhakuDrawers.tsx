import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Lock, Unlock } from 'lucide-react';
import { ACT4_FUHAKU_DRAWERS, PRIMARY_QUOTES } from '../../data/exhibition';
import { PrimaryQuoteCard } from '../common/PrimaryQuoteCard';

export function FuhakuDrawers() {
  const [openShared, setOpenShared] = useState(true);
  const [openSealed, setOpenSealed] = useState(true);

  const fuhakuBurnQuote = PRIMARY_QUOTES.find((q) => q.id === 'fuhaku-burn');

  return (
    <div className="space-y-4">
      <div className="space-y-1">
        <p className="text-xs font-semibold text-[#334E30] flex items-center gap-2">
          <span className="h-px w-5 bg-[#4A6B46]" aria-hidden="true" />
          <span>日本｜公開と秘伝</span>
        </p>
        <h3 className="font-heading-jp jp-heading-wrap text-xl sm:text-2xl font-semibold text-[#2B211B] leading-snug">
          『不白筆記』の「見せるもの」と「隠すもの」
        </h3>
        <p className="text-xs sm:text-[13px] leading-relaxed text-[#5E5148]">
          基本の型は誰でも学べるように残し、奥義は封印や焼却で守ることで家元の権威を保っていました。
        </p>
      </div>

      <div className="flex flex-wrap gap-1.5">
        <button
          type="button"
          onClick={() => {
            setOpenShared(true);
            setOpenSealed(true);
          }}
          className="px-2.5 py-1 rounded-full text-[11px] border border-[#C2D6BC] bg-white text-[#334E30] hover:bg-[#E6F0E3]"
        >
          両方開く
        </button>
        <button
          type="button"
          onClick={() => {
            setOpenShared(true);
            setOpenSealed(false);
          }}
          className="px-2.5 py-1 rounded-full text-[11px] border border-[#C2D6BC] bg-white text-[#334E30] hover:bg-[#E6F0E3]"
        >
          公開のみ
        </button>
        <button
          type="button"
          onClick={() => {
            setOpenShared(false);
            setOpenSealed(true);
          }}
          className="px-2.5 py-1 rounded-full text-[11px] border border-[#DFD3C6] bg-white text-[#6E4B3A] hover:bg-[#F5F0E8]"
        >
          秘伝のみ
        </button>
      </div>

      <div className="grid grid-cols-1 gap-3">
        <div className="rounded-lg border border-[#C2D6BC] bg-white overflow-hidden shadow-xs">
          <button
            type="button"
            onClick={() => setOpenShared((prev) => !prev)}
            aria-expanded={openShared}
            className="w-full px-4 py-3 flex items-center justify-between gap-2 text-left hover:bg-[#F4F8F2] transition-colors"
          >
            <span className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#334E30]">
              <Unlock className="w-4 h-4 text-[#4A6B46] shrink-0" aria-hidden="true" />
              <span>{ACT4_FUHAKU_DRAWERS.shared.title}</span>
            </span>
            <ChevronDown className={`w-4 h-4 text-[#4A6B46] transition-transform shrink-0 ${openShared ? 'rotate-180' : ''}`} aria-hidden="true" />
          </button>
          <AnimatePresence initial={false}>
            {openShared && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.22 }}
                className="overflow-hidden"
              >
                <div className="px-4 pb-4 pt-3 border-t border-[#E6F0E3] space-y-2 text-xs">
                  <ul className="space-y-1.5 text-[#2B211B]">
                    {ACT4_FUHAKU_DRAWERS.shared.items.map((item) => (
                      <li key={item} className="flex items-start gap-2 leading-relaxed">
                        <span className="text-[#4A6B46] shrink-0 mt-0.5" aria-hidden="true">●</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="text-[11px] leading-relaxed text-[#4A3E36] bg-[#F4F8F2] rounded p-2.5">
                    {ACT4_FUHAKU_DRAWERS.shared.summary}
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="rounded-lg border border-[#DFD3C6] bg-white overflow-hidden shadow-xs">
          <button
            type="button"
            onClick={() => setOpenSealed((prev) => !prev)}
            aria-expanded={openSealed}
            className="w-full px-4 py-3 flex items-center justify-between gap-2 text-left hover:bg-[#FAF8F5] transition-colors"
          >
            <span className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#6E4B3A]">
              <Lock className="w-4 h-4 text-[#8C624C] shrink-0" aria-hidden="true" />
              <span>{ACT4_FUHAKU_DRAWERS.sealed.title}</span>
            </span>
            <ChevronDown className={`w-4 h-4 text-[#8C624C] transition-transform shrink-0 ${openSealed ? 'rotate-180' : ''}`} aria-hidden="true" />
          </button>
          <AnimatePresence initial={false}>
            {openSealed && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.22 }}
                className="overflow-hidden"
              >
                <div className="px-4 pb-4 pt-3 border-t border-[#EFE8DF] space-y-2 text-xs">
                  <ul className="space-y-1.5 text-[#2B211B]">
                    {ACT4_FUHAKU_DRAWERS.sealed.items.map((item) => (
                      <li key={item} className="flex items-start gap-2 leading-relaxed">
                        <span className="text-[#8C624C] shrink-0 mt-0.5" aria-hidden="true">◆</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="text-[11px] leading-relaxed text-[#4A3E36] bg-[#F5F0E8] rounded p-2.5">
                    {ACT4_FUHAKU_DRAWERS.sealed.summary}
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {fuhakuBurnQuote && <PrimaryQuoteCard quote={fuhakuBurnQuote} theme="jp" />}
    </div>
  );
}
