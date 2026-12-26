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
    detail: '中潜り（小さな戸）を抜けると視線と音が遮られます。飛石を歩きながら日常から少しずつ離れます。',
  },
  {
    step: 3,
    label: '3. にじり口・小間',
    noiseLevel: 5,
    noiseLabel: '静かな空間 5%',
    caption: '身をかがめて入る小さな茶室',
    detail: 'にじり口を通って入ると、外のにぎわいが遠のいた落ち着いた茶室（小間）にたどり着きます。',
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

      {/* 明るい建築図面テイストの町屋敷平面SVG */}
      <div className="rounded-xl bg-white border border-[#C2D6BC] p-3 sm:p-4 shadow-xs">
        <svg
          viewBox="0 0 600 280"
          className="w-full h-auto block"
          role="img"
          aria-label="間口4間半余×奥行16間余の細長い町屋敷平面図。表通り、露地、小間、奥の書院と広間の配置。"
        >
          <defs>
            <pattern id="jp-tatami-light" width="12" height="12" patternUnits="userSpaceOnUse">
              <rect width="12" height="12" fill="#E9EFE0" />
              <path d="M 0 6 H 12 M 6 0 V 12" stroke="#C5D4BA" strokeWidth="0.7" />
            </pattern>
          </defs>

          {/* 寸法線 */}
          <line x1="36" y1="26" x2="564" y2="26" stroke="#8C624C" strokeWidth="1" />
          <line x1="36" y1="21" x2="36" y2="31" stroke="#8C624C" strokeWidth="1" />
          <line x1="564" y1="21" x2="564" y2="31" stroke="#8C624C" strokeWidth="1" />
          <text x="300" y="19" textAnchor="middle" fill="#6E4B3A" fontSize="11" fontWeight="600">
            奥行 16間余（約30m）
          </text>
          <line x1="18" y1="48" x2="18" y2="238" stroke="#8C624C" strokeWidth="1" />
          <line x1="13" y1="48" x2="23" y2="48" stroke="#8C624C" strokeWidth="1" />
          <line x1="13" y1="238" x2="23" y2="238" stroke="#8C624C" strokeWidth="1" />
          <text x="13" y="143" textAnchor="middle" fill="#6E4B3A" fontSize="10" fontWeight="600" transform="rotate(-90 13 143)">
            間口 4間半余
          </text>

          <rect x="36" y="48" width="528" height="190" rx="4" fill="#FAF8F5" stroke="#8C624C" strokeWidth="1.6" />

          {/* ゾーン1：表通り */}
          <g onClick={() => setStep(1)} style={{ cursor: 'pointer' }} role="button" tabIndex={0} aria-label="1. 表通り・庇下通り">
            <rect
              x="38"
              y="50"
              width="126"
              height="186"
              fill={step === 1 ? '#F2E7DC' : '#F6F2EC'}
              stroke={step === 1 ? '#4A6B46' : '#DFD3C6'}
              strokeWidth={step === 1 ? 2.4 : 1}
            />
            {[0, 1, 2].map((i) => (
              <motion.circle
                key={i}
                cx="56"
                cy={96 + i * 48}
                r={14}
                fill="none"
                stroke="#8C624C"
                strokeWidth="1.2"
                initial={false}
                animate={{
                  opacity: step === 1 ? [0.2, 0.7, 0.2] : 0.14,
                  scale: step === 1 ? [0.85, 1.4, 0.85] : 0.9,
                }}
                transition={{ duration: 2.5, repeat: step === 1 ? Infinity : 0, delay: i * 0.4 }}
                style={{ transformOrigin: `56px ${96 + i * 48}px` }}
              />
            ))}
            <rect x="86" y="50" width="22" height="186" fill="#E8DED2" stroke="#C8B6A4" strokeWidth="0.8" />
            <text x="101" y="72" textAnchor="middle" fill="#2B211B" fontSize="10" fontWeight="700">
              1. 表通り
            </text>
            <text x="101" y="86" textAnchor="middle" fill="#5E5148" fontSize="9.5">
              庇下通り・表門
            </text>
            <rect x="118" y="88" width="38" height="106" fill="#EDE4D8" stroke="#C8B6A4" strokeWidth="0.8" />
            <text x="137" y="144" textAnchor="middle" fill="#5E5148" fontSize="8.5">
              見世・土間
            </text>
          </g>

          {/* ゾーン2：露地・中潜り */}
          <g onClick={() => setStep(2)} style={{ cursor: 'pointer' }} role="button" tabIndex={0} aria-label="2. 露地・中潜り">
            <rect
              x="166"
              y="50"
              width="138"
              height="186"
              fill={step === 2 ? '#E4F0E0' : '#EFF5EC'}
              stroke={step === 2 ? '#4A6B46' : '#C2D6BC'}
              strokeWidth={step === 2 ? 2.4 : 1}
            />
            <line x1="226" y1="50" x2="226" y2="128" stroke="#6E4B3A" strokeWidth="3.2" />
            <line x1="226" y1="158" x2="226" y2="236" stroke="#6E4B3A" strokeWidth="3.2" />
            <rect x="220" y="129" width="12" height="28" fill="#4A6B46" stroke="#334E30" strokeWidth="0.8" />
            <text x="226" y="121" textAnchor="middle" fill="#2B211B" fontSize="8.5" fontWeight="600">
              中潜り
            </text>
            {[
              [180, 152],
              [196, 146],
              [212, 143],
              [244, 142],
              [262, 148],
              [280, 144],
              [294, 138],
            ].map(([cx, cy], idx) => (
              <ellipse key={idx} cx={cx} cy={cy} rx="6.5" ry="4.5" fill="#9E9489" stroke="#6E4B3A" strokeWidth="0.8" />
            ))}
            <circle cx="195" cy="92" r="16" fill="#B8D0AF" stroke="#4A6B46" strokeWidth="1" />
            <circle cx="272" cy="198" r="18" fill="#B8D0AF" stroke="#4A6B46" strokeWidth="1" />
            <circle cx="275" cy="108" r="7" fill="#D5E3D2" stroke="#4A6B46" strokeWidth="1" />
            <text x="275" y="96" textAnchor="middle" fill="#334E30" fontSize="8">
              蹲踞
            </text>
            <text x="235" y="72" textAnchor="middle" fill="#2B211B" fontSize="10" fontWeight="700">
              2. 露地・中潜り
            </text>
            <text x="195" y="216" textAnchor="middle" fill="#5E5148" fontSize="8.5">
              外露地
            </text>
            <text x="268" y="226" textAnchor="middle" fill="#5E5148" fontSize="8.5">
              内露地
            </text>
          </g>

          {/* ゾーン3：にじり口・小間 */}
          <g onClick={() => setStep(3)} style={{ cursor: 'pointer' }} role="button" tabIndex={0} aria-label="3. にじり口・小間">
            <rect
              x="306"
              y="50"
              width="98"
              height="186"
              fill={step === 3 ? '#DCEAD6' : '#F3F7F0'}
              stroke={step === 3 ? '#4A6B46' : '#C2D6BC'}
              strokeWidth={step === 3 ? 2.4 : 1}
            />
            <rect x="322" y="96" width="66" height="94" fill="url(#jp-tatami-light)" stroke="#6E4B3A" strokeWidth="1.2" />
            <rect x="352" y="138" width="14" height="14" fill="#6E4B3A" stroke="#2B211B" strokeWidth="1" />
            <rect x="303" y="128" width="7" height="20" fill="#4A6B46" />
            <text x="313" y="160" textAnchor="start" fill="#334E30" fontSize="8.5" fontWeight="600">
              にじり口
            </text>
            <text x="355" y="72" textAnchor="middle" fill="#2B211B" fontSize="10" fontWeight="700">
              3. 小間
            </text>
            <text x="355" y="85" textAnchor="middle" fill="#5E5148" fontSize="8.5">
              三畳台目等
            </text>
            <rect x="326" y="100" width="24" height="12" fill="#E8DED2" stroke="#6E4B3A" strokeWidth="0.8" />
            <text x="338" y="109" textAnchor="middle" fill="#2B211B" fontSize="7.5">
              床
            </text>
          </g>

          {/* 複合空間（書院・広間） */}
          <motion.g animate={{ opacity: showComplex ? 1 : 0.35 }} transition={{ duration: 0.35 }}>
            <rect
              x="406"
              y="50"
              width="156"
              height="186"
              fill={showComplex ? '#F5ECE2' : '#FAF8F5'}
              stroke={showComplex ? '#6E4B3A' : '#C8B6A4'}
              strokeWidth={showComplex ? 2.2 : 1}
              strokeDasharray={showComplex ? undefined : '4 4'}
            />
            <rect x="418" y="66" width="132" height="74" fill={showComplex ? '#FFFFFF' : '#F3EFE9'} stroke={showComplex ? '#8C624C' : '#C8B6A4'} strokeWidth="1.3" />
            <text x="484" y="98" textAnchor="middle" fill={showComplex ? '#6E4B3A' : '#7A6B60'} fontSize="11" fontWeight="700">
              書院（残月亭）
            </text>
            <text x="484" y="114" textAnchor="middle" fill={showComplex ? '#5E5148' : '#8F8278'} fontSize="9">
              三井家15畳書院モデル
            </text>
            <rect x="418" y="150" width="132" height="74" fill={showComplex ? '#FFFFFF' : '#F3EFE9'} stroke={showComplex ? '#4A6B46' : '#C8B6A4'} strokeWidth="1.3" />
            <text x="484" y="182" textAnchor="middle" fill={showComplex ? '#334E30' : '#7A6B60'} fontSize="11" fontWeight="700">
              広間（七事式）
            </text>
            <text x="484" y="198" textAnchor="middle" fill={showComplex ? '#5E5148' : '#8F8278'} fontSize="9">
              大人数の稽古・交流
            </text>
          </motion.g>

          <motion.path
            d="M 56 144 L 160 144 L 226 144 L 306 140"
            fill="none"
            stroke="#4A6B46"
            strokeWidth="2.2"
            strokeDasharray="5 4"
            initial={false}
            animate={{ pathLength: step === 1 ? 0.35 : step === 2 ? 0.72 : 1 }}
            transition={{ duration: 0.5 }}
          />

          <text x="300" y="262" textAnchor="middle" fill="#5E5148" fontSize="9.5">
            {showComplex
              ? '小間の奥に書院・広間がつながり、大人数の交流にも使われていました'
              : '図のゾーンを押しても切り替えられます'}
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
