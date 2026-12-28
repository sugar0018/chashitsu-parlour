import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CHIPPENDALE_PLATES } from '../../data/artifacts';
import { PRIMARY_QUOTES } from '../../data/exhibition';
import { PrimaryQuoteCard } from '../common/PrimaryQuoteCard';
import { ExternalSourceCard } from '../common/ExternalSourceCard';

const PLATE_CAPTIONS: Record<string, { rich: string; simple: string }> = {
  'plate-33': {
    rich: '豪華仕様：波型カット天板・透かし格子棚・X字交差貫・彫刻爪足',
    simple: 'シンプル仕様：直線天板と薄棚に絞り、透かし格子・交差貫を省略',
  },
  'plate-34': {
    rich: '豪華仕様：透かし立ち上がり縁・4本S字猫脚・立体アーチ交差貫',
    simple: 'シンプル仕様：無地の立ち上がり縁と垂直テーパード直線脚・水平H貫',
  },
  'plate-110': {
    rich: '豪華仕様：パゴダ屋根飾り・幾何学格子ガラス桟・垂れ透かし彫り幕板',
    simple: 'シンプル仕様：平笠木と簡素な格子扉・台座脚で収納機能を重視',
  },
  'plate-128-129': {
    rich: '豪華仕様：ボンベ曲面胴・ガドルーン刻み縁・アカンサス葉金具・渦巻き猫脚',
    simple: 'シンプル仕様：端正な直線胴・真鍮リング持ち手・堅実なブラケット脚',
  },
  'plate-130': {
    rich: '豪華仕様：多葉波型（サーペンタイン）輪郭・二重玉縁・透かし格子縁',
    simple: 'シンプル仕様：端正な楕円輪郭・無地の立ち上がり縁で持ち運び重視',
  },
};

