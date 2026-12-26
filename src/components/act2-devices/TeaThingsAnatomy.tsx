import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TEA_THINGS_HOTSPOTS } from '../../data/artifacts';
import { PRIMARY_QUOTES } from '../../data/exhibition';
import { PrimaryQuoteCard } from '../common/PrimaryQuoteCard';

export function TeaThingsAnatomy() {
  const [activeId, setActiveId] = useState(TEA_THINGS_HOTSPOTS[1].id);

  const activeSpot =
    TEA_THINGS_HOTSPOTS.find((s) => s.id === activeId) ?? TEA_THINGS_HOTSPOTS[0];
  const spectator328 = PRIMARY_QUOTES.find((q) => q.id === 'spectator-328');

  return (
    <div className="space-y-4 pt-6 border-t border-[#B2D8DC]">
      <div className="space-y-1">
        <p className="text-xs font-semibold text-[#14525B] flex items-center gap-2">
          <span className="h-px w-5 bg-[#1E6F7A]" aria-hidden="true" />
          <span>イギリス｜道具のしくみ</span>
        </p>
        <h3 className="font-heading-jp text-lg sm:text-xl font-semibold text-[#2B211B]">
          ティーセットの機能解剖（4つのピン）
        </h3>
        <p className="text-xs leading-relaxed text-[#5E5148]">
          番号を押して、それぞれの道具に込められた実用的な工夫を見てみましょう。
        </p>
      </div>

      <div className="relative w-full aspect-[16/11] rounded-xl overflow-hidden bg-white border border-[#B2D8DC] shadow-xs">
        <svg
          viewBox="0 0 800 550"
          className="w-full h-full block"
          role="img"
          aria-label="ティーテーブル周囲の4つの機能要素の図解"
        >
          <defs>
            <linearGradient id="anatomy-bg-fm" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#E6F3F5" />
              <stop offset="68%" stopColor="#FAF8F5" />
              <stop offset="100%" stopColor="#F0E9DE" />
            </linearGradient>
          </defs>

          <rect width="800" height="550" fill="url(#anatomy-bg-fm)" />
          <ellipse cx="400" cy="492" rx="280" ry="30" fill="#6E4B3A" opacity="0.08" />

          <rect x="196" y="348" width="20" height="136" fill="#7D563F" stroke="#4F3424" strokeWidth="2" />
          <rect x="584" y="348" width="20" height="136" fill="#7D563F" stroke="#4F3424" strokeWidth="2" />
          <rect x="216" y="424" width="368" height="12" fill="#6E4B3A" stroke="#4F3424" strokeWidth="1.5" />

          <rect x="148" y="302" width="504" height="46" rx="6" fill="#8C624C" stroke="#4F3424" strokeWidth="2.4" />
          <rect x="148" y="274" width="504" height="30" fill="none" stroke="#1E6F7A" strokeWidth="2.4" />
          {Array.from({ length: 24 }).map((_, i) => (
            <rect key={i} x={160 + i * 20} y="279" width="12" height="20" fill="none" stroke="#5FA8B0" strokeWidth="1.6" />
          ))}
          <rect x="180" y="294" width="440" height="10" rx="3" fill="#F5F0E8" stroke="#A89685" strokeWidth="1.2" />

          <g>
            <ellipse cx="432" cy="272" rx="58" ry="12" fill="#FFFFFF" stroke="#1E6F7A" strokeWidth="2" />
            <path d="M 398 220 C 400 258 414 270 432 270 C 450 270 464 258 466 220 Z" fill="#FFFFFF" stroke="#1E6F7A" strokeWidth="2.4" />
            <ellipse cx="432" cy="220" rx="34" ry="8" fill="#E2F2F4" stroke="#1E6F7A" strokeWidth="1.8" />
            <path d="M 404 242 Q 432 252 460 242" fill="none" stroke="#5FA8B0" strokeWidth="1.8" strokeDasharray="4 3" />
          </g>

          <g>
            <ellipse cx="290" cy="248" rx="36" ry="30" fill="#FFFFFF" stroke="#1E6F7A" strokeWidth="2" />
            <path d="M 254 246 Q 232 232 228 214" fill="none" stroke="#1E6F7A" strokeWidth="4" strokeLinecap="round" />
            <path d="M 324 234 Q 344 246 324 260" fill="none" stroke="#1E6F7A" strokeWidth="3.5" />
            <ellipse cx="290" cy="218" rx="18" ry="5" fill="#E2F2F4" stroke="#1E6F7A" strokeWidth="1.5" />
          </g>

          <g>
            <rect x="546" y="268" width="60" height="22" rx="4" fill="#D5E4E7" stroke="#14525B" strokeWidth="2" />
            <ellipse cx="576" cy="264" rx="12" ry="7" fill="#FFE094" stroke="#8C624C" strokeWidth="1.5" />
            <ellipse cx="576" cy="214" rx="44" ry="38" fill="#E4EFF1" stroke="#14525B" strokeWidth="2.4" />
            <path d="M 538 190 Q 576 142 614 190" fill="none" stroke="#14525B" strokeWidth="4" />
            <path d="M 618 210 Q 642 198 646 184" fill="none" stroke="#14525B" strokeWidth="4.5" strokeLinecap="round" />
            <ellipse cx="560" cy="202" rx="10" ry="18" fill="#FFFFFF" opacity="0.78" transform="rotate(-18 560 202)" />
          </g>

          <g>
            <rect x="272" y="408" width="160" height="82" rx="6" fill="#6E4B3A" stroke="#3D291E" strokeWidth="2.4" />
            <line x1="272" y1="430" x2="432" y2="430" stroke="#3D291E" strokeWidth="2" />
            <rect x="336" y="422" width="32" height="30" rx="5" fill="#E8C988" stroke="#6E4B3A" strokeWidth="1.6" />
            <circle cx="352" cy="434" r="4" fill="#2B211B" />
            <path d="M 350 436 L 348 446 L 356 446 L 354 436 Z" fill="#2B211B" />
          </g>

          <text x="228" y="376" textAnchor="start" fill="#4F3424" fontSize="12" fontWeight="600">
            立ち上がりの縁
          </text>
          <text x="432" y="160" textAnchor="middle" fill="#14525B" fontSize="12" fontWeight="600">
            中国磁器（取っ手なし）
          </text>
          <text x="576" y="138" textAnchor="middle" fill="#14525B" fontSize="12" fontWeight="600">
            銀ケトル・保温ランプ
          </text>
          <text x="444" y="458" fill="#4F3424" fontSize="12" fontWeight="600">
            鍵付き茶箱
          </text>
        </svg>

        {TEA_THINGS_HOTSPOTS.map((spot, idx) => {
          const isActive = spot.id === activeId;
          return (
            <button
              key={spot.id}
              type="button"
              onClick={() => setActiveId(spot.id)}
              aria-pressed={isActive}
              aria-label={`機能ピン${idx + 1}: ${spot.label}`}
              style={{ left: `${spot.xPercent}%`, top: `${spot.yPercent}%` }}
              className={[
                'absolute -translate-x-1/2 -translate-y-1/2 w-6 h-6 sm:w-8 sm:h-8 rounded-full flex items-center justify-center text-[11px] sm:text-xs font-bold border-2 transition-all shadow-md',
                isActive
                  ? 'bg-[#6E4B3A] text-white border-white scale-115 ring-4 ring-[#6E4B3A]/25 z-20'
                  : 'bg-[#1E6F7A] text-white border-white hover:scale-110 z-10',
              ].join(' ')}
            >
              {idx + 1}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        {TEA_THINGS_HOTSPOTS.map((spot, idx) => {
          const active = spot.id === activeId;
          return (
            <button
              key={spot.id}
              type="button"
              onClick={() => setActiveId(spot.id)}
              aria-pressed={active}
              className={[
                'text-left px-3 py-2 rounded-lg border text-[11px] font-medium transition-colors flex items-center gap-2',
                active
                  ? 'bg-[#1E6F7A] text-white border-[#1E6F7A]'
                  : 'bg-white text-[#2B211B] border-[#B2D8DC] hover:bg-[#E2F2F4]',
              ].join(' ')}
            >
              <span
                className={[
                  'w-5 h-5 rounded-full text-[10px] font-bold flex items-center justify-center shrink-0',
                  active ? 'bg-white text-[#1E6F7A]' : 'bg-[#E2F2F4] text-[#14525B]',
                ].join(' ')}
              >
                {idx + 1}
              </span>
              <span className="leading-snug">{spot.label}</span>
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeSpot.id}
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -5 }}
          transition={{ duration: 0.2 }}
          className="rounded-lg bg-white border border-[#B2D8DC] p-4 space-y-1.5 shadow-xs"
        >
          <p className="text-[11px] font-semibold text-[#6E4B3A]">{activeSpot.subtitle}</p>
          <h4 className="font-heading-jp text-base font-semibold text-[#2B211B]">
            {activeSpot.label}
          </h4>
          <p className="text-xs leading-[1.75] text-[#4A3E36]">{activeSpot.explanation}</p>
          {activeSpot.historicalNote && (
            <p className="text-[11px] leading-relaxed text-[#5E5148] bg-[#F5F0E8] border border-[#DFD3C6] rounded-md px-3 py-2 mt-2">
              <strong className="text-[#6E4B3A]">メモ：</strong>
              {activeSpot.historicalNote}
            </p>
          )}
        </motion.div>
      </AnimatePresence>

      {spectator328 && <PrimaryQuoteCard quote={spectator328} theme="uk" />}
    </div>
  );
}
