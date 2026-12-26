import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CHIPPENDALE_PLATES } from '../../data/artifacts';
import { PRIMARY_QUOTES } from '../../data/exhibition';
import { PrimaryQuoteCard } from '../common/PrimaryQuoteCard';
import { ExternalSourceCard } from '../common/ExternalSourceCard';

function ChippendalePlateSvg({
  plateId,
  plateNumber,
  ornamentOpacity,
}: {
  plateId: string;
  plateNumber: string;
  ornamentOpacity: number;
}) {
  const omitHintOpacity = Math.min(1, Math.max(0, (0.65 - ornamentOpacity) * 1.6));

  return (
    <svg
      viewBox="0 0 520 290"
      className="w-full h-auto block"
      role="img"
      aria-label={`チッペンデール『指針』${plateNumber} の精細意匠図解`}
    >
      <defs>
        <pattern id="chip-grid" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#E8F1F2" strokeWidth="0.6" />
        </pattern>
        <linearGradient id="chip-wood" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FAF5EE" />
          <stop offset="100%" stopColor="#EDE2D4" />
        </linearGradient>
        <linearGradient id="chip-tray-hatch" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#E6F2F4" />
          <stop offset="100%" stopColor="#D3E8EC" />
        </linearGradient>
      </defs>

      {/* 製図紙フレーム */}
      <rect x="8" y="8" width="504" height="274" rx="4" fill="#FFFEFC" stroke="#8C624C" strokeWidth="1.3" />
      <rect x="14" y="14" width="492" height="262" fill="url(#chip-grid)" stroke="#5FA8B0" strokeWidth="0.8" opacity="0.85" />
      <text x="26" y="31" fill="#6E4B3A" fontSize="9.5" fontFamily="Cormorant Garamond, serif" fontStyle="italic" fontWeight="600">
        {plateNumber} — 1754 Pattern Drawing
      </text>

      {/* 下部縮尺スケールバー（原図版共通） */}
      <g>
        <line x1="150" y1="258" x2="370" y2="258" stroke="#5E5148" strokeWidth="1" />
        <line x1="150" y1="253" x2="150" y2="262" stroke="#5E5148" strokeWidth="1" />
        {[0, 44, 88, 132, 176, 220].map((offset, idx) => (
          <g key={offset}>
            <line x1={150 + offset} y1="253" x2={150 + offset} y2="262" stroke="#5E5148" strokeWidth="0.9" />
            <text x={150 + offset} y="271" textAnchor="middle" fill="#5E5148" fontSize="8">
              {idx} ft
            </text>
          </g>
        ))}
      </g>

      {/* 1. Plate XXXIII: ブレックファスト・テーブル（ドロップリーフ＋中国風透かし棚＋X字貫） */}
      {plateId === 'plate-33' && (
        <g>
          {/* 床影 */}
          <ellipse cx="260" cy="236" rx="126" ry="7" fill="#6E4B3A" opacity="0.09" />

          {/* 奥脚（少し細く・薄く） */}
          <rect x="180" y="106" width="8" height="122" fill="#E8F0F1" stroke="#5FA8B0" strokeWidth="1.2" />
          <rect x="332" y="106" width="8" height="122" fill="#E8F0F1" stroke="#5FA8B0" strokeWidth="1.2" />

          {/* 4本の基本角脚 */}
          <rect x="150" y="106" width="12" height="128" fill="url(#chip-wood)" stroke="#1E6F7A" strokeWidth="1.8" />
          <rect x="358" y="106" width="12" height="128" fill="url(#chip-wood)" stroke="#1E6F7A" strokeWidth="1.8" />
          {/* 幕板（中央の引き出し＋鍵穴） */}
          <rect x="162" y="106" width="196" height="26" fill="url(#chip-wood)" stroke="#1E6F7A" strokeWidth="1.8" />
          <rect x="174" y="111" width="172" height="16" fill="none" stroke="#1E6F7A" strokeWidth="1" />
          <circle cx="260" cy="119" r="2.6" fill="#6E4B3A" />
          <rect x="259" y="119" width="2" height="4" fill="#6E4B3A" />
          <text x="260" y="100" textAnchor="middle" fill="#14525B" fontSize="8">中央引き出し</text>

          {/* 折りたたみ天板（ドロップリーフ構造：左右のヒンジ線） */}
          <polygon points="104,70 416,70 442,102 78,102" fill="url(#chip-wood)" stroke="#1E6F7A" strokeWidth="1.9" />
          <rect x="78" y="100" width="364" height="7" rx="1" fill="#DCCBB7" stroke="#1E6F7A" strokeWidth="1.4" />
          {/* ヒンジ分割線 */}
          <line x1="168" y1="70" x2="156" y2="100" stroke="#1E6F7A" strokeWidth="1.1" strokeDasharray="3 2" />
          <line x1="352" y1="70" x2="364" y2="100" stroke="#1E6F7A" strokeWidth="1.1" strokeDasharray="3 2" />
          <text x="122" y="88" textAnchor="middle" fill="#5E5148" fontSize="8">折畳翼</text>
          <text x="398" y="88" textAnchor="middle" fill="#5E5148" fontSize="8">折畳翼</text>

          {/* 下部棚フレーム */}
          <rect x="162" y="196" width="196" height="7" fill="#E2F2F4" stroke="#1E6F7A" strokeWidth="1.4" />

          {/* 豪華装飾レイヤー（省略可能） */}
          <g opacity={ornamentOpacity}>
            {/* 波型カット天板アウトライン（原図左） */}
            <path
              d="M 104 70 Q 90 76 88 86 Q 76 92 78 102 L 442 102 Q 444 92 432 86 Q 430 76 416 70"
              fill="none"
              stroke="#8C624C"
              strokeWidth="2.2"
            />
            {/* 中国風透かし格子（フレットワーク）側面棚（原図右） */}
            <rect x="162" y="132" width="196" height="64" fill="none" stroke="#8C624C" strokeWidth="1.3" />
            <path
              d="M 162 196 Q 260 156 358 196"
              fill="none"
              stroke="#8C624C"
              strokeWidth="1.8"
            />
            {/* X字交差貫と中央彫刻 */}
            <path d="M 162 132 L 358 196 M 358 132 L 162 196" stroke="#8C624C" strokeWidth="1.8" />
            <path d="M 260 132 L 260 196" stroke="#8C624C" strokeWidth="1.4" />
            {/* 菱形フレット */}
            <polygon points="210,144 234,158 210,172 186,158" fill="none" stroke="#8C624C" strokeWidth="1.3" />
            <polygon points="310,144 334,158 310,172 286,158" fill="none" stroke="#8C624C" strokeWidth="1.3" />
            <circle cx="260" cy="164" r="14" fill="#FFFEFC" stroke="#8C624C" strokeWidth="1.8" />
            <circle cx="260" cy="164" r="7" fill="none" stroke="#8C624C" strokeWidth="1.3" />
            {/* 脚溝と爪足（クロー＆ボール） */}
            <line x1="154" y1="112" x2="154" y2="226" stroke="#8C624C" strokeWidth="1" />
            <line x1="158" y1="112" x2="158" y2="226" stroke="#8C624C" strokeWidth="1" />
            <line x1="362" y1="112" x2="362" y2="226" stroke="#8C624C" strokeWidth="1" />
            <line x1="366" y1="112" x2="366" y2="226" stroke="#8C624C" strokeWidth="1" />
            <path d="M 148 234 Q 156 226 164 234" fill="#8C624C" />
            <path d="M 356 234 Q 364 226 372 234" fill="#8C624C" />
          </g>

          {/* 簡略時の補助破線 */}
          <g opacity={omitHintOpacity}>
            <rect x="166" y="136" width="188" height="56" fill="none" stroke="#6E4B3A" strokeWidth="1.2" strokeDasharray="4 4" />
            <text x="260" y="168" textAnchor="middle" fill="#6E4B3A" fontSize="9.5" fontWeight="600">
              透かし格子と交差貫を省いて軽量・低価格化
            </text>
          </g>

          {/* 可動翼の開閉ミニ平面図（原図下部 A の再現） */}
          <g transform="translate(214,218)">
            <line x1="0" y1="0" x2="92" y2="0" stroke="#1E6F7A" strokeWidth="1.2" />
            <line x1="46" y1="0" x2="54" y2="22" stroke="#8C624C" strokeWidth="1.4" />
            <path d="M 54 22 A 24 24 0 0 0 70 0" fill="none" stroke="#8C624C" strokeWidth="0.9" strokeDasharray="2 2" />
            <text x="46" y="-5" textAnchor="middle" fill="#5E5148" fontSize="7.5">可動受け柱(A)</text>
          </g>
        </g>
      )}

      {/* 2. Plate XXXIV: チャイナ・テーブル（立ち上がりギャラリー＋S字猫脚＋アーチ曲線貫） */}
      {plateId === 'plate-34' && (
        <g>
          <ellipse cx="255" cy="236" rx="142" ry="7" fill="#6E4B3A" opacity="0.09" />

          {/* 奥脚 */}
          <path d="M 140 120 L 146 218" stroke="#5FA8B0" strokeWidth="5" opacity="0.5" />
          <path d="M 370 120 L 364 218" stroke="#5FA8B0" strokeWidth="5" opacity="0.5" />

          {/* 天板（奥へすぼまる透視平面） */}
          <polygon points="122,74 388,74 416,112 94,112" fill="url(#chip-wood)" stroke="#1E6F7A" strokeWidth="1.8" />
          {/* 四辺の立ち上がり縁（ギャラリー） */}
          <path d="M 122 74 L 122 60 L 388 60 L 388 74" fill="#F2F9FA" fillOpacity="0.65" stroke="#1E6F7A" strokeWidth="1.6" />
          <path d="M 94 112 L 94 98 L 122 60" fill="#E2F2F4" fillOpacity="0.55" stroke="#1E6F7A" strokeWidth="1.6" />
          <path d="M 416 112 L 416 98 L 388 60" fill="#E2F2F4" fillOpacity="0.55" stroke="#1E6F7A" strokeWidth="1.6" />
          <path d="M 94 98 L 416 98 L 416 112 L 94 112 Z" fill="#E2F2F4" fillOpacity="0.4" stroke="#1E6F7A" strokeWidth="1.8" />

          {/* 前縁の幕板 */}
          <rect x="94" y="112" width="322" height="10" fill="#DCCBB7" stroke="#1E6F7A" strokeWidth="1.5" />

          {/* シンプル仕様時の直線脚（透かしオフ時に見える） */}
          <g opacity={1 - ornamentOpacity * 0.85}>
            <rect x="108" y="122" width="11" height="110" fill="url(#chip-wood)" stroke="#1E6F7A" strokeWidth="1.7" />
            <rect x="391" y="122" width="11" height="110" fill="url(#chip-wood)" stroke="#1E6F7A" strokeWidth="1.7" />
          </g>

          {/* 豪華装飾レイヤー */}
          <g opacity={ornamentOpacity}>
            {/* 立ち上がり縁の中国風透かし彫り（フレットワーク） */}
            {Array.from({ length: 19 }).map((_, i) => (
              <g key={i}>
                <rect x={102 + i * 16.2} y="101" width="10" height="8" fill="none" stroke="#8C624C" strokeWidth="1" />
                <line x1={102 + i * 16.2} y1="101" x2={112 + i * 16.2} y2="109" stroke="#8C624C" strokeWidth="0.7" />
                <line x1={112 + i * 16.2} y1="101" x2={102 + i * 16.2} y2="109" stroke="#8C624C" strokeWidth="0.7" />
              </g>
            ))}

            {/* 隅のロココ渦巻き持ち送り（ブラケット） */}
            <path d="M 118 122 Q 148 122 152 142 Q 134 134 120 156" fill="none" stroke="#8C624C" strokeWidth="2.1" />
            <path d="M 392 122 Q 362 122 358 142 Q 376 134 390 156" fill="none" stroke="#8C624C" strokeWidth="2.1" />

            {/* S字カブリオール脚（猫脚）＋渦巻き足先 */}
            <path
              d="M 110 122 C 92 148 126 184 106 226 C 102 232 94 234 98 238 L 114 236 C 122 222 132 184 118 122"
              fill="url(#chip-wood)"
              stroke="#8C624C"
              strokeWidth="2"
            />
            <path
              d="M 400 122 C 418 148 384 184 404 226 C 408 232 416 234 412 238 L 396 236 C 388 222 378 184 392 122"
              fill="url(#chip-wood)"
              stroke="#8C624C"
              strokeWidth="2"
            />

            {/* 中央でアーチ状に交差する華麗な曲線貫＋頂部花飾り */}
            <path d="M 122 204 Q 186 196 255 154 Q 324 196 388 204" fill="none" stroke="#8C624C" strokeWidth="2.8" />
            <path d="M 152 198 Q 204 166 255 154 Q 306 166 358 198" fill="none" stroke="#8C624C" strokeWidth="1.6" />
            <path d="M 255 154 L 245 140 M 255 154 L 265 140 M 255 154 L 255 135" stroke="#8C624C" strokeWidth="2" strokeLinecap="round" />
            <circle cx="255" cy="148" r="5" fill="#FFFEFC" stroke="#8C624C" strokeWidth="1.6" />

            {/* 右上：縁透かし拡大見本(b) */}
            <g transform="translate(422,74)">
              <rect x="0" y="0" width="70" height="16" fill="#FFFEFC" stroke="#8C624C" strokeWidth="1.2" />
              {[4, 20, 36, 52].map((ox) => (
                <g key={ox}>
                  <rect x={ox} y="3" width="12" height="10" fill="none" stroke="#8C624C" strokeWidth="1" />
                  <circle cx={ox + 6} cy="8" r="2.2" fill="none" stroke="#8C624C" strokeWidth="0.9" />
                </g>
              ))}
              <text x="35" y="-5" textAnchor="middle" fill="#6E4B3A" fontSize="7.5">縁文様見本(b)</text>
            </g>
          </g>

          <g opacity={omitHintOpacity}>
            <text x="255" y="48" textAnchor="middle" fill="#6E4B3A" fontSize="9.5" fontWeight="600">
              透かし縁と猫脚・曲線貫を省き、実用的な直線脚に変更可能
            </text>
          </g>

          {/* 落下防止ラベル */}
          <text x="255" y="88" textAnchor="middle" fill="#14525B" fontSize="8.5" fontWeight="600">
            立ち上がり縁（中国磁器の滑落防止）
          </text>
        </g>
      )}

      {/* 3. Plate CX: チャイナ・ケース（細長い脚台＋3区画ガラス扉＋パゴダ屋根） */}
      {plateId === 'plate-110' && (
        <g>
          <ellipse cx="260" cy="240" rx="166" ry="6" fill="#6E4B3A" opacity="0.09" />

          {/* 細長い脚台（6本脚） */}
          {[104, 152, 224, 296, 368, 416].map((x) => (
            <rect key={x} x={x - 3} y="168" width="6" height="68" fill="url(#chip-wood)" stroke="#1E6F7A" strokeWidth="1.4" />
          ))}
          <rect x="98" y="162" width="324" height="8" fill="#DCCBB7" stroke="#1E6F7A" strokeWidth="1.6" />

          {/* 3区画＋両端タワーのキャビネット本体 */}
          {/* 左タワー */}
          <rect x="102" y="96" width="44" height="66" fill="#F2F9FA" stroke="#1E6F7A" strokeWidth="1.7" />
          {/* 左ウィング */}
          <rect x="146" y="106" width="76" height="56" fill="#F2F9FA" stroke="#1E6F7A" strokeWidth="1.7" />
          {/* 中央主ケース（2段高め） */}
          <rect x="222" y="62" width="76" height="100" fill="#FFFFFF" stroke="#1E6F7A" strokeWidth="1.9" />
          <line x1="260" y1="62" x2="260" y2="162" stroke="#1E6F7A" strokeWidth="1.3" />
          <line x1="222" y1="106" x2="298" y2="106" stroke="#1E6F7A" strokeWidth="1.4" />
          {/* 右ウィング */}
          <rect x="298" y="106" width="76" height="56" fill="#F2F9FA" stroke="#1E6F7A" strokeWidth="1.7" />
          {/* 右タワー */}
          <rect x="374" y="96" width="44" height="66" fill="#F2F9FA" stroke="#1E6F7A" strokeWidth="1.7" />

          {/* 内部に収めた中国磁器のシルエット */}
          {[
            [124, 150, 7, 10],
            [168, 150, 9, 12],
            [198, 150, 7, 14],
            [240, 98, 8, 12],
            [279, 98, 8, 12],
            [240, 150, 10, 14],
            [280, 150, 10, 14],
            [324, 150, 7, 14],
            [352, 150, 9, 12],
            [396, 150, 7, 10],
          ].map(([cx, cy, rx, ry], i) => (
            <ellipse key={i} cx={cx} cy={cy} rx={rx} ry={ry} fill="#B2D8DC" opacity="0.65" />
          ))}

          {/* 豪華装飾レイヤー（パゴダ屋根＋格子ガラス桟＋垂れ彫り） */}
          <g opacity={ornamentOpacity}>
            {/* 中央パゴダ屋根＋頂部飾り */}
            <path d="M 206 62 Q 240 54 260 36 Q 280 54 314 62 Z" fill="#F5F0E8" stroke="#8C624C" strokeWidth="1.8" />
            <path d="M 260 36 L 254 26 M 260 36 L 266 26 M 260 36 L 260 22" stroke="#8C624C" strokeWidth="1.8" />
            {/* 左右ウィング＆タワー屋根 */}
            <path d="M 94 96 Q 114 88 124 72 Q 134 88 154 96 Z" fill="#F5F0E8" stroke="#8C624C" strokeWidth="1.5" />
            <path d="M 148 106 Q 174 96 184 82 Q 194 96 220 106" fill="none" stroke="#8C624C" strokeWidth="1.6" />
            <path d="M 300 106 Q 326 96 336 82 Q 346 96 372 106" fill="none" stroke="#8C624C" strokeWidth="1.6" />
            <path d="M 366 96 Q 386 88 396 72 Q 406 88 426 96 Z" fill="#F5F0E8" stroke="#8C624C" strokeWidth="1.5" />
            {/* 複雑な幾何学格子ガラス桟 */}
            <path d="M 222 62 L 260 84 L 298 62 M 222 106 L 260 84 L 298 106" fill="none" stroke="#8C624C" strokeWidth="1.1" />
            <path d="M 222 106 L 260 134 L 298 106 M 222 162 L 260 134 L 298 162" fill="none" stroke="#8C624C" strokeWidth="1.1" />
            <polygon points="184,108 214,134 184,160 154,134" fill="none" stroke="#8C624C" strokeWidth="1.1" />
            <polygon points="336,108 366,134 336,160 306,134" fill="none" stroke="#8C624C" strokeWidth="1.1" />
            {/* 垂れ下がる透かし彫り幕板 */}
            <path d="M 104 170 Q 128 186 152 170 Q 188 188 224 170 Q 260 194 296 170 Q 332 188 368 170 Q 392 186 416 170" fill="none" stroke="#8C624C" strokeWidth="1.5" />
            {/* 彫刻脚先 */}
            {[104, 152, 224, 296, 368, 416].map((x) => (
              <path key={`f-${x}`} d={`M ${x - 8} 236 Q ${x} 226 ${x + 8} 236`} fill="none" stroke="#8C624C" strokeWidth="1.6" />
            ))}
          </g>

          <g opacity={omitHintOpacity}>
            <text x="260" y="42" textAnchor="middle" fill="#6E4B3A" fontSize="9.5" fontWeight="600">
              パゴダ屋根飾りと格子桟を省き、簡素な隅棚へ応用
            </text>
          </g>
        </g>
      )}

      {/* 4. Plates CXXVIII–CXXIX: ティー・チェスト（施錠付き茶箱） */}
      {plateId === 'plate-128-129' && (
        <g>
          <ellipse cx="260" cy="222" rx="134" ry="8" fill="#6E4B3A" opacity="0.09" />

          {/* 内部の2本の茶筒（透視点線表示） */}
          <g>
            <rect x="172" y="128" width="66" height="68" rx="3" fill="#E2F2F4" fillOpacity="0.45" stroke="#1E6F7A" strokeWidth="1.2" strokeDasharray="3 3" />
            <ellipse cx="205" cy="128" rx="33" ry="6" fill="#E2F2F4" stroke="#1E6F7A" strokeWidth="1" strokeDasharray="3 3" />
            <text x="205" y="165" textAnchor="middle" fill="#14525B" fontSize="9.5" fontWeight="600">緑茶筒</text>

            <rect x="282" y="128" width="66" height="68" rx="3" fill="#F5F0E8" fillOpacity="0.6" stroke="#8C624C" strokeWidth="1.2" strokeDasharray="3 3" />
            <ellipse cx="315" cy="128" rx="33" ry="6" fill="#F5F0E8" stroke="#8C624C" strokeWidth="1" strokeDasharray="3 3" />
            <text x="315" y="165" textAnchor="middle" fill="#6E4B3A" fontSize="9.5" fontWeight="600">ボヒー筒</text>
          </g>

          {/* 基本ボックス胴体と段付き蓋 */}
          <rect x="150" y="106" width="220" height="98" rx="3" fill="none" stroke="#1E6F7A" strokeWidth="2.1" />
          <polygon points="150,106 164,84 356,84 370,106" fill="url(#chip-wood)" fillOpacity="0.55" stroke="#1E6F7A" strokeWidth="1.9" />
          <line x1="150" y1="106" x2="370" y2="106" stroke="#1E6F7A" strokeWidth="1.8" />
          <rect x="146" y="202" width="228" height="8" rx="2" fill="#DCCBB7" stroke="#1E6F7A" strokeWidth="1.6" />

          {/* 上面の真鍮持ち手 */}
          <path d="M 232 84 Q 260 58 288 84" fill="none" stroke="#6E4B3A" strokeWidth="2.5" />
          <circle cx="232" cy="84" r="3" fill="#6E4B3A" />
          <circle cx="288" cy="84" r="3" fill="#6E4B3A" />

          {/* 正面中央の鍵穴金具（エスカッション） */}
          <path d="M 248 110 Q 260 106 272 110 L 269 138 Q 260 146 251 138 Z" fill="#E8C988" stroke="#6E4B3A" strokeWidth="1.5" />
          <circle cx="260" cy="122" r="3.4" fill="#2B211B" />
          <path d="M 258.5 124 L 257.5 133 L 262.5 133 L 261.5 124 Z" fill="#2B211B" />

          {/* 豪華ロココ装飾レイヤー（ボンベ曲面胴＋アカンサス葉＋刻み蓋縁＋渦巻き脚） */}
          <g opacity={ornamentOpacity}>
            {/* ボンベ曲線アウトライン */}
            <path d="M 150 106 C 128 134 162 178 138 202" fill="none" stroke="#8C624C" strokeWidth="2.4" />
            <path d="M 370 106 C 392 134 358 178 382 202" fill="none" stroke="#8C624C" strokeWidth="2.4" />
            {/* 蓋の刻み縁（ガドルーン） */}
            {Array.from({ length: 18 }).map((_, i) => (
              <path
                key={i}
                d={`M ${156 + i * 11.6} 106 Q ${162 + i * 11.6} 98 ${168 + i * 11.6} 106`}
                fill="none"
                stroke="#8C624C"
                strokeWidth="1.2"
              />
            ))}
            {/* ロココ調アカンサス葉の隅金具 */}
            <path d="M 154 114 Q 176 130 156 152 Q 170 168 152 194" fill="none" stroke="#8C624C" strokeWidth="2" />
            <path d="M 366 114 Q 344 130 364 152 Q 350 168 368 194" fill="none" stroke="#8C624C" strokeWidth="2" />
            {/* 中央鍵穴まわりの華飾スクロール */}
            <path d="M 244 118 Q 228 128 242 142 M 276 118 Q 292 128 278 142" fill="none" stroke="#8C624C" strokeWidth="1.6" />
            {/* 渦巻き装飾脚 */}
            <path d="M 146 210 Q 134 218 140 226 Q 152 224 156 210" fill="#DCCBB7" stroke="#8C624C" strokeWidth="1.8" />
            <path d="M 374 210 Q 386 218 380 226 Q 368 224 364 210" fill="#DCCBB7" stroke="#8C624C" strokeWidth="1.8" />
            {/* 底縁スクロール */}
            <path d="M 180 210 Q 220 224 260 212 Q 300 224 340 210" fill="none" stroke="#8C624C" strokeWidth="1.8" />
          </g>

          <text x="260" y="242" textAnchor="middle" fill="#6E4B3A" fontSize="9">
            底面平面図（原図A）：長方形の角を隅切りにした堅実な箱構造
          </text>
        </g>
      )}

      {/* 5. Plate CXXX: チャイナ・トレイ（多葉波型給仕盆＋縁断面拡大サンプル） */}
      {plateId === 'plate-130' && (
        <g>
          {/* 右上：透かし彫り縁の拡大断面サンプル（Plate CXXXの構図再現） */}
          <g transform="translate(332,38)">
            <rect x="0" y="0" width="136" height="28" fill="#FFFEFC" stroke="#1E6F7A" strokeWidth="1.3" />
            <text x="68" y="-6" textAnchor="middle" fill="#14525B" fontSize="8" fontWeight="600">
              立ち上がり縁の拡大見本
            </text>
            <g opacity={ornamentOpacity}>
              {[8, 38, 68, 98].map((ox) => (
                <g key={ox}>
                  <rect x={ox} y="5" width="24" height="18" fill="none" stroke="#8C624C" strokeWidth="1.2" />
                  <circle cx={ox + 12} cy="14" r="5" fill="none" stroke="#8C624C" strokeWidth="1" />
                  <line x1={ox} y1="5" x2={ox + 24} y2="23" stroke="#8C624C" strokeWidth="0.8" />
                  <line x1={ox + 24} y1="5" x2={ox} y2="23" stroke="#8C624C" strokeWidth="0.8" />
                </g>
              ))}
            </g>
            <line x1="6" y1="14" x2="130" y2="14" stroke="#1E6F7A" strokeWidth="0.8" strokeDasharray="3 3" opacity={omitHintOpacity} />
          </g>

          {/* 中央：給仕盆の平面図（シンプルな楕円ベース） */}
          <ellipse cx="242" cy="154" rx="146" ry="64" fill="url(#chip-tray-hatch)" stroke="#1E6F7A" strokeWidth="2" />
          <ellipse cx="242" cy="154" rx="134" ry="54" fill="none" stroke="#1E6F7A" strokeWidth="1.1" />

          {/* 豪華装飾レイヤー（波型多葉輪郭サーペンタイン） */}
          <g opacity={ornamentOpacity}>
            <path
              d="M 242 78 C 282 78 308 90 326 100 C 370 100 400 124 400 154 C 400 184 370 208 326 208 C 308 218 282 230 242 230 C 202 230 176 218 158 208 C 114 208 84 184 84 154 C 84 124 114 100 158 100 C 176 90 202 78 242 78 Z"
              fill="none"
              stroke="#8C624C"
              strokeWidth="2.4"
            />
            <path
              d="M 242 86 C 278 86 302 96 320 106 C 362 106 390 128 390 154 C 390 180 362 202 320 202 C 302 212 278 222 242 222 C 206 222 182 212 164 202 C 122 202 94 180 94 154 C 94 128 122 106 164 106 C 182 96 206 86 242 86 Z"
              fill="none"
              stroke="#8C624C"
              strokeWidth="1.2"
              strokeDasharray="6 3"
            />
          </g>

          {/* 盆の上の茶器配置シルエット（サイズ感が伝わるよう追加） */}
          <g opacity="0.88">
            <circle cx="192" cy="148" r="24" fill="#FFFFFF" stroke="#1E6F7A" strokeWidth="1.4" />
            <circle cx="192" cy="148" r="10" fill="#E2F2F4" stroke="#1E6F7A" strokeWidth="1" />
            <path d="M 168 148 L 154 148" stroke="#1E6F7A" strokeWidth="3" strokeLinecap="round" />
            <path d="M 216 140 Q 228 148 216 156" fill="none" stroke="#1E6F7A" strokeWidth="2" />
            <text x="192" y="184" textAnchor="middle" fill="#14525B" fontSize="8">急須</text>

            {[
              [266, 132],
              [308, 138],
              [286, 174],
            ].map(([cx, cy], idx) => (
              <g key={idx}>
                <circle cx={cx} cy={cy} r="14" fill="#FFFFFF" stroke="#5FA8B0" strokeWidth="1.2" />
                <circle cx={cx} cy={cy} r="8" fill="#F2F9FA" stroke="#1E6F7A" strokeWidth="1" />
              </g>
            ))}
            <text x="290" y="199" textAnchor="middle" fill="#14525B" fontSize="8">茶碗と受け皿一式</text>
          </g>
        </g>
      )}

      {/* 装飾省略時のオーバーレイ注記 */}
      {omitHintOpacity > 0.15 && (
        <g opacity={omitHintOpacity}>
          <rect x="26" y="40" width="232" height="22" rx="11" fill="#F5F0E8" stroke="#8C624C" strokeWidth="1" />
          <text x="142" y="54.5" textAnchor="middle" fill="#6E4B3A" fontSize="9.5" fontWeight="600">
            “can be omitted at pleasure” 装飾省略中
          </text>
        </g>
      )}
    </svg>
  );
}

