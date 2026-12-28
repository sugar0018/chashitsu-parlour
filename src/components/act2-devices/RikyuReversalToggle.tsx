import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PRIMARY_QUOTES } from '../../data/exhibition';
import { ARCHIVE_SOURCES } from '../../data/sources';
import { PrimaryQuoteCard } from '../common/PrimaryQuoteCard';
import { ExternalSourceCard } from '../common/ExternalSourceCard';

type EraMode = '16c' | '18c';

export function RikyuReversalToggle() {
  const [era, setEra] = useState<EraMode>('16c');

  const toriawaseQuote = PRIMARY_QUOTES.find((q) => q.id === 'shigetsushu-toriawase');
  const printQuote = PRIMARY_QUOTES.find((q) => q.id === 'shigetsushu-print');
  const kokonSource = ARCHIVE_SOURCES.find((s) => s.id === 'jp-kokon-meibutsu');

  return (
    <div className="space-y-4">
      <div className="space-y-1">
        <p className="text-xs font-semibold text-[#334E30] flex items-center gap-2">
          <span className="h-px w-5 bg-[#4A6B46]" aria-hidden="true" />
          <span>日本｜道具の市場化</span>
        </p>
        <h3 className="font-heading-jp jp-heading-wrap text-xl sm:text-2xl font-semibold text-[#2B211B] leading-snug">
          利休期からの転換：脱道具志向と18世紀の市場化
        </h3>
        <p className="text-sm leading-[1.8] text-[#4A3E36]">
          16世紀の引き算の美学に対し、18世紀には名物記の商業出版や豪商の道具帳、借覧のネットワークが広がりました。
        </p>
      </div>

      <div className="grid grid-cols-2 gap-2" role="group" aria-label="16世紀と18世紀の比較">
        <button
          type="button"
          onClick={() => setEra('16c')}
          aria-pressed={era === '16c'}
          className={[
            'px-3 py-2.5 rounded-lg border text-xs sm:text-sm font-medium transition-all',
            era === '16c'
              ? 'bg-[#6E4B3A] border-[#6E4B3A] text-white shadow-xs'
              : 'bg-white border-[#DFD3C6] text-[#5E5148] hover:border-[#6E4B3A]',
          ].join(' ')}
        >
          16世紀（脱道具・引き算）
        </button>
        <button
          type="button"
          onClick={() => setEra('18c')}
          aria-pressed={era === '18c'}
          className={[
            'px-3 py-2.5 rounded-lg border text-xs sm:text-sm font-medium transition-all',
            era === '18c'
              ? 'bg-[#4A6B46] border-[#4A6B46] text-white shadow-xs'
              : 'bg-white border-[#C2D6BC] text-[#334E30] hover:bg-[#E6F0E3]',
          ].join(' ')}
        >
          18世紀（市場化と出版）
        </button>
      </div>

      <AnimatePresence mode="wait">
        {era === '16c' ? (
          <motion.div
            key="16c"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className="rounded-xl bg-white border border-[#DFD3C6] p-4 sm:p-5 space-y-3.5 shadow-xs"
          >
            <div className="rounded-lg bg-[#FAF8F5] border border-[#DFD3C6] p-4 space-y-2">
              <div className="flex items-center justify-between text-xs sm:text-sm">
                <span className="font-medium text-[#2B211B]">利休の茶会記録における「掛物なし」の割合</span>
                <span className="font-bold text-[#6E4B3A] tabular-nums">約80%</span>
              </div>
              <svg viewBox="0 0 360 22" className="w-full h-5 block" role="img" aria-label="掛物なし約80%の比率バー">
                <rect x="0" y="3" width="360" height="16" rx="8" fill="#EAE2D8" />
                <motion.rect
                  x="0"
                  y="3"
                  height="16"
                  rx="8"
                  fill="#8C624C"
                  initial={{ width: 0 }}
                  animate={{ width: 288 }}
                  transition={{ duration: 0.5 }}
                />
                <text x="144" y="14.5" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontWeight="700">
                  掛物なし 約80%
                </text>
                <text x="324" y="14.5" textAnchor="middle" fill="#5E5148" fontSize="8.5">
                  約20%
                </text>
              </svg>
              <p className="text-xs sm:text-[13px] text-[#4A3E36] leading-[1.75]">
                高価な唐物名物への依存を避け、無銘の和物や一席ごとの取り合わせの妙を重視していました。
              </p>
              <p className="text-xs text-[#6E4B3A]">
                典拠：神津朝夫『千利休の「わび」とはなにか』（2005年）における利休茶会記の分析
              </p>
            </div>
            {toriawaseQuote && <PrimaryQuoteCard quote={toriawaseQuote} theme="jp" />}
          </motion.div>
        ) : (
          <motion.div
            key="18c"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className="rounded-xl bg-white border border-[#C2D6BC] p-4 sm:p-5 space-y-3.5 shadow-xs"
          >
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
              <div className="rounded-lg bg-[#F4F8F2] border border-[#C2D6BC] p-3">
                <p className="text-[11px] text-[#334E30] font-bold mb-1">商業出版</p>
                <p className="text-sm font-semibold text-[#2B211B] leading-snug">名物記・価格表の普及</p>
                <p className="text-xs text-[#5E5148] mt-1">『古今名物類聚』等（竹内・矢野 2001）</p>
              </div>
              <div className="rounded-lg bg-[#F4F8F2] border border-[#C2D6BC] p-3">
                <p className="text-[11px] text-[#334E30] font-bold mb-1">豪商の道具帳</p>
                <p className="text-sm font-semibold text-[#2B211B] leading-snug tabular-nums">鴻池家 348種</p>
                <p className="text-xs text-[#5E5148] mt-1">家産・格式として台帳管理（熊倉ほか 2014）</p>
              </div>
              <div className="rounded-lg bg-[#F4F8F2] border border-[#C2D6BC] p-3">
                <p className="text-[11px] text-[#334E30] font-bold mb-1">借覧ネットワーク</p>
                <p className="text-sm font-semibold text-[#2B211B] leading-snug">借用鑑賞の広がり</p>
                <p className="text-xs text-[#5E5148] mt-1">都市圏で名物を融通し合う交際網</p>
              </div>
            </div>
            {printQuote && <PrimaryQuoteCard quote={printQuote} theme="jp" />}
          </motion.div>
        )}
      </AnimatePresence>

      {kokonSource?.url && (
        <ExternalSourceCard
          theme="jp"
          licenseLabel="PD / NDL"
          repositoryOrId={kokonSource.repositoryOrId}
          title={kokonSource.title}
          subtitle={kokonSource.publicationInfo}
          url={kokonSource.url}
        />
      )}
    </div>
  );
}
