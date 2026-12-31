"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { products } from "@/lib/products";
import { ProductCard } from "./Home";

export function SearchResults() {
  const q = (useSearchParams().get("q") ?? "").trim();
  const n = q.toLowerCase();
  const list = products.filter((p) => [p.name, p.line, p.short, p.tag.label, ...p.notes.map((x) => x.name)].join(" ").toLowerCase().includes(n));
  return (
    <>
      <p className="facet-count search-count">{list.length} result{list.length === 1 ? "" : "s"} for &ldquo;{q}&rdquo;</p>
      {list.length ? (
        <div className="grid grid-5">{list.map((p) => <ProductCard key={p.slug} p={p} plain />)}</div>
      ) : (
        <div className="empty">
          <p>No products match your search. Try another word.</p>
          <Link href="/collections/all" className="pill pill-dark">View all products</Link>
        </div>
      )}
    </>
  );
}
