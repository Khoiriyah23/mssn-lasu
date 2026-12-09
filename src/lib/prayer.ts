export type PrayerName = "fajr" | "dhuhr" | "asr" | "maghrib" | "isha" | "jumuah";
export type PrayerRow = { prayer: PrayerName; adhan: string; iqamah: string };

export const PRAYER_LABELS: Record<PrayerName, string> = {
  fajr: "Fajr",
  dhuhr: "Dhuhr",
  asr: "Asr",
  maghrib: "Maghrib",
  isha: "Isha",
  jumuah: "Jumu'ah",
};

const DAILY: PrayerName[] = ["fajr", "dhuhr", "asr", "maghrib", "isha"];
const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export function toMinutes(time: string) {
  const [h, m] = time.split(":").map(Number);
  return h * 60 + m;
}

/** "16:05:00" -> "4:05 PM" */
export function formatTime(time: string) {
  const [h, m] = time.split(":").map(Number);
  const suffix = h >= 12 ? "PM" : "AM";
  return `${h % 12 || 12}:${String(m).padStart(2, "0")} ${suffix}`;
}

export type LagosNow = { minutes: number; weekday: number };

/** Current time in Lagos as minutes since midnight, plus weekday (0 = Sunday). */
export function lagosNow(date = new Date()): LagosNow {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Africa/Lagos",
    hour: "2-digit",
    minute: "2-digit",
    weekday: "short",
    hourCycle: "h23",
  }).formatToParts(date);
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
  return {
    minutes: Number(get("hour")) * 60 + Number(get("minute")),
    weekday: WEEKDAYS.indexOf(get("weekday")),
  };
}

export type NextPrayer = {
  row: PrayerRow;
  label: string;
  status: "next" | "now" | "tomorrow";
};

export type PrayerSlot = { prayer: PrayerName; passed: boolean; isNext: boolean };

/** Today's five slots (Jumu'ah replaces Dhuhr on Fridays) and the next prayer. */
export function getSchedule(rows: PrayerRow[], now: LagosNow) {
  const byName = new Map(rows.map((r) => [r.prayer, r]));
  const isFriday = now.weekday === 5;

  const today = DAILY.map((name) =>
    name === "dhuhr" && isFriday ? byName.get("jumuah") : byName.get(name),
  ).filter((r): r is PrayerRow => Boolean(r));

  // A prayer stays "upcoming" until its iqamah has passed
  const nextIndex = today.findIndex((r) => toMinutes(r.iqamah) >= now.minutes);

  let next: NextPrayer | null = null;
  if (nextIndex >= 0) {
    const row = today[nextIndex];
    next = {
      row,
      label: PRAYER_LABELS[row.prayer],
      status: now.minutes < toMinutes(row.adhan) ? "next" : "now",
    };
  } else {
    const fajr = byName.get("fajr");
    if (fajr) next = { row: fajr, label: PRAYER_LABELS.fajr, status: "tomorrow" };
  }

  const slots: PrayerSlot[] = today.map((r, i) => ({
    prayer: r.prayer,
    passed: nextIndex === -1 || i < nextIndex,
    isNext: i === nextIndex,
  }));

  return { next, slots };
}