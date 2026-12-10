import type { PrayerRow } from "./prayer";
import { supabaseRest } from "./supabase/rest";

export type PrayerRowWithMeta = PrayerRow & { updated_at: string };

let pending: Promise<PrayerRowWithMeta[]> | null = null;

/** One request per page load, shared by every component that needs prayer times. */
export function loadPrayerTimes() {
  if (!pending) {
    pending = supabaseRest("prayer_times?select=prayer,adhan,iqamah,updated_at")
      .then((res) => {
        if (!res.ok) throw new Error(`Prayer times request failed: ${res.status}`);
        return res.json() as Promise<PrayerRowWithMeta[]>;
      })
      .catch((err) => {
        pending = null;
        throw err;
      });
  }
  return pending;
}