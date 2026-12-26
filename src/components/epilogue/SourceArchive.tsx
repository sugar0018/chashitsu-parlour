import { useMemo, useState } from 'react';
import { ExternalLink, RotateCcw, Search, X } from 'lucide-react';
import {
  ARCHIVE_SOURCES,
  type SourceKind,
  type SourceRegion,
  type ThemeTag,
  type VisualLicenseMode,
} from '../../data/sources';

const REGION_OPTIONS: readonly { value: 'all' | SourceRegion; label: string }[] = [
  { value: 'all', label: 'すべて' },
  { value: 'jp', label: '日本' },
  { value: 'uk', label: 'イギリス' },
  { value: 'comparative', label: '比較' },
];

const KIND_OPTIONS: readonly { value: 'all' | SourceKind; label: string }[] = [
  { value: 'all', label: 'すべて' },
  { value: 'primary_text', label: '一次文献' },
  { value: 'primary_visual', label: '一次図版' },
  { value: 'statistics', label: '統計' },
  { value: 'secondary', label: '二次文献' },
];

const TAG_OPTIONS: readonly { value: 'all' | ThemeTag; label: string }[] = [
  { value: 'all', label: 'すべて' },
  { value: 'space', label: '空間' },
  { value: 'devices', label: '装置' },
  { value: 'data', label: 'データ' },
  { value: 'people', label: '人間' },
  { value: 'urban', label: '都市社会' },
  { value: 'modern_shift', label: '近代の転換' },
];

const REGION_LABEL: Record<SourceRegion, string> = {
  jp: '日本',
  uk: 'イギリス',
  comparative: '比較',
};

const KIND_LABEL: Record<SourceKind, string> = {
  primary_text: '一次文献',
  primary_visual: '一次図版',
  statistics: '統計',
  secondary: '二次文献',
};

const TAG_LABEL: Record<ThemeTag, string> = {
  space: '空間',
  devices: '装置',
  data: 'データ',
  people: '人間',
  urban: '都市社会',
  modern_shift: '近代の転換',
};

const LICENSE_LABEL: Record<VisualLicenseMode, string> = {
  embed_pd_cc0: 'PD / CC0',
  svg_and_external_link: '図解＋公式リンク',
  text_only: '書誌情報',
};

