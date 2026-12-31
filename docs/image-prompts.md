# Prompt gambar AI: R RICH (dummy, tahap desain)

Semua file di `public/img/dummy/`. Simpan hasil dengan **nama file dan ukuran yang sama**, lalu timpa file lama. Situs langsung pakai tanpa ubah kode.

## Cara pakai di ChatGPT

1. Buka chat baru. Upload `public/img/libre-ombre-front-cut.png` (botol asli).
2. Paste **Blok gaya** di bawah sebagai pesan pertama.
3. Kirim prompt per file satu-satu di chat yang sama, supaya botol dan gayanya konsisten.
4. Setelah setiap gambar keluar, cek label. Kalau tulisan rusak, balas: *"Fix only the label text so it reads exactly as specified, change nothing else."*
5. Crop atau resize ke ukuran di judul tiap prompt (Photopea / Canva / squoosh.app).

> ChatGPT cuma bisa output 1:1, 2:3 (portrait) atau 3:2 (landscape). Untuk ukuran lain, aku sudah tuliskan rasio generate-nya dan bagian mana yang aman di-crop.

---

## Blok gaya (paste sekali, di awal)

```
I'm making placeholder photography for a body-care brand website called R RICH. The attached image is the real product bottle. In every image I ask for:

- Keep the bottle exactly like the reference: round 300 ml glass bottle with black pump, black rectangular label, gold "RR" monogram, "R RICH" wordmark, product name in thin spaced capitals, a coloured pill with the product type, small description text, "300 ML". Only change the glass tint and the label name/accent colour when I say so.
- Style: editorial beauty photography, natural soft light, warm neutral palette (cream, sand, travertine, warm wood, linen), shallow depth of field, real skin texture, no plastic look, no heavy retouching.
- People: Southeast Asian / Indonesian adults, natural and modest styling (towels, robes, linen, bare shoulders at most), relaxed real expressions, never looking like a stock-photo smile.
- No extra text, logos, watermarks or brand names anywhere except on the bottle label.
- No other branded products in frame.
```

---

## A. Botol varian (packshot): 6 file, 331 × 820 PNG transparan

Generate **2:3 portrait**, background putih polos, lalu hapus background (remove.bg / Photopea) dan crop ke 331 × 820 dengan botol penuh dari atas pump sampai dasar.

Template, tinggal ganti bagian `[...]`:

```
Studio packshot of the exact reference bottle, front view, centred, full bottle visible, on a plain pure white background, soft even lighting, subtle reflection on the glass. Change only: glass tint = [TINT]; label product name = "[NAME]"; pill text = "[PILL]" in [ACCENT] with dark text; gold monogram and wordmark tinted [ACCENT]. 2:3 portrait.
```

| File | NAME | PILL | TINT | ACCENT |
|---|---|---|---|---|
| bottle-amber.png | LIBRE OMBRE | LUXURY BODY WASH | warm amber brown (as reference) | gold #c9951c |
| bottle-rose.png | ROUGE SANTAL | LUXURY BODY WASH | deep rose red | rose #c9566c |
| bottle-teal.png | AQUA MUSK | DAILY SHOWER GEL | clear sea teal | teal #5fb4b0 |
| bottle-blue.png | BLEU MARINE | FRESH BODY WASH | deep cobalt blue | light blue #8fb8d9 |
| bottle-violet.png | VIOLETTE IRIS | PURIFYING SHAMPOO | smoky violet | lilac #b6a6d6 |
| bottle-olive.png | VERTE FIGUE | HAND WASH | olive green | fig green #7f9a4a |

> Verte Figue ukurannya 500 ml. Tambahkan: *"label size text reads 500 ML; bottle slightly taller."*

---

## B. Hero homepage: 3 file, 1920 × 760

Generate **3:2 landscape**, lalu crop jadi pita lebar (ambil bagian tengah). Teks situs muncul di **kiri**, jadi subjek harus di **kanan**, sisi kiri dibiarkan lega.

