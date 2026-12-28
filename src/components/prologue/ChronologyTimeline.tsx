import { NINETEENTH_CENTURY_SHIFT } from '../../data/exhibition';

interface ChronologyTimelineProps {
  isFlipped: boolean;
}

export function ChronologyTimeline({ isFlipped }: ChronologyTimelineProps) {
  const jpShift1906 = NINETEENTH_CENTURY_SHIFT.find(
    (item) => item.region === 'jp' && item.period.includes('1906'),
  );
  const ukShiftVictorian = NINETEENTH_CENTURY_SHIFT.find(
    (item) => item.region === 'uk' && item.period.includes('ヴィクトリア'),
  );

  return (
    <div className="bg-white text-[#2B211B] border-t border-[#DFD3C6] py-11 sm:py-14 px-4 sm:px-8">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-7">
          <h3 className="font-heading-jp jp-heading-wrap text-xl sm:text-2xl font-semibold text-[#2B211B] mb-2">
            比較軸における「時代ズレ」の検証
          </h3>
          <p className="text-sm text-[#4A3E36] max-w-2xl mx-auto leading-[1.8]">
            通説の対比は「16世紀日本の侘び茶理念」と「19世紀ヴィクトリア朝の紅茶消費」という異時点を並置しています。
            本展示では同時代の18世紀（1700–1780s）に時期を揃え、都市社会の実態を比較します。
          </p>
        </div>

        <div className="rounded-xl bg-[#FAF8F5] border border-[#DFD3C6] p-5 sm:p-7">
          {/* 点線アーチ（時代ズレ） */}
          <div className="hidden md:block mb-1" aria-hidden="true">
            <svg viewBox="0 0 1000 68" className="w-full h-[60px] overflow-visible">
              <defs>
                <marker id="arrow-m-l" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#8C624C" />
                </marker>
                <marker id="arrow-m-r" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#8C624C" />
                </marker>
              </defs>
              <path
                d="M 160 62 C 160 10, 840 10, 840 62"
                fill="none"
                stroke="#8C624C"
                strokeWidth="1.8"
                strokeDasharray="6 6"
                markerStart="url(#arrow-m-l)"
                markerEnd="url(#arrow-m-r)"
              />
              <rect x="348" y="6" width="304" height="24" rx="12" fill="#FFFFFF" stroke="#8C624C" strokeWidth="1" strokeDasharray="3 3" />
              <text x="500" y="22" textAnchor="middle" fill="#6E4B3A" fontSize="11.5" fontWeight="600">
                通説の対比は16世紀と19世紀の異時点比較
              </text>
            </svg>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch">
            <div className="rounded-lg border border-dashed border-[#A89B8F] bg-white p-4 sm:p-5 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-xs font-semibold text-[#5E5148]">16世紀後半</span>
                  <span className="text-[11px] px-2 py-0.5 rounded-full bg-[#F5F0E8] text-[#6E4B3A]">
                    日本・理念
                  </span>
                </div>
                <h4 className="font-heading-jp text-base font-semibold text-[#2B211B] mb-2">
                  侘び茶の理念形成
                </h4>
                <p className="text-sm leading-[1.75] text-[#4A3E36]">
                  簡素さと脱道具志向が説かれた時代。後世の「精神・清貧の日本茶」像の参照点となりました。
                </p>
              </div>
            </div>

            <div
              className={[
                'rounded-lg border-2 p-4 sm:p-5 flex flex-col justify-between transition-all duration-500',
                isFlipped
                  ? 'border-[#6E4B3A] bg-[#FFFDF9] shadow-[0_12px_28px_rgba(110,75,58,0.14)] md:-translate-y-1'
                  : 'border-[#8C624C] bg-white shadow-xs',
              ].join(' ')}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-xs font-bold text-[#6E4B3A]">1700–1780s</span>
                  <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-[#6E4B3A] text-white font-semibold">
                    本展示の比較軸
                  </span>
                </div>
                <h4 className="font-heading-jp text-base font-semibold text-[#2B211B] mb-2">
                  同時代の都市社会
                </h4>
                <ul className="text-sm leading-[1.75] text-[#2B211B] space-y-1.5">
                  <li className="flex gap-1.5">
                    <span className="text-[#4A6B46] shrink-0">●</span>
                    <span>
                      <strong className="text-[#334E30]">日本：</strong>商業出版・道具市場・家元制が展開した三都町人社会。
                    </span>
                  </li>
                  <li className="flex gap-1.5">
                    <span className="text-[#1E6F7A] shrink-0">●</span>
                    <span>
                      <strong className="text-[#14525B]">イギリス：</strong>ポライトネスと商業的信用を重んじた都市中流階層。
                    </span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="rounded-lg border border-dashed border-[#A89B8F] bg-white p-4 sm:p-5 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-xs font-semibold text-[#5E5148]">19世紀〜20世紀初頭</span>
                  <span className="text-[11px] px-2 py-0.5 rounded-full bg-[#F5F0E8] text-[#6E4B3A]">
                    近代の再定義
                  </span>
                </div>
                <h4 className="font-heading-uk text-lg font-semibold text-[#2B211B] mb-2">
                  ヴィクトリア朝・近代茶道
                </h4>
                <p className="text-sm leading-[1.75] text-[#4A3E36]">
                  {ukShiftVictorian ? `${ukShiftVictorian.title}` : 'アフタヌーンティーの定型化'}
                  および
                  {jpShift1906 ? `岡倉覚三『茶の本』（1906年）` : '『茶の本』'}
                  を経て、現代に通じる対比像が固定化しました。
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
