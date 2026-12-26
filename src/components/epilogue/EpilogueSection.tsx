import { ActSectionHeader } from '../layout/ActSectionHeader';
import { ScopeNote } from '../layout/ScopeNote';
import { ARCHIVE_SOURCES } from '../../data/sources';
import { StructureDiagram } from './StructureDiagram';
import { NineteenthCenturyShift } from './NineteenthCenturyShift';
import { SourceArchive } from './SourceArchive';

export function EpilogueSection() {
  return (
    <section
      id="epilogue"
      className="exhibition-section w-full bg-white"
      aria-labelledby="epilogue-heading"
    >
      <ActSectionHeader
        headingId="epilogue-heading"
        chapterCode="EPILOGUE"
        badge="Epilogue｜まとめと史料"
        title={
          <>
            <span className="inline-block">2つの広がり方・</span>
            <span className="inline-block">19世紀の変化・</span>
            <span className="inline-block">史料リスト</span>
          </>
        }
        lead="最後に、日本とイギリスで文化の広がり方が違った理由を整理し、冒頭のイメージが19世紀にどう作られたかを見ていきます。"
        scopeNote={
          <ScopeNote
            jpScope="18世紀のまとめと、明治期・1906年『茶の本』までの変化。"
            ukScope="18世紀のまとめと、1833年以降〜ヴィクトリア朝の変化。"
            sourceCaveat={`全${ARCHIVE_SOURCES.length}件の史料・文献を下のアーカイブで検索できます。`}
          />
        }
      />

      <StructureDiagram />
      <NineteenthCenturyShift />
      <SourceArchive />
    </section>
  );
}
