import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Ask } from "./Navbar";
import qiaozhong from "../../public/projects/qiaozhong/case1-hero.jpg";
import huaxin from "../../public/projects/Huaxin/case2-cover.jpg";
import school from "../../public/projects/kaoke-school/case3-cover.jpg";

export const projects = [
  { slug: "qiaozhong", name: "台糖橋中出租集合住宅", photo: qiaozhong, tab: "集合住宅",
    facts: "高雄市　·　地上 6 層、地下 1 層", subject: "非直角牆怎麼收邊？",
    description: "在轉角與特殊節點，用 SFS 系統模板搭配專利嵌補件，處理非直角牆體的收邊。"},
  { slug: "huaxin", name: "華新能源離岸風電海底電纜廠", photo: huaxin, tab: "工業廠房",
    facts: "高雄市　·　圓形設備基礎", subject: "三千多個點，怎麼定位？",
    description: "設備基礎有超過 3,200 個定位點。看看精密定位治具與模板系統如何搭配。"},
  { slug: "kaoke-school", name: "高科實校", photo: school, tab: "公共校舍",
    facts: "高雄市橋頭區　·　4 層校舍", subject: "如何做到無木模收邊？",
    description: "從國高中校舍的全系統鋼模規劃到施工，了解 BIM 如何協助配置與現場整合。"},
];

export function ProjectIntro({slug}: {slug: string}) {
  const project = projects.find(p => p.slug === slug)!;
  return <div className="dd-intro"><div className="dd-wrap dd-hero dd-subhero">
    <div>
      <Link className="dd-text dd-back" href="/case-study"><ArrowLeft size={18} aria-hidden />全部工程實績</Link>
      <h1>{slug === "huaxin" ? <><span className="dd-name">華新能源</span>離岸風電海底電纜廠</> : project.name}</h1>
      <p className="dd-lead">{project.description}</p>
      <span className="dd-location">{project.facts}</span>
    </div>
    <figure>
      <div className="dd-cap"><strong>{project.subject}</strong></div>
      <div className="dd-art"><Image priority sizes="(max-width:990px) 90vw, 51vw" src={project.photo} alt={project.name + (slug === "kaoke-school" ? " BIM 示意圖" : "工程影像")} /></div>
      <nav className="dd-views" aria-label="切換工程案例">
        {projects.map(p => <Link key={p.slug} href={"/case-study/"+p.slug} aria-current={p.slug === slug ? "page" : undefined}>{p.tab}</Link>)}
      </nav>
      <figcaption className="dd-legend"><span>{slug === "kaoke-school" ? "校舍 BIM 示意圖" : project.name}</span><Ask className="dd-text">洽詢我的工程</Ask></figcaption>
    </figure>
  </div></div>;
}

export function ProjectList() {
  return <main>
    <div className="dd-intro"><div className="dd-wrap dd-title">
      <h1>工程實績</h1><p>從住宅的非直角牆到廠房的設備基礎，看看模板在不同案場的做法。</p>
    </div></div>
    <div className="dd-wrap dd-project-list">
      {projects.map((p,i) => <Link key={p.slug} href={"/case-study/"+p.slug} className="dd-project">
        <div className="dd-art"><Image src={p.photo} alt={p.name + (i === 2 ? " BIM 示意圖" : "")} priority={i===0} sizes="(max-width:990px) 90vw, 48vw" /></div>
        <div><h2>{p.name}</h2><span className="dd-location">{p.tab}　·　{p.facts}</span>
        <p>{p.description}</p>
        <span className="dd-text">查看案例 <ArrowRight size={18} aria-hidden /></span></div>
      </Link>)}
    </div>
  </main>;
}
