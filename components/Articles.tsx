"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { articleTags, fmtDate, sampleArticles, type Article } from "@/lib/content";

export function ArticleCard({ a, dated = true }: { a: Article; dated?: boolean }) {
  return (
    <article className="article">
      <Link href={`/blogs/news/${a.slug}`} className="article-img"><Image src={a.image} alt="" width={1000} height={600} sizes="(max-width: 749px) 85vw, 33vw" /></Link>
      {dated && <p className="article-date">• {fmtDate(a.date)}</p>}
      <h3><Link href={`/blogs/news/${a.slug}`}>{a.title}</Link></h3>
      <p className="article-ex">{a.excerpt}</p>
      <div className="tags">{a.tags.map((t) => <Link key={t} href={`/blogs/news?tag=${encodeURIComponent(t)}`}>{t}</Link>)}</div>
    </article>
  );
}

export function ArticleList() {
  const params = useSearchParams();
  const router = useRouter();
  const tag = params.get("tag") ?? "";
  const list = tag ? sampleArticles.filter((a) => a.tags.includes(tag)) : sampleArticles;
  const go = (t: string) => router.replace(t ? `/blogs/news?tag=${encodeURIComponent(t)}` : "/blogs/news", { scroll: false });
  return (
    <>
      <div className="tabs" role="group" aria-label="Filter by topic">
        <button type="button" aria-pressed={!tag} onClick={() => go("")}>All</button>
        {articleTags.map((t) => <button key={t} type="button" aria-pressed={tag === t} onClick={() => go(t)}>{t}</button>)}
      </div>
      <div className="articles articles-grid">{list.map((a) => <ArticleCard key={a.slug} a={a} />)}</div>
    </>
  );
}