export function ChippendaleSimulator() {
  const [plateId, setPlateId] = useState(CHIPPENDALE_PLATES[1].id);
  const [middlingRatio, setMiddlingRatio] = useState(20);

  const plate =
    CHIPPENDALE_PLATES.find((p) => p.id === plateId) ?? CHIPPENDALE_PLATES[0];
  const omitQuote = PRIMARY_QUOTES.find((q) => q.id === 'chippendale-omit');
  const ornamentOpacity = Math.max(0.08, 1 - middlingRatio / 100);

  const primaryUrl = plate.archiveUrl ?? plate.referenceUrl;
  const hasSecondaryMet = Boolean(plate.archiveUrl);

  return (
    <div className="space-y-4">
      <div className="space-y-1">
        <p className="text-xs font-semibold text-[#14525B] flex items-center gap-2">
          <span className="h-px w-5 bg-[#1E6F7A]" aria-hidden="true" />
          <span>イギリス｜家具カタログの工夫</span>
        </p>
        <h3 className="font-heading-jp text-xl sm:text-2xl font-semibold text-[#2B211B] leading-snug">
          チッペンデール予算シミュレーター
        </h3>
        <p className="text-xs sm:text-[13px] leading-relaxed text-[#5E5148]">
          1754年の家具カタログには「飾りは省いてもよい」とあり、家の予算に合わせて注文できました。
        </p>
      </div>

      {/* タブ選択：Plate番号ではなく具体的な日本語の家具名を表示 */}
      <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="チッペンデール家具図版選択">
        {CHIPPENDALE_PLATES.map((item) => {
          const active = item.id === plate.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setPlateId(item.id)}
              className={[
                'px-3 py-1.5 rounded-full text-[11px] font-medium border transition-colors leading-snug',
                active
                  ? 'bg-[#1E6F7A] text-white border-[#1E6F7A] shadow-xs'
                  : 'bg-white text-[#14525B] border-[#B2D8DC] hover:bg-[#E2F2F4]',
              ].join(' ')}
            >
              {item.titleJa}
            </button>
          );
        })}
      </div>

      <div className="rounded-lg bg-white border border-[#B2D8DC] px-4 py-3 space-y-2 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="font-semibold text-[#2B211B]">
            {plate.titleJa}
            <span className="text-[#5E5148] font-normal ml-1.5">
              （{plate.titleEn} / {plate.plateNumber}）
            </span>
          </span>
          <span className="font-semibold text-[#14525B]">
            {middlingRatio < 35
              ? '貴族向け・豪華仕様'
              : middlingRatio < 70
                ? '折衷仕様'
                : '中流向け・シンプル仕様'}
          </span>
        </div>
        <div className="flex items-center gap-3 text-[11px] text-[#5E5148]">
          <button type="button" onClick={() => setMiddlingRatio(0)} className="hover:text-[#6E4B3A] font-medium shrink-0">
            豪華
          </button>
          <input
            type="range"
            min={0}
            max={100}
            value={middlingRatio}
            onChange={(e) => setMiddlingRatio(Number(e.target.value))}
            aria-label="豪華仕様からシンプル仕様へのスライダー"
            className="flex-1 h-2 rounded-lg appearance-none bg-[#E2F2F4] accent-[#1E6F7A] cursor-pointer"
          />
          <button type="button" onClick={() => setMiddlingRatio(100)} className="hover:text-[#1E6F7A] font-medium shrink-0">
            シンプル
          </button>
        </div>
      </div>

      <div className="rounded-xl bg-white border border-[#B2D8DC] p-2 sm:p-3 shadow-xs">
        <ChippendalePlateSvg
          plateId={plate.id}
          plateNumber={plate.plateNumber}
          ornamentOpacity={ornamentOpacity}
        />
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={`${plate.id}-${middlingRatio >= 50 ? 'm' : 'a'}`}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.2 }}
          className="rounded-lg bg-white border border-[#B2D8DC] p-4 space-y-2.5 text-xs shadow-xs"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <div
              className={[
                'rounded-md p-2.5 border transition-colors',
                middlingRatio < 50 ? 'bg-[#F5F0E8] border-[#8C624C]' : 'bg-[#FAF8F5] border-[#DFD3C6] opacity-70',
              ].join(' ')}
            >
              <p className="text-[10px] font-bold text-[#6E4B3A] mb-1">豪華仕様</p>
              <p className="leading-relaxed text-[#4A3E36]">{plate.aristocraticSpec}</p>
            </div>
            <div
              className={[
                'rounded-md p-2.5 border transition-colors',
                middlingRatio >= 50 ? 'bg-[#E2F2F4] border-[#1E6F7A]' : 'bg-[#FAF8F5] border-[#DFD3C6] opacity-70',
              ].join(' ')}
            >
              <p className="text-[10px] font-bold text-[#14525B] mb-1">シンプル仕様</p>
              <p className="leading-relaxed text-[#4A3E36]">{plate.middlingSpec}</p>
            </div>
          </div>
          <p className="pt-2 border-t border-[#E2F2F4] text-[#2B211B] leading-relaxed">
            <strong className="text-[#14525B]">ポイント：</strong>
            {plate.functionalHighlight}
          </p>
        </motion.div>
      </AnimatePresence>

      {omitQuote && <PrimaryQuoteCard quote={omitQuote} theme="uk" />}

      <ExternalSourceCard
        theme="uk"
        licenseLabel={hasSecondaryMet ? 'Public Domain / CC0' : plate.license}
        repositoryOrId={plate.accessionOrArchiveId}
        title={`${plate.titleJa}（${plate.titleEn} / ${plate.plateNumber}）`}
        subtitle={
          hasSecondaryMet
            ? '1754年初版の銅版図版（Internet Archive）と、メトロポリタン美術館の原画情報（CC0）です'
            : plate.sourceCollection
        }
        url={primaryUrl}
        primaryLinkLabel="1754年初版の図版を見る"
        secondaryUrl={hasSecondaryMet ? plate.referenceUrl : undefined}
        secondaryLinkLabel={hasSecondaryMet ? 'The Met 原画ページ' : undefined}
      />
    </div>
  );
}