**hero-1.jpg**: koleksi body wash
```
Wide editorial bathroom scene. On the right third: a woman in her late 20s wrapped in a cream towel, hair loosely up, holding the amber Libre Ombre bottle near her collarbone, eyes half closed, enjoying the scent. Background: warm travertine wall, soft morning window light from the right, a little steam. Left half of the frame is calm, empty, softly lit travertine wall with no objects (space for website text). Keep the subject in the vertical middle so the image can be cropped to a very wide banner. 3:2 landscape.
```

**hero-2.jpg**: gift set (juga dipakai di popup newsletter 400px, jadi wajah di tengah-kanan harus tetap terbaca kalau di-crop kotak)
```
Wide warm scene of hands giving a gift: one person's hands offering an open cream gift box lined with tissue to another person, three bottles inside (amber Libre Ombre, rose-red Rouge Santal, teal Aqua Musk). Subject on the right half, warm golden-hour light, linen tablecloth, soft-focus dried flowers. Left half quiet and empty, warm beige. 3:2 landscape.
```

**hero-3.jpg**: scent baru
```
Wide fresh daytime scene. On the right: a man in his early 30s in a white linen shirt, sleeves rolled, at a bathroom sink washing his hands; beside the sink stand the olive-green Verte Figue hand wash and the cobalt-blue Bleu Marine bottle. Green leaves and a fig branch in a vase, bright clean light. Left half is a plain light sage-green wall, empty. 3:2 landscape.
```

---

## C. Kategori: 4 file, 800 × 800 (1:1)

**cat-body.jpg**
```
Close crop of a woman's shoulder and arm under a warm shower, water droplets on skin, the amber Libre Ombre bottle on a travertine shelf beside her, soft lather on her arm. Warm cream tones. Face not shown. 1:1.
```

**cat-hand.jpg** (juga kartu "Hand Care")
```
Overhead-ish view of two hands lathering with soap foam over a stone basin, the olive-green Verte Figue hand wash bottle beside the tap, fig leaves on the counter, bright natural light. 1:1.
```

**cat-fragrance.jpg** (dipakai untuk kategori Hair Care)
```
A woman with long dark wet hair seen from behind and slightly side-on, towel around shoulders, combing her hair with her fingers; the violet Violette Iris shampoo bottle in soft focus on a shelf. Soft lilac and cream tones. 1:1.
```

**cat-bundle.jpg** (juga gambar utama Coffret Libre Gift Set)
```
Product still life: an open cream gift box with tissue, holding three bottles side by side (amber Libre Ombre in the middle, teal Aqua Musk left, rose-red Rouge Santal right), a satin ribbon and a small blank card. Warm beige backdrop, soft shadow. No people. 1:1.
```

---

## D. Shop the look (ada titik produk yang bisa diklik)

Posisi botol **harus** sesuai, karena titik hotspot di situs sudah dipasang di koordinat itu (persentase dari kiri, dari atas).

**shop-big.jpg**: 1000 × 1100. Generate 1:1 lalu tambah tinggi sedikit / crop.
```
Bathroom shelf scene with a woman's hand reaching in from the top right toward the shelf. Three bottles on a travertine shelf in the lower-middle of the frame: teal Aqua Musk at about 30% from the left, amber Libre Ombre at about 56%, rose-red Rouge Santal at about 79%. The bottles' labels sit at roughly 60% down the image. Towel, small plant, warm light. 1:1.
```

**shop-a.jpg**: 800 × 800 (juga foto ke-2 Bleu Marine)
```
A man's torso in a white towel (face cropped out at the chin), holding the cobalt-blue Bleu Marine bottle in the exact centre of the frame, slightly below the middle. Cool soft-blue bathroom tiles behind. 1:1.
```

**shop-b.jpg**: 800 × 800 (juga foto ke-2 Violette Iris, kartu Hair Care, slide before/after)
```
Woman in a cream robe sitting on the edge of a bathtub, smiling softly, holding the violet Violette Iris shampoo bottle in the exact centre of the frame, slightly below the middle. Cream and lilac tones. 1:1.
```

