import type { Metadata } from "next";
import { SignInForm } from "./SignInForm";

export const metadata: Metadata = {
  title: "Staff sign in",
  robots: { index: false },
};

export default async function SignInPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const { next } = await searchParams;

  return (
    <main className="px-6 py-20 md:py-28">
      <div className="mx-auto max-w-md">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-copper-deep">Staff only</p>
        <h1 className="mt-4 font-display text-4xl md:text-5xl">Sign in</h1>
        <p className="mt-4 text-muted">
          For MSSN LASU executives who manage the website. Accounts are created by the super admin.
        </p>
        <SignInForm next={typeof next === "string" ? next : ""} />
      </div>
    </main>
  );
}