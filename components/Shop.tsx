"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { categories, products, rupiah, type Product } from "@/lib/products";
import { CartLines, QtyStepper, useCart } from "./Cart";
import { ProductCard } from "./Home";
import { IconArrowLeft, IconArrowRight } from "./Icons";

/* ---------- Collection ---------- */

function FilterIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <path d="M3 7h11m4 0h3M3 17h3m4 0h11" /><circle cx="16" cy="7" r="2" /><circle cx="8" cy="17" r="2" />
    </svg>
  );
}

export function CollectionView({ slug }: { slug: string }) {
  const [sort, setSort] = useState("featured");
  const [open, setOpen] = useState(false);

  const list = useMemo(() => {
    const r = products.filter((p) =>
      slug === "all" ? true : slug === "best-sellers" ? p.badges.some((b) => b.label === "BEST SELLER") : p.category === slug,
    );
    if (sort === "az") r.sort((a, b) => a.name.localeCompare(b.name));
    if (sort === "za") r.sort((a, b) => b.name.localeCompare(a.name));
    if (sort === "low") r.sort((a, b) => a.price - b.price);
    if (sort === "high") r.sort((a, b) => b.price - a.price);
    return r;
  }, [slug, sort]);

  return (
    <>
      <div className="facets">
        <div className="facets-l">
          <button type="button" className="facet-btn" aria-expanded={open} aria-controls="filter-panel" onClick={() => setOpen((v) => !v)}>
            Filter <FilterIcon />
          </button>
          <span className="facet-count">{list.length} Products</span>
        </div>
        <label className="facet-sort">
          <span>Sort by</span>
          <select value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="featured">Featured</option>
            <option value="az">Alphabetically, A-Z</option>
            <option value="za">Alphabetically, Z-A</option>
            <option value="low">Price, low to high</option>
            <option value="high">Price, high to low</option>
          </select>
        </label>
      </div>
      {open && (
        <nav id="filter-panel" className="filter-panel" aria-label="Categories">
          <Link href="/collections/all" aria-current={slug === "all" ? "page" : undefined}>All Products</Link>
          <Link href="/collections/best-sellers" aria-current={slug === "best-sellers" ? "page" : undefined}>Best Sellers</Link>
          {categories.map((c) => (
            <Link key={c.slug} href={`/collections/${c.slug}`} aria-current={slug === c.slug ? "page" : undefined}>{c.name}</Link>
          ))}
        </nav>
      )}
      {list.length === 0 ? (
        <div className="empty">
          <p>No products found in this collection.</p>
          <Link href="/collections/all" className="pill pill-dark">View all products</Link>
        </div>
      ) : (
        <div className="grid grid-5">
          {list.map((p, n) => <ProductCard key={p.slug} p={p} plain priority={n < 5} />)}
        </div>
      )}
    </>
  );
}

/* ---------- Product detail ---------- */

const FEATURES = [
  { label: "BPOM Registered", d: "M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6l7-3zm-3 9 2 2 4-4" },
  { label: "Paraben & SLS Free", d: "M12 21c-4-3-7-6.5-7-10a7 7 0 0 1 14 0c0 3.5-3 7-7 10zm0-7a3 3 0 1 0 0-6" },
  { label: "All Skin Types", d: "M8 7a3 3 0 1 0 0 .1M16 7a3 3 0 1 0 0 .1M3 20c.6-3.4 2.6-5.5 5-5.5s4.4 2.1 5 5.5m-2-3c.8-1.6 2.6-2.5 5-2.5 2.4 0 4.4 2.1 5 5.5" },
  { label: "Long-lasting Scent", d: "M9 3h6M10 3v4l-4 5v7a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2v-7l-4-5V3" },
];

