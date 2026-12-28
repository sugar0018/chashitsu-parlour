import { useEffect, useMemo, useRef, useState } from 'react';
import {
  CartesianGrid,
  ReferenceArea,
  ReferenceLine,
  ResponsiveContainer,
  Scatter,
  ScatterChart,
  Tooltip,
  XAxis,
  YAxis,
  ZAxis,
} from 'recharts';
import { Sparkles, RotateCcw } from 'lucide-react';
import {
  SOCIAL_GROUP_STATS,
  type EnvironmentType,
  type SocialGroupCategory,
  type SocialGroupStat,
} from '../../data/weatherillStats';

type CategoryFilter = 'all' | SocialGroupCategory;

const ENV_LABELS: Record<EnvironmentType, string> = {
  urban: '都市',
  rural: '農村',
  mixed: '混在',
};

const LABEL_OFFSETS: Record<
  string,
  { dx: number; dy: number; anchor: 'start' | 'middle' | 'end' }
> = {
  gentry: { dx: -16, dy: -16, anchor: 'end' },
  'dealing-trades': { dx: 18, dy: 4, anchor: 'start' },
  shopkeepers: { dx: -14, dy: -16, anchor: 'end' },
  innkeepers: { dx: 16, dy: -12, anchor: 'start' },
  tailors: { dx: 0, dy: -16, anchor: 'middle' },
  'craft-trades': { dx: 0, dy: -18, anchor: 'middle' },
  yeomen: { dx: 24, dy: -8, anchor: 'start' },
  husbandmen: { dx: 0, dy: -18, anchor: 'middle' },
  shoemakers: { dx: 12, dy: 4, anchor: 'start' },
};

const COMPACT_LABEL_OFFSETS: Record<
  string,
  { dx: number; dy: number; anchor: 'start' | 'middle' | 'end' }
> = {
  gentry: { dx: -14, dy: -14, anchor: 'end' },
  'dealing-trades': { dx: 18, dy: 5, anchor: 'start' },
  shopkeepers: { dx: 2, dy: -20, anchor: 'middle' },
  innkeepers: { dx: 14, dy: -10, anchor: 'start' },
  tailors: { dx: 0, dy: -14, anchor: 'middle' },
  'craft-trades': { dx: 0, dy: -18, anchor: 'middle' },
  yeomen: { dx: 0, dy: -25, anchor: 'middle' },
  husbandmen: { dx: 0, dy: -15, anchor: 'middle' },
  shoemakers: { dx: 12, dy: 3, anchor: 'start' },
};

function calcBubbleRadius(inventoryCount: number): number {
  const minR = 7.5;
  const maxR = 22;
  const minN = 32;
  const maxN = 952;
  const ratio = (Math.sqrt(inventoryCount) - Math.sqrt(minN)) / (Math.sqrt(maxN) - Math.sqrt(minN));
  return minR + Math.max(0, Math.min(1, ratio)) * (maxR - minR);
}

interface CustomBubbleShapeProps {
  cx?: number;
  cy?: number;
  payload?: SocialGroupStat;
  highlightReversal: boolean;
  isCompact: boolean;
  selectedId: string | null;
  onSelect: (id: string) => void;
}

