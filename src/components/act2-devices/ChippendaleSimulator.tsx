import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CHIPPENDALE_PLATES } from '../../data/artifacts';
import { PRIMARY_QUOTES } from '../../data/exhibition';
import { PrimaryQuoteCard } from '../common/PrimaryQuoteCard';
import { ExternalSourceCard } from '../common/ExternalSourceCard';

function ChippendalePlateSvg({
  plateId,
  ornamentOpacity,
}: {
  plateId: string;
  ornamentOpacity: number;
}) {
  const omitHintOpacity = Math.min(1, Math.max(0, (0.65 - ornamentOpacity) * 1.6));

  return (
    <svg
      viewBox="0 0 480 260"
      className="w-full h-auto block"
      role="img"
      aria-label={`チッペンデール『指針』${plateId} の意匠図解`}
    >
      <rect x="10" y="10" width="460" height="240" fill="#FFFFFF" stroke="#8C624C" strokeWidth="1.2" />
      <rect x="16" y="16" width="448" height="228" fill="none" stroke="#5FA8B0" strokeWidth="0.9" opacity="0.7" />

      <line x1="140" y1="226" x2="340" y2="226" stroke="#5E5148" strokeWidth="1" />
      {[0, 40, 80, 120, 160, 200].map((offset, idx) => (
        <g key={offset}>
          <line x1={140 + offset} y1="221" x2={140 + offset} y2="231" stroke="#5E5148" strokeWidth="1" />
          <text x={140 + offset} y="239" textAnchor="middle" fill="#5E5148" fontSize="8">
            {idx} ft
          </text>
        </g>
      ))}

      {plateId === 'plate-33' && (
        <g>
          <rect x="115" y="74" width="250" height="12" rx="1" fill="#E2F2F4" stroke="#1E6F7A" strokeWidth="2" />
          <rect x="136" y="86" width="12" height="114" fill="#E2F2F4" stroke="#1E6F7A" strokeWidth="1.8" />
          <rect x="332" y="86" width="12" height="114" fill="#E2F2F4" stroke="#1E6F7A" strokeWidth="1.8" />
          <rect x="148" y="148" width="184" height="8" fill="#E2F2F4" stroke="#1E6F7A" strokeWidth="1.4" />
          <g opacity={ornamentOpacity}>
            <path d="M 148 92 L 332 146 M 332 92 L 148 146 M 240 86 L 240 156" stroke="#8C624C" strokeWidth="1.7" />
            <circle cx="240" cy="119" r="18" fill="none" stroke="#8C624C" strokeWidth="1.5" />
            <path d="M 155 156 Q 240 194 325 156" fill="none" stroke="#8C624C" strokeWidth="1.5" />
          </g>
          <rect x="150" y="90" width="180" height="58" fill="none" stroke="#6E4B3A" strokeWidth="1.2" strokeDasharray="4 4" opacity={omitHintOpacity} />
        </g>
      )}

      {plateId === 'plate-34' && (
        <g>
          <rect x="96" y="88" width="288" height="12" fill="#E2F2F4" stroke="#1E6F7A" strokeWidth="2" />
          <rect x="96" y="72" width="288" height="16" fill="none" stroke="#1E6F7A" strokeWidth="1.8" />
          <rect x="116" y="100" width="12" height="102" fill="#E2F2F4" stroke="#1E6F7A" strokeWidth="1.8" />
          <rect x="352" y="100" width="12" height="102" fill="#E2F2F4" stroke="#1E6F7A" strokeWidth="1.8" />
          <g opacity={ornamentOpacity}>
            {Array.from({ length: 18 }).map((_, i) => (
              <rect key={i} x={102 + i * 15.5} y="75" width="9" height="10" fill="none" stroke="#8C624C" strokeWidth="1.2" />
            ))}
            <path d="M 128 102 Q 160 156 122 198 M 352 102 Q 320 156 358 198" fill="none" stroke="#8C624C" strokeWidth="2" />
            <path d="M 128 168 Q 240 120 352 168" fill="none" stroke="#8C624C" strokeWidth="1.8" />
          </g>
          <text x="240" y="60" textAnchor="middle" fill="#6E4B3A" fontSize="9.5" fontWeight="600" opacity={omitHintOpacity}>
            細かい彫り物を省いてシンプルな縁にできます
          </text>
        </g>
      )}

      {plateId === 'plate-110' && (
        <g>
          <rect x="166" y="66" width="148" height="136" fill="#F2F9FA" stroke="#1E6F7A" strokeWidth="2" />
          <line x1="240" y1="66" x2="240" y2="202" stroke="#1E6F7A" strokeWidth="1.5" />
          <line x1="166" y1="112" x2="314" y2="112" stroke="#1E6F7A" strokeWidth="1.2" />
          <line x1="166" y1="156" x2="314" y2="156" stroke="#1E6F7A" strokeWidth="1.2" />
          <g opacity={ornamentOpacity}>
            <path d="M 148 66 Q 240 24 332 66" fill="none" stroke="#8C624C" strokeWidth="2.2" />
            <circle cx="240" cy="34" r="7" fill="#8C624C" opacity="0.55" />
            <path d="M 166 66 L 240 112 L 314 66 M 166 112 L 240 156 L 314 112" fill="none" stroke="#8C624C" strokeWidth="1.1" />
          </g>
          <rect x="150" y="28" width="180" height="34" fill="none" stroke="#6E4B3A" strokeWidth="1.1" strokeDasharray="4 4" opacity={omitHintOpacity} />
        </g>
      )}

      {plateId === 'plate-128-129' && (
        <g>
          <rect x="138" y="88" width="204" height="106" rx="4" fill="#F5F0E8" stroke="#1E6F7A" strokeWidth="2.2" />
          <path d="M 138 112 L 342 112" stroke="#1E6F7A" strokeWidth="1.6" />
          <rect x="228" y="102" width="24" height="22" rx="3" fill="#8C624C" stroke="#2B211B" strokeWidth="1.2" />
          <circle cx="240" cy="112" r="3" fill="#FFFFFF" />
          <rect x="166" y="128" width="58" height="48" fill="none" stroke="#1E6F7A" strokeWidth="1" strokeDasharray="3 3" />
          <rect x="256" y="128" width="58" height="48" fill="none" stroke="#1E6F7A" strokeWidth="1" strokeDasharray="3 3" />
          <text x="195" y="156" textAnchor="middle" fill="#14525B" fontSize="9">緑茶筒</text>
          <text x="285" y="156" textAnchor="middle" fill="#14525B" fontSize="9">ボヒー筒</text>
          <g opacity={ornamentOpacity}>
            <path d="M 130 140 Q 112 100 148 80 Q 240 48 332 80 Q 368 100 350 140" fill="none" stroke="#8C624C" strokeWidth="2.2" />
            <path d="M 146 194 Q 190 212 240 198 Q 290 212 334 194" fill="none" stroke="#8C624C" strokeWidth="2" />
          </g>
        </g>
      )}

      {plateId === 'plate-130' && (
        <g>
          <ellipse cx="240" cy="136" rx="146" ry="52" fill="#F2F9FA" stroke="#1E6F7A" strokeWidth="2.2" />
          <ellipse cx="240" cy="136" rx="126" ry="39" fill="none" stroke="#1E6F7A" strokeWidth="1.2" />
          <g opacity={ornamentOpacity}>
            <ellipse cx="240" cy="136" rx="158" ry="60" fill="none" stroke="#8C624C" strokeWidth="2" strokeDasharray="10 4" />
            <ellipse cx="240" cy="136" rx="136" ry="46" fill="none" stroke="#8C624C" strokeWidth="1.2" strokeDasharray="4 4" />
          </g>
          <text x="240" y="140" textAnchor="middle" fill="#14525B" fontSize="10.5" fontWeight="600">
            Tea-Tray / Voider
          </text>
        </g>
      )}

      {omitHintOpacity > 0.15 && (
        <g opacity={omitHintOpacity}>
          <rect x="28" y="24" width="218" height="22" rx="11" fill="#F5F0E8" stroke="#8C624C" strokeWidth="1" />
          <text x="137" y="39" textAnchor="middle" fill="#6E4B3A" fontSize="9.5" fontWeight="600">
            “can be omitted at pleasure” 装飾省略中
          </text>
        </g>
      )}
    </svg>
  );
}

