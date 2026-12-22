import { articles } from "./articles";
import type { Metadata } from "next";
import InsightsArticles from "./InsightsArticles";

export const metadata: Metadata = {
  title: "洞察 Insights | 登鼎智慧工程",
  description:
    "從工程現場出發，分享模板技術、營造數位化、產業觀察與登鼎的實務經驗。",
};

export default function InsightsPage() {
  return <main>
    <div className="dd-intro"><div className="dd-wrap dd-title">
      <h1>產業洞察</h1>
      <p>從模板選擇到 BIM 導入，讀現場經驗與登鼎總經理的工作筆記。</p>
    </div></div>
    <InsightsArticles articles={articles} />
  </main>;
}
