import type { NextRequest } from "next/server";
import { updateSession } from "@/lib/supabase/proxy";

export async function proxy(request: NextRequest) {
  return updateSession(request);
}

// Only staff pages. Public pages never run this.
export const config = {
  matcher: ["/admin/:path*", "/sign-in"],
};