import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Box } from 'lucide-react';
import { HAKOGAKI_LAYERS } from '../../data/artifacts';
import { ARCHIVE_SOURCES } from '../../data/sources';
import { ExternalSourceCard } from '../common/ExternalSourceCard';

export function HakogakiUnpack() {
  const [unpackLevel, setUnpackLevel] = useState(2);

  const sonyuSource = ARCHIVE_SOURCES.find((s) => s.id === 'jp-sonyu-eboshi');
  const activeLayer =
    HAKOGAKI_LAYERS.find((layer) => layer.order === Math.max(1, unpackLevel)) ??
    HAKOGAKI_LAYERS[0];

  const middleLift = unpackLevel >= 2 ? 46 : 0;
  const innerLift = unpackLevel >= 3 ? 92 : 0;
  const bowlLift = unpackLevel >= 4 ? 142 : 0;

  return (
    <div className="space-y-4 pt-6 border-t border-[#C2D6BC]">
      <div className="space-y-1">
        <p className="text-xs font-semibold text-[#334E30] flex items-center gap-2">
          <span className="h-px w-5 bg-[#4A6B46]" aria-hidden="true" />
          <span>日本｜来歴の重層化</span>
        </p>
        <h3 className="font-heading-jp jp-heading-wrap text-lg sm:text-xl font-semibold text-[#2B211B] flex items-center gap-2">
          <Box className="w-4 h-4 text-[#4A6B46]" aria-hidden="true" />
          <span>箱書アンパック：黒茶碗「烏帽子」</span>
        </h3>
        <p className="text-sm leading-[1.8] text-[#4A3E36]">
          新作の茶碗に歴代家元が箱書（極書・鑑定）を書き継ぐことで、由緒と市場価値が重層的に形成されました。スライダーで桐箱の層を展開できます。
        </p>
      </div>

      <div className="rounded-lg bg-white border border-[#C2D6BC] px-4 py-3 space-y-2 shadow-xs">
        <div className="flex items-center justify-between text-xs">
          <span className="text-[#5E5148] font-medium">展開ステップ</span>
          <span className="text-[#334E30] font-semibold">
            {unpackLevel === 0 ? '閉じた外箱' : `${unpackLevel}. ${activeLayer.layerName}`}
          </span>
        </div>
        <input
          type="range"
          min={0}
          max={4}
          step={1}
          value={unpackLevel}
          onChange={(e) => setUnpackLevel(Number(e.target.value))}
          aria-label="箱書3層の展開スライダー"
          className="w-full h-2 rounded-lg appearance-none bg-[#E6F0E3] accent-[#4A6B46] cursor-pointer"
        />
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 pt-1">
          {HAKOGAKI_LAYERS.map((layer) => {
            const active = unpackLevel === layer.order;
            return (
              <button
                key={layer.id}
                type="button"
                onClick={() => setUnpackLevel(layer.order)}
                aria-pressed={active}
                className={[
                  'px-2 py-1.5 rounded-md border text-[11px] font-medium transition-all',
                  active
                    ? 'bg-[#4A6B46] border-[#4A6B46] text-white'
                    : 'bg-[#FAF8F5] border-[#DFD3C6] text-[#5E5148] hover:border-[#4A6B46] hover:text-[#2B211B]',
                ].join(' ')}
              >
                {layer.order}. {layer.layerName}
              </button>
            );
          })}
        </div>
      </div>

      {/* 『宗入黒茶碗 烏帽子 歴代箱書』に基づく桐箱＋墨書プレート＋黒楽茶碗モデル */}
      <div className="rounded-xl bg-white border border-[#C2D6BC] p-3 sm:p-4 shadow-xs">
        <svg
          viewBox="0 0 500 340"
          className="w-full h-auto block"
          role="img"
          aria-label="外箱・中箱・内箱・黒茶碗烏帽子本体の重層構造。桐箱の桟と真田紐、歴代家元の縦書き箱書、筒形の黒楽茶碗。"
        >
          <defs>
            <pattern id="paulownia-grain" width="28" height="10" patternUnits="userSpaceOnUse">
              <path d="M 0 5 Q 14 2 28 5" fill="none" stroke="#B69977" strokeWidth="0.6" opacity="0.45" />
            </pattern>
            <radialGradient id="raku-glaze" cx="35%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#4F453E" />
              <stop offset="55%" stopColor="#26201C" />
              <stop offset="100%" stopColor="#14110F" />
            </radialGradient>
            <linearGradient id="raku-rim" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#3D342E" />
              <stop offset="50%" stopColor="#5C5047" />
              <stop offset="100%" stopColor="#2E2722" />
            </linearGradient>
          </defs>

          <ellipse cx="250" cy="296" rx="178" ry="18" fill="#F4F8F2" />

          {/* === 1. 外箱（桐箱・桟・真田紐・縦書き箱書プレート） === */}
          <motion.g
            initial={false}
            animate={{ y: 214 }}
            transition={{ duration: 0.45 }}
            style={{ cursor: 'pointer' }}
            onClick={() => setUnpackLevel(1)}
          >
            {/* 本体 */}
            <rect
              x="72"
              y="26"
              width="356"
              height="60"
              rx="2"
              fill="#D4BB9B"
              stroke={unpackLevel === 1 ? '#4A6B46' : '#8C624C'}
              strokeWidth={unpackLevel === 1 ? 2.5 : 1.3}
            />
            <rect x="72" y="26" width="356" height="60" fill="url(#paulownia-grain)" />
            {/* 蓋の桟（両端） */}
            <rect x="72" y="26" width="16" height="60" fill="#C4A682" stroke="#8C624C" strokeWidth="0.9" />
            <rect x="412" y="26" width="16" height="60" fill="#C4A682" stroke="#8C624C" strokeWidth="0.9" />
            {/* 蓋と身の合わせ線 */}
            <line x1="72" y1="42" x2="428" y2="42" stroke="#8C624C" strokeWidth="1.4" />
            {/* 真田紐（縦の結び紐） */}
            <rect x="242" y="26" width="16" height="60" fill="#5F755B" opacity="0.88" />
            <line x1="246" y1="26" x2="246" y2="86" stroke="#DCE6D8" strokeWidth="1" />
            <line x1="254" y1="26" x2="254" y2="86" stroke="#DCE6D8" strokeWidth="1" />
            {/* 縦書き墨書風ラベル（外箱裏） */}
            <rect x="108" y="47" width="118" height="31" rx="2" fill="#F6EFE2" stroke="#9C8466" strokeWidth="0.9" />
            <text x="167" y="61" textAnchor="middle" fill="#2B211B" fontSize="10" fontWeight="700" className="font-heading-jp">
              外箱「了々外箱極」
            </text>
            <text x="167" y="74" textAnchor="middle" fill="#5E5148" fontSize="8.2">
              13代 即中斎
            </text>
            {/* 朱印アクセント */}
            <rect x="210" y="64" width="10" height="10" fill="none" stroke="#9E3B33" strokeWidth="1.2" />
            <circle cx="215" cy="69" r="2" fill="#9E3B33" opacity="0.7" />
            <text x="342" y="64" textAnchor="middle" fill="#5E5148" fontSize="8.5" fontWeight="600">
              桐外箱（最も外側で保証）
            </text>
          </motion.g>

          {/* === 2. 中箱 === */}
          <motion.g
            initial={false}
            animate={{ y: 204 - middleLift, opacity: unpackLevel >= 2 ? 1 : 0.22 }}
            transition={{ duration: 0.48 }}
            style={{ cursor: 'pointer' }}
            onClick={() => setUnpackLevel(2)}
          >
            <rect
              x="104"
              y="26"
              width="292"
              height="48"
              rx="2"
              fill="#E2CFAF"
              stroke={unpackLevel === 2 ? '#4A6B46' : '#8C624C'}
              strokeWidth={unpackLevel === 2 ? 2.5 : 1.2}
            />
            <rect x="104" y="26" width="292" height="48" fill="url(#paulownia-grain)" />
            <rect x="104" y="26" width="12" height="48" fill="#D1B793" stroke="#8C624C" strokeWidth="0.8" />
            <rect x="384" y="26" width="12" height="48" fill="#D1B793" stroke="#8C624C" strokeWidth="0.8" />
            <line x1="104" y1="38" x2="396" y2="38" stroke="#8C624C" strokeWidth="1.2" />
            {/* 箱書プレート */}
            <rect x="132" y="42" width="150" height="26" rx="2" fill="#FAF5EA" stroke="#9C8466" strokeWidth="0.8" />
            <text x="207" y="54" textAnchor="middle" fill="#2B211B" fontSize="10" fontWeight="700" className="font-heading-jp">
              中箱「覚々箱書付」
            </text>
            <text x="207" y="65" textAnchor="middle" fill="#5E5148" fontSize="8">
              9代 了々斎 極
            </text>
            <rect x="268" y="54" width="8" height="8" fill="none" stroke="#9E3B33" strokeWidth="1.1" />
            <text x="334" y="57" textAnchor="middle" fill="#5E5148" fontSize="8">
              先代の書付を継承
            </text>
          </motion.g>

          {/* === 3. 内箱（甲「烏帽子」／裏「ゑほし」） === */}
          <motion.g
            initial={false}
            animate={{ y: 194 - innerLift, opacity: unpackLevel >= 3 ? 1 : 0.16 }}
            transition={{ duration: 0.5 }}
            style={{ cursor: 'pointer' }}
            onClick={() => setUnpackLevel(3)}
          >
            <rect
              x="138"
              y="26"
              width="224"
              height="44"
              rx="2"
              fill="#EFE2CC"
              stroke={unpackLevel === 3 ? '#4A6B46' : '#8C624C'}
              strokeWidth={unpackLevel === 3 ? 2.5 : 1.1}
            />
            <rect x="138" y="26" width="224" height="44" fill="url(#paulownia-grain)" />
            <line x1="138" y1="36" x2="362" y2="36" stroke="#8C624C" strokeWidth="1.1" />
            {/* 蓋甲・蓋裏の2枚表示（実物図版を参照） */}
            <rect x="150" y="40" width="98" height="25" rx="1.5" fill="#FFFDF8" stroke="#A68D6F" strokeWidth="0.8" />
            <text x="199" y="51" textAnchor="middle" fill="#2B211B" fontSize="9.5" fontWeight="700" className="font-heading-jp">
              甲「烏帽子」
            </text>
            <text x="199" y="62" textAnchor="middle" fill="#5E5148" fontSize="7.8">
              6代 覚々斎
            </text>
            <rect x="254" y="40" width="96" height="25" rx="1.5" fill="#FFFDF8" stroke="#A68D6F" strokeWidth="0.8" />
            <text x="302" y="51" textAnchor="middle" fill="#2B211B" fontSize="9.5" fontWeight="700" className="font-heading-jp">
              裏「ゑほし」
            </text>
            <text x="302" y="62" textAnchor="middle" fill="#5E5148" fontSize="7.8">
              花押・極書
            </text>
          </motion.g>

          {/* === 4. 黒茶碗 銘「烏帽子」（楽家4代 宗入）の器形を精細描写 === */}
          <motion.g
            initial={false}
            animate={{
              y: 162 - bowlLift,
              opacity: unpackLevel >= 4 ? 1 : 0.1,
              scale: unpackLevel >= 4 ? 1.08 : 0.88,
            }}
            transition={{ duration: 0.52 }}
            style={{ transformOrigin: '250px 58px', cursor: 'pointer' }}
            onClick={() => setUnpackLevel(4)}
          >
            {/* 落ち影 */}
            <ellipse cx="250" cy="86" rx="34" ry="7" fill="#2B211B" opacity="0.22" />
            {/* 低い高台 */}
            <path d="M 226 76 L 228 84 Q 250 88 272 84 L 274 76 Z" fill="#1F1A16" stroke="#3D342E" strokeWidth="1" />
            {/* やや縦長の筒形〜腰へ締まる胴（実物器形の再現） */}
            <path
              d="M 210 34 C 209 48 210 62 218 72 C 224 79 236 81 250 81 C 264 81 276 79 282 72 C 290 62 291 48 290 34 Z"
              fill="url(#raku-glaze)"
              stroke="#4A6B46"
              strokeWidth="1.8"
            />
            {/* 釉薬のマットな光沢・ゆらぎ */}
            <path d="M 222 42 Q 220 58 228 69" fill="none" stroke="#6E6259" strokeWidth="3.5" strokeLinecap="round" opacity="0.32" />
            <ellipse cx="268" cy="54" rx="5" ry="12" fill="#3C352F" opacity="0.3" />
            {/* やわらかな口縁 */}
            <ellipse cx="250" cy="34" rx="40" ry="10.5" fill="url(#raku-rim)" stroke="#6E6259" strokeWidth="1.1" />
            <ellipse cx="250" cy="34" rx="33" ry="7" fill="#14110F" />
            {/* 見込みのほのかなハイライト */}
            <path d="M 230 35 Q 250 40 270 35" fill="none" stroke="#4D433B" strokeWidth="1" opacity="0.55" />
            <text x="250" y="12" textAnchor="middle" fill="#334E30" fontSize="11.5" fontWeight="700">
              黒茶碗 銘「烏帽子」（楽家4代 宗入）
            </text>
          </motion.g>

          <text x="250" y="328" textAnchor="middle" fill="#5E5148" fontSize="9.5">
            代が重なるごとに桐箱と墨書が増えて、歴史と価値が積み上がりました
          </text>
        </svg>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeLayer.id}
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -5 }}
          transition={{ duration: 0.2 }}
          className="rounded-lg bg-white border border-[#C2D6BC] p-4 sm:p-5 space-y-2 shadow-xs"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-sm font-semibold text-[#2B211B]">
              {activeLayer.layerName}：{activeLayer.inscription}
            </p>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-[#E6F0E3] text-[#334E30] font-medium">
              {activeLayer.author}（{activeLayer.era}）
            </span>
          </div>
          <p className="text-sm leading-[1.8] text-[#4A3E36]">{activeLayer.description}</p>
        </motion.div>
      </AnimatePresence>

      <div className="rounded-lg bg-[#F5F0E8] border border-[#DFD3C6] p-3.5 text-xs leading-[1.75] text-[#4A3E36]">
        <strong className="text-[#6E4B3A]">同時代批判：</strong>
        家元の書付による道具価格の高騰に対しては、同時代の藪内竹心（『源流茶話』等）をはじめとする批判的言説も存在しました（神津 2009／熊倉ほか 2014 参照）。
      </div>

      {sonyuSource?.url && (
        <ExternalSourceCard
          theme="jp"
          licenseLabel="公式図版"
          repositoryOrId={sonyuSource.author}
          title={sonyuSource.title}
          subtitle={sonyuSource.publicationInfo}
          url={sonyuSource.url}
        />
      )}
    </div>
  );
}
