import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

const title = "鋁模有了，BIM 也有了，為什麼工地還是用木模？";
const description = "材料到了，卻找不到人做。師傅願意來做第一場，做完之後，他還想不想來做第二場？";
const url = "https://www.dengding.org/insights/why-jobsites-still-use-timber-formwork";
const date = "2026-12-21";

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
              <time dateTime={date} className="text-white/40">2026.12.21</time>
            </div>
            <h1 className="mt-6 text-4xl font-semibold leading-tight lg:text-6xl">{title}</h1>
          </header>
          <div className="mt-12 space-y-6 text-[17px] leading-8 text-white/72">
            <p>如果你想提高模板工效，一看，左手有鋁模。在中國大陸，有些案場用鋁模，工效可以做到傳統木模的五倍。右手有 BIM，一套夠強的數位工具。</p>
            <p>兩樣東西也都不新了。中國大陸大規模採用鋁製系統模板，算來快二十年了。台灣公共工程委員會推動 BIM，也超過十年了。</p>
            <p>但走在台灣街頭，看看路邊的工地，我看到的大部分案場，用的還是傳統木模。模板這一項，還是吃師傅工，工效跟二、三十年前差不多。</p>
            <p>跟幾位營造前輩聊到 BIM，客氣地說，不苟同的不在少數。我可以理解。對現場管理的人來說，一套工具用不上，原本該做的事一件沒少，還多了一份工。</p>
            <p>管理者如此，模板師傅又何嘗不是？</p>
            <p>木模和系統模，施作邏輯完全不同。做木模，碰到尺寸變了，老師傅拿尺一量，知道這塊板怎麼裁、怎麼補。換成系統模，現場少一塊合用的板，師傅得先弄清楚，手上的板能不能調、要找誰改、改好的板什麼時候到。對他來說，這是明天能不能繼續做下去的問題。</p>
            <p>理論上，系統模可以提高工效，緩解缺工。實務上，光是換工法這件事，就有太多摩擦（friction）。</p>
            <p>想想我們自己。換一個新的 App，或每天撥十分鐘運動，這麼小的習慣都不容易改。何況是一整條產業鏈，從規劃、備料、施作，一直到現場有變更時怎麼應變，每一步只要有兩、三個地方卡住，串起來，阻力就很可觀。</p>
            <p>光是我親眼見過的失敗案例，就有好幾個。</p>
            <p>有上億元的案子，找來歐洲一線系統模板大廠，駐台總經理拍胸脯，品質保證也寫進了合約，最後還是出了問題。有中國品牌在台灣耕耘了十年，碰上設計變更，依然應變不來。這幾年中國房市受衝擊，大量鋁模引進台灣，品質也參差不齊。</p>
            <p>更常見的，是材料到了，卻找不到人做。</p>
            <p>本來就是因為缺工，才想導入系統模。可你找來的，是一群做了幾十年木模的老師傅。原本熟練的工作有做不完的案子，現在要他放下手上那套本事，重新學一套工法。站在他的立場，他為什麼要換？</p>
            <p>台灣有自己的建築樣態、工地文化和工班習慣。業主想要什麼樣的房子，建築師在哪些地方有他的堅持，都會一路影響到最後那塊模板怎麼做。</p>
            <p>所以，登鼎在想提高模板工效時，得把自己放回每個人的位置。業主臨時要改，現場接不接得住？工地主任導入這套工具，每天能少操哪一份心？師傅願意來做第一場，做完之後，他還想不想來做第二場？</p>
            <p>這些問題，每個參與的人都有自己的答案。怎麼讓大家都有理由往前走一步，才是登鼎要解的課題。</p>
          </div>
          <Link href="/insights" className="dd-text mt-9"><ArrowLeft size={18} aria-hidden /> 回到產業洞察</Link>
        </article>
      </main>
    </div>
  );
}
