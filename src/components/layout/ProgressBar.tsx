import { useEffect, useRef, useState } from 'react';
import { EXHIBITION_SECTIONS, type SectionId } from './sections';

export function ProgressBar() {
  const [activeId, setActiveId] = useState<SectionId>('prologue');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showRightFade, setShowRightFade] = useState(false);
  const navRef = useRef<HTMLElement | null>(null);
  const itemRefs = useRef<Partial<Record<SectionId, HTMLAnchorElement | null>>>({});

  useEffect(() => {
    const updateActiveAndProgress = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setScrollProgress(0);
      } else {
        setScrollProgress(Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)));
      }

      if (docHeight > 0 && scrollTop >= docHeight - 24) {
        setActiveId('epilogue');
        return;
      }

      const headerHeight =
        parseFloat(
          getComputedStyle(document.documentElement).getPropertyValue('--progress-bar-height'),
        ) || 64;
      const thresholdY = headerHeight + Math.min(160, window.innerHeight * 0.22);

      let current: SectionId = EXHIBITION_SECTIONS[0].id;
      for (const section of EXHIBITION_SECTIONS) {
        const el = document.getElementById(section.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= thresholdY) {
          current = section.id;
        }
      }
      setActiveId(current);
    };

    updateActiveAndProgress();
    window.addEventListener('scroll', updateActiveAndProgress, { passive: true });
    window.addEventListener('resize', updateActiveAndProgress);

    return () => {
      window.removeEventListener('scroll', updateActiveAndProgress);
      window.removeEventListener('resize', updateActiveAndProgress);
    };
  }, []);

  // ナビゲーションの横スクロール余地を検知して右端フェードを制御
  useEffect(() => {
    const navEl = navRef.current;
    if (!navEl) return;

    const updateFade = () => {
      setShowRightFade(navEl.scrollLeft + navEl.clientWidth < navEl.scrollWidth - 4);
    };

    updateFade();
    navEl.addEventListener('scroll', updateFade, { passive: true });
    window.addEventListener('resize', updateFade);
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(updateFade) : null;
    ro?.observe(navEl);

    return () => {
      navEl.removeEventListener('scroll', updateFade);
      window.removeEventListener('resize', updateFade);
      ro?.disconnect();
    };
  }, []);

  useEffect(() => {
    const navEl = navRef.current;
    const activeEl = itemRefs.current[activeId];
    if (!navEl || !activeEl) return;
    if (navEl.scrollWidth <= navEl.clientWidth) return;

    const navRect = navEl.getBoundingClientRect();
    const activeRect = activeEl.getBoundingClientRect();
    const delta =
      activeRect.left - navRect.left - navEl.clientWidth / 2 + activeRect.width / 2;
    navEl.scrollTo({ left: Math.max(0, navEl.scrollLeft + delta), behavior: 'smooth' });
  }, [activeId]);

  const currentSection =
    EXHIBITION_SECTIONS.find((section) => section.id === activeId) ?? EXHIBITION_SECTIONS[0];

  const handleNavClick = (event: React.MouseEvent<HTMLAnchorElement>, id: SectionId) => {
    event.preventDefault();
    const el = document.getElementById(id);
    if (!el) return;
    setActiveId(id);
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    window.history.replaceState(null, '', `#${id}`);
  };

  return (
    <header
      className="fixed top-0 inset-x-0 z-50 bg-white/95 backdrop-blur-md text-[#2B211B] border-b border-[#DFD3C6]"
      style={{ height: 'var(--progress-bar-height)' }}
      aria-label="展示ナビゲーション"
    >
      <div className="h-full max-w-[1600px] mx-auto px-3 sm:px-6 flex flex-col justify-center gap-0.5 sm:gap-1">
        <div className="flex items-center justify-between gap-2.5 sm:gap-3">
          <a
            href="#prologue"
            onClick={(e) => handleNavClick(e, 'prologue')}
            className="shrink-0 flex items-baseline gap-2 group"
          >
            <span className="font-heading-uk text-[15px] sm:text-lg font-semibold tracking-wide text-[#2B211B] group-hover:text-[#6E4B3A] whitespace-nowrap">
              Chashitsu &amp; Parlour
            </span>
            <span className="hidden xl:inline text-[11px] text-[#5E5148] tracking-wider">
              光と影の18世紀喫茶空間
            </span>
          </a>

          <div className="relative flex-1 min-w-0 flex justify-end">
            <nav
              ref={navRef}
              aria-label="展示セクション"
              className="flex items-center gap-1 sm:gap-1.5 overflow-x-auto no-scrollbar py-0.5 sm:py-1 pr-6 sm:pr-7 lg:pr-0 min-w-0"
            >
              {EXHIBITION_SECTIONS.map((section, idx) => {
                const isActive = section.id === activeId;
                return (
                  <div key={section.id} className="flex items-center shrink-0">
                    <a
                      ref={(node) => {
                        itemRefs.current[section.id] = node;
                      }}
                      href={`#${section.id}`}
                      onClick={(e) => handleNavClick(e, section.id)}
                      aria-current={isActive ? 'location' : undefined}
                      className={[
                        'px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full text-[11px] sm:text-xs font-medium transition-colors whitespace-nowrap',
                        isActive
                          ? 'bg-[#6E4B3A] text-white shadow-xs'
                          : 'text-[#5E5148] hover:text-[#2B211B] hover:bg-[#F5F0E8]',
                      ].join(' ')}
                    >
                      {section.shortLabel}
                    </a>
                    {idx < EXHIBITION_SECTIONS.length - 1 && (
                      <span
                        className="hidden md:inline-block mx-0.5 text-[#8C624C]/55 text-[10px] select-none"
                        aria-hidden="true"
                      >
                        →
                      </span>
                    )}
                  </div>
                );
              })}
            </nav>

            {showRightFade && (
              <div
                className="pointer-events-none absolute right-0 top-0 bottom-0 w-9 bg-gradient-to-l from-white via-white/90 to-transparent"
                aria-hidden="true"
              />
            )}
          </div>
        </div>

        <div className="flex items-center justify-between gap-2 text-[10.5px] sm:text-[11px] leading-tight min-w-0">
          <p className="truncate text-[#5E5148]">
            <span className="text-[#6E4B3A] font-semibold mr-1.5">{currentSection.shortLabel}</span>
            <span className="text-[#2B211B]">{currentSection.contrastKeyword}</span>
          </p>
          <span className="hidden sm:inline shrink-0 text-[10px] tracking-wider uppercase text-[#8C624C] font-medium tabular-nums">
            {Math.round(scrollProgress)}% viewed
          </span>
        </div>
      </div>

      {/* 下縁ライン（左：抹茶 / 右：F&M青）＆進捗バー */}
      <div className="absolute bottom-0 inset-x-0 h-[2px] flex pointer-events-none">
        <div className="w-1/2 h-full bg-[#4A6B46]/25" />
        <div className="w-1/2 h-full bg-[#5FA8B0]/35" />
      </div>
      <div
        className="absolute bottom-0 left-0 h-[2.5px] transition-[width] duration-150 pointer-events-none"
        style={{
          width: `${scrollProgress}%`,
          background: 'linear-gradient(90deg, #4A6B46 0%, #6E4B3A 50%, #5FA8B0 100%)',
        }}
        aria-hidden="true"
      />
    </header>
  );
}
