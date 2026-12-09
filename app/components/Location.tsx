import { siteConfig } from "@/app/lib/config";
import { generalWhatsAppLink } from "@/app/lib/format";
import { ScheduleList } from "./ScheduleList";
import {
  ArrowUpRight,
  ClockIcon,
  MapPinIcon,
  WhatsAppIcon,
} from "./Icons";

export function Location() {
  const { address, maps } = siteConfig;

  return (
    <section id="lokasi" className="grain relative overflow-hidden bg-espresso py-16 text-cream sm:py-20">
      <div
        aria-hidden
        className="pointer-events-none absolute -left-10 bottom-0 select-none font-display text-[24vw] leading-none text-cream/[0.03]"
      >
        MAMPIR
      </div>

      <div className="section-shell relative">
        <div className="flex flex-col gap-4 border-b border-cream/15 pb-7 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="flex items-baseline gap-3">
              <span className="font-display text-2xl leading-none text-caramel">
                04
              </span>
              <span className="text-[11px] font-bold uppercase tracking-[0.24em] text-cream/60">
                Lokasi &amp; jam buka
              </span>
            </div>
            <h2 className="display-tight mt-3 text-[clamp(2.8rem,7vw,5rem)]">
              MAMPIR KE
              <br />
              <span className="text-caramel">SAWOJAJAR.</span>
            </h2>
          </div>
          <p className="max-w-sm text-[13.5px] leading-relaxed text-cream/70">
            Satu baris dengan Eggy Gym. Kalau habis nge-gym atau lagi lewat
            Kedungkandang, mampir dulu — kopinya dingin, harganya adem.
          </p>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-cream/15 bg-cream/[0.06] p-5">
              <span className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-caramel">
                <MapPinIcon className="h-3.5 w-3.5" />
                Alamat
              </span>
              <h3 className="mt-3 font-display text-2xl uppercase leading-none tracking-wide">
                {siteConfig.fullName}
              </h3>
              <p className="mt-3 text-[13px] leading-relaxed text-cream/75">
                {address.line1}
                <br />
                {address.line2}
                <br />
                {address.city}
              </p>
              <p className="mt-3 inline-flex rounded-md border border-cream/15 bg-espresso px-2.5 py-1.5 font-mono text-[10.5px] text-cream/60">
                Plus Code: {address.plusCode}
              </p>
              <p className="mt-3 text-[11.5px] leading-relaxed text-cream/50">
                {address.landmark}
              </p>
            </div>

            <div className="mt-4 flex items-start gap-3 rounded-2xl border border-caramel bg-caramel/15 p-4">
              <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-full border border-caramel/50 bg-caramel text-ink">
                <ClockIcon className="h-4 w-4" />
              </span>
              <div>
                <p className="font-display text-lg uppercase leading-tight tracking-wide text-caramel">
                  Tutup siang 12.00,
                  <br />
                  buka lagi 15.30.
                </p>
                <p className="mt-1 text-[11px] leading-relaxed text-cream/60">
                  Kedai buka dua sesi. Jumat tutup pukul 11.30 dan buka lagi
                  15.00. Sabtu–Minggu tutup.
                </p>
              </div>
            </div>

            <div className="mt-5">
              <ScheduleList />
            </div>

            <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
              <a
                href={maps.link}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-caramel flex-1"
              >
                <MapPinIcon className="h-4 w-4" />
                Buka di Google Maps
              </a>
              <a
                href={generalWhatsAppLink}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-wa flex-1"
              >
                <WhatsAppIcon className="h-4 w-4" />
                Chat WhatsApp
              </a>
            </div>

            <p className="mt-3 text-[10.5px] leading-relaxed text-cream/45">
              Pesan antar via WhatsApp. Ongkir menyesuaikan jarak dan
              dikonfirmasi sebelum pesanan diproses.
            </p>
          </div>

          <div className="lg:col-span-7">
            <div className="relative h-full min-h-[420px] overflow-hidden rounded-2xl border-2 border-cream/20 bg-paper-deep">
              <iframe
                title={`Peta lokasi ${siteConfig.fullName}`}
                src={maps.embed}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="absolute inset-0 h-full w-full"
              />

              <div className="pointer-events-none absolute left-4 top-4 max-w-[230px] rotate-[-2deg] border border-ink bg-cream px-3 py-2 text-ink shadow-[3px_3px_0_0_#14110d]">
                <span className="block text-[9px] font-bold uppercase tracking-[0.16em] text-muted">
                  Patokan
                </span>
                <span className="mt-0.5 block font-display text-sm uppercase leading-tight tracking-wide">
                  Ruko Wow · Blok AP2 No. 9
                </span>
              </div>

              <a
                href={maps.link}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full border border-ink bg-cream px-3 py-2 text-[10.5px] font-bold text-ink shadow-[2px_2px_0_0_#14110d] transition hover:bg-caramel"
              >
                Perbesar peta
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
