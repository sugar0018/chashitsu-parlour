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

      <footer className="bg-[#F5F0E8] text-[#5E5148] border-t border-[#DFD3C6] px-4 sm:px-8 py-8">
        <div className="max-w-[1320px] mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs leading-relaxed">
          <div>
            <p className="font-heading-uk text-base text-[#2B211B] font-semibold tracking-wide">
              Chashitsu &amp; Parlour — 光と影の18世紀喫茶空間
            </p>
            <p className="mt-1">
              18世紀の日本とイギリスでお茶がどう楽しまれていたかを比べるデジタル展示です。
            </p>
          </div>
          <p className="text-[11px] text-[#6E4B3A] font-medium">
            収録している史料・文献：{ARCHIVE_SOURCES.length}件
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
