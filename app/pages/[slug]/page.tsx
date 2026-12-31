import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { infoPages } from "@/lib/content";

export function generateStaticParams() {
  return Object.keys(infoPages).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = infoPages[(await params).slug];
  return p ? { title: p.title } : {};
}

export default async function InfoPage({ params }: { params: Promise<{ slug: string }> }) {
  const p = infoPages[(await params).slug];
  if (!p) notFound();
  return (
    <section className="sec bg-3 page-top">
      <div className="page-width narrow">
        <nav className="crumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><span>{p.title}</span></nav>
        <h1 className="title">{p.title}</h1>
        <p className="lead">{p.intro}</p>
        {p.body.map((t, n) => <p key={n}>{t}</p>)}
      </div>
    </section>
  );
}