function CustomBubbleShape({
  cx,
  cy,
  payload,
  highlightReversal,
  isCompact,
  selectedId,
  onSelect,
}: CustomBubbleShapeProps) {
  if (cx === undefined || cy === undefined || !payload) return null;

  const r = calcBubbleRadius(payload.inventoryCount);
  const isGentry = payload.id === 'gentry';
  const isReversal = Boolean(payload.highlightReversal);
  const isSelected = selectedId === payload.id;

  let fill = '#1E6F7A';
  let stroke = '#14525B';
  let fillOpacity = 0.85;
  let strokeWidth = 1.6;
  let textColor = '#2B211B';

  if (payload.environment === 'rural') {
    fill = '#948579';
    stroke = '#5E5148';
  } else if (payload.environment === 'mixed') {
    fill = '#4A6B46';
    stroke = '#334E30';
  }

  if (highlightReversal) {
    if (isReversal) {
      fill = '#6E4B3A';
      stroke = '#4A3125';
      fillOpacity = 0.95;
      strokeWidth = 2.4;
      textColor = '#4A3125';
    } else if (isGentry) {
      fill = '#1E6F7A';
      stroke = '#14525B';
      fillOpacity = 0.95;
      strokeWidth = 2.5;
      textColor = '#14525B';
    } else {
      fill = '#BDB3AA';
      stroke = '#8F8278';
      fillOpacity = 0.36;
      strokeWidth = 1;
      textColor = '#786C62';
    }
  }

  const offsetMap = isCompact ? COMPACT_LABEL_OFFSETS : LABEL_OFFSETS;
  const offset = offsetMap[payload.id] ?? { dx: 0, dy: -r - 6, anchor: 'middle' as const };
  const labelText =
    payload.id === 'yeomen'
      ? 'ヨーマン'
      : payload.id === 'husbandmen'
        ? isCompact
          ? '小農'
          : 'ハズバンドマン'
        : payload.id === 'craft-trades'
          ? isCompact
            ? '職人層'
            : '手工業・職人層'
          : payload.id === 'innkeepers'
            ? isCompact
              ? '宿屋・飲食'
              : '宿屋・飲食店主'
            : payload.id === 'dealing-trades'
              ? '流通・商業'
              : payload.labelJa;

  return (
    <g
      onClick={() => onSelect(payload.id)}
      style={{ cursor: 'pointer' }}
      role="button"
      aria-label={`${payload.labelJa}（資産£${payload.avgTotalWealth}、茶器${payload.hotDrinksRate}%）`}
    >
      {((highlightReversal && (isReversal || isGentry)) || isSelected) && (
        <circle
          cx={cx}
          cy={cy}
          r={r + 5}
          fill="none"
          stroke={isReversal ? '#A87C64' : '#5FA8B0'}
          strokeWidth={isSelected ? 2.4 : 1.5}
          strokeDasharray={isGentry ? '3 2' : undefined}
        />
      )}
      <circle cx={cx} cy={cy} r={r} fill={fill} fillOpacity={fillOpacity} stroke={stroke} strokeWidth={strokeWidth} />
      <text
        x={cx + offset.dx}
        y={cy + offset.dy}
        textAnchor={offset.anchor}
        fill={textColor}
        fontSize={isCompact ? 10 : highlightReversal && isReversal ? 12 : 11}
        fontWeight={highlightReversal && (isReversal || isGentry) ? 700 : 500}
        paintOrder="stroke"
        stroke="#FFFFFF"
        strokeWidth={3.5}
        strokeLinejoin="round"
        style={{ pointerEvents: 'none' }}
      >
        {labelText}
      </text>
    </g>
  );
}

interface BubbleTooltipProps {
  active?: boolean;
  payload?: { payload?: SocialGroupStat }[];
}

