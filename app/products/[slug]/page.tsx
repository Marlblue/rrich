import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductDetail } from "@/components/Shop";
import { ProductCard } from "@/components/Home";
import { getProduct, products } from "@/lib/products";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = getProduct((await params).slug);
  return p ? { title: p.name, description: p.short, openGraph: { images: [p.images[0].src] } } : {};
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const p = getProduct((await params).slug);
  if (!p) notFound();
  const related = products.filter((x) => x.slug !== p.slug).slice(0, 5);
  return (
    <>
      <section className="sec bg-3 pt-s">
        <div className="page-width">
          <ProductDetail p={p} />
        </div>
      </section>
      <section className="sec bg-3 pt-0">
        <div className="page-width">
          <h2 className="title title-mixed">You may also like</h2>
          <div className="grid grid-5">
            {related.map((r) => <ProductCard key={r.slug} p={r} plain />)}
          </div>
        </div>
      </section>
    </>
  );
}
