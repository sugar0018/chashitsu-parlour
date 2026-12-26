import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRightLeft, Flame, Sparkles } from 'lucide-react';
import {
  OWNERSHIP_TREND_DATA,
  WEATHERILL_SUPPLEMENTAL_FACTS,
} from '../../data/weatherillStats';

export function ParlourStageSvg() {
  const [isFrontStage, setIsFrontStage] = useState(false);

  const latestTrend = OWNERSHIP_TREND_DATA[OWNERSHIP_TREND_DATA.length - 1];
  const londonMirrorOverall = WEATHERILL_SUPPLEMENTAL_FACTS.londonMirrorRateOverall;

  const chairs = [
    { id: 'c1', back: { x: 112, y: 120, r: 0 }, front: { x: 222, y: 112, r: 22 } },
    { id: 'c2', back: { x: 112, y: 168, r: 0 }, front: { x: 214, y: 166, r: -18 } },
    { id: 'c3', back: { x: 468, y: 118, r: 0 }, front: { x: 382, y: 112, r: -20 } },
    { id: 'c4', back: { x: 468, y: 168, r: 0 }, front: { x: 388, y: 168, r: 18 } },
  ];

  return (
    <div className="space-y-4">
      <div className="space-y-1.5">
        <p className="text-xs font-semibold text-[#14525B] flex items-center gap-2">
          <span className="h-px w-5 bg-[#1E6F7A]" aria-hidden="true" />
          <span>イギリス｜都市のパーラー</span>
        </p>
        <h3 className="font-heading-jp text-xl sm:text-2xl font-semibold text-[#2B211B] leading-snug">
          テーブルひとつで、居間がおもてなしの舞台に
        </h3>
        <p className="text-xs sm:text-[13px] leading-relaxed text-[#5E5148]">
          3〜6部屋のふつうの家では専用の茶室を作らず、来客時だけテーブルを中央へ出して使いました。
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-2">
        <button
          type="button"
          onClick={() => setIsFrontStage(false)}
          aria-pressed={!isFrontStage}
          className={[
            'flex-1 px-3.5 py-2.5 rounded-lg border text-xs font-medium inline-flex items-center justify-center gap-1.5 transition-all',
            !isFrontStage
              ? 'bg-[#6E4B3A] border-[#6E4B3A] text-white shadow-xs'
              : 'bg-white border-[#DFD3C6] text-[#5E5148] hover:border-[#6E4B3A]',
          ].join(' ')}
        >
          <Flame className="w-3.5 h-3.5" aria-hidden="true" />
          <span>日常の居間（暖炉が中心）</span>
        </button>

        <button
          type="button"
          onClick={() => setIsFrontStage(true)}
          aria-pressed={isFrontStage}
          className={[
            'flex-1 px-3.5 py-2.5 rounded-lg border text-xs font-medium inline-flex items-center justify-center gap-1.5 transition-all',
            isFrontStage
              ? 'bg-[#1E6F7A] border-[#1E6F7A] text-white shadow-xs'
              : 'bg-white border-[#B2D8DC] text-[#14525B] hover:bg-[#E2F2F4]',
          ].join(' ')}
        >
          <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
          <span>来客の表舞台（茶卓が中心）</span>
        </button>
      </div>

      <div className="rounded-xl bg-white border border-[#B2D8DC] p-3 sm:p-4 shadow-xs">
        <svg
          viewBox="0 0 600 280"
          className="w-full h-auto block"
          role="img"
          aria-label="18世紀イギリスの中流住宅パーラー平面図。大きな窓、鏡、暖炉、動かせるティーテーブルと茶箱。"
        >
          <defs>
            <linearGradient id="fm-daylight-cone" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#BFE3E7" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#E2F2F4" stopOpacity="0" />
            </linearGradient>
            <radialGradient id="fm-hearth-focus" cx="50%" cy="50%" r="55%">
              <stop offset="0%" stopColor="#A66A43" stopOpacity="0.34" />
              <stop offset="100%" stopColor="#A66A43" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="fm-tea-focus" cx="50%" cy="50%" r="55%">
              <stop offset="0%" stopColor="#5FA8B0" stopOpacity="0.32" />
              <stop offset="100%" stopColor="#5FA8B0" stopOpacity="0" />
            </radialGradient>
          </defs>

          <rect x="66" y="42" width="468" height="196" rx="4" fill="#FCFBF8" stroke="#6E4B3A" strokeWidth="2" />
          <line x1="66" y1="90" x2="534" y2="90" stroke="#EBE3D8" strokeWidth="0.7" />
          <line x1="66" y1="138" x2="534" y2="138" stroke="#EBE3D8" strokeWidth="0.7" />
          <line x1="66" y1="186" x2="534" y2="186" stroke="#EBE3D8" strokeWidth="0.7" />

          {/* 大きな窓 */}
          <rect x="176" y="34" width="248" height="14" rx="2" fill="#B2D8DC" stroke="#1E6F7A" strokeWidth="1.6" />
          <line x1="238" y1="34" x2="238" y2="48" stroke="#1E6F7A" strokeWidth="1" />
          <line x1="300" y1="34" x2="300" y2="48" stroke="#1E6F7A" strokeWidth="1" />
          <line x1="362" y1="34" x2="362" y2="48" stroke="#1E6F7A" strokeWidth="1" />
          <text x="300" y="24" textAnchor="middle" fill="#14525B" fontSize="10.5" fontWeight="600">
            大きなガラス窓（明るい自然光）
          </text>

          <polygon points="184,48 416,48 468,188 132,188" fill="url(#fm-daylight-cone)" />

          {/* 暖炉 */}
          <rect x="56" y="106" width="22" height="72" rx="2" fill="#6E4B3A" stroke="#2B211B" strokeWidth="1.4" />
          <rect x="74" y="122" width="12" height="40" fill="#D98B56" fillOpacity={isFrontStage ? 0.3 : 0.9} />
          <text x="38" y="146" textAnchor="middle" fill="#6E4B3A" fontSize="9.5" fontWeight="600" transform="rotate(-90 38 146)">
            暖炉
          </text>

          {/* 壁面鏡 */}
          <rect x="525" y="102" width="14" height="80" rx="2" fill="#D5ECEF" stroke="#5FA8B0" strokeWidth="2.4" />
          <text x="560" y="146" textAnchor="middle" fill="#14525B" fontSize="9.5" fontWeight="600" transform="rotate(90 560 146)">
            壁面鏡（反射）
          </text>

          {/* 隅棚 */}
          <polygon points="534,42 494,42 534,82" fill="#F5F0E8" stroke="#8C624C" strokeWidth="1.2" />
          <text x="506" y="59" textAnchor="middle" fill="#6E4B3A" fontSize="7.5" fontWeight="600">
            隅棚
          </text>

          {/* 台所扉 */}
          <line x1="254" y1="238" x2="346" y2="238" stroke="#FFFFFF" strokeWidth="4" />
          <path d="M 254 238 A 42 42 0 0 1 296 196" fill="none" stroke="#8C624C" strokeWidth="1" strokeDasharray="3 3" />
          <text x="300" y="256" textAnchor="middle" fill="#5E5148" fontSize="9.5">
            台所へ続く扉（お湯を運ぶ動線）
          </text>

          <motion.circle
            cx="94"
            cy="142"
            r="58"
            fill="url(#fm-hearth-focus)"
            stroke="#8C624C"
            strokeWidth="1.6"
            strokeDasharray="4 4"
            initial={false}
            animate={{ opacity: isFrontStage ? 0.14 : 1, scale: isFrontStage ? 0.72 : 1 }}
            transition={{ duration: 0.55 }}
            style={{ transformOrigin: '94px 142px' }}
          />
          <motion.circle
            cx="300"
            cy="140"
            r="74"
            fill="url(#fm-tea-focus)"
            stroke="#1E6F7A"
            strokeWidth="1.8"
            strokeDasharray="5 4"
            initial={false}
            animate={{ opacity: isFrontStage ? 1 : 0, scale: isFrontStage ? 1 : 0.6 }}
            transition={{ duration: 0.55 }}
            style={{ transformOrigin: '300px 140px' }}
          />

          <motion.path
            d="M 300 48 L 300 132 L 525 142 L 320 144"
            fill="none"
            stroke="#5FA8B0"
            strokeWidth="1.6"
            strokeDasharray="4 4"
            initial={false}
            animate={{ opacity: isFrontStage ? 0.95 : 0.25 }}
            transition={{ duration: 0.45 }}
          />

          {chairs.map((chair) => (
            <motion.g
              key={chair.id}
              initial={false}
              animate={{
                x: isFrontStage ? chair.front.x : chair.back.x,
                y: isFrontStage ? chair.front.y : chair.back.y,
                rotate: isFrontStage ? chair.front.r : chair.back.r,
              }}
              transition={{ duration: 0.62, ease: [0.22, 1, 0.36, 1] }}
            >
              <rect x="-12" y="-11" width="24" height="22" rx="4" fill="#FFFFFF" stroke="#5E5148" strokeWidth="1.2" />
              <rect x="-10" y="-11" width="20" height="5" rx="1.5" fill="#5FA8B0" opacity="0.45" />
            </motion.g>
          ))}

          {/* ティーテーブル */}
          <motion.g
            initial={false}
            animate={{ x: isFrontStage ? 300 : 128, y: isFrontStage ? 140 : 212 }}
            transition={{ duration: 0.68, ease: [0.22, 1, 0.36, 1] }}
          >
            <rect x="-44" y="-26" width="88" height="52" rx="5" fill="#FFFFFF" stroke="#1E6F7A" strokeWidth="2.2" />
            <rect x="-38" y="-20" width="76" height="40" rx="3" fill="#F2F9FA" stroke="#7AC0C6" strokeWidth="1" />
            <circle cx="-18" cy="-4" r="6" fill="#FFFFFF" stroke="#1E6F7A" strokeWidth="1.1" />
            <circle cx="0" cy="-8" r="6" fill="#FFFFFF" stroke="#1E6F7A" strokeWidth="1.1" />
            <circle cx="18" cy="-3" r="6" fill="#FFFFFF" stroke="#1E6F7A" strokeWidth="1.1" />
            <circle cx="2" cy="8" r="8" fill="#E2F2F4" stroke="#1E6F7A" strokeWidth="1.2" />
            <text x="0" y="38" textAnchor="middle" fill="#14525B" fontSize="9.5" fontWeight="700">
              {isFrontStage ? '中央のティーテーブル' : '可動式テーブル'}
            </text>
          </motion.g>

          {/* 茶箱 */}
          <motion.g
            initial={false}
            animate={{ x: isFrontStage ? 356 : 94, y: isFrontStage ? 182 : 212 }}
            transition={{ duration: 0.68, ease: [0.22, 1, 0.36, 1] }}
          >
            <rect x="-12" y="-9" width="24" height="18" rx="2" fill="#6E4B3A" stroke="#2B211B" strokeWidth="1.2" />
            <circle cx="0" cy="1" r="2.2" fill="#F5E1B5" />
            <text x="0" y="19" textAnchor="middle" fill="#6E4B3A" fontSize="8" fontWeight="600">
              茶箱
            </text>
          </motion.g>

          <text x="300" y="274" textAnchor="middle" fill="#5E5148" fontSize="9.5">
            {isFrontStage
              ? '窓の光と鏡の反射で、テーブル上の白磁と銀器を明るく見せていました'
              : 'ふだんはテーブルを壁際にしまい、暖炉まわりでくつろいでいました'}
          </text>
        </svg>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={isFrontStage ? 'front' : 'back'}
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -5 }}
          transition={{ duration: 0.2 }}
          className="rounded-lg bg-white border border-[#B2D8DC] p-4 space-y-2.5"
        >
          <p className="text-xs font-semibold text-[#14525B] flex items-center gap-1.5">
            <ArrowRightLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>
              {isFrontStage ? '来客時：ティータイムの表舞台' : '日常時：暖炉が中心の居間'}
            </span>
          </p>
          <p className="text-xs leading-[1.75] text-[#4A3E36]">
            {isFrontStage
              ? '軽いテーブルを窓際に引き出し、茶器一式を並べるだけで部屋が早変わり。大きな窓と鏡の光が、清潔さや品格を相手に伝えていました。'
              : 'ふだんは家族の生活空間なので、動かせる家具と鏡の組み合わせで、必要に応じて接客スペースに切り替えていました。'}
          </p>
          <div className="grid grid-cols-2 gap-2 pt-2 border-t border-[#E2F2F4] text-[11px]">
            <div className="rounded bg-[#F2F9FA] px-2.5 py-1.5">
              <span className="block text-[#5E5148]">ロンドンの鏡所有率</span>
              <span className="font-bold text-[#14525B] tabular-nums">{londonMirrorOverall}%</span>
            </div>
            <div className="rounded bg-[#F2F9FA] px-2.5 py-1.5">
              <span className="block text-[#5E5148]">富裕商人（1725年）</span>
              <span className="font-bold text-[#1E6F7A] tabular-nums">
                {latestTrend.wealthyMerchantMirror}%
              </span>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
