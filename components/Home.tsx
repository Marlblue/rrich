"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { categories, getProduct, products, rupiah, type Product } from "@/lib/products";
import { sampleReviews } from "@/lib/content";
import { useCart } from "./Cart";
import { IconArrowLeft, IconArrowRight, IconPlay, IconStar } from "./Icons";

/* ---------- shared carousel controls (round arrows + segment bar) ---------- */

function Controls({ index, count, onPrev, onNext, onGo, tone = "dark" }: { index: number; count: number; onPrev: () => void; onNext: () => void; onGo?: (i: number) => void; tone?: "dark" | "light" }) {
  return (
    <div className={`ctrl ctrl-${tone}`}>
      <button type="button" className="ctrl-btn" onClick={onPrev} aria-label="Previous">
        <IconArrowLeft size={18} />
      </button>
      <div className="ctrl-bars">
        {Array.from({ length: count }, (_, n) => (
          <button key={n} type="button" className={n === index ? "is-active" : ""} aria-label={`Go to slide ${n + 1}`} aria-current={n === index} onClick={() => onGo?.(n)} />
        ))}
      </div>
      <button type="button" className="ctrl-btn" onClick={onNext} aria-label="Next">
        <IconArrowRight size={18} />
      </button>
    </div>
  );
}

/* ---------- Slideshow ---------- */

const SLIDES = [
  { img: "/img/dummy/hero-1.jpg", title: "The Luxury Body Wash Collection", body: "Lavender, amber and musk in a premium amber bottle.", cta: "Shop now", href: "/collections/body-wash", price: { now: 66650, was: 89000 }, dark: false, pos: "85% 45%" },
  { img: "/img/dummy/hero-2.jpg", title: "A Gift That Feels Like Luxury", body: "The Coffret Libre Gift Set: three favourite scents in one box.", cta: "Shop gift set", href: "/products/coffret-libre-gift-set", price: { now: 179000, was: 240000 }, dark: false, pos: "80% 30%" },
  { img: "/img/dummy/hero-3.jpg", title: "New Scents for Every Day", body: "Verte Figue Hand Wash and Bleu Marine Body Wash are here.", cta: "Discover", href: "/collections/all", price: null, dark: false, pos: "95% 50%" },
];

const short = (n: number) => rupiah(n).replace(",00", "");

export function Slideshow() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const go = useCallback((d: number) => setI((v) => (v + d + SLIDES.length) % SLIDES.length), []);
  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => go(1), 6000);
    return () => clearTimeout(t);
  }, [i, paused, go]);

  return (
    <section className="hero" aria-roledescription="carousel" aria-label="Promo"
      onFocus={(e) => setPaused(e.target.matches(":focus-visible"))}
      onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setPaused(false); }}>
      {SLIDES.map((s, n) => (
        <div key={n} className={`hero-slide ${n === i ? "is-active" : ""} ${s.dark ? "on-dark" : "on-light"}`} aria-hidden={n !== i} inert={n !== i}>
          <Image src={s.img} alt="" fill priority={n === 0} sizes="100vw" className="hero-img" style={{ objectPosition: s.pos }} />
          <div className="page-width hero-copy">
            {n === 0 ? <h1 className="hero-title">{s.title}</h1> : <h2 className="hero-title">{s.title}</h2>}
            <p className="hero-body">{s.body}</p>
            <div className="hero-actions">
              <Link href={s.href} className="pill pill-white">{s.cta}</Link>
              {s.price && (
                <span className="hero-price">
                  <s>{short(s.price.was)}</s>
                  <strong>{short(s.price.now)}</strong>
                </span>
              )}
            </div>
          </div>
        </div>
      ))}
      <div className="hero-ctrl">
        <Controls index={i} count={SLIDES.length} onPrev={() => go(-1)} onNext={() => go(1)} onGo={setI} />
      </div>
    </section>
  );
}

/* ---------- Product card (square image, badges, collection tag, title + price below) ---------- */

