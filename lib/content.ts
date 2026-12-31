// DESIGN PHASE (DUMMY): reviews, photos and articles in this file are placeholder content.
// Replace with real customer reviews and the client's own articles before launch.

export const sampleReviews = [
  { name: "a*****", city: "Surabaya", rating: 5, image: "/img/dummy/testi-1.jpg", text: "The scent feels luxurious without being overpowering. My bathroom smells of lavender for hours." },
  { name: "r********", city: "Jakarta", rating: 5, image: "/img/dummy/testi-2.jpg", text: "Soft lather and my skin doesn't feel tight after showering. The bottle looks beautiful on the shelf." },
  { name: "d*******", city: "Malang", rating: 5, image: "/img/dummy/testi-3.jpg", text: "I bought it as a gift and the first thing they asked was where to get one." },
  { name: "m*********", city: "Sidoarjo", rating: 4, image: "/img/dummy/testi-4.jpg", text: "The amber and vanilla feel warm and cosy, perfect for an evening shower." },
  { name: "s*****", city: "Bandung", rating: 5, image: "/img/dummy/testi-1.jpg", text: "Hotel-grade scent at this price. Definitely buying again." },
];

export type Article = { slug: string; title: string; excerpt: string; image: string; tags: string[]; date: string; body: string[] };

export const sampleArticles: Article[] = [
  {
    slug: "the-three-layers-of-libre-ombre",
    title: "The Three Layers of Libre Ombre: How a Body Wash Is Built Like a Perfume",
    excerpt: "Lavender first, amber in the middle, vanilla that stays. Here is how the scent unfolds on your skin from the first pump to the last rinse.",
    image: "/img/dummy/article-1.jpg",
    tags: ["Fragrance", "Body Care"],
    date: "2026-12-01",
    body: [
      "Libre Ombre is composed the way a perfume is. The first thing you notice when you open the bottle is lavender: fresh, clean and calming.",
      "Once the wash starts to lather under warm water, amber comes through. It is warm and slightly resinous, and it fills the room with a sense of quiet luxury.",
      "After you rinse, vanilla is what stays on the skin. Soft, just sweet enough, and with you until you are dressed.",
    ],
  },
  {
    slug: "a-five-minute-evening-shower-ritual",
    title: "A Five-Minute Evening Shower Ritual for Busy City Days",
    excerpt: "A simple way to turn the after-work shower into real rest, with nothing more than warm water, one pump and a little attention.",
    image: "/img/dummy/article-2.jpg",
    tags: ["Ritual", "Self Care", "Lifestyle"],
    date: "2026-11-24",
    body: [
      "Turn on the warm water and let the steam fill the room for a minute before you step in.",
      "Pour one pump of Libre Ombre onto a sponge, sweep it slowly from the shoulders down, and breathe the scent in.",
      "Rinse with slightly cooler water, pat dry with a towel, and let the vanilla linger.",
    ],
  },
  {
    slug: "how-to-read-a-body-wash-label",
    title: "How to Read a Body Wash Label: BPOM Numbers and Ingredient Order",
    excerpt: "What the BPOM notification number means, and why the order of ingredients on the back of the bottle tells you more than the front.",
    image: "/img/dummy/article-3.jpg",
    tags: ["Ingredients", "BPOM"],
    date: "2026-11-15",
    body: [
      "A BPOM notification number shows that a cosmetic product is registered and allowed for sale in Indonesia. Libre Ombre's number is NA18260701632.",
      "Ingredients are listed from the highest concentration to the lowest. In Libre Ombre, water (aqua) comes first, followed by gentle cleansers such as cocamidopropyl betaine and decyl glucoside.",
      "Glycerin helps the skin hold on to moisture, while the parfum carries the signature lavender, amber and vanilla scent.",
    ],
  },
];

export const articleTags = Array.from(new Set(sampleArticles.flatMap((a) => a.tags))).sort();

export function getArticle(slug: string) {
  return sampleArticles.find((a) => a.slug === slug);
}

export const fmtDate = (d: string) => new Date(d).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });

// Generic info pages (Services, Store, FAQ, ...). DUMMY copy.
export const infoPages: Record<string, { title: string; intro: string; body: string[] }> = {
  services: { title: "Services", intro: "Bulk orders, corporate gifting and reseller partnerships.", body: ["Planning a hotel amenity order, wedding favours or a corporate hamper? Our team can prepare custom quantities and gift packaging.", "Contact us on WhatsApp and we will reply within one working day."] },
  store: { title: "Store", intro: "Find R RICH near you.", body: ["Our products are available online and through selected partners in East Java.", "Store list coming soon."] },
  faq: { title: "FAQ", intro: "Answers to the questions we hear most.", body: ["Is R RICH registered with BPOM? Yes. Libre Ombre's notification number is NA18260701632.", "Is it suitable for sensitive skin? The formula is designed to be gentle. If you have a skin condition, patch test first."] },
  payment: { title: "Payment", intro: "Ways to pay for your order.", body: ["Bank transfer, e-wallets and virtual accounts.", "Payment details are confirmed by our team after you place an order."] },
  shipping: { title: "Shipping", intro: "Delivery across Indonesia.", body: ["Orders are packed within one working day.", "Free shipping on orders over Rp 100.000."] },
  returns: { title: "Return & Exchange", intro: "If something isn't right, we'll fix it.", body: ["Contact us within 3 days of delivery with a photo of the item and packaging.", "Damaged or incorrect items are replaced free of charge."] },
  contact: { title: "Contact Us", intro: "We're happy to help.", body: ["WhatsApp is the fastest way to reach us.", "Our social links are in the footer."] },
  career: { title: "Join Our Team", intro: "Grow with R RICH.", body: ["We don't have open roles right now. Check back soon."] },
};
