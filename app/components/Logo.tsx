export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className="flex shrink-0 items-center gap-2.5">
      <span
        className={`relative grid h-10 w-10 place-items-center rounded-full border-2 ${
          light ? "border-cream bg-cream text-ink" : "border-ink bg-ink text-cream"
        }`}
        aria-hidden
      >
        <span className="font-display text-xl leading-none">K</span>
        <span className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full bg-caramel ring-2 ring-paper" />
      </span>
      <span className="leading-none">
        <span
          className={`block font-display text-[1.35rem] leading-none tracking-wide ${
            light ? "text-cream" : "text-ink"
          }`}
        >
          KNTL
        </span>
        <span
          className={`mt-1 block whitespace-nowrap text-[8.5px] font-bold uppercase tracking-[0.2em] sm:text-[9px] sm:tracking-[0.28em] ${
            light ? "text-cream/60" : "text-muted"
          }`}
        >
          Es Kopi · by Mas O
        </span>
      </span>
    </span>
  );
}
