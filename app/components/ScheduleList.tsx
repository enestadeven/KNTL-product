"use client";

import { useEffect, useState } from "react";
import { hours } from "@/app/lib/config";
import { formatShift, getJakartaNow } from "@/app/lib/hours";
import { ClockIcon } from "./Icons";

export function ScheduleList() {
  const [today, setToday] = useState<number | null>(null);

  useEffect(() => {
    const update = () => setToday(getJakartaNow().day);
    update();
    const timer = window.setInterval(update, 60_000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="overflow-hidden rounded-xl border border-ink/15 bg-paper">
      <div className="flex items-center justify-between gap-3 border-b border-ink/15 px-4 py-3">
        <span className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-ink">
          <ClockIcon className="h-3.5 w-3.5" />
          Jam buka
        </span>
        <span className="text-[10px] font-semibold text-muted">Dua sesi</span>
      </div>

      <ul className="divide-y divide-ink/10">
        {hours.map((day) => {
          const closed = day.shifts.length === 0;
          const isToday = today === day.day;
          return (
            <li
              key={day.day}
              className={`flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 ${
                isToday ? "bg-caramel/15" : ""
              }`}
            >
              <span className="flex items-center gap-2">
                <span className="w-14 text-[12px] font-bold text-ink">{day.label}</span>
                {isToday && (
                  <span className="rounded-full bg-ink px-2 py-0.5 text-[8px] font-bold uppercase tracking-[0.1em] text-cream">
                    hari ini
                  </span>
                )}
              </span>

              {closed ? (
                <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-muted">
                  Tutup
                </span>
              ) : (
                <span className="flex flex-wrap gap-1.5">
                  {day.shifts.map((shift) => (
                    <span
                      key={`${day.day}-${shift.open}`}
                      className="rounded-full border border-ink/15 bg-cream px-2.5 py-1 text-[10.5px] font-semibold text-ink"
                    >
                      {formatShift(shift)}
                    </span>
                  ))}
                </span>
              )}
            </li>
          );
        })}
      </ul>

      <p className="border-t border-ink/15 bg-cream/60 px-4 py-2.5 text-[10px] leading-relaxed text-muted">
        Tutup siang pukul 12.00 dan buka lagi sore. Jumat tutup lebih awal pukul
        11.30.
      </p>
    </div>
  );
}
