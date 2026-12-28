import { ProgressBar } from './components/layout/ProgressBar';
import { PrologueSection } from './components/prologue/PrologueSection';
import { Act1SpaceSection } from './components/act1-space/Act1SpaceSection';
import { Act2DevicesSection } from './components/act2-devices/Act2DevicesSection';
import { Act3DataSection } from './components/act3-data/Act3DataSection';
import { Act4PeopleSection } from './components/act4-people/Act4PeopleSection';
import { EpilogueSection } from './components/epilogue/EpilogueSection';
import { ARCHIVE_SOURCES } from './data/sources';

export function App() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-[#2B211B]">
      <ProgressBar />

      <main className="flex-1 w-full">
        <PrologueSection />
        <Act1SpaceSection />
        <Act2DevicesSection />
        <Act3DataSection />
        <Act4PeopleSection />
        <EpilogueSection />
      </main>

      <footer className="bg-[#F5F0E8] text-[#4A3E36] border-t border-[#DFD3C6] px-4 sm:px-8 py-10">
        <div className="max-w-[1320px] mx-auto space-y-6 text-xs sm:text-[13px] leading-relaxed">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-6 space-y-2">
              <p className="font-heading-uk text-lg text-[#2B211B] font-semibold tracking-wide">
                Chashitsu &amp; Parlour — 光と影の18世紀喫茶空間
              </p>
              <p>
                18世紀の日本（三都の町屋茶室）とイギリス（都市の中流住宅パーラー）における喫茶社交文化を比較都市史・物質文化史の視座から検証するデジタル展示です。大学講義・ゼミナールでの参照および比較史の教材としての利用を想定しています。
              </p>
              <p className="text-xs text-[#5E5148]">
                収録史料・参考文献：{ARCHIVE_SOURCES.length}件（著作権保護対象図版はオリジナルSVG構造図解＋所蔵機関公式リンク方式で案内）
              </p>
            </div>

            <div className="lg:col-span-6 rounded-xl bg-white/80 border border-[#DFD3C6] p-4 space-y-2">
              <p className="text-xs font-bold text-[#6E4B3A] tracking-wide">
                本展示の引用例（How to Cite）
              </p>
              <p className="text-xs text-[#2B211B] font-mono break-all bg-[#FAF8F5] border border-[#EAE2D8] rounded px-3 py-2 leading-relaxed">
                『Chashitsu &amp; Parlour — 光と影の18世紀喫茶空間』デジタル展示（sugar0018/chashitsu-parlour）, https://sugar0018.github.io/chashitsu-parlour/（最終確認日：2026年12月）
              </p>
              <p className="text-[11px] text-[#5E5148]">
                ※ 論文・レポートで一次史料や統計数値を引用される際は、本展示の要旨ではなく Epilogue の史料・参考文献リストに記載した原典・校注本・原統計（Weatherill 1988 等）を直接参照してください。
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
