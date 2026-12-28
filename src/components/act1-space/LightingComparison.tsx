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
              <h3 className="font-heading-jp jp-heading-wrap text-lg sm:text-xl font-semibold text-[#2B211B]">
                昼 ⇄ 夜 ライティング比較
              </h3>
              <p className="text-sm text-[#5E5148]">
                スライダーを操作し、昼間と夜間の採光・反射構造の日英差を比較できます。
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
            <div className="rounded-xl overflow-hidden border-2 border-[#B6A994] bg-[#EAE3D7] p-1.5 shadow-xs">
              <svg
                viewBox="0 0 480 260"
                className="w-full h-auto block rounded-lg"
                role="img"
                aria-label="日本の茶室立面図。木軸フレーム、下地窓と障子、土壁、床の間の掛軸と花入、風炉釜、畳、夜咄の手燭と石灯籠。"
              >
                <defs>
                  <radialGradient id="jp-teshoku-glow-3" cx="50%" cy="50%" r="55%">
                    <stop offset="0%" stopColor="#FFD28A" stopOpacity={0.9 * jpCandleIntensity} />
                    <stop offset="35%" stopColor="#E68B3C" stopOpacity={0.45 * jpCandleIntensity} />
                    <stop offset="100%" stopColor="#1E1C1A" stopOpacity="0" />
                  </radialGradient>
                  <radialGradient id="jp-lantern-glow-3" cx="50%" cy="50%" r="55%">
                    <stop offset="0%" stopColor="#FFCA75" stopOpacity={0.78 * jpCandleIntensity} />
                    <stop offset="100%" stopColor="#161820" stopOpacity="0" />
                  </radialGradient>
                  <linearGradient id="jp-shoji-grad-3" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#F5F0E2" stopOpacity={0.96 * jpWindowOpacity} />
                    <stop offset="100%" stopColor="#D1C7B3" stopOpacity={0.72 * jpWindowOpacity} />
                  </linearGradient>
                </defs>

                {/* 土壁ベース（落ち着いた陰影トーン） */}
                <rect width="480" height="260" fill="#63594C" />
                <rect width="480" height="260" fill="#181614" opacity={jpWallDarkness} />

                {/* 柱・長押・天井の木軸フレーム */}
                <rect x="0" y="0" width="480" height="18" fill="#4E3F31" />
                <rect x="24" y="18" width="12" height="174" fill="#4E3F31" />
                <rect x="172" y="18" width="12" height="174" fill="#4E3F31" />
                <rect x="272" y="18" width="12" height="174" fill="#4E3F31" />
                <rect x="444" y="18" width="12" height="174" fill="#4E3F31" />
                <rect x="0" y="32" width="480" height="7" fill="#5A4939" />

                {/* 畳と畳縁 */}
                <polygon points="0,192 480,192 480,260 0,260" fill="#6F7D5E" />
                <polygon points="0,192 480,192 480,260 0,260" fill="#141812" opacity={jpWallDarkness * 0.85} />
                <line x1="158" y1="192" x2="100" y2="260" stroke="#2D3326" strokeWidth="4" />
                <line x1="316" y1="192" x2="374" y2="260" stroke="#2D3326" strokeWidth="4" />

                {/* 下地窓・障子（奥に庭の松と石灯籠） */}
                <rect x="48" y="54" width="110" height="98" fill="#202836" stroke="#3B322A" strokeWidth="4" />
                {/* 庭の石灯籠 */}
                <g transform="translate(88,128)">
                  <circle cx="0" cy="0" r="32" fill="url(#jp-lantern-glow-3)" />
                  <polygon points="-10,-12 10,-12 0,-20" fill="#5C5852" opacity="0.8" />
                  <rect x="-6" y="-12" width="12" height="10" fill="#FFCA75" opacity={jpCandleIntensity * 0.9} />
                  <rect x="-4" y="-2" width="8" height="22" fill="#4C4842" opacity="0.8" />
                </g>
                {/* 和紙障子 */}
                <rect x="48" y="54" width="110" height="98" fill="url(#jp-shoji-grad-3)" />
                {/* 竹小舞の桟 */}
                {[74, 102, 130].map((x) => (
                  <line key={x} x1={x} y1="54" x2={x} y2="152" stroke="#4D4237" strokeWidth="1.8" />
                ))}
                {[84, 116].map((y) => (
                  <line key={y} x1="48" y1={y} x2="158" y2={y} stroke="#4D4237" strokeWidth="1.6" />
                ))}
                <text x="103" y="47" textAnchor="middle" fill="#F5F0E8" fontSize="9.5" fontWeight="600">
                  北向きの下地窓・障子
                </text>

                {/* 差し込むやわらかな拡散光 */}
                <polygon points="48,152 158,152 240,258 20,258" fill="#F5F0E8" opacity={0.18 * jpWindowOpacity} />

                {/* 床の間（掛軸＋一輪挿し） */}
                <rect x="284" y="39" width="160" height="153" fill="#4B4237" stroke="#2D2720" strokeWidth="3" />
                <rect x="284" y="184" width="160" height="8" fill="#3B3128" />
                {/* 掛軸 */}
                <rect x="336" y="54" width="56" height="98" fill="#DED3C1" stroke="#6E4B3A" strokeWidth="1.4" />
                <rect x="344" y="64" width="40" height="74" fill="#F5F0E4" opacity={0.85 - t * 0.42} />
                <path d="M 364 74 Q 361 92 367 110 Q 364 122 362 128" fill="none" stroke="#2B211B" strokeWidth="2.5" strokeLinecap="round" opacity="0.65" />
                {/* 花入と一輪の花 */}
                <rect x="406" y="160" width="12" height="24" rx="2" fill="#8C624C" stroke="#2B211B" strokeWidth="1" />
                <path d="M 412 160 Q 406 146 410 138" fill="none" stroke="#4A6B46" strokeWidth="1.6" />
                <circle cx="410" cy="136" r="4" fill="#F5E6DC" />
                <text x="364" y="49" textAnchor="middle" fill="#F5F0E8" fontSize="9">
                  床の間（掛軸・花）
                </text>

                {/* 風炉と鉄釜（わずかな湯気） */}
                <g transform="translate(178,198)">
                  <rect x="-24" y="10" width="48" height="6" fill="#231D18" />
                  <ellipse cx="0" cy="-2" rx="22" ry="15" fill="#2B241E" stroke="#7A7063" strokeWidth="1.2" />
                  <ellipse cx="0" cy="-16" rx="16" ry="10" fill="#1E1A16" stroke="#8C8375" strokeWidth="1" />
                  <path d="M -4 -26 L 4 -26" stroke="#A89F92" strokeWidth="2" />
                  <path d="M -3 -30 Q -7 -40 -2 -50 M 3 -30 Q 8 -42 3 -52" fill="none" stroke="#F5F0E8" strokeWidth="1" opacity="0.32" />
                </g>

                {/* 手燭（曲線把手＋受け皿＋和蝋燭） */}
                <circle cx="234" cy="182" r="115" fill="url(#jp-teshoku-glow-3)" />
                <g transform="translate(234,186)">
                  <path d="M 0 28 L 28 24 L 36 8" fill="none" stroke="#3B312A" strokeWidth="3.5" strokeLinecap="round" />
                  <ellipse cx="0" cy="28" rx="16" ry="5" fill="#2A231E" stroke="#C2D6BC" strokeWidth="0.9" />
                  <rect x="-3.5" y="0" width="7" height="28" rx="1" fill="#F2EBD9" />
                  <ellipse cx="0" cy="-7" rx="4.8" ry="10" fill="#FFE3A3" opacity={0.2 + jpCandleIntensity * 0.8} />
                </g>

                <text x="240" y="246" textAnchor="middle" fill="#F5F0E8" fontSize="10" fontWeight="600">
                  {nightPct >= 50 ? '夜咄の手燭・石灯籠が照らす範囲' : '北窓・障子・土壁でやわらかく光を絞る'}
                </text>
              </svg>
            </div>
            <p className="text-sm leading-[1.8] text-[#4A3E36]">
              {nightPct < 35
                ? '昼：直射日光を避けた北向きの下地窓と和紙障子が外光を和らげ、聚楽土の壁が照度を落ち着かせます。'
                : nightPct < 70
                  ? '夕方：外光が弱まるとともに、室内の手燭が点前座と道具の輪郭をわずかに浮かび上がらせます。'
                  : '夜：夜の茶会（夜咄）では、露地の石灯籠と室内の手燭が照らす限られた陰影の範囲を味わいました。'}
            </p>
          </div>
        }
        ukContent={
          <div className="w-full max-w-[540px] mx-auto space-y-2.5">
            <div className="rounded-xl overflow-hidden border-2 border-[#B2D8DC] bg-white shadow-xs">
              <svg
                viewBox="0 0 480 260"
                className="w-full h-auto block"
                role="img"
                aria-label="イギリスのパーラー立面図。腰板パネル、大型上げ下げ窓、額縁付き壁面鏡と左右の真鍮燭台、中国磁器茶碗と保温ランプ付き銀ケトル。"
              >
                <defs>
                  <linearGradient id="uk-window-sky-3" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor={nightPct < 55 ? '#CBE8EC' : '#163038'} />
                    <stop offset="100%" stopColor={nightPct < 55 ? '#F2F9FA' : '#244A54'} />
                  </linearGradient>
                  <radialGradient id="uk-sconce-glow-3" cx="50%" cy="50%" r="55%">
                    <stop offset="0%" stopColor="#FFF2CE" stopOpacity={0.92 * ukSconceIntensity} />
                    <stop offset="45%" stopColor="#E6C275" stopOpacity={0.42 * ukSconceIntensity} />
                    <stop offset="100%" stopColor="#1E6F7A" stopOpacity="0" />
                  </radialGradient>
                  <radialGradient id="uk-lamp-glow-3" cx="50%" cy="50%" r="55%">
                    <stop offset="0%" stopColor="#FFE9B5" stopOpacity={0.82 * ukSconceIntensity} />
                    <stop offset="100%" stopColor="#1E6F7A" stopOpacity="0" />
                  </radialGradient>
                </defs>

                {/* 明るい塗装壁 */}
                <rect width="480" height="260" fill="#F2F9FA" />
                <rect width="480" height="260" fill="#183238" opacity={ukNightShade} />

                {/* 腰板パネル（ウェインスコッティング） */}
                <rect x="0" y="156" width="480" height="36" fill="#E3ECEE" stroke="#B2D8DC" strokeWidth="1" opacity={1 - ukNightShade * 0.7} />
                {[24, 96, 168, 240, 312, 384].map((x) => (
                  <rect key={x} x={x} y="162" width="58" height="24" fill="none" stroke="#B2D8DC" strokeWidth="1" opacity={1 - ukNightShade * 0.7} />
                ))}

                {/* 床 */}
                <polygon points="0,192 480,192 480,260 0,260" fill="#E4D9CB" />
                <polygon points="0,192 480,192 480,260 0,260" fill="#181512" opacity={ukNightShade * 0.85} />

                {/* 大型上げ下げ窓（6×2格子）＋厚手カーテン */}
                <rect x="34" y="28" width="128" height="148" fill="url(#uk-window-sky-3)" stroke="#FFFFFF" strokeWidth="5" />
                <line x1="98" y1="28" x2="98" y2="176" stroke="#FFFFFF" strokeWidth="2.5" />
                {[65, 102, 139].map((y) => (
                  <line key={y} x1="34" y1={y} x2="162" y2={y} stroke="#FFFFFF" strokeWidth="2.2" />
                ))}
                {/* カーテン（夜に近づくと閉じる） */}
                <path d={`M 34 28 L ${48 + t * 28} 28 L ${42 + t * 28} 176 L 34 176 Z`} fill="#1E6F7A" opacity="0.86" />
                <path d={`M 162 28 L ${148 - t * 28} 28 L ${154 - t * 28} 176 L 162 176 Z`} fill="#1E6F7A" opacity="0.86" />
                <text x="98" y="19" textAnchor="middle" fill={nightPct > 55 ? '#F2F9FA' : '#14525B'} fontSize="10" fontWeight="600">
                  大型上げ下げ窓・カーテン
                </text>

                <polygon points="162,40 162,176 436,258 162,258" fill="#FFFFFF" opacity={0.34 * ukDaylightOpacity} />

                {/* 額縁装飾付き壁面鏡（ピアグラス）＋左右真鍮燭台 */}
                <circle cx="352" cy="98" r="112" fill="url(#uk-sconce-glow-3)" />
                <rect x="302" y="42" width="100" height="106" rx="4" fill="#DDF0F2" stroke="#8C624C" strokeWidth="4.2" />
                <rect x="308" y="48" width="88" height="94" fill="none" stroke="#5FA8B0" strokeWidth="1.2" />
                <path d="M 326 42 Q 352 28 378 42" fill="#E8C988" stroke="#8C624C" strokeWidth="1.4" />
                <polygon points="318,48 346,48 318,140 309,140" fill="#FFFFFF" opacity={0.45 + ukSconceIntensity * 0.25} />
                {/* 左真鍮燭台 */}
                <path d="M 302 114 Q 288 114 288 106" fill="none" stroke="#C99E57" strokeWidth="2.5" />
                <rect x="285" y="96" width="6" height="12" fill="#FFFDF5" />
                <ellipse cx="288" cy="89" rx="4.2" ry="8.5" fill="#FFE6A8" opacity={0.2 + ukSconceIntensity * 0.8} />
                {/* 右真鍮燭台 */}
                <path d="M 402 114 Q 416 114 416 106" fill="none" stroke="#C99E57" strokeWidth="2.5" />
                <rect x="413" y="96" width="6" height="12" fill="#FFFDF5" />
                <ellipse cx="416" cy="89" rx="4.2" ry="8.5" fill="#FFE6A8" opacity={0.2 + ukSconceIntensity * 0.8} />
                <text x="352" y="25" textAnchor="middle" fill={nightPct > 55 ? '#F2F9FA' : '#14525B'} fontSize="9.5" fontWeight="600">
                  燭台付きの壁面鏡
                </text>

                {/* チッペンデール風茶卓＋青絵中国磁器＋三脚アルコールランプ銀ケトル */}
                <g transform="translate(0,-10)">
                  <circle cx="292" cy="186" r="82" fill="url(#uk-lamp-glow-3)" />
                  <rect x="196" y="192" width="184" height="9" rx="2" fill="#6E4B3A" />
                  {/* 立ち上がり縁 */}
                  <rect x="196" y="185" width="184" height="7" fill="none" stroke="#8C624C" strokeWidth="1.2" />
                  <path d="M 218 201 C 210 216 222 228 214 236" fill="none" stroke="#6E4B3A" strokeWidth="5" strokeLinecap="round" />
                  <path d="M 358 201 C 366 216 354 228 362 236" fill="none" stroke="#6E4B3A" strokeWidth="5" strokeLinecap="round" />

                  {/* 無取っ手中国磁器（青絵付）×2 */}
                  {[234, 272].map((cx) => (
                    <g key={cx}>
                      <ellipse cx={cx} cy="190" rx="15" ry="4" fill="#FFFFFF" stroke="#1E6F7A" strokeWidth="1" />
                      <path d={`M ${cx - 9} 175 C ${cx - 9} 187 ${cx - 4} 190 ${cx} 190 C ${cx + 4} 190 ${cx + 9} 187 ${cx + 9} 175 Z`} fill="#FFFFFF" stroke="#1E6F7A" strokeWidth="1.1" />
                      <line x1={cx - 8} y1="181" x2={cx + 8} y2="181" stroke="#5FA8B0" strokeWidth="1.1" strokeDasharray="2 2" />
                    </g>
                  ))}

                  {/* 三脚アルコールランプ台上の銀ケトル */}
                  <g transform="translate(330,174)">
                    <rect x="-12" y="11" width="24" height="5" rx="1" fill="#C9C5BD" stroke="#14525B" strokeWidth="0.9" />
                    <circle cx="0" cy="11" r="3" fill="#FFE6A8" opacity={0.3 + ukSconceIntensity * 0.7} />
                    <ellipse cx="0" cy="-2" rx="17" ry="13" fill="#E3EDF0" stroke="#14525B" strokeWidth="1.4" />
                    <path d="M -14 -9 Q 0 -28 14 -9" fill="none" stroke="#14525B" strokeWidth="2.2" />
                    <path d="M 16 -2 Q 24 -6 26 -13" fill="none" stroke="#14525B" strokeWidth="2" strokeLinecap="round" />
                    <ellipse cx="-6" cy="-5" rx="4" ry="7" fill="#FFFFFF" opacity={0.55 + (ukDaylightOpacity + ukSconceIntensity) * 0.25} />
                  </g>
                </g>

                <text x="286" y="250" textAnchor="middle" fill={nightPct > 55 ? '#F2F9FA' : '#14525B'} fontSize="10" fontWeight="600">
                  {nightPct >= 50 ? '燭台の反射と保温ランプの輝き' : '窓・鏡・白磁・銀器で明るく演出'}
                </text>
              </svg>
            </div>
            <p className="text-sm leading-[1.8] text-[#4A3E36]">
              {nightPct < 35
                ? '昼：大型の上げ下げ窓からの自然光を壁面鏡・中国白磁・銀器へ反射させ、室内を明るく可視化します。'
                : nightPct < 70
                  ? '夕方：カーテンを閉じる頃、壁面鏡の左右に設えた真鍮燭台へ火が灯ります。'
                  : '夜：鏡面で増幅された燭台の光と卓上の保温用アルコールランプが、銀器と磁器を華やかに照らします。'}
            </p>
          </div>
        }
      />
    </div>
  );
}