export function ProductCard({ p, priority = false, plain = false }: { p: Product; priority?: boolean; plain?: boolean }) {
  const { add } = useCart();
  const isCut = p.images[0].src.endsWith(".png");
  return (
    <article className={plain ? "card card-plain" : "card"}>
      <Link href={`/products/${p.slug}`} className="card-media">
        <span className="card-badges">
          {p.badges.map((b) => <span key={b.label} className={`badge badge-${b.tone}`}>{b.label}</span>)}
        </span>
        <Image src={p.images[0].src} alt={p.images[0].alt} width={p.images[0].width} height={p.images[0].height} className={`card-img ${isCut ? "is-cut" : "is-scene"}`} sizes="(max-width: 749px) 50vw, 25vw" priority={priority} />
        <span className="card-tag" style={{ background: p.tag.color }}>{p.tag.label}</span>
      </Link>
      <button type="button" className="card-quick" onClick={() => add(p.slug)}>Add to cart</button>
      <h3 className="card-title"><Link href={`/products/${p.slug}`}>{p.name}</Link></h3>
      <p className="card-price">
        {p.fromPrice && <span>From </span>}
        {rupiah(p.price)}
        {p.compareAt && <s>{rupiah(p.compareAt)}</s>}
      </p>
    </article>
  );
}

export function ProductRail({ items }: { items: Product[] }) {
  return (
    <div className="rail">
      {items.map((p, n) => <ProductCard key={p.slug} p={p} priority={n < 2} />)}
    </div>
  );
}

/* ---------- Shop by categories ---------- */

export function Categories() {
  return (
    <div className="cats">
      {categories.map((c) => (
        <Link key={c.slug} href={`/collections/${c.slug}`} className="cat">
          <span className="cat-img"><Image src={c.image} alt="" width={800} height={800} sizes="(max-width: 749px) 50vw, 25vw" /></span>
          <span className="cat-name">{c.name}</span>
        </Link>
      ))}
    </div>
  );
}

/* ---------- Shoppable image grid ---------- */

type Spot = { x: number; y: number; slug: string };
const SHOP_TILES: { img: string; cls: string; spots: Spot[] }[] = [
  { img: "/img/dummy/shop-big.jpg", cls: "big", spots: [{ x: 31, y: 58, slug: "aqua-musk-shower-gel-300ml" }, { x: 52, y: 58, slug: "libre-ombre-body-wash-300ml" }, { x: 73, y: 58, slug: "rouge-santal-body-wash-300ml" }] },
  { img: "/img/dummy/shop-a.jpg", cls: "a", spots: [{ x: 50, y: 58, slug: "bleu-marine-body-wash-300ml" }] },
  { img: "/img/dummy/shop-b.jpg", cls: "b", spots: [{ x: 50, y: 58, slug: "violette-iris-shampoo-300ml" }] },
  { img: "/img/dummy/shop-wide.jpg", cls: "wide", spots: [{ x: 36, y: 73, slug: "violette-iris-shampoo-300ml" }, { x: 48, y: 73, slug: "libre-ombre-body-wash-300ml" }, { x: 71, y: 73, slug: "bleu-marine-body-wash-300ml" }] },
];