function ChippendalePlateSvg({
  plateId,
  plateNumber,
  ornamentOpacity,
  simpleOpacity,
  isSimplified,
}: {
  plateId: string;
  plateNumber: string;
  ornamentOpacity: number;
  simpleOpacity: number;
  isSimplified: boolean;
}) {
  const caption = PLATE_CAPTIONS[plateId] ?? { rich: '', simple: '' };

  return (
    <svg
      viewBox="0 0 540 320"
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
        <linearGradient id="chip-wood-side" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#E4D7C5" />
          <stop offset="100%" stopColor="#D3C0AA" />
        </linearGradient>
        <linearGradient id="chip-wood-dark" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#D8C4AE" />
          <stop offset="100%" stopColor="#C1A88D" />
        </linearGradient>
        <linearGradient id="chip-tray-hatch" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#E6F2F4" />
          <stop offset="100%" stopColor="#D3E8EC" />
        </linearGradient>
      </defs>

      {/* 製図紙フレーム */}
      <rect x="8" y="8" width="524" height="304" rx="4" fill="#FFFEFC" stroke="#8C624C" strokeWidth="1.3" />
      <rect x="14" y="14" width="512" height="292" fill="url(#chip-grid)" stroke="#5FA8B0" strokeWidth="0.8" opacity="0.85" />

      {/* === ゾーン1：ヘッダー帯 (y = 14 .. 44) === */}
      <line x1="20" y1="44" x2="520" y2="44" stroke="#E4DDD3" strokeWidth="0.9" />
      <text
        x="26"
        y="31"
        fill="#6E4B3A"
        fontSize="9.5"
        fontFamily="Cormorant Garamond, serif"
        fontStyle="italic"
        fontWeight="600"
      >
        {plateNumber} — 1754 Pattern Drawing
      </text>
      {isSimplified && (
        <g>
          <rect x="294" y="18" width="220" height="20" rx="10" fill="#F5F0E8" stroke="#8C624C" strokeWidth="1" />
          <text x="404" y="31.5" textAnchor="middle" fill="#6E4B3A" fontSize="9" fontWeight="600">
            “can be omitted at pleasure” 装飾省略中
          </text>
        </g>
      )}

      {/* === ゾーン2：家具描画エリア (y = 48 .. 246) === */}

      {/* 1. Plate XXXIII: ブレックファスト・テーブル（ドロップリーフ＋奥行き3D棚＋X字貫） */}
      {plateId === 'plate-33' && (
        <g>
          {/* 床影 */}
          <ellipse cx="270" cy="236" rx="136" ry="9" fill="#6E4B3A" opacity="0.09" />

          {/* 奥脚2本（接地線 y=214、前面より一段高い奥行き配置） */}
          <rect x="184" y="128" width="10" height="86" fill="#DDD1C1" stroke="#5FA8B0" strokeWidth="1.2" />
          <rect x="346" y="128" width="10" height="86" fill="#DDD1C1" stroke="#5FA8B0" strokeWidth="1.2" />
          {/* 奥幕板 */}
          <rect x="194" y="128" width="152" height="18" fill="#E3D7C7" stroke="#5FA8B0" strokeWidth="1.1" />
          {/* 左右の奥行き側幕板（前脚 x=166/374 ↔ 奥脚 x=184/346） */}
          <polygon points="166,110 184,128 184,146 166,136" fill="url(#chip-wood-side)" stroke="#1E6F7A" strokeWidth="1.1" />
          <polygon points="374,110 356,128 356,146 374,136" fill="url(#chip-wood-side)" stroke="#1E6F7A" strokeWidth="1.1" />

          {/* 下段3D棚板（奥 y=190 .. 手前 y=206） */}
          <polygon
            points="184,190 356,190 374,206 166,206"
            fill="#E2F2F4"
            stroke="#1E6F7A"
            strokeWidth="1.3"
          />
          <rect x="166" y="206" width="208" height="6" fill="#C9E0E3" stroke="#1E6F7A" strokeWidth="1.2" />

          {/* 豪華仕様レイヤー：左右側面フレットワーク＋前面アーチ透かし＋4本脚を結ぶ3D X字交差貫 */}
          {ornamentOpacity > 0 && (
            <g opacity={ornamentOpacity}>
              {/* 左側面透視台形フレット */}
              <polygon points="166,136 184,146 184,190 166,206" fill="#FBF7F0" fillOpacity="0.45" stroke="#8C624C" strokeWidth="1.2" />
              <line x1="166" y1="136" x2="184" y2="190" stroke="#8C624C" strokeWidth="1.1" />
              <line x1="184" y1="146" x2="166" y2="206" stroke="#8C624C" strokeWidth="1.1" />
              {/* 右側面透視台形フレット */}
              <polygon points="374,136 356,146 356,190 374,206" fill="#FBF7F0" fillOpacity="0.45" stroke="#8C624C" strokeWidth="1.2" />
              <line x1="374" y1="136" x2="356" y2="190" stroke="#8C624C" strokeWidth="1.1" />
              <line x1="356" y1="146" x2="374" y2="206" stroke="#8C624C" strokeWidth="1.1" />
              {/* 前面透かし格子パネル */}
              <path d="M 166 206 Q 270 164 374 206" fill="none" stroke="#8C624C" strokeWidth="1.8" />
              <line x1="166" y1="136" x2="374" y2="206" stroke="#8C624C" strokeWidth="1.3" />
              <line x1="374" y1="136" x2="166" y2="206" stroke="#8C624C" strokeWidth="1.3" />
              <line x1="270" y1="136" x2="270" y2="206" stroke="#8C624C" strokeWidth="1.3" />
              <polygon points="218,148 242,162 218,176 194,162" fill="none" stroke="#8C624C" strokeWidth="1.2" />
              <polygon points="322,148 346,162 322,176 298,162" fill="none" stroke="#8C624C" strokeWidth="1.2" />
              {/* 中央メダリオン */}
              <circle cx="270" cy="171" r="12" fill="#FFFEFC" stroke="#8C624C" strokeWidth="1.7" />
              <circle cx="270" cy="171" r="6" fill="none" stroke="#8C624C" strokeWidth="1.2" />
              {/* 4本脚を立体的に結ぶ下部X字交差貫 */}
              <line x1="166" y1="224" x2="346" y2="206" stroke="#8C624C" strokeWidth="2.1" />
              <line x1="374" y1="224" x2="194" y2="206" stroke="#8C624C" strokeWidth="2.1" />
              <circle cx="270" cy="215" r="4.5" fill="#FFFEFC" stroke="#8C624C" strokeWidth="1.5" />
            </g>
          )}

          {/* 前面幕板（中央引き出し＋鍵穴） */}
          <rect x="166" y="110" width="208" height="26" fill="url(#chip-wood)" stroke="#1E6F7A" strokeWidth="1.8" />
          <rect x="178" y="115" width="184" height="16" fill="none" stroke="#1E6F7A" strokeWidth="1" />
          <circle cx="270" cy="123" r="2.6" fill="#6E4B3A" />
          <rect x="269" y="123" width="2" height="4" fill="#6E4B3A" />

          {/* 前脚2本（接地線 y=238、外にわずかに広がる台座足先） */}
          <rect x="154" y="110" width="12" height="122" fill="url(#chip-wood)" stroke="#1E6F7A" strokeWidth="1.8" />
          <rect x="374" y="110" width="12" height="122" fill="url(#chip-wood)" stroke="#1E6F7A" strokeWidth="1.8" />

          {/* 脚先（豪華＝爪足風彫り台座 / シンプル＝端正な角台座） */}
          {simpleOpacity > 0 && (
            <g opacity={simpleOpacity}>
              <rect x="152" y="232" width="16" height="6" rx="1" fill="#DCCBB7" stroke="#1E6F7A" strokeWidth="1.5" />
              <rect x="372" y="232" width="16" height="6" rx="1" fill="#DCCBB7" stroke="#1E6F7A" strokeWidth="1.5" />
              <rect x="183" y="209" width="12" height="5" fill="#C9BEB0" stroke="#5FA8B0" strokeWidth="1" />
              <rect x="345" y="209" width="12" height="5" fill="#C9BEB0" stroke="#5FA8B0" strokeWidth="1" />
            </g>
          )}
          {ornamentOpacity > 0 && (
            <g opacity={ornamentOpacity}>
              {/* 縦溝フルーティング */}
              <line x1="158" y1="115" x2="158" y2="228" stroke="#8C624C" strokeWidth="0.9" />
              <line x1="162" y1="115" x2="162" y2="228" stroke="#8C624C" strokeWidth="0.9" />
              <line x1="378" y1="115" x2="378" y2="228" stroke="#8C624C" strokeWidth="0.9" />
              <line x1="382" y1="115" x2="382" y2="228" stroke="#8C624C" strokeWidth="0.9" />
              {/* 接地する爪足台座（クロー＆ボール風） */}
              <path d="M 150 238 L 154 230 L 166 230 L 170 238 Z" fill="#C9AE91" stroke="#8C624C" strokeWidth="1.4" />
              <circle cx="160" cy="235" r="2.2" fill="#8C624C" />
              <path d="M 370 238 L 374 230 L 386 230 L 390 238 Z" fill="#C9AE91" stroke="#8C624C" strokeWidth="1.4" />
              <circle cx="380" cy="235" r="2.2" fill="#8C624C" />
              <path d="M 181 214 L 184 208 L 194 208 L 197 214 Z" fill="#C4B5A3" stroke="#8C624C" strokeWidth="1.1" />
              <path d="M 343 214 L 346 208 L 356 208 L 359 214 Z" fill="#C4B5A3" stroke="#8C624C" strokeWidth="1.1" />
            </g>
          )}

          {/* 折りたたみ天板：豪華（波型カット）とシンプル（直線台形）で完全クロスフェード */}
          {simpleOpacity > 0 && (
            <g opacity={simpleOpacity}>
              <polygon points="122,70 418,70 444,104 96,104" fill="url(#chip-wood)" stroke="#1E6F7A" strokeWidth="1.9" />
              <rect x="96" y="104" width="348" height="6" fill="#DCCBB7" stroke="#1E6F7A" strokeWidth="1.4" />
            </g>
          )}
          {ornamentOpacity > 0 && (
            <g opacity={ornamentOpacity}>
              <path
                d="M 122 70 Q 108 75 104 85 Q 92 92 94 104 L 446 104 Q 448 92 436 85 Q 432 75 418 70 Z"
                fill="url(#chip-wood)"
                stroke="#8C624C"
                strokeWidth="2.1"
              />
              <rect x="94" y="104" width="352" height="6" rx="1" fill="#DCCBB7" stroke="#8C624C" strokeWidth="1.4" />
            </g>
          )}

          {/* ヒンジ分割線と翼ラベル（共通） */}
          <line x1="184" y1="70" x2="170" y2="104" stroke="#1E6F7A" strokeWidth="1.1" strokeDasharray="3 2" />
          <line x1="356" y1="70" x2="370" y2="104" stroke="#1E6F7A" strokeWidth="1.1" strokeDasharray="3 2" />
          <text x="142" y="90" textAnchor="middle" fill="#5E5148" fontSize="8.5" fontWeight="600">折畳翼</text>
          <text x="398" y="90" textAnchor="middle" fill="#5E5148" fontSize="8.5" fontWeight="600">折畳翼</text>
          <text x="270" y="90" textAnchor="middle" fill="#14525B" fontSize="8.5" fontWeight="600">中央天板</text>

          {/* 右外側リーダー線：中央引き出し */}
          <line x1="364" y1="123" x2="430" y2="123" stroke="#6E4B3A" strokeWidth="0.9" strokeDasharray="2 2" />
          <circle cx="364" cy="123" r="1.8" fill="#6E4B3A" />
          <text x="434" y="126" fill="#6E4B3A" fontSize="8.5" fontWeight="600">中央引き出し</text>

          {/* 左下余白の小枠：可動受け柱ミニ図(A) */}
          <g transform="translate(26,174)">
            <rect x="0" y="0" width="96" height="64" rx="4" fill="#FAF8F5" stroke="#B2D8DC" strokeWidth="1.1" />
            <text x="48" y="14" textAnchor="middle" fill="#14525B" fontSize="7.5" fontWeight="700">可動受け柱 (A)</text>
            <line x1="12" y1="28" x2="84" y2="28" stroke="#1E6F7A" strokeWidth="1.4" />
            <line x1="48" y1="28" x2="58" y2="52" stroke="#8C624C" strokeWidth="1.8" />
            <path d="M 58 52 A 26 26 0 0 0 74 28" fill="none" stroke="#8C624C" strokeWidth="1" strokeDasharray="2 2" />
            <circle cx="48" cy="28" r="2.2" fill="#1E6F7A" />
            <text x="48" y="59" textAnchor="middle" fill="#5E5148" fontSize="7">翼を開閉</text>
          </g>
        </g>
      )}

      {/* 2. Plate XXXIV: チャイナ・テーブル（正しい3D四辺ギャラリー＋4本脚位置整合＋立体アーチ交差貫） */}
      {plateId === 'plate-34' && (
        <g>
          {/* 床影 */}
          <ellipse cx="260" cy="238" rx="146" ry="9" fill="#6E4B3A" opacity="0.09" />

          {/* === 奥脚2本（天板奥角 x=146,374 の真下 y=128 から奥接地線 y=214 へ） === */}
          {simpleOpacity > 0 && (
            <g opacity={simpleOpacity}>
              <polygon points="146,128 155,128 153,214 148,214" fill="#DDD1C1" stroke="#5FA8B0" strokeWidth="1.3" />
              <polygon points="365,128 374,128 372,214 367,214" fill="#DDD1C1" stroke="#5FA8B0" strokeWidth="1.3" />
            </g>
          )}
          {ornamentOpacity > 0 && (
            <g opacity={ornamentOpacity}>
              {/* 左右対称の外張りS字猫脚（奥脚） */}
              <path
                d="M 146 128 C 136 148 158 178 144 208 C 141 212 138 214 142 214 L 152 214 C 158 198 164 166 156 128 Z"
                fill="#DDD1C1"
                stroke="#8C624C"
                strokeWidth="1.5"
              />
              <path
                d="M 374 128 C 384 148 362 178 376 208 C 379 212 382 214 378 214 L 368 214 C 362 198 356 166 364 128 Z"
                fill="#DDD1C1"
                stroke="#8C624C"
                strokeWidth="1.5"
              />
            </g>
          )}

          {/* === 貫（シンプル＝水平H貫 / 豪華＝4本脚を結ぶ立体アーチ交差貫） === */}
          {simpleOpacity > 0 && (
            <g opacity={simpleOpacity}>
              {/* 左右の奥行貫 */}
              <line x1="126" y1="202" x2="150" y2="188" stroke="#1E6F7A" strokeWidth="3.2" />
              <line x1="394" y1="202" x2="370" y2="188" stroke="#1E6F7A" strokeWidth="3.2" />
              {/* 中央水平貫 */}
              <line x1="138" y1="195" x2="382" y2="195" stroke="#1E6F7A" strokeWidth="3.8" />
            </g>
          )}
          {ornamentOpacity > 0 && (
            <g opacity={ornamentOpacity}>
              {/* 奥左右脚からの立体アーチ貫 */}
              <path d="M 150 186 Q 204 176 260 156 Q 316 176 370 186" fill="none" stroke="#A6826C" strokeWidth="2.4" />
              {/* 前左右脚からの立体アーチ貫 */}
              <path d="M 128 206 Q 196 196 260 156 Q 324 196 392 206" fill="none" stroke="#8C624C" strokeWidth="3" />
              {/* 中央頂部の花飾り（フィニアル） */}
              <path d="M 260 156 L 250 142 M 260 156 L 270 142 M 260 156 L 260 137" stroke="#8C624C" strokeWidth="2" strokeLinecap="round" />
              <circle cx="260" cy="150" r="5" fill="#FFFEFC" stroke="#8C624C" strokeWidth="1.6" />
            </g>
          )}

          {/* === 3D四辺ギャラリー（奥壁 → 天板面 → 左右壁 → 前壁） === */}
          {/* 奥ギャラリー壁（平行な高さ15px） */}
          <rect x="146" y="69" width="228" height="15" fill="#EEF6F7" stroke="#1E6F7A" strokeWidth="1.5" />
          {/* 天板透視台形 */}
          <polygon points="146,84 374,84 406,118 114,118" fill="url(#chip-wood)" stroke="#1E6F7A" strokeWidth="1.8" />
          {/* 左右ギャラリー壁（正しい平行四辺形：高さ15px） */}
          <polygon points="146,69 114,103 114,118 146,84" fill="#E2F2F4" fillOpacity="0.82" stroke="#1E6F7A" strokeWidth="1.6" />
          <polygon points="374,69 406,103 406,118 374,84" fill="#E2F2F4" fillOpacity="0.82" stroke="#1E6F7A" strokeWidth="1.6" />
          {/* 前面ギャラリー壁（半透明） */}
          <rect x="114" y="103" width="292" height="15" fill="#F2F9FA" fillOpacity="0.58" stroke="#1E6F7A" strokeWidth="1.8" />
          {/* 幕板（前＆奥行き側） */}
          <rect x="114" y="118" width="292" height="10" fill="#DCCBB7" stroke="#1E6F7A" strokeWidth="1.5" />

          {/* ギャラリー透かし彫り（豪華仕様のみ） */}
          {ornamentOpacity > 0 && (
            <g opacity={ornamentOpacity}>
              {Array.from({ length: 17 }).map((_, i) => (
                <g key={i}>
                  <rect x={122 + i * 16.5} y="106" width="11" height="9" fill="none" stroke="#8C624C" strokeWidth="1" />
                  <line x1={122 + i * 16.5} y1="106" x2={133 + i * 16.5} y2="115" stroke="#8C624C" strokeWidth="0.7" />
                  <line x1={133 + i * 16.5} y1="106" x2={122 + i * 16.5} y2="115" stroke="#8C624C" strokeWidth="0.7" />
                </g>
              ))}
              {/* 隅のロココ渦巻き持ち送り（ブラケット） */}
              <path d="M 128 128 Q 154 128 158 148 Q 142 138 128 160" fill="none" stroke="#8C624C" strokeWidth="2.1" />
              <path d="M 392 128 Q 366 128 362 148 Q 378 138 392 160" fill="none" stroke="#8C624C" strokeWidth="2.1" />
            </g>
          )}

          {/* === 前脚2本（天板手前角 x=114,406 付近の真下 y=128 から手前接地線 y=240 へ） === */}
          {simpleOpacity > 0 && (
            <g opacity={simpleOpacity}>
              <polygon points="117,128 131,128 128,240 120,240" fill="url(#chip-wood)" stroke="#1E6F7A" strokeWidth="1.7" />
              <polygon points="389,128 403,128 400,240 392,240" fill="url(#chip-wood)" stroke="#1E6F7A" strokeWidth="1.7" />
              <rect x="118" y="236" width="12" height="4" fill="#DCCBB7" stroke="#1E6F7A" strokeWidth="1.2" />
              <rect x="390" y="236" width="12" height="4" fill="#DCCBB7" stroke="#1E6F7A" strokeWidth="1.2" />
            </g>
          )}
          {ornamentOpacity > 0 && (
            <g opacity={ornamentOpacity}>
              {/* 外へ優雅に張り出し、足先が外巻きに接地するS字猫脚 */}
              <path
                d="M 118 128 C 102 152 132 190 116 232 C 113 236 106 236 108 240 L 126 240 C 132 220 142 184 132 128 Z"
                fill="url(#chip-wood)"
                stroke="#8C624C"
                strokeWidth="2"
              />
              <path
                d="M 402 128 C 418 152 388 190 404 232 C 407 236 414 236 412 240 L 394 240 C 388 220 378 184 388 128 Z"
                fill="url(#chip-wood)"
                stroke="#8C624C"
                strokeWidth="2"
              />
            </g>
          )}

          {/* 天板上の短いラベル */}
          <text x="260" y="99" textAnchor="middle" fill="#14525B" fontSize="8.5" fontWeight="600">
            立ち上がり縁（滑落防止）
          </text>

          {/* 右余白：縁文様拡大見本(b) */}
          <g transform="translate(426,96)">
            <text x="41" y="-6" textAnchor="middle" fill="#6E4B3A" fontSize="7.5" fontWeight="600">縁文様見本 (b)</text>
            <rect x="0" y="0" width="82" height="22" fill="#FFFEFC" stroke="#1E6F7A" strokeWidth="1.2" />
            {ornamentOpacity > 0 && (
              <g opacity={ornamentOpacity}>
                {[6, 25, 44, 63].map((ox) => (
                  <g key={ox}>
                    <rect x={ox} y="4" width="13" height="14" fill="none" stroke="#8C624C" strokeWidth="1" />
                    <circle cx={ox + 6.5} cy="11" r="2.6" fill="none" stroke="#8C624C" strokeWidth="0.9" />
                  </g>
                ))}
              </g>
            )}
            {simpleOpacity > 0 && (
              <g opacity={simpleOpacity}>
                <line x1="6" y1="11" x2="76" y2="11" stroke="#5FA8B0" strokeWidth="1" strokeDasharray="3 3" />
                <text x="41" y="34" textAnchor="middle" fill="#5E5148" fontSize="7">無地の縁板</text>
              </g>
            )}
          </g>
        </g>
      )}

      {/* 3. Plate CX: チャイナ・ケース（縦仕切り真下6本脚＋奥脚2本＋具体的な中国磁器） */}
      {plateId === 'plate-110' && (
        <g>
          {/* 床影 */}
          <ellipse cx="270" cy="242" rx="174" ry="7" fill="#6E4B3A" opacity="0.09" />

          {/* 奥脚2本と奥貫（立体感） */}
          <rect x="118" y="178" width="6" height="54" fill="#DDD1C1" stroke="#5FA8B0" strokeWidth="1.1" />
          <rect x="416" y="178" width="6" height="54" fill="#DDD1C1" stroke="#5FA8B0" strokeWidth="1.1" />
          <line x1="124" y1="224" x2="416" y2="224" stroke="#B5A695" strokeWidth="2" strokeDasharray="3 2" />

          {/* 前脚6本（縦仕切り x=106, 150, 222, 318, 390, 434 の真下に厳密整列） */}
          {[106, 150, 222, 318, 390, 434].map((x) => (
            <g key={x}>
              <rect x={x - 3} y="176" width="6" height="60" fill="url(#chip-wood)" stroke="#1E6F7A" strokeWidth="1.4" />
              {simpleOpacity > 0 && (
                <rect x={x - 5} y="236" width="10" height="6" rx="1" fill="#DCCBB7" stroke="#1E6F7A" strokeWidth="1.2" opacity={simpleOpacity} />
              )}
              {ornamentOpacity > 0 && (
                <path
                  d={`M ${x - 7} 242 L ${x - 4} 234 L ${x + 4} 234 L ${x + 7} 242 Z`}
                  fill="#C9AE91"
                  stroke="#8C624C"
                  strokeWidth="1.3"
                  opacity={ornamentOpacity}
                />
              )}
            </g>
          ))}

          {/* 台輪・幕板フレーム */}
          <rect x="100" y="168" width="340" height="9" fill="#DCCBB7" stroke="#1E6F7A" strokeWidth="1.6" />

          {/* 3区画＋両端タワーのキャビネット本体（縦仕切り x=106,150,222,318,390,434） */}
          <rect x="106" y="106" width="44" height="62" fill="#F2F9FA" stroke="#1E6F7A" strokeWidth="1.6" />
          <rect x="150" y="114" width="72" height="54" fill="#F2F9FA" stroke="#1E6F7A" strokeWidth="1.6" />
          <rect x="222" y="76" width="96" height="92" fill="#FFFFFF" stroke="#1E6F7A" strokeWidth="1.9" />
          <line x1="270" y1="76" x2="270" y2="168" stroke="#1E6F7A" strokeWidth="1.3" />
          <line x1="222" y1="114" x2="318" y2="114" stroke="#1E6F7A" strokeWidth="1.4" />
          <rect x="318" y="114" width="72" height="54" fill="#F2F9FA" stroke="#1E6F7A" strokeWidth="1.6" />
          <rect x="390" y="106" width="44" height="62" fill="#F2F9FA" stroke="#1E6F7A" strokeWidth="1.6" />

          {/* 内部に収めた中国磁器の具体的シルエット（蓋付き壺・花瓶・茶碗重ね） */}
          <g fill="#B2D8DC" stroke="#5FA8B0" strokeWidth="0.9">
            {/* 左タワー：花瓶 */}
            <path d="M 124 164 L 121 150 Q 128 140 135 150 L 132 164 Z" />
            <rect x="125" y="138" width="6" height="5" />
            {/* 左翼：蓋付き壺 & 茶碗重ね */}
            <ellipse cx="174" cy="154" rx="10" ry="11" />
            <ellipse cx="174" cy="142" rx="5" ry="2.5" />
            <rect x="196" y="156" width="14" height="8" rx="2" />
            <rect x="198" y="149" width="10" height="7" rx="2" />
            {/* 中央上段：双壺 */}
            <ellipse cx="246" cy="100" rx="9" ry="10" />
            <ellipse cx="246" cy="89" rx="4.5" ry="2" />
            <ellipse cx="294" cy="100" rx="9" ry="10" />
            <ellipse cx="294" cy="89" rx="4.5" ry="2" />
            {/* 中央下段：大型壺 & 花瓶 */}
            <ellipse cx="246" cy="151" rx="12" ry="14" />
            <ellipse cx="246" cy="136" rx="6" ry="2.5" />
            <path d="M 288 165 L 284 148 Q 294 134 304 148 L 300 165 Z" />
            {/* 右翼：茶碗重ね & 蓋付き壺 */}
            <rect x="332" y="156" width="14" height="8" rx="2" />
            <rect x="334" y="149" width="10" height="7" rx="2" />
            <ellipse cx="366" cy="154" rx="10" ry="11" />
            <ellipse cx="366" cy="142" rx="5" ry="2.5" />
            {/* 右タワー：花瓶 */}
            <path d="M 408 164 L 405 150 Q 412 140 419 150 L 416 164 Z" />
            <rect x="409" y="138" width="6" height="5" />
          </g>

          {/* シンプル仕様：端正な平笠木（フラットコーニス）と縦横格子 */}
          {simpleOpacity > 0 && (
            <g opacity={simpleOpacity}>
              <rect x="102" y="100" width="52" height="6" fill="#DCCBB7" stroke="#1E6F7A" strokeWidth="1.4" />
              <rect x="150" y="108" width="72" height="6" fill="#DCCBB7" stroke="#1E6F7A" strokeWidth="1.3" />
              <rect x="218" y="69" width="104" height="7" fill="#DCCBB7" stroke="#1E6F7A" strokeWidth="1.6" />
              <rect x="318" y="108" width="72" height="6" fill="#DCCBB7" stroke="#1E6F7A" strokeWidth="1.3" />
              <rect x="386" y="100" width="52" height="6" fill="#DCCBB7" stroke="#1E6F7A" strokeWidth="1.4" />
              {/* 縦横の簡素な桟 */}
              <line x1="186" y1="114" x2="186" y2="168" stroke="#5FA8B0" strokeWidth="1" />
              <line x1="354" y1="114" x2="354" y2="168" stroke="#5FA8B0" strokeWidth="1" />
              <line x1="222" y1="141" x2="318" y2="141" stroke="#5FA8B0" strokeWidth="1" />
            </g>
          )}

          {/* 豪華仕様：パゴダ屋根・幾何学格子ガラス桟・垂れ透かし彫り幕板（すべて y>=54 に収める） */}
          {ornamentOpacity > 0 && (
            <g opacity={ornamentOpacity}>
              {/* 中央パゴダ屋根＋頂部飾り */}
              <path d="M 208 76 Q 248 68 270 56 Q 292 68 332 76 Z" fill="#F5F0E8" stroke="#8C624C" strokeWidth="1.8" />
              <path d="M 270 56 L 265 50 M 270 56 L 275 50 M 270 56 L 270 48" stroke="#8C624C" strokeWidth="1.6" strokeLinecap="round" />
              {/* 左右タワー＆ウィング屋根 */}
              <path d="M 98 106 Q 118 98 128 84 Q 138 98 158 106 Z" fill="#F5F0E8" stroke="#8C624C" strokeWidth="1.5" />
              <path d="M 152 114 Q 178 104 186 92 Q 194 104 220 114" fill="none" stroke="#8C624C" strokeWidth="1.6" />
              <path d="M 320 114 Q 346 104 354 92 Q 362 104 388 114" fill="none" stroke="#8C624C" strokeWidth="1.6" />
              <path d="M 382 106 Q 402 98 412 84 Q 422 98 442 106 Z" fill="#F5F0E8" stroke="#8C624C" strokeWidth="1.5" />
              {/* 幾何学格子ガラス桟 */}
              <path d="M 222 76 L 270 95 L 318 76 M 222 114 L 270 95 L 318 114" fill="none" stroke="#8C624C" strokeWidth="1.1" />
              <path d="M 222 114 L 270 141 L 318 114 M 222 168 L 270 141 L 318 168" fill="none" stroke="#8C624C" strokeWidth="1.1" />
              <polygon points="186,116 218,141 186,166 154,141" fill="none" stroke="#8C624C" strokeWidth="1.1" />
              <polygon points="354,116 386,141 354,166 322,141" fill="none" stroke="#8C624C" strokeWidth="1.1" />
              {/* 垂れ下がる透かし彫り幕板 */}
              <path
                d="M 106 177 Q 128 191 150 177 Q 186 193 222 177 Q 270 198 318 177 Q 354 193 390 177 Q 412 191 434 177"
                fill="none"
                stroke="#8C624C"
                strokeWidth="1.6"
              />
            </g>
          )}
        </g>
      )}

      {/* 4. Plates CXXVIII–CXXIX: ティー・チェスト（直線箱 vs ボンベ曲面胴の二重輪郭完全解消） */}
      {plateId === 'plate-128-129' && (
        <g>
          {/* 床影 */}
          <ellipse cx="270" cy="226" rx="142" ry="8" fill="#6E4B3A" opacity="0.09" />

          {/* シンプル仕様：端正な直線胴＋段付き蓋＋真鍮リング持ち手＋ブラケット脚 */}
          {simpleOpacity > 0 && (
            <g opacity={simpleOpacity}>
              {/* 堅実なブラケット脚（床線 y=226 に接地） */}
              <path d="M 158 214 L 188 214 L 180 226 L 154 226 Z" fill="#C9B297" stroke="#1E6F7A" strokeWidth="1.5" />
              <path d="M 352 214 L 382 214 L 386 226 L 360 226 Z" fill="#C9B297" stroke="#1E6F7A" strokeWidth="1.5" />
              {/* 本体ボックス */}
              <rect x="158" y="108" width="224" height="100" rx="2" fill="url(#chip-wood)" stroke="#1E6F7A" strokeWidth="2.1" />
              {/* 段付き傾斜蓋 */}
              <polygon points="158,108 174,84 366,84 382,108" fill="url(#chip-wood-side)" stroke="#1E6F7A" strokeWidth="1.9" />
              {/* ベース台座 */}
              <rect x="154" y="206" width="232" height="8" rx="1.5" fill="#DCCBB7" stroke="#1E6F7A" strokeWidth="1.6" />
              {/* シンプルな真鍮持ち手 */}
              <path d="M 244 84 Q 270 62 296 84" fill="none" stroke="#6E4B3A" strokeWidth="2.4" />
              <circle cx="244" cy="84" r="3" fill="#6E4B3A" />
              <circle cx="296" cy="84" r="3" fill="#6E4B3A" />
            </g>
          )}

          {/* 豪華仕様：塗りつぶしボンベ曲面胴＋ガドルーン刻み縁＋アカンサス葉金具＋渦巻き猫脚 */}
          {ornamentOpacity > 0 && (
            <g opacity={ornamentOpacity}>
              {/* 渦巻き装飾猫脚（床線 y=226 に接地） */}
              <path d="M 150 212 Q 134 218 138 226 L 162 226 Q 168 220 166 212 Z" fill="#C9AE91" stroke="#8C624C" strokeWidth="1.7" />
              <path d="M 390 212 Q 406 218 402 226 L 378 226 Q 372 220 374 212 Z" fill="#C9AE91" stroke="#8C624C" strokeWidth="1.7" />
              {/* ボンベ曲面胴（塗りつぶし） */}
              <path
                d="M 156 108 L 384 108 C 402 136 376 178 394 206 L 146 206 C 164 178 138 136 156 108 Z"
                fill="url(#chip-wood)"
                stroke="#8C624C"
                strokeWidth="2.2"
              />
              {/* 曲線底縁モールディング */}
              <path
                d="M 144 206 L 396 206 L 392 214 Q 332 220 270 213 Q 208 220 148 214 Z"
                fill="#DCCBB7"
                stroke="#8C624C"
                strokeWidth="1.7"
              />
              {/* 段付き蓋とガドルーン刻み縁 */}
              <path d="M 156 108 Q 168 88 184 82 L 356 82 Q 372 88 384 108 Z" fill="url(#chip-wood-side)" stroke="#8C624C" strokeWidth="1.9" />
              {Array.from({ length: 17 }).map((_, i) => (
                <path
                  key={i}
                  d={`M ${162 + i * 12.6} 108 Q ${168 + i * 12.6} 99 ${174 + i * 12.6} 108`}
                  fill="none"
                  stroke="#8C624C"
                  strokeWidth="1.2"
                />
              ))}
              {/* ロココ装飾持ち手 */}
              <path d="M 238 82 Q 254 58 270 66 Q 286 58 302 82" fill="none" stroke="#8C624C" strokeWidth="2.5" />
              <circle cx="270" cy="62" r="3" fill="#8C624C" />
              {/* 左右隅のアカンサス葉金具 */}
              <path d="M 162 118 Q 182 136 164 156 Q 178 176 158 198" fill="none" stroke="#8C624C" strokeWidth="2" />
              <path d="M 378 118 Q 358 136 376 156 Q 362 176 382 198" fill="none" stroke="#8C624C" strokeWidth="2" />
              {/* 鍵穴まわりの華飾スクロール */}
              <path d="M 252 120 Q 236 130 250 146 M 288 120 Q 304 130 290 146" fill="none" stroke="#8C624C" strokeWidth="1.7" />
            </g>
          )}

          {/* 共通内部構造（最前面・透視破線）：緑茶筒とボヒー筒 */}
          <g>
            <rect x="180" y="132" width="60" height="62" rx="3" fill="#E2F2F4" fillOpacity="0.52" stroke="#1E6F7A" strokeWidth="1.2" strokeDasharray="3 3" />
            <ellipse cx="210" cy="132" rx="30" ry="5.5" fill="#E2F2F4" stroke="#1E6F7A" strokeWidth="1" strokeDasharray="3 3" />
            <text x="210" y="167" textAnchor="middle" fill="#14525B" fontSize="9.5" fontWeight="600">緑茶筒</text>

            <rect x="300" y="132" width="60" height="62" rx="3" fill="#F5F0E8" fillOpacity="0.65" stroke="#8C624C" strokeWidth="1.2" strokeDasharray="3 3" />
            <ellipse cx="330" cy="132" rx="30" ry="5.5" fill="#F5F0E8" stroke="#8C624C" strokeWidth="1" strokeDasharray="3 3" />
            <text x="330" y="167" textAnchor="middle" fill="#6E4B3A" fontSize="9.5" fontWeight="600">ボヒー筒</text>
          </g>

          {/* 共通前面：真鍮鍵穴金具（エスカッション） */}
          <g>
            <path d="M 257 113 Q 270 108 283 113 L 280 142 Q 270 150 260 142 Z" fill="#E8C988" stroke="#6E4B3A" strokeWidth="1.5" />
            <circle cx="270" cy="126" r="3.4" fill="#2B211B" />
            <path d="M 268.5 128 L 267.5 137 L 272.5 137 L 271.5 128 Z" fill="#2B211B" />
          </g>
        </g>
      )}

      {/* 5. Plate CXXX: チャイナ・トレイ（楕円 vs 多葉波型サーペンタインの完全切替＋右余白に拡大見本） */}
      {plateId === 'plate-130' && (
        <g>
          {/* 右余白：立ち上がり縁の拡大見本（ヘッダー帯・バッジと完全に分離した位置） */}
          <g transform="translate(392,68)">
            <text x="56" y="-6" textAnchor="middle" fill="#14525B" fontSize="8" fontWeight="600">
              立ち上がり縁の拡大見本
            </text>
            <rect x="0" y="0" width="112" height="32" rx="2" fill="#FFFEFC" stroke="#1E6F7A" strokeWidth="1.3" />
            {ornamentOpacity > 0 && (
              <g opacity={ornamentOpacity}>
                {[8, 34, 60, 86].map((ox) => (
                  <g key={ox}>
                    <rect x={ox} y="6" width="18" height="20" fill="none" stroke="#8C624C" strokeWidth="1.1" />
                    <circle cx={ox + 9} cy="16" r="4" fill="none" stroke="#8C624C" strokeWidth="1" />
                    <line x1={ox} y1="6" x2={ox + 18} y2="26" stroke="#8C624C" strokeWidth="0.7" />
                    <line x1={ox + 18} y1="6" x2={ox} y2="26" stroke="#8C624C" strokeWidth="0.7" />
                  </g>
                ))}
              </g>
            )}
            {simpleOpacity > 0 && (
              <g opacity={simpleOpacity}>
                <line x1="8" y1="16" x2="104" y2="16" stroke="#5FA8B0" strokeWidth="1.1" strokeDasharray="4 3" />
                <text x="56" y="44" textAnchor="middle" fill="#5E5148" fontSize="7.5">無地の平立ち上がり縁</text>
              </g>
            )}
          </g>

          {/* シンプル仕様：端正な楕円盆＋平立ち上がり縁 */}
          {simpleOpacity > 0 && (
            <g opacity={simpleOpacity}>
              <ellipse cx="226" cy="156" rx="146" ry="66" fill="url(#chip-tray-hatch)" stroke="#1E6F7A" strokeWidth="2.1" />
              <ellipse cx="226" cy="156" rx="132" ry="54" fill="#F6FAFB" stroke="#1E6F7A" strokeWidth="1.2" />
            </g>
          )}

          {/* 豪華仕様：多葉波型（サーペンタイン）輪郭＋二重玉縁 */}
          {ornamentOpacity > 0 && (
            <g opacity={ornamentOpacity}>
              <path
                d="M 226 78 C 266 78 292 90 310 100 C 354 100 384 126 384 156 C 384 186 354 212 310 212 C 292 222 266 234 226 234 C 186 234 160 222 142 212 C 98 212 68 186 68 156 C 68 126 98 100 142 100 C 160 90 186 78 226 78 Z"
                fill="url(#chip-tray-hatch)"
                stroke="#8C624C"
                strokeWidth="2.4"
              />
              <path
                d="M 226 88 C 262 88 286 98 304 108 C 344 108 372 130 372 156 C 372 182 344 204 304 204 C 286 214 262 224 226 224 C 190 224 166 214 148 204 C 108 204 80 182 80 156 C 80 130 108 108 148 108 C 166 98 190 88 226 88 Z"
                fill="#F6FAFB"
                stroke="#8C624C"
                strokeWidth="1.2"
                strokeDasharray="5 3"
              />
            </g>
          )}

          {/* 共通：上面視の急須と茶碗・受け皿3客 */}
          <g opacity="0.92">
            {/* 急須 */}
            <circle cx="176" cy="154" r="24" fill="#FFFFFF" stroke="#1E6F7A" strokeWidth="1.5" />
            <circle cx="176" cy="154" r="10" fill="#E2F2F4" stroke="#1E6F7A" strokeWidth="1" />
            <path d="M 152 154 L 136 154" stroke="#1E6F7A" strokeWidth="3.2" strokeLinecap="round" />
            <path d="M 200 145 Q 212 154 200 163" fill="none" stroke="#1E6F7A" strokeWidth="2.2" />
            <text x="176" y="191" textAnchor="middle" fill="#14525B" fontSize="8.5" fontWeight="600">急須</text>

            {/* 茶碗と受け皿×3 */}
            {[
              [254, 134],
              [300, 148],
              [266, 178],
            ].map(([cx, cy], idx) => (
              <g key={idx}>
                <circle cx={cx} cy={cy} r="15" fill="#FFFFFF" stroke="#5FA8B0" strokeWidth="1.2" />
                <circle cx={cx} cy={cy} r="8.5" fill="#F2F9FA" stroke="#1E6F7A" strokeWidth="1.1" />
              </g>
            ))}
            <text x="278" y="206" textAnchor="middle" fill="#14525B" fontSize="8.5" fontWeight="600">茶碗と受け皿一式</text>
          </g>
        </g>
      )}

      {/* === ゾーン3：専用キャプション帯 (y = 256 .. 276) === */}
      <text x="270" y="269" textAnchor="middle" fill={isSimplified ? '#6E4B3A' : '#14525B'} fontSize="9.5" fontWeight="600">
        {isSimplified ? caption.simple : caption.rich}
      </text>

      {/* === ゾーン4：縮尺スケールバー帯 (y = 288 .. 308) === */}
      <g>
        <line x1="160" y1="290" x2="380" y2="290" stroke="#5E5148" strokeWidth="1" />
        {[0, 44, 88, 132, 176, 220].map((offset, idx) => (
          <g key={offset}>
            <line x1={160 + offset} y1="285" x2={160 + offset} y2="294" stroke="#5E5148" strokeWidth="0.9" />
            <text x={160 + offset} y="303" textAnchor="middle" fill="#5E5148" fontSize="7.8">
              {idx} ft
            </text>
          </g>
        ))}
      </g>
    </svg>
  );
}

