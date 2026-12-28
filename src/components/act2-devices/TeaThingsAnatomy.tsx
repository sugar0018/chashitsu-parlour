import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TEA_THINGS_HOTSPOTS } from '../../data/artifacts';
import { PRIMARY_QUOTES } from '../../data/exhibition';
import { PrimaryQuoteCard } from '../common/PrimaryQuoteCard';

export function TeaThingsAnatomy() {
  const [activeId, setActiveId] = useState(TEA_THINGS_HOTSPOTS[1].id);

  const activeSpot =
    TEA_THINGS_HOTSPOTS.find((s) => s.id === activeId) ?? TEA_THINGS_HOTSPOTS[0];
  const spectator328 = PRIMARY_QUOTES.find((q) => q.id === 'spectator-328');

  return (
    <div className="space-y-4 pt-6 border-t border-[#B2D8DC]">
      <div className="space-y-1">
        <p className="text-xs font-semibold text-[#14525B] flex items-center gap-2">
          <span className="h-px w-5 bg-[#1E6F7A]" aria-hidden="true" />
          <span>イギリス｜茶器の機能連関</span>
        </p>
        <h3 className="font-heading-jp jp-heading-wrap text-lg sm:text-xl font-semibold text-[#2B211B]">
          ティー・シングズ（Tea Things）の機能解剖
        </h3>
        <p className="text-sm leading-[1.8] text-[#4A3E36]">
          各番号を選択すると、磁器・銀器・家具・施錠茶箱が織りなす物理的合理性と管理規範の解説が表示されます。
        </p>
      </div>

      {/* ピン座標（26/58, 54/42, 72/46, 44/84）に厳密に合わせた精細図解 */}
      <div className="relative w-full aspect-[16/11] rounded-xl overflow-hidden bg-white border border-[#B2D8DC] shadow-xs">
        <svg
          viewBox="0 0 800 550"
          className="w-full h-full block"
          role="img"
          aria-label="ティーテーブル周囲の4つの機能要素。透かし彫りの立ち上がり縁、無取っ手の中国磁器茶碗、保温用アルコールランプ付き銀ケトル、鍵穴金具付き茶箱。"
        >
          <defs>
            <linearGradient id="anatomy-bg-fine" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#E6F3F5" />
              <stop offset="68%" stopColor="#FAF8F5" />
              <stop offset="100%" stopColor="#EEE5D9" />
            </linearGradient>
            <linearGradient id="silver-kettle" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#B8C8CC" />
              <stop offset="35%" stopColor="#FFFFFF" />
              <stop offset="65%" stopColor="#DCE8EB" />
              <stop offset="100%" stopColor="#94A8AD" />
            </linearGradient>
            <linearGradient id="mahogany-top" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#9E7158" />
              <stop offset="100%" stopColor="#6E4B3A" />
            </linearGradient>
          </defs>

          <rect width="800" height="550" fill="url(#anatomy-bg-fine)" />
          {/* 羽目板の背景線 */}
          <line x1="0" y1="360" x2="800" y2="360" stroke="#D7E2E4" strokeWidth="1.5" />
          {/* 床影 */}
          <ellipse cx="400" cy="498" rx="300" ry="30" fill="#6E4B3A" opacity="0.09" />

          {/* === チッペンデール風チャイナテーブル本体＋ピン1: 立ち上がり縁 (x=208, y=319) === */}
          {/* 彫刻猫脚＆曲線貫 */}
          <path d="M 192 346 C 174 398 206 446 188 486 L 204 486 C 218 446 202 398 214 346 Z" fill="#6E4B3A" stroke="#3D291E" strokeWidth="2" />
          <path d="M 608 346 C 626 398 594 446 612 486 L 596 486 C 582 446 598 398 586 346 Z" fill="#6E4B3A" stroke="#3D291E" strokeWidth="2" />
          <path d="M 206 436 Q 400 396 594 436" fill="none" stroke="#6E4B3A" strokeWidth="7" />
          {/* 幕板と隅飾り */}
          <rect x="148" y="334" width="504" height="16" rx="3" fill="#5E3E2F" stroke="#3D291E" strokeWidth="2" />
          <path d="M 192 350 Q 222 350 226 372" fill="none" stroke="#6E4B3A" strokeWidth="3.5" />
          <path d="M 608 350 Q 578 350 574 372" fill="none" stroke="#6E4B3A" strokeWidth="3.5" />
          {/* マホガニー天板 */}
          <polygon points="164,292 636,292 652,334 148,334" fill="url(#mahogany-top)" stroke="#3D291E" strokeWidth="2.2" />
          {/* 四辺の透かし彫り立ち上がり縁（Gallery / Frets） */}
          <rect x="148" y="294" width="504" height="28" fill="#FAF5EE" fillOpacity="0.28" stroke="#1E6F7A" strokeWidth="2.4" />
          {Array.from({ length: 24 }).map((_, i) => (
            <g key={i}>
              <rect x={160 + i * 20} y="299" width="12" height="18" fill="none" stroke="#5FA8B0" strokeWidth="1.5" />
              <line x1={160 + i * 20} y1="299" x2={172 + i * 20} y2="317" stroke="#5FA8B0" strokeWidth="0.9" />
            </g>
          ))}
          {/* 給仕盆（トレイ） */}
          <ellipse cx="426" cy="300" rx="200" ry="12" fill="#E9F3F5" stroke="#1E6F7A" strokeWidth="1.4" />

          {/* 左脇：朱泥／磁器の急須とスロップ・ボウル＋スプーン皿（実作品の茶器構成） */}
          <g>
            {/* スロップ・ボウル */}
            <path d="M 190 258 C 192 284 206 294 226 294 C 246 294 260 284 262 258 Z" fill="#FFFFFF" stroke="#1E6F7A" strokeWidth="1.8" />
            <ellipse cx="226" cy="258" rx="36" ry="7" fill="#E2F2F4" stroke="#1E6F7A" strokeWidth="1.4" />
            {/* 急須（ティーポット） */}
            <ellipse cx="308" cy="258" rx="38" ry="30" fill="#D98B68" stroke="#6E4B3A" strokeWidth="2" />
            <path d="M 272 256 Q 248 242 246 222" fill="none" stroke="#6E4B3A" strokeWidth="5.5" strokeLinecap="round" />
            <path d="M 342 242 Q 366 254 344 272" fill="none" stroke="#6E4B3A" strokeWidth="4.5" strokeLinecap="round" />
            <ellipse cx="308" cy="228" rx="18" ry="5" fill="#C47452" stroke="#6E4B3A" strokeWidth="1.5" />
            <circle cx="308" cy="220" r="5" fill="#6E4B3A" />
            {/* 小皿とスプーン */}
            <ellipse cx="348" cy="294" rx="28" ry="7" fill="#DCE8EB" stroke="#14525B" strokeWidth="1.2" />
            <line x1="330" y1="294" x2="362" y2="294" stroke="#809499" strokeWidth="2" />
          </g>

          {/* === ピン2: 小容量・無取っ手の中国磁器カップ (x=432, y=231) === */}
          <g>
            {/* 受け皿（ソーサー） */}
            <ellipse cx="432" cy="292" rx="64" ry="13" fill="#FFFFFF" stroke="#1E6F7A" strokeWidth="2" />
            <ellipse cx="432" cy="290" rx="46" ry="8" fill="#E2F2F4" stroke="#5FA8B0" strokeWidth="1" />
            {/* 小椀（取っ手なし） */}
            <path
              d="M 392 224 C 394 268 410 288 432 288 C 454 288 470 268 472 224 Z"
              fill="#FFFFFF"
              stroke="#1E6F7A"
              strokeWidth="2.4"
            />
            {/* 青絵唐草文様バンド */}
            <path d="M 396 242 Q 432 252 468 242" fill="none" stroke="#1E6F7A" strokeWidth="2" />
            <path d="M 400 256 Q 416 264 432 256 Q 448 264 464 256" fill="none" stroke="#5FA8B0" strokeWidth="1.8" />
            <path d="M 408 274 Q 432 280 456 274" fill="none" stroke="#1E6F7A" strokeWidth="1.4" />
            {/* 口縁 */}
            <ellipse cx="432" cy="224" rx="40" ry="9" fill="#E2F2F4" stroke="#1E6F7A" strokeWidth="1.8" />
            <ellipse cx="432" cy="225" rx="33" ry="6" fill="#B87D52" opacity="0.55" />
            {/* 湯気 */}
            <path d="M 418 210 Q 412 192 420 176 M 440 208 Q 448 188 438 172" fill="none" stroke="#5FA8B0" strokeWidth="2" opacity="0.55" strokeLinecap="round" />
          </g>

          {/* === ピン3: 保温用アルコールランプ＆銀ケトル (x=576, y=253) === */}
          <g>
            {/* 三脚スタンド */}
            <path d="M 544 268 L 536 296 M 608 268 L 616 296 M 576 274 L 576 296" stroke="#14525B" strokeWidth="4" strokeLinecap="round" />
            <ellipse cx="576" cy="268" rx="36" ry="7" fill="#D5E4E7" stroke="#14525B" strokeWidth="1.8" />
            {/* アルコールランプ皿と炎 */}
            <rect x="556" y="282" width="40" height="12" rx="3" fill="#B8C8CC" stroke="#14525B" strokeWidth="1.5" />
            <ellipse cx="576" cy="276" rx="10" ry="9" fill="#FFE094" stroke="#C9733C" strokeWidth="1.2" />
            <ellipse cx="576" cy="278" rx="5" ry="5" fill="#FFF8DC" />
            {/* 銀ケトル本体（金属グラデーション） */}
            <ellipse cx="576" cy="226" rx="46" ry="38" fill="url(#silver-kettle)" stroke="#14525B" strokeWidth="2.4" />
            {/* 刻み模様帯 */}
            <path d="M 532 232 Q 576 244 620 232" fill="none" stroke="#809499" strokeWidth="1.2" />
            {/* 蓋とつまみ */}
            <ellipse cx="576" cy="190" rx="22" ry="6" fill="#E4EFF1" stroke="#14525B" strokeWidth="1.5" />
            <circle cx="576" cy="180" r="5" fill="#14525B" />
            {/* 上吊りハンドル */}
            <path d="M 536 198 Q 576 138 616 198" fill="none" stroke="#14525B" strokeWidth="4.5" strokeLinecap="round" />
            <path d="M 558 168 Q 576 164 594 168" fill="none" stroke="#3D291E" strokeWidth="6" strokeLinecap="round" />
            {/* S字注口 */}
            <path d="M 620 226 Q 646 218 654 196 Q 658 188 666 192" fill="none" stroke="#14525B" strokeWidth="6" strokeLinecap="round" />
            {/* 強い光沢ハイライト */}
            <ellipse cx="556" cy="212" rx="10" ry="18" fill="#FFFFFF" opacity="0.82" transform="rotate(-18 556 212)" />
          </g>

          {/* === ピン4: 正面に鍵穴金具を備えたボンベ茶箱 (x=352, y=462) === */}
          <g>
            {/* 渦巻き猫脚 */}
            <path d="M 272 486 Q 260 494 266 502 Q 278 500 284 486" fill="#6E4B3A" stroke="#3D291E" strokeWidth="1.6" />
            <path d="M 432 486 Q 444 494 438 502 Q 426 500 420 486" fill="#6E4B3A" stroke="#3D291E" strokeWidth="1.6" />
            {/* ボンベ曲線胴 */}
            <path
              d="M 276 420 C 262 444 282 470 268 486 L 436 486 C 422 470 442 444 428 420 Z"
              fill="#6E4B3A"
              stroke="#3D291E"
              strokeWidth="2.4"
            />
            {/* 段付きの蓋と真鍮取っ手 */}
            <polygon points="274,420 288,402 416,402 430,420" fill="#8C624C" stroke="#3D291E" strokeWidth="2" />
            <path d="M 332 402 Q 352 384 372 402" fill="none" stroke="#E8C988" strokeWidth="3.5" />
            {/* 装飾真鍮鍵穴金具（エスカッション） */}
            <path d="M 336 426 Q 352 420 368 426 L 364 462 Q 352 472 340 462 Z" fill="#E8C988" stroke="#5A3C2B" strokeWidth="1.6" />
            <circle cx="352" cy="442" r="4.5" fill="#2B211B" />
            <path d="M 349.5 444 L 348 456 L 356 456 L 354.5 444 Z" fill="#2B211B" />
          </g>

          {/* わかりやすい案内ラベル */}
          <text x="190" y="378" textAnchor="start" fill="#4F3424" fontSize="12.5" fontWeight="700" paintOrder="stroke" stroke="#FFFFFF" strokeWidth="3.5">
            立ち上がり縁（Gallery）
          </text>
          <text x="432" y="158" textAnchor="middle" fill="#14525B" fontSize="12.5" fontWeight="700" paintOrder="stroke" stroke="#FFFFFF" strokeWidth="3.5">
            中国磁器（無取っ手）
          </text>
          <text x="576" y="132" textAnchor="middle" fill="#14525B" fontSize="12.5" fontWeight="700" paintOrder="stroke" stroke="#FFFFFF" strokeWidth="3.5">
            銀ケトル・保温ランプ
          </text>
          <text x="452" y="458" fill="#4F3424" fontSize="12.5" fontWeight="700" paintOrder="stroke" stroke="#FFFFFF" strokeWidth="3.5">
            鍵付き茶箱（Tea Chest）
          </text>
        </svg>

        {TEA_THINGS_HOTSPOTS.map((spot, idx) => {
          const isActive = spot.id === activeId;
          return (
            <button
              key={spot.id}
              type="button"
              onClick={() => setActiveId(spot.id)}
              aria-pressed={isActive}
              aria-label={`機能ピン${idx + 1}: ${spot.label}`}
              style={{ left: `${spot.xPercent}%`, top: `${spot.yPercent}%` }}
              className={[
                'absolute -translate-x-1/2 -translate-y-1/2 w-6 h-6 sm:w-8 sm:h-8 rounded-full flex items-center justify-center text-[11px] sm:text-xs font-bold border-2 transition-all shadow-md',
                isActive
                  ? 'bg-[#6E4B3A] text-white border-white scale-115 ring-4 ring-[#6E4B3A]/25 z-20'
                  : 'bg-[#1E6F7A] text-white border-white hover:scale-110 z-10',
              ].join(' ')}
            >
              {idx + 1}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        {TEA_THINGS_HOTSPOTS.map((spot, idx) => {
          const active = spot.id === activeId;
          return (
            <button
              key={spot.id}
              type="button"
              onClick={() => setActiveId(spot.id)}
              aria-pressed={active}
              className={[
                'text-left px-3 py-2 rounded-lg border text-[11px] font-medium transition-colors flex items-center gap-2',
                active
                  ? 'bg-[#1E6F7A] text-white border-[#1E6F7A]'
                  : 'bg-white text-[#2B211B] border-[#B2D8DC] hover:bg-[#E2F2F4]',
              ].join(' ')}
            >
              <span
                className={[
                  'w-5 h-5 rounded-full text-[10px] font-bold flex items-center justify-center shrink-0',
                  active ? 'bg-white text-[#1E6F7A]' : 'bg-[#E2F2F4] text-[#14525B]',
                ].join(' ')}
              >
                {idx + 1}
              </span>
              <span className="leading-snug">{spot.label}</span>
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeSpot.id}
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -5 }}
          transition={{ duration: 0.2 }}
          className="rounded-lg bg-white border border-[#B2D8DC] p-4 sm:p-5 space-y-2 shadow-xs"
        >
          <p className="text-xs font-semibold text-[#6E4B3A]">{activeSpot.subtitle}</p>
          <h4 className="font-heading-jp text-base font-semibold text-[#2B211B]">
            {activeSpot.label}
          </h4>
          <p className="text-sm leading-[1.8] text-[#4A3E36]">{activeSpot.explanation}</p>
          {activeSpot.historicalNote && (
            <p className="text-xs leading-[1.75] text-[#4A3E36] bg-[#F5F0E8] border border-[#DFD3C6] rounded-md px-3.5 py-2.5 mt-2">
              <strong className="text-[#6E4B3A]">歴史的補足：</strong>
              {activeSpot.historicalNote}
            </p>
          )}
        </motion.div>
      </AnimatePresence>

      {spectator328 && <PrimaryQuoteCard quote={spectator328} theme="uk" />}
    </div>
  );
}
