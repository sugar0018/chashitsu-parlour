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

  const teshokuPos =
    selectedId === 'between'
      ? { x: 256, y: 122 }
      : selectedId === 'outside'
        ? { x: 382, y: 132 }
        : { x: 102, y: 184 };

  return (
    <section className="bg-[#F4F8F2] border-t border-[#C2D6BC] px-4 sm:px-8 py-10 sm:py-12">
      <div className="max-w-5xl mx-auto space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div className="space-y-1">
            <p className="text-xs font-semibold text-[#334E30] flex items-center gap-1.5">
              <Flame className="w-3.5 h-3.5 text-[#4A6B46]" aria-hidden="true" />
              <span>ミニクイズ｜日本の夜咄（よばなし）</span>
            </p>
            <h3 className="font-heading-jp text-xl sm:text-2xl font-semibold text-[#2B211B]">
              手燭（ろうそく立て）はどこに置く？
            </h3>
            <p className="text-xs sm:text-sm text-[#4A3E36] max-w-2xl leading-relaxed">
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
              <span>選び直す</span>
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* 暗い夜咄の茶室イメージ（絵の中だけ暗くして灯火を引き立たせる） */}
          <div className="lg:col-span-7 rounded-xl bg-[#1E211C] border-2 border-[#C2D6BC] p-3.5 shadow-sm">
            <svg
              viewBox="0 0 520 260"
              className="w-full h-auto block"
              role="img"
              aria-label="道具畳の上で風炉と水指に対して手燭を置く2つの候補位置"
            >
              <defs>
                <radialGradient id="quiz-candle-halo-2" cx="50%" cy="50%" r="55%">
                  <stop offset="0%" stopColor="#FFD28A" stopOpacity="0.85" />
                  <stop offset="50%" stopColor="#E68B3C" stopOpacity="0.32" />
                  <stop offset="100%" stopColor="#1E211C" stopOpacity="0" />
                </radialGradient>
              </defs>

              <rect x="64" y="42" width="392" height="176" fill="#353B2E" stroke="#A6BFA0" strokeWidth="2" />
              <line x1="64" y1="54" x2="456" y2="54" stroke="#1E211C" strokeWidth="5" />
              <line x1="64" y1="206" x2="456" y2="206" stroke="#1E211C" strokeWidth="5" />
              <text x="260" y="28" textAnchor="middle" fill="#DCE6D8" fontSize="10.5">
                道具畳（上：勝手付 ／ 下：客付）
              </text>

              <g>
                <rect x="130" y="88" width="84" height="72" rx="6" fill="#23211E" stroke="#A6BFA0" strokeWidth="1.4" />
                <circle cx="172" cy="124" r="24" fill="#161412" stroke="#D98B56" strokeWidth="1.8" />
                <text x="172" y="128" textAnchor="middle" fill="#F5F0E8" fontSize="11" fontWeight="600">
                  風炉
                </text>
              </g>

              <g>
                <circle cx="314" cy="124" r="28" fill="#2A4046" stroke="#7AC0C6" strokeWidth="1.8" />
                <text x="314" y="128" textAnchor="middle" fill="#F2F9FA" fontSize="11" fontWeight="600">
                  水指
                </text>
              </g>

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
                  cx="256"
                  cy="122"
                  r="24"
                  fill={selectedId === 'between' ? '#6E4B3A' : '#2E332B'}
                  fillOpacity="0.8"
                  stroke={selectedId === 'between' ? '#F0B892' : '#E6F0E3'}
                  strokeWidth={selectedId === 'between' ? 2.5 : 1.5}
                  strokeDasharray="4 3"
                />
                <text x="256" y="126" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="700">
                  A
                </text>
                <text x="256" y="164" textAnchor="middle" fill="#E6F0E3" fontSize="9.5">
                  水指と風炉の間
                </text>
              </g>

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
                  cx="382"
                  cy="132"
                  r="24"
                  fill={selectedId === 'outside' ? '#4A6B46' : '#2E332B'}
                  fillOpacity="0.85"
                  stroke={selectedId === 'outside' ? '#B9E0B3' : '#E6F0E3'}
                  strokeWidth={selectedId === 'outside' ? 2.5 : 1.5}
                  strokeDasharray="4 3"
                />
                <text x="382" y="136" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="700">
                  B
                </text>
                <text x="382" y="174" textAnchor="middle" fill="#E6F0E3" fontSize="9.5">
                  水指の脇外の畳
                </text>
              </g>

              <motion.g
                initial={false}
                animate={{ x: teshokuPos.x, y: teshokuPos.y }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                style={{ pointerEvents: 'none' }}
              >
                <circle cx="0" cy="0" r={selectedId ? 54 : 34} fill="url(#quiz-candle-halo-2)" />
                <circle cx="0" cy="0" r="10" fill="#23211E" stroke="#E0B97C" strokeWidth="1.5" />
                <circle cx="0" cy="0" r="4.5" fill="#FFE094" />
                {!selectedId && (
                  <text x="0" y="24" textAnchor="middle" fill="#FFE0B5" fontSize="9">
                    手燭
                  </text>
                )}
              </motion.g>

              <text x="260" y="240" textAnchor="middle" fill="#C2D6BC" fontSize="9.5">
                図の「A」か「B」をクリックして置いてみましょう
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
                    'rounded-lg border p-4 text-xs leading-[1.8]',
                    selectedOption.isCorrect
                      ? 'bg-[#E6F0E3] border-[#4A6B46] text-[#2B211B]'
                      : 'bg-[#F7EEE6] border-[#8C624C] text-[#2B211B]',
                  ].join(' ')}
                >
                  <p className="font-bold text-sm mb-1">
                    {selectedOption.isCorrect ? '正解！' : '惜しい！'}
                  </p>
                  <p>{selectedOption.feedback}</p>
                </motion.div>
              ) : (
                <div className="rounded-lg border border-dashed border-[#A6BFA0] bg-white p-4 text-xs leading-relaxed text-[#5E5148]">
                  A か B を選ぶと、手燭が動いて『不白筆記』の解説が表示されます。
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
