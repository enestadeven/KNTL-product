"use client";

import Image from "next/image";
import { useState } from "react";
import { useCart } from "@/app/context/CartContext";
import { formatRupiah } from "@/app/lib/format";
import type { MenuItem } from "@/app/lib/types";
import { CheckIcon, PlusIcon } from "./Icons";

export function MenuCard({
  item,
  rank,
  className = "",
}: {
  item: MenuItem;
  rank?: number;
  className?: string;
}) {
  const { items, add } = useCart();
  const [justAdded, setJustAdded] = useState(false);
  const qty = items[item.id] ?? 0;

  const handleAdd = () => {
    add(item.id);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1400);
  };

  return (
    <article
      className={`card card-hover group flex flex-col overflow-hidden ${className}`}
    >
      <div className="relative aspect-[4/3.35] overflow-hidden border-b border-ink/10 bg-paper-deep">
        <Image
          src={item.image}
          alt={`${item.name} — Es Kopi KNTL by Mas O`}
          fill
          sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 31vw"
          className="object-cover transition duration-700 group-hover:scale-[1.04]"
        />

        <div className="absolute left-3 top-3 flex flex-col items-start gap-2">
          {item.badge && (
            <span className="rounded-full border border-ink bg-caramel px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.14em] text-ink shadow-[2px_2px_0_0_#14110d]">
              {item.badge}
            </span>
          )}
          {typeof rank === "number" && (
            <span className="grid h-8 w-8 place-items-center rounded-full border border-ink bg-cream font-display text-sm text-ink">
              {String(rank).padStart(2, "0")}
            </span>
          )}
        </div>

        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 bg-gradient-to-t from-ink/45 to-transparent p-3 pt-8">
          <span className="price-tab">{formatRupiah(item.price)}</span>
          {qty > 0 && (
            <span className="rounded-full border border-ink bg-cream px-2.5 py-1 text-[10px] font-bold text-ink">
              {qty} di keranjang
            </span>
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <h3 className="font-display text-[1.35rem] uppercase leading-[0.95] tracking-wide text-ink">
          {item.name}
        </h3>
        <p className="mt-2 line-clamp-3 text-[12.5px] leading-relaxed text-muted">
          {item.description}
        </p>

        <div className="mt-4 flex items-center justify-between gap-3 border-t border-dashed border-ink/20 pt-3.5">
          <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
            {item.category === "coffee" ? "Coffee based" : "Non-coffee"}
          </span>
          <button
            type="button"
            onClick={handleAdd}
            aria-label={`Tambah ${item.name} ke keranjang`}
            className={`inline-flex min-h-9 items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-[11.5px] font-bold transition ${
              justAdded
                ? "border-leaf bg-leaf text-cream"
                : "border-ink bg-ink text-cream hover:bg-caramel hover:text-ink"
            }`}
          >
            {justAdded ? (
              <>
                <CheckIcon className="h-3.5 w-3.5" />
                Masuk
              </>
            ) : (
              <>
                <PlusIcon className="h-3.5 w-3.5" />
                Tambah
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}
