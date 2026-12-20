import type { Metadata } from "next";
import Navbar from "../components/Navbar";
import InsightsArticles from "./InsightsArticles";

export const metadata: Metadata = {
  title: "洞察 Insights | 登鼎智慧工程",
  description:
    "從工程現場出發，分享模板技術、營造數位化、產業觀察與登鼎的實務經驗。",
};

const articles = [
  {
    "category": "總經理筆記",
    "title": "鋁模有了，BIM 也有了，為什麼工地還是用木模？",
    "excerpt": "材料到了，卻找不到人做。師傅願意來做第一場，做完之後，他還想不想來做第二場？",
    "href": "/insights/why-jobsites-still-use-timber-formwork",
    "date": "2026.12.21"
  },
  {
    "category": "總經理筆記",
    "title": "BIM 的減法",
    "excerpt": "在急著導入昂貴的資源之前（比如現在各種型態的 AI），有沒有可能先用最 low 的方式，把問題解決？",
    "href": "/insights/bim-by-subtraction",
    "date": "2026.12.18"
  },
  {
    "category": "總經理筆記",
    "title": "BIM 導入之後，工地上有什麼不一樣？",
    "excerpt": "這一篇，我想把問題往前推一步。假設電腦跑得動，模型也順利交付了，工地上有什麼不一樣？",
    "href": "/insights/bim-on-the-construction-site",
    "date": "2026.12.13"
  },
  {
    "category": "總經理筆記",
    "title": "BIM 的困境：為什麼營造業的數位轉型如此困難？",
    "excerpt": "從資訊完整性到工序優先，重新思考 BIM 如何真正進入施工現場。",
    "href": "/insights/bim-workflow-first",
    "date": "2026.11.26"
  },
  {
    category: "總經理筆記",
    title: "一個 ConTech 創辦人的思考（二）：營造業的數位化，為什麼這麼難？",
    excerpt: "從多、快、好、省談營造業的競爭力。BIM 推動多年，為什麼資訊仍然破碎？真正的數位轉型如何落地？",
    href: "/insights/bim-and-construction-digital-transformation",
    date: "2026.11.23",
  },
  {
    category: "總經理筆記",
    title: "一個ConTech創辦人的思考",
    excerpt: "走過網路泡沫，再看 AI 浪潮。從營造現場到課堂，思考工具之外，人腦與經驗真正能帶來的價值。",
    href: "/insights/from-internet-to-ai-contech-reflections",
    date: "2026.11.16",
  },
  {
    category: "總經理筆記",
    title: "李飛飛與 ImageNet：莫忘初心",
    excerpt:
      "從邁阿密海報區的一支紀念筆，到 ImageNet 改變電腦視覺，李飛飛一路上的選擇，讓我重新思考什麼是莫忘初心。",
    href: "/insights/fei-fei-li-and-imagenet",
    date: "2026.11.10",
  },
  {
    category: "產業觀察",
    title: "為什麼中國建案特別適合系統模板？四個從現場就看得見的原因",
    excerpt:
      "超大建築量體、大量標準層、設計階段先處理整數尺寸，加上較少 RC 內隔間與 T 字牆，共同創造高周轉所需要的條件。",
    href: "/insights/why-china-construction-projects-fit-system-formwork",
    date: "2026.08.26",
  },
  {
    category: "產業觀察",
    title: "系統模板在國外早已成熟，為什麼到了台灣卻難以落地？",
    excerpt:
      "問題不只是技術本身，而是建築設計、發包方式、工種界面與施工習慣共同形成的導入門檻。",
    href: "/insights/why-system-formwork-is-hard-to-adopt-in-taiwan",
    date: "2026.08.26",
  },
];

export default function InsightsPage() {
  return (
    <div className="min-h-screen bg-[#0b171a] text-white">
      <Navbar />

      <main>
        <section className="mx-auto max-w-7xl px-6 py-24 lg:py-28">
          <p className="text-sm font-semibold tracking-[0.25em] text-[#fbec96]">DDSC INSIGHTS</p>
          <h1 className="mt-6 max-w-5xl text-5xl font-semibold leading-tight lg:text-7xl">
            從工程現場出發，<br />分享真正能落地的產業觀察。
          </h1>
          <p className="mt-8 max-w-3xl text-lg leading-8 text-white/65">
            技術知識、產業現況、工程實務與經營思考。把施工現場累積的經驗，整理成可以被理解、被驗證，也能被延續的知識。
          </p>
        </section>

        <InsightsArticles articles={articles} />
      </main>
    </div>
  );
}
