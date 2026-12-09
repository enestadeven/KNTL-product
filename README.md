# Es Kopi KNTL by Mas O

Website kedai kopi lokal di Sawojajar, Kota Malang. Dibangun dengan
**Next.js 16 (App Router)**, **TypeScript**, dan **Tailwind CSS v4**.
Mobile-first, tanpa backend, checkout langsung ke WhatsApp.

## Menjalankan

```bash
npm install
npm run dev
```

Buka http://localhost:3000.

Build produksi:

```bash
npm run build
npm start
```

> Di Windows PowerShell, jika `npm` diblokir execution policy, gunakan
> `npm.cmd run dev` / `npm.cmd run build`.

## Satu tempat untuk mengubah data

Semua konten yang sering berubah ada di **`app/lib/config.ts`**:

- Nama brand, tagline, nomor WhatsApp, alamat, link Maps
- Jam buka per hari (dua sesi / split shift)
- Harga dan daftar menu (`menu`)
- Kutipan ulasan (`reviews`)
- Rating cadangan (`rating`)
- Opsi layanan (bawa pulang / dine-in / pesan antar)

Harga ditulis sebagai angka tanpa titik: `13000`, bukan `"Rp13.000"`.

## Mengganti foto

1. Taruh foto di `public/menu/`.
2. Ubah nilai `image` pada item menu di `app/lib/config.ts`, misalnya
   `image: "/menu/creamy-aren.jpg"`.
3. Foto hero diatur di `app/components/Hero.tsx` (src `/menu/hero-cup.svg`).

Saat ini folder tersebut berisi placeholder SVG bermerek. Lihat
`public/menu/README.txt` untuk daftar nama file. Setelah foto asli masuk,
placeholder aman dihapus.

## Rating Google Maps live (opsional)

Secara default website memakai rating **5,0 · 14 ulasan** dari `config.ts`
dan tombol menuju listing Google Maps.

Untuk mengambil rating langsung dari Google:

1. Aktifkan **Places API (New)** di Google Cloud Console.
2. Salin `.env.local.example` menjadi `.env.local`.
3. Isi `GOOGLE_PLACES_API_KEY` dan `GOOGLE_PLACE_ID`.
4. Restart dev server / redeploy.

`app/lib/google-places.ts` akan otomatis memakai data live dengan cache
maksimal 1 jam, dan kembali ke rating cadangan jika API gagal. API key
hanya dibaca di server.

## Deploy

Cocok untuk Vercel / Netlify / hosting Node.js apa pun.

Untuk Vercel:

1. Import repository.
2. Tambahkan environment variable `NEXT_PUBLIC_SITE_URL`
   (contoh: `https://kntl.vercel.app`) dan, jika dipakai, kredensial
   Google Places.
3. Deploy.

## Sebelum online — cek ulang

- [ ] Harga per item sudah sesuai poster/menu asli.
- [ ] Foto produk dan foto hero sudah diganti foto asli.
- [ ] Kutipan ulasan di `reviews` diganti ulasan asli dari Google Maps.
- [ ] Nomor WhatsApp dan alamat sudah benar.
- [ ] Jam buka (Senin–Jumat, Sabtu–Minggu tutup) sudah dikonfirmasi.
- [ ] `NEXT_PUBLIC_SITE_URL` diisi domain final.

## Struktur penting

```
app/
  page.tsx                 susunan section + JSON-LD
  layout.tsx               font, metadata, provider keranjang
  robots.ts / sitemap.ts   SEO dasar
  globals.css              palet, tekstur, komponen visual
  components/              Nav, Hero, Menu, CartDrawer, dll.
  context/CartContext.tsx  state keranjang + localStorage
  lib/config.ts            ★ data brand, menu, harga, jam, ulasan
  lib/hours.ts             logika buka/tutup WIB (split shift)
  lib/format.ts            rupiah, link WA, format pesan pesanan
  lib/google-places.ts     rating live opsional
public/menu/               foto produk
scripts/make-placeholders.mjs  generator placeholder SVG
```

Catatan: teks ulasan di `config.ts` adalah contoh untuk mengisi tampilan,
bukan salinan ulasan asli. Ganti sebelum website dipublikasikan.
