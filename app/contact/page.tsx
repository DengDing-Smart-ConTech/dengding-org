import { MailActions } from "../components/Navbar";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function ContactPage() {
  return <main className="dd-wrap dd-contact-page">
    <section>
      <h1>工程合作洽詢</h1>
      <p>歡迎營造公司、建設公司、建築師、模主與工班，就 SFS 系統模板、工程導入與合作方式與我們聯繫。</p>
      <Link href="/" className="dd-text"><ArrowLeft size={18} aria-hidden /> 回到首頁</Link>
    </section>
    <section><h2>登鼎智慧工程</h2><p>DengDing Smart ConTech<br />Smart Formwork System<br />高雄市，臺灣</p>
      <MailActions topic="工程合作洽詢" />
    </section>
  </main>;
}
