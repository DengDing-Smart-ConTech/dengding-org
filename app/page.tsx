import { articles } from "./insights/articles";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import SiteHero from "./components/SiteHero";
import { Ask } from "./components/Navbar";
import InlineFilm from "./components/InlineFilm";

const cases = [
  ["qiaozhong","台糖橋中出租集合住宅","非直角牆怎麼收邊？以系統模板結合專利嵌補件，處理轉角與特殊節點。"],
  ["huaxin","華新能源海底電纜廠","設備基礎有超過 3,200 個定位點。看看定位治具與模板系統如何搭配。"],
  ["kaoke-school","高科實校","從國高中校舍的鋼模配置到現場整合，了解無木模收邊的做法。"],
];

export default function Home() {
  return <main>
    <SiteHero />
    <section className="dd-soft" id="cases"><div className="dd-wrap dd-section">
      <div className="dd-heading"><h2>工程實績</h2><Link href="/case-study" className="dd-text">全部案例 <ArrowRight size={18} aria-hidden /></Link></div>
      <div className="dd-cases">{cases.map(([slug,title,desc]) => <article key={slug}>
        <Link href={"/case-study/"+slug}>
          <Image src={"/demo/"+slug+".jpg"} width={960} height={596} alt={title} unoptimized />
          <h3>{title}<ArrowUpRight size={20} aria-hidden /></h3>
        </Link>
        <p>{desc}</p>
      </article>)}</div>
    </div></section>
    <section id="sfs" className="dd-wrap dd-section dd-sfs">
      <InlineFilm src="/videos/dd-film-20261222-v014.mp4" poster="/videos/dd-film-20261222-v014.jpg" label="播放《對位》" duration="00:28" />
      <div><h2>SFS 智慧模板系統</h2>
        <p>登鼎以 BIM 規劃模板配置，搭配 SFS 系統模板與現場組裝。遇到非直角牆或特殊節點，先把需要調整的部位找出來，讓施工團隊知道該怎麼配合。</p>
        <Link href="/sfs" className="dd-text">了解 SFS 系統 <ArrowRight size={18} aria-hidden /></Link>
      </div>
    </section>
    <section className="dd-soft" id="tools"><div className="dd-wrap dd-section dd-tool-promo">
      <div><h2>工程工具</h2><h3>2D 與 3D 圖模對照</h3>
        <p>梁對到柱子的哪一側？從平面圖切到立體模型，再回到同一個位置看清楚。</p>
        <Link href="/tools" className="dd-btn">開啟工程工具 <ArrowRight size={18} aria-hidden /></Link>
      </div>
      <Link href="/tools#demo" className="dd-art" aria-label="查看圖模對照範例">
        <Image src="/demo/joint.jpg" width={1920} height={1080} alt="同一組梁柱的立體示意" unoptimized />
      </Link>
    </div></section>
    <section className="dd-wrap dd-section dd-picked">
      <div><h2>產業洞察</h2><Link href="/insights" className="dd-text">所有文章 <ArrowRight size={18} aria-hidden /></Link></div>
      <div>{articles.slice(0,3).map(item => <Link key={item.href} href={item.href}>
        <div><time dateTime={item.date.replaceAll(".", "-")}>{item.date}</time><h3>{item.title}</h3></div>
        <ArrowUpRight size={20} aria-hidden /></Link>)}</div>
    </section>
    <section className="dd-wrap dd-section dd-consult" id="ask">
      <h2>找模板團隊，<br />先從圖面談起。</h2>
      <div><h3>正在規劃模板工程嗎？</h3><p>告訴我們工程地點、目前階段、預計時程和想確認的部位。第一次聯絡只需文字，不必附上整份圖檔。</p>
      <Ask className="dd-btn dd-gold">洽詢我的工程</Ask><Link className="dd-contact-link" href="/contact">其他聯絡資訊</Link></div>
    </section>
  </main>;
}
