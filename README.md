# R RICH

Rancangan ulang toko online R RICH, merek perawatan tubuh dari Jawa Timur. Masih tahap desain: tampilannya sudah jadi, tetapi pembayaran dan akun pelanggan belum tersambung.

Tata letaknya mengikuti situs referensi yang diminta klien. Warna dan gayanya diambil dari kemasan R RICH: botol amber dengan label hitam-emas.

**Stack:** Next.js 16 (App Router) · React 19 · TypeScript · CSS tanpa framework

## Halaman

| Halaman | File |
|---|---|
| Beranda | `app/page.tsx` |
| Koleksi, dengan filter dan urutan | `app/collections/[slug]/page.tsx` |
| Detail produk | `app/products/[slug]/page.tsx` |
| Pencarian | `app/search/page.tsx` |
| Keranjang dan form checkout | `app/cart/page.tsx` |
| Cerita merek | `app/pages/our-story/page.tsx` |
| Info (FAQ, pengiriman, retur, dan lainnya) | `app/pages/[slug]/page.tsx` |
| Artikel | `app/blogs/news/` |

Data produk ada di `lib/products.ts`, sedangkan ulasan, artikel, dan halaman info ada di `lib/content.ts`.

## Menjalankan secara lokal

```bash
npm install
npm run dev
```

Buka http://localhost:3000. Untuk versi produksi: `npm run build && npm start`.

## Yang masih contoh

- **Produk:** hanya Libre Ombre yang asli. Produk lain, harga coret, dan labelnya contoh.
- **Ulasan, artikel, dan nama media** di beranda: contoh, bukan dari pelanggan atau media sungguhan.
- **Foto di `public/img/dummy/`:** dibuat dengan AI.

## Belum tersambung

- **Checkout:** keranjang tersimpan di browser (localStorage), tanpa pembayaran atau sistem pesanan.
- **Newsletter:** alamat email belum dikirim ke mana pun.
- **WhatsApp:** nomornya belum diisi.
- **Login:** masih mengarah ke situs lama.