function BubbleTooltip({ active, payload }: BubbleTooltipProps) {
  const item = payload?.[0]?.payload;
  if (!active || !item) return null;

  return (
    <div className="rounded-lg bg-white text-[#2B211B] border border-[#DFD3C6] shadow-xl p-3.5 text-xs max-w-[290px]">
      <div className="flex items-start justify-between gap-2 pb-2 mb-2 border-b border-[#EFE8DF]">
        <div>
          <p className="font-heading-jp text-sm font-semibold text-[#2B211B]">{item.labelJa}</p>
          <p className="text-[11px] text-[#5E5148]">{item.labelEn}</p>
        </div>
        <span
          className={[
            'px-2 py-0.5 rounded-full text-[10px] font-semibold shrink-0 text-white',
            item.environment === 'urban'
              ? 'bg-[#1E6F7A]'
              : item.environment === 'rural'
                ? 'bg-[#8C624C]'
                : 'bg-[#4A6B46]',
          ].join(' ')}
        >
          {ENV_LABELS[item.environment]}
        </span>
      </div>

      <dl className="grid grid-cols-2 gap-x-3 gap-y-1 mb-2 text-xs">
        <div className="flex justify-between gap-1">
          <dt className="text-[#5E5148]">動産評価額</dt>
          <dd className="font-semibold tabular-nums">£{item.avgTotalWealth}</dd>
        </div>
        <div className="flex justify-between gap-1">
          <dt className="text-[#5E5148]">目録件数</dt>
          <dd className="font-semibold tabular-nums">n={item.inventoryCount}</dd>
        </div>
        <div className="flex justify-between gap-1">
          <dt className="text-[#6E4B3A] font-medium">茶器所有率</dt>
          <dd className="font-bold text-[#6E4B3A] tabular-nums">{item.hotDrinksRate}%</dd>
        </div>
        <div className="flex justify-between gap-1">
          <dt className="text-[#5E5148]">磁器 / 鏡</dt>
          <dd className="tabular-nums">
            {item.chinaRate}% / {item.mirrorRate}%
          </dd>
        </div>
      </dl>

      <p className="text-xs leading-relaxed text-[#4A3E36] bg-[#FAF8F5] rounded px-2.5 py-2 border border-[#EFE8DF]">
        {item.commentary}
      </p>
    </div>
  );
}

