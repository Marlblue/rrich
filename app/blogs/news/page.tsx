import type { Metadata } from "next";
import { Suspense } from "react";
import { Banner } from "@/components/Banner";
import { ArticleList } from "@/components/Articles";

export const metadata: Metadata = { title: "Articles" };

export default function News() {
  return (
    <>
      <Banner title="Article" image="/img/dummy/story.jpg" />
      <section className="sec bg-3 pt-s">
        <div className="page-width">
          <Suspense fallback={null}>
            <ArticleList />
          </Suspense>
        </div>
      </section>
    </>
  );
}
