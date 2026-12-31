import type { Metadata } from "next";
import { Suspense } from "react";
import { SearchResults } from "@/components/Search";

export const metadata: Metadata = { title: "Search" };

export default function Search() {
  return (
    <section className="sec bg-3 page-top">
      <div className="page-width">
        <h1 className="title">Search results</h1>
        <Suspense fallback={null}>
          <SearchResults />
        </Suspense>
      </div>
    </section>
  );
}
