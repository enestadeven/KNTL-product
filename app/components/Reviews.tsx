import { reviews, siteConfig } from "@/app/lib/config";
import { formatRating } from "@/app/lib/format";
import type { RatingSummary } from "@/app/lib/types";
import { Stars } from "./Stars";
import { ArrowUpRight } from "./Icons";

export function Reviews({ rating }: { rating: RatingSummary }) {
  return (
    <section id="ulasan" className="border-y border-ink/10 bg-cream py-16 sm:py-20">
      <div className="section-shell grid gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-4">
          <div className="flex items-baseline gap-3">
            <span className="font-display text-2xl leading-none text-caramel-deep">
              03
            </span>
            <span className="eyebrow">Kata mereka</span>
          </div>
          <h2 className="display-tight mt-3 text-[clamp(2.8rem,6.5vw,4.4rem)] text-ink">
            KATA WARGA
            <br />
            SAWOJAJAR.
          </h2>

          <div className="mt-7 inline-flex flex-col rounded-2xl border-2 border-ink bg-paper p-5 shadow-[5px_5px_0_0_#14110d]">
            <div className="flex items-end gap-3">
              <span className="font-display text-6xl leading-none text-ink">
                {formatRating(rating.value)}
              </span>
              <span className="pb-1">
                <Stars rating={rating.value} starClassName="h-4 w-4" />
                <span className="mt-1 block text-[10px] font-bold uppercase tracking-[0.14em] text-muted">
                  {rating.count} ulasan
                </span>
              </span>
            </div>
            <p className="mt-2 text-[11px] leading-relaxed text-muted">
              Rating dan jumlah ulasan mengikuti listing Google Maps
              {rating.live ? " (data live)" : ""}.
            </p>
            <a
              href={siteConfig.googleReviewsLink}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-ink underline decoration-caramel decoration-2 underline-offset-4 transition hover:text-caramel-deep"
            >
              Baca di Google Maps
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
          {reviews.map((review) => (
            <figure
              key={review.name}
              className="card card-hover flex flex-col justify-between p-5"
            >
              <div>
                <div className="flex items-center justify-between">
                  <Stars rating={review.rating} starClassName="h-3.5 w-3.5" />
                  <span className="font-display text-2xl leading-none text-caramel/50">
                    ”
                  </span>
                </div>
                <blockquote className="mt-3 text-[13px] leading-relaxed text-ink/80">
                  “{review.quote}”
                </blockquote>
              </div>
              <figcaption className="mt-5 flex items-center gap-3 border-t border-dashed border-ink/20 pt-3.5">
                <span className="grid h-8 w-8 place-items-center rounded-full border border-ink/20 bg-paper-deep text-[11px] font-bold text-ink">
                  {review.initials}
                </span>
                <span className="leading-tight">
                  <span className="block text-[12px] font-bold text-ink">
                    {review.name}
                  </span>
                  <span className="mt-0.5 block text-[10px] text-muted">
                    {review.source} · {review.when}
                  </span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
