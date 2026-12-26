import { useState, type ReactNode } from 'react';

type MobileTab = 'jp' | 'uk';

interface DualSplitLayoutProps {
  id?: string;
  jpContent: ReactNode;
  ukContent: ReactNode;
  summaryContent?: ReactNode;
  jpLabel?: string;
  ukLabel?: string;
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
  className = '',
  paneClassName = '',
}: DualSplitLayoutProps) {
  const [activeTab, setActiveTab] = useState<MobileTab>('jp');

  const tabs: { key: MobileTab; label: string }[] = [
    { key: 'jp', label: jpLabel },
    { key: 'uk', label: ukLabel },
  ];

  return (
    <div id={id} className={`w-full ${className}`}>
      {/* モバイル sticky タブの有効範囲を「日英個別セクションの領域内」のみに厳密限定 */}
      <div className="w-full relative">
        <div
          className="lg:hidden sticky z-30 bg-white/95 backdrop-blur-sm border-b border-[#DFD3C6] px-3 py-1.5"
          style={{ top: 'var(--progress-bar-height)' }}
        >
          <div
            role="tablist"
            aria-label="日英比較の切替"
            className="grid grid-cols-2 gap-1.5 max-w-[440px] mx-auto"
          >
            {tabs.map((tab) => {
              const isSelected = activeTab === tab.key;
              const activeClass =
                tab.key === 'jp'
                  ? 'bg-[#4A6B46] text-white border-[#4A6B46]'
                  : 'bg-[#1E6F7A] text-white border-[#1E6F7A]';
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveTab(tab.key)}
                  className={[
                    'py-1 px-3 rounded-full text-[11.5px] font-medium border transition-colors whitespace-nowrap',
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
      </div>

      {/* 比較まとめ：sticky 親コンテナの外側に配置し、到達時はタブが自然に外れる */}
      {summaryContent && <div className="block w-full">{summaryContent}</div>}
    </div>
  );
}
