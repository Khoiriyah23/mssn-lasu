"use client";

import { useActionState } from "react";
import { signIn, type SignInState } from "./actions";

const initialState: SignInState = { error: null };

const inputClass =
  "mt-2 w-full rounded-xl border border-ink/20 bg-sand px-4 py-3 text-base text-ink placeholder:text-muted/70";

export function SignInForm({ next }: { next: string }) {
  const [state, formAction, pending] = useActionState(signIn, initialState);

  return (
    <form action={formAction} className="mt-10 space-y-5">
      <input type="hidden" name="next" value={next} />

      <label className="block">
        <span className="text-sm font-semibold">Email</span>
        <input name="email" type="email" autoComplete="email" required className={inputClass} />
      </label>

      <label className="block">
        <span className="text-sm font-semibold">Password</span>
        <input
          name="password"
          type="password"
          autoComplete="current-password"
          required
          className={inputClass}
        />
      </label>

      {state.error && (
        <p role="alert" className="text-sm font-medium text-red-700">
          {state.error}
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="btn btn-primary w-full justify-center disabled:opacity-60"
      >
        {pending ? "Signing in…" : "Sign in"}
      </button>
    </form>
  );
}