import { hours } from "./config";
import type { DaySchedule, Shift, StoreStatus } from "./types";

const JAKARTA_TIME_ZONE = "Asia/Jakarta";
const DAY_NAMES = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"] as const;
const SHORT_DAY: Record<string, number> = {
  Sun: 0,
  Mon: 1,
  Tue: 2,
  Wed: 3,
  Thu: 4,
  Fri: 5,
  Sat: 6,
};

export function timeToMinutes(time: string): number {
  const [hour, minute] = time.split(".").map(Number);
  return hour * 60 + minute;
}

export function minutesToTime(minutes: number): string {
  const hour = Math.floor(minutes / 60);
  const minute = minutes % 60;
  return `${String(hour).padStart(2, "0")}.${String(minute).padStart(2, "0")}`;
}

export function formatShift(shift: Shift): string {
  return `${shift.open}–${shift.close}`;
}

export function getScheduleForDay(day: number): DaySchedule | undefined {
  return hours.find((item) => item.day === day);
}

/** Waktu sekarang di zona Asia/Jakarta, aman dipakai di server maupun browser. */
export function getJakartaNow(date: Date = new Date()): { day: number; minutes: number } {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: JAKARTA_TIME_ZONE,
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(date);

  const weekday = parts.find((part) => part.type === "weekday")?.value ?? "Sun";
  const hour = Number(parts.find((part) => part.type === "hour")?.value ?? "0");
  const minute = Number(parts.find((part) => part.type === "minute")?.value ?? "0");

  return {
    day: SHORT_DAY[weekday] ?? 0,
    minutes: hour * 60 + minute,
  };
}

function nextOpening(today: number, afterMinutes?: number): string {
  for (let offset = 0; offset <= 7; offset += 1) {
    const day = (today + offset + 7) % 7;
    const schedule = getScheduleForDay(day);
    if (!schedule || schedule.shifts.length === 0) continue;

    const shifts = [...schedule.shifts].sort(
      (a, b) => timeToMinutes(a.open) - timeToMinutes(b.open),
    );

    const candidate =
      offset === 0 && afterMinutes !== undefined
        ? shifts.find((shift) => timeToMinutes(shift.open) > afterMinutes)
        : shifts[0];

    if (!candidate) continue;

    const when =
      offset === 0
        ? "hari ini"
        : offset === 1
          ? "besok"
          : DAY_NAMES[day];

    return `Buka ${when} ${candidate.open} WIB`;
  }

  return "Cek WhatsApp untuk jadwal terbaru";
}

/**
 * Status buka/tutup berdasarkan waktu WIB dan jadwal split shift.
 * Panggil hanya di client (useEffect) agar tidak mismatch saat hidrasi.
 */
export function getStoreStatus(date: Date = new Date()): StoreStatus {
  const { day, minutes } = getJakartaNow(date);
  const schedule = getScheduleForDay(day);

  if (!schedule || schedule.shifts.length === 0) {
    return {
      state: "closed",
      label: "Tutup hari ini",
      detail: nextOpening(day),
    };
  }

  const shifts = [...schedule.shifts].sort(
    (a, b) => timeToMinutes(a.open) - timeToMinutes(b.open),
  );

  for (let index = 0; index < shifts.length; index += 1) {
    const shift = shifts[index];
    const open = timeToMinutes(shift.open);
    const close = timeToMinutes(shift.close);
    const nextShift = shifts[index + 1];

    if (minutes >= open && minutes < close) {
      return {
        state: "open",
        label: "Buka sekarang",
        detail: `Tutup ${shift.close} WIB`,
      };
    }

    if (
      nextShift &&
      minutes >= close &&
      minutes < timeToMinutes(nextShift.open)
    ) {
      return {
        state: "closed",
        label: "Tutup siang",
        detail: `Buka lagi ${nextShift.open} WIB`,
      };
    }
  }

  const firstShift = shifts[0];
  const lastShift = shifts[shifts.length - 1];

  if (minutes < timeToMinutes(firstShift.open)) {
    return {
      state: "closed",
      label: "Belum buka",
      detail: `Buka ${firstShift.open} WIB`,
    };
  }

  if (minutes >= timeToMinutes(lastShift.close)) {
    return {
      state: "closed",
      label: "Sudah tutup",
      detail: nextOpening(day, minutes),
    };
  }

  return {
    state: "closed",
    label: "Tutup",
    detail: nextOpening(day, minutes),
  };
}

export function getDayLabel(day: number): string {
  return DAY_NAMES[day] ?? "";
}
