"use client";

import { useActionState } from "react";
import { signIn, type LoginState } from "@/app/admin/actions";

const input =
  "h-[54px] w-full rounded-2xl border border-[#27272A] bg-[#0D0D0F] px-5 text-base text-white outline-none placeholder:text-[#71717A] focus:border-brand";

export function LoginForm() {
  const [state, action, pending] = useActionState<LoginState, FormData>(signIn, {});

  return (
    <form action={action} className="mt-8 grid gap-4">
      <label className="grid gap-1.5 text-sm font-medium text-[#D4D4D8]">
        Email
        <input name="email" type="email" autoComplete="email" required className={input} placeholder="you@example.com" />
      </label>
      <label className="grid gap-1.5 text-sm font-medium text-[#D4D4D8]">
        Password
        <input name="password" type="password" autoComplete="current-password" required className={input} />
      </label>
      {state.error && (
        <p role="alert" className="m-0 rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-300">
          {state.error}
        </p>
      )}
      <button type="submit" disabled={pending} className="btn btn-orange btn-block text-white">
        {pending ? "Signing in…" : "Sign in"}
      </button>
    </form>
  );
}
