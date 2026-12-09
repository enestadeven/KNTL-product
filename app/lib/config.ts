import type { DaySchedule, MenuItem, Review, ServiceType } from "./types";

/* ============================================================
   SATU FILE UNTUK SEMUA DATA YANG SERING DIGANTI
   ------------------------------------------------------------
   - Ganti nomor WA, alamat, jam buka, harga, foto, dan ulasan
     cukup di file ini.
   - Harga ditulis angka tanpa titik. Contoh: 13000
   - Foto diletakkan di public/menu/ lalu tulis path-nya.
   ============================================================ */

export const siteConfig = {
  name: "Es Kopi KNTL",
  byline: "by Mas O",
  fullName: "Es Kopi KNTL by Mas O",
  tagline: "Kental. Creamy. Ramah kantong.",
  description:
    "Es kopi susu kental racikan Mas O di Sawojajar, Malang. Pekat, creamy, dan ramah kantong — teman nongkrong, habis nge-gym, atau menemani aktivitas harian.",
  city: "Sawojajar, Kota Malang",
  priceRange: "Rp10.000 – Rp25.000",
  priceFrom: 10000,

  whatsapp: {
    /** Format internasional tanpa tanda + dan tanpa spasi */
    number: "6282230901034",
    display: "0822-3090-1034",
    /** Pesan pembuka untuk tombol WhatsApp umum */
    defaultMessage:
      "Halo Es Kopi KNTL by Mas O! Saya mau pesan. Boleh dibantu cek menu dan ketersediaannya?",
  },

  address: {
    line1: "Ruko Wow Blok AP2 No. 9",
    line2: "Eggy Gym, Sawojajar, Kec. Kedungkandang",
    city: "Kota Malang, Jawa Timur 65124",
    plusCode: "2MF4+P4 Sawojajar, Kota Malang",
    landmark: "Satu baris dengan Eggy Gym, di area Ruko Wow Sawojajar.",
  },

  maps: {
    /** Dibuka saat tombol "Buka di Google Maps" diklik */
    link: "https://www.google.com/maps/search/?api=1&query=Es+Kopi+KNTL+by+Mas+O+Sawojajar+Malang",
    /** Peta embed tanpa API key */
    embed:
      "https://www.google.com/maps?q=Es+Kopi+KNTL+by+Mas+O+Ruko+Wow+AP2+Sawojajar+Malang&z=17&output=embed",
  },

  /**
   * Rating cadangan. Akan otomatis diganti data live Google Places
   * jika GOOGLE_PLACES_API_KEY dan GOOGLE_PLACE_ID diisi di .env.local.
   * Lihat app/lib/google-places.ts.
   */
  rating: {
    value: 5.0,
    count: 14,
  },

  /** Isi Place ID Google Maps kalau sudah ada (opsional) */
  googlePlaceId: "",

  /** Link langsung ke daftar ulasan Google */
  googleReviewsLink:
    "https://www.google.com/maps/search/?api=1&query=Es+Kopi+KNTL+by+Mas+O+Sawojajar+Malang",
} as const;

/* ------------------------------------------------------------
   JAM BUKA — DUA SESI (SPLIT SHIFT)
   0 = Minggu, 1 = Senin, 2 = Selasa, 3 = Rabu,
   4 = Kamis, 5 = Jumat, 6 = Sabtu
   ------------------------------------------------------------ */
export const hours: DaySchedule[] = [
  {
    day: 1,
    label: "Senin",
    short: "Sen",
    shifts: [
      { open: "08.30", close: "12.00" },
      { open: "15.30", close: "20.00" },
    ],
  },
  {
    day: 2,
    label: "Selasa",
    short: "Sel",
    shifts: [
      { open: "08.30", close: "12.00" },
      { open: "15.30", close: "20.00" },
    ],
  },
  {
    day: 3,
    label: "Rabu",
    short: "Rab",
    shifts: [
      { open: "08.30", close: "12.00" },
      { open: "15.30", close: "20.00" },
    ],
  },
  {
    day: 4,
    label: "Kamis",
    short: "Kam",
    shifts: [
      { open: "08.30", close: "12.00" },
      { open: "15.30", close: "20.00" },
    ],
  },
  {
    day: 5,
    label: "Jumat",
    short: "Jum",
    shifts: [
      { open: "08.30", close: "11.30" },
      { open: "15.00", close: "20.00" },
    ],
  },
  {
    day: 6,
    label: "Sabtu",
    short: "Sab",
    shifts: [],
  },
  {
    day: 0,
    label: "Minggu",
    short: "Min",
    shifts: [],
  },
];

export const hoursSummary = "Senin–Kamis 08.30–12.00 & 15.30–20.00 · Jumat 08.30–11.30 & 15.00–20.00 · Sabtu–Minggu tutup";

/* ------------------------------------------------------------
   MENU
   Ganti foto: taruh file di public/menu/ lalu ubah `image`.
   Harga saat ini adalah default; silakan sesuaikan.
   ------------------------------------------------------------ */
