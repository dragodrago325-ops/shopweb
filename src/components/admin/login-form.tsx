"use client";

import { useActionState } from "react";
import { loginAction } from "@/app/admin/actions";

export function LoginForm({ hint }: { hint: boolean }) {
  const [state, formAction, pending] = useActionState(loginAction, {} as { error?: string });

  return (
    <form action={formAction} className="panel w-full max-w-sm p-7">
      <div className="flex items-center gap-3">
        <span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-brand-500 to-accent-500">
          <svg viewBox="0 0 24 24" className="h-5 w-5 text-white" fill="none" stroke="currentColor" strokeWidth="1.8">
            <rect x="6" y="6" width="12" height="12" rx="2.5" />
            <path d="M9 3v3M15 3v3M9 18v3M15 18v3M3 9h3M3 15h3M18 9h3M18 15h3" strokeLinecap="round" />
          </svg>
        </span>
        <div>
          <p className="font-display text-base font-semibold text-white">Staff sign in</p>
          <p className="text-[11px] text-white/40">NovaByte operations panel</p>
        </div>
      </div>

      <label className="label mt-6" htmlFor="password">
        Admin password
      </label>
      <input
        id="password"
        name="password"
        type="password"
        required
        autoFocus
        placeholder="••••••••"
        className="field"
      />

      {state?.error ? (
        <p className="mt-3 rounded-lg border border-rose-400/30 bg-rose-500/10 px-3 py-2 text-xs text-rose-300">
          {state.error}
        </p>
      ) : null}

      <button type="submit" disabled={pending} className="btn btn-primary mt-4 w-full !py-3">
        {pending ? "Checking…" : "Sign in"}
      </button>

      {hint ? (
        <p className="mt-4 rounded-lg border border-white/10 bg-ink-950/40 px-3 py-2 text-[11px] text-white/45">
          Demo password: <span className="mono text-brand-300">novabyte2026</span>
          <br />
          Set <span className="mono text-white/60">ADMIN_PASSWORD</span> in the environment to change it.
        </p>
      ) : null}
    </form>
  );
}
