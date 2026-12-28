import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, Flame, RotateCcw, XCircle } from 'lucide-react';
import { ACT1_TESHOKU_QUIZ, PRIMARY_QUOTES } from '../../data/exhibition';
import { PrimaryQuoteCard } from '../common/PrimaryQuoteCard';

type OptionId = (typeof ACT1_TESHOKU_QUIZ.options)[number]['id'];

export function TeshokuQuiz() {
  const [selectedId, setSelectedId] = useState<OptionId | null>(null);

  const selectedOption = ACT1_TESHOKU_QUIZ.options.find((o) => o.id === selectedId) ?? null;
  const fuhakuQuote = PRIMARY_QUOTES.find((q) => q.id === 'fuhaku-teshoku');

  // 『不白筆記』実図版に即した座標：
  // A（水指と風炉の間）= (226, 152) / B（水指の脇外の隣接畳）= (386, 160)
  const teshokuPos =
    selectedId === 'between'
      ? { x: 226, y: 152 }
      : selectedId === 'outside'
        ? { x: 386, y: 160 }
        : { x: 96, y: 214 };

  return (
    <section className="bg-[#F4F8F2] border-t border-[#C2D6BC] px-4 sm:px-8 py-10 sm:py-12">
      <div className="max-w-5xl mx-auto space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div className="space-y-1">
            <p className="text-xs font-semibold text-[#334E30] flex items-center gap-1.5">
              <Flame className="w-3.5 h-3.5 text-[#4A6B46]" aria-hidden="true" />
              <span>史料検証｜日本の夜咄（よばなし）における照明規矩</span>
            </p>
            <h3 className="font-heading-jp jp-heading-wrap text-xl sm:text-2xl font-semibold text-[#2B211B]">
              『不白筆記』に見る手燭の配置則
            </h3>
            <p className="text-sm text-[#4A3E36] max-w-2xl leading-[1.8]">
              {ACT1_TESHOKU_QUIZ.question}
            </p>
          </div>

          {selectedId && (
            <button
              type="button"
              onClick={() => setSelectedId(null)}
              className="shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white border border-[#C2D6BC] text-xs font-medium text-[#334E30] hover:bg-[#E6F0E3] self-start sm:self-auto"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>選択をリセット</span>
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* 『不白筆記』実図版「風炉ノ手燭」に基づく俯瞰SVG */}
          <div className="lg:col-span-7 rounded-xl bg-[#1E211C] border-2 border-[#C2D6BC] p-3.5 shadow-sm">
            <svg
              viewBox="0 0 540 280"
              className="w-full h-auto block"
              role="img"
              aria-label="『不白筆記』の手燭配置図。上部に床、下部に左の道具畳と右の隣接畳が並び、風炉と水指に対して手燭を置く2つの候補位置。"
            >
              <defs>
                <radialGradient id="quiz-candle-halo-3" cx="50%" cy="50%" r="55%">
                  <stop offset="0%" stopColor="#FFD28A" stopOpacity="0.88" />
                  <stop offset="45%" stopColor="#E68B3C" stopOpacity="0.36" />
                  <stop offset="100%" stopColor="#1E211C" stopOpacity="0" />
                </radialGradient>
                <pattern id="quiz-tatami-mesh" width="8" height="8" patternUnits="userSpaceOnUse">
                  <rect width="8" height="8" fill="#3B4232" />
                  <line x1="0" y1="4" x2="8" y2="4" stroke="#464E3C" strokeWidth="0.6" />
                </pattern>
              </defs>

              {/* 上部：床（とこのま） */}
              <rect x="64" y="20" width="412" height="46" fill="#2A2621" stroke="#A6BFA0" strokeWidth="1.5" />
              <line x1="64" y1="66" x2="476" y2="66" stroke="#8C7E6D" strokeWidth="4" />
              <text x="270" y="48" textAnchor="middle" fill="#EAE3D2" fontSize="12" fontWeight="600" letterSpacing="6">
                床（とこのま）
              </text>

              {/* 左：道具畳（風炉と水指を置く畳） */}
              <rect x="64" y="72" width="268" height="172" fill="url(#quiz-tatami-mesh)" stroke="#A6BFA0" strokeWidth="1.6" />
              {/* 右：隣接畳（客付側） */}
              <rect x="332" y="72" width="144" height="172" fill="url(#quiz-tatami-mesh)" stroke="#A6BFA0" strokeWidth="1.6" />
              {/* 畳縁（黒縁） */}
              <line x1="64" y1="76" x2="476" y2="76" stroke="#181A16" strokeWidth="7" />
              <line x1="64" y1="240" x2="476" y2="240" stroke="#181A16" strokeWidth="7" />
              <line x1="332" y1="72" x2="332" y2="244" stroke="#181A16" strokeWidth="7" />

              <text x="198" y="96" textAnchor="middle" fill="#C9D6C5" fontSize="9.5">
                道具畳（勝手付）
              </text>
              <text x="404" y="96" textAnchor="middle" fill="#C9D6C5" fontSize="9.5">
                水指の脇外の畳（隣接畳）
              </text>

              {/* 敷板＋唐金風炉＋鉄釜（蓋の摘み・鐶付） */}
              <g transform="translate(150,152)">
                <rect x="-46" y="-44" width="92" height="88" rx="3" fill="#1C1916" stroke="#8C7E6D" strokeWidth="1.4" />
                <circle cx="0" cy="0" r="34" fill="#2A2622" stroke="#D98B56" strokeWidth="2.2" />
                <circle cx="0" cy="0" r="24" fill="#1A1815" stroke="#A89F92" strokeWidth="1.3" />
                <circle cx="0" cy="0" r="6" fill="#4A423A" stroke="#C8C0B4" strokeWidth="1" />
                <circle cx="-24" cy="0" r="2.5" fill="#A89F92" />
                <circle cx="24" cy="0" r="2.5" fill="#A89F92" />
                <text x="0" y="59" textAnchor="middle" fill="#F5F0E8" fontSize="11" fontWeight="600">
                  風炉・釜
                </text>
              </g>

              {/* 円筒形の蓋付き水指 */}
              <g transform="translate(284,152)">
                <circle cx="0" cy="0" r="29" fill="#2E4A52" stroke="#7AC0C6" strokeWidth="2.2" />
                <circle cx="0" cy="0" r="22" fill="#243C42" stroke="#A8D4D8" strokeWidth="1" />
                <circle cx="0" cy="0" r="5" fill="#7AC0C6" />
                <text x="0" y="47" textAnchor="middle" fill="#F2F9FA" fontSize="11" fontWeight="600">
                  水指
                </text>
              </g>

              {/* 選択肢A：水指と風炉の間 */}
              <g
                onClick={() => setSelectedId('between')}
                style={{ cursor: 'pointer' }}
                role="button"
                tabIndex={0}
                aria-label="A. 水指と風炉のあいだを選択"
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedId('between');
                  }
                }}
              >
                <circle
                  cx="226"
                  cy="152"
                  r="22"
                  fill={selectedId === 'between' ? '#6E4B3A' : '#2E332B'}
                  fillOpacity="0.88"
                  stroke={selectedId === 'between' ? '#F0B892' : '#E6F0E3'}
                  strokeWidth={selectedId === 'between' ? 2.5 : 1.5}
                  strokeDasharray="4 3"
                />
                <text x="226" y="156" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="700">
                  A
                </text>
                <text x="226" y="191" textAnchor="middle" fill="#E6F0E3" fontSize="9.5">
                  水指と風炉の間
                </text>
              </g>

              {/* 選択肢B：水指の脇外の畳 */}
              <g
                onClick={() => setSelectedId('outside')}
                style={{ cursor: 'pointer' }}
                role="button"
                tabIndex={0}
                aria-label="B. 水指の脇外の畳を選択"
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedId('outside');
                  }
                }}
              >
                <circle
                  cx="386"
                  cy="160"
                  r="23"
                  fill={selectedId === 'outside' ? '#4A6B46' : '#2E332B'}
                  fillOpacity="0.9"
                  stroke={selectedId === 'outside' ? '#B9E0B3' : '#E6F0E3'}
                  strokeWidth={selectedId === 'outside' ? 2.5 : 1.5}
                  strokeDasharray="4 3"
                />
                <text x="386" y="164" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="700">
                  B
                </text>
                <text x="386" y="199" textAnchor="middle" fill="#E6F0E3" fontSize="9.5">
                  水指の脇外の畳
                </text>
              </g>

              {/* 動く手燭（曲線把手＋丸い受け皿＋和蝋燭＋炎） */}
              <motion.g
                initial={false}
                animate={{ x: teshokuPos.x, y: teshokuPos.y }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                style={{ pointerEvents: 'none' }}
              >
                <circle cx="0" cy="0" r={selectedId ? 58 : 34} fill="url(#quiz-candle-halo-3)" />
                {/* 曲線把手 */}
                <path d="M 10 0 Q 28 2 34 -12" fill="none" stroke="#B89B74" strokeWidth="3.5" strokeLinecap="round" />
                {/* 丸い蝋受け皿 */}
                <circle cx="0" cy="0" r="12" fill="#23211E" stroke="#E0B97C" strokeWidth="1.6" />
                <circle cx="0" cy="0" r="6" fill="#F5F0E2" />
                {/* 揺らぐ炎 */}
                <ellipse cx="0" cy="0" rx="3.8" ry="5.5" fill="#FFE094" />
                {!selectedId && (
                  <text x="0" y="25" textAnchor="middle" fill="#FFE0B5" fontSize="9" fontWeight="600">
                    手燭
                  </text>
                )}
              </motion.g>

              <text x="270" y="266" textAnchor="middle" fill="#C2D6BC" fontSize="9.5">
                図上の「A」または「B」を選択すると配置が移動します（『不白筆記』配置図参照）
              </text>
            </svg>
          </div>

          <div className="lg:col-span-5 space-y-3.5">
            <div className="space-y-2">
              {ACT1_TESHOKU_QUIZ.options.map((opt) => {
                const isSelected = selectedId === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setSelectedId(opt.id)}
                    aria-pressed={isSelected}
                    className={[
                      'w-full text-left px-4 py-3 rounded-lg border text-sm font-medium transition-all flex items-center justify-between gap-2 shadow-xs',
                      isSelected
                        ? opt.isCorrect
                          ? 'bg-[#4A6B46] border-[#4A6B46] text-white'
                          : 'bg-[#6E4B3A] border-[#6E4B3A] text-white'
                        : 'bg-white border-[#C2D6BC] text-[#2B211B] hover:bg-[#E6F0E3]',
                    ].join(' ')}
                  >
                    <span>{opt.label}</span>
                    {isSelected &&
                      (opt.isCorrect ? (
                        <CheckCircle2 className="w-4 h-4 text-[#DCF2D8] shrink-0" aria-hidden="true" />
                      ) : (
                        <XCircle className="w-4 h-4 text-[#F7DCC8] shrink-0" aria-hidden="true" />
                      ))}
                  </button>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              {selectedOption ? (
                <motion.div
                  key={selectedOption.id}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.15 }}
                  className={[
                    'rounded-lg border p-4 text-sm leading-[1.8]',
                    selectedOption.isCorrect
                      ? 'bg-[#E6F0E3] border-[#4A6B46] text-[#2B211B]'
                      : 'bg-[#F7EEE6] border-[#8C624C] text-[#2B211B]',
                  ].join(' ')}
                >
                  <p className="font-bold text-sm mb-1">
                    {selectedOption.isCorrect ? '定法に合致（正解）' : '定法と異なる配置（不正解）'}
                  </p>
                  <p>{selectedOption.feedback}</p>
                </motion.div>
              ) : (
                <div className="rounded-lg border border-dashed border-[#A6BFA0] bg-white p-4 text-sm leading-relaxed text-[#5E5148]">
                  A または B を選択すると手燭の位置が移動し、『不白筆記』に基づく解説が表示されます。
                </div>
              )}
            </AnimatePresence>

            {fuhakuQuote && <PrimaryQuoteCard quote={fuhakuQuote} theme="jp" />}
          </div>
        </div>
      </div>
    </section>
  );
}
