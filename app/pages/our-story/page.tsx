import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Banner } from "@/components/Banner";

export const metadata: Metadata = { title: "Our Story" };

const TILES = [
  { title: "Fragrance", img: "/img/dummy/article-1.jpg", text: "Every scent is composed like a fine perfume, with top, heart and base notes that unfold from the first pump to the last rinse." },
  { title: "Gentleness", img: "/img/dummy/ba-after.jpg", text: "Mild, skin-friendly cleansers that leave the skin clean and comfortable, never tight or dry." },
  { title: "Craft", img: "/img/dummy/shop-big.jpg", text: "Made in East Java and registered with BPOM, in amber bottles designed to be kept on display." },
];

export default function OurStory() {
  return (
    <>
      <Banner title="Our Story" image="/img/dummy/hero-1.jpg" tone="deep">
        <div className="banner-brand">
          <span className="banner-logo"><Image src="/img/logo-rr.png" alt="" width={120} height={120} /></span>
          <span>R RICH</span>
        </div>
        <h1 className="banner-sub">The Art of Everyday Luxury</h1>
      </Banner>

      <section className="sec bg-3">
        <div className="page-width narrow center">
          <p>
            We believe luxury does not need a special occasion. It can live in the most ordinary part of the day: the shower. R RICH makes body care that
            feels indulgent to use every day, with scents composed like perfume, formulas that are gentle on the skin, and bottles worth keeping on display.
          </p>
        </div>
      </section>

      <section className="split">
        <div className="split-copy">
          <h2 className="title">Our Philosophy</h2>
          <p>Guided by our belief in <em>&ldquo;Luxury Rituals for Everyday Living&rdquo;</em>, we create products that turn a five-minute routine into a moment of calm, so every day ends feeling a little more cared for.</p>
        </div>
        <div className="split-media"><Image src="/img/dummy/story.jpg" alt="" fill sizes="(max-width: 749px) 100vw, 50vw" /></div>
      </section>
      <section className="split split-rev">
        <div className="split-copy">
          <h2 className="title">Our Purpose</h2>
          <p>Making everyday self-care feel richer, calmer and more meaningful, starting with Libre Ombre: lavender, warm amber and vanilla in an amber bottle with a black and gold label.</p>
        </div>
        <div className="split-media"><Image src="/img/dummy/shop-b.jpg" alt="" fill sizes="(max-width: 749px) 100vw, 50vw" /></div>
      </section>

      <section className="sec bg-3">
        <div className="page-width narrow center">
          <h2 className="statement">Because you deserve more than just clean.<br />You deserve care that feels like luxury.</h2>
          <p>Every R RICH product is made by PT Besindo Anugrah Sentosa in East Java and registered with BPOM (NA18260701632 for Libre Ombre).</p>
        </div>
      </section>

      <section className="tiles">
        {TILES.map((t) => (
          <div key={t.title} className="tile">
            <Image src={t.img} alt="" fill sizes="(max-width: 749px) 100vw, 33vw" />
            <div className="tile-copy">
              <h3>{t.title}</h3>
              <p>{t.text}</p>
            </div>
          </div>
        ))}
      </section>

      <section className="sec bg-3 center">
        <Link href="/collections/all" className="pill pill-dark">Shop now</Link>
      </section>
    </>
  );
}
