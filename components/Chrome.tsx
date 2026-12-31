"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { categories } from "@/lib/products";
import { useCart } from "./Cart";
import { IconArrowLeft, IconArrowRight, IconBag, IconClose, IconMenu, IconSearch, IconUser } from "./Icons";

const NAV = [
  { href: "/collections/best-sellers", label: "Best Sellers" },
  { href: "/collections/all", label: "Shop", menu: true },
  { href: "/pages/services", label: "Services" },
  { href: "/blogs/news", label: "Articles" },
  { href: "/pages/store", label: "Store" },
];

const MESSAGES = ["Free shipping on all orders of Rp 100.000 or more", "BPOM registered · Paraben-free & SLS-free", "10% off your first order"];

function Chevron() {
  return (
    <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true"><path d="M1.5 3.5 5 7l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.4" /></svg>
  );
}

export function Header() {
  const { count, setOpen } = useCart();
  const [menu, setMenu] = useState(false);
  const [search, setSearch] = useState(false);
  const [msg, setMsg] = useState(0);
  const pathname = usePathname();
  const router = useRouter();
  const q = useRef<HTMLInputElement>(null);

  useEffect(() => setMenu(false), [pathname]);
  useEffect(() => {
    const t = setInterval(() => setMsg((m) => (m + 1) % MESSAGES.length), 5000);
    return () => clearInterval(t);
  }, []);
  useEffect(() => {
    if (search) q.current?.focus();
  }, [search]);

  return (
    <>
      <header className="header">
        <div className="page-width header-row">
          <button type="button" className="icon only-mobile" onClick={() => setMenu((v) => !v)} aria-expanded={menu} aria-controls="mobile-nav" aria-label={menu ? "Close menu" : "Open menu"}>
            {menu ? <IconClose /> : <IconMenu />}
          </button>
          <Link href="/" className="logo" aria-label="R RICH home">
            <span className="logo-mark"><Image src="/img/logo-rr.png" alt="" width={44} height={44} /></span>
            <span className="logo-word">R RICH</span>
          </Link>
          <nav className="nav" aria-label="Main navigation">
            {NAV.map((n) =>
              n.menu ? (
                <div key={n.label} className="nav-drop">
                  <Link href={n.href}>{n.label} <Chevron /></Link>
                  <div className="nav-panel">
                    {categories.map((c) => (
                      <Link key={c.slug} href={`/collections/${c.slug}`}>{c.name}</Link>
                    ))}
                    <Link href="/collections/all">All Products</Link>
                  </div>
                </div>
              ) : (
                <Link key={n.label} href={n.href}>{n.label}</Link>
              ),
            )}
          </nav>
          <div className="header-icons">
            <button type="button" className="icon" onClick={() => setSearch((v) => !v)} aria-expanded={search} aria-label="Search"><IconSearch size={24} /></button>
            <a href="https://rrich.id/login" className="icon hide-mobile" aria-label="Account"><IconUser size={24} /></a>
            <button type="button" className="icon cart" onClick={() => setOpen(true)} aria-label={`Cart, ${count} item${count === 1 ? "" : "s"}`}>
              <IconBag size={24} />
              {count > 0 && <span className="cart-count">{count}</span>}
            </button>
          </div>
        </div>
        {search && (
          <form
            className="search"
            role="search"
            onSubmit={(e) => {
              e.preventDefault();
              const v = q.current?.value.trim() ?? "";
              setSearch(false);
              router.push(v ? `/search?q=${encodeURIComponent(v)}` : "/collections/all");
            }}
          >
            <div className="page-width search-row">
              <IconSearch size={20} />
              <input ref={q} name="q" type="search" placeholder="Search" aria-label="Search keywords" />
              <button type="button" className="icon" onClick={() => setSearch(false)} aria-label="Close search"><IconClose size={20} /></button>
            </div>
          </form>
        )}
        <nav id="mobile-nav" className="mnav" aria-label="Mobile navigation" hidden={!menu}>
          {NAV.map((n) => <Link key={n.label} href={n.href}>{n.label}</Link>)}
          <a href="https://rrich.id/login">Log in</a>
        </nav>
      </header>
      <div className="announce">
        <div className="page-width announce-row">
          <button type="button" aria-label="Previous message" onClick={() => setMsg((m) => (m + MESSAGES.length - 1) % MESSAGES.length)}><IconArrowLeft size={14} /></button>
          <p key={msg} aria-live="polite">{MESSAGES[msg]}</p>
          <button type="button" aria-label="Next message" onClick={() => setMsg((m) => (m + 1) % MESSAGES.length)}><IconArrowRight size={14} /></button>
        </div>
      </div>
    </>
  );
}

const SOCIAL = [
  { label: "Instagram", d: "M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4zm5 5a4 4 0 1 0 0 8 4 4 0 0 0 0-8zm5.5-1.5h.01" },
  { label: "TikTok", d: "M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5M14 3c.5 2.6 2.4 4.3 5 4.5" },
  { label: "YouTube", d: "M3.5 8.2c.2-1.6 1.3-2.6 2.9-2.7C8.2 5.3 10 5.2 12 5.2s3.8.1 5.6.3c1.6.1 2.7 1.1 2.9 2.7.2 1.3.3 2.5.3 3.8s-.1 2.5-.3 3.8c-.2 1.6-1.3 2.6-2.9 2.7-1.8.2-3.6.3-5.6.3s-3.8-.1-5.6-.3c-1.6-.1-2.7-1.1-2.9-2.7C3.3 14.5 3.2 13.3 3.2 12s.1-2.5.3-3.8zM10 9v6l5-3z" },
  { label: "X", d: "M4 4l16 16M20 4 4 20" },
];

