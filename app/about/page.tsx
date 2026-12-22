import Image from "next/image";
import sitePhoto from "../../public/projects/qiaozhong/case1-process.jpg";
import Link from "next/link";
import { ArrowRight, Cpu, Database, Recycle, Users } from "lucide-react";

const challenges = [
  {
    icon: Users,
    title: "缺工",
    description: "降低模板工程對高度熟練人力與長期師徒培訓的依賴。",
  },
  {
    icon: Recycle,
    title: "高廢棄",
    description: "提高模板材料的標準化與重複使用率，降低一次性耗材。",
  },
  {
    icon: Database,
    title: "低數位化",
    description: "把現場經驗轉成可記錄、可追蹤、可複製的工程流程。",
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#0b171a] text-white">

      <main>
        <div className="dd-intro"><div className="dd-wrap dd-hero dd-subhero">
          <div><h1>關於登鼎智慧工程</h1>
            <p className="dd-lead">登鼎以 SFS 智慧模板系統為核心，整合系統模板、智慧配模與專利非標嵌補方案，讓工務的圖面規劃與工班的現場組裝接得起來。</p>
            <Link href="/case-study" className="dd-text mt-4">看工程實績 <ArrowRight size={18} aria-hidden /></Link>
          </div>
          <figure>
            <div className="dd-art"><Image priority src={sitePhoto} sizes="(max-width:990px) 90vw, 51vw" alt="台糖橋中模板施工過程" /></div>
            <figcaption className="dd-legend">台糖橋中出租集合住宅　·　模板施工現場</figcaption>
          </figure>
        </div></div>
        <section className="border-y border-white/10 bg-white/[0.025]">
          <div className="mx-auto max-w-7xl px-6 py-20">

            <h2 className="mt-3 text-3xl font-semibold lg:text-4xl">把現場經驗帶到下一個案場</h2>

            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {challenges.map((item) => (
                <div key={item.title} className="border-t border-white/20 pt-7">
                  <item.icon className="mb-5 text-[#fbec96]" size={30} />
                  <h3 className="text-xl font-semibold">{item.title}</h3>
                  <p className="mt-3 leading-7 text-white/60">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-20">
          <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <Cpu className="mb-5 text-[#fbec96]" size={34} />
              <h2 className="text-3xl font-semibold">深入了解 SFS 智慧模板系統</h2>
              <p className="mt-4 max-w-2xl leading-7 text-white/65">
                從智慧模板規劃、系統模板導入，到非標準區域的處理方式，了解登鼎如何把模板工程流程系統化。
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                href="/sfs"
                className="dd-btn dd-gold"
              >
                了解 SFS <ArrowRight size={18} />
              </Link>
              <Link
                href="/contact"
                className="dd-btn"
              >
                聯絡我們
              </Link>
            </div>
          </div>
        </section>
        <section className="mx-auto max-w-7xl px-6 pb-20">
          <details className="border-y border-white/20 py-5">
            <summary className="text-xl font-semibold text-[#efd28b]">過往案例的導入成果</summary>
            <p className="mt-4 text-white/70">以下沿用登鼎既有案例資料。各案條件不同，評估時須按現場條件重新確認。</p>
            <dl className="mt-6 grid grid-cols-2 gap-7 lg:grid-cols-4">
              {[["培訓系統","兩年 → 7 天"],["施工效率","+35.6%"],["木模耗材","-77.5%"],["設計變更對應","30 天 → 5 天"]].map(([k,v]) =>
                <div key={k}><dt>{k}</dt><dd className="mt-1 text-xl text-[#efd28b]">{v}</dd></div>)}
            </dl>
          </details>
        </section>
      </main>
    </div>
  );
}
