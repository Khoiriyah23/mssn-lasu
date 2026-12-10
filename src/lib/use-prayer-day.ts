"use client";

import { useEffect, useState } from "react";
import { lagosNow, type LagosNow } from "./prayer";
import { loadPrayerTimes, type PrayerRowWithMeta } from "./prayer-client";

export function usePrayerDay() {
  const [rows, setRows] = useState<PrayerRowWithMeta[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [now, setNow] = useState<LagosNow | null>(null);

  useEffect(() => {
    let cancelled = false;
    loadPrayerTimes()
      .then((data) => {
        if (!cancelled) setRows(data);
      })
      .catch(() => {
        if (!cancelled) setFailed(true);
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

  return { rows, failed, now };
}