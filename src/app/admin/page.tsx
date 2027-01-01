import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { signOut } from "./actions";

export const metadata: Metadata = {
  title: "Admin",
  robots: { index: false },
};

export default async function AdminPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/sign-in?next=/admin");

  const { data: profile } = await supabase
    .from("profiles")
    .select("full_name, role")
    .eq("id", user.id)
    .single();

  const role: string = profile?.role ?? "member";
  const hasAccess = role !== "member";

  return (
    <main className="px-6 py-20 md:px-12">
      <div className="mx-auto max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-copper-deep">Admin</p>
        <h1 className="mt-4 font-display text-4xl">
          {hasAccess ? "Welcome" : "No access"}
        </h1>
        <p className="mt-4 text-muted">
          Signed in as <strong className="text-ink">{user.email}</strong> · role{" "}
          <strong className="text-ink">{role.replace("_", " ")}</strong>
        </p>
        {!hasAccess && (
          <p className="mt-4 text-muted">Ask the super admin to give your account a role.</p>
        )}
        <form action={signOut} className="mt-8">
          <button type="submit" className="btn btn-outline">
            Sign out
          </button>
        </form>
      </div>
    </main>
  );
}