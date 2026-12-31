import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Banner } from "@/components/Banner";
import { CollectionView } from "@/components/Shop";
import { categories, getCategory } from "@/lib/products";

const SPECIAL: Record<string, { name: string; image: string }> = {
  all: { name: "All Products", image: "/img/dummy/hero-1.jpg" },
  "best-sellers": { name: "Best Sellers", image: "/img/dummy/shop-wide.jpg" },
};

const find = (slug: string) => SPECIAL[slug] ?? getCategory(slug);

export function generateStaticParams() {
  return [...Object.keys(SPECIAL), ...categories.map((c) => c.slug)].map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const c = find((await params).slug);
  return c ? { title: c.name } : {};
}

export default async function Collection({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = find(slug);
  if (!c) notFound();
  return (
    <>
      <Banner title={c.name} image={c.image} />
      <section className="sec bg-3 pt-s">
        <div className="page-width">
          <Suspense fallback={null}>
            <CollectionView slug={slug} />
          </Suspense>
        </div>
      </section>
    </>
  );
}
