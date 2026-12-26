import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Layers, Volume2, VolumeX } from 'lucide-react';
import { PRIMARY_QUOTES } from '../../data/exhibition';
import { ARCHIVE_SOURCES } from '../../data/sources';
import { PrimaryQuoteCard } from '../common/PrimaryQuoteCard';
import { ExternalSourceCard } from '../common/ExternalSourceCard';

type BoundaryStep = 1 | 2 | 3;

const BOUNDARY_STEPS: readonly {
  step: BoundaryStep;
  label: string;
  noiseLevel: number;
  noiseLabel: string;
  caption: string;
  detail: string;
}[] = [
  {
    step: 1,
    label: '1. 表通り・庇下通り',
    noiseLevel: 100,
    noiseLabel: '街のにぎわい 100%',
    caption: 'お店と通りがつながる日常の入口',
    detail: '間口4間半余（約8m）の細長い町屋敷は、表側で商売や世間話が交わる賑やかな通りに面しています。',
  },
  {
    step: 2,
    label: '2. 露地・中潜り',
    noiseLevel: 40,
    noiseLabel: '音がやわらぐ 40%',
    caption: '庭の小道とくぐり戸で気分を切り替える',
    detail: '腰掛待合から飛石を歩き、中潜り（小さな戸）を抜けると視線と音が遮られ、日常から少しずつ離れます。',
  },
  {
    step: 3,
    label: '3. にじり口・小間',
    noiseLevel: 5,
    noiseLabel: '静かな空間 5%',
    caption: '身をかがめて入る小さな茶室',
    detail: '踏石から低いにじり口をくぐると、外のにぎわいが遠のいた落ち着いた茶室（三畳台目など）にたどり着きます。',
  },
] as const;

