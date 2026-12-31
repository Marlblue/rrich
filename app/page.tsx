import Image from "next/image";
import Link from "next/link";
import { sampleArticles } from "@/lib/content";
import { ArticleCard } from "@/components/Articles";
import { BeforeAfter, bestSellers, Categories, FeaturedIn, ForYou, Marquee, ProductRail, ShoppableGrid, Slideshow, Testimonials, VideoBlock } from "@/components/Home";

export default function Home() {
  return (
    <>
      <Slideshow />

      <section className="sec bg-1" aria-labelledby="best-h">
        <div className="page-width">
          <h2 id="best-h" className="title">Discover Best Sellers</h2>
          <ProductRail items={bestSellers} />
        </div>
      </section>

      <section className="story" aria-labelledby="story-h">
        <div className="story-media"><Image src="/img/dummy/story.jpg" alt="" fill sizes="(max-width: 749px) 100vw, 50vw" /></div>
        <div className="story-copy">
          <h2 id="story-h" className="title">Our Story</h2>
          <p className="story-lead">Born from the belief that luxury should not have to wait for a special occasion.</p>
          <p>
            R RICH creates body care that feels indulgent to use every day: scents composed like perfume, formulas that are gentle on the skin, and amber
            bottles worth keeping on display. It all begins with Libre Ombre, our signature luxury body wash.
          </p>
          <Link href="/pages/our-story" className="pill pill-white pill-sm">Read more</Link>
        </div>
      </section>

      <section className="sec bg-2" aria-labelledby="cat-h">
        <div className="page-width">
          <h2 id="cat-h" className="title">Shop by Categories</h2>
          <Categories />
        </div>
      </section>

      <section className="sec bg-2 pt-0" aria-label="Shop the look">
        <div className="page-width"><ShoppableGrid /></div>
      </section>

      <section className="sec bg-2 pt-0" aria-label="Before and after">
        <div className="page-width"><BeforeAfter /></div>
      </section>

      <section className="sec bg-1" aria-label="For you">
        <div className="page-width"><ForYou /></div>
      </section>

      <Marquee items={["Perfume-grade scent", "BPOM registered", "Paraben-free", "SLS-free", "Made in Indonesia", "Long-lasting fragrance", "Luxury amber bottle", "Rich soft lather"]} />

      <VideoBlock />

      <section className="sec bg-3" aria-label="Testimonial">
        <div className="page-width"><Testimonials /></div>
      </section>

      <section className="sec bg-3 pt-0" aria-labelledby="press-h">
        <div className="page-width">
          <h2 id="press-h" className="title">Featured In</h2>
          <FeaturedIn />
        </div>
      </section>

      <section className="sec bg-3 pt-0" aria-labelledby="art-h">
        <div className="page-width">
          <div className="sec-head">
            <h2 id="art-h" className="title">Articles</h2>
            <Link href="/blogs/news" className="view-all">View all</Link>
          </div>
          <Articles />
        </div>
      </section>
    </>
  );
}

function Articles() {
  return <div className="articles">{sampleArticles.map((a) => <ArticleCard key={a.slug} a={a} dated={false} />)}</div>;
}
