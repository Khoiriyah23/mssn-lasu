"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { formatTime, getSchedule, PRAYER_LABELS, toMinutes, type PrayerName } from "@/lib/prayer";
import { usePrayerDay } from "@/lib/use-prayer-day";

const DAY: PrayerName[] = ["fajr", "dhuhr", "asr", "maghrib", "isha"];

const lagosDate = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Africa/Lagos",
  day: "numeric",
  month: "short",
  year: "numeric",
});

/** 0 at Fajr adhan, 1 at Isha adhan, evenly spaced between the five places. */
function dayProgress(adhans: number[], minutes: number) {
  const last = adhans.length - 1;
  if (minutes <= adhans[0]) return 0;
  if (minutes >= adhans[last]) return 1;
  const i = adhans.findIndex((t, idx) => minutes >= t && minutes < adhans[idx + 1]);
  return (i + (minutes - adhans[i]) / (adhans[i + 1] - adhans[i])) / last;
}

export function PrayerDay() {
  const { rows, failed, now } = usePrayerDay();
  const ref = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -20% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const schedule = rows && now ? getSchedule(rows, now) : null;
  const today = DAY.map((name, i) => {
    const prayerName = schedule?.slots[i]?.prayer ?? name;
    return {
      prayerName,
      row: rows?.find((r) => r.prayer === prayerName),
      slot: schedule?.slots[i],
    };
  });

  const complete = today.every((d) => d.row);
  const progress =
    complete && now ? dayProgress(today.map((d) => toMinutes(d.row!.adhan)), now.minutes) : 0;
  const drawn = seen ? progress : 0;

  const jumuah = rows?.find((r) => r.prayer === "jumuah");
  const lastUpdated = rows?.reduce((latest, r) => (r.updated_at > latest ? r.updated_at : latest), "");

  return (
    <div ref={ref} className="mt-14 md:mt-20">
      <div className="relative">
        {/* The day: track + copper fill (vertical on phones, horizontal on desktop) */}
        <div aria-hidden="true" className="absolute bottom-[10%] left-[17px] top-[10%] w-px bg-ink/15 md:hidden" />
        <div
          aria-hidden="true"
          className="absolute bottom-[10%] left-[17px] top-[10%] w-px origin-top bg-copper transition-transform duration-[1600ms] ease-saff motion-reduce:transition-none md:hidden"
          style={{ transform: `scaleY(${drawn})` }}
        />
        <div aria-hidden="true" className="absolute left-[10%] right-[10%] top-[1.375rem] hidden h-px bg-ink/15 md:block" />
        <div
          aria-hidden="true"
          className="absolute left-[10%] right-[10%] top-[1.375rem] hidden h-px origin-left bg-copper transition-transform duration-[1600ms] ease-saff motion-reduce:transition-none md:block"
          style={{ transform: `scaleX(${drawn})` }}
        />

        <ol className="relative grid grid-cols-1 md:grid-cols-5">
          {today.map(({ prayerName, row, slot }, i) => {
            const isJumuah = prayerName === "jumuah";
            const passed = seen && slot?.passed;
            const isNext = seen && slot?.isNext;

            return (
              <li
                key={prayerName}
                aria-current={slot?.isNext ? "time" : undefined}
                className={`grid grid-cols-[auto_1fr_auto] items-center gap-x-4 rounded-2xl px-3 py-3 transition-colors duration-700 ease-saff md:flex md:flex-col md:items-center md:gap-0 md:px-1 md:pb-5 md:pt-4 md:text-center ${
                  isNext ? "bg-sand-deep" : ""
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`size-2.5 rounded-full border border-copper transition-colors duration-500 ease-saff md:size-3 ${
                    passed ? "bg-copper" : "bg-sand"
                  }`}
                  style={{ transitionDelay: seen ? `${400 + i * 250}ms` : "0ms" } as CSSProperties}
                />
                <div className="md:contents">
                  <p className="text-xs font-semibold uppercase tracking-[0.15em] text-copper-deep md:order-1 md:mt-4">
                    {PRAYER_LABELS[prayerName]}
                  </p>
                  <p className="mt-0.5 text-sm text-muted md:order-3 md:mt-1">
                    {isJumuah ? "Salah" : "Iqamah"} {row ? formatTime(row.iqamah) : "—"}
                  </p>
                </div>
                <p className="font-display text-2xl md:order-2 md:mt-2 md:text-3xl">
                  <span className="sr-only">{isJumuah ? "Khutbah" : "Adhan"} </span>
                  {row ? formatTime(row.adhan) : "—"}
                </p>
              </li>
            );
          })}
        </ol>
      </div>

      <div className="mt-10 flex flex-col gap-6 border-t border-ink/10 pt-8 md:flex-row md:items-center md:justify-between">
        <p className="text-sm md:text-base">
          <span className="font-display text-xl md:text-2xl">Jumu&apos;ah</span>
          <span className="text-muted"> · </span>
          Khutbah {jumuah ? formatTime(jumuah.adhan) : "—"}
          <span className="text-muted"> · </span>
          Salah {jumuah ? formatTime(jumuah.iqamah) : "—"}
        </p>
        <div className="flex flex-col gap-2 text-sm md:items-end">
          <p className="text-muted">
            {lastUpdated
              ? `Last updated ${lagosDate.format(new Date(lastUpdated))}`
              : failed
                ? "Prayer times unavailable"
                : "\u00a0"}
          </p>
          <Link href="/prayer-times" className="link-sweep self-start font-semibold text-copper-deep md:self-auto">
            Full prayer timetable →
          </Link>
        </div>
      </div>
    </div>
  );
}