export function MachiyaBoundarySvg() {
  const [step, setStep] = useState<BoundaryStep>(1);
  const [showComplex, setShowComplex] = useState(false);

  const currentStep = BOUNDARY_STEPS.find((s) => s.step === step) ?? BOUNDARY_STEPS[0];
  const soujikiQuote = PRIMARY_QUOTES.find((q) => q.id === 'soujiki-roji');
  const rojiSource = ARCHIVE_SOURCES.find((s) => s.id === 'jp-fushinan-roji');

  return (
    <div className="space-y-4">
      <div className="space-y-1.5">
        <p className="text-xs font-semibold text-[#334E30] flex items-center gap-2">
          <span className="h-px w-5 bg-[#4A6B46]" aria-hidden="true" />
          <span>日本｜町屋と茶室</span>
        </p>
        <h3 className="font-heading-jp text-xl sm:text-2xl font-semibold text-[#2B211B] leading-snug">
          賑わいから静けさへ、段階的に入る工夫
        </h3>
        <p className="text-xs sm:text-[13px] leading-relaxed text-[#5E5148]">
          ステップを押して、表通りから茶室へ入るまでの変化を見てみましょう。
        </p>
      </div>

      <div className="flex flex-col gap-2.5">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2" role="group" aria-label="住居境界ステップ">
          {BOUNDARY_STEPS.map((item) => {
            const active = step === item.step;
            return (
              <button
                key={item.step}
                type="button"
                onClick={() => setStep(item.step)}
                aria-pressed={active}
                className={[
                  'px-3 py-2 rounded-lg border text-xs font-medium text-left transition-all',
                  active
                    ? 'bg-[#4A6B46] border-[#4A6B46] text-white shadow-xs'
                    : 'bg-white border-[#C2D6BC] text-[#334E30] hover:bg-[#E6F0E3]',
                ].join(' ')}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => setShowComplex((prev) => !prev)}
          aria-pressed={showComplex}
          className={[
            'w-full flex items-center justify-between gap-3 px-4 py-2.5 rounded-lg border text-xs font-medium transition-all',
            showComplex
              ? 'bg-[#F5F0E8] border-[#6E4B3A] text-[#2B211B]'
              : 'bg-white border-[#DFD3C6] text-[#5E5148] hover:border-[#6E4B3A]',
          ].join(' ')}
        >
          <span className="inline-flex items-center gap-2">
            <Layers className="w-4 h-4 text-[#6E4B3A]" aria-hidden="true" />
            <span>奥の書院・広間も表示する（複合空間トグル）</span>
          </span>
          <span
            className={[
              'px-2 py-0.5 rounded-full text-[10px] font-bold',
              showComplex ? 'bg-[#6E4B3A] text-white' : 'bg-[#F5F0E8] text-[#5E5148]',
            ].join(' ')}
          >
            {showComplex ? 'ON' : 'OFF'}
          </span>
        </button>
      </div>

      {/* ノイズ透過ゲージ */}
      <div className="rounded-lg bg-white border border-[#C2D6BC] px-4 py-3 space-y-1.5">
        <div className="flex items-center justify-between gap-2 text-xs">
          <span className="inline-flex items-center gap-1.5 text-[#2B211B] font-medium">
            {currentStep.noiseLevel <= 10 ? (
              <VolumeX className="w-3.5 h-3.5 text-[#4A6B46]" aria-hidden="true" />
            ) : (
              <Volume2 className="w-3.5 h-3.5 text-[#8C624C]" aria-hidden="true" />
            )}
            <span>外の音の届きやすさ</span>
          </span>
          <span className="text-[11px] font-semibold text-[#334E30] tabular-nums">
            {currentStep.noiseLabel}
          </span>
        </div>
        <div className="h-2 rounded-full bg-[#E6F0E3] overflow-hidden">
          <motion.div
            className="h-full rounded-full"
            animate={{
              width: `${currentStep.noiseLevel}%`,
              backgroundColor:
                currentStep.step === 1
                  ? '#8C624C'
                  : currentStep.step === 2
                    ? '#6B8A66'
                    : '#4A6B46',
            }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          />
        </div>
      </div>

      {/* 『天明年前不審菴露地之図』『不審菴復元設計図』ベースの精細平面SVG */}
      <div className="rounded-xl bg-white border border-[#C2D6BC] p-3 sm:p-4 shadow-xs">
        <svg
          viewBox="0 0 640 310"
          className="w-full h-auto block"
          role="img"
          aria-label="間口4間半余×奥行16間余の細長い町屋敷平面図。格子戸の表通り、腰掛待合・飛石・中潜り・石灯籠・蹲踞を備えた露地、にじり口のある三畳台目の小間、奥の書院と広間。"
        >
          <defs>
            <pattern id="jp-tatami-fine" width="10" height="10" patternUnits="userSpaceOnUse">
              <rect width="10" height="10" fill="#EAEFE1" />
              <line x1="0" y1="5" x2="10" y2="5" stroke="#D2DEC5" strokeWidth="0.5" />
            </pattern>
            <pattern id="jp-paving" width="14" height="10" patternUnits="userSpaceOnUse">
              <rect width="14" height="10" fill="#EDE7DF" />
              <rect x="0.5" y="0.5" width="13" height="9" fill="none" stroke="#D2C7BA" strokeWidth="0.6" />
            </pattern>
            <pattern id="jp-kawara" width="8" height="10" patternUnits="userSpaceOnUse">
              <rect width="8" height="10" fill="#C9BEB0" />
              <line x1="4" y1="0" x2="4" y2="10" stroke="#9E9283" strokeWidth="0.8" />
            </pattern>
          </defs>

          {/* 寸法線 */}
          <line x1="40" y1="24" x2="604" y2="24" stroke="#8C624C" strokeWidth="1" />
          <line x1="40" y1="19" x2="40" y2="29" stroke="#8C624C" strokeWidth="1" />
          <line x1="604" y1="19" x2="604" y2="29" stroke="#8C624C" strokeWidth="1" />
          <text x="322" y="17" textAnchor="middle" fill="#6E4B3A" fontSize="11" fontWeight="600">
            奥行 16間余（約30m）― 町屋敷の細長い敷地
          </text>
          <line x1="20" y1="44" x2="20" y2="262" stroke="#8C624C" strokeWidth="1" />
          <line x1="15" y1="44" x2="25" y2="44" stroke="#8C624C" strokeWidth="1" />
          <line x1="15" y1="262" x2="25" y2="262" stroke="#8C624C" strokeWidth="1" />
          <text x="13" y="153" textAnchor="middle" fill="#6E4B3A" fontSize="10" fontWeight="600" transform="rotate(-90 13 153)">
            間口 4間半余（約8m）
          </text>

          {/* 敷地外周 */}
          <rect x="40" y="44" width="564" height="218" rx="3" fill="#FAF8F5" stroke="#6E4B3A" strokeWidth="2" />

          {/* === ゾーン1：表通り・庇下通り・見世 === */}
          <g onClick={() => setStep(1)} style={{ cursor: 'pointer' }} role="button" tabIndex={0} aria-label="1. 表通り・庇下通り">
            <rect
              x="41"
              y="45"
              width="124"
              height="216"
              fill={step === 1 ? '#F2E7DC' : '#F6F2EC'}
              stroke={step === 1 ? '#4A6B46' : '#DFD3C6'}
              strokeWidth={step === 1 ? 2.4 : 1}
            />
            {/* 石畳の表通り */}
            <rect x="41" y="45" width="32" height="216" fill="url(#jp-paving)" />
            {/* 音の波紋 */}
            {[0, 1, 2].map((i) => (
              <motion.circle
                key={i}
                cx="56"
                cy={96 + i * 56}
                r={12}
                fill="none"
                stroke="#8C624C"
                strokeWidth="1.2"
                initial={false}
                animate={{
                  opacity: step === 1 ? [0.22, 0.72, 0.22] : 0.12,
                  scale: step === 1 ? [0.85, 1.45, 0.85] : 0.9,
                }}
                transition={{ duration: 2.5, repeat: step === 1 ? Infinity : 0, delay: i * 0.45 }}
                style={{ transformOrigin: `56px ${96 + i * 56}px` }}
              />
            ))}
            {/* 瓦庇 */}
            <rect x="73" y="45" width="22" height="216" fill="url(#jp-kawara)" stroke="#6E4B3A" strokeWidth="1" />
            {/* 格子戸ファサード */}
            <line x1="95" y1="45" x2="95" y2="261" stroke="#6E4B3A" strokeWidth="2.4" />
            {[60, 74, 88, 102, 116, 178, 192, 206, 220, 234].map((y) => (
              <line key={y} x1="92" y1={y} x2="98" y2={y} stroke="#2B211B" strokeWidth="1.3" />
            ))}
            {/* 表門 */}
            <rect x="92" y="138" width="7" height="28" fill="#8C624C" />
            {/* 見世（商いの間） */}
            <rect x="103" y="56" width="54" height="72" fill="url(#jp-tatami-fine)" stroke="#8C624C" strokeWidth="1" />
            <line x1="130" y1="56" x2="130" y2="128" stroke="#6E4B3A" strokeWidth="1" />
            <text x="130" y="96" textAnchor="middle" fill="#4A3E36" fontSize="8.5" fontWeight="600">見世</text>
            {/* 通り庭（土間） */}
            <rect x="103" y="134" width="54" height="36" fill="#E6DDD2" stroke="#C8B6A4" strokeWidth="0.9" />
            <text x="130" y="155" textAnchor="middle" fill="#5E5148" fontSize="8">土間・玄関</text>
            {/* 蔵・居室 */}
            <rect x="103" y="176" width="54" height="74" fill="#EFEAE2" stroke="#C8B6A4" strokeWidth="1" />
            <text x="130" y="216" textAnchor="middle" fill="#5E5148" fontSize="8">居室・台所</text>

            <text x="102" y="278" textAnchor="middle" fill="#6E4B3A" fontSize="9.5" fontWeight="700">1. 表通り・庇下通り</text>
          </g>

          {/* === ゾーン2：露地・中潜り（天明年前不審菴露地之図を参照） === */}
          <g onClick={() => setStep(2)} style={{ cursor: 'pointer' }} role="button" tabIndex={0} aria-label="2. 露地・中潜り">
            <rect
              x="166"
              y="45"
              width="162"
              height="216"
              fill={step === 2 ? '#E4F0E0' : '#EFF5EC'}
              stroke={step === 2 ? '#4A6B46' : '#C2D6BC'}
              strokeWidth={step === 2 ? 2.4 : 1}
            />
            {/* 曲線を描く漆喰土塀（原図下辺の曲線塀を再現） */}
            <path d="M 166 254 Q 248 232 328 250" fill="none" stroke="#8C624C" strokeWidth="5" />
            <path d="M 166 254 Q 248 232 328 250" fill="none" stroke="#F5F0E8" strokeWidth="1.6" />

            {/* 松の樹冠（外露地・内露地） */}
            {[
              [194, 72, 16],
              [216, 62, 12],
              [286, 66, 15],
              [308, 76, 11],
              [196, 224, 15],
              [284, 218, 17],
            ].map(([cx, cy, r], i) => (
              <g key={i}>
                <circle cx={cx} cy={cy} r={r} fill="#9DBB93" stroke="#4A6B46" strokeWidth="0.9" opacity="0.85" />
                <circle cx={cx - 3} cy={cy - 3} r={r * 0.45} fill="#C2D6BC" opacity="0.65" />
              </g>
            ))}

            {/* 腰掛待合（外露地・小屋根付きベンチ） */}
            <rect x="176" y="182" width="44" height="22" rx="2" fill="#D6C2A8" stroke="#6E4B3A" strokeWidth="1.2" />
            <line x1="178" y1="193" x2="218" y2="193" stroke="#6E4B3A" strokeWidth="0.8" />
            <text x="198" y="177" textAnchor="middle" fill="#334E30" fontSize="7.5" fontWeight="600">腰掛待合</text>

            {/* 中門・中潜りの仕切り塀と小屋根 */}
            <line x1="244" y1="45" x2="244" y2="132" stroke="#6E4B3A" strokeWidth="4" />
            <line x1="244" y1="168" x2="244" y2="242" stroke="#6E4B3A" strokeWidth="4" />
            <rect x="235" y="133" width="18" height="34" fill="url(#jp-kawara)" stroke="#334E30" strokeWidth="1.3" />
            <text x="244" y="124" textAnchor="middle" fill="#2B211B" fontSize="8" fontWeight="700">中潜り</text>

            {/* 内露地：石灯籠（六角屋根） */}
            <g transform="translate(274,190)">
              <polygon points="0,-8 7,-4 7,4 0,8 -7,4 -7,-4" fill="#CFC8BD" stroke="#5E5148" strokeWidth="1" />
              <circle cx="0" cy="0" r="2.6" fill="#FFE094" />
              <text x="0" y="18" textAnchor="middle" fill="#334E30" fontSize="7">石灯籠</text>
            </g>

            {/* 内露地：蹲踞（手水鉢＋柄杓） */}
            <g transform="translate(292,106)">
              <circle cx="0" cy="0" r="9" fill="#B6C0B4" stroke="#4A6B46" strokeWidth="1.2" />
              <circle cx="0" cy="0" r="5" fill="#9BC3C8" />
              <line x1="-6" y1="6" x2="8" y2="-6" stroke="#8C624C" strokeWidth="1.5" />
              <text x="0" y="-14" textAnchor="middle" fill="#334E30" fontSize="7.5" fontWeight="600">蹲踞</text>
            </g>

            {/* 不規則に連なる飛石 */}
            {[
              [172, 152, 7, 5],
              [189, 146, 6, 4.5],
              [206, 151, 7, 4.5],
              [223, 149, 6, 4.5],
              [262, 147, 7, 5],
              [278, 138, 6.5, 4.5],
              [293, 131, 6, 4.5],
              [311, 138, 7.5, 5],
            ].map(([cx, cy, rx, ry], idx) => (
              <ellipse key={idx} cx={cx} cy={cy} rx={rx} ry={ry} fill="#9E9489" stroke="#5E5148" strokeWidth="0.9" />
            ))}
            <text x="204" y="114" textAnchor="middle" fill="#5E5148" fontSize="8">外露地</text>
            <text x="292" y="164" textAnchor="middle" fill="#5E5148" fontSize="8">内露地</text>
            <text x="247" y="278" textAnchor="middle" fill="#334E30" fontSize="9.5" fontWeight="700">2. 露地・中潜り</text>
          </g>

          {/* === ゾーン3：にじり口・小間（三畳台目＋床＋炉＋踏石） === */}
          <g onClick={() => setStep(3)} style={{ cursor: 'pointer' }} role="button" tabIndex={0} aria-label="3. にじり口・小間">
            <rect
              x="329"
              y="45"
              width="112"
              height="216"
              fill={step === 3 ? '#DCEAD6' : '#F3F7F0'}
              stroke={step === 3 ? '#4A6B46' : '#C2D6BC'}
              strokeWidth={step === 3 ? 2.4 : 1}
            />
            {/* 軒の出 */}
            <rect x="334" y="76" width="102" height="148" fill="#E8DED2" stroke="#6E4B3A" strokeWidth="1" />
            {/* 小間の床（掛軸入り） */}
            <rect x="344" y="84" width="44" height="20" fill="#F8F3EC" stroke="#6E4B3A" strokeWidth="1.4" />
            <line x1="358" y1="88" x2="374" y2="88" stroke="#8C624C" strokeWidth="1.2" />
            <text x="366" y="99" textAnchor="middle" fill="#2B211B" fontSize="7.5" fontWeight="600">床</text>

            {/* 三畳台目の畳割（畳縁をはっきり描写） */}
            <rect x="344" y="104" width="44" height="72" fill="url(#jp-tatami-fine)" stroke="#334E30" strokeWidth="1.4" />
            <rect x="388" y="104" width="38" height="72" fill="url(#jp-tatami-fine)" stroke="#334E30" strokeWidth="1.4" />
            <rect x="344" y="176" width="82" height="36" fill="url(#jp-tatami-fine)" stroke="#334E30" strokeWidth="1.4" />
            {/* 炉と鉄釜 */}
            <rect x="374" y="140" width="14" height="14" fill="#3B312B" stroke="#6E4B3A" strokeWidth="1" />
            <circle cx="381" cy="147" r="4.5" fill="#1F1A17" stroke="#A6998A" strokeWidth="0.8" />
            {/* 下地窓マーカー */}
            <rect x="340" y="114" width="4" height="20" fill="#B2D8DC" stroke="#4A6B46" strokeWidth="0.8" />
            {/* 踏石とにじり口 */}
            <ellipse cx="327" cy="196" rx="8" ry="6" fill="#9E9489" stroke="#5E5148" strokeWidth="0.9" />
            <rect x="336" y="185" width="8" height="22" fill="#4A6B46" stroke="#2B211B" strokeWidth="0.9" />
            <text x="338" y="220" textAnchor="middle" fill="#334E30" fontSize="8" fontWeight="700">にじり口</text>

            <text x="385" y="66" textAnchor="middle" fill="#2B211B" fontSize="9.5" fontWeight="700">小間（三畳台目等）</text>
            <text x="385" y="278" textAnchor="middle" fill="#334E30" fontSize="9.5" fontWeight="700">3. にじり口・小間</text>
          </g>

          {/* === ゾーン4：複合空間（書院・残月亭 ／ 広間・七事式） === */}
          <motion.g animate={{ opacity: showComplex ? 1 : 0.34 }} transition={{ duration: 0.35 }}>
            <rect
              x="442"
              y="45"
              width="161"
              height="216"
              fill={showComplex ? '#F6ECE0' : '#FAF8F5'}
              stroke={showComplex ? '#6E4B3A' : '#C8B6A4'}
              strokeWidth={showComplex ? 2.2 : 1}
              strokeDasharray={showComplex ? undefined : '4 4'}
            />
            {/* 書院（残月亭／三井家15畳書院） */}
            <rect x="454" y="58" width="136" height="90" fill="url(#jp-tatami-fine)" stroke={showComplex ? '#6E4B3A' : '#C8B6A4'} strokeWidth="1.5" />
            {/* 畳割ライン */}
            <line x1="499" y1="58" x2="499" y2="148" stroke="#6E4B3A" strokeWidth="0.8" />
            <line x1="544" y1="58" x2="544" y2="148" stroke="#6E4B3A" strokeWidth="0.8" />
            <line x1="454" y1="103" x2="590" y2="103" stroke="#6E4B3A" strokeWidth="0.8" />
            {/* 床・違棚 */}
            <rect x="568" y="62" width="18" height="40" fill="#E8DED2" stroke="#6E4B3A" strokeWidth="1" />
            <text x="522" y="92" textAnchor="middle" fill="#6E4B3A" fontSize="10" fontWeight="700" paintOrder="stroke" stroke="#FFFFFF" strokeWidth="3">
              書院（残月亭）
            </text>
            <text x="522" y="114" textAnchor="middle" fill="#5E5148" fontSize="8" paintOrder="stroke" stroke="#FFFFFF" strokeWidth="3">
              三井家15畳書院モデル
            </text>

            {/* 広間（七事式・集団交流） */}
            <rect x="454" y="160" width="136" height="88" fill="url(#jp-tatami-fine)" stroke={showComplex ? '#4A6B46' : '#C8B6A4'} strokeWidth="1.5" />
            <line x1="454" y1="204" x2="590" y2="204" stroke="#4A6B46" strokeWidth="0.8" />
            <line x1="522" y1="160" x2="522" y2="248" stroke="#4A6B46" strokeWidth="0.8" />
            {/* 七事式の輪座ドット */}
            {showComplex &&
              [
                [490, 186],
                [522, 178],
                [554, 186],
                [556, 222],
                [522, 232],
              ].map(([cx, cy], i) => (
                <circle key={i} cx={cx} cy={cy} r="5" fill="#4A6B46" opacity="0.72" />
              ))}
            <text x="522" y="200" textAnchor="middle" fill="#334E30" fontSize="10" fontWeight="700" paintOrder="stroke" stroke="#FFFFFF" strokeWidth="3">
              広間（七事式）
            </text>
            <text x="522" y="218" textAnchor="middle" fill="#5E5148" fontSize="8" paintOrder="stroke" stroke="#FFFFFF" strokeWidth="3">
              大人数の稽古・交流
            </text>
            <text x="522" y="278" textAnchor="middle" fill="#6E4B3A" fontSize="9.5" fontWeight="600">奥の社交空間</text>
          </motion.g>

          {/* 動線アニメーション */}
          <motion.path
            d="M 58 152 L 172 152 L 244 148 L 293 132 L 327 196 L 346 196"
            fill="none"
            stroke="#4A6B46"
            strokeWidth="2.4"
            strokeDasharray="5 4"
            strokeLinecap="round"
            initial={false}
            animate={{ pathLength: step === 1 ? 0.28 : step === 2 ? 0.72 : 1 }}
            transition={{ duration: 0.55 }}
          />

          <text x="322" y="300" textAnchor="middle" fill="#5E5148" fontSize="9.5">
            {showComplex
              ? '小間の奥に書院・広間がつながり、大人数の交流にも使われていました'
              : '図の各エリア（表通り／露地／小間）を押しても切り替えられます'}
          </text>
        </svg>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={`${step}-${showComplex ? 'c' : 's'}`}
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -5 }}
          transition={{ duration: 0.2 }}
          className="rounded-lg bg-white border border-[#C2D6BC] p-4 space-y-1.5"
        >
          <p className="text-xs font-semibold text-[#334E30]">{currentStep.caption}</p>
          <p className="text-xs leading-[1.75] text-[#4A3E36]">{currentStep.detail}</p>
          {showComplex && (
            <p className="text-xs leading-[1.75] text-[#6E4B3A] pt-2 border-t border-[#ECE4DA]">
              <strong>ポイント：</strong>
              町屋の茶室は一人こもる小屋ではなく、奥に書院や広間（七事式用）が並ぶ「都市の社交スペース」でした。
            </p>
          )}
        </motion.div>
      </AnimatePresence>

      {soujikiQuote && <PrimaryQuoteCard quote={soujikiQuote} theme="jp" />}
      {rojiSource?.url && (
        <ExternalSourceCard
          theme="jp"
          licenseLabel="公式図版"
          repositoryOrId={rojiSource.author}
          title={rojiSource.title}
          subtitle={rojiSource.publicationInfo}
          url={rojiSource.url}
        />
      )}
    </div>
  );
}
