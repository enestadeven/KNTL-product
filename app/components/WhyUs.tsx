import { siteConfig } from "@/app/lib/config";
import { formatRupiah } from "@/app/lib/format";
import {
  ClockIcon,
  CoffeeIcon,
  MapPinIcon,
  SparkIcon,
  WalletIcon,
} from "./Icons";

const reasons = [
  {
    icon: MapPinIcon,
    title: "Lokasi gampang mampir",
    body: "Di Ruko Wow Blok AP2 No. 9, satu baris dengan Eggy Gym. Habis olahraga, tinggal geser ke kedai.",
  },
  {
    icon: CoffeeIcon,
    title: "Pekat, tapi tetap creamy",
    body: "Espresso bold ketemu susu kental dan gula aren. Manisnya bisa request — nggak ada yang dipaksa.",
  },
  {
    icon: WalletIcon,
    title: "Harga mahasiswa, rasa serius",
    body: `Mulai ${formatRupiah(siteConfig.priceFrom)}. Nggak perlu mikir dua kali buat second cup atau traktir teman.`,
  },
  {
    icon: ClockIcon,
    title: "Buka dua sesi",
    body: "Pagi sampai siang, tutup, lalu buka lagi sore sampai malam. Sabtu dan Minggu tutup, ya.",
  },
];

export function WhyUs() {
  return (
    <section id="kenapa" className="grain relative overflow-hidden bg-paper-deep py-16 sm:py-20">
      <div className="section-shell grid gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <div className="flex items-baseline gap-3">
            <span className="font-display text-2xl leading-none text-caramel-deep">
              02
            </span>
            <span className="eyebrow">Kenapa mampir</span>
          </div>
          <h2 className="display-tight mt-3 text-[clamp(2.8rem,6.5vw,4.6rem)] text-ink">
            BUKAN KOPI
            <br />
            MAHAL.
            <br />
            <span className="text-caramel-deep">TAPI RACIKANNYA</span>
            <br />
            SERIUS.
          </h2>
          <p className="mt-5 max-w-md text-[14px] leading-relaxed text-ink/75">
            Kami nggak perlu bikin kopi yang rumit. Yang penting gelasnya pas:
            pekatnya dapat, creamy-nya dapat, harganya tetap masuk kantong.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-2.5">
            {["Bold", "Creamy", "Local"].map((word, index) => (
              <span
                key={word}
                className={`inline-flex items-center gap-1.5 border border-ink px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em] shadow-[2px_2px_0_0_#14110d] ${
                  index === 1
                    ? "rotate-2 bg-caramel text-ink"
                    : "bg-cream text-ink"
                }`}
              >
                <SparkIcon className="h-2.5 w-2.5" />
                {word}
              </span>
            ))}
          </div>

          <div className="mt-8 border-l-2 border-caramel-deep pl-4">
            <p className="font-display text-lg uppercase leading-tight tracking-wide text-ink">
              “Kopi yang nggak bikin dompet mikir.”
            </p>
            <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
              — prinsip dapur KNTL
            </p>
          </div>
        </div>

        <div className="lg:col-span-7">
          <ol className="border-t border-ink/20">
            {reasons.map((reason, index) => {
              const Icon = reason.icon;
              return (
                <li
                  key={reason.title}
                  className="group grid gap-3 border-b border-ink/20 py-5 sm:grid-cols-[auto_1fr] sm:gap-5 sm:py-6"
                >
                  <div className="flex items-center gap-3 sm:block">
                    <span className="font-display text-2xl leading-none text-caramel-deep">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="mt-0 grid h-9 w-9 place-items-center rounded-full border border-ink/20 bg-cream text-ink transition group-hover:bg-ink group-hover:text-cream sm:mt-2">
                      <Icon className="h-4 w-4" />
                    </span>
                  </div>
                  <div>
                    <h3 className="font-display text-xl uppercase leading-none tracking-wide text-ink">
                      {reason.title}
                    </h3>
                    <p className="mt-2 max-w-lg text-[13px] leading-relaxed text-muted">
                      {reason.body}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
