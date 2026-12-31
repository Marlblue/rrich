import type { Metadata } from "next";
import { CartPage } from "@/components/Shop";

export const metadata: Metadata = { title: "Your cart" };

export default function Cart() {
  return (
    <section className="sec bg-3 page-top">
      <div className="page-width">
        <h1 className="title title-mixed">Your cart</h1>
        <CartPage />
      </div>
    </section>
  );
}
