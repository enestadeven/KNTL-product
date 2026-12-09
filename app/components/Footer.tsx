import { siteConfig } from "@/app/lib/config";
import { generalWhatsAppLink } from "@/app/lib/format";
import { ArrowUpRight, MapPinIcon, WhatsAppIcon } from "./Icons";

const links = [
  { href: "#menu", label: "Menu & Harga" },
  { href: "#bestseller", label: "Best Seller" },
  { href: "#kenapa", label: "Kenapa Mampir" },
  { href: "#ulasan", label: "Ulasan" },
  { href: "#lokasi", label: "Lokasi & Jam" },
];

export function Footer() {
  return (
    <footer className="border-t-2 border-caramel bg-ink pb-10 pt-12 text-cream">
      <div className="section-shell">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-display text-6xl leading-none tracking-wide sm:text-7xl">
              KNTL
            </p>
            <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.32em] text-caramel">
              Es Kopi · by Mas O
            </p>
            <p className="mt-4 max-w-xs text-[13px] leading-relaxed text-cream/65">
              Kopi susu kental racikan Mas O. Dibuat buat teman nongkrong, habis
              nge-gym, dan hari-hari yang butuh sedikit rasa enak.
            </p>
            <a
              href={generalWhatsAppLink}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-wa mt-5 min-h-11 px-5 py-2.5"
            >
              <WhatsAppIcon className="h-4 w-4" />
              Pesan via WhatsApp
            </a>
          </div>

          <div className="lg:col-span-3">
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-cream/55">
              Jelajahi
            </p>
            <ul className="mt-4 space-y-2.5">
              {links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[13px] text-cream/70 transition hover:text-caramel"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-cream/55">
              Mampir
            </p>
            <a
              href={siteConfig.maps.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-4 flex items-start gap-2.5 text-[12.5px] leading-relaxed text-cream/70 transition hover:text-cream"
            >
              <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0 text-caramel" />
              <span>
                Ruko Wow Blok AP2 No. 9
                <br />
                Sawojajar, Kedungkandang
                <br />
                Kota Malang 65124
                <ArrowUpRight className="ml-1 inline h-3.5 w-3.5 opacity-60 transition group-hover:opacity-100" />
              </span>
            </a>

            <div className="mt-4 border-t border-cream/10 pt-4">
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-cream/55">
                Telepon / WA
              </p>
              <a
                href={generalWhatsAppLink}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 block text-[13px] font-semibold text-cream/80 transition hover:text-caramel"
              >
                {siteConfig.whatsapp.display}
              </a>
            </div>

            <div className="mt-4 border-t border-cream/10 pt-4">
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-cream/55">
                Jam buka
              </p>
              <p className="mt-1 text-[11.5px] leading-relaxed text-cream/60">
                Senin–Kamis 08.30–12.00 &amp; 15.30–20.00
                <br />
                Jumat 08.30–11.30 &amp; 15.00–20.00
                <br />
                Sabtu–Minggu tutup
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-cream/10 pt-5 text-[10.5px] text-cream/55 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © 2026 {siteConfig.fullName}. Dibuat untuk warga Sawojajar.
          </p>
          <div className="flex items-center gap-4">
            <a
              href={siteConfig.googleReviewsLink}
              target="_blank"
              rel="noopener noreferrer"
              className="transition hover:text-caramel"
            >
              Ulasan Google
            </a>
            <a href="#top" className="transition hover:text-caramel">
              Kembali ke atas ↑
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