export const menu: MenuItem[] = [
  {
    id: "kntl-creamy-aren",
    name: "KNTL Creamy Aren Latte",
    category: "coffee",
    price: 13000,
    description:
      "Espresso pekat, susu kental, dan gula aren. Manisnya pas, creamy-nya nagih — ini varian yang paling sering dibawa pulang.",
    image: "/menu/creamy-aren.svg",
    featured: true,
    badge: "PALING DICARI",
  },
  {
    id: "kntl-americano",
    name: "KNTL Americano",
    category: "coffee",
    price: 10000,
    description:
      "Americano dingin yang tegas dan bersih. Buat kamu yang mau kopi tanpa manis dan tanpa drama.",
    image: "/menu/americano.svg",
  },
  {
    id: "kntl-iced-latte",
    name: "KNTL Iced Coffee Latte",
    category: "coffee",
    price: 12000,
    description:
      "Kopi susu dingin klasik: espresso, susu, dan es batu. Simpel, seimbang, selalu aman dipesan.",
    image: "/menu/iced-latte.svg",
  },
  {
    id: "kntl-creamy-pandan",
    name: "KNTL Creamy Pandan Latte",
    category: "coffee",
    price: 14000,
    description:
      "Wangi pandan ketemu pekatnya espresso. Creamy dengan aftertaste khas yang bikin penasaran.",
    image: "/menu/pandan-latte.svg",
  },
  {
    id: "kntl-creamy-banana",
    name: "KNTL Creamy Banana Latte",
    category: "coffee",
    price: 14000,
    description:
      "Pisang yang manis dan lembut, diaduk bareng kopi susu. Rasa familiar, cocok buat yang baru mulai ngopi.",
    image: "/menu/banana-latte.svg",
    featured: true,
    badge: "FAVORIT",
  },
  {
    id: "kntl-creamy-hazelnut",
    name: "KNTL Creamy Hazelnut Latte",
    category: "coffee",
    price: 15000,
    description:
      "Hazelnut panggang yang wangi, susu creamy, dan espresso bold. Manis bertingkat buat pecinta kopi rasa.",
    image: "/menu/hazelnut-latte.svg",
  },
  {
    id: "kntl-matcha",
    name: "KNTL Matcha / Greentea",
    category: "non-coffee",
    price: 15000,
    description:
      "Matcha earthy dan creamy, nggak bikin enek. Segar diminum dingin, aman buat yang nggak ngopi.",
    image: "/menu/matcha.jpg",
  },
  {
    id: "kntl-chocolate",
    name: "KNTL Chocolate",
    category: "non-coffee",
    price: 15000,
    description:
      "Cokelat pekat yang di-blend dengan susu. Rasa dark chocolate yang hangat dan ramah di lidah.",
    image: "/menu/chocolate.svg",
    featured: true,
    badge: "NON-KOPI FAVORIT",
  },
  {
    id: "kntl-taro",
    name: "KNTL Taro Creamy",
    category: "non-coffee",
    price: 15000,
    description:
      "Taro lembut dengan warna ungu khas. Manis, creamy, dan bebas kafein.",
    image: "/menu/taro.svg",
  },
  {
    id: "kntl-red-velvet",
    name: "KNTL Red Velvet",
    category: "non-coffee",
    price: 16000,
    description:
      "Red velvet yang manis-gurih dengan sentuhan cocoa. Favorit buat yang datang bukan buat kopi.",
    image: "/menu/red-velvet.svg",
  },
];

export const menuCategories = [
  { id: "all", label: "Semua" },
  { id: "featured", label: "Best Seller" },
  { id: "coffee", label: "Coffee Based" },
  { id: "non-coffee", label: "Non-Coffee" },
] as const;

/* ------------------------------------------------------------
   ULASAN PELANGGAN
   Catatan: teks di bawah adalah contoh untuk mengisi tampilan.
   Ganti dengan kutipan ulasan asli dari Google Maps.
   ------------------------------------------------------------ */
export const reviews: Review[] = [
  {
    name: "Rani",
    initials: "R",
    quote:
      "Arennya beneran kental dan nggak bikin enek. Harga 13 ribu, tapi rasanya kayak kopi dua kali lipat harganya.",
    rating: 5,
    when: "2 minggu lalu",
    source: "Google",
  },
  {
    name: "Dimas",
    initials: "D",
    quote:
      "Sering mampir abis gym. Americano-nya seger, baristanya ramah. Lokasi di Ruko Wow gampang dicari.",
    rating: 5,
    when: "1 bulan lalu",
    source: "Google",
  },
  {
    name: "Ayu",
    initials: "A",
    quote:
      "Pandan latte-nya unik, wangi pandannya kerasa. Tempatnya simpel tapi bersih dan nyaman buat sebentar.",
    rating: 5,
    when: "3 minggu lalu",
    source: "Google",
  },
  {
    name: "Bagas",
    initials: "B",
    quote:
      "Pesan lewat WA dibalas cepat, cup-nya rapi. Cocok buat nemenin kerja pagi sebelum sesi tutup siang.",
    rating: 5,
    when: "1 bulan lalu",
    source: "Google",
  },
];

/* ------------------------------------------------------------
   OPSI LAYANAN DI KERANJANG
   ------------------------------------------------------------ */
export const serviceOptions: {
  id: ServiceType;
  label: string;
  note: string;
}[] = [
  { id: "takeaway", label: "Bawa Pulang", note: "Ambil di kedai" },
  { id: "dinein", label: "Makan di Tempat", note: "Nongkrong dulu" },
  { id: "delivery", label: "Pesan Antar", note: "Ongkir menyusul" },
];

/** Rekomendasi jumlah maksimal per item sekali pesan */
export const maxQtyPerItem = 20;
