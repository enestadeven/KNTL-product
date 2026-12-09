export type MenuCategory = "coffee" | "non-coffee";

export type MenuItem = {
  /** ID unik, dipakai untuk keranjang. Jangan diubah setelah dipakai. */
  id: string;
  name: string;
  category: MenuCategory;
  /** Harga dalam rupiah, tulis angka saja. Contoh: 13000 */
  price: number;
  description: string;
  /** Path foto dari folder public. Contoh: "/menu/aren-latte.jpg" */
  image: string;
  /** Tampilkan di bagian paling dicari */
  featured?: boolean;
  /** Label kecil di kartu, contoh: "BEST SELLER" */
  badge?: string;
};

export type Shift = {
  /** Format 24 jam, contoh: "08.30" */
  open: string;
  close: string;
};

export type DaySchedule = {
  /** 0 = Minggu, 1 = Senin, ... 6 = Sabtu */
  day: number;
  label: string;
  short: string;
  shifts: Shift[];
};

export type Review = {
  name: string;
  initials: string;
  quote: string;
  rating: number;
  when: string;
  source: string;
};

export type ServiceType = "takeaway" | "dinein" | "delivery";

export type OpeningState = "open" | "closed";

export type StoreStatus = {
  state: OpeningState;
  label: string;
  detail: string;
};

export type RatingSummary = {
  value: number;
  count: number;
  live: boolean;
};