export function SourceArchive() {
  const [region, setRegion] = useState<'all' | SourceRegion>('all');
  const [kind, setKind] = useState<'all' | SourceKind>('all');
  const [tag, setTag] = useState<'all' | ThemeTag>('all');
  const [query, setQuery] = useState('');

  const filteredSources = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ARCHIVE_SOURCES.filter((src) => {
      if (region !== 'all' && src.region !== region) return false;
      if (kind !== 'all' && src.kind !== kind) return false;
      if (tag !== 'all' && !src.tags.includes(tag)) return false;
      if (q) {
        const haystack = [src.author, src.title, src.year, src.publicationInfo, src.repositoryOrId ?? '']
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [region, kind, tag, query]);

  const hasActiveFilter = region !== 'all' || kind !== 'all' || tag !== 'all' || query.trim() !== '';

  const resetFilters = () => {
    setRegion('all');
    setKind('all');
    setTag('all');
    setQuery('');
  };

  return (
    <div className="bg-white text-[#2B211B] border-t border-[#DFD3C6] py-12 sm:py-14 px-4 sm:px-8">
      <div className="max-w-[1320px] mx-auto space-y-5">
        <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div className="space-y-1">
            <h3 className="font-heading-jp jp-heading-wrap text-2xl sm:text-3xl font-semibold text-[#2B211B]">
              史料・参考文献リスト
            </h3>
            <p className="text-xs sm:text-sm text-[#5E5148]">
              この展示で参考にした史料や本を、地域・種類・キーワードで探せます。
            </p>
          </div>
          <div className="flex items-center gap-2.5 shrink-0">
            <span className="px-3 py-1.5 rounded-full bg-[#F5F0E8] border border-[#DFD3C6] text-xs font-semibold text-[#6E4B3A] tabular-nums">
              該当 {filteredSources.length} / {ARCHIVE_SOURCES.length} 件
            </span>
            {hasActiveFilter && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#6E4B3A] text-white text-xs font-medium hover:bg-[#593B2D]"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>リセット</span>
              </button>
            )}
          </div>
        </header>

        <div className="rounded-xl bg-[#FAF8F5] border border-[#DFD3C6] p-4 sm:p-5 space-y-4">
          <div className="relative">
            <Search
              className="w-4 h-4 text-[#8C624C] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="著者名・書名・年号で検索（例：Hogarth, 不白, Weatherill）"
              aria-label="史料・参考文献をフリーワード検索"
              className="w-full pl-10 pr-10 py-2.5 rounded-lg bg-white border border-[#DFD3C6] text-sm text-[#2B211B] placeholder:text-[#8F8278] focus:border-[#6E4B3A] focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="検索語をクリア"
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-[#5E5148] hover:text-[#2B211B]"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 text-xs">
            <div className="space-y-1.5">
              <span className="block font-semibold text-[#6E4B3A]">地域</span>
              <div className="flex flex-wrap gap-1.5" role="group" aria-label="地域フィルタ">
                {REGION_OPTIONS.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setRegion(opt.value)}
                    aria-pressed={region === opt.value}
                    className={[
                      'px-2.5 py-1 rounded-full border font-medium transition-colors',
                      region === opt.value
                        ? 'bg-[#6E4B3A] text-white border-[#6E4B3A]'
                        : 'bg-white text-[#4A3E36] border-[#DFD3C6] hover:border-[#6E4B3A]',
                    ].join(' ')}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1.5">
              <span className="block font-semibold text-[#14525B]">種類</span>
              <div className="flex flex-wrap gap-1.5" role="group" aria-label="史料種別フィルタ">
                {KIND_OPTIONS.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setKind(opt.value)}
                    aria-pressed={kind === opt.value}
                    className={[
                      'px-2.5 py-1 rounded-full border font-medium transition-colors',
                      kind === opt.value
                        ? 'bg-[#1E6F7A] text-white border-[#1E6F7A]'
                        : 'bg-white text-[#4A3E36] border-[#B2D8DC] hover:bg-[#E2F2F4]',
                    ].join(' ')}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1.5">
              <span className="block font-semibold text-[#334E30]">テーマ</span>
              <div className="flex flex-wrap gap-1.5" role="group" aria-label="テーマタグフィルタ">
                {TAG_OPTIONS.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setTag(opt.value)}
                    aria-pressed={tag === opt.value}
                    className={[
                      'px-2.5 py-1 rounded-full border font-medium transition-colors',
                      tag === opt.value
                        ? 'bg-[#4A6B46] text-white border-[#4A6B46]'
                        : 'bg-white text-[#4A3E36] border-[#C2D6BC] hover:bg-[#E6F0E3]',
                    ].join(' ')}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {filteredSources.length === 0 ? (
          <div className="rounded-xl bg-[#FAF8F5] border border-dashed border-[#DFD3C6] p-10 text-center space-y-3">
            <p className="text-sm font-medium text-[#2B211B]">条件に合う史料は見つかりませんでした。</p>
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#6E4B3A] text-white text-xs font-medium hover:bg-[#593B2D]"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>すべて表示する</span>
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {filteredSources.map((src) => {
              const regionBadge =
                src.region === 'jp'
                  ? 'bg-[#4A6B46] text-white'
                  : src.region === 'uk'
                    ? 'bg-[#1E6F7A] text-white'
                    : 'bg-[#6E4B3A] text-white';

              return (
                <article
                  key={src.id}
                  className="rounded-xl bg-white border border-[#DFD3C6] p-4 shadow-xs flex flex-col justify-between gap-2.5"
                >
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-1.5 text-[10px] font-semibold">
                      <span className={`px-2 py-0.5 rounded-full ${regionBadge}`}>
                        {REGION_LABEL[src.region]}
                      </span>
                      <span className="px-2 py-0.5 rounded-full bg-[#F5F0E8] text-[#6E4B3A]">
                        {KIND_LABEL[src.kind]}
                      </span>
                      <span className="px-2 py-0.5 rounded-full border border-[#DFD3C6] text-[#5E5148]">
                        {LICENSE_LABEL[src.licenseMode]}
                      </span>
                      <span className="ml-auto text-[#5E5148] font-medium">{src.year}</span>
                    </div>

                    <h4 className="font-heading-jp text-sm sm:text-[15px] font-semibold text-[#2B211B] leading-snug">
                      {src.url ? (
                        <a
                          href={src.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-start gap-1.5 hover:text-[#1E6F7A] hover:underline underline-offset-2"
                        >
                          <span>{src.title}</span>
                          <ExternalLink className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[#1E6F7A]" aria-hidden="true" />
                        </a>
                      ) : (
                        src.title
                      )}
                    </h4>

                    <p className="text-xs text-[#4A3E36] font-medium">{src.author}</p>
                    <p className="text-[11px] leading-relaxed text-[#5E5148]">{src.publicationInfo}</p>
                    {src.repositoryOrId && (
                      <p className="text-[10px] text-[#6E4B3A] bg-[#F5F0E8] rounded px-2 py-0.5 inline-block">
                        {src.repositoryOrId}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-1 pt-2 border-t border-[#F0EAE2]">
                    {src.tags.map((t) => (
                      <span key={t} className="px-1.5 py-0.5 rounded text-[10px] bg-[#FAF8F5] text-[#5E5148]">
                        #{TAG_LABEL[t]}
                      </span>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