export function ChippendaleSimulator() {
  const [plateId, setPlateId] = useState(CHIPPENDALE_PLATES[1].id);
  const [middlingRatio, setMiddlingRatio] = useState(20);

  const plate =
    CHIPPENDALE_PLATES.find((p) => p.id === plateId) ?? CHIPPENDALE_PLATES[0];
  const omitQuote = PRIMARY_QUOTES.find((q) => q.id === 'chippendale-omit');
  const ornamentOpacity = Math.max(0.08, 1 - middlingRatio / 100);

  return (
    <div className="space-y-4">
      <div className="space-y-1">
        <p className="text-xs font-semibold text-[#14525B] flex items-center gap-2">
          <span className="h-px w-5 bg-[#1E6F7A]" aria-hidden="true" />
          <span>イギリス｜家具カタログの工夫</span>
        </p>
        <h3 className="font-heading-jp text-xl sm:text-2xl font-semibold text-[#2B211B] leading-snug">
          チッペンデール予算シミュレーター
        </h3>
        <p className="text-xs sm:text-[13px] leading-relaxed text-[#5E5148]">
          1754年の家具カタログには「飾りは省いてもよい」とあり、家の予算に合わせて注文できました。
        </p>
      </div>

      <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="チッペンデール図版選択">
        {CHIPPENDALE_PLATES.map((item) => {
          const active = item.id === plate.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setPlateId(item.id)}
              className={[
                'px-2.5 py-1.5 rounded-full text-[11px] font-medium border transition-colors',
                active
                  ? 'bg-[#1E6F7A] text-white border-[#1E6F7A]'
                  : 'bg-white text-[#14525B] border-[#B2D8DC] hover:bg-[#E2F2F4]',
              ].join(' ')}
            >
              {item.plateNumber}
            </button>
          );
        })}
      </div>

      <div className="rounded-lg bg-white border border-[#B2D8DC] px-4 py-3 space-y-2 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="font-semibold text-[#2B211B]">
            {plate.titleJa}（{plate.titleEn}）
          </span>
          <span className="font-semibold text-[#14525B]">
            {middlingRatio < 35
              ? '貴族向け・豪華仕様'
              : middlingRatio < 70
                ? '折衷仕様'
                : '中流向け・シンプル仕様'}
          </span>
        </div>
        <div className="flex items-center gap-3 text-[11px] text-[#5E5148]">
          <button type="button" onClick={() => setMiddlingRatio(0)} className="hover:text-[#6E4B3A] font-medium shrink-0">
            豪華
          </button>
          <input
            type="range"
            min={0}
            max={100}
            value={middlingRatio}
            onChange={(e) => setMiddlingRatio(Number(e.target.value))}
            aria-label="豪華仕様からシンプル仕様へのスライダー"
            className="flex-1 h-2 rounded-lg appearance-none bg-[#E2F2F4] accent-[#1E6F7A] cursor-pointer"
          />
          <button type="button" onClick={() => setMiddlingRatio(100)} className="hover:text-[#1E6F7A] font-medium shrink-0">
            シンプル
          </button>
        </div>
      </div>

      <div className="rounded-xl bg-white border border-[#B2D8DC] p-2 sm:p-3 shadow-xs">
        <ChippendalePlateSvg plateId={plate.id} ornamentOpacity={ornamentOpacity} />
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={`${plate.id}-${middlingRatio >= 50 ? 'm' : 'a'}`}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.2 }}
          className="rounded-lg bg-white border border-[#B2D8DC] p-4 space-y-2.5 text-xs shadow-xs"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <div
              className={[
                'rounded-md p-2.5 border transition-colors',
                middlingRatio < 50 ? 'bg-[#F5F0E8] border-[#8C624C]' : 'bg-[#FAF8F5] border-[#DFD3C6] opacity-70',
              ].join(' ')}
            >
              <p className="text-[10px] font-bold text-[#6E4B3A] mb-1">豪華仕様</p>
              <p className="leading-relaxed text-[#4A3E36]">{plate.aristocraticSpec}</p>
            </div>
            <div
              className={[
                'rounded-md p-2.5 border transition-colors',
                middlingRatio >= 50 ? 'bg-[#E2F2F4] border-[#1E6F7A]' : 'bg-[#FAF8F5] border-[#DFD3C6] opacity-70',
              ].join(' ')}
            >
              <p className="text-[10px] font-bold text-[#14525B] mb-1">シンプル仕様</p>
              <p className="leading-relaxed text-[#4A3E36]">{plate.middlingSpec}</p>
            </div>
          </div>
          <p className="pt-2 border-t border-[#E2F2F4] text-[#2B211B] leading-relaxed">
            <strong className="text-[#14525B]">ポイント：</strong>
            {plate.functionalHighlight}
          </p>
        </motion.div>
      </AnimatePresence>

      {omitQuote && <PrimaryQuoteCard quote={omitQuote} theme="uk" />}

      <ExternalSourceCard
        theme="uk"
        licenseLabel={plate.license}
        repositoryOrId={plate.accessionOrArchiveId}
        title={`${plate.plateNumber}: ${plate.titleEn}（${plate.year}年）`}
        subtitle={plate.sourceCollection}
        url={plate.referenceUrl}
      />
    </div>
  );
}
