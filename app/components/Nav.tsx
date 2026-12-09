"use client";

import { Logo } from "./Logo";
import { useCart } from "@/app/context/CartContext";
import { generalWhatsAppLink } from "@/app/lib/format";
import { BagIcon, WhatsAppIcon } from "./Icons";

const navLinks = [
  { href: "#menu", label: "Menu" },
  { href: "#kenapa", label: "Kenapa Mampir" },
  { href: "#ulasan", label: "Ulasan" },
  { href: "#lokasi", label: "Lokasi" },
];

export function Nav() {
  const { count, openCart } = useCart();

  return (
    <header className="sticky top-0 z-40 border-b border-ink/10 bg-paper/90 backdrop-blur-md">
      <div className="section-shell flex h-[68px] items-center justify-between gap-4">
        <a href="#top">
          <Logo />
        </a>

        <nav aria-label="Navigasi utama" className="hidden items-center gap-7 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative text-[13px] font-semibold text-ink/80 transition hover:text-ink"
            >
              {link.label}
              <span className="absolute -bottom-1 left-0 h-px w-0 bg-caramel transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="#menu"
            className="text-[13px] font-semibold text-ink/80 md:hidden"
          >
            Menu
          </a>
          <button
            type="button"
            onClick={openCart}
            className="relative grid h-11 w-11 place-items-center rounded-full border border-ink/20 bg-cream text-ink transition hover:border-ink hover:bg-caramel/20"
            aria-label={`Buka keranjang${count > 0 ? `, ${count} item` : ""}`}
          >
            <BagIcon className="h-5 w-5" />
            {count > 0 && (
              <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-caramel px-1 text-[10px] font-bold text-ink ring-2 ring-paper">
                {count}
              </span>
            )}
          </button>
          <a
            href={generalWhatsAppLink}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-wa hidden min-h-11 px-5 py-2.5 sm:inline-flex"
          >
            <WhatsAppIcon className="h-4 w-4" />
            Pesan
          </a>
          <a
            href={generalWhatsAppLink}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Pesan via WhatsApp"
            className="grid h-11 w-11 place-items-center rounded-full border border-[#1e6b43] bg-[#1e6b43] text-white sm:hidden"
          >
            <WhatsAppIcon className="h-5 w-5" />
          </a>
        </div>
      </div>
    </header>
  );
}
