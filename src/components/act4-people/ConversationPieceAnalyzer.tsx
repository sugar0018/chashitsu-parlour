import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, RotateCcw } from 'lucide-react';
import { CONVERSATION_PIECES, type ConversationPieceAnalysis } from '../../data/artifacts';
import { ExternalSourceCard } from '../common/ExternalSourceCard';

function PaintingCompositionSvg({ pieceId, gazeKey }: { pieceId: string; gazeKey: number }) {
  return (
    <svg
      viewBox="0 0 800 500"
      className="w-full h-full block"
      role="img"
      aria-label={`${pieceId} の構図模式図`}
    >
      <rect width="800" height="500" fill="#F2F9FA" />
      <rect x="14" y="14" width="772" height="472" fill="#FFFFFF" stroke="#5FA8B0" strokeWidth="1.8" />
      <text x="400" y="38" textAnchor="middle" fill="#5E5148" fontSize="12" fontWeight="600">
        構図模式図（実物の油彩画は下の美術館公式サイトから見られます）
      </text>

      {/* === 1. ホガース《ストロード家の人々》(c.1738) === */}
      {pieceId === 'hogarth-strode' && (
        <g>
          {/* 室内の壁面・腰壁・床 */}
          <rect x="28" y="52" width="744" height="330" fill="#F4EFE7" />
          <rect x="28" y="382" width="744" height="90" fill="#E3D6C6" />
          {/* 左上の重厚なドレープ幕 */}
          <path d="M 28 52 L 290 52 C 250 120 200 180 140 245 L 28 280 Z" fill="#1E353B" opacity="0.72" />
          {/* 左奥の書棚 */}
          <rect x="50" y="150" width="128" height="228" fill="#8C624C" stroke="#5A3C2B" strokeWidth="2" />
          {[184, 218, 252, 286, 320, 354].map((y) => (
            <g key={y}>
              <line x1="54" y1={y} x2="174" y2={y} stroke="#4F3424" strokeWidth="2.5" />
              {[62, 74, 86, 100, 114, 128, 146, 160].map((bx) => (
                <line key={bx} x1={bx} y1={y - 24} x2={bx} y2={y - 3} stroke="#EFE2CC" strokeWidth="4" opacity="0.55" />
              ))}
            </g>
          ))}
          <text x="114" y="142" textAnchor="middle" fill="#F5F0E8" fontSize="11" fontWeight="600" paintOrder="stroke" stroke="#1E353B" strokeWidth="3">
            左奥：書棚
          </text>

          {/* 右壁：大型風景画と小額2枚 */}
          <rect x="372" y="74" width="232" height="106" fill="#D9CEBC" stroke="#9E7B42" strokeWidth="6" />
          <path d="M 380 156 Q 438 118 504 142 Q 554 114 596 150 L 596 172 L 380 172 Z" fill="#7D947E" opacity="0.55" />
          <rect x="448" y="198" width="46" height="36" fill="#D9CEBC" stroke="#9E7B42" strokeWidth="3" />
          <rect x="514" y="198" width="46" height="36" fill="#D9CEBC" stroke="#9E7B42" strokeWidth="3" />

          {/* 右の戸口枠 */}
          <rect x="698" y="106" width="70" height="276" fill="#B59173" stroke="#6E4B3A" strokeWidth="2" />

          {/* 暖炉なしバッジ */}
          <rect x="614" y="64" width="142" height="32" rx="16" fill="#FFFFFF" stroke="#1E6F7A" strokeWidth="1.3" strokeDasharray="4 3" />
          <text x="685" y="84" textAnchor="middle" fill="#14525B" fontSize="10.5" fontWeight="600">
            暖炉は描かれていません
          </text>

          {/* 金縁布張りの椅子4脚 */}
          {[78, 206, 404, 496].map((x) => (
            <rect key={x} x={x} y="256" width="54" height="86" rx="12" fill="#D8BC7A" stroke="#8C624C" strokeWidth="1.5" />
          ))}

          {/* 人物1：アーサー・スミス博士（座って本を開く） */}
          <g transform="translate(114,296)">
            <circle cx="0" cy="-36" r="14" fill="#E8D8C8" stroke="#5E5148" strokeWidth="1.4" />
            <path d="M -20 -36 Q -20 -54 0 -54 Q 20 -54 20 -36 L 22 -18 L -22 -18 Z" fill="#C9C5BD" opacity="0.9" />
            <path d="M -26 -16 C -34 22 -30 62 -16 98 L 28 98 L 24 -16 Z" fill="#3C5866" />
            {/* 開いた本 */}
            <polygon points="-8,26 24,20 34,42 2,48" fill="#FFFFFF" stroke="#6E4B3A" strokeWidth="1.4" />
            <line x1="12" y1="23" x2="18" y2="45" stroke="#8C624C" strokeWidth="1" />
            {/* 足元の犬 */}
            <ellipse cx="4" cy="116" rx="26" ry="14" fill="#B59B7B" stroke="#6E4B3A" strokeWidth="1.2" />
            <circle cx="24" cy="106" r="10" fill="#B59B7B" stroke="#6E4B3A" strokeWidth="1.2" />
          </g>

          {/* 人物2：家長ウィリアム・ストロード */}
          <g transform="translate(248,282)">
            <circle cx="0" cy="-36" r="14" fill="#E8D8C8" stroke="#5E5148" strokeWidth="1.4" />
            <path d="M -18 -38 Q 0 -56 18 -38 L 20 -20 L -20 -20 Z" fill="#CFC8BD" />
            <path d="M -28 -16 L 24 -16 L 34 86 L -28 86 Z" fill="#6E5A4F" />
            {/* 博士へ差し出す右手・茶卓へ示す左手 */}
            <path d="M -22 6 L -64 36" stroke="#6E5A4F" strokeWidth="10" strokeLinecap="round" />
            <path d="M 18 6 L 86 24" stroke="#6E5A4F" strokeWidth="10" strokeLinecap="round" />
          </g>

          {/* 人物3：執事ジョナサン・パウエル（銀ケトルを注ぐ） */}
          <g transform="translate(362,256)">
            <circle cx="0" cy="-34" r="13" fill="#E8D8C8" stroke="#5E5148" strokeWidth="1.4" />
            <path d="M -15 -36 Q 0 -52 15 -36" fill="#7D624C" />
            <path d="M -22 -16 L 22 -16 L 30 64 L -22 64 Z" fill="#8C7B68" />
            {/* 注ぐ腕＋銀ケトル */}
            <path d="M 16 -4 L 54 18" stroke="#8C7B68" strokeWidth="9" strokeLinecap="round" />
            <ellipse cx="64" cy="30" rx="14" ry="12" fill="#E3EDF0" stroke="#14525B" strokeWidth="1.6" />
          </g>

          {/* 中央：白いクロスを掛けた軽量三脚丸茶卓 */}
          <g transform="translate(402,320)">
            {/* 三脚脚 */}
            <line x1="-10" y1="54" x2="-10" y2="108" stroke="#5A3C2B" strokeWidth="6" />
            <line x1="-10" y1="90" x2="-46" y2="112" stroke="#5A3C2B" strokeWidth="5" />
            <line x1="-10" y1="90" x2="26" y2="112" stroke="#5A3C2B" strokeWidth="5" />
            {/* 白いクロスが垂れる天板 */}
            <path d="M -88 -2 L 88 -2 L 96 62 Q 48 48 0 66 Q -48 48 -96 62 Z" fill="#FFFFFF" stroke="#B2D8DC" strokeWidth="2" />
            <ellipse cx="0" cy="-2" rx="88" ry="16" fill="#FFFFFF" stroke="#1E6F7A" strokeWidth="2" />
            {/* 卓上の給仕盆と磁器ポット */}
            <ellipse cx="26" cy="-4" rx="34" ry="7" fill="#DCE8EB" stroke="#14525B" strokeWidth="1" />
            <ellipse cx="24" cy="-12" rx="11" ry="9" fill="#FFFFFF" stroke="#1E6F7A" strokeWidth="1.2" />
            <text x="0" y="34" textAnchor="middle" fill="#14525B" fontSize="10.5" fontWeight="700">
              軽量三脚茶卓
            </text>
            <text x="0" y="48" textAnchor="middle" fill="#5E5148" fontSize="9" fontWeight="600">
              （白いテーブルクロス）
            </text>
          </g>

          {/* 人物4：レディ・アン・セシル（白サテンのドレス） */}
          <g transform="translate(534,274)">
            <circle cx="0" cy="-36" r="13" fill="#F2E2D5" stroke="#5E5148" strokeWidth="1.4" />
            <path d="M -14 -46 Q 0 -54 14 -46" fill="#FFFFFF" stroke="#B2D8DC" strokeWidth="1.2" />
            <path d="M -18 -18 L 18 -18 L 54 114 L -48 114 Z" fill="#EEF4F5" stroke="#5FA8B0" strokeWidth="1.8" />
            {/* 手元の中国磁器茶碗と受け皿 */}
            <ellipse cx="-20" cy="24" rx="12" ry="4" fill="#FFFFFF" stroke="#1E6F7A" strokeWidth="1.3" />
          </g>

          {/* 卓下〜女主人足元の鍵穴付き茶箱 */}
          <g transform="translate(462,408)">
            <rect x="0" y="0" width="44" height="28" rx="2" fill="#6E4B3A" stroke="#2B211B" strokeWidth="1.4" />
            <rect x="18" y="8" width="8" height="8" fill="#E8C988" />
            <circle cx="22" cy="11" r="1.4" fill="#2B211B" />
            <text x="22" y="43" textAnchor="middle" fill="#6E4B3A" fontSize="10" fontWeight="700" paintOrder="stroke" stroke="#FFFFFF" strokeWidth="3">
              鍵付茶箱
            </text>
          </g>

          {/* 人物5：サミュエル・ストロード大佐（青い軍服・赤いズボン・杖・パグ犬） */}
          <g transform="translate(658,266)">
            <circle cx="0" cy="-38" r="13" fill="#E8D8C8" stroke="#5E5148" strokeWidth="1.4" />
            <path d="M -24 -20 L 24 -20 L 32 70 L -32 70 Z" fill="#284A6E" stroke="#C9A24B" strokeWidth="1.5" />
            <rect x="-16" y="70" width="12" height="50" fill="#B53B34" />
            <rect x="4" y="70" width="12" height="50" fill="#B53B34" />
            <line x1="20" y1="22" x2="36" y2="122" stroke="#6E4B3A" strokeWidth="3" />
            {/* 右下のパグ犬 */}
            <ellipse cx="64" cy="138" rx="18" ry="22" fill="#C9A87C" stroke="#6E4B3A" strokeWidth="1.2" />
            <circle cx="60" cy="114" r="10" fill="#C9A87C" stroke="#6E4B3A" strokeWidth="1.2" />
          </g>

          {/* 視線誘導アニメーション（書棚 → 主人 → 茶卓） */}
          <motion.path
            key={gazeKey}
            d="M 114 190 Q 178 232 248 272 Q 326 300 398 312"
            fill="none"
            stroke="#6E4B3A"
            strokeWidth="3.5"
            strokeDasharray="8 6"
            initial={{ pathLength: 0, opacity: 0.35 }}
            animate={{ pathLength: 1, opacity: 0.96 }}
            transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          />
          <polygon points="392,305 408,313 392,321" fill="#6E4B3A" />
          <rect x="196" y="168" width="210" height="28" rx="14" fill="#6E4B3A" />
          <text x="301" y="186" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="600">
            視線の流れ：書棚 → 主人 → 茶卓
          </text>
        </g>
      )}

      {/* === 2. ヴァン・アーケン《喫茶を楽しむイギリスの家族》(c.1720) === */}
      {pieceId === 'van-aken-family' && (
        <g>
          {/* 古典的建築・左奥のアーチ庭園・市松大理石床 */}
          <rect x="28" y="52" width="744" height="330" fill="#EDE8DC" />
          {/* 左奥アーチと庭園 */}
          <path d="M 60 360 L 60 156 Q 112 96 164 156 L 164 360 Z" fill="#C9E2E6" stroke="#8C8070" strokeWidth="3" />
          <ellipse cx="112" cy="240" rx="22" ry="30" fill="#8FB088" opacity="0.65" />
          {/* 列柱と彫像（中央奥） */}
          <rect x="200" y="56" width="38" height="320" fill="#DFD7C8" stroke="#A89F8F" strokeWidth="1.5" />
          <rect x="488" y="56" width="38" height="320" fill="#DFD7C8" stroke="#A89F8F" strokeWidth="1.5" />
          <rect x="646" y="56" width="38" height="320" fill="#DFD7C8" stroke="#A89F8F" strokeWidth="1.5" />
          {/* 古典彫像シルエット */}
          <path d="M 366 130 C 350 138 352 184 360 226 L 386 226 C 394 184 396 138 380 130 Z" fill="#C7BFB2" stroke="#8C8476" strokeWidth="1.2" />
          <circle cx="373" cy="112" r="13" fill="#C7BFB2" stroke="#8C8476" strokeWidth="1.2" />

          {/* 市松大理石床 */}
          <rect x="28" y="382" width="744" height="90" fill="#DDD7CC" />
          {[60, 140, 220, 300, 380, 460, 540, 620, 700].map((x, i) => (
            <polygon key={x} points={`${x},382 ${x + 44},382 ${x + 62},472 ${x + 12},472`} fill={i % 2 === 0 ? '#C7C1B6' : '#ECE7DD'} opacity="0.7" />
          ))}
          {/* 赤い東洋絨毯 */}
          <polygon points="84,368 650,368 688,430 120,430" fill="#B55849" fillOpacity="0.48" stroke="#8C3E32" strokeWidth="2.5" />

          {/* 左奥の紳士（黒服・杖） */}
          <g transform="translate(88,284)" opacity="0.72">
            <circle cx="0" cy="-36" r="12" fill="#E8D8C8" />
            <path d="M -20 -20 L 20 -20 L 24 68 L -24 68 Z" fill="#2E363B" />
          </g>

          {/* 人物1：着席して茶葉を計量する女主人 */}
          <g transform="translate(194,288)">
            <circle cx="0" cy="-38" r="13" fill="#F2E2D5" stroke="#5E5148" strokeWidth="1.2" />
            <path d="M -20 -20 L 20 -20 L 42 104 L -48 104 Z" fill="#2E3A40" />
            <path d="M -22 30 L 30 30 L 26 98 L -28 98 Z" fill="#E6ECF0" />
            {/* 手元の赤い茶筒 */}
            <rect x="20" y="-12" width="16" height="22" rx="2" fill="#C44D40" stroke="#6E2820" strokeWidth="1.2" />
          </g>

          {/* 床に置かれた開いた茶箱と赤い茶筒 */}
          <g transform="translate(154,394)">
            <rect x="0" y="10" width="54" height="34" rx="2" fill="#5A3C2B" stroke="#2B211B" strokeWidth="1.6" />
            <polygon points="0,10 12,-10 64,-10 54,10" fill="#7D563F" stroke="#2B211B" strokeWidth="1.4" />
            <rect x="14" y="2" width="14" height="16" fill="#C44D40" stroke="#2B211B" strokeWidth="1" />
            <text x="27" y="58" textAnchor="middle" fill="#6E4B3A" fontSize="10" fontWeight="700">開いた茶箱・赤茶筒</text>
          </g>

          {/* 四角いティーテーブル */}
          <g transform="translate(268,308)">
            <rect x="0" y="0" width="148" height="12" fill="#5A3C2B" stroke="#2B211B" strokeWidth="1.6" />
            <rect x="12" y="12" width="8" height="92" fill="#5A3C2B" />
            <rect x="128" y="12" width="8" height="92" fill="#5A3C2B" />
            <ellipse cx="52" cy="-6" rx="14" ry="10" fill="#FFFFFF" stroke="#1E6F7A" strokeWidth="1.2" />
            <ellipse cx="86" cy="-7" rx="10" ry="8" fill="#C97358" stroke="#6E4B3A" strokeWidth="1.2" />
          </g>

          {/* 人物2：中央で銀ケトルを注ぐ白いエプロンのメイド */}
          <g transform="translate(408,266)">
            <circle cx="0" cy="-38" r="13" fill="#F2E2D5" stroke="#5E5148" strokeWidth="1.2" />
            <path d="M -12 -52 Q 0 -58 12 -52" fill="#FFFFFF" stroke="#B2D8DC" strokeWidth="1.2" />
            <path d="M -20 -20 L 20 -20 L 66 130 L -50 130 Z" fill="#4E6B58" />
            {/* 白いエプロン */}
            <path d="M -18 14 L 18 14 L 46 126 L -34 126 Z" fill="#F7FAF9" stroke="#C2D6BC" strokeWidth="1.3" />
            {/* 傾けた銀ケトル */}
            <path d="M -16 -6 L -66 10" stroke="#4E6B58" strokeWidth="9" strokeLinecap="round" />
            <ellipse cx="-78" cy="24" rx="16" ry="14" fill="#E3EDF0" stroke="#14525B" strokeWidth="1.8" />
          </g>

          {/* 右側の紳士（三角帽） */}
          <g transform="translate(612,268)" opacity="0.82">
            <circle cx="0" cy="-36" r="13" fill="#E8D8C8" />
            <path d="M -26 -20 L 26 -20 L 34 72 L -34 72 Z" fill="#7D858C" />
            <polygon points="-76,42 -42,26 -38,54" fill="#2B2F33" />
          </g>

          {/* 人物3：右端から補給用湯ポットを携えて入室する従僕 */}
          <g transform="translate(734,274)">
            <circle cx="0" cy="-34" r="12" fill="#E8D8C8" stroke="#5E5148" strokeWidth="1.2" />
            <path d="M -20 -18 L 20 -18 L 24 88 L -24 88 Z" fill="#3A4B58" />
            {/* 補給用銀ポット */}
            <rect x="-14" y="14" width="20" height="26" rx="4" fill="#E3EDF0" stroke="#14525B" strokeWidth="1.5" />
          </g>

          {/* 補給動線 */}
          <path d="M 702 278 L 466 278" fill="none" stroke="#1E6F7A" strokeWidth="2.5" strokeDasharray="6 5" />
          <polygon points="472,272 458,278 472,284" fill="#1E6F7A" />
          <rect x="480" y="246" width="204" height="22" rx="11" fill="#FFFFFF" fillOpacity="0.94" stroke="#B2D8DC" strokeWidth="1.2" />
          <text x="582" y="261" textAnchor="middle" fill="#14525B" fontSize="11" fontWeight="700">
            台所から補給用のお湯を運ぶ流れ
          </text>
        </g>
      )}

      {/* === 3. コリンズ《喫茶を楽しむ三人家族》(c.1727) === */}
      {pieceId === 'collins-three' && (
        <g>
          {/* 暗い背景との明暗対比（作品本来の表現を再現） */}
          <rect x="28" y="54" width="744" height="414" fill="#223033" rx="4" />
          <defs>
            <radialGradient id="collins-spot" cx="50%" cy="62%" r="52%">
              <stop offset="0%" stopColor="#FFF5DF" stopOpacity="0.34" />
              <stop offset="100%" stopColor="#223033" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect x="28" y="54" width="744" height="414" fill="url(#collins-spot)" />

          {/* 椅子背もたれ（奥） */}
          <rect x="200" y="122" width="144" height="148" rx="18" fill="#2A4244" opacity="0.7" />
          <rect x="524" y="160" width="176" height="176" rx="22" fill="#2A4244" opacity="0.7" />

          {/* 人物1：左で小椀を口に運ぶ幼い娘 */}
          <g transform="translate(152,248)">
            <circle cx="0" cy="-26" r="22" fill="#EBD0B8" />
            <path d="M -20 -40 Q 0 -56 20 -36" fill="#E8E4D8" />
            <path d="M -30 -4 L 26 -4 L 38 78 L -42 78 Z" fill="#2C6B73" />
            {/* 無取っ手小椀 */}
            <path d="M 14 -16 Q 28 -16 32 -28 L 12 -28 Z" fill="#FFFFFF" stroke="#1E6F7A" strokeWidth="1.4" />
          </g>

          {/* 父親（ターバン帽・小椀を持つ） */}
          <g transform="translate(306,204)">
            <circle cx="0" cy="-42" r="28" fill="#E4C1A3" />
            <ellipse cx="0" cy="-64" rx="34" ry="18" fill="#1F2426" />
            <path d="M -42 -12 L 42 -12 L 56 122 L -56 122 Z" fill="#6E5846" />
            <ellipse cx="64" cy="-8" rx="14" ry="9" fill="#FFFFFF" stroke="#1E6F7A" strokeWidth="1.3" />
          </g>

          {/* 人物3：右で優雅な指先で小椀と受け皿を構える母親 */}
          <g transform="translate(592,238)">
            <circle cx="0" cy="-48" r="28" fill="#F0D5BE" />
            <path d="M -26 -68 Q 0 -86 26 -68 L 28 -52 L -28 -52 Z" fill="#EAE6D8" />
            {/* 黄金のボディス＋桃色のスカート */}
            <path d="M -38 -16 L 38 -16 L 56 84 L -56 84 Z" fill="#D9BE68" />
            <path d="M -64 78 L 64 78 L 124 224 L -156 224 Z" fill="#E8A994" opacity="0.88" />
            {/* 右手の小椀 */}
            <path d="M -34 -24 C -32 -6 -10 -6 -8 -24 Z" fill="#FFFFFF" stroke="#1E6F7A" strokeWidth="1.6" />
            {/* 左手の受け皿 */}
            <ellipse cx="-26" cy="96" rx="28" ry="8" fill="#FFFFFF" stroke="#1E6F7A" strokeWidth="1.5" />
          </g>

          {/* 前景の重厚な木製ティーテーブルと整然と並ぶ銀器・白磁一式 */}
          <rect x="46" y="322" width="424" height="32" fill="#5A3C2B" stroke="#2E1E14" strokeWidth="2" />
          {/* ビスケット皿 */}
          <ellipse cx="104" cy="346" rx="34" ry="10" fill="#F2F9FA" stroke="#1E6F7A" strokeWidth="1.3" />
          {/* 砂糖壺 */}
          <ellipse cx="102" cy="316" rx="22" ry="14" fill="#DCE8EB" stroke="#8C624C" strokeWidth="1.3" />
          {/* 茶筒＆銀ポット */}
          <rect x="166" y="274" width="28" height="48" rx="3" fill="#E3EDF0" stroke="#6E4B3A" strokeWidth="1.4" />
          <ellipse cx="222" cy="296" rx="20" ry="28" fill="#E3EDF0" stroke="#6E4B3A" strokeWidth="1.4" />
          {/* スロップボウル＆スプーン皿 */}
          <ellipse cx="294" cy="306" rx="28" ry="14" fill="#E3EDF0" stroke="#6E4B3A" strokeWidth="1.4" />
          <ellipse cx="238" cy="342" rx="38" ry="10" fill="#D5C89E" stroke="#6E4B3A" strokeWidth="1.3" />
          {/* 三脚アルコールランプ付き銀ケトル（中央） */}
          <g transform="translate(384,296)">
            <path d="M -22 26 L -28 52 M 22 26 L 28 52" stroke="#D5C89E" strokeWidth="4" />
            <ellipse cx="0" cy="0" rx="28" ry="24" fill="#E5EFF1" stroke="#6E4B3A" strokeWidth="1.8" />
            <circle cx="0" cy="-24" r="5" fill="#6E4B3A" />
            <path d="M -26 4 Q -42 -4 -44 -14" fill="none" stroke="#6E4B3A" strokeWidth="3.5" />
            <path d="M 26 -6 Q 42 4 28 16" fill="none" stroke="#6E4B3A" strokeWidth="3.5" />
          </g>

          {/* 左下：丸椅子の上のスパニエル犬 */}
          <g transform="translate(178,412)">
            <ellipse cx="0" cy="14" rx="54" ry="16" fill="#6E4B3A" opacity="0.65" />
            <ellipse cx="-6" cy="-6" rx="30" ry="14" fill="#C9A276" />
            <circle cx="24" cy="-16" r="11" fill="#C9A276" />
          </g>

          {/* 母から娘への同じ指先（継承ライン：父親の帽子を避けて上部背景へ配置） */}
          <path d="M 162 192 Q 372 72 572 172" fill="none" stroke="#7AC0C6" strokeWidth="2.4" strokeDasharray="6 4" />
          <rect x="218" y="76" width="320" height="24" rx="12" fill="#182426" fillOpacity="0.9" stroke="#7AC0C6" strokeWidth="1.1" />
          <text x="378" y="92" textAnchor="middle" fill="#E2F2F4" fontSize="11.5" fontWeight="600">
            同じ指先（母から娘へ正しい作法を受け継ぐ）
          </text>
          <text x="410" y="452" textAnchor="middle" fill="#E2F2F4" fontSize="11">
            使用人を描かず、銀器・白磁のセットで家族だけでお茶を楽しめる構図
          </text>
        </g>
      )}
    </svg>
  );
}