export function Footer() {
  return (
    <footer className="footer">
      <div className="page-width footer-grid">
        <div className="footer-brand">
          <Link href="/" className="logo logo-light" aria-label="R RICH">
            <span className="logo-mark"><Image src="/img/logo-rr.png" alt="" width={44} height={44} /></span>
            <span className="logo-word">R RICH</span>
          </Link>
          <p>Transforming the everyday shower into a ritual that feels more luxurious, more calming and more meaningful.</p>
        </div>
        <div className="footer-col">
          <h3>Official</h3>
          <Link href="/collections/all">Shop</Link>
          <Link href="/pages/our-story">Our Story</Link>
          <Link href="/pages/store">Find Us Near You</Link>
          <Link href="/pages/career">Join Our Team</Link>
          <Link href="/pages/contact">Contact Us</Link>
        </div>
        <div className="footer-col">
          <h3>Support</h3>
          <Link href="/pages/faq">FAQ</Link>
          <Link href="/pages/payment">Payment</Link>
          <Link href="/pages/returns">Return &amp; Exchange</Link>
          <Link href="/pages/shipping">Shipping</Link>
        </div>
        <div className="footer-col">
          <h3>Services</h3>
          <Link href="/pages/services">Buy in Bulk</Link>
          <Link href="/pages/services">Corporate Gift</Link>
          <Link href="/pages/services">Reseller Enquiries</Link>
          <Link href="/pages/services">Collaboration</Link>
        </div>
        <div className="footer-col footer-news">
          <h3>Social</h3>
          <div className="social">
            {SOCIAL.map((s) => (
              <a key={s.label} href="#" aria-label={s.label}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={s.d} /></svg>
              </a>
            ))}
          </div>
          <p className="news-title">Sign up to get 10% off your first order + early access to exclusive offers</p>
          <NewsletterForm />
        </div>
      </div>
      <div className="footer-base">
        <div className="page-width">© 2026, <strong>R RICH</strong></div>
      </div>
    </footer>
  );
}

export function NewsletterForm({ onDone }: { onDone?: () => void }) {
  const [state, setState] = useState<"idle" | "error" | "done">("idle");
  return state === "done" ? (
    <p className="form-done" role="status">Thanks for subscribing.</p>
  ) : (
    <form
      className="news-form"
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        const v = new FormData(e.currentTarget).get("email")?.toString() ?? "";
        if (!/^\S+@\S+\.\S+$/.test(v)) return setState("error");
        setState("done");
        onDone?.();
      }}
    >
      <input name="email" type="email" placeholder="E-mail" aria-label="E-mail" aria-invalid={state === "error"} />
      <button type="submit" className="pill pill-white pill-sm">Sign up</button>
      {state === "error" && <p className="form-error">Enter a valid email, e.g. name@email.com.</p>}
    </form>
  );
}

export function NewsletterPopup() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    if (localStorage.getItem("rrich-news-seen")) return;
    const t = setTimeout(() => setShow(true), 9000);
    return () => clearTimeout(t);
  }, []);
  const close = () => {
    localStorage.setItem("rrich-news-seen", "1");
    setShow(false);
  };
  if (!show) return null;
  return (
    <div className="pop-root">
      <div className="pop-scrim" onClick={close} />
      <aside className="pop" role="dialog" aria-modal="true" aria-label="Newsletter sign-up">
        <button type="button" className="icon pop-close" onClick={close} aria-label="Close"><IconClose size={20} /></button>
        <div className="pop-img"><Image src="/img/dummy/hero-2.jpg" alt="" fill sizes="400px" /></div>
        <div className="pop-body">
          <p className="pop-title">Sign up for early access to exclusive offers</p>
          <p>Get 10% off your first order.</p>
          <NewsletterForm onDone={() => localStorage.setItem("rrich-news-seen", "1")} />
        </div>
      </aside>
    </div>
  );
}

export function WhatsAppButton() {
  return (
    <a className="wa" href="https://wa.me/" target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp">
      <svg width="30" height="30" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2.2a9.7 9.7 0 0 0-8.4 14.6L2.3 21.7l5-1.3A9.7 9.7 0 1 0 12 2.2zm0 17.7a8 8 0 0 1-4.1-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8 8 0 1 1 12 19.9zm4.4-6c-.2-.1-1.4-.7-1.7-.8-.2-.1-.4-.1-.5.1l-.8.9c-.1.2-.3.2-.5.1a6.6 6.6 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.5-.4h-.5a.9.9 0 0 0-.7.3 2.8 2.8 0 0 0-.9 2.1 4.9 4.9 0 0 0 1 2.6 11.2 11.2 0 0 0 4.3 3.8c1.6.7 2.2.7 3 .6.5-.1 1.4-.6 1.6-1.1.2-.6.2-1 .1-1.1l-.5-.2z" /></svg>
    </a>
  );
}
