"use client";

import Image from "next/image";
import Link from "next/link";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { getProduct, rupiah } from "@/lib/products";
import { IconClose, IconMinus, IconPlus } from "./Icons";

type Line = { slug: string; qty: number };
type CartCtx = {
  lines: Line[];
  count: number;
  subtotal: number;
  open: boolean;
  setOpen: (v: boolean) => void;
  add: (slug: string, qty?: number) => void;
  setQty: (slug: string, qty: number) => void;
  remove: (slug: string) => void;
  clear: () => void;
};

const Ctx = createContext<CartCtx | null>(null);
const KEY = "rrich-cart-v1";

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [lines, setLines] = useState<Line[]>([]);
  const [open, setOpen] = useState(false);
  const loaded = useRef(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setLines((JSON.parse(raw) as Line[]).filter((l) => getProduct(l.slug)));
    } catch {}
    loaded.current = true;
  }, []);

  useEffect(() => {
    if (loaded.current) localStorage.setItem(KEY, JSON.stringify(lines));
  }, [lines]);

  const add = useCallback((slug: string, qty = 1) => {
    setLines((ls) => {
      const hit = ls.find((l) => l.slug === slug);
      if (hit) return ls.map((l) => (l.slug === slug ? { ...l, qty: Math.min(99, l.qty + qty) } : l));
      return [...ls, { slug, qty }];
    });
    setOpen(true);
  }, []);
  const setQty = useCallback(
    (slug: string, qty: number) =>
      setLines((ls) => (qty <= 0 ? ls.filter((l) => l.slug !== slug) : ls.map((l) => (l.slug === slug ? { ...l, qty: Math.min(99, qty) } : l)))),
    [],
  );
  const remove = useCallback((slug: string) => setLines((ls) => ls.filter((l) => l.slug !== slug)), []);
  const clear = useCallback(() => setLines([]), []);

  const value = useMemo(() => {
    const count = lines.reduce((s, l) => s + l.qty, 0);
    const subtotal = lines.reduce((s, l) => s + (getProduct(l.slug)?.price ?? 0) * l.qty, 0);
    return { lines, count, subtotal, open, setOpen, add, setQty, remove, clear };
  }, [lines, open, add, setQty, remove, clear]);

  return (
    <Ctx.Provider value={value}>
      {children}
      <CartDrawer />
    </Ctx.Provider>
  );
}

export function useCart() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useCart outside CartProvider");
  return c;
}

export function QtyStepper({ value, onChange, label }: { value: number; onChange: (n: number) => void; label: string }) {
  return (
    <div className="qty" role="group" aria-label={label}>
      <button type="button" onClick={() => onChange(value - 1)} aria-label="Decrease quantity">
        <IconMinus size={16} />
      </button>
      <output aria-live="polite">{value}</output>
      <button type="button" onClick={() => onChange(value + 1)} aria-label="Increase quantity" disabled={value >= 99}>
        <IconPlus size={16} />
      </button>
    </div>
  );
}

export function CartLines({ compact = false }: { compact?: boolean }) {
  const { lines, setQty, remove } = useCart();
  return (
    <ul className={compact ? "cart-lines compact" : "cart-lines"}>
      {lines.map((l) => {
        const p = getProduct(l.slug)!;
        return (
          <li key={l.slug} className="cart-line">
            <Link href={`/products/${p.slug}`} className="cart-line-img">
              <Image src={p.images[0].src} alt={p.images[0].alt} width={120} height={240} />
            </Link>
            <div className="cart-line-body">
              <Link href={`/products/${p.slug}`} className="cart-line-name">{p.name}</Link>
              <span className="cart-line-meta">{p.line} · {p.size}</span>
              <div className="cart-line-row">
                <QtyStepper value={l.qty} onChange={(n) => setQty(l.slug, n)} label={`Quantity, ${p.name}`} />
                <span className="price tabular">{rupiah(p.price * l.qty)}</span>
              </div>
              <button type="button" className="link-quiet" onClick={() => remove(l.slug)}>Remove</button>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

function CartDrawer() {
  const { open, setOpen, lines, subtotal, count } = useCart();
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const prev = document.activeElement as HTMLElement | null;
    panel.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      prev?.focus?.();
    };
  }, [open, setOpen]);

  return (
    <div className={`drawer-root ${open ? "is-open" : ""}`} aria-hidden={!open} inert={!open}>
      <div className="drawer-scrim" onClick={() => setOpen(false)} />
      <div className="drawer" role="dialog" aria-modal="true" aria-label="Cart" tabIndex={-1} ref={panel}>
        <div className="drawer-head">
          <h2 className="h-cond">Your cart <span className="tabular">({count})</span></h2>
          <button type="button" className="icon-btn" onClick={() => setOpen(false)} aria-label="Close cart">
            <IconClose />
          </button>
        </div>
        {lines.length === 0 ? (
          <div className="drawer-empty">
            <p className="h-cond">Your cart is empty</p>
            
            <Link href="/collections/all" className="pill pill-dark" onClick={() => setOpen(false)}>Continue shopping</Link>
          </div>
        ) : (
          <>
            <div className="drawer-body"><CartLines compact /></div>
            <div className="drawer-foot">
              <div className="sum-row"><span>Subtotal</span><strong className="tabular">{rupiah(subtotal)}</strong></div>
              <p className="fine">Shipping is calculated at checkout.</p>
              <Link href="/cart" className="atc" onClick={() => setOpen(false)}>Check out</Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export function AddToCartButton({ slug, qty = 1, className = "pill pill-dark", children }: { slug: string; qty?: number; className?: string; children?: React.ReactNode }) {
  const { add } = useCart();
  return (
    <button type="button" className={className} onClick={() => add(slug, qty)}>
      {children ?? "Add to cart"}
    </button>
  );
}
