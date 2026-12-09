import { supabaseRest } from "@/lib/supabase/rest";

/** Read-only health check. Pinged on a schedule so the free Supabase project never pauses. */
export async function GET() {
  try {
    const res = await supabaseRest("prayer_times?select=prayer&limit=1");
    if (!res.ok) {
      return Response.json({ ok: false, db: res.status }, { status: 503 });
    }
    return Response.json({ ok: true, db: "up", at: new Date().toISOString() });
  } catch {
    return Response.json({ ok: false, db: "unreachable" }, { status: 503 });
  }
}