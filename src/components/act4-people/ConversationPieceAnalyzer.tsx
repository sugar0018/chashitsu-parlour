import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, RotateCcw } from 'lucide-react';
import { CONVERSATION_PIECES, type ConversationPieceAnalysis } from '../../data/artifacts';
import { ExternalSourceCard } from '../common/ExternalSourceCard';

function PaintingCompositionSvg({ pieceId, gazeKey }: { pieceId: string; gazeKey: number }) {
  return (
    <svg
      viewBox="0 0 800 500"
      className="w-full h-full block"
      role="img"
      aria-label={`${pieceId} の構図模式図`}
    >
      <rect width="800" height="500" fill="#F2F9FA" />
      <rect x="14" y="14" width="772" height="472" fill="#FFFFFF" stroke="#5FA8B0" strokeWidth="2" />
      <text x="400" y="42" textAnchor="middle" fill="#5E5148" fontSize="13" fontWeight="600">
        構図模式図（実物の絵画は下の美術館リンクから見られます）
      </text>

      {pieceId === 'hogarth-strode' && (
        <g>
          <rect x="44" y="96" width="128" height="230" fill="#A37B59" stroke="#6E4B3A" strokeWidth="2" />
          {[132, 168, 204, 240, 276].map((y) => (
            <line key={y} x1="48" y1={y} x2="168" y2={y} stroke="#6E4B3A" strokeWidth="3" />
          ))}
          <text x="108" y="84" textAnchor="middle" fill="#6E4B3A" fontSize="12" fontWeight="600">
            左奥：書棚
          </text>

          <rect x="610" y="84" width="144" height="42" rx="6" fill="#F2F9FA" stroke="#1E6F7A" strokeWidth="1.2" strokeDasharray="4 3" />
          <text x="682" y="110" textAnchor="middle" fill="#14525B" fontSize="11" fontWeight="600">
            暖炉は描かれていません
          </text>

          <ellipse cx="430" cy="316" rx="74" ry="20" fill="#FFFFFF" stroke="#1E6F7A" strokeWidth="2.5" />
          <line x1="430" y1="336" x2="430" y2="416" stroke="#6E4B3A" strokeWidth="6" />
          <line x1="430" y1="396" x2="394" y2="424" stroke="#6E4B3A" strokeWidth="5" />
          <line x1="430" y1="396" x2="466" y2="424" stroke="#6E4B3A" strokeWidth="5" />
          <ellipse cx="404" cy="310" rx="14" ry="12" fill="#E2F2F4" stroke="#1E6F7A" strokeWidth="1.4" />
          <text x="430" y="446" textAnchor="middle" fill="#14525B" fontSize="12" fontWeight="700">
            中央：軽いティーテーブル
          </text>

          <ellipse cx="112" cy="340" rx="28" ry="62" fill="#5E5148" opacity="0.16" />
          <ellipse cx="248" cy="316" rx="30" ry="72" fill="#1E6F7A" opacity="0.18" />
          <ellipse cx="368" cy="278" rx="24" ry="56" fill="#8C624C" opacity="0.2" />
          <ellipse cx="536" cy="314" rx="34" ry="68" fill="#F2F9FA" stroke="#5FA8B0" strokeWidth="1.8" />
          <ellipse cx="664" cy="306" rx="28" ry="76" fill="#6E4B3A" opacity="0.16" />

          <rect x="524" y="388" width="44" height="30" rx="2" fill="#6E4B3A" stroke="#2B211B" strokeWidth="1.4" />
          <circle cx="546" cy="402" r="2.5" fill="#F5E1B5" />
          <text x="546" y="434" textAnchor="middle" fill="#6E4B3A" fontSize="10" fontWeight="600">
            茶箱
          </text>

          <motion.path
            key={gazeKey}
            d="M 108 160 Q 178 232 248 278 Q 332 308 422 314"
            fill="none"
            stroke="#6E4B3A"
            strokeWidth="3.5"
            strokeDasharray="8 6"
            initial={{ pathLength: 0, opacity: 0.3 }}
            animate={{ pathLength: 1, opacity: 0.95 }}
            transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          />
          <polygon points="416,307 432,315 416,323" fill="#6E4B3A" />
          <rect x="196" y="180" width="204" height="28" rx="14" fill="#6E4B3A" />
          <text x="298" y="199" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="600">
            視線の流れ：書棚 → 主人 → 茶卓
          </text>
        </g>
      )}

      {pieceId === 'van-aken-family' && (
        <g>
          <rect x="64" y="72" width="44" height="368" fill="#E8F1F2" stroke="#5FA8B0" strokeWidth="1.5" />
          <rect x="650" y="72" width="44" height="368" fill="#E8F1F2" stroke="#5FA8B0" strokeWidth="1.5" />
          <rect x="190" y="370" width="66" height="44" rx="3" fill="#6E4B3A" stroke="#2B211B" strokeWidth="1.8" />
          <rect x="210" y="346" width="22" height="26" rx="2" fill="#A37B59" stroke="#4F3424" strokeWidth="1.4" />
          <text x="224" y="432" textAnchor="middle" fill="#6E4B3A" fontSize="11" fontWeight="600">
            開いた茶箱・茶筒
          </text>

          <rect x="278" y="302" width="256" height="16" rx="3" fill="#8C624C" stroke="#4F3424" strokeWidth="2" />
          <rect x="296" y="318" width="12" height="96" fill="#6E4B3A" />
          <rect x="504" y="318" width="12" height="96" fill="#6E4B3A" />
          <ellipse cx="408" cy="294" rx="18" ry="14" fill="#5FA8B0" />

          <ellipse cx="192" cy="306" rx="34" ry="74" fill="#1E6F7A" opacity="0.16" />
          <ellipse cx="408" cy="292" rx="32" ry="76" fill="#E2F2F4" stroke="#5FA8B0" strokeWidth="1.6" />
          <ellipse cx="732" cy="298" rx="30" ry="74" fill="#8C624C" opacity="0.2" />

          <path d="M 702 278 L 460 278" fill="none" stroke="#1E6F7A" strokeWidth="2.5" strokeDasharray="6 5" />
          <polygon points="466,272 452,278 466,284" fill="#1E6F7A" />
          <text x="580" y="266" textAnchor="middle" fill="#14525B" fontSize="11" fontWeight="600">
            台所からお湯を運ぶ流れ
          </text>
        </g>
      )}

      {pieceId === 'collins-three' && (
        <g>
          {/* 暗い背景との明暗対比は作品の演出として残す */}
          <rect x="34" y="64" width="732" height="390" fill="#1F3236" rx="4" />
          <radialGradient id="collins-light-fm" cx="50%" cy="56%" r="48%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.36" />
            <stop offset="100%" stopColor="#1F3236" stopOpacity="0" />
          </radialGradient>
          <rect x="34" y="64" width="732" height="390" fill="url(#collins-light-fm)" />

          <ellipse cx="384" cy="328" rx="136" ry="26" fill="#FFFFFF" stroke="#7AC0C6" strokeWidth="2.5" />
          <ellipse cx="384" cy="306" rx="28" ry="24" fill="#E2F2F4" stroke="#1E6F7A" strokeWidth="2" />
          <ellipse cx="304" cy="316" rx="16" ry="8" fill="#FFFFFF" stroke="#1E6F7A" strokeWidth="1.4" />
          <ellipse cx="468" cy="316" rx="16" ry="8" fill="#FFFFFF" stroke="#1E6F7A" strokeWidth="1.4" />

          <ellipse cx="144" cy="286" rx="30" ry="68" fill="#F2F9FA" opacity="0.72" />
          <ellipse cx="592" cy="276" rx="38" ry="88" fill="#F2F9FA" opacity="0.78" />
          <path d="M 186 240 Q 368 180 548 232" fill="none" stroke="#7AC0C6" strokeWidth="2.2" strokeDasharray="6 4" />
          <text x="368" y="192" textAnchor="middle" fill="#E2F2F4" fontSize="12" fontWeight="600">
            同じ指先（母から娘へマナーを伝える）
          </text>
          <text x="400" y="428" textAnchor="middle" fill="#E2F2F4" fontSize="11">
            使用人がいなくても家族だけでお茶を楽しめるセット
          </text>
        </g>
      )}
    </svg>
  );
}

export function ConversationPieceAnalyzer() {
  const [pieceId, setPieceId] = useState(CONVERSATION_PIECES[0].id);
  const [selectedNodeId, setSelectedNodeId] = useState<string>(CONVERSATION_PIECES[0].nodes[0].id);
  const [gazeKey, setGazeKey] = useState(0);

  const piece: ConversationPieceAnalysis =
    CONVERSATION_PIECES.find((p) => p.id === pieceId) ?? CONVERSATION_PIECES[0];
  const activeNode = piece.nodes.find((n) => n.id === selectedNodeId) ?? piece.nodes[0];

  const handleSelectPiece = (nextId: string) => {
    const nextPiece = CONVERSATION_PIECES.find((p) => p.id === nextId);
    if (!nextPiece) return;
    setPieceId(nextId);
    setSelectedNodeId(nextPiece.nodes[0].id);
    if (nextId === 'hogarth-strode') setGazeKey((k) => k + 1);
  };

  return (
    <div className="space-y-4">
      <div className="space-y-1">
        <p className="text-xs font-semibold text-[#14525B] flex items-center gap-2">
          <span className="h-px w-5 bg-[#1E6F7A]" aria-hidden="true" />
          <span>イギリス｜家族とお茶の絵画</span>
        </p>
        <h3 className="font-heading-jp text-xl sm:text-2xl font-semibold text-[#2B211B] leading-snug">
          談話画（カンバセーション・ピース）の読み解き
        </h3>
        <p className="text-xs sm:text-[13px] leading-relaxed text-[#5E5148]">
          3つの絵の番号を押して、家族や使用人の役割分担を見てみましょう。
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-1.5" role="tablist" aria-label="談話画作品の選択">
        {CONVERSATION_PIECES.map((p) => {
          const active = p.id === piece.id;
          return (
            <button
              key={p.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => handleSelectPiece(p.id)}
              className={[
                'px-3 py-2 rounded-lg border text-left transition-all',
                active
                  ? 'bg-[#1E6F7A] border-[#1E6F7A] text-white shadow-xs'
                  : 'bg-white border-[#B2D8DC] text-[#2B211B] hover:bg-[#E2F2F4]',
              ].join(' ')}
            >
              <span className="block text-xs font-semibold leading-snug">{p.titleJa}</span>
              <span className={`block text-[10px] mt-0.5 ${active ? 'text-[#E2F2F4]' : 'text-[#5E5148]'}`}>
                {p.artist.split(' (')[0]}（{p.year}）
              </span>
            </button>
          );
        })}
      </div>

      <div className="rounded-xl overflow-hidden bg-white border border-[#B2D8DC] shadow-xs">
        <div className="px-3.5 py-2 bg-[#F2F9FA] border-b border-[#B2D8DC] flex flex-wrap items-center justify-between gap-2 text-[11px]">
          <span className="font-semibold text-[#2B211B]">
            {piece.titleJa}（{piece.titleEn}）
          </span>
          <div className="flex items-center gap-2">
            {!piece.hasFireplace && (
              <span className="px-2 py-0.5 rounded-full bg-white border border-[#B2D8DC] text-[#14525B] font-semibold">
                暖炉なし・茶卓中心
              </span>
            )}
            {piece.id === 'hogarth-strode' && (
              <button
                type="button"
                onClick={() => setGazeKey((k) => k + 1)}
                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full border border-[#8C624C] text-[#6E4B3A] bg-white hover:bg-[#F5F0E8] font-medium"
              >
                <RotateCcw className="w-3 h-3" aria-hidden="true" />
                <span>視線再生</span>
              </button>
            )}
          </div>
        </div>

        <div className="relative w-full aspect-[16/10]">
          <PaintingCompositionSvg pieceId={piece.id} gazeKey={gazeKey} />

          {piece.nodes.map((node, idx) => {
            const active = node.id === activeNode.id;
            return (
              <button
                key={node.id}
                type="button"
                onClick={() => setSelectedNodeId(node.id)}
                aria-pressed={active}
                aria-label={`ノード${idx + 1}: ${node.actor}`}
                style={{ left: `${node.xPercent}%`, top: `${node.yPercent}%` }}
                className={[
                  'absolute -translate-x-1/2 -translate-y-1/2 w-6 h-6 sm:w-8 sm:h-8 rounded-full flex items-center justify-center text-[11px] sm:text-xs font-bold border-2 transition-all shadow-md',
                  active
                    ? 'bg-[#6E4B3A] text-white border-white scale-115 ring-4 ring-[#6E4B3A]/25 z-20'
                    : 'bg-[#1E6F7A] text-white border-white hover:scale-110 z-10',
                ].join(' ')}
              >
                {idx + 1}
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {piece.nodes.map((node, idx) => {
          const active = node.id === activeNode.id;
          return (
            <button
              key={node.id}
              type="button"
              onClick={() => setSelectedNodeId(node.id)}
              aria-pressed={active}
              className={[
                'inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full border text-[11px] font-medium transition-colors',
                active
                  ? 'bg-[#1E6F7A] text-white border-[#1E6F7A]'
                  : 'bg-white text-[#2B211B] border-[#B2D8DC] hover:bg-[#E2F2F4]',
              ].join(' ')}
            >
              <span className="font-bold">{idx + 1}.</span>
              <span>{node.actor}</span>
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={`${piece.id}-${activeNode.id}`}
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -5 }}
          transition={{ duration: 0.2 }}
          className="rounded-lg bg-white border border-[#B2D8DC] p-4 space-y-1.5 shadow-xs"
        >
          <p className="text-[11px] font-semibold text-[#6E4B3A] flex items-center gap-1.5">
            <Eye className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{activeNode.role}</span>
          </p>
          <h4 className="font-heading-jp text-base font-semibold text-[#2B211B]">
            {activeNode.actor}
          </h4>
          <p className="text-xs leading-[1.75] text-[#4A3E36]">{activeNode.detail}</p>
          <p className="text-[11px] text-[#5E5148] pt-2 border-t border-[#E2F2F4] leading-relaxed">
            <strong className="text-[#14525B]">構図のポイント：</strong>
            {piece.spatialKeyPoint}
          </p>
        </motion.div>
      </AnimatePresence>

      <ExternalSourceCard
        theme="uk"
        licenseLabel="美術館公式ページ"
        repositoryOrId={`${piece.museum} / ${piece.accessionNo}`}
        title={`${piece.titleJa}（${piece.titleEn}）`}
        subtitle={`${piece.artist}・${piece.year} ― 実物の絵画は所蔵館の公式サイトで見られます`}
        url={piece.officialUrl}
      />
    </div>
  );
}
