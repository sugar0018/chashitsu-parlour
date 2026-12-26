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
            <span className="inline-block">組み合わせと箱書 vs </span>
            <span className="inline-block">揃えの茶器とカタログ</span>
          </>
        }
        lead="お茶の道具の価値はどう決められたのでしょう。一点ごとの「来歴」を大切にした日本と、「機能的なセット」を広げたイギリスを比べます。"
        scopeNote={
          <ScopeNote
            jpScope="『茶話指月集』（1701年）、『古今名物類聚』（1791年）、楽家4代宗入の黒茶碗箱書。"
            ukScope="チッペンデール『紳士と家具師の指針』（1754年）、『スペクテイター』第328号。"
            sourceCaveat="原画や公開図版は外部リンクで案内し、画面では仕組みをわかりやすく図解しています。"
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
                <span className="inline-block">どちらも</span>
                <span className="inline-block">「道具の市場」を</span>
                <span className="inline-block">広げつつ、</span>
                <span className="inline-block">価値のつけ方が</span>
                <span className="inline-block">対照的です</span>
              </>
            }
            commonBody="18世紀になると、日本でもイギリスでもお茶は葉っぱだけの飲み物ではなくなりました。本やカタログの出版、価格情報、専用の器や家具、そして職人の技までが組み合わさり、都市の市場の中でまるごと楽しまれる「モノの文化」になっていました。"
            jpTitle="日本｜一点ごとの「取り合わせ」と積み上がる「箱書」"
            jpBody="16世紀の「道具を減らす」理想とは打って変わり、18世紀には名物記の出版や豪商の道具帳、借りて鑑賞する借覧ブームが広がりました。価値の中心は揃いのセットではなく、その席ごとの組み合わせ（取り合わせ）と、歴代家元が外箱・中箱・内箱へと書き継ぐ箱書（鑑定の来歴）にありました。出入り職方との連携で新しい名物が生まれた一方、高騰への批判も起きていました。"
            ukTitle="イギリス｜予算で調整できる「カタログ」と機能的な「セット」"
            ukBody="イギリスでは、チッペンデールのような印刷カタログに「飾りは省いてもよい」と書かれており、貴族向けの豪華な意匠を中流家庭の予算に合わせたシンプルな家具へと柔軟に変えて作れました。卓上では、割れやすい磁器を守る立ち上がりの縁、熱に強い無取っ手の中国磁器、保温ランプ、鍵付きの茶箱などが機能的につながり、一式のセットとして定着していました。"
            nextBridge="では、こうした道具やテーブルは、本当にお金持ちの貴族だけが真似して広まったのでしょうか。数字で確かめてみましょう。"
            nextSectionId="act3"
            nextSectionLabel="Act 3【データ】へ"
          />
        }
      />
    </section>
  );
}
