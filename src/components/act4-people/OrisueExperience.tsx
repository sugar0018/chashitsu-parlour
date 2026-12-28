import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shuffle } from 'lucide-react';
import { ACT4_ORISUE_ROLES } from '../../data/exhibition';

export function OrisueExperience() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [drawCount, setDrawCount] = useState(0);
  const [history, setHistory] = useState<string[]>([]);
  const [cardKey, setCardKey] = useState(0);

  const currentRole = ACT4_ORISUE_ROLES[currentIndex];

  const handleDrawFuda = () => {
    const others = ACT4_ORISUE_ROLES.map((_, idx) => idx).filter((idx) => idx !== currentIndex);
    const nextIdx = others[Math.floor(Math.random() * others.length)];
    setCurrentIndex(nextIdx);
    setDrawCount((c) => c + 1);
    setCardKey((k) => k + 1);
    setHistory((prev) => [ACT4_ORISUE_ROLES[nextIdx].fuda.split('（')[0], ...prev].slice(0, 6));
  };

  return (
    <div className="space-y-4 pt-6 border-t border-[#C2D6BC]">
      <div className="space-y-1">
        <p className="text-xs font-semibold text-[#334E30] flex items-center gap-2">
          <span className="h-px w-5 bg-[#4A6B46]" aria-hidden="true" />
          <span>構造体験｜七事式「花月」</span>
        </p>
        <h3 className="font-heading-jp jp-heading-wrap text-lg sm:text-xl font-semibold text-[#2B211B]">
          折据（おりすえ）による無作為な役割交替
        </h3>
        <p className="text-sm leading-[1.8] text-[#4A3E36]">
          花月札の抽選によって亭主と客の役割を毎席入れ替えることで、身分序列から一時的に離れた水平な同輩交際が制度化されました（池上英子 2005 参照）。
        </p>
      </div>

      <div className="rounded-xl bg-white border border-[#C2D6BC] p-4 sm:p-5 space-y-4 shadow-xs">
        <div className="grid grid-cols-1 sm:grid-cols-[180px_1fr] gap-4 items-center">
          <svg
            viewBox="0 0 200 180"
            className="w-full max-w-[180px] mx-auto h-auto block"
            role="img"
            aria-label={`折据から引かれた札：${currentRole.fuda}`}
          >
            <AnimatePresence mode="wait">
              <motion.g
                key={cardKey}
                initial={{ y: 36, opacity: 0, rotate: -6 }}
                animate={{ y: 0, opacity: 1, rotate: 0 }}
                exit={{ y: -16, opacity: 0 }}
                transition={{ duration: 0.35 }}
                style={{ transformOrigin: '100px 64px' }}
              >
                <rect x="76" y="14" width="48" height="88" rx="4" fill="#F4F8F2" stroke="#4A6B46" strokeWidth="2.2" />
                <text x="100" y="52" textAnchor="middle" fill="#2B211B" fontSize="24" fontWeight="700" className="font-heading-jp">
                  {currentRole.fuda.charAt(0)}
                </text>
                <text x="100" y="74" textAnchor="middle" fill="#334E30" fontSize="9.5" fontWeight="600">
                  {currentRole.fuda.match(/（(.+)）/)?.[1] ?? ''}
                </text>
              </motion.g>
            </AnimatePresence>

            <polygon points="40,104 160,104 176,144 100,168 24,144" fill="#F5F0E8" stroke="#8C624C" strokeWidth="1.8" />
            <polygon points="40,104 100,126 160,104" fill="#E6DDD0" stroke="#8C624C" strokeWidth="1" />
            <text x="100" y="150" textAnchor="middle" fill="#6E4B3A" fontSize="10" fontWeight="600">
              折据（おりすえ）
            </text>
          </svg>

          <div className="space-y-3">
            <button
              type="button"
              onClick={handleDrawFuda}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#4A6B46] hover:bg-[#3A5737] text-white text-sm font-medium transition-colors shadow-xs"
            >
              <Shuffle className="w-4 h-4" aria-hidden="true" />
              <span>札を引く</span>
            </button>

            <AnimatePresence mode="wait">
              <motion.div
                key={cardKey}
                initial={{ opacity: 0, x: 6 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -6 }}
                transition={{ duration: 0.2 }}
                className="rounded-lg bg-[#F4F8F2] border border-[#C2D6BC] p-3.5 space-y-1.5"
              >
                <p className="text-sm font-semibold text-[#2B211B]">
                  {currentRole.fuda} — <span className="text-[#334E30]">{currentRole.role}</span>
                </p>
                <p className="text-sm leading-[1.75] text-[#4A3E36]">{currentRole.note}</p>
              </motion.div>
            </AnimatePresence>

            {drawCount > 0 && (
              <div className="flex flex-wrap items-center gap-1.5 text-xs text-[#5E5148]">
                <span>抽選履歴（{drawCount}回）：</span>
                {history.map((label, idx) => (
                  <span key={`${label}-${idx}`} className="px-2 py-0.5 rounded-full bg-[#FAF8F5] border border-[#DFD3C6] text-[#2B211B]">
                    {label}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2 pt-3 border-t border-[#E6F0E3]">
          {ACT4_ORISUE_ROLES.map((item, idx) => {
            const active = idx === currentIndex;
            return (
              <button
                key={item.fuda}
                type="button"
                onClick={() => {
                  setCurrentIndex(idx);
                  setCardKey((k) => k + 1);
                }}
                aria-pressed={active}
                className={[
                  'px-2 py-1.5 rounded-md text-[11px] border transition-colors font-medium',
                  active
                    ? 'bg-[#E6F0E3] border-[#4A6B46] text-[#334E30]'
                    : 'bg-[#FAF8F5] border-[#DFD3C6] text-[#5E5148] hover:text-[#2B211B]',
                ].join(' ')}
              >
                {item.fuda}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