export function ProductDetail({ p }: { p: Product }) {
  const [img, setImg] = useState(0);
  const [qty, setQty] = useState(1);
  const { add } = useCart();
  const cur = p.images[img];
  const off = p.compareAt ? Math.round((1 - p.price / p.compareAt) * 100) : 0;
  const go = (d: number) => setImg((i) => (i + d + p.images.length) % p.images.length);

  return (
    <>
      <nav className="crumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link><span aria-hidden="true">/</span><span>{p.name}</span>
      </nav>
      <div className="pdp">
        <div className="pdp-gallery">
          <div className={`pdp-main ${cur.src.endsWith(".png") ? "is-cut" : ""}`}>
            <Image src={cur.src} alt={cur.alt} width={cur.width} height={cur.height} priority sizes="(max-width: 749px) 100vw, 50vw" />
            {p.images.length > 1 && (
              <>
                <button type="button" className="ctrl-btn grey pdp-prev" onClick={() => go(-1)} aria-label="Previous image"><IconArrowLeft size={18} /></button>
                <button type="button" className="ctrl-btn pdp-next" onClick={() => go(1)} aria-label="Next image"><IconArrowRight size={18} /></button>
              </>
            )}
          </div>
          <div className="pdp-thumbs" role="group" aria-label="Choose image">
            {p.images.map((im, n) => (
              <button key={im.src} type="button" onClick={() => setImg(n)} aria-pressed={img === n} aria-label={im.alt} className={im.src.endsWith(".png") ? "is-cut" : ""}>
                <Image src={im.src} alt="" width={im.width} height={im.height} />
              </button>
            ))}
          </div>
        </div>

        <div className="pdp-info">
          <h1 className="pdp-title">{p.name}</h1>
          <p className="pdp-price">
            <strong>{rupiah(p.price)}</strong>
            {p.compareAt && <s>{rupiah(p.compareAt)}</s>}
            {off > 0 && <span className="badge badge-dark">{off}% OFF</span>}
          </p>
          <p className="pdp-sub">{p.tag.label}<br />{p.notes.map((n) => n.name).join(" · ")}</p>
          <p className="pdp-size">{p.line} {p.size}</p>
          <p className="pdp-desc">{p.description}</p>

          <div className="pdp-qty">
            <span>Quantity</span>
            <QtyStepper value={qty} onChange={(n) => setQty(Math.max(1, n))} label="Quantity" />
          </div>
          <button type="button" className="atc" onClick={() => add(p.slug, qty)}>Add to cart</button>

          <div className="acc">
            <details>
              <summary>Benefits</summary>
              <ul>{p.benefits.map((b) => <li key={b}>{b}</li>)}</ul>
            </details>
            <details>
              <summary>Ingredients</summary>
              <p>{p.ingredients}</p>
            </details>
            <details>
              <summary>How to use</summary>
              <p>{p.usage}</p>
            </details>
            <details>
              <summary>Fragrance</summary>
              <ul className="notes">
                {p.notes.map((n) => (
                  <li key={n.name} style={{ ["--note" as string]: n.color }}><span className="note-dot" /><strong>{n.name}</strong> {n.note}</li>
                ))}
              </ul>
            </details>
            <details>
              <summary>Product information</summary>
              <dl className="spec">
                <div><dt>Size</dt><dd>{p.size}</dd></div>
                <div><dt>BPOM</dt><dd>{p.bpom}</dd></div>
                <div><dt>Made by</dt><dd>{p.maker}</dd></div>
              </dl>
            </details>
          </div>

          <ul className="features">
            {FEATURES.map((f) => (
              <li key={f.label}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={f.d} /></svg>
                {f.label}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="pdp-sticky">
        <div><strong>{p.line}</strong><span>{rupiah(p.price)}</span></div>
        <button type="button" className="atc atc-sm" onClick={() => add(p.slug, qty)}>Add to cart</button>
      </div>
    </>
  );
}

/* ---------- Cart page + checkout ---------- */

export function CartPage() {
  const { lines, subtotal, count, clear } = useCart();
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [done, setDone] = useState<null | { name: string; total: number; items: number }>(null);

  if (done) {
    return (
      <div className="empty">
        <p className="h-cond">Order received</p>
        <p>Thank you, {done.name}. We have recorded your order of {done.items} item(s) totalling <strong>{rupiah(done.total)}</strong>. Our team will contact you to confirm payment and shipping.</p>
        <Link href="/collections/all" className="pill pill-dark">Continue shopping</Link>
      </div>
    );
  }

  if (lines.length === 0) {
    return (
      <div className="empty">
        <p>Your cart is empty.</p>
        <Link href="/collections/all" className="pill pill-dark">Continue shopping</Link>
      </div>
    );
  }

  return (
    <div className="checkout">
      <div><CartLines /></div>
      <form
        className="co-form"
        noValidate
        onSubmit={(e) => {
          e.preventDefault();
          const f = new FormData(e.currentTarget);
          const v = (k: string) => (f.get(k)?.toString() ?? "").trim();
          const err: Record<string, string> = {};
          if (v("name").length < 2) err.name = "Enter the recipient's name.";
          if (!/^(\+?62|0)8\d{7,12}$/.test(v("phone").replace(/[\s-]/g, ""))) err.phone = "Enter an active phone number, e.g. 0812 3456 7890.";
          if (v("address").length < 10) err.address = "Enter the full address: street, number, district.";
          if (v("city").length < 3) err.city = "Enter the city or regency.";
          setErrors(err);
          if (Object.keys(err).length) return;
          setDone({ name: v("name"), total: subtotal, items: count });
          clear();
        }}
      >
        <h2 className="co-title">Shipping details</h2>
        {[
          { k: "name", l: "Recipient name", t: "text", ac: "name" },
          { k: "phone", l: "Phone / WhatsApp", t: "tel", ac: "tel" },
          { k: "city", l: "City / regency", t: "text", ac: "address-level2" },
        ].map((x) => (
          <label key={x.k} className="field-block">
            <span>{x.l}</span>
            <input name={x.k} type={x.t} autoComplete={x.ac} aria-invalid={!!errors[x.k]} />
            {errors[x.k] && <em className="form-error">{errors[x.k]}</em>}
          </label>
        ))}
        <label className="field-block">
          <span>Full address</span>
          <textarea name="address" rows={3} autoComplete="street-address" aria-invalid={!!errors.address} />
          {errors.address && <em className="form-error">{errors.address}</em>}
        </label>
        <div className="co-sum">
          <div className="sum-row"><span>Subtotal ({count} item{count > 1 ? "s" : ""})</span><strong>{rupiah(subtotal)}</strong></div>
          <div className="sum-row muted"><span>Shipping</span><span>Calculated at confirmation</span></div>
        </div>
        <button type="submit" className="atc">Place order</button>
      </form>
    </div>
  );
}
