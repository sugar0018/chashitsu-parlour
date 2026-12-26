import { useMemo, useState } from 'react';
import {
  CartesianGrid,
  Line,
  LineChart,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { Eye, EyeOff, Flag } from 'lucide-react';
import {
  OWNERSHIP_TREND_DATA,
  TEA_TRADE_MILESTONES,
  type HistoricalMilestone,
  type OwnershipTrendPoint,
} from '../../data/weatherillStats';

type SeriesKey = Exclude<keyof OwnershipTrendPoint, 'year'>;
type PresetId = 'hot-drinks' | 'main-items' | 'wealthy-items';

interface SeriesConfig {
  key: SeriesKey;
  label: string;
  color: string;
  strokeDasharray?: string;
}

const SERIES_CONFIGS: readonly SeriesConfig[] = [
  {
    key: 'wealthyMerchantHotDrinks',
    label: '富裕ロンドン商人：茶器',
    color: '#6E4B3A',
  },
  {
    key: 'londonHotDrinks',
    label: 'ロンドン地域：茶器',
    color: '#1E6F7A',
  },
  {
    key: 'mainHotDrinks',
    label: 'イングランド全体：茶器',
    color: '#4A6B46',
  },
  {
    key: 'mainChina',
    label: 'イングランド全体：磁器',
    color: '#8C624C',
    strokeDasharray: '6 4',
  },
  {
    key: 'mainMirror',
    label: 'イングランド全体：鏡',
    color: '#5FA8B0',
    strokeDasharray: '3 3',
  },
  {
    key: 'mainWindowCurtains',
    label: 'イングランド全体：窓カーテン',
    color: '#7E9E77',
    strokeDasharray: '8 3 2 3',
  },
  {
    key: 'wealthyMerchantChina',
    label: '富裕ロンドン商人：磁器',
    color: '#A37B59',
    strokeDasharray: '6 4',
  },
  {
    key: 'wealthyMerchantMirror',
    label: '富裕ロンドン商人：鏡',
    color: '#5FA8B0',
    strokeDasharray: '3 3',
  },
] as const;

const PRESETS: readonly {
  id: PresetId;
  label: string;
  description: string;
  keys: readonly SeriesKey[];
}[] = [
  {
    id: 'hot-drinks',
    label: '茶器3つの比較',
    description: 'イングランド全体・ロンドン地域・富裕商人で、茶器の普及スピードを比べます。',
    keys: ['wealthyMerchantHotDrinks', 'londonHotDrinks', 'mainHotDrinks'],
  },
  {
    id: 'main-items',
    label: 'イングランド全体・4品目',
    description: 'イングランド8地域の全体データ（2,902件）で、鏡やカーテンなど他の品目と比べます。',
    keys: ['mainHotDrinks', 'mainChina', 'mainMirror', 'mainWindowCurtains'],
  },
  {
    id: 'wealthy-items',
    label: '富裕商人・3品目',
    description: '富裕ロンドン商人（300件）で、鏡・磁器・茶器の変化を見ます。',
    keys: ['wealthyMerchantHotDrinks', 'wealthyMerchantChina', 'wealthyMerchantMirror'],
  },
] as const;

interface CustomTooltipProps {
  active?: boolean;
  label?: string | number;
  payload?: { dataKey?: string | number; name?: string; value?: number; color?: string }[];
}

function TrendTooltip({ active, label, payload }: CustomTooltipProps) {
  if (!active || !payload || payload.length === 0) return null;

  return (
    <div className="rounded-lg bg-white text-[#2B211B] border border-[#DFD3C6] shadow-lg px-3.5 py-2.5 text-xs max-w-[260px]">
      <p className="font-heading-uk text-sm font-bold text-[#6E4B3A] pb-1.5 mb-1.5 border-b border-[#EFE8DF]">
        {label}年
      </p>
      <ul className="space-y-1">
        {payload.map((entry) => {
          const config = SERIES_CONFIGS.find((s) => s.key === entry.dataKey);
          return (
            <li key={String(entry.dataKey)} className="flex items-center justify-between gap-4">
              <span className="flex items-center gap-1.5 min-w-0">
                <span
                  className="w-2.5 h-2.5 rounded-full shrink-0"
                  style={{ backgroundColor: config?.color ?? entry.color ?? '#6E4B3A' }}
                  aria-hidden="true"
                />
                <span className="truncate text-[#4A3E36]">{config?.label ?? entry.name}</span>
              </span>
              <span className="font-bold text-[#2B211B] shrink-0 tabular-nums">
                {entry.value}%
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export function OwnershipTrendChart() {
  const [activePreset, setActivePreset] = useState<PresetId>('hot-drinks');
  const [enabledKeys, setEnabledKeys] = useState<SeriesKey[]>([
    'wealthyMerchantHotDrinks',
    'londonHotDrinks',
    'mainHotDrinks',
  ]);
  const [showMilestones, setShowMilestones] = useState(true);
  const [selectedMilestoneYear, setSelectedMilestoneYear] = useState<number | null>(1723);
  const [hoveredMilestoneYear, setHoveredMilestoneYear] = useState<number | null>(null);

  const activeMilestoneYear = hoveredMilestoneYear ?? selectedMilestoneYear;
  const presetMeta = PRESETS.find((p) => p.id === activePreset) ?? PRESETS[0];

  const handleSelectPreset = (presetId: PresetId) => {
    const preset = PRESETS.find((p) => p.id === presetId);
    if (!preset) return;
    setActivePreset(presetId);
    setEnabledKeys([...preset.keys]);
  };

  const handleToggleSeries = (key: SeriesKey) => {
    setEnabledKeys((prev) => {
      if (prev.includes(key)) {
        if (prev.length === 1) return prev;
        return prev.filter((k) => k !== key);
      }
      return [...prev, key];
    });
  };

  const visibleSeriesConfigs = useMemo(
    () => SERIES_CONFIGS.filter((cfg) => presetMeta.keys.includes(cfg.key)),
    [presetMeta.keys],
  );

  const selectedMilestone: HistoricalMilestone | undefined = useMemo(
    () => TEA_TRADE_MILESTONES.find((m) => m.year === activeMilestoneYear),
    [activeMilestoneYear],
  );

  return (
    <div className="rounded-xl bg-white border border-[#DFD3C6] shadow-xs overflow-hidden">
      <div className="px-5 sm:px-7 pt-5 pb-4 border-b border-[#EFE8DF]">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-3">
          <div>
            <h3 className="font-heading-jp jp-heading-wrap text-lg sm:text-xl font-semibold text-[#2B211B]">
              1. 茶器と暮らしの道具の広まり（1675–1725年）
            </h3>
            <p className="text-xs sm:text-[13px] text-[#5E5148] mt-1">{presetMeta.description}</p>
          </div>

          <button
            type="button"
            onClick={() => setShowMilestones((prev) => !prev)}
            aria-pressed={showMilestones}
            className={[
              'shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-medium border transition-colors self-start lg:self-auto',
              showMilestones
                ? 'bg-[#F5F0E8] text-[#6E4B3A] border-[#8C624C]'
                : 'bg-white text-[#5E5148] border-[#DFD3C6]',
            ].join(' ')}
          >
            <Flag className="w-3.5 h-3.5" aria-hidden="true" />
            <span>できごと：{showMilestones ? '表示中' : '非表示'}</span>
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2 mt-4">
          {PRESETS.map((preset) => {
            const isSelected = preset.id === activePreset;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => handleSelectPreset(preset.id)}
                aria-pressed={isSelected}
                className={[
                  'px-3.5 py-1.5 rounded-full text-xs font-medium border transition-colors',
                  isSelected
                    ? 'bg-[#6E4B3A] text-white border-[#6E4B3A]'
                    : 'bg-[#FAF8F5] text-[#4A3E36] border-[#DFD3C6] hover:bg-[#F5F0E8]',
                ].join(' ')}
              >
                {preset.label}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2 mt-3" aria-label="表示する線の切替">
          {visibleSeriesConfigs.map((cfg) => {
            const active = enabledKeys.includes(cfg.key);
            return (
              <button
                key={cfg.key}
                type="button"
                onClick={() => handleToggleSeries(cfg.key)}
                aria-pressed={active}
                className={[
                  'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium border transition-all',
                  active
                    ? 'bg-white text-[#2B211B] border-[#C8B6A4]'
                    : 'bg-[#FAF8F5] text-[#8F8278] border-[#ECE4DA] opacity-65 hover:opacity-100',
                ].join(' ')}
              >
                <span
                  className="w-2.5 h-2.5 rounded-full shrink-0"
                  style={{ backgroundColor: cfg.color, opacity: active ? 1 : 0.45 }}
                  aria-hidden="true"
                />
                <span>{cfg.label}</span>
                {active ? (
                  <Eye className="w-3 h-3 text-[#5E5148]" aria-hidden="true" />
                ) : (
                  <EyeOff className="w-3 h-3 text-[#8F8278]" aria-hidden="true" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      <div className="px-2 sm:px-6 pt-5 pb-2">
        <div className="w-full h-[320px] sm:h-[370px]">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={OWNERSHIP_TREND_DATA} margin={{ top: 44, right: 24, left: 0, bottom: 10 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#EAE2D8" />
              <XAxis
                dataKey="year"
                type="number"
                domain={[1673, 1727]}
                ticks={[1675, 1685, 1695, 1705, 1715, 1725]}
                tick={{ fill: '#4A3E36', fontSize: 12 }}
                stroke="#B5A495"
                tickFormatter={(value: number) => `${value}`}
              />
              <YAxis
                domain={[0, 100]}
                ticks={[0, 20, 40, 60, 80, 100]}
                tick={{ fill: '#4A3E36', fontSize: 12 }}
                stroke="#B5A495"
                unit="%"
                width={48}
              />
              <Tooltip content={<TrendTooltip />} />

              {showMilestones &&
                TEA_TRADE_MILESTONES.map((milestone) => {
                  const isHighlighted = activeMilestoneYear === milestone.year;
                  const dy = milestone.year === 1710 || milestone.year === 1717 ? -21 : -5;
                  const dx =
                    milestone.year === 1710 ? -14 : milestone.year === 1711 ? 4 : milestone.year === 1723 ? 2 : 0;
                  return (
                    <ReferenceLine
                      key={milestone.year}
                      x={milestone.year}
                      stroke={isHighlighted ? '#6E4B3A' : '#8C624C'}
                      strokeOpacity={isHighlighted ? 0.95 : 0.4}
                      strokeWidth={isHighlighted ? 2.2 : 1.25}
                      strokeDasharray={isHighlighted ? '4 2' : '4 4'}
                      label={{
                        value: `${milestone.year}`,
                        position: 'top',
                        fill: isHighlighted ? '#6E4B3A' : '#8C624C',
                        fontSize: isHighlighted ? 11 : 10,
                        fontWeight: isHighlighted ? 700 : 500,
                        dx,
                        dy,
                      }}
                    />
                  );
                })}

              {visibleSeriesConfigs.map((cfg) => {
                if (!enabledKeys.includes(cfg.key)) return null;
                return (
                  <Line
                    key={cfg.key}
                    type="monotone"
                    dataKey={cfg.key}
                    name={cfg.label}
                    stroke={cfg.color}
                    strokeWidth={2.75}
                    strokeDasharray={cfg.strokeDasharray}
                    dot={{ r: 4.5, fill: '#FFFFFF', stroke: cfg.color, strokeWidth: 2.2 }}
                    activeDot={{ r: 6.5, fill: cfg.color, stroke: '#FFFFFF', strokeWidth: 2 }}
                    animationDuration={450}
                  />
                );
              })}
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {showMilestones && (
        <div className="px-5 sm:px-7 pb-5 pt-3 border-t border-[#EFE8DF] bg-[#FAF8F5]">
          <div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2"
            onMouseLeave={() => setHoveredMilestoneYear(null)}
          >
            {TEA_TRADE_MILESTONES.map((milestone) => {
              const isSelected = selectedMilestoneYear === milestone.year;
              const active = activeMilestoneYear === milestone.year;
              return (
                <button
                  key={milestone.year}
                  type="button"
                  onClick={() => setSelectedMilestoneYear(milestone.year)}
                  onMouseEnter={() => setHoveredMilestoneYear(milestone.year)}
                  onFocus={() => setHoveredMilestoneYear(milestone.year)}
                  onBlur={() => setHoveredMilestoneYear(null)}
                  aria-pressed={isSelected}
                  className={[
                    'text-left rounded-lg p-2.5 border transition-all',
                    active
                      ? 'bg-white border-[#6E4B3A] shadow-xs ring-1 ring-[#6E4B3A]/20'
                      : 'bg-white/80 border-[#DFD3C6] hover:border-[#8C624C]',
                  ].join(' ')}
                >
                  <span className="block text-xs font-bold tabular-nums text-[#6E4B3A]">
                    {milestone.year}年
                  </span>
                  <span className="block text-[11px] font-medium text-[#2B211B] leading-snug mt-0.5">
                    {milestone.label}
                  </span>
                </button>
              );
            })}
          </div>

          {selectedMilestone && (
            <div className="mt-3 rounded-lg bg-white border border-[#DFD3C6] px-4 py-2.5 text-xs leading-relaxed text-[#4A3E36]">
              <span className="font-bold text-[#6E4B3A] mr-2">
                {selectedMilestone.year}年：{selectedMilestone.label}
              </span>
              {selectedMilestone.detail}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
