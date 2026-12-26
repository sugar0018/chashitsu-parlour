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
          <span>日本｜商家と女性</span>
        </p>
        <h3 className="font-heading-jp jp-heading-wrap text-lg sm:text-xl font-semibold text-[#2B211B]">
          豪商の「分限」と市販の作法書
        </h3>
      </div>

      <div className="rounded-xl bg-white border border-[#C2D6BC] p-4 space-y-3 shadow-xs">
        <p className="text-xs font-semibold text-[#6E4B3A]">
          三井家・鴻池家のライフサイクル
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto_1fr] gap-2.5 items-stretch text-xs">
          <div className="rounded-lg bg-[#F5F0E8] border border-[#DFD3C6] p-3 space-y-1">
            <span className="inline-block text-[10px] font-bold text-[#6E4B3A]">現役のころ</span>
            <p className="font-semibold text-[#2B211B]">分限を守り、商売を優先</p>
            <p className="text-[11px] leading-relaxed text-[#5E5148]">
              お店の信用（暖簾）を守るため、道具の買いすぎを家訓で控えていました。
            </p>
          </div>
          <div className="flex items-center justify-center text-[#4A6B46] font-bold text-sm" aria-hidden="true">
            <span className="sm:hidden">↓</span>
            <span className="hidden sm:inline">→</span>
          </div>
          <div className="rounded-lg bg-[#F4F8F2] border border-[#C2D6BC] p-3 space-y-1">
            <span className="inline-block text-[10px] font-bold text-[#334E30]">隠居したあと</span>
            <p className="font-semibold text-[#2B211B]">茶の湯で交流と格式づくり</p>
            <p className="text-[11px] leading-relaxed text-[#4A3E36]">
              跡を譲ってから茶の湯を楽しみ、家の文化や人脈を次世代につなぎました。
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
