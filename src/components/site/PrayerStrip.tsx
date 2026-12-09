"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { formatTime, getSchedule, lagosNow, type LagosNow, type PrayerRow } from "@/lib/prayer";
import { supabaseRest } from "@/lib/supabase/rest";

const STATUS_LABEL = { next: "Next", now: "Now", tomorrow: "Tomorrow" } as const;

export function PrayerStrip() {
  const [rows, setRows] = useState<PrayerRow[] | null>(null);
  const [now, setNow] = useState<LagosNow | null>(null);

  useEffect(() => {
    let cancelled = false;
    supabaseRest("prayer_times?select=prayer,adhan,iqamah")
      .then((res) => {
        if (!res.ok) throw new Error(`Prayer times request failed: ${res.status}`);
        return res.json() as Promise<PrayerRow[]>;
      })
      .then((data) => {
        if (!cancelled) setRows(data);
      })
      .catch(() => {
        if (!cancelled) setRows([]);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    const tick = () => setNow(lagosNow());
    tick();
    const id = setInterval(tick, 30_000);
    return () => clearInterval(id);
  }, []);

  const schedule = rows && rows.length > 0 && now ? getSchedule(rows, now) : null;
  const next = schedule?.next;
  const isJumuah = next?.row.prayer === "jumuah";

  return (
    <div className="bg-ink px-6 text-sand md:px-12">
      <div className="mx-auto flex h-9 max-w-6xl items-center gap-4 text-xs md:text-[0.8125rem]">
        {schedule && next ? (
          <>
            <span aria-hidden="true" className="hidden items-center gap-1.5 sm:flex">
              {schedule.slots.map((slot) => (
                <span
                  key={slot.prayer}
                  className={`size-1.5 rounded-full ${
                    slot.passed
                      ? "bg-copper-light"
                      : slot.isNext
                        ? "border border-copper-light"
                        : "bg-sand/20"
                  }`}
                />
              ))}
            </span>
            <p className="min-w-0 truncate" aria-live="polite">
              <span className="text-mist">{STATUS_LABEL[next.status]}:</span>{" "}
              <span className="font-semibold">{next.label}</span>
              <span className="text-mist"> · </span>
              {isJumuah ? "Khutbah" : "Adhan"} {formatTime(next.row.adhan)}
              <span className="text-mist"> · </span>
              {isJumuah ? "Salah" : "Iqamah"} {formatTime(next.row.iqamah)}
            </p>
          </>
        ) : (
          <p className="text-mist">
            {rows && rows.length === 0 ? "Prayer times unavailable" : "Loading prayer times…"}
          </p>
        )}
        <Link href="/prayer-times" className="link-sweep ml-auto shrink-0 text-copper-light">
          All times
        </Link>
      </div>
    </div>
  );
}