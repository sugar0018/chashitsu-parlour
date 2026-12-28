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
        badge="Epilogue｜総括と史料"
        title={
          <>
            <span className="inline-block">重層構造 vs 分散構造・</span>
            <span className="inline-block">19世紀の転換・</span>
            <span className="inline-block">史料アーカイブ</span>
          </>
        }
        lead="4つの検証から導かれる日英の媒介構造の差異を総括し、Prologueで問い直した二項対立が19世紀以降にいかにして形成されたかを整理したうえで、全出典を一覧で参照できます。"
        scopeNote={
          <ScopeNote
            jpScope="18世紀三都の総括および明治期女子教育再編〜1906年『茶の本』刊行までの変容。"
            ukScope="18世紀中葉の総括および1833年東インド会社対中貿易独占廃止〜ヴィクトリア朝アフタヌーンティーの定型化。"
            sourceCaveat={`一次史料・図版・統計・二次文献の全${ARCHIVE_SOURCES.length}件を地域・種別・テーマ・キーワードで横断検索できます。`}
          />
        }
      />

      <StructureDiagram />
      <NineteenthCenturyShift />
      <SourceArchive />
    </section>
  );
}
