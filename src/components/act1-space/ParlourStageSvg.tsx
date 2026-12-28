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
    { id: 'c1', back: { x: 118, y: 116, r: 90 }, front: { x: 228, y: 112, r: 68 } },
    { id: 'c2', back: { x: 118, y: 174, r: 90 }, front: { x: 224, y: 178, r: 112 } },
    { id: 'c3', back: { x: 516, y: 116, r: -90 }, front: { x: 412, y: 112, r: -68 } },
    { id: 'c4', back: { x: 516, y: 174, r: -90 }, front: { x: 416, y: 178, r: -112 } },
  ];

  return (
    <div className="space-y-4">
      <div className="space-y-1.5">
        <p className="text-xs font-semibold text-[#14525B] flex items-center gap-2">
          <span className="h-px w-5 bg-[#1E6F7A]" aria-hidden="true" />
          <span>イギリス｜都市住宅とパーラー</span>
        </p>
        <h3 className="font-heading-jp jp-heading-wrap text-xl sm:text-2xl font-semibold text-[#2B211B] leading-snug">
          <span className="inline-block">可動家具による転換：</span>
          <span className="inline-block">居間から来客の表舞台へ</span>
        </h3>
        <p className="text-sm leading-[1.8] text-[#4A3E36]">
          3〜6室規模の中流住宅では専用の喫茶室を持たず、来客時に可動式ティーテーブルを中央へ引き出して空間の軸を切り替えました。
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

      {/* 18世紀ジョージアン様式パーラーの精細平面SVG */}
      <div className="rounded-xl bg-white border border-[#B2D8DC] p-3 sm:p-4 shadow-xs">
        <svg
          viewBox="0 0 640 310"
          className="w-full h-auto block"
          role="img"
          aria-label="18世紀イギリスの中流住宅パーラー平面図。板張り床と絨毯、上げ下げ窓とカーテン、石造暖炉、金縁の壁面鏡と燭台、隅棚、可動式ティーテーブル、背もたれ付き椅子4脚、茶箱、台所扉。"
        >
          <defs>
            <pattern id="uk-floor-planks" width="32" height="22" patternUnits="userSpaceOnUse">
              <rect width="32" height="22" fill="#FBF8F3" />
              <line x1="0" y1="11" x2="32" y2="11" stroke="#ECE3D7" strokeWidth="0.7" />
              <line x1="0" y1="22" x2="32" y2="22" stroke="#ECE3D7" strokeWidth="0.7" />
              <line x1="16" y1="0" x2="16" y2="11" stroke="#ECE3D7" strokeWidth="0.5" />
              <line x1="6" y1="11" x2="6" y2="22" stroke="#ECE3D7" strokeWidth="0.5" />
            </pattern>
            <linearGradient id="fm-daylight-cone2" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#BFE3E7" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#E2F2F4" stopOpacity="0" />
            </linearGradient>
            <radialGradient id="fm-hearth-focus2" cx="50%" cy="50%" r="55%">
              <stop offset="0%" stopColor="#C9733C" stopOpacity="0.34" />
              <stop offset="100%" stopColor="#C9733C" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="fm-tea-focus2" cx="50%" cy="50%" r="55%">
              <stop offset="0%" stopColor="#5FA8B0" stopOpacity="0.34" />
              <stop offset="100%" stopColor="#5FA8B0" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* 外壁と板張り床 */}
          <rect x="64" y="42" width="512" height="218" rx="4" fill="#E8DED2" stroke="#6E4B3A" strokeWidth="2.4" />
          <rect x="74" y="52" width="492" height="198" fill="url(#uk-floor-planks)" stroke="#A89685" strokeWidth="1" />

          {/* 中央の織物絨毯（オリエンタル・ラグの縁文様） */}
          <g>
            <rect x="196" y="88" width="248" height="122" rx="3" fill="#F4EDE5" stroke="#8C624C" strokeWidth="2.2" />
            <rect x="206" y="98" width="228" height="102" fill="none" stroke="#1E6F7A" strokeWidth="1.2" strokeDasharray="4 3" />
            <ellipse cx="320" cy="149" rx="52" ry="26" fill="none" stroke="#8C624C" strokeWidth="0.9" opacity="0.55" />
          </g>

          {/* 大型上げ下げ窓（サッシュウィンドウ）＋左右ドレープカーテン */}
          <g>
            <rect x="194" y="36" width="252" height="18" rx="2" fill="#C4E4E8" stroke="#1E6F7A" strokeWidth="1.8" />
            {[257, 320, 383].map((x) => (
              <line key={x} x1={x} y1="36" x2={x} y2="54" stroke="#1E6F7A" strokeWidth="1.2" />
            ))}
            <line x1="194" y1="45" x2="446" y2="45" stroke="#FFFFFF" strokeWidth="1.4" />
            {/* ドレープカーテン */}
            <path d="M 184 52 Q 204 60 220 52 L 214 66 Q 198 62 184 68 Z" fill="#1E6F7A" opacity="0.82" />
            <path d="M 456 52 Q 436 60 420 52 L 426 66 Q 442 62 456 68 Z" fill="#1E6F7A" opacity="0.82" />
            <text x="320" y="24" textAnchor="middle" fill="#14525B" fontSize="10.5" fontWeight="700">
              大型上げ下げ窓＋カーテン（明るい自然光）
            </text>
          </g>

          {/* 窓から差し込む光 */}
          <polygon points="200,54 440,54 494,200 146,200" fill="url(#fm-daylight-cone2)" />

          {/* 左壁：石造マントルピース＆炉床（暖炉） */}
          <g>
            <rect x="56" y="102" width="26" height="90" rx="2" fill="#CFC4B8" stroke="#6E4B3A" strokeWidth="1.8" />
            <rect x="74" y="116" width="20" height="62" fill="#6E4B3A" stroke="#2B211B" strokeWidth="1.2" />
            {/* 炉格子 */}
            <rect x="82" y="124" width="12" height="46" fill="#3B2B23" />
            <motion.ellipse
              cx="88"
              cy="147"
              rx="6"
              ry="14"
              fill="#F2A45A"
              initial={false}
              animate={{ opacity: isFrontStage ? 0.25 : 0.92, scaleY: isFrontStage ? 0.7 : 1 }}
              transition={{ duration: 0.45 }}
              style={{ transformOrigin: '88px 147px' }}
            />
            <text x="38" y="147" textAnchor="middle" fill="#6E4B3A" fontSize="9.5" fontWeight="700" transform="rotate(-90 38 147)">
              石造暖炉
            </text>
          </g>

          {/* 右壁：金縁壁面鏡（ピアグラス）＋左右の燭台 */}
          <g>
            <rect x="562" y="98" width="16" height="96" rx="2" fill="#D5ECEF" stroke="#8C624C" strokeWidth="2.4" />
            <line x1="566" y1="104" x2="566" y2="188" stroke="#FFFFFF" strokeWidth="2" />
            <circle cx="560" cy="92" r="3.5" fill="#E8C988" stroke="#8C624C" strokeWidth="1" />
            <circle cx="560" cy="200" r="3.5" fill="#E8C988" stroke="#8C624C" strokeWidth="1" />
            <text x="602" y="146" textAnchor="middle" fill="#14525B" fontSize="9.5" fontWeight="700" transform="rotate(90 602 146)">
              壁面鏡・燭台
            </text>
          </g>

          {/* 右上隅：コーナー・チャイナ・カップボード（白磁陳列棚） */}
          <g>
            <polygon points="566,52 518,52 566,100" fill="#F5F0E8" stroke="#8C624C" strokeWidth="1.5" />
            <circle cx="548" cy="64" r="4" fill="#FFFFFF" stroke="#1E6F7A" strokeWidth="1" />
            <circle cx="556" cy="76" r="3.5" fill="#FFFFFF" stroke="#1E6F7A" strokeWidth="1" />
            <text x="536" y="76" textAnchor="end" fill="#6E4B3A" fontSize="7.5" fontWeight="600">
              磁器棚
            </text>
          </g>

          {/* 下壁：台所へ通じる開き戸 */}
          <g>
            <line x1="274" y1="258" x2="366" y2="258" stroke="#FFFFFF" strokeWidth="6" />
            <path d="M 274 252 A 44 44 0 0 1 318 208" fill="none" stroke="#8C624C" strokeWidth="1.1" strokeDasharray="3 3" />
            <line x1="274" y1="252" x2="318" y2="252" stroke="#6E4B3A" strokeWidth="2.4" />
            <text x="320" y="276" textAnchor="middle" fill="#5E5148" fontSize="9.5">
              台所へ続く扉（お湯を運ぶ動線）
            </text>
          </g>

          {/* 焦点ハイライト */}
          <motion.circle
            cx="106"
            cy="147"
            r="60"
            fill="url(#fm-hearth-focus2)"
            stroke="#8C624C"
            strokeWidth="1.6"
            strokeDasharray="4 4"
            initial={false}
            animate={{ opacity: isFrontStage ? 0.14 : 1, scale: isFrontStage ? 0.72 : 1 }}
            transition={{ duration: 0.55 }}
            style={{ transformOrigin: '106px 147px' }}
          />
          <motion.circle
            cx="320"
            cy="148"
            r="78"
            fill="url(#fm-tea-focus2)"
            stroke="#1E6F7A"
            strokeWidth="1.8"
            strokeDasharray="5 4"
            initial={false}
            animate={{ opacity: isFrontStage ? 1 : 0, scale: isFrontStage ? 1 : 0.6 }}
            transition={{ duration: 0.55 }}
            style={{ transformOrigin: '320px 148px' }}
          />

          {/* 光の反射ライン */}
          <motion.path
            d="M 320 54 L 320 138 L 562 146 L 348 152"
            fill="none"
            stroke="#5FA8B0"
            strokeWidth="1.6"
            strokeDasharray="4 4"
            initial={false}
            animate={{ opacity: isFrontStage ? 0.95 : 0.2 }}
            transition={{ duration: 0.45 }}
          />

          {/* 背もたれ付きジョージアン様式椅子 4脚 */}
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
              <rect x="-13" y="-11" width="26" height="22" rx="4" fill="#F2F9FA" stroke="#6E4B3A" strokeWidth="1.4" />
              <path d="M -13 -8 Q 0 -15 13 -8" fill="none" stroke="#6E4B3A" strokeWidth="3.2" strokeLinecap="round" />
            </motion.g>
          ))}

          {/* 可動式ティーテーブル（マホガニー＋立ち上がり縁＋茶盆＋銀ケトル＋磁器茶碗） */}
          <motion.g
            initial={false}
            animate={{ x: isFrontStage ? 320 : 178, y: isFrontStage ? 148 : 200 }}
            transition={{ duration: 0.68, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* 立ち上がり縁のあるマホガニー天板 */}
            <rect x="-48" y="-28" width="96" height="56" rx="5" fill="#9E7359" stroke="#5A3C2B" strokeWidth="2" />
            <rect x="-43" y="-23" width="86" height="46" rx="3" fill="#B68B6F" stroke="#F5E8D8" strokeWidth="1" />
            {/* 給仕盆（トレイ） */}
            <ellipse cx="0" cy="0" rx="34" ry="18" fill="#E6F2F4" stroke="#1E6F7A" strokeWidth="1.2" />
            {/* 白磁茶碗と受け皿×3 */}
            <circle cx="-18" cy="-5" r="5.5" fill="#FFFFFF" stroke="#1E6F7A" strokeWidth="1" />
            <circle cx="-18" cy="-5" r="2.6" fill="#B2D8DC" />
            <circle cx="-4" cy="-9" r="5.5" fill="#FFFFFF" stroke="#1E6F7A" strokeWidth="1" />
            <circle cx="-4" cy="-9" r="2.6" fill="#B2D8DC" />
            <circle cx="-14" cy="9" r="5.5" fill="#FFFFFF" stroke="#1E6F7A" strokeWidth="1" />
            <circle cx="-14" cy="9" r="2.6" fill="#B2D8DC" />
            {/* 銀ケトル＋急須 */}
            <circle cx="14" cy="-4" r="8" fill="#E5EFF1" stroke="#14525B" strokeWidth="1.3" />
            <circle cx="12" cy="-6" r="2" fill="#FFFFFF" />
            <circle cx="12" cy="10" r="5.5" fill="#D48464" stroke="#6E4B3A" strokeWidth="1" />
            <text x="0" y="40" textAnchor="middle" fill="#14525B" fontSize="9.5" fontWeight="700" paintOrder="stroke" stroke="#FFFFFF" strokeWidth="3">
              {isFrontStage ? '中央のティーテーブル' : '壁際の可動式テーブル'}
            </text>
          </motion.g>

          {/* 鍵穴金具付き茶箱 */}
          <motion.g
            initial={false}
            animate={{ x: isFrontStage ? 426 : 100, y: isFrontStage ? 210 : 210 }}
            transition={{ duration: 0.68, ease: [0.22, 1, 0.36, 1] }}
          >
            <rect x="-13" y="-9" width="26" height="18" rx="2" fill="#6E4B3A" stroke="#2B211B" strokeWidth="1.3" />
            <rect x="-3" y="-2" width="6" height="6" rx="1" fill="#E8C988" />
            <circle cx="0" cy="0.5" r="1.2" fill="#2B211B" />
            <text x="0" y="21" textAnchor="middle" fill="#6E4B3A" fontSize="8.5" fontWeight="700" paintOrder="stroke" stroke="#FFFFFF" strokeWidth="2.8">
              鍵付茶箱
            </text>
          </motion.g>

          <text x="320" y="300" textAnchor="middle" fill="#5E5148" fontSize="9.5">
            {isFrontStage
              ? '窓の光と鏡の反射により、茶卓上の白磁と銀器を明るく可視化した'
              : '日常時はテーブルを壁際へ退避させ、暖炉を軸とする居間として利用した'}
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
          className="rounded-lg bg-white border border-[#B2D8DC] p-4 sm:p-5 space-y-2.5"
        >
          <p className="text-xs sm:text-sm font-semibold text-[#14525B] flex items-center gap-1.5">
            <ArrowRightLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>
              {isFrontStage ? '来客時：ティータイムの表舞台（Front Stage）' : '日常時：暖炉を軸とする多目的居間'}
            </span>
          </p>
          <p className="text-sm leading-[1.8] text-[#4A3E36]">
            {isFrontStage
              ? '軽量なテーブルを窓際・中央へ引き出し、茶器一式を並べることで空間の中心軸が暖炉から茶卓へと切り替わります。大型窓と鏡の反射光が清潔感と一家の品格を視覚化しました。'
              : '3〜6室規模の中流住宅では専用の喫茶室を設けにくいため、可動式家具と壁面鏡の組み合わせによって同一の部屋を柔軟に接客空間へ転換していました。'}
          </p>
          <div className="grid grid-cols-2 gap-2.5 pt-2.5 border-t border-[#E2F2F4] text-xs">
            <div className="rounded bg-[#F2F9FA] px-3 py-2">
              <span className="block text-[#5E5148]">ロンドンの鏡所有率（通期）</span>
              <span className="font-bold text-[#14525B] tabular-nums">{londonMirrorOverall}%</span>
            </div>
            <div className="rounded bg-[#F2F9FA] px-3 py-2">
              <span className="block text-[#5E5148]">富裕商人の鏡所有率（1725年）</span>
              <span className="font-bold text-[#1E6F7A] tabular-nums">
                {latestTrend.wealthyMerchantMirror}%
              </span>
            </div>
          </div>
          <p className="text-xs text-[#6E4B3A]">
            典拠：Lorna Weatherill (1988) Tables 2.2, 3.3／Matthew Craske (2016/2022)
          </p>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
