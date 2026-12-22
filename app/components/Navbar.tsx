"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { createContext, useContext, useRef, useState, useEffect } from "react";
import { ArrowRight, Menu, X, Copy, ArrowUp } from "lucide-react";

const navItems = [
  ["關於登鼎", "/about"], ["工程實績", "/case-study"], ["SFS 系統", "/sfs"],
  ["工程工具", "/tools"], ["產業洞察", "/insights"],
];

function Brand() {
  return <Link href="/" className="dd-brand" aria-label="登鼎智慧工程首頁">
    <Image src="/DD-LOGO-small.png" alt="" width={55} height={50} unoptimized />
    <span>登鼎智慧工程<small>DengDing Smart ConTech</small></span>
  </Link>;
}

const Inquiry = createContext<(topic?: string) => void>(() => {});
export const DemoState = createContext<{ index: number; choose: (n: number) => void }>({ index: 1, choose: () => {} });
export const views = ["2D 平面", "3D 梁柱", "整棟模型", "回看原圖"];
export const FilterState = createContext<{category: string | null; select: (value: string | null) => void}>({ category: null, select: () => {} });

export function Ask({ children, topic, className }: {
  children: React.ReactNode; topic?: string; className?: string;
}) {
  const ask = useContext(Inquiry);
  return <button className={className} type="button" onClick={() => ask(topic)}>{children}<ArrowRight size={18} aria-hidden /></button>;
}

// In-page jumps leave history to the browser so Back returns to the link the visitor used.
export function Jump({href, children, className, onJump}: {
  href: string; children: React.ReactNode; className?: string; onJump?: () => void;
}) {
  return <Link href={href} className={className} onClick={event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
    const link = event.currentTarget;
    if (link.pathname !== location.pathname || !link.hash) return;
    const target = document.getElementById(link.hash.slice(1));
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({block: "start"});
    if (onJump) onJump();
    else {
      if (!target.hasAttribute("tabindex")) target.tabIndex = -1;
      target.focus({preventScroll: true});
    }
  }}>{children}</Link>;
}

function Navbar() {
  const page = usePathname();
  const [open, setOpen] = useState(false);
  const menu = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!open) return;
    function close(event: PointerEvent | FocusEvent) {
      if (!header.current?.contains(event.target as Node)) setOpen(false);
    }
    function escape(event: KeyboardEvent) {
      if (event.key === "Escape") { setOpen(false); menu.current?.focus(); }
    }
    document.addEventListener("pointerdown", close);
    document.addEventListener("focusin", close);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("focusin", close);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);
  return <header className="dd-header" ref={header}>
    <nav className="dd-wrap" aria-label="主要導覽" onClick={(event) => {
      if ((event.target as Element).closest("a,.dd-call")) setOpen(false);
    }}>
      <Brand />
      <div id="dd-links" className={open ? "dd-links is-open" : "dd-links"}>
        {navItems.map(([label,href]) => href.includes("#") ? <Jump key={href} href={href}>{label}</Jump> : <Link key={href} href={href}
          aria-current={page === href || page.startsWith(href + "/") ? "page" : undefined}>{label}</Link>)}
      </div>
      <Ask className="dd-call">工程洽詢</Ask>
      <button type="button" ref={menu} className="dd-menu" aria-controls="dd-links" aria-expanded={open}
        onClick={() => setOpen(!open)} aria-label={open ? "關閉選單" : "開啟選單"}>{open ? <X /> : <Menu />}</button>
    </nav>
  </header>;
}

const email = "contact@dengding.org";
export function MailActions({ topic }: { topic: string }) {
  const [status, setStatus] = useState("");
  const subject = encodeURIComponent("模板工程洽詢｜" + topic);
  const body = encodeURIComponent(["登鼎您好，我想討論「" + topic + "」。","","工程地點：","目前階段與預計時程：","想確認的部位或問題：","聯絡方式："].join("\r\n"));
  return <div className="dd-mail">
    <a className="dd-btn dd-gold" href={"mailto:" + email + "?subject=" + subject + "&body=" + body}>開啟洽詢郵件 <ArrowRight size={18} aria-hidden /></a>
    <div className="dd-address"><span>{email}</span>
      <button type="button" onClick={async () => {
        try { await navigator.clipboard.writeText(email); setStatus("已複製信箱"); }
        catch { setStatus("請選取上方信箱手動複製"); }
      }}><Copy size={16} aria-hidden />複製信箱</button>
    </div>
    <small role="status">{status}</small>
  </div>;
}

export function SiteFrame({ children }: { children: React.ReactNode }) {
  const page = usePathname();
  const [index, choose] = useState(1);
  const [category, select] = useState<string | null>(null);
  const [topic, setTopic] = useState("");
  const dialog = useRef<HTMLDialogElement>(null);
  const isHome = page === "/";
  useEffect(() => {
    // An entry hash must not override the browser's scroll position on Back.
    function rememberPosition(event: MouseEvent) {
      const link = event.target instanceof Element ? event.target.closest("a") : null;
      if (!link || !location.hash || event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey || event.button !== 0) return;
      if (link.origin !== location.origin || link.pathname === location.pathname || link.target || link.download) return;
      window.history.replaceState(null, "", location.pathname + location.search);
    }
    document.addEventListener("click", rememberPosition, true);
    return () => document.removeEventListener("click", rememberPosition, true);
  }, []);
  function inquire(label?: string) {
    const heading = document.querySelector("main h1")?.textContent?.replace(/\s+/g, " ").trim();
    setTopic(label || (page === "/tools" ? views[index] + "範例" : isHome ? "系統模板工程" : heading || "模板工程"));
    dialog.current?.showModal();
  }
  return <DemoState.Provider value={{ index, choose }}><Inquiry.Provider value={inquire}>
    <Navbar key={page} />
    <FilterState.Provider value={{category, select}}>
      <div className={isHome || page === "/tools" ? "dd-home" : "dd-content"} id="content">{children}</div>
    </FilterState.Provider>
    {!isHome && page !== "/contact" && <aside className="dd-wrap dd-next">
      <div><p>想討論手上的工程？</p><span>說明工程階段與想確認的部位，讓我們從圖面談起。</span></div>
      <Ask className="dd-btn dd-gold">洽詢我的工程</Ask>
    </aside>}
    <footer className="dd-footer"><div className="dd-wrap">
      <Brand />
      <div><Link href="/insights">產業洞察</Link><Link href="/about">關於登鼎</Link>
        <Link href="/contact">聯絡我們</Link><Jump href={page+"#home"}>回到頁首 <ArrowUp size={16} aria-hidden /></Jump></div>
    </div></footer>
    <dialog ref={dialog} aria-labelledby="inquiry-heading" className="dd-dialog"
      onClick={e => {if(e.target === e.currentTarget) e.currentTarget.close();}}>
      <div>
        <button type="button" aria-label="關閉洽詢" className="dd-close" onClick={() => dialog.current?.close()}><X /></button>
        <h2 id="inquiry-heading">洽詢我的工程</h2>
        <p className="dd-topic">{topic}</p>
        <p>我們會將目前主題帶入郵件。請簡述工程地點、時程與想討論的部位，第一次聯絡不必附上整份圖檔。</p>
        <MailActions key={topic} topic={topic} />
      </div>
    </dialog>
  </Inquiry.Provider></DemoState.Provider>;
}
