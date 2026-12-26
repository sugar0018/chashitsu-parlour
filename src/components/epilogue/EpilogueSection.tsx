import { ScopeNote } from '../layout/ScopeNote';
import { ARCHIVE_SOURCES } from '../../data/sources';
import { StructureDiagram } from './StructureDiagram';
import { NineteenthCenturyShift } from './NineteenthCenturyShift';
import { SourceArchive } from './SourceArchive';

export function EpilogueSection() {
  return (
    <section
      id="epilogue"
      className="exhibition-section w-full border-t border-[#DFD3C6] bg-white"
      aria-labelledby="epilogue-heading"
    >
      <div className="bg-white px-4 sm:px-8 py-9 sm:py-11 border-b border-[#DFD3C6]">
        <div className="max-w-[1320px] mx-auto space-y-3">
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#6E4B3A] text-white text-[11px] font-semibold">
            Epilogue｜まとめと史料
          </span>
          <h2
            id="epilogue-heading"
            className="font-heading-jp text-2xl sm:text-3xl font-semibold text-[#2B211B] leading-tight"
          >
            2つの広がり方・19世紀の変化・史料リスト
          </h2>
          <p className="text-sm leading-[1.8] text-[#4A3E36] max-w-2xl">
            最後に、日本とイギリスで文化の広がり方が違った理由を整理し、冒頭のイメージが19世紀にどう作られたかを見ていきます。
          </p>
          <div className="max-w-2xl pt-1">
            <ScopeNote
              jpScope="18世紀のまとめと、明治期・1906年『茶の本』までの変化。"
              ukScope="18世紀のまとめと、1833年以降〜ヴィクトリア朝の変化。"
              sourceCaveat={`全${ARCHIVE_SOURCES.length}件の史料・文献を下のアーカイブで検索できます。`}
            />
          </div>
        </div>
      </div>

      <StructureDiagram />
      <NineteenthCenturyShift />
      <SourceArchive />
    </section>
  );
}