export function ReversalBubbleChart() {
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('all');
  const [highlightReversal, setHighlightReversal] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [isCompact, setIsCompact] = useState(false);
  const chartWrapRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = chartWrapRef.current;
    if (!el) return;
    const checkWidth = () => setIsCompact(el.clientWidth < 540);
    checkWidth();
    const ro = new ResizeObserver(checkWidth);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const gentry = useMemo(() => SOCIAL_GROUP_STATS.find((item) => item.id === 'gentry'), []);

  const filteredData = useMemo(() => {
    if (categoryFilter === 'all') return SOCIAL_GROUP_STATS;
    return SOCIAL_GROUP_STATS.filter(
      (item) => item.category === categoryFilter || (highlightReversal && item.id === 'gentry'),
    );
  }, [categoryFilter, highlightReversal]);

  const reversalGroups = useMemo(() => SOCIAL_GROUP_STATS.filter((item) => item.highlightReversal), []);
  const selectedStat = useMemo(
    () => SOCIAL_GROUP_STATS.find((item) => item.id === selectedId) ?? null,
    [selectedId],
  );

  const consumptionCount = SOCIAL_GROUP_STATS.filter((s) => s.category === 'consumption_tier').length;
  const occupationCount = SOCIAL_GROUP_STATS.filter((s) => s.category === 'urban_occupation').length;

  return (
    <div className="rounded-xl bg-white border border-[#DFD3C6] shadow-xs overflow-hidden">
      <div className="px-5 sm:px-7 pt-5 pb-4 border-b border-[#EFE8DF]">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div>
            <h3 className="font-heading-jp jp-heading-wrap text-lg sm:text-xl font-semibold text-[#2B211B]">
              2. 遺産目録評価額（動産平均）× 茶器所有率：上層模倣論の検証
            </h3>
            <p className="text-sm text-[#4A3E36] mt-1">
              横軸は遺産目録の動産評価額平均（土地・不動産を除く）、縦軸は温かい飲料器具の所有率、円の面積は標本数（n）を示します。
            </p>
          </div>

          <button
            type="button"
            onClick={() => setHighlightReversal((prev) => !prev)}
            aria-pressed={highlightReversal}
            className={[
              'shrink-0 inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-all shadow-xs self-start lg:self-auto',
              highlightReversal
                ? 'bg-white text-[#6E4B3A] border border-[#6E4B3A] hover:bg-[#FAF8F5]'
                : 'bg-[#6E4B3A] text-white hover:bg-[#593B2D]',
            ].join(' ')}
          >
            {highlightReversal ? (
              <>
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                <span>ハイライトを解除</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" aria-hidden="true" />
                <span>逆転をハイライト</span>
              </>
            )}
          </button>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mt-4">
          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                { id: 'all', label: `すべて（${SOCIAL_GROUP_STATS.length}群）` },
                { id: 'consumption_tier', label: `階層別（${consumptionCount}群）` },
                { id: 'urban_occupation', label: `都市個別職種（${occupationCount}群）` },
              ] as const
            ).map((opt) => {
              const active = categoryFilter === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setCategoryFilter(opt.id)}
                  aria-pressed={active}
                  className={[
                    'px-3 py-1.5 rounded-full text-xs font-medium border transition-colors',
                    active
                      ? 'bg-[#1E6F7A] text-white border-[#1E6F7A]'
                      : 'bg-[#FAF8F5] text-[#4A3E36] border-[#DFD3C6] hover:bg-[#E2F2F4]',
                  ].join(' ')}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs text-[#5E5148]">
            <span className="inline-flex items-center gap-1.5">
              <span
                className="w-2.5 h-2.5 rounded-full inline-block"
                style={{ backgroundColor: highlightReversal ? '#6E4B3A' : '#1E6F7A' }}
              />
              {highlightReversal ? 'ジェントリを上回る都市層' : '都市'}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full inline-block bg-[#4A6B46]" />
              混在
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full inline-block bg-[#948579]" />
              農村
            </span>
          </div>
        </div>
      </div>

      <div className="px-2 sm:px-6 pt-4 pb-3">
        <div ref={chartWrapRef} className="w-full h-[360px] sm:h-[420px]">
          <ResponsiveContainer width="100%" height="100%">
            <ScatterChart margin={{ top: 38, right: isCompact ? 18 : 34, bottom: 38, left: 10 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#EAE2D8" />

              {highlightReversal && gentry && (
                <ReferenceArea
                  x1={0}
                  x2={gentry.avgTotalWealth}
                  y1={gentry.hotDrinksRate}
                  y2={21}
                  fill="#6E4B3A"
                  fillOpacity={0.07}
                  stroke="#8C624C"
                  strokeOpacity={0.4}
                  strokeDasharray="4 4"
                  zIndex={0}
                />
              )}

              <XAxis
                type="number"
                dataKey="avgTotalWealth"
                name="遺産目録評価額（動産平均）"
                domain={[0, 360]}
                ticks={[0, 80, 160, 240, 320]}
                tick={{ fill: '#4A3E36', fontSize: 12 }}
                stroke="#B5A495"
                tickFormatter={(v: number) => `£${v}`}
                label={{
                  value: isCompact ? '動産評価額平均（£・土地除く）' : '遺産目録評価額平均（動産・£／土地不動産を除く）',
                  position: 'insideBottom',
                  offset: -20,
                  fill: '#2B211B',
                  fontSize: 12,
                  fontWeight: 600,
                }}
              />
              <YAxis
                type="number"
                dataKey="hotDrinksRate"
                name="茶器所有率"
                domain={[0, 21]}
                ticks={[0, 5, 10, 15, 20]}
                tick={{ fill: '#4A3E36', fontSize: 12 }}
                stroke="#B5A495"
                unit="%"
                width={46}
                label={{
                  value: '茶器所有率（%）',
                  angle: -90,
                  position: 'insideLeft',
                  offset: 6,
                  style: { textAnchor: 'middle', fill: '#2B211B', fontSize: 12, fontWeight: 600 },
                }}
              />
              <ZAxis type="number" dataKey="inventoryCount" range={[180, 1500]} name="目録数" />

              {highlightReversal && gentry && (
                <>
                  <ReferenceLine
                    y={gentry.hotDrinksRate}
                    stroke="#6E4B3A"
                    strokeWidth={1.8}
                    strokeDasharray="6 4"
                    label={{
                      value: `ジェントリ水準 ${gentry.hotDrinksRate}%`,
                      position: 'insideTopLeft',
                      fill: '#6E4B3A',
                      fontSize: 11,
                      fontWeight: 700,
                      dx: 6,
                      dy: -20,
                    }}
                  />
                  <ReferenceLine
                    x={gentry.avgTotalWealth}
                    stroke="#1E6F7A"
                    strokeWidth={1.5}
                    strokeDasharray="6 4"
                    label={{
                      value: isCompact ? `£${gentry.avgTotalWealth}` : `ジェントリ動産平均 £${gentry.avgTotalWealth}`,
                      position: 'top',
                      fill: '#14525B',
                      fontSize: 11,
                      fontWeight: 700,
                      dy: -6,
                    }}
                  />
                </>
              )}

              <Tooltip cursor={{ strokeDasharray: '3 3', stroke: '#8C624C' }} content={<BubbleTooltip />} />

              <Scatter
                name="階層・職種"
                data={filteredData}
                isAnimationActive={false}
                shape={(props: unknown) => {
                  const p = props as { cx?: number; cy?: number; payload?: SocialGroupStat };
                  return (
                    <CustomBubbleShape
                      cx={p.cx}
                      cy={p.cy}
                      payload={p.payload}
                      highlightReversal={highlightReversal}
                      isCompact={isCompact}
                      selectedId={selectedId}
                      onSelect={(id) => setSelectedId((prev) => (prev === id ? null : id))}
                    />
                  );
                }}
              />
            </ScatterChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="px-5 sm:px-7 pb-5 pt-3 border-t border-[#EFE8DF] bg-[#FAF8F5] space-y-3">
        {highlightReversal && gentry && (
          <div className="rounded-lg bg-white border border-[#8C624C]/55 p-4">
            <p className="text-xs sm:text-sm font-bold text-[#6E4B3A] mb-2.5">
              農村ジェントリ（動産平均£{gentry.avgTotalWealth}・茶器{gentry.hotDrinksRate}%・n={gentry.inventoryCount}）を茶器所有率で上回る都市層
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
              {reversalGroups.map((group) => (
                <button
                  key={group.id}
                  type="button"
                  onClick={() => setSelectedId(group.id)}
                  className="text-left rounded-md border border-[#DFD3C6] bg-[#FAF8F5] hover:bg-[#F5F0E8] p-3 transition-colors"
                >
                  <p className="text-xs font-semibold text-[#2B211B]">{group.labelJa}</p>
                  <p className="text-xs text-[#6E4B3A] font-bold mt-0.5 tabular-nums">
                    £{group.avgTotalWealth} ／ 茶器 {group.hotDrinksRate}%（n={group.inventoryCount}）
                  </p>
                </button>
              ))}
            </div>
          </div>
        )}

        {selectedStat ? (
          <div className="rounded-lg bg-white border border-[#1E6F7A] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="space-y-1">
              <p className="text-sm font-bold text-[#14525B]">
                {selectedStat.labelJa}（{ENV_LABELS[selectedStat.environment]}・標本 n={selectedStat.inventoryCount}）
              </p>
              <p className="text-sm leading-[1.75] text-[#4A3E36]">{selectedStat.commentary}</p>
            </div>
            <button
              type="button"
              onClick={() => setSelectedId(null)}
              className="shrink-0 px-3.5 py-1.5 rounded-full text-xs border border-[#DFD3C6] text-[#5E5148] hover:bg-[#F5F0E8] self-start sm:self-center"
            >
              閉じる
            </button>
          </div>
        ) : (
          <div className="space-y-1 text-xs leading-[1.7] text-[#4A3E36]">
            <p>
              ※ 動産評価額がほぼ同等の「流通・商業従事者（£162・茶器10%・n=452）」と「農村ヨーマン（£165・茶器1%・n=952）」の乖離が、都市的職業環境の影響を明瞭に示しています。
            </p>
            <p className="text-[#5E5148]">
              ※ 統計上の留意：イングランドの遺産目録は原則として動産（家財・在庫・債権）のみを計上し土地資産を含まないため、農村地主層の総資産は低めに見えます。また都市個別職種は標本数が小さい群（仕立屋 n=32、靴職人 n=45）を含む点にも留意が必要です（Weatherill 1988, Tables 8.2, 8.4）。
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
