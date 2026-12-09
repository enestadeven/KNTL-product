"use client";

import { useMemo, useState } from "react";
import { menu, menuCategories } from "@/app/lib/config";
import { generalWhatsAppLink } from "@/app/lib/format";
import { MenuCard } from "./MenuCard";
import { ArrowUpRight, SparkIcon, WhatsAppIcon } from "./Icons";

type CategoryId = (typeof menuCategories)[number]["id"];

export function MenuSection() {
  const [category, setCategory] = useState<CategoryId>("all");

  const counts = useMemo(() => {
    return {
      all: menu.length,
      featured: menu.filter((item) => item.featured).length,
      coffee: menu.filter((item) => item.category === "coffee").length,
      "non-coffee": menu.filter((item) => item.category === "non-coffee").length,
    } satisfies Record<CategoryId, number>;
  }, []);

  const visible = useMemo(() => {
    if (category === "all") return menu;
    if (category === "featured") return menu.filter((item) => item.featured);
    return menu.filter((item) => item.category === category);
  }, [category]);

  return (
    <section id="menu" className="border-y border-ink/10 bg-cream py-16 sm:py-20">
      <div className="section-shell">
        <div className="flex flex-col gap-5 border-b border-ink/15 pb-7 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="flex items-baseline gap-3">
              <span className="font-display text-2xl leading-none text-caramel-deep">
                01
              </span>
              <span className="eyebrow">Menu &amp; Harga</span>
            </div>
            <h2 className="display-tight mt-3 text-[clamp(2.8rem,7vw,5rem)] text-ink">
              PILIH RACIKANMU.
            </h2>
          </div>
          <p className="max-w-sm text-[13.5px] leading-relaxed text-muted">
            Dari kopi yang pekat sampai yang sama sekali nggak ngopi. Semua
            diseduh dingin, semua ramah kantong.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Kategori menu"
          className="hide-scrollbar mt-6 flex gap-2 overflow-x-auto pb-1"
        >
          {menuCategories.map((tab) => {
            const active = tab.id === category;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                aria-controls="menu-grid"
                onClick={() => setCategory(tab.id)}
                className={`inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-2.5 text-[12px] font-bold transition ${
                  active
                    ? "border-ink bg-ink text-cream"
                    : "border-ink/20 bg-transparent text-ink/75 hover:border-ink/60 hover:text-ink"
                }`}
              >
                {tab.id === "featured" && (
                  <SparkIcon
                    className={`h-3 w-3 ${active ? "text-caramel" : "text-caramel-deep"}`}
                  />
                )}
                {tab.label}
                <span
                  className={`grid h-5 min-w-5 place-items-center rounded-full px-1 text-[9px] font-bold ${
                    active ? "bg-cream/20 text-cream" : "bg-ink/10 text-ink/60"
                  }`}
                >
                  {counts[tab.id]}
                </span>
              </button>
            );
          })}
        </div>

        <div
          id="menu-grid"
          role="tabpanel"
          className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {visible.map((item) => (
            <MenuCard key={`${category}-${item.id}`} item={item} />
          ))}
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-xl border border-ink/15 bg-paper/70 p-4 sm:flex-row sm:items-center sm:p-5">
          <p className="max-w-lg text-[12.5px] leading-relaxed text-muted">
            Bisa request <span className="font-semibold text-ink">less sugar</span>,{" "}
            <span className="font-semibold text-ink">no ice</span>, atau tambah
            espresso. Tulis di catatan saat checkout — nanti dikonfirmasi Mas O.
          </p>
          <a
            href={generalWhatsAppLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.12em] text-ink underline decoration-caramel decoration-2 underline-offset-4 transition hover:text-caramel-deep"
          >
            <WhatsAppIcon className="h-4 w-4" />
            Tanya stok hari ini
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
