import Image from "next/image";
import { siteConfig, hoursSummary } from "@/app/lib/config";
import { formatRating, formatRupiah, generalWhatsAppLink } from "@/app/lib/format";
import type { RatingSummary } from "@/app/lib/types";
import { Stars } from "./Stars";
import { OpenStatus } from "./OpenStatus";
import {
  ClockIcon,
  CoffeeIcon,
  MapPinIcon,
  SparkIcon,
  WalletIcon,
  WhatsAppIcon,
} from "./Icons";

function Fact({
  icon,
  title,
  subtitle,
}: {
  icon: React.ReactNode;
  title: string;
  subtitle: string;
}) {
  return (
    <div className="flex items-start gap-2.5">
      <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full border border-ink/20 bg-cream text-ink">
        {icon}
      </span>
      <span className="leading-tight">
        <span className="block text-[13px] font-bold text-ink">{title}</span>
        <span className="mt-0.5 block text-[11px] text-muted">{subtitle}</span>
      </span>
    </div>
  );
}

export function Hero({ rating }: { rating: RatingSummary }) {
  return (
    <section
      id="top"
      className="grain relative overflow-hidden border-b border-ink/10 bg-paper pb-14 pt-7 sm:pb-20 sm:pt-10 lg:pb-24"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-16 left-1/2 hidden -translate-x-1/2 select-none font-display text-[26vw] leading-none text-ink/[0.035] lg:block"
      >
        KENTAL
      </div>
      <SparkIcon
        aria-hidden
        className="absolute left-[4%] top-24 h-8 w-8 animate-float-slow text-caramel/70"
      />

      <div className="section-shell relative grid items-center gap-12 lg:grid-cols-[1.02fr_0.98fr] lg:gap-8">
        <div className="animate-rise">
          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={siteConfig.googleReviewsLink}
              target="_blank"
              rel="noopener noreferrer"
              className="tag bg-ink text-cream transition hover:bg-espresso"
            >
              <Stars rating={rating.value} starClassName="h-3 w-3" />
              <span>
                {formatRating(rating.value)} · {rating.count} ulasan Google
              </span>
            </a>
            <OpenStatus />
          </div>

          <h1 className="mt-6">
            <span className="sr-only">
              {siteConfig.fullName} — es kopi susu kental, creamy, dan ramah kantong
              di Sawojajar, Kota Malang.
            </span>
            <span aria-hidden className="block">
              <span className="mb-1 block text-[10px] font-bold uppercase tracking-[0.42em] text-muted sm:text-[11px]">
                Es Kopi · Sawojajar, Malang
              </span>
              <span className="display-tight block text-[clamp(5.4rem,17vw,10.5rem)] text-ink">
                KNTL
              </span>
              <span className="mt-2 flex items-center gap-3">
                <span className="h-[2px] w-9 bg-ink" />
                <span className="font-display text-xl uppercase tracking-[0.18em] text-ink sm:text-2xl">
                  by Mas O
                </span>
              </span>
            </span>
          </h1>

          <p className="mt-5 max-w-md text-[1.06rem] leading-relaxed text-ink/80 sm:text-lg">
            <span className="font-display text-[1.25em] uppercase leading-none">
              Kental. Creamy. Ramah kantong.
            </span>
            <br />
            Racikan Mas O buat teman nongkrong, teman habis nge-gym, atau teman
            lembur. Pekatnya serius, manisnya pas, harganya nggak bikin mikir dua
            kali.
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <a
              href={generalWhatsAppLink}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-wa w-full sm:w-auto"
            >
              <WhatsAppIcon className="h-5 w-5" />
              Pesan via WhatsApp
            </a>
            <a href="#menu" className="btn-outline w-full sm:w-auto">
              Lihat Menu &amp; Harga
            </a>
            <a
              href={siteConfig.maps.link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-10 items-center justify-center gap-1.5 text-[13px] font-semibold text-ink underline decoration-caramel decoration-2 underline-offset-4 transition hover:text-caramel-deep"
            >
              <MapPinIcon className="h-4 w-4" />
              Cari lokasi
            </a>
          </div>

          <div className="mt-8 flex flex-wrap gap-x-7 gap-y-4 border-t border-ink/15 pt-5">
            <Fact
              icon={<WalletIcon className="h-4 w-4" />}
              title={`Mulai ${formatRupiah(siteConfig.priceFrom)}`}
              subtitle="Kopi 10–15 ribuan"
            />
            <Fact
              icon={<CoffeeIcon className="h-4 w-4" />}
              title="Dine-in & Takeaway"
              subtitle="Bisa juga pesan antar"
            />
            <Fact
              icon={<MapPinIcon className="h-4 w-4" />}
              title="Ruko Wow AP2/9"
              subtitle="Samping Eggy Gym"
            />
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[470px] pb-8 lg:pb-10">
          <div
            aria-hidden
            className="absolute -right-3 top-10 h-40 w-40 rounded-full bg-leaf/15 blur-2xl"
          />
          <div
            aria-hidden
            className="absolute -left-4 bottom-20 h-48 w-48 rounded-full bg-caramel/25 blur-2xl"
          />

          <div className="relative rotate-[1.5deg] overflow-hidden rounded-[1.75rem] border-2 border-ink bg-paper-deep shadow-[10px_12px_0_0_#14110d]">
            <Image
              src="/menu/hero-cup.svg"
              alt="Es kopi susu kental KNTL by Mas O dalam cup transparan"
              width={900}
              height={1100}
              preload
              sizes="(max-width: 1024px) 90vw, 470px"
              className="h-auto w-full"
            />
            <div
              aria-hidden
              className="absolute left-1/2 top-0 h-7 w-32 -translate-x-1/2 -translate-y-1/2 -rotate-3 border border-ink/15 bg-cream/80 backdrop-blur-sm"
            />
          </div>

          <a
            href={siteConfig.googleReviewsLink}
            target="_blank"
            rel="noopener noreferrer"
            className="absolute -bottom-1 left-1/2 flex -translate-x-1/2 items-center gap-3 rounded-xl border-2 border-ink bg-cream px-4 py-2.5 shadow-[4px_4px_0_0_#14110d] transition hover:-translate-y-0.5 sm:left-0 sm:translate-x-0"
          >
            <span className="font-display text-3xl leading-none text-ink">
              {formatRating(rating.value)}
            </span>
            <span className="leading-tight">
              <Stars rating={rating.value} starClassName="h-3 w-3" />
              <span className="mt-0.5 block text-[10px] font-semibold uppercase tracking-[0.12em] text-muted">
                {rating.count} ulasan Google
              </span>
            </span>
          </a>

          <div
            aria-hidden
            className="absolute -right-2 top-2 grid h-24 w-24 rotate-12 place-items-center rounded-full border-2 border-ink bg-caramel text-center font-display leading-none text-ink shadow-[4px_4px_0_0_#14110d] sm:-right-5"
          >
            <span className="pt-1">
              <span className="block text-[8px] uppercase tracking-[0.2em]">Mulai</span>
              <span className="block text-[1.8rem]">10K</span>
            </span>
          </div>

          <div className="absolute -left-2 top-[38%] hidden rotate-[-7deg] border border-ink bg-leaf px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.18em] text-cream shadow-[3px_3px_0_0_#14110d] sm:block">
            Racikan bold · Fresh
          </div>
        </div>
      </div>

      <div className="section-shell mt-8 hidden items-center gap-2 text-[11px] text-muted lg:flex">
        <ClockIcon className="h-3.5 w-3.5" />
        <span>{hoursSummary}</span>
      </div>
    </section>
  );
}
