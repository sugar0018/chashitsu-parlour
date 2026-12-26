import { useState } from 'react';
import { Moon, Sun, Sunrise } from 'lucide-react';
import { DualSplitLayout } from '../layout/DualSplitLayout';

export function LightingComparison() {
  const [nightPct, setNightPct] = useState(25);
  const t = nightPct / 100;

  const phaseLabel = nightPct < 30 ? '昼' : nightPct < 70 ? '夕方' : '夜';

  const jpWindowOpacity = Math.max(0.12, 1 - t * 0.88);
  const jpCandleIntensity = Math.min(1, Math.max(0, (t - 0.15) / 0.75));
  const jpWallDarkness = 0.06 + t * 0.54;

  const ukDaylightOpacity = Math.max(0.08, 1 - t * 0.92);
  const ukSconceIntensity = Math.min(1, Math.max(0, (t - 0.18) / 0.72));
  const ukNightShade = t * 0.52;

  return (
    <div className="w-full border-t border-[#DFD3C6]">
      <div className="bg-[#F5F0E8] text-[#2B211B] px-4 sm:px-8 py-5 border-b border-[#DFD3C6]">
        <div className="max-w-3xl mx-auto space-y-2.5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h3 className="font-heading-jp text-lg sm:text-xl font-semibold text-[#2B211B]">
                昼 ⇄ 夜 ライティング比較
              </h3>
              <p className="text-xs text-[#5E5148]">
                スライダーを動かして、昼と夜の光の違いを見比べてみましょう。
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-[#DFD3C6] text-xs font-semibold text-[#6E4B3A] self-start sm:self-auto">
              {nightPct < 30 ? (
                <Sun className="w-3.5 h-3.5" aria-hidden="true" />
              ) : nightPct < 70 ? (
                <Sunrise className="w-3.5 h-3.5" aria-hidden="true" />
              ) : (
                <Moon className="w-3.5 h-3.5" aria-hidden="true" />
              )}
              <span>
                {phaseLabel}（{nightPct}%）
              </span>
            </span>
          </div>

          <div className="flex items-center gap-3">
            <Sun className="w-4 h-4 text-[#8C624C] shrink-0" aria-hidden="true" />
            <input
              type="range"
              min={0}
              max={100}
              value={nightPct}
              onChange={(e) => setNightPct(Number(e.target.value))}
              aria-label="昼から夜へのライティング同期スライダー"
              className="flex-1 h-2 rounded-lg appearance-none bg-[#DFD3C6] accent-[#6E4B3A] cursor-pointer"
            />
            <Moon className="w-4 h-4 text-[#1E6F7A] shrink-0" aria-hidden="true" />
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2 pt-0.5">
            {[
              { label: '昼（0%）', value: 0 },
              { label: '夕方（50%）', value: 50 },
              { label: '夜（100%）', value: 100 },
            ].map((preset) => (
              <button
                key={preset.value}
                type="button"
                onClick={() => setNightPct(preset.value)}
                aria-pressed={nightPct === preset.value}
                className={[
                  'px-3 py-1 rounded-full text-[11px] font-medium border transition-colors',
                  nightPct === preset.value
                    ? 'bg-[#6E4B3A] text-white border-[#6E4B3A]'
                    : 'bg-white text-[#5E5148] border-[#DFD3C6] hover:border-[#6E4B3A]',
                ].join(' ')}
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <DualSplitLayout
        jpLabel="日本"
        ukLabel="イギリス"
        paneClassName="px-5 py-7 sm:px-8 sm:py-8 lg:px-12"
        jpContent={
          <div className="w-full max-w-[540px] mx-auto space-y-2.5">
            <div className="rounded-xl overflow-hidden border-2 border-[#C2D6BC] bg-white shadow-xs">
              <svg
                viewBox="0 0 480 250"
                className="w-full h-auto block"
                role="img"
                aria-label="日本の茶室ライティング。障子や土壁が光を柔らかく抑え、夜は石灯籠や手燭の明かりに変わる。"
              >
                <defs>
                  <radialGradient id="jp-teshoku-glow-2" cx="50%" cy="50%" r="55%">
                    <stop offset="0%" stopColor="#FFD28A" stopOpacity={0.85 * jpCandleIntensity} />
                    <stop offset="35%" stopColor="#E68B3C" stopOpacity={0.45 * jpCandleIntensity} />
                    <stop offset="100%" stopColor="#1E1C1A" stopOpacity="0" />
                  </radialGradient>
                  <radialGradient id="jp-lantern-glow-2" cx="50%" cy="50%" r="55%">
                    <stop offset="0%" stopColor="#FFCA75" stopOpacity={0.75 * jpCandleIntensity} />
                    <stop offset="100%" stopColor="#161820" stopOpacity="0" />
                  </radialGradient>
                  <linearGradient id="jp-shoji-grad-2" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#EFECE2" stopOpacity={0.95 * jpWindowOpacity} />
                    <stop offset="100%" stopColor="#C8C1B0" stopOpacity={0.7 * jpWindowOpacity} />
                  </linearGradient>
                </defs>

                <rect width="480" height="250" fill="#6F6557" />
                <rect width="480" height="250" fill="#181614" opacity={jpWallDarkness} />

                <polygon points="0,185 480,185 480,250 0,250" fill="#5D6B51" />
                <polygon points="0,185 480,185 480,250 0,250" fill="#141812" opacity={jpWallDarkness * 0.85} />
                <line x1="160" y1="185" x2="110" y2="250" stroke="#2D3326" strokeWidth="2" />
                <line x1="320" y1="185" x2="370" y2="250" stroke="#2D3326" strokeWidth="2" />

                <rect x="34" y="40" width="110" height="106" fill="#202836" stroke="#3B322A" strokeWidth="5" />
                <rect x="34" y="40" width="110" height="106" fill="url(#jp-shoji-grad-2)" />
                <circle cx="89" cy="108" r="34" fill="url(#jp-lantern-glow-2)" />
                <rect x="82" y="106" width="14" height="10" fill="#FFCA75" opacity={jpCandleIntensity * 0.9} />
                <line x1="62" y1="40" x2="62" y2="146" stroke="#4D4237" strokeWidth="1.5" />
                <line x1="89" y1="40" x2="89" y2="146" stroke="#4D4237" strokeWidth="1.5" />
                <line x1="116" y1="40" x2="116" y2="146" stroke="#4D4237" strokeWidth="1.5" />
                <line x1="34" y1="75" x2="144" y2="75" stroke="#4D4237" strokeWidth="1.5" />
                <line x1="34" y1="110" x2="144" y2="110" stroke="#4D4237" strokeWidth="1.5" />
                <text x="89" y="29" textAnchor="middle" fill="#F5F0E8" fontSize="10" fontWeight="600">
                  北向きの下地窓・障子
                </text>

                <rect x="266" y="34" width="174" height="151" fill="#463E34" stroke="#2D2720" strokeWidth="4" />
                <rect x="326" y="52" width="54" height="102" fill="#EAE3D2" opacity={0.8 - t * 0.45} />
                <line x1="353" y1="68" x2="353" y2="132" stroke="#2B211B" strokeWidth="2.5" opacity="0.6" />
                <text x="353" y="26" textAnchor="middle" fill="#F5F0E8" fontSize="9.5">
                  土壁（光を吸い込む）
                </text>

                <polygon points="34,146 144,146 218,248 22,248" fill="#F5F0E8" opacity={0.18 * jpWindowOpacity} />

                <circle cx="222" cy="176" r="112" fill="url(#jp-teshoku-glow-2)" />
                <rect x="219" y="180" width="6" height="32" fill="#3A3129" stroke="#C2D6BC" strokeWidth="0.8" />
                <ellipse cx="222" cy="212" rx="14" ry="5" fill="#2A231E" stroke="#C2D6BC" strokeWidth="0.8" />
                <ellipse cx="222" cy="172" rx="4.5" ry="9" fill="#FFE3A3" opacity={0.2 + jpCandleIntensity * 0.8} />
                <ellipse cx="182" cy="208" rx="18" ry="12" fill="#2B241E" stroke="#8C8375" strokeWidth="1" />
                <text x="222" y="238" textAnchor="middle" fill="#F5F0E8" fontSize="10" fontWeight="600">
                  {nightPct >= 50 ? '夜咄の手燭・石灯籠' : 'やわらかく光を絞った陰影'}
                </text>
              </svg>
            </div>
            <p className="text-xs leading-relaxed text-[#4A3E36]">
              {nightPct < 35
                ? '昼：直射日光を避けた北窓と障子が光を和らげ、土壁が光を落ち着かせます。'
                : nightPct < 70
                  ? '夕方：外が暗くなり始めると、室内の手燭の小さな火が少しずつ浮かび上がります。'
                  : '夜：夜の茶会（夜咄）では、灯籠と手燭が照らす限られた場所だけを楽しみます。'}
            </p>
          </div>
        }
        ukContent={
          <div className="w-full max-w-[540px] mx-auto space-y-2.5">
            <div className="rounded-xl overflow-hidden border-2 border-[#B2D8DC] bg-white shadow-xs">
              <svg
                viewBox="0 0 480 250"
                className="w-full h-auto block"
                role="img"
                aria-label="イギリスのパーラーライティング。大きな窓・鏡・白磁・銀器が光を反射し、夜は燭台付き鏡と保温ランプが灯る。"
              >
                <defs>
                  <linearGradient id="uk-window-sky-2" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor={nightPct < 55 ? '#CBE8EC' : '#163038'} />
                    <stop offset="100%" stopColor={nightPct < 55 ? '#F2F9FA' : '#244A54'} />
                  </linearGradient>
                  <radialGradient id="uk-sconce-glow-2" cx="50%" cy="50%" r="55%">
                    <stop offset="0%" stopColor="#FFF2CE" stopOpacity={0.9 * ukSconceIntensity} />
                    <stop offset="45%" stopColor="#E6C275" stopOpacity={0.42 * ukSconceIntensity} />
                    <stop offset="100%" stopColor="#1E6F7A" stopOpacity="0" />
                  </radialGradient>
                  <radialGradient id="uk-lamp-glow-2" cx="50%" cy="50%" r="55%">
                    <stop offset="0%" stopColor="#FFE9B5" stopOpacity={0.8 * ukSconceIntensity} />
                    <stop offset="100%" stopColor="#1E6F7A" stopOpacity="0" />
                  </radialGradient>
                </defs>

                <rect width="480" height="250" fill="#F2F9FA" />
                <rect width="480" height="250" fill="#183238" opacity={ukNightShade} />

                <polygon points="0,185 480,185 480,250 0,250" fill="#E6DDD0" />
                <polygon points="0,185 480,185 480,250 0,250" fill="#181512" opacity={ukNightShade * 0.85} />

                <rect x="34" y="28" width="128" height="142" fill="url(#uk-window-sky-2)" stroke="#FFFFFF" strokeWidth="5" />
                <line x1="98" y1="28" x2="98" y2="170" stroke="#FFFFFF" strokeWidth="2.5" />
                <line x1="34" y1="75" x2="162" y2="75" stroke="#FFFFFF" strokeWidth="2.5" />
                <line x1="34" y1="122" x2="162" y2="122" stroke="#FFFFFF" strokeWidth="2.5" />
                <rect x="34" y="28" width={14 + t * 28} height="142" fill="#1E6F7A" opacity="0.82" />
                <rect x={162 - (14 + t * 28)} y="28" width={14 + t * 28} height="142" fill="#1E6F7A" opacity="0.82" />
                <text x="98" y="19" textAnchor="middle" fill={nightPct > 55 ? '#F2F9FA' : '#14525B'} fontSize="10" fontWeight="600">
                  大きな窓・カーテン
                </text>

                <polygon points="162,40 162,170 430,248 162,248" fill="#FFFFFF" opacity={0.36 * ukDaylightOpacity} />

                <circle cx="352" cy="96" r="108" fill="url(#uk-sconce-glow-2)" />
                <rect x="306" y="42" width="92" height="106" rx="4" fill="#DDF0F2" stroke="#5FA8B0" strokeWidth="4" />
                <polygon points="318,46 346,46 318,144 308,144" fill="#FFFFFF" opacity={0.45 + ukSconceIntensity * 0.25} />
                <ellipse cx="294" cy="98" rx="4" ry="8" fill="#FFE6A8" opacity={0.2 + ukSconceIntensity * 0.8} />
                <rect x="292" y="106" width="4" height="14" fill="#8C624C" />
                <ellipse cx="410" cy="98" rx="4" ry="8" fill="#FFE6A8" opacity={0.2 + ukSconceIntensity * 0.8} />
                <rect x="408" y="106" width="4" height="14" fill="#8C624C" />
                <text x="352" y="29" textAnchor="middle" fill={nightPct > 55 ? '#F2F9FA' : '#14525B'} fontSize="9.5" fontWeight="600">
                  燭台付きの壁面鏡
                </text>

                <circle cx="288" cy="186" r="78" fill="url(#uk-lamp-glow-2)" />
                <rect x="198" y="190" width="176" height="10" rx="2" fill="#6E4B3A" />
                <line x1="226" y1="200" x2="220" y2="232" stroke="#6E4B3A" strokeWidth="5" />
                <line x1="346" y1="200" x2="352" y2="232" stroke="#6E4B3A" strokeWidth="5" />
                <ellipse cx="238" cy="186" rx="14" ry="4" fill="#FFFFFF" stroke="#1E6F7A" strokeWidth="1" />
                <rect x="230" y="175" width="16" height="11" rx="3" fill="#FFFFFF" stroke="#1E6F7A" strokeWidth="1" />
                <ellipse cx="272" cy="186" rx="14" ry="4" fill="#FFFFFF" stroke="#1E6F7A" strokeWidth="1" />
                <rect x="264" y="175" width="16" height="11" rx="3" fill="#FFFFFF" stroke="#1E6F7A" strokeWidth="1" />
                <ellipse cx="322" cy="172" rx="16" ry="13" fill="#E3EDF0" stroke="#14525B" strokeWidth="1.2" />
                <rect x="317" y="185" width="10" height="5" fill="#8C624C" />
                <circle cx="322" cy="186" r="3" fill="#FFE6A8" opacity={0.3 + ukSconceIntensity * 0.7} />
                <circle cx="314" cy="166" r={2.5 + (ukDaylightOpacity + ukSconceIntensity) * 1.4} fill="#FFFFFF" />

                <text x="286" y="239" textAnchor="middle" fill={nightPct > 55 ? '#F2F9FA' : '#14525B'} fontSize="10" fontWeight="600">
                  {nightPct >= 50 ? '燭台の反射と保温ランプ' : '窓・鏡・白磁・銀器で明るく演出'}
                </text>
              </svg>
            </div>
            <p className="text-xs leading-relaxed text-[#4A3E36]">
              {nightPct < 35
                ? '昼：大きな窓の光を鏡・白磁・銀器に反射させ、部屋全体を明るく見せます。'
                : nightPct < 70
                  ? '夕方：カーテンを閉める頃、鏡の左右の燭台（ろうそく立て）に火が入ります。'
                  : '夜：鏡に映る燭台の光と卓上の保温ランプが、銀器や磁器を華やかに照らします。'}
            </p>
          </div>
        }
      />
    </div>
  );
}
