import { DualSplitLayout } from '../layout/DualSplitLayout';
import { ActSectionHeader } from '../layout/ActSectionHeader';
import { ScopeNote } from '../layout/ScopeNote';
import { ComparisonSummaryBox } from '../common/ComparisonSummaryBox';
import { RikyuReversalToggle } from './RikyuReversalToggle';
import { HakogakiUnpack } from './HakogakiUnpack';
import { ChippendaleSimulator } from './ChippendaleSimulator';
import { TeaThingsAnatomy } from './TeaThingsAnatomy';

export function Act2DevicesSection() {
  return (
    <section
      id="act2"
      className="exhibition-section w-full bg-white"
      aria-labelledby="act2-heading"
    >
      <ActSectionHeader
        headingId="act2-heading"
        chapterCode="ACT 02"
        badge="Act 2｜装置"
        title={
          <>
            <span className="inline-block">取り合わせと箱書の来歴価値 vs </span>
            <span className="inline-block">意匠カタログと機能的セット化</span>
          </>
        }
        lead="市場経済の拡大のなかで、喫茶の道具はいかなる基準で価値づけられたのか。一点ごとの来歴と組み合わせを重んじた日本と、可変的な意匠カタログおよび機能的セット化を進めたイギリスを対比します。"
        scopeNote={
          <ScopeNote
            jpScope="『茶話指月集』（1701年）、『古今名物類聚』（1791年）、楽家4代宗入作・黒茶碗「烏帽子」の歴代家元箱書。"
            ukScope="チッペンデール『紳士と家具師の指針』（1754年）、『スペクテイター』第328号（1712年）。"
            sourceCaveat="原画や公開図版は各所蔵機関の公式ページへリンクしつつ、画面では構造と意匠の要点をオリジナルSVGで可視化しています。"
          />
        }
      />

      <DualSplitLayout
        jpLabel="日本"
        ukLabel="イギリス"
        paneClassName="px-5 py-8 sm:px-8 sm:py-10 lg:px-12"
        jpContent={
          <div className="w-full max-w-[580px] mx-auto space-y-6">
            <RikyuReversalToggle />
            <HakogakiUnpack />
          </div>
        }
        ukContent={
          <div className="w-full max-w-[580px] mx-auto space-y-6">
            <ChippendaleSimulator />
            <TeaThingsAnatomy />
          </div>
        }
        summaryContent={
          <ComparisonSummaryBox
            badge="Act 2 比較まとめ"
            headline={
              <>
                <span className="inline-block">道具市場の拡大を共有しつつ、</span>
                <span className="inline-block">価値編制の原理は対照的に分岐した</span>
              </>
            }
            commonBody="18世紀の日本とイギリスでは、いずれも茶が単体の飲料にとどまらず、出版物・価格情報・専用器物・家具・専門職人の協働によって支えられる複合的な物質文化（material culture）へと発展しました。"
            jpTitle="日本｜一席ごとの「取り合わせ」と重層化する「箱書」"
            jpBody="16世紀の脱道具志向とは対照的に、18世紀には名物記の商業出版、豪商の道具帳編纂、名物を借りて鑑賞する借覧文化が広がりました。価値の中核は揃いのセットではなく、一席ごとの組み合わせ（取り合わせ）と、歴代家元が外箱・中箱・内箱へと書き継ぐ箱書（鑑定の来歴）に置かれました。出入り職方との協働が新たな名物を生み出した一方、書付による価格高騰への同時代批判も存在しました。"
            ukTitle="イギリス｜意匠の伸縮性を備えた「カタログ」と機能的「セット」"
            ukBody="チッペンデールらの意匠書に「装飾は任意で省略可能（can be omitted at pleasure）」と記されたように、貴族向けの豪華意匠を中流世帯の予算・居室規模に合わせて簡略化・翻訳できる市場構造が整いました。卓上では、滑落を防ぐ立ち上がり縁、耐熱性に優れる無取っ手の中国磁器、保温ランプ、施錠付き茶箱が機能的に連関し、一式の茶器セット（tea equipage）として定着しました。"
            nextBridge="こうした道具と喫茶習慣の普及は、上流階級の消費を中流層が模倣した「滴下現象」で説明できるのでしょうか。遺産目録の定量データから検証します。"
            nextSectionId="act3"
            nextSectionLabel="Act 3【データ】へ"
          />
        }
      />
    </section>
  );
}
