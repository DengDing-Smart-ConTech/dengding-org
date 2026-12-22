import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

const title = "BIM 的減法";
const description = "在急著導入昂貴的資源之前（比如現在各種型態的 AI），有沒有可能先用最 low 的方式，把問題解決？";
const url = "https://www.dengding.org/insights/bim-by-subtraction";
const date = "2026-12-18";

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
              <time dateTime={date} className="text-white/40">2026.12.18</time>
            </div>
            <h1 className="mt-6 text-4xl font-semibold leading-tight lg:text-6xl">{title}</h1>
          </header>
          <div className="mt-12 space-y-6 text-[17px] leading-8 text-white/72">
            <p>當初起心動念，設立登鼎智慧工程，想解決的就是台灣模板工程的缺工與低效。</p>
            <p>業內每個人都知道，要提高效率、提升品質，多半離不開數位化。<br />
              於是，BIM 這個詞總是不斷出現。</p>
            <p>跟上下游溝通時，講 BIM。<br />
              申請政府 SBIR，跟審查委員溝通時，講 BIM。<br />
              跟學界老師探討時，也講 BIM。</p>
            <p>但說實話，BIM 在工地現場到底體現了多少價值？我想，認同的人並不多。</p>
            <p>連續幾篇，我也一直提到 BIM。<br />
              但其實，我不打算講 BIM。<br />
              登鼎在思考怎麼優化模板工程時，幾乎不太用到 BIM。<br />
              或者說，我們不太用目前業界定義的那個 BIM。</p>
            <p>前面提過，原本單純的幾何線條，一旦要加載各種參數，硬體需求馬上變得很高，非常容易過載。<br />
              過載的不只是電腦，也是人腦。<br />
              結果就是一味追求把資訊裝好裝滿，卻沒有回頭思考 BIM 最有價值的部分：不同工種之間，怎麼協調？</p>
            <p>現在的 BIM，各工種的資訊都塞得滿滿的，卻從來沒有一個管道，讓模板知道樑被設計師改了尺寸，讓水電知道管路位置調整了。<br />
              大部分時候，都是我們到了工地現場，才發現問題、才回頭反映。<br />
              好一點的狀況，是在工務會議上提早被告知設計變更。但前提是，案場主任的能力夠。</p>
            <p>如果認為 AI 算力爆發，就能克服過載，進而回頭解決這個核心問題，我認為是緣木求魚。</p>
            <p>一個領導者，一家公司，<br />
              能看穿問題的本質，把解決方案化繁為簡，才是核心競爭力的根本。<br />
              在 AI 時代，更是如此。</p>
            <p>我常常想起 Calendly。<br />
              它是一個平台，讓全世界不同時區的人，用最無痛（frictionless）的方式約好會議時間。</p>
            <p>它沒有很炫的使用者介面，<br />
              沒有高深的演算法，<br />
              解決的痛點，看起來也微不足道。</p>
            <p>身為潛在客戶，你願不願意每個月花 10 美元，讓每次約會議來回的信從五封變成一封，花的時間從五分鐘變成十秒？</p>
            <p>這樣一個解決方案（甚至很難稱為一個「軟體產品」），據研究機構 Sacra 估計，2024 年底的年化經常性收入（ARR）約 3.5 億美元。</p>
            <p>你說這算不算數位化？<br />
              當然算。</p>
            <p>它靠的不過是瀏覽器和一些程式碼。<br />
              這些程式碼甚至不必叫 AI 寫，一個稱職的工程師，可能半天就能做出雛形。</p>
            <p>所以問題的根源，從來不是多高階的硬體、多深奧的演算法，<br />
              而是你能不能看見痛點的本質。<br />
              在急著導入昂貴的資源之前（比如現在各種型態的 AI），有沒有可能先用最 low 的方式，把問題解決？</p>
            <p>要做的，是減法，不是加法。<br />
              減法的力量，一直都比加法強大。<br />
              尤其是那種疊床架屋的加法。</p>
            <p>BIM，Building Information Modeling。<br />
              概念上，當然是對的。<br />
              但做法上，要徹底翻轉。</p>
            <p>特別是在 2026 年第四季，這個 AI 全面爆發的時刻。</p>
          </div>
          <Link href="/insights" className="dd-text mt-9"><ArrowLeft size={18} aria-hidden /> 回到產業洞察</Link>
        </article>
      </main>
    </div>
  );
}
