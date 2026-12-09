"use client";

import { useCart } from "@/app/context/CartContext";
import { formatRupiah, generalWhatsAppLink } from "@/app/lib/format";
import { BagIcon, WhatsAppIcon } from "./Icons";

export function StickyBar() {
  const { count, subtotal, openCart } = useCart();

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t-2 border-ink bg-ink text-cream md:hidden">
      <div className="flex items-center gap-2.5 px-4 pb-[max(0.65rem,env(safe-area-inset-bottom))] pt-2.5">
        <div className="min-w-0 flex-1">
          {count > 0 ? (
            <>
              <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-cream/50">
                {count} item · total
              </p>
              <p className="truncate font-display text-xl leading-tight text-cream">
                {formatRupiah(subtotal)}
              </p>
            </>
          ) : (
            <>
              <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-cream/50">
                Es Kopi KNTL · by Mas O
              </p>
              <p className="truncate font-display text-lg leading-tight text-cream">
                Mulai {formatRupiah(10000)}
              </p>
            </>
          )}
        </div>

        <a
          href={generalWhatsAppLink}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat WhatsApp"
          className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-cream/25 text-cream transition hover:bg-cream/10"
        >
          <WhatsAppIcon className="h-5 w-5" />
        </a>

        {count > 0 ? (
          <button
            type="button"
            onClick={openCart}
            className="btn-caramel min-h-11 shrink-0 px-4 py-2 text-[12px]"
          >
            <BagIcon className="h-4 w-4" />
            Keranjang ({count})
          </button>
        ) : (
          <a
            href="#menu"
            className="btn-caramel min-h-11 shrink-0 px-4 py-2 text-[12px]"
          >
            Lihat Menu
          </a>
        )}
      </div>
    </div>
  );
}