**shop-wide.jpg**: 1600 × 800 (juga banner koleksi). Generate 3:2 lalu crop atas/bawah.
```
Wide vanity counter scene, a couple getting ready in the morning in the background (soft focus). Foreground counter holds three bottles: violet Violette Iris at about 38% from the left, amber Libre Ombre at about 50%, cobalt-blue Bleu Marine at about 74%; labels at roughly 60% down the image. 3:2 landscape.
```

---

## E. Foto produk ke-2 (backdrop warna): 800 × 800, tanpa orang

Juga dipakai di slider testimoni sebagai foto kecil, jadi **sengaja tanpa wajah**: jangan sampai terlihat seperti foto pelanggan asli.

**testi-1.jpg**: `Amber Libre Ombre bottle on a warm sand backdrop with lavender sprigs and a vanilla pod, soft shadow. 1:1.`
**testi-2.jpg**: `Teal Aqua Musk bottle on a mint backdrop with a piece of driftwood and sea salt crystals. 1:1.`
**testi-3.jpg**: `Rose-red Rouge Santal bottle on a blush-pink backdrop with a red rose and sandalwood chips. 1:1.`
**testi-4.jpg**: `Amber Libre Ombre bottle on a warm dark-brown backdrop, evening candle glow, cosy mood. 1:1.`

---

## F. Story, before/after, video, artikel

**story.jpg**: 1100 × 1000 (1:1, lalu crop sedikit)
```
Quiet evening ritual: a woman in a linen robe lighting a candle beside a filled bathtub, the amber Libre Ombre bottle on the tub ledge, warm low light, calm mood. 1:1.
```

**foryou.jpg**: 700 × 700 (kartu "Body Care")
```
Four bottles in a row on a bathroom ledge (rose-red, teal, amber, cobalt blue) with a woman's towel-wrapped silhouette in soft focus behind. 1:1.
```

**ba-before.jpg / ba-after.jpg**: 900 × 900. Ini perbandingan **suasana**, bukan hasil kulit (klaim hasil kulit dari foto AI = bukti palsu).
```
BEFORE: A tired woman in office clothes coming home at night, dropping her bag in a dim, cluttered hallway, cool flat light. 1:1.
```
```
AFTER: The same woman, same framing and camera angle, now in a towel after a shower, relaxed, in a warm candle-lit bathroom with the amber Libre Ombre bottle on the shelf. 1:1.
```

**video.jpg**: 1920 × 820 (poster video; ada tombol play + teks di **tengah**, jadi tengah harus tenang)
```
Wide cinematic still: steam rising in a warm-lit bathroom, a woman's silhouette behind frosted glass on the left, the amber Libre Ombre bottle on a ledge on the right, calm soft blurred centre. 3:2 landscape.
```

**article-1.jpg**: 1000 × 600 (*The Three Layers of Libre Ombre*). Generate 3:2, crop atas/bawah.
`Flat-lay of the amber Libre Ombre bottle with lavender sprigs, amber resin pieces and a vanilla pod laid out in three groups on cream paper. 3:2.`

**article-2.jpg**: 1000 × 600 (*A Five-Minute Evening Shower Ritual*)
`A woman stepping into a warm shower at night, city lights through a small window, the Libre Ombre bottle on the shelf, warm tones. 3:2.`

**article-3.jpg**: 1000 × 600 (*How to Read a Body Wash Label*)
`Close-up of hands holding the bottle turned to its back label, reading the ingredients, soft daylight, shallow depth of field. 3:2.`

---

## Checklist setelah semua selesai

- [ ] Nama file dan ukuran sama persis dengan yang lama
- [ ] Label tiap varian terbaca benar (nama, pill, 300/500 ML)
- [ ] Hero: sisi kiri kosong, cek di HP juga (di mobile teks pindah ke bawah)
- [ ] Hotspot di shop-big / shop-wide jatuh di botol yang benar
- [ ] Semua tetap dianggap **dummy**: ganti dengan foto asli klien sebelum launch
