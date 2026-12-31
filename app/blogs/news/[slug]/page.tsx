import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArticleCard } from "@/components/Articles";
import { fmtDate, getArticle, sampleArticles } from "@/lib/content";

export function generateStaticParams() {
  return sampleArticles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const a = getArticle((await params).slug);
  return a ? { title: a.title, description: a.excerpt } : {};
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const a = getArticle((await params).slug);
  if (!a) notFound();
  const more = sampleArticles.filter((x) => x.slug !== a.slug);
  return (
    <>
      <article className="sec bg-3 pt-s">
        <div className="page-width prose">
          <nav className="crumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><Link href="/blogs/news">Article</Link></nav>
          <p className="meta">• <time dateTime={a.date}>{fmtDate(a.date)}</time></p>
          <h1 className="prose-title">{a.title}</h1>
          <div className="prose-img"><Image src={a.image} alt="" width={1000} height={600} priority /></div>
          {a.body.map((t, n) => <p key={n}>{t}</p>)}
          <div className="tags">{a.tags.map((t) => <Link key={t} href={`/blogs/news?tag=${encodeURIComponent(t)}`}>{t}</Link>)}</div>
        </div>
      </article>
      <section className="sec bg-3 pt-0">
        <div className="page-width">
          <div className="sec-head">
            <h2 className="title">More articles</h2>
            <Link href="/blogs/news" className="view-all">View all</Link>
          </div>
          <div className="articles">{more.map((m) => <ArticleCard key={m.slug} a={m} />)}</div>
        </div>
      </section>
    </>
  );
}
