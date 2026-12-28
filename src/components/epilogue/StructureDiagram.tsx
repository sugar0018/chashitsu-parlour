import { DualSplitLayout } from '../layout/DualSplitLayout';
import { ComparisonSummaryBox } from '../common/ComparisonSummaryBox';
import { EPILOGUE_STRUCTURES } from '../../data/exhibition';

export function StructureDiagram() {
  const { jp, uk } = EPILOGUE_STRUCTURES;

  const pentagonCoords = [
    { x: 230, y: 50, short: '定期刊行物', sub: '『スペクテイター』等' },
    { x: 382, y: 122, short: '意匠書カタログ', sub: 'チッペンデール『指針』' },
    { x: 326, y: 228, short: '視覚表象', sub: 'ホガース等の談話画' },
    { x: 134, y: 228, short: '小売・輸入市場', sub: '東インド会社・都市商店' },
    { x: 78, y: 122, short: '私宅パーラー', sub: '夫婦と使用人の協働' },
  ];

  return (
    <DualSplitLayout
      jpLabel="日本"
      ukLabel="イギリス"
      paneClassName="px-5 py-8 sm:px-8 sm:py-10 lg:px-12"
      jpContent={
        <div className="w-full max-w-[560px] mx-auto space-y-4">
          <div className="space-y-1">
            <p className="text-xs font-semibold text-[#334E30] flex items-center gap-2">
              <span className="h-px w-5 bg-[#4A6B46]" aria-hidden="true" />
              <span>日本｜市場と家元の二層構造</span>
            </p>
            <h3 className="font-heading-jp jp-heading-wrap text-xl sm:text-2xl font-semibold text-[#2B211B]">
              {jp.type}
            </h3>
          </div>

          <div className="rounded-xl bg-white border border-[#C2D6BC] p-3 sm:p-4 shadow-xs">
            <svg viewBox="0 0 460 280" className="w-full h-auto block" role="img" aria-label="日本の重層構造図解">
              <rect x="44" y="26" width="372" height="86" rx="10" fill="#E6F0E3" stroke="#4A6B46" strokeWidth="2.2" />
              <text x="230" y="54" textAnchor="middle" fill="#334E30" fontSize="13" fontWeight="700">
                上層：家元制度（公認・正統性の囲い込み）
              </text>
              <text x="230" y="76" textAnchor="middle" fill="#2B211B" fontSize="10.5">
                相伝権の独占 ／ 箱書・極書 ／ 好み物
              </text>
              <text x="230" y="94" textAnchor="middle" fill="#4A3E36" fontSize="10">
                中間教授層と門弟の擬制家族的秩序を統括
              </text>

              {[120, 230, 340].map((x) => (
                <g key={x}>
                  <line x1={x} y1="112" x2={x} y2="168" stroke="#6E4B3A" strokeWidth="2.2" strokeDasharray="4 3" />
                  <polygon points={`${x - 5},120 ${x},112 ${x + 5},120`} fill="#6E4B3A" />
                  <polygon points={`${x - 5},160 ${x},168 ${x + 5},160`} fill="#6E4B3A" />
                </g>
              ))}
              <rect x="135" y="128" width="190" height="24" rx="12" fill="#FFFFFF" stroke="#8C624C" strokeWidth="1.2" />
              <text x="230" y="144" textAnchor="middle" fill="#6E4B3A" fontSize="10" fontWeight="600">
                先行する師承の系譜が媒介
              </text>

              <rect x="44" y="168" width="372" height="86" rx="10" fill="#F5F0E8" stroke="#8C624C" strokeWidth="2" />
              <text x="230" y="196" textAnchor="middle" fill="#6E4B3A" fontSize="13" fontWeight="700">
                下層：商業出版・道具市場
              </text>
              <text x="230" y="218" textAnchor="middle" fill="#2B211B" fontSize="10.5">
                名物記・価格表・茶書・女訓書の商業流通
              </text>
              <text x="230" y="236" textAnchor="middle" fill="#5E5148" fontSize="10">
                町人層・流派外女性へ知識が拡散する基盤
              </text>
            </svg>
          </div>

          <p className="text-sm leading-[1.85] text-[#4A3E36] rounded-lg bg-white border border-[#C2D6BC] p-4">
            {jp.historicalOrder}
          </p>
        </div>
      }
      ukContent={
        <div className="w-full max-w-[560px] mx-auto space-y-4">
          <div className="space-y-1">
            <p className="text-xs font-semibold text-[#14525B] flex items-center gap-2">
              <span className="h-px w-5 bg-[#1E6F7A]" aria-hidden="true" />
              <span>イギリス｜横断的な商業・言説ネットワーク</span>
            </p>
            <h3 className="font-heading-jp jp-heading-wrap text-xl sm:text-2xl font-semibold text-[#2B211B]">
              {uk.type}
            </h3>
          </div>

          <div className="rounded-xl bg-white border border-[#B2D8DC] p-3 sm:p-4 shadow-xs">
            <svg viewBox="0 0 460 280" className="w-full h-auto block" role="img" aria-label="イギリスの分散構造ネットワーク図解">
              {pentagonCoords.map((a, i) =>
                pentagonCoords.slice(i + 1).map((b, j) => (
                  <line
                    key={`${i}-${j}`}
                    x1={a.x}
                    y1={a.y}
                    x2={b.x}
                    y2={b.y}
                    stroke="#5FA8B0"
                    strokeOpacity="0.48"
                    strokeWidth="1.6"
                    strokeDasharray={Math.abs(i - (i + 1 + j)) === 1 ? undefined : '4 4'}
                  />
                )),
              )}

              <circle cx="230" cy="148" r="40" fill="#E2F2F4" stroke="#8C624C" strokeWidth="1.6" strokeDasharray="3 3" />
              <text x="230" y="144" textAnchor="middle" fill="#6E4B3A" fontSize="9.5" fontWeight="700">
                一元的公認組織
              </text>
              <text x="230" y="157" textAnchor="middle" fill="#6E4B3A" fontSize="9.5" fontWeight="700">
                の不在
              </text>

              {pentagonCoords.map((node, idx) => (
                <g key={idx}>
                  <rect x={node.x - 62} y={node.y - 24} width="124" height="48" rx="8" fill="#FFFFFF" stroke="#1E6F7A" strokeWidth="2" />
                  <text x={node.x} y={node.y - 4} textAnchor="middle" fill="#14525B" fontSize="10.5" fontWeight="700">
                    {node.short}
                  </text>
                  <text x={node.x} y={node.y + 12} textAnchor="middle" fill="#5E5148" fontSize="8.8">
                    {node.sub}
                  </text>
                </g>
              ))}
            </svg>
          </div>

          <p className="text-sm leading-[1.85] text-[#4A3E36] rounded-lg bg-white border border-[#B2D8DC] p-4">
            {uk.historicalOrder}
          </p>
        </div>
      }
      summaryContent={
        <ComparisonSummaryBox
          badge="構造の総括"
          headline="分岐を規定した二要因：「都市社会の編成原理」と「茶の受容順序」"
          commonTitle="比較史的意義"
          commonBody="18世紀の日本とイギリスは、ともに都市商業社会の成熟を背景に、茶を媒介として礼節（シヴィリティー／ポライトネス）と社会的信用を育む文化を形成しました。しかし、同一の社会的機能を担いながらも、規範を保証し流通させる媒介構造は対照的な形態をとりました。"
          jpTitle="日本｜先行する師承系譜と市場拡大が結合した「重層構造」"
          jpBody="16世紀以来の茶の湯の系譜が先行して存在したため、17世紀末以降の出版・道具市場の拡大は既存の師承関係を核とする家元制度と結合しました。株仲間・暖簾・大店「出入中」・幕府の徒党禁止という都市的枠組みの中で、非政治的かつ擬制家族的な媒介組織が文化を統括する「重層構造」が成立しました。"
          ukTitle="イギリス｜外来商品の市場流入から形成された「分散構造」"
          ukBody="イギリスにとって茶は17世紀半ば以降に流入した新奇な外来商品であり、先行する伝統的公認組織が存在しませんでした。その結果、定期刊行物・家具意匠書・談話画・開放的な小売市場・私宅パーラーの実践が横断的に連動し、一元的な権威を欠いたまま「ポライトネス」の規範を流通させる「分散構造」が形成されました。"
        />
      }
    />
  );
}
