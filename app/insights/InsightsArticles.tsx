"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useContext } from "react";
import { FilterState } from "../components/Navbar";

type Article = { category: string; title: string; excerpt: string; href: string; date: string };

export default function InsightsArticles({ articles }: { articles: Article[] }) {
  const {category, select} = useContext(FilterState);
  const categories = [null, ...new Set(articles.map(article => article.category))];
  const list = articles.filter(article => !category || article.category === category);
  return <div className="dd-wrap dd-reading">
    <div className="dd-views" role="group" aria-label="篩選文章">
      {categories.map(c => <button key={c ?? "all"} type="button" aria-pressed={c === category}
        aria-controls="insights-results" onClick={() => select(c)}>{c ?? "全部文章"}</button>)}
    </div>
    <p className="sr-only" role="status">{category ?? "全部文章"}，共 {list.length} 篇</p>
    <div id="insights-results">{list.map(article =>
      <Link key={article.href} className="dd-entry" href={article.href}>
        <div><time dateTime={article.date.replaceAll(".", "-")}>{article.date}</time><span>{article.category}</span></div>
        <div><h2>{article.title}</h2><p>{article.excerpt}</p></div>
        <ArrowRight size={22} aria-hidden />
      </Link>)}
    </div>
  </div>;
}
