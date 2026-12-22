"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { useRef, useState } from "react";
import { Jump } from "./Navbar";
import formwork from "../../public/SFS001.jpg";
import factory from "../../public/projects/Huaxin/case2-cover.jpg";
import housing from "../../public/projects/qiaozhong/case1-process.jpg";

const gallery = [
  {src: formwork, label: "SFS 系統模板", alt: "夕照下架設的鋼模板與支撐設施", href: "/sfs"},
  {src: factory, label: "華新能源電纜廠", alt: "華新能源海底電纜廠圓形設備基礎", href: "/case-study/huaxin"},
  {src: housing, label: "台糖橋中出租住宅", alt: "台糖橋中工地的模板與支撐系統", href: "/case-study/qiaozhong"},
];

export default function SiteHero() {
  const [position, setPosition] = useState(0);
  const start=useRef<[number,number] | null>(null);
  const photo=gallery[position];
  function step(by:number) {setPosition(p => (p + by + gallery.length) % gallery.length);}
  return <section className="dd-front" aria-label="登鼎工程影像" aria-roledescription="輪播"
    onTouchStart={e => {
      const pt=e.touches[0];
      start.current=e.touches.length===1 ? [pt.clientX,pt.clientY] : null;
    }}
    onTouchCancel={()=> {start.current=null;}}
    onTouchEnd={e=>{
      const xy=start.current;
      start.current=null;
      if(!xy || !e.changedTouches.length || e.touches.length) return;
      const pt=e.changedTouches[0],delta=pt.clientX-xy[0];
      if(Math.abs(delta)>50 && Math.abs(delta)>1.5*Math.abs(pt.clientY-xy[1])) step(delta<0 ? 1 : -1);
    }}>
    <Image key={photo.href} src={photo.src} priority={position===0} alt={photo.alt} fill sizes="100vw" className="dd-landscape" />
    <div className="dd-wrap dd-front-inner">
      <div className="dd-front-copy">
        <h1>系統模板工程<br />從規劃到施工</h1>
        <p>登鼎智慧工程整合 BIM 配模、系統模板與現場施工，服務集合住宅、工業廠房及公共建築。</p>
        <div className="dd-actions">
          <Jump href="/#cases" className="dd-btn dd-gold">看工程實績 <ArrowRight size={18} aria-hidden /></Jump>
          <Link href="/about" className="dd-btn">認識登鼎</Link>
        </div>
      </div>
      <div className="dd-carousel">
        <Link href={photo.href} aria-live="polite">{photo.label} <ArrowUpRight size={17} aria-hidden /></Link>
        <div className="dd-count" aria-hidden><span>0{position+1}</span><i /><span>03</span></div>
        <button type="button" aria-label="上一張工程影像" onClick={()=>step(-1)}><ArrowLeft size={20} /></button>
        <button type="button" aria-label="下一張工程影像" onClick={()=>step(1)}><ArrowRight size={20} /></button>
      </div>
    </div>
  </section>;
}