export function ShoppableGrid() {
  const [open, setOpen] = useState<string | null>(null);
  const { add } = useCart();
  return (
    <div className="shop-grid">
      {SHOP_TILES.map((t, ti) => (
        <div key={ti} className={`shop-tile shop-${t.cls}`}>
          <Image src={t.img} alt="" fill sizes="(max-width: 749px) 100vw, 50vw" />
          {t.spots.map((s, si) => {
            const id = `${ti}-${si}`;
            const p = getProduct(s.slug)!;
            return (
              <div key={id} className="hotspot" style={{ left: `${s.x}%`, top: `${s.y}%` }}>
                <button type="button" className={`dot ${open === id ? "is-open" : ""}`} aria-label={p.name} aria-expanded={open === id} onClick={() => setOpen(open === id ? null : id)}>
                  <span />
                </button>
                {open === id && (
                  <div className={`hot-card ${s.x > 60 ? "left" : ""}`} role="dialog" aria-label={p.name}>
                    <Image src={p.images[0].src} alt="" width={p.images[0].width} height={p.images[0].height} />
                    <div>
                      <Link href={`/products/${p.slug}`}>{p.name}</Link>
                      <p>{rupiah(p.price)}</p>
                      <button type="button" onClick={() => add(p.slug)}>+ Add to cart</button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
}

/* ---------- Before / after slides ---------- */

const BA = [
  { title: "Results you can feel in every rinse.", body: "We believe in essentials that truly work: a gentle formula that cleanses without drying, with a luxurious scent that stays long after your shower.", before: "/img/dummy/ba-before.jpg", after: "/img/dummy/ba-after.jpg" },
  { title: "From routine to ritual.", body: "Lavender, amber and vanilla turn five minutes in the shower into real rest.", before: "/img/dummy/shop-b.jpg", after: "/img/dummy/story.jpg" },
];

export function BeforeAfter() {
  const [i, setI] = useState(0);
  const [v, setV] = useState(50);
  const s = BA[i];
  return (
    <div className="ba-wrap">
      <div className="ba">
        <div className="ba-copy">
          <h2 className="ba-title">{s.title}</h2>
          <p>{s.body}</p>
          <Link href="/collections/all" className="pill pill-white">Shop now</Link>
        </div>
        <div className="ba-media" style={{ ["--split" as string]: `${v}%` }}>
          <Image src={s.after} alt="After" fill sizes="(max-width: 749px) 100vw, 50vw" className="ba-img" />
          <div className="ba-before"><Image src={s.before} alt="Before" fill sizes="(max-width: 749px) 100vw, 50vw" className="ba-img" /></div>
          <span className="ba-line" aria-hidden="true" />
          <span className="ba-handle" aria-hidden="true"><IconArrowLeft size={12} /><IconArrowRight size={12} /></span>
          <span className="ba-tag l">Before</span>
          <span className="ba-tag r">After</span>
          <input type="range" min={0} max={100} value={v} onChange={(e) => setV(+e.target.value)} aria-label="Drag to compare before and after" />
        </div>
      </div>
      <Controls index={i} count={BA.length} onPrev={() => setI((i + BA.length - 1) % BA.length)} onNext={() => setI((i + 1) % BA.length)} onGo={setI} tone="light" />
    </div>
  );
}

/* ---------- For you (lookbook card + product carousel) ---------- */

const LOOKS = [
  { name: "Body Care", img: "/img/dummy/foryou.jpg", items: ["rouge-santal-body-wash-300ml", "aqua-musk-shower-gel-300ml", "libre-ombre-body-wash-300ml", "bleu-marine-body-wash-300ml"] },
  { name: "Hand Care", img: "/img/dummy/cat-hand.jpg", items: ["verte-figue-hand-wash-500ml", "libre-ombre-body-wash-300ml", "coffret-libre-gift-set"] },
  { name: "Hair Care", img: "/img/dummy/shop-b.jpg", items: ["violette-iris-shampoo-300ml", "aqua-musk-shower-gel-300ml"] },
];

export function ForYou() {
  const [l, setL] = useState(0);
  const track = useRef<HTMLDivElement>(null);
  const [prog, setProg] = useState(0);
  const look = LOOKS[l];
  const items = look.items.map((s) => getProduct(s)!);
  useEffect(() => {
    track.current?.scrollTo({ left: 0 });
    setProg(0);
  }, [l]);
  const scroll = (d: number) => track.current?.scrollBy({ left: d * (track.current.clientWidth / 2), behavior: "smooth" });
  return (
    <div className="foryou">
      <div className="look-card">
        <div className="look-photo"><Image src={look.img} alt="" width={700} height={700} sizes="(max-width: 749px) 80vw, 25vw" /></div>
        <div className="look-nav">
          <button type="button" className="ctrl-btn ghost" onClick={() => setL((l + LOOKS.length - 1) % LOOKS.length)} aria-label="Previous collection"><IconArrowLeft size={18} /></button>
          <span className="look-name">{look.name}</span>
          <button type="button" className="ctrl-btn ghost" onClick={() => setL((l + 1) % LOOKS.length)} aria-label="Next collection"><IconArrowRight size={18} /></button>
        </div>
      </div>
      <div className="foryou-list">
        <h2 className="title">For You</h2>
        <div
          className="foryou-track"
          ref={track}
          onScroll={(e) => {
            const t = e.currentTarget;
            setProg(t.scrollWidth > t.clientWidth ? t.scrollLeft / (t.scrollWidth - t.clientWidth) : 1);
          }}
        >
          {items.map((p) => <ProductCard key={p.slug} p={p} />)}
        </div>
        <div className="foryou-foot">
          <span className="progress"><span style={{ width: `${Math.max(25, prog * 100)}%` }} /></span>
          <button type="button" className="ctrl-btn soft" onClick={() => scroll(-1)} aria-label="Scroll left"><IconArrowLeft size={18} /></button>
          <button type="button" className="ctrl-btn brand" onClick={() => scroll(1)} aria-label="Scroll right"><IconArrowRight size={18} /></button>
        </div>
      </div>
    </div>
  );
}

/* ---------- Marquee ---------- */

export function Marquee({ items }: { items: string[] }) {
  const row = items.map((t, n) => <span key={n} className="mq-item">{t}</span>);
  return (
    <div className="marquee" aria-label={items.join(", ")}>
      <div className="mq-track" aria-hidden="true">{row}{row}</div>
    </div>
  );
}

/* ---------- Video ---------- */

export function VideoBlock() {
  const [note, setNote] = useState(false);
  return (
    <section className="video" aria-label="Video">
      <Image src="/img/dummy/video.jpg" alt="" fill sizes="100vw" className="video-img" />
      <div className="video-center">
        <p className="video-title">R RICH <span>#EverydayLuxury</span></p>
        <button type="button" className="play" onClick={() => setNote(true)} aria-label="Play video">
          <IconPlay size={26} />
        </button>
        {note && <p className="video-note" role="status">Campaign video coming soon.</p>}
      </div>
    </section>
  );
}

/* ---------- Testimonials ---------- */

export function Testimonials() {
  const track = useRef<HTMLDivElement>(null);
  const scroll = (d: number) => track.current?.scrollBy({ left: d * track.current.clientWidth * 0.5, behavior: "smooth" });
  return (
    <>
      <div className="sec-head">
        <h2 className="title">Testimonial</h2>
        <div className="row">
          <button type="button" className="ctrl-btn soft" onClick={() => scroll(-1)} aria-label="Previous testimonial"><IconArrowLeft size={18} /></button>
          <button type="button" className="ctrl-btn brand" onClick={() => scroll(1)} aria-label="Next testimonial"><IconArrowRight size={18} /></button>
        </div>
      </div>
      <div className="testi-track" ref={track}>
        {sampleReviews.map((r, n) => (
          <figure key={n} className="testi">
            <div className="testi-photo"><Image src={r.image} alt="" width={600} height={600} sizes="(max-width: 749px) 40vw, 20vw" /><span className="testi-eye" aria-hidden="true"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12z" /><circle cx="12" cy="12" r="3" /></svg></span></div>
            <figcaption>
              <strong className="testi-name">{r.name}</strong>
              <span className="stars" aria-label={`${r.rating} out of 5 stars`}>
                {Array.from({ length: 5 }, (_, k) => <IconStar key={k} size={12} className={k < r.rating ? "on" : ""} />)}
              </span>
              <blockquote>{r.text}</blockquote>
            </figcaption>
          </figure>
        ))}
      </div>
    </>
  );
}

/* ---------- Featured in (dummy media wordmarks) ---------- */

const PRESS = [
  { name: "Serambi", cls: "f-script" },
  { name: "KILAU", cls: "f-wide" },
  { name: "Harum.co", cls: "f-sans" },
  { name: "RITUS", cls: "f-serif" },
  { name: "lembut", cls: "f-round" },
  { name: "AROMA DAILY", cls: "f-cond" },
];

export function FeaturedIn() {
  const track = useRef<HTMLDivElement>(null);
  const scroll = (d: number) => track.current?.scrollBy({ left: d * track.current.clientWidth * 0.5, behavior: "smooth" });
  return (
    <div className="press">
      <button type="button" className="ctrl-btn grey" onClick={() => scroll(-1)} aria-label="Previous"><IconArrowLeft size={18} /></button>
      <div className="press-track" ref={track}>
        {PRESS.map((p) => <span key={p.name} className={`press-logo ${p.cls}`}>{p.name}</span>)}
      </div>
      <button type="button" className="ctrl-btn" onClick={() => scroll(1)} aria-label="Next"><IconArrowRight size={18} /></button>
    </div>
  );
}

export const bestSellers = products.slice(0, 4);
