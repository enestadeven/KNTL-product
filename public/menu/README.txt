# Foto menu — Es Kopi KNTL by Mas O

Folder ini berisi foto produk yang tampil di kartu menu dan hero.

## Cara mengganti dengan foto asli

1. Simpan foto ke folder ini (JPG/PNG/WebP, sebaiknya rasio 4:5 atau 1:1,
   lebar minimal 800px, ukuran file di bawah 400 KB).
2. Cocokkan namanya dengan item di `app/lib/config.ts`, atau ubah nilai
   `image` pada item tersebut.

## Nama file placeholder saat ini

| Item                              | File                      |
| --------------------------------- | ------------------------- |
| KNTL Creamy Aren Latte            | creamy-aren.svg           |
| KNTL Americano                    | americano.svg             |
| KNTL Iced Coffee Latte            | iced-latte.svg            |
| KNTL Creamy Pandan Latte          | pandan-latte.svg          |
| KNTL Creamy Banana Latte          | banana-latte.svg          |
| KNTL Creamy Hazelnut Latte        | hazelnut-latte.svg        |
| KNTL Matcha / Greentea            | matcha.svg                |
| KNTL Chocolate                    | chocolate.svg             |
| KNTL Taro Creamy                  | taro.svg                  |
| KNTL Red Velvet                   | red-velvet.svg            |
| Foto hero                         | hero-cup.svg              |

Setelah foto asli masuk, ubah `image` di config dari `.svg` menjadi `.jpg`
(atau ekstensi file yang dipakai). Contoh:

```ts
image: "/menu/creamy-aren.jpg",
```

Foto hero ada di `app/components/Hero.tsx`; ganti src `/menu/hero-cup.svg`
menjadi file foto hero pilihan Anda.

Placeholder dibuat oleh `scripts/make-placeholders.mjs` dan aman dihapus
setelah semua foto asli terpasang.
