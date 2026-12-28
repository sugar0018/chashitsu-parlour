import { useState } from 'react';
import { ScanEye } from 'lucide-react';
import { PRIMARY_QUOTES } from '../../data/exhibition';
import { PrimaryQuoteCard } from '../common/PrimaryQuoteCard';

export function BackstageXRaySlider() {
  const [xrayPct, setXrayPct] = useState(35);

  const spectator10 = PRIMARY_QUOTES.find((q) => q.id === 'spectator-10');
  const defoeCredit = PRIMARY_QUOTES.find((q) => q.id === 'defoe-credit');
  const scanX = (xrayPct / 100) * 560;

  return (
    <div className="space-y-4 pt-6 border-t border-[#B2D8DC]">
      <div className="space-y-1">
        <p className="text-xs font-semibold text-[#14525B] flex items-center gap-2">
          <span className="h-px w-5 bg-[#1E6F7A]" aria-hidden="true" />
          <span>イギリス｜表舞台と舞台裏</span>
        </p>
        <h3 className="font-heading-jp jp-heading-wrap text-lg sm:text-xl font-semibold text-[#2B211B] flex items-center gap-2">
          <ScanEye className="w-4 h-4 text-[#1E6F7A]" aria-hidden="true" />
          <span>X-Rayスライダー：不可視化された家事労働</span>
        </h3>
        <p className="text-sm leading-[1.8] text-[#4A3E36]">
          優雅なティータイムと女主人の「白く滑らかな手」の背後には、1〜2名の女性使用人による清掃・熱湯運搬・磁器洗浄の労働が存在しました（Vickery 1993／Caddick 2010 参照）。
        </p>
      </div>

      <div className="rounded-lg bg-white border border-[#B2D8DC] px-4 py-3 space-y-2 shadow-xs">
        <div className="flex items-center justify-between text-xs">
          <span className="font-semibold text-[#2B211B]">透視度</span>
          <span className="font-semibold text-[#14525B] tabular-nums">
            {xrayPct < 25 ? `表舞台（${xrayPct}%）` : xrayPct < 75 ? `透視中（${xrayPct}%）` : `舞台裏（${xrayPct}%）`}
          </span>
        </div>
        <input
          type="range"
          min={0}
          max={100}
          value={xrayPct}
          onChange={(e) => setXrayPct(Number(e.target.value))}
          aria-label="表舞台から舞台裏を透視するX-Rayスライダー"
          className="w-full h-2 rounded-lg appearance-none bg-[#E2F2F4] accent-[#1E6F7A] cursor-pointer"
        />
        <div className="flex flex-wrap gap-1.5 pt-1">
          {[
            { label: '表舞台（0%）', val: 0 },
            { label: 'X-Ray透視（50%）', val: 50 },
            { label: '舞台裏（100%）', val: 100 },
          ].map((p) => (
            <button
              key={p.val}
              type="button"
              onClick={() => setXrayPct(p.val)}
              aria-pressed={xrayPct === p.val}
              className={[
                'px-2.5 py-1 rounded-full text-[11px] font-medium border transition-colors',
                xrayPct === p.val
                  ? 'bg-[#1E6F7A] text-white border-[#1E6F7A]'
                  : 'bg-[#F2F9FA] text-[#14525B] border-[#B2D8DC] hover:bg-[#E2F2F4]',
              ].join(' ')}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-xl overflow-hidden border border-[#B2D8DC] shadow-xs bg-white">
        <svg
          viewBox="0 0 560 260"
          className="w-full h-auto block"
          role="img"
          aria-label="表舞台のティータイムの裏に隠れた、女性使用人の石炭掃除・お湯運び・磁器洗いの図解"
        >
          <defs>
            <clipPath id="xray-behind-clip-fm">
              <rect x="0" y="0" width={scanX} height="260" />
            </clipPath>
          </defs>

          {/* 表舞台（明るい白 × F&M青） */}
          <g>
            <rect width="560" height="260" fill="#F2F9FA" />
            <rect x="24" y="20" width="512" height="220" rx="6" fill="#FFFFFF" stroke="#5FA8B0" strokeWidth="1.6" />
            <text x="415" y="46" textAnchor="middle" fill="#14525B" fontSize="11" fontWeight="700">
              表舞台（Front Stage）
            </text>

            <rect x="86" y="138" width="84" height="58" rx="2" fill="#FAF8F5" stroke="#8C624C" strokeWidth="1.4" />
            <line x1="96" y1="152" x2="160" y2="152" stroke="#2B211B" strokeWidth="1.5" />
            <line x1="96" y1="164" x2="156" y2="164" stroke="#A89B8F" strokeWidth="1" />
            <line x1="96" y1="174" x2="152" y2="174" stroke="#A89B8F" strokeWidth="1" />
            <text x="128" y="214" textAnchor="middle" fill="#5E5148" fontSize="9.5" fontWeight="600">
              新聞の朗読
            </text>

            <rect x="216" y="164" width="164" height="14" rx="3" fill="#6E4B3A" />
            <ellipse cx="272" cy="154" rx="18" ry="12" fill="#FFFFFF" stroke="#1E6F7A" strokeWidth="1.8" />
            <ellipse cx="330" cy="146" rx="22" ry="18" fill="#E2F2F4" stroke="#14525B" strokeWidth="1.6" />
            <text x="298" y="206" textAnchor="middle" fill="#14525B" fontSize="10" fontWeight="600">
              中国磁器・銀器・茶卓
            </text>

            <circle cx="446" cy="134" r="24" fill="#F5F0E8" stroke="#8C624C" strokeWidth="1.6" />
            <path d="M 420 144 Q 444 134 472 142" fill="none" stroke="#8C624C" strokeWidth="2.5" />
            <text x="446" y="176" textAnchor="middle" fill="#6E4B3A" fontSize="9.5" fontWeight="600">
              女主人の「白い手」
            </text>
            <text x="446" y="191" textAnchor="middle" fill="#5E5148" fontSize="8.5">
              茶葉の鍵と計量を担当
            </text>
          </g>

          {/* 舞台裏（透視コントラストのため濃ティール×茶） */}
          <g clipPath="url(#xray-behind-clip-fm)">
            <rect width="560" height="260" fill="#1A353B" />
            <rect x="24" y="20" width="512" height="220" rx="6" fill="#21434A" stroke="#7AC0C6" strokeWidth="1.5" strokeDasharray="5 4" />
            <text x="280" y="46" textAnchor="middle" fill="#D5ECEF" fontSize="11" fontWeight="700">
              舞台裏 — 女性使用人1〜2人の仕事
            </text>

            <rect x="44" y="76" width="146" height="126" rx="6" fill="#172D32" stroke="#7AC0C6" strokeWidth="1.2" />
            <circle cx="117" cy="112" r="18" fill="#6E4B3A" stroke="#F5F0E8" strokeWidth="1.4" />
            <text x="117" y="116" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700">①</text>
            <text x="117" y="148" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="600">石炭煤の清掃</text>
            <text x="117" y="166" textAnchor="middle" fill="#D5ECEF" fontSize="9">早朝の暖炉灰出しと</text>
            <text x="117" y="180" textAnchor="middle" fill="#D5ECEF" fontSize="9">室内そうじ</text>

            <rect x="207" y="76" width="146" height="126" rx="6" fill="#172D32" stroke="#7AC0C6" strokeWidth="1.2" />
            <circle cx="280" cy="112" r="18" fill="#6E4B3A" stroke="#F5F0E8" strokeWidth="1.4" />
            <text x="280" y="116" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700">②</text>
            <text x="280" y="148" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="600">重い熱湯の運搬</text>
            <text x="280" y="166" textAnchor="middle" fill="#D5ECEF" fontSize="9">台所から部屋へ</text>
            <text x="280" y="180" textAnchor="middle" fill="#D5ECEF" fontSize="9">やかんを運ぶ</text>

            <rect x="370" y="76" width="146" height="126" rx="6" fill="#172D32" stroke="#7AC0C6" strokeWidth="1.2" />
            <circle cx="443" cy="112" r="18" fill="#6E4B3A" stroke="#F5F0E8" strokeWidth="1.4" />
            <text x="443" y="116" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700">③</text>
            <text x="443" y="148" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="600">磁器の湯水洗浄</text>
            <text x="443" y="166" textAnchor="middle" fill="#D5ECEF" fontSize="9">高価なカップを</text>
            <text x="443" y="180" textAnchor="middle" fill="#D5ECEF" fontSize="9">割らないよう手洗い</text>

            <text x="280" y="224" textAnchor="middle" fill="#F5E1B5" fontSize="9.5">
              表舞台の清潔さは、こうした裏方の仕事に支えられていました
            </text>
          </g>

          <line x1={scanX} y1="0" x2={scanX} y2="260" stroke="#6E4B3A" strokeWidth="2.5" />
          <circle cx={scanX} cy="130" r="8" fill="#6E4B3A" stroke="#FFFFFF" strokeWidth="2" />
        </svg>
      </div>

      <div className="space-y-3">
        {spectator10 && <PrimaryQuoteCard quote={spectator10} theme="uk" />}
        {defoeCredit && <PrimaryQuoteCard quote={defoeCredit} theme="uk" />}
      </div>
    </div>
  );
}
