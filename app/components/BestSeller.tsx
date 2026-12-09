import { menu } from "@/app/lib/config";
import { MenuCard } from "./MenuCard";
import { ArrowUpRight, SparkIcon } from "./Icons";

export function BestSeller() {
  const featured = menu.filter((item) => item.featured);

  return (
    <section id="bestseller" className="grain relative overflow-hidden bg-espresso py-16 text-cream sm:py-20">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-6 top-8 select-none font-display text-[22vw] leading-none text-cream/[0.035]"
      >
        KNTL
      </div>

      <div className="section-shell relative">
        <div className="flex flex-col gap-5 border-b border-cream/15 pb-7 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="flex items-center gap-2.5">
              <SparkIcon className="h-4 w-4 text-caramel" />
              <span className="text-[11px] font-bold uppercase tracking-[0.24em] text-cream/60">
                Paling dicari
              </span>
            </div>
            <h2 className="display-tight mt-3 text-[clamp(2.8rem,7vw,5rem)]">
              YANG SELALU
              <br />
              <span className="text-caramel">HABIS DULU.</span>
            </h2>
          </div>
          <div className="max-w-sm">
            <p className="text-[13.5px] leading-relaxed text-cream/70">
              Tiga gelas yang paling sering balik lagi ke sini. Kalau bingung
              mau mulai dari mana, pesan yang Aren — itu gerbang masuknya.
            </p>
            <a
              href="#menu"
              className="mt-4 inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-cream underline decoration-caramel decoration-2 underline-offset-4 transition hover:text-caramel"
            >
              Lihat semua menu
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        <div className="hide-scrollbar -mx-5 mt-7 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 sm:-mx-8 sm:px-8 lg:mx-0 lg:grid lg:grid-cols-3 lg:overflow-visible lg:px-0">
          {featured.map((item, index) => (
            <MenuCard
              key={item.id}
              item={item}
              rank={index + 1}
              className="min-w-[82%] snap-start sm:min-w-[46%] lg:min-w-0"
            />
          ))}
        </div>

        <p className="mt-5 text-[11px] text-cream/45">
          Harga sudah termasuk es dan cup. Ongkir pesan antar menyesuaikan jarak.
        </p>
      </div>
    </section>
  );
}