export function ConversationPieceAnalyzer() {
  const [pieceId, setPieceId] = useState(CONVERSATION_PIECES[0].id);
  const [selectedNodeId, setSelectedNodeId] = useState<string>(CONVERSATION_PIECES[0].nodes[0].id);
  const [gazeKey, setGazeKey] = useState(0);

  const piece: ConversationPieceAnalysis =
    CONVERSATION_PIECES.find((p) => p.id === pieceId) ?? CONVERSATION_PIECES[0];
  const activeNode = piece.nodes.find((n) => n.id === selectedNodeId) ?? piece.nodes[0];

  const handleSelectPiece = (nextId: string) => {
    const nextPiece = CONVERSATION_PIECES.find((p) => p.id === nextId);
    if (!nextPiece) return;
    setPieceId(nextId);
    setSelectedNodeId(nextPiece.nodes[0].id);
    if (nextId === 'hogarth-strode') setGazeKey((k) => k + 1);
  };

  return (
    <div className="space-y-4">
      <div className="space-y-1">
        <p className="text-xs font-semibold text-[#14525B] flex items-center gap-2">
          <span className="h-px w-5 bg-[#1E6F7A]" aria-hidden="true" />
          <span>イギリス｜家族肖像と視覚表象</span>
        </p>
        <h3 className="font-heading-jp jp-heading-wrap text-xl sm:text-2xl font-semibold text-[#2B211B] leading-snug">
          談話画（カンバセーション・ピース）の構図分析
        </h3>
        <p className="text-sm leading-[1.8] text-[#4A3E36]">
          18世紀前半の喫茶談話画3作品から、家長・女主人・使用人の役割分担と空間構成をノード別に読み解きます。
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-1.5" role="tablist" aria-label="談話画作品の選択">
        {CONVERSATION_PIECES.map((p) => {
          const active = p.id === piece.id;
          return (
            <button
              key={p.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => handleSelectPiece(p.id)}
              className={[
                'px-3 py-2 rounded-lg border text-left transition-all',
                active
                  ? 'bg-[#1E6F7A] border-[#1E6F7A] text-white shadow-xs'
                  : 'bg-white border-[#B2D8DC] text-[#2B211B] hover:bg-[#E2F2F4]',
              ].join(' ')}
            >
              <span className="block text-xs font-semibold leading-snug">{p.titleJa}</span>
              <span className={`block text-[11px] mt-0.5 ${active ? 'text-[#E2F2F4]' : 'text-[#5E5148]'}`}>
                {p.artist.split(' (')[0]}（{p.year}）
              </span>
            </button>
          );
        })}
      </div>

      <div className="rounded-xl overflow-hidden bg-white border border-[#B2D8DC] shadow-xs">
        <div className="px-3.5 py-2 bg-[#F2F9FA] border-b border-[#B2D8DC] flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="font-semibold text-[#2B211B]">
            {piece.titleJa}（{piece.titleEn}）
          </span>
          <div className="flex items-center gap-2">
            {!piece.hasFireplace && (
              <span className="px-2 py-0.5 rounded-full bg-white border border-[#B2D8DC] text-[#14525B] font-semibold text-[11px]">
                暖炉なし・茶卓中心
              </span>
            )}
            {piece.id === 'hogarth-strode' && (
              <button
                type="button"
                onClick={() => setGazeKey((k) => k + 1)}
                className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full border border-[#8C624C] text-[#6E4B3A] bg-white hover:bg-[#F5F0E8] font-medium text-[11px]"
              >
                <RotateCcw className="w-3 h-3" aria-hidden="true" />
                <span>視線再生</span>
              </button>
            )}
          </div>
        </div>

        <div className="relative w-full aspect-[16/10]">
          <PaintingCompositionSvg pieceId={piece.id} gazeKey={gazeKey} />

          {piece.nodes.map((node, idx) => {
            const active = node.id === activeNode.id;
            return (
              <button
                key={node.id}
                type="button"
                onClick={() => setSelectedNodeId(node.id)}
                aria-pressed={active}
                aria-label={`ノード${idx + 1}: ${node.actor}`}
                style={{ left: `${node.xPercent}%`, top: `${node.yPercent}%` }}
                className={[
                  'absolute -translate-x-1/2 -translate-y-1/2 w-6 h-6 sm:w-8 sm:h-8 rounded-full flex items-center justify-center text-[11px] sm:text-xs font-bold border-2 transition-all shadow-md',
                  active
                    ? 'bg-[#6E4B3A] text-white border-white scale-115 ring-4 ring-[#6E4B3A]/25 z-20'
                    : 'bg-[#1E6F7A] text-white border-white hover:scale-110 z-10',
                ].join(' ')}
              >
                {idx + 1}
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {piece.nodes.map((node, idx) => {
          const active = node.id === activeNode.id;
          return (
            <button
              key={node.id}
              type="button"
              onClick={() => setSelectedNodeId(node.id)}
              aria-pressed={active}
              className={[
                'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-medium transition-colors',
                active
                  ? 'bg-[#1E6F7A] text-white border-[#1E6F7A]'
                  : 'bg-white text-[#2B211B] border-[#B2D8DC] hover:bg-[#E2F2F4]',
              ].join(' ')}
            >
              <span className="font-bold">{idx + 1}.</span>
              <span>{node.actor}</span>
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={`${piece.id}-${activeNode.id}`}
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -5 }}
          transition={{ duration: 0.2 }}
          className="rounded-lg bg-white border border-[#B2D8DC] p-4 sm:p-5 space-y-2 shadow-xs"
        >
          <p className="text-xs font-semibold text-[#6E4B3A] flex items-center gap-1.5">
            <Eye className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{activeNode.role}</span>
          </p>
          <h4 className="font-heading-jp text-base font-semibold text-[#2B211B]">
            {activeNode.actor}
          </h4>
          <p className="text-sm leading-[1.8] text-[#4A3E36]">{activeNode.detail}</p>
          <p className="text-xs text-[#4A3E36] pt-2.5 border-t border-[#E2F2F4] leading-[1.75]">
            <strong className="text-[#14525B]">構図上の要点：</strong>
            {piece.spatialKeyPoint}
          </p>
        </motion.div>
      </AnimatePresence>

      <ExternalSourceCard
        theme="uk"
        licenseLabel="美術館公式ページ"
        repositoryOrId={`${piece.museum} / ${piece.accessionNo}`}
        title={`${piece.titleJa}（${piece.titleEn}）`}
        subtitle={`${piece.artist}・${piece.year} ― 実物の絵画は所蔵館の公式サイトで見られます`}
        url={piece.officialUrl}
      />
    </div>
  );
}
