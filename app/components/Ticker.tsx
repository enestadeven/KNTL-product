import { SparkIcon } from "./Icons";

const words = [
  "ES KOPI KNTL",
  "KENTAL",
  "CREAMY",
  "RAMAH KANTONG",
  "SAWOJAJAR",
  "PESAN VIA WA",
];

function TickerGroup({ hidden = false }: { hidden?: boolean }) {
  return (
    <span className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {words.map((word) => (
        <span key={word} className="flex items-center">
          <span className="px-5 font-display text-base uppercase tracking-[0.14em] sm:text-lg">
            {word}
          </span>
          <SparkIcon className="h-3.5 w-3.5 opacity-70" />
        </span>
      ))}
    </span>
  );
}

export function Ticker() {
  return (
    <div className="relative overflow-hidden border-y-2 border-ink bg-caramel py-3 text-ink">
      <div className="flex w-max animate-ticker motion-reduce:animate-none">
        <TickerGroup />
        <TickerGroup hidden />
      </div>
    </div>
  );
}
