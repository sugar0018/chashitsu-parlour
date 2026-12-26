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

  const middleLift = unpackLevel >= 2 ? 42 : 0;
  const innerLift = unpackLevel >= 3 ? 82 : 0;
  const bowlLift = unpackLevel >= 4 ? 120 : 0;

  return (
    <div className="space-y-4 pt-6 border-t border-[#C2D6BC]">
      <div className="space-y-1">
        <p className="text-xs font-semibold text-[#334E30] flex items-center gap-2">
          <span className="h-px w-5 bg-[#4A6B46]" aria-hidden="true" />
          <span>日本｜箱書の重なり</span>
        </p>
        <h3 className="font-heading-jp text-lg sm:text-xl font-semibold text-[#2B211B] flex items-center gap-2">
          <Box className="w-4 h-4 text-[#4A6B46]" aria-hidden="true" />
          <span>箱書アンパック：黒茶碗「烏帽子」</span>
        </h3>
        <p className="text-xs leading-relaxed text-[#5E5148]">
          新しい茶碗に歴代の家元が箱書き（鑑定のサイン）を重ねていくことで、由緒が作られました。スライダーで箱を開けてみましょう。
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

      <div className="rounded-xl bg-white border border-[#C2D6BC] p-3 sm:p-4 shadow-xs">
        <svg
          viewBox="0 0 460 320"
          className="w-full h-auto block"
          role="img"
          aria-label="外箱・中箱・内箱・黒茶碗烏帽子本体の重層構造"
        >
          <ellipse cx="230" cy="240" rx="165" ry="38" fill="#F4F8F2" />

          {/* 外箱 */}
          <motion.g
            initial={false}
            animate={{ y: 120 }}
            transition={{ duration: 0.5 }}
            style={{ cursor: 'pointer' }}
            onClick={() => setUnpackLevel(1)}
          >
            <polygon
              points="76,120 230,90 384,120 230,152"
              fill={unpackLevel === 1 ? '#D6C0A5' : '#C9B193'}
              stroke={unpackLevel === 1 ? '#4A6B46' : '#8C624C'}
              strokeWidth={unpackLevel === 1 ? 2.4 : 1.2}
            />
            <polygon points="76,120 230,152 230,180 76,148" fill="#B59B7B" stroke="#8C624C" strokeWidth="1" />
            <polygon points="230,152 384,120 384,148 230,180" fill="#9E8262" stroke="#8C624C" strokeWidth="1" />
            <text
              x="230"
              y="129"
              textAnchor="middle"
              fill="#2B211B"
              fontSize="10"
              fontWeight="700"
              paintOrder="stroke"
              stroke="#FFFFFF"
              strokeWidth="3"
              strokeLinejoin="round"
            >
              外箱：「了々外箱極」（13代 即中斎）
            </text>
          </motion.g>

          {/* 中箱 */}
          <motion.g
            initial={false}
            animate={{ y: 112 - middleLift, opacity: unpackLevel >= 2 ? 1 : 0.2 }}
            transition={{ duration: 0.5 }}
            style={{ cursor: 'pointer' }}
            onClick={() => setUnpackLevel(2)}
          >
            <polygon
              points="100,118 230,92 360,118 230,145"
              fill={unpackLevel === 2 ? '#E2D0B7' : '#D5C2A8'}
              stroke={unpackLevel === 2 ? '#4A6B46' : '#8C624C'}
              strokeWidth={unpackLevel === 2 ? 2.4 : 1.1}
            />
            <polygon points="100,118 230,145 230,168 100,142" fill="#C4AD8E" stroke="#8C624C" strokeWidth="0.9" />
            <polygon points="230,145 360,118 360,142 230,168" fill="#AD9474" stroke="#8C624C" strokeWidth="0.9" />
            <text
              x="230"
              y="126"
              textAnchor="middle"
              fill="#2B211B"
              fontSize="10"
              fontWeight="700"
              paintOrder="stroke"
              stroke="#FFFFFF"
              strokeWidth="3"
              strokeLinejoin="round"
            >
              中箱：「覚々箱書付」（9代 了々斎）
            </text>
          </motion.g>

          {/* 内箱 */}
          <motion.g
            initial={false}
            animate={{ y: 102 - innerLift, opacity: unpackLevel >= 3 ? 1 : 0.14 }}
            transition={{ duration: 0.5 }}
            style={{ cursor: 'pointer' }}
            onClick={() => setUnpackLevel(3)}
          >
            <polygon
              points="126,116 230,96 334,116 230,138"
              fill={unpackLevel === 3 ? '#F2E6D4' : '#E6D6BE'}
              stroke={unpackLevel === 3 ? '#4A6B46' : '#8C624C'}
              strokeWidth={unpackLevel === 3 ? 2.4 : 1.1}
            />
            <polygon points="126,116 230,138 230,158 126,136" fill="#D9C5A8" stroke="#8C624C" strokeWidth="0.8" />
            <polygon points="230,138 334,116 334,136 230,158" fill="#C2AB8A" stroke="#8C624C" strokeWidth="0.8" />
            <text
              x="230"
              y="123"
              textAnchor="middle"
              fill="#2B211B"
              fontSize="9.5"
              fontWeight="700"
              paintOrder="stroke"
              stroke="#FFFFFF"
              strokeWidth="3"
              strokeLinejoin="round"
            >
              内箱：甲「烏帽子」／裏「ゑほし」（6代 覚々斎）
            </text>
          </motion.g>

          {/* 黒茶碗本体 */}
          <motion.g
            initial={false}
            animate={{
              y: 96 - bowlLift,
              opacity: unpackLevel >= 4 ? 1 : 0.08,
              scale: unpackLevel >= 4 ? 1.06 : 0.9,
            }}
            transition={{ duration: 0.52 }}
            style={{ transformOrigin: '230px 128px', cursor: 'pointer' }}
            onClick={() => setUnpackLevel(4)}
          >
            <ellipse cx="230" cy="142" rx="22" ry="6" fill="#2B211B" opacity="0.22" />
            <path d="M 192 98 C 190 132 206 144 230 144 C 254 144 270 132 268 98 Z" fill="#2B211B" stroke="#4A6B46" strokeWidth="2" />
            <ellipse cx="230" cy="98" rx="38" ry="10" fill="#413731" stroke="#6E4B3A" strokeWidth="1.2" />
            <ellipse cx="230" cy="98" rx="30" ry="6.5" fill="#1C1714" />
            <text x="230" y="79" textAnchor="middle" fill="#334E30" fontSize="11" fontWeight="700">
              黒茶碗 銘「烏帽子」（楽家4代 宗入）
            </text>
          </motion.g>

          <text x="230" y="308" textAnchor="middle" fill="#5E5148" fontSize="9.5">
            代が重なるごとに箱が増えて、歴史と価値が積み上がりました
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
          className="rounded-lg bg-white border border-[#C2D6BC] p-4 space-y-1.5 shadow-xs"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-sm font-semibold text-[#2B211B]">
              {activeLayer.layerName}：{activeLayer.inscription}
            </p>
            <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-[#E6F0E3] text-[#334E30] font-medium">
              {activeLayer.author}（{activeLayer.era}）
            </span>
          </div>
          <p className="text-xs leading-[1.75] text-[#4A3E36]">{activeLayer.description}</p>
        </motion.div>
      </AnimatePresence>

      <div className="rounded-lg bg-[#F5F0E8] border border-[#DFD3C6] p-3 text-[11px] leading-relaxed text-[#5E5148]">
        <strong className="text-[#6E4B3A]">ひとこと：</strong>
        こうした書付で道具が高額になりすぎることには、同時代の藪内竹心らから批判もありました。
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
