import InlineFilm from "../components/InlineFilm";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function SFSPage() {
  return <main>
    <div className="dd-intro"><div className="dd-wrap dd-hero dd-subhero">
      <div><h1><span>SFS</span> 智慧模板系統</h1>
        <p className="dd-lead">登鼎從施工圖開始規劃，把標準模板用在重複的區域，轉角與特殊節點再搭配專利非標嵌補件。</p>
        <div className="dd-actions"><Link className="dd-btn dd-gold" href="/case-study">看工程實績 <ArrowRight size={18} aria-hidden /></Link>
          <Link className="dd-btn" href="/tools#demo">看圖模對照</Link></div>
      </div>
      <figure><div className="dd-cap"><strong>從 BIM 規劃到現場教學</strong></div>
      <InlineFilm src="/videos/watermarked_v3_gold.mp4" poster="/SFS001.jpg" label="播放施工導入流程" duration="01:03" />
      <figcaption className="dd-legend">施工前先規劃模板配置、特殊節點與施工介面，讓現場人員看懂組裝方式與順序。</figcaption></figure>
    </div></div>
    <div className="dd-soft"><div className="dd-wrap dd-section dd-services">
      {[
              ["智慧模板規劃", "將圖面轉換為模板配置方案，降低人工配模時間與現場錯誤。"],
              ["系統模板導入", "以可重複使用的標準化模板，降低木模依賴並提升施工效率。"],
              ["專利非標嵌補件", "處理台灣建築高度客製化下的非標準區域，讓系統模板更容易落地。"],
            ].map(([title, desc]) => (
              <div key={title} className="dd-service">
                <h3 className="text-xl font-semibold mb-3 text-[#fbec96]">{title}</h3>
                <p className="text-white/60 leading-7">{desc}</p>
              </div>
            ))}
    </div></div>
    <div className="dd-wrap dd-section dd-stack-wrap">
      <h2 className="text-3xl font-semibold mb-8">
              五層智慧模板架構
            </h2>

            <div className="dd-stack">
              {[
                ["01", "實體施工基礎", "以智慧系統模板與專利模組化構件，建立可標準化、可循環利用的施工基礎。"],
                ["02", "施工數位化", "將現場經驗轉化為可記錄、可追蹤、可複製的施工流程。"],
                ["03", "智慧配模引擎", "透過數位化配模與最佳化邏輯，降低材料、人力與設計變更成本。"],
                ["04", "施工管理平台", "整合案場、人力、材料與施工資料，形成智慧工程管理基礎。"],
                ["05", "工程數據飛輪", "每一個案場持續回饋資料，讓系統越做越準、越做越有效率。"],
              ].map(([no, title, desc]) => (
                <div key={no} className="flex gap-5 border-t border-white/20 py-6">
                  <div className="text-[#fbec96] font-semibold">{no}</div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">{title}</h3>
                    <p className="text-white/60 leading-7">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
    </div>
  </main>;
}
