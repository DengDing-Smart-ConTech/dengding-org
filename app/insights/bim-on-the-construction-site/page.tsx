import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

const title = "BIM 導入之後，工地上有什麼不一樣？";
const description = "這一篇，我想把問題往前推一步。假設電腦跑得動，模型也順利交付了，工地上有什麼不一樣？";
const url = "https://www.dengding.org/insights/bim-on-the-construction-site";
const date = "2026-12-13";

export const metadata: Metadata = {
  title: `${title} | 登鼎洞察`,
  description,
  alternates: { canonical: url },
};

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: title,
  description,
  datePublished: date,
  author: { "@type": "Organization", name: "登鼎智慧工程" },
  publisher: { "@type": "Organization", name: "登鼎智慧工程" },
  mainEntityOfPage: url,
};

export default function ArticlePage() {
  return (
    <div className="min-h-screen bg-[#0b171a] text-white">
      <main>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
        <article className="mx-auto max-w-4xl px-6 py-20 lg:py-24">
          <Link href="/insights" className="inline-flex items-center gap-2 text-sm text-white/55 transition hover:text-[#fbec96]">
            <ArrowLeft size={16} /> 回到產業洞察
          </Link>
          <header className="mt-10 border-b border-white/10 pb-10">
            <div className="flex flex-wrap items-center gap-3 text-sm">
              <span className="rounded-full border border-[#fbec96]/25 bg-[#fbec96]/10 px-3 py-1 text-[#fbec96]">總經理筆記</span>
              <time dateTime={date} className="text-white/40">2026.12.13</time>
            </div>
            <h1 className="mt-6 text-4xl font-semibold leading-tight lg:text-6xl">{title}</h1>
          </header>
          <div className="mt-12 space-y-6 text-[17px] leading-8 text-white/72">
            <p>前一篇談到，工程業導入 BIM，常碰到一個很實際的問題：模型越做越大，資料越放越多，最後連電腦都跑不動。</p>
            <p>這一篇，我想把問題往前推一步。假設電腦跑得動，模型也順利交付了，工地上有什麼不一樣？</p>
            <p>我念的是數位及永續金融所，課堂上接觸的案例多半來自金融機構。從金融業回頭看工程業，有一點很值得比較。</p>
            <p>一家銀行裡，分行櫃檯、授信、財富管理到稽核，各自有權限，也各有一套做事的方法。但至少，大家講的是同一個客戶、同一個帳戶、同一筆交易。</p>
            <p>但到了工地現場，雖然各工班拿的是同一份圖，鋼筋綁歪了，模板班可能要到第二天進場才會看到。模板班配合現況做了調整，接著換水電班進場，卻發現管線沒辦法照原計畫施作。模型可以畫得很精確，工班接手的卻是上一班實際做出來的結果。光靠一套精確的 BIM，就期待每個工班都能照計畫施作，大幅減少工種之間的衝突與協調，在工地上幾乎做不到。</p>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left [&_th]:border [&_td]:border [&_th]:border-white/20 [&_td]:border-white/20 [&_th]:p-3 [&_td]:p-3">
                <thead><tr><td /><th scope="col">金融業</th><th scope="col">工程業</th></tr></thead>
                <tbody>
                  <tr><th scope="row">跨部門/工種資料互通</th><td>容易跨部門</td><td>極難</td></tr>
                  <tr><th scope="row">需不需處理物理材料</th><td>不用</td><td>要（種類繁多）</td></tr>
                </tbody>
              </table>
            </div>
            <p>照理說，金融業推動數位轉型，起跑條件好一些。但我在課堂上看到的不少案例，錢花了，系統也升級了，最後做成的仍像是一個大型資訊專案。至於銀行靠什麼賺錢、同樣一筆業務要花多少成本，前後看不出多大差別。</p>
            <p>這個困難也出現在其他產業。麥肯錫 2019 年發布的一項全球跨產業調查顯示，只有 14% 的受訪者認為，組織的數位轉型在「改善績效」和「具備持續維持改善成果的能力」兩方面，都達到非常成功或完全成功的程度。</p>
            <p>這樣看來，台灣營造業花了力氣推 BIM，實績卻不容易顯現，倒也不難理解。但還有一個工地自己就能回答的問題：我們當初導入 BIM，究竟希望哪一件事做得更好？</p>
            <p>回到這個系列第一篇談的，企業透過創造價值來獲利。競爭力的根源，白話講，離不開「多、快、好、省」。同樣的人力能多做一層，設計變更能早一天傳到工班，尺寸做準了讓業主放心，少拆一次模省下一筆工錢。這些都是營造業導入 BIM 值得追求的成果。</p>
            <p>所以，如果是我來看 BIM 有沒有用，我會回到剛才那個門洞。尺寸改了，誰負責通知？模板班拿到新版圖的時候，還來得及調整嗎？下一次碰到同樣的事，能不能少拆一次？這幾個問題，現場的人都答得出來，也比先挑一套「高大上」的工具，更能幫我們決定錢該花在哪裡。</p>
            <p>問題在於，制度驗收什麼，參與者自然就會把力氣花在哪裡。</p>
            <p>如果公共工程投標要求繳交 BIM 模型，廠商最直接的需求，就是找一家 BIM 工作室，準時把符合規格的模型交出去。工作室完成委託，廠商取得投標資格，機關也收到要求的資料。每一方都把分內的事做好了。至於那個改了五公分的門洞，模板班有沒有及時收到消息，卻可能從頭到尾都沒有人問。</p>
            <p>政府補助案也有類似的現象。當過件成為委託目標，市場自然會出現熟悉申請流程、擅長跑案的顧問公司。</p>
            <p>國發天使投資的例子也值得想一想：如果一家投資機構最有優勢的本事是知道怎麼「填公部門的考卷」，制度要怎麼讓它同樣願意花力氣，去判斷一家新創的潛力，陪它把生意做起來？</p>
            <p>這三個例子都牽涉到目標能不能對齊（alignment）。</p>
            <p>這裡所指的「目標」，應該是商業實體，透過提供自身競爭力，為社會貢獻更多的價值。</p>
            <p>把事情作完，跟作對，是兩回事。</p>
            <p>BIM工作室出協助營造標得公共工程。</p>
            <p>事情作完了！</p>
            <p>委員依採購法及其他規範，讓撿附BIM的投標營造進入審查。</p>
            <p>事情作完了！</p>
            <p>營造順利標得公共工程。</p>
            <p>事情也作完了！</p>
            <p>但有沒有因為這些資源/時間的投入，而改變工地現場的工作流（workflow)，進而提升商業價值的增值賦效？</p>
            <p>當然沒有！</p>
            <p>那怎麼作才會有，我們下期探討。</p>
          </div>
          <Link href="/insights" className="dd-text mt-9"><ArrowLeft size={18} aria-hidden /> 回到產業洞察</Link>
        </article>
      </main>
    </div>
  );
}
