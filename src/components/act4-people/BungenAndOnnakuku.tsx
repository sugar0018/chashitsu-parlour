import { PRIMARY_QUOTES } from '../../data/exhibition';
import { ARCHIVE_SOURCES } from '../../data/sources';
import { PrimaryQuoteCard } from '../common/PrimaryQuoteCard';
import { ExternalSourceCard } from '../common/ExternalSourceCard';

export function BungenAndOnnakuku() {
  const onnakukuQuote = PRIMARY_QUOTES.find((q) => q.id === 'onnakuku-tea');
  const onnakukuSource = ARCHIVE_SOURCES.find((s) => s.id === 'jp-onna-kuku');

  return (
    <div className="space-y-4 pt-6 border-t border-[#C2D6BC]">
      <div className="space-y-1">
        <p className="text-xs font-semibold text-[#334E30] flex items-center gap-2">
          <span className="h-px w-5 bg-[#4A6B46]" aria-hidden="true" />
          <span>日本｜商家倫理と流派外の女性学習</span>
        </p>
        <h3 className="font-heading-jp jp-heading-wrap text-lg sm:text-xl font-semibold text-[#2B211B]">
          豪商の「分限」ライフサイクルと商業女訓書
        </h3>
      </div>

      <div className="rounded-xl bg-white border border-[#C2D6BC] p-4 sm:p-5 space-y-3 shadow-xs">
        <p className="text-xs font-semibold text-[#6E4B3A]">
          三井家・鴻池家に見る家業と茶の湯の時期区分（熊倉ほか 2014／吉田伸之 2002 参照）
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto_1fr] gap-2.5 items-stretch text-sm">
          <div className="rounded-lg bg-[#F5F0E8] border border-[#DFD3C6] p-3.5 space-y-1">
            <span className="inline-block text-xs font-bold text-[#6E4B3A]">現役期</span>
            <p className="font-semibold text-[#2B211B]">分限の厳守と家業優先</p>
            <p className="text-xs leading-[1.75] text-[#4A3E36]">
              暖簾の信用を維持するため、家訓によって過度な茶道具購入や遊興への傾倒を戒めていました。
            </p>
          </div>
          <div className="flex items-center justify-center text-[#4A6B46] font-bold text-sm" aria-hidden="true">
            <span className="sm:hidden">↓</span>
            <span className="hidden sm:inline">→</span>
          </div>
          <div className="rounded-lg bg-[#F4F8F2] border border-[#C2D6BC] p-3.5 space-y-1">
            <span className="inline-block text-xs font-bold text-[#334E30]">隠居後</span>
            <p className="font-semibold text-[#2B211B]">茶の湯による交際と格式維持</p>
            <p className="text-xs leading-[1.75] text-[#4A3E36]">
              家督を譲った後に茶の湯を本格化させ、同輩との交際や家の文化的権威を次世代へ継承しました。
            </p>
          </div>
        </div>
      </div>

      {onnakukuQuote && <PrimaryQuoteCard quote={onnakukuQuote} theme="jp" />}

      {onnakukuSource?.url && (
        <ExternalSourceCard
          theme="jp"
          licenseLabel="PD / 国書DB"
          repositoryOrId={onnakukuSource.repositoryOrId}
          title={onnakukuSource.title}
          subtitle={onnakukuSource.publicationInfo}
          url={onnakukuSource.url}
        />
      )}
    </div>
  );
}
