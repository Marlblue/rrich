// DESIGN PHASE: apart from Libre Ombre, every product, compare-at price, badge and variant image in this file is DUMMY
// content for design review. Replace with the client's real catalogue before launch.

export type ProductImage = { src: string; alt: string; width: number; height: number };

export type Product = {
  slug: string;
  name: string;
  line: string;
  category: string;
  price: number;
  compareAt?: number;
  fromPrice?: boolean;
  size: string;
  badges: { label: string; tone: "dark" | "gold" }[];
  tag: { label: string; color: string };
  short: string;
  description: string;
  benefits: string[];
  notes: { name: string; note: string; color: string }[];
  ingredients: string;
  usage: string;
  bpom: string;
  maker: string;
  images: ProductImage[];
  dummy?: boolean;
};

const bottle = (c: string, alt: string): ProductImage => ({ src: `/img/dummy/bottle-${c}.png`, alt, width: 331, height: 820 });
const scene = (n: string, alt: string): ProductImage => ({ src: `/img/dummy/${n}.jpg`, alt, width: 800, height: 800 });

const INGREDIENTS =
  "Aqua, Cocamidopropyl betaine, Decyl glucoside, Sodium cocoyl glycinate, Glycerin, Parfum, Disodium laureth sulfosuccinate, Sodium laureth sulfate, Citric Acid, Propylene glycol, Sodium benzoate, PEG-80 sorbitan laurate, Sodium Chloride, Tetrasodium EDTA.";
const USAGE = "Wet your body, pour a little onto your palm or a sponge, work into a lather, then rinse thoroughly.";
const MAKER = "PT Besindo Anugrah Sentosa, East Java, Indonesia";
const BENEFITS = ["Cleanses gently without drying the skin", "Paraben-free and SLS-free formula", "Rich, soft lather", "Perfume-grade scent that lingers after the shower", "Registered with BPOM Indonesia"];

