"use client";

import Image from "next/image";
import { useContext, useRef } from "react";
import { ArrowRight } from "lucide-react";
import { Ask, DemoState, Jump, views } from "./Navbar";

const examples = [
  ["plan","施工平面圖中的梁和柱","圖上左側的長條是梁，右側的矩形是柱。先看這支梁落在柱子的哪一側。"],
  ["joint","金色梁與白色柱的立體模型","金色是梁，白色是柱。切換到平面圖，看看兩者的邊線怎麼對。"],
  ["tower","整棟建築模型拉遠示意","從一組梁柱拉遠，看整棟建築的結構。樓層與部分構件經過簡化。"],
  ["overlay","梁柱俯視疊合對照","回到正上方看。這支梁在平面圖上的上緣和柱子的上緣對齊。"],
];

export function StartDemo({ children, plain=false }: { children: React.ReactNode; plain?: boolean }) {
  const {choose} = useContext(DemoState);
  return <Jump className={plain ? "dd-text" : "dd-btn dd-gold"} href="/tools#demo" onJump={() => {
    choose(0);
    document.getElementById("view-0")?.focus({preventScroll:true});
  }}>{children}<ArrowRight size={18} aria-hidden /></Jump>;
}

export function Drawing() {
  const {index, choose} = useContext(DemoState);
  const [file, alt, description] = examples[index];
  const swipe = useRef<{x: number; y: number} | null>(null);
  return <figure id="demo" aria-label="同一組梁柱位置對照">
    <div className="dd-cap"><strong>梁對到柱子的哪一側？</strong><span>點選切換視角</span></div>
    <div className="dd-art" onTouchStart={e => {
      const t=e.touches[0];
      swipe.current = e.touches.length === 1 ? {x:t.clientX, y:t.clientY} : null;
    }} onTouchCancel={() => {swipe.current=null;}} onTouchEnd={e => {
      const start = swipe.current;
      swipe.current=null;
      if (!start || e.touches.length || !e.changedTouches.length) return;
      const t=e.changedTouches[0], dx=t.clientX-start.x, dy=t.clientY-start.y;
      if (Math.abs(dx)>42 && Math.abs(dx)>Math.abs(dy)*1.6) {
        choose((index + (dx < 0 ? 1 : -1) + views.length) % views.length);
      }
    }}><Image key={file} alt={alt} src={"/demo/" + file + ".jpg"} width={1920} height={1080} unoptimized loading="eager" /></div>
    <div className="dd-views" role="group" aria-label="切換示範視角">
      {views.map((label,i) => <button key={label} type="button" id={"view-"+i} aria-pressed={i === index}
        onClick={() => choose(i)} onKeyDown={e => {
          if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
          e.preventDefault();
          const next = (i + (e.key === "ArrowRight" ? 1 : views.length-1)) % views.length;
          choose(next);
          document.getElementById("view-"+next)?.focus();
        }}>{label}</button>)}
    </div>
    <figcaption className="dd-legend"><div><p aria-live="polite">{description}</p>
      <small>示意圖僅供比對位置，尺寸與施工請依核定圖說。</small></div>
      <Ask className="dd-text">洽詢我的工程</Ask></figcaption>
  </figure>;
}
