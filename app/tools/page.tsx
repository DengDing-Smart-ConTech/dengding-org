import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Drawing, StartDemo } from "../components/Drawing";

export const metadata: Metadata = {
  title: "工程工具｜登鼎智慧工程",
  description: "切換預製 2D 平面、3D 梁柱、整棟模型及原圖疊合，對照梁柱相對位置。",
};

export default function EngineeringTools() {
  return <main className="dd-home dd-lab">
    <section className="dd-intro"><div className="dd-wrap dd-hero">
      <div><h1>工程工具</h1>
        <h2>2D 與 3D 圖模對照</h2>
        <p className="dd-lead">從平面圖找到梁柱交會處，切換立體視角，再疊回原圖。以下為預製範例，無須上傳圖檔。</p>
        <div className="dd-actions"><StartDemo>從平面圖開始</StartDemo>
          <Link href="/case-study" className="dd-btn">看工程實績</Link></div>
      </div>
      <Drawing />
    </div></section>
    <section className="dd-soft"><div className="dd-wrap dd-section dd-tools">
      <h2>規劃中的工具</h2>
      <div>
        <details><summary>自動配模<span>規劃中</span></summary>
          <p>預計以轉角牆為例，分開查看內外兩側的標準板排列，找出需要非標轉角件的位置。目前尚未開放運算。</p>
        </details>
        <details><summary>料表匯出<span>規劃中</span></summary>
          <p>預計從模型上的板號找到對應規格和數量，讓工務與現場逐項核對。目前尚未開放匯出。</p>
        </details>
        <Link href="/sfs" className="dd-text mt-5">了解 SFS 系統 <ArrowRight size={18} aria-hidden /></Link>
      </div>
    </div></section>
  </main>;
}
