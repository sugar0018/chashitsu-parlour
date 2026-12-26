import { useState, type ReactNode } from 'react';

type MobileTab = 'jp' | 'uk' | 'summary';

interface DualSplitLayoutProps {
  id?: string;
  jpContent: ReactNode;
  ukContent: ReactNode;
  summaryContent?: ReactNode;
  jpLabel?: string;
  ukLabel?: string;
  summaryLabel?: string;
  className?: string;
  paneClassName?: string;
}

export function DualSplitLayout({
  id,
  jpContent,
  ukContent,
  summaryContent,
  jpLabel = '日本',
  ukLabel = 'イギリス',
  summaryLabel = '比較まとめ',
  className = '',
  paneClassName = '',
}: DualSplitLayoutProps) {
  const [activeTab, setActiveTab] = useState<MobileTab>('jp');

  const tabs: { key: MobileTab; label: string }[] = [
    { key: 'jp', label: jpLabel },
    { key: 'uk', label: ukLabel },
    ...(summaryContent ? [{ key: 'summary' as const, label: summaryLabel }] : []),
  ];

  return (
    <div id={id} className={`w-full ${className}`}>
      {/* モバイル用スティッキー切替タブ (< 1024px) */}
      <div
        className="lg:hidden sticky z-30 bg-white/95 backdrop-blur-sm border-b border-[#DFD3C6] px-3 py-2"
        style={{ top: 'var(--progress-bar-height)' }}
      >
        <div
          role="tablist"
          aria-label="比較ペイン切替"
          className={`grid gap-1.5 ${summaryContent ? 'grid-cols-3' : 'grid-cols-2'}`}
        >
          {tabs.map((tab) => {
            const isSelected = activeTab === tab.key;
            const activeClass =
              tab.key === 'jp'
                ? 'bg-[#4A6B46] text-white border-[#4A6B46]'
                : tab.key === 'uk'
                  ? 'bg-[#1E6F7A] text-white border-[#1E6F7A]'
                  : 'bg-[#6E4B3A] text-white border-[#6E4B3A]';
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveTab(tab.key)}
                className={[
                  'py-1.5 px-2 rounded-full text-xs font-medium border transition-colors whitespace-nowrap',
                  isSelected
                    ? activeClass
                    : 'bg-[#FAF8F5] text-[#5E5148] border-[#DFD3C6] hover:text-[#2B211B]',
                ].join(' ')}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* デスクトップ左右50:50分割 / モバイル選択タブ表示 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 w-full relative">
        <div
          role="tabpanel"
          className={[
            'theme-jp relative min-w-0',
            paneClassName,
            activeTab === 'jp' ? 'block' : 'hidden lg:block',
          ].join(' ')}
        >
          {jpContent}
        </div>

        <div
          role="tabpanel"
          className={[
            'theme-uk relative min-w-0 lg:border-l lg:border-[#DFD3C6]',
            paneClassName,
            activeTab === 'uk' ? 'block' : 'hidden lg:block',
          ].join(' ')}
        >
          {ukContent}
        </div>
      </div>

      {/* 比較ポイント帯（任意） */}
      {summaryContent && (
        <div
          role="tabpanel"
          className={[
            'w-full bg-[#F5F0E8] text-[#2B211B] border-t border-[#DFD3C6]',
            activeTab === 'summary' ? 'block' : 'hidden lg:block',
          ].join(' ')}
        >
          {summaryContent}
        </div>
      )}
    </div>
  );
}