export function ChippendaleSimulator() {
  const [plateId, setPlateId] = useState(CHIPPENDALE_PLATES[1].id);
  const [middlingRatio, setMiddlingRatio] = useState(20);

  const plate =
    CHIPPENDALE_PLATES.find((p) => p.id === plateId) ?? CHIPPENDALE_PLATES[0];
  const omitQuote = PRIMARY_QUOTES.find((q) => q.id === 'chippendale-omit');

  // 装飾0%（シンプル100%）で完全に 0 になるよう下限クランプを廃止
  const ornamentOpacity = (100 - middlingRatio) / 100;
  const simpleOpacity = middlingRatio / 100;
  const isSimplified = middlingRatio >= 55;

  const primaryUrl = plate.archiveUrl ?? plate.referenceUrl;
  const hasSecondaryMet = Boolean(plate.archiveUrl);

  return (
    <div className="space-y-4">
      <div className="space-y-1">
        <p className="text-xs font-semibold text-[#14525B] flex items-center gap-2">
          <span className="h-px w-5 bg-[#1E6F7A]" aria-hidden="true" />
          <span>イギリス｜家具カタログの工夫</span>
        </p>
        <h3 className="font-heading-jp jp-heading-wrap text-xl sm:text-2xl font-semibold text-[#2B211B] leading-snug">
          チッペンデール意匠伸縮シミュレーター
        </h3>
        <p className="text-sm leading-[1.8] text-[#4A3E36]">
          1754年の家具意匠書『紳士と家具師の指針』は「装飾は任意で省略可能」と明記し、貴族向け図案を中流世帯の予算へ翻訳できる商業的柔軟性を備えていました。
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
                'px-3 py-1.5 rounded-full text-xs font-medium border transition-colors leading-snug',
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
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm">
          <span className="font-semibold text-[#2B211B]">
            {plate.titleJa}
            <span className="text-[#5E5148] font-normal ml-1.5 text-xs">
              （{plate.titleEn} / {plate.plateNumber}）
            </span>
          </span>
          <span className="font-semibold text-[#14525B] text-xs">
            {middlingRatio < 35
              ? '貴族向け・豪華仕様'
              : middlingRatio < 70
                ? '折衷仕様'
                : '中流向け・簡素仕様'}
          </span>
        </div>
        <div className="flex items-center gap-3 text-xs text-[#5E5148]">
          <button type="button" onClick={() => setMiddlingRatio(0)} className="hover:text-[#6E4B3A] font-medium shrink-0">
            豪華
          </button>
          <input
            type="range"
            min={0}
            max={100}
            value={middlingRatio}
            onChange={(e) => setMiddlingRatio(Number(e.target.value))}
            aria-label="豪華仕様から簡素仕様へのスライダー"
            className="flex-1 h-2 rounded-lg appearance-none bg-[#E2F2F4] accent-[#1E6F7A] cursor-pointer"
          />
          <button type="button" onClick={() => setMiddlingRatio(100)} className="hover:text-[#1E6F7A] font-medium shrink-0">
            簡素
          </button>
        </div>
      </div>

      <div className="rounded-xl bg-white border border-[#B2D8DC] p-2 sm:p-3 shadow-xs">
        <ChippendalePlateSvg
          plateId={plate.id}
          plateNumber={plate.plateNumber}
          ornamentOpacity={ornamentOpacity}
          simpleOpacity={simpleOpacity}
          isSimplified={isSimplified}
        />
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={`${plate.id}-${middlingRatio >= 50 ? 'm' : 'a'}`}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.2 }}
          className="rounded-lg bg-white border border-[#B2D8DC] p-4 sm:p-5 space-y-3 text-sm shadow-xs"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div
              className={[
                'rounded-md p-3 border transition-colors',
                middlingRatio < 50 ? 'bg-[#F5F0E8] border-[#8C624C]' : 'bg-[#FAF8F5] border-[#DFD3C6] opacity-75',
              ].join(' ')}
            >
              <p className="text-xs font-bold text-[#6E4B3A] mb-1">貴族向け・豪華仕様</p>
              <p className="text-xs sm:text-[13px] leading-[1.75] text-[#4A3E36]">{plate.aristocraticSpec}</p>
            </div>
            <div
              className={[
                'rounded-md p-3 border transition-colors',
                middlingRatio >= 50 ? 'bg-[#E2F2F4] border-[#1E6F7A]' : 'bg-[#FAF8F5] border-[#DFD3C6] opacity-75',
              ].join(' ')}
            >
              <p className="text-xs font-bold text-[#14525B] mb-1">中流向け・簡素仕様</p>
              <p className="text-xs sm:text-[13px] leading-[1.75] text-[#4A3E36]">{plate.middlingSpec}</p>
            </div>
          </div>
          <p className="pt-2.5 border-t border-[#E2F2F4] text-sm text-[#2B211B] leading-[1.8]">
            <strong className="text-[#14525B]">機能的要点：</strong>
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
