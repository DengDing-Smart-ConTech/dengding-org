import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import "./brand.css";
import { SiteFrame } from "./components/Navbar";

export const metadata: Metadata = {
  title: "登鼎智慧工程 | DengDing Smart ConTech",
  description: "登鼎智慧工程 Smart Formwork System（SFS）智慧模板系統。",
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
    shortcut: "/favicon.svg",
    apple: "/DD-LOGO-small.png",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-Hant" className="antialiased">
      <body id="home">
        <SiteFrame>{children}</SiteFrame>
        {process.env.VERCEL_ENV === "production" && <Analytics />}
      </body>
    </html>
  );
}
