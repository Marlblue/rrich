import type { Metadata, Viewport } from "next";
import { Mulish, Roboto_Condensed } from "next/font/google";
import { CartProvider } from "@/components/Cart";
import { Footer, Header, NewsletterPopup, WhatsAppButton } from "@/components/Chrome";
import "./globals.css";

const heading = Roboto_Condensed({ subsets: ["latin"], weight: ["500", "600", "700"], variable: "--font-heading" });
const body = Mulish({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800"], variable: "--font-body" });

export const metadata: Metadata = {
  metadataBase: new URL("https://rrich.id"),
  title: { default: "R RICH · Luxury body care for everyday living", template: "%s · R RICH" },
  description: "Luxury body wash by R RICH. Libre Ombre: lavender, warm amber and vanilla.",
  openGraph: { siteName: "R RICH", locale: "en_US", type: "website", images: ["/img/dummy/hero-1.jpg"] },
};

export const viewport: Viewport = { themeColor: "#ffffff" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${heading.variable} ${body.variable}`}>
      <body>
        <a href="#main" className="skip">Skip to content</a>
        <CartProvider>
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <NewsletterPopup />
          <WhatsAppButton />
        </CartProvider>
      </body>
    </html>
  );
}