export const products: Product[] = [
  {
    slug: "libre-ombre-body-wash-300ml",
    name: "Libre Ombre Luxury Body Wash 300 ml",
    line: "Libre Ombre",
    category: "body-wash",
    price: 66650,
    compareAt: 89000,
    size: "300 ml",
    badges: [{ label: "25% OFF", tone: "dark" }, { label: "NEW", tone: "gold" }],
    tag: { label: "Luxury Body Wash", color: "#9a531a" },
    short: "Lavender, warm amber and vanilla in a body wash that is gentle on the skin.",
    description:
      "Turn your daily shower into a calming luxury ritual with Libre Ombre. Inspired by the elegance of lavender and the warmth of amber and vanilla, it is formulated with skin-friendly ingredients that cleanse gently without leaving skin dry, and leave behind a refined, confident scent.",
    notes: [
      { name: "Lavender", note: "A fresh, calming opening.", color: "#8b80b6" },
      { name: "Warm amber", note: "A warm, slightly resinous heart.", color: "#b8731f" },
      { name: "Vanilla", note: "A soft base that stays on the skin.", color: "#e3c99a" },
    ],
    benefits: BENEFITS,
    ingredients: INGREDIENTS,
    usage: USAGE,
    bpom: "NA18260701632",
    maker: MAKER,
    images: [
      { src: "/img/libre-ombre-front-cut.png", alt: "Libre Ombre, front", width: 331, height: 820 },
      { src: "/img/libre-ombre-back-cut.png", alt: "Libre Ombre, back", width: 331, height: 820 },
      { src: "/img/libre-ombre-duo.jpg", alt: "Libre Ombre, front and back", width: 1200, height: 1200 },
    ],
  },
  {
    slug: "rouge-santal-body-wash-300ml",
    name: "Rouge Santal Body Wash 300 ml",
    line: "Rouge Santal",
    category: "body-wash",
    price: 66650,
    compareAt: 79000,
    size: "300 ml",
    badges: [{ label: "16% OFF", tone: "dark" }, { label: "BEST SELLER", tone: "gold" }],
    tag: { label: "Luxury Body Wash", color: "#b0324a" },
    short: "Red rose and sandalwood for a warm morning shower.",
    description: "A warm blend of red rose and sandalwood. The soft lather cleanses without drying the skin.",
    notes: [
      { name: "Rose", note: "Fresh and floral.", color: "#c9566c" },
      { name: "Sandalwood", note: "Warm and creamy.", color: "#a8794c" },
      { name: "Musk", note: "Soft and clean.", color: "#e9dccb" },
    ],
    benefits: BENEFITS,
    ingredients: INGREDIENTS,
    usage: USAGE,
    bpom: "Dummy",
    maker: MAKER,
    images: [bottle("rose", "Rouge Santal Body Wash"), scene("testi-3", "Rouge Santal on a pink backdrop")],
    dummy: true,
  },
  {
    slug: "aqua-musk-shower-gel-300ml",
    name: "Aqua Musk Shower Gel 300 ml",
    line: "Aqua Musk",
    category: "body-wash",
    price: 59900,
    compareAt: 69000,
    fromPrice: true,
    size: "300 ml",
    badges: [{ label: "13% OFF", tone: "dark" }],
    tag: { label: "Daily Shower Gel", color: "#1f8f8a" },
    short: "A refreshing scent of sea air and white musk.",
    description: "An everyday shower gel with fresh sea notes and clean white musk.",
    notes: [
      { name: "Sea salt", note: "Fresh and light.", color: "#5fb4b0" },
      { name: "White musk", note: "Clean and soft.", color: "#e8e6df" },
      { name: "Driftwood", note: "Calm, quiet wood.", color: "#9b8a74" },
    ],
    benefits: BENEFITS,
    ingredients: INGREDIENTS,
    usage: USAGE,
    bpom: "Dummy",
    maker: MAKER,
    images: [bottle("teal", "Aqua Musk Shower Gel"), scene("testi-2", "Aqua Musk on a mint backdrop")],
    dummy: true,
  },
  {
    slug: "bleu-marine-body-wash-300ml",
    name: "Bleu Marine Body Wash 300 ml",
    line: "Bleu Marine",
    category: "body-wash",
    price: 62100,
    compareAt: 69000,
    fromPrice: true,
    size: "300 ml",
    badges: [{ label: "10% OFF", tone: "dark" }, { label: "BEST SELLER", tone: "gold" }],
    tag: { label: "Fresh Body Wash", color: "#2563a8" },
    short: "Blue citrus and vetiver for a shower that wakes you up.",
    description: "Fresh citrus over a vetiver base. Made for the morning shower before a busy day.",
    notes: [
      { name: "Bergamot", note: "Bright citrus.", color: "#8fb8d9" },
      { name: "Vetiver", note: "Green, earthy root.", color: "#6d7d55" },
      { name: "Ambroxan", note: "Warm and clean.", color: "#d9cbb0" },
    ],
    benefits: BENEFITS,
    ingredients: INGREDIENTS,
    usage: USAGE,
    bpom: "Dummy",
    maker: MAKER,
    images: [bottle("blue", "Bleu Marine Body Wash"), scene("shop-a", "Bleu Marine held against a white towel")],
    dummy: true,
  },
  {
    slug: "violette-iris-shampoo-300ml",
    name: "Violette Iris Purifying Shampoo 300 ml",
    line: "Violette Iris",
    category: "hair-care",
    price: 72000,
    compareAt: 90000,
    size: "300 ml",
    badges: [{ label: "20% OFF", tone: "dark" }],
    tag: { label: "Purifying Shampoo", color: "#6b4fa3" },
    short: "Iris and violet for clean hair with a soft scent.",
    description: "A shampoo that gently cleanses the scalp, scented with iris and violet.",
    notes: [
      { name: "Violet", note: "Soft and powdery.", color: "#9b84c9" },
      { name: "Iris", note: "Elegant and smooth.", color: "#b6a6d6" },
      { name: "Cedar", note: "Dry wood.", color: "#a2876a" },
    ],
    benefits: BENEFITS,
    ingredients: INGREDIENTS,
    usage: "Wet your hair, massage the shampoo into the scalp until it lathers, then rinse well.",
    bpom: "Dummy",
    maker: MAKER,
    images: [bottle("violet", "Violette Iris Shampoo"), scene("shop-b", "Violette Iris held by a woman in a cream robe")],
    dummy: true,
  },
  {
    slug: "verte-figue-hand-wash-500ml",
    name: "Verte Figue Hand Wash 500 ml",
    line: "Verte Figue",
    category: "hand-wash",
    price: 54000,
    compareAt: 60000,
    size: "500 ml",
    badges: [{ label: "10% OFF", tone: "dark" }, { label: "NEW", tone: "gold" }],
    tag: { label: "Hand Wash", color: "#5b7a2e" },
    short: "Green fig leaf for hands that smell good all day.",
    description: "A hand wash with a fresh, green fig-leaf scent.",
    notes: [
      { name: "Fig leaf", note: "Green and fresh.", color: "#7f9a4a" },
      { name: "Coconut", note: "Creamy and soft.", color: "#efe5d1" },
      { name: "Cedar", note: "Calm, quiet wood.", color: "#a2876a" },
    ],
    benefits: BENEFITS,
    ingredients: INGREDIENTS,
    usage: "Pump onto wet hands, rub into a lather, then rinse.",
    bpom: "Dummy",
    maker: MAKER,
    images: [bottle("olive", "Verte Figue Hand Wash"), scene("cat-hand", "Verte Figue beside a stone basin")],
    dummy: true,
  },
  {
    slug: "coffret-libre-gift-set",
    name: "Coffret Libre Gift Set (3 x 300 ml)",
    line: "Coffret Libre",
    category: "bundles",
    price: 179000,
    compareAt: 240000,
    size: "3 x 300 ml",
    badges: [{ label: "25% OFF", tone: "dark" }, { label: "BEST SELLER", tone: "gold" }],
    tag: { label: "Gift Set", color: "#9a531a" },
    short: "Three favourite scents in one gift box.",
    description: "A gift set with Libre Ombre, Aqua Musk and Rouge Santal.",
    notes: [
      { name: "Libre Ombre", note: "Lavender, amber, vanilla.", color: "#b8731f" },
      { name: "Aqua Musk", note: "Sea and musk.", color: "#5fb4b0" },
      { name: "Rouge Santal", note: "Rose and sandalwood.", color: "#c9566c" },
    ],
    benefits: BENEFITS,
    ingredients: INGREDIENTS,
    usage: USAGE,
    bpom: "Dummy",
    maker: MAKER,
    images: [scene("cat-bundle", "Coffret Libre Gift Set"), bottle("amber", "Libre Ombre")],
    dummy: true,
  },
];

export const categories = [
  { slug: "body-wash", name: "Body Wash", image: "/img/dummy/cat-body.jpg" },
  { slug: "hand-wash", name: "Hand Wash", image: "/img/dummy/cat-hand.jpg" },
  { slug: "hair-care", name: "Hair Care", image: "/img/dummy/cat-fragrance.jpg" },
  { slug: "bundles", name: "Bundles", image: "/img/dummy/cat-bundle.jpg" },
];

export function getCategory(slug: string) {
  return categories.find((c) => c.slug === slug);
}

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}

export const rupiah = (n: number) => "Rp " + n.toLocaleString("id-ID", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
