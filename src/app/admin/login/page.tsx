import { LoginForm } from "@/components/admin/login-form";
import { isSupabaseConfigured } from "@/lib/supabase/env";

export default function AdminLoginPage() {
  return (
    <div className="mx-auto flex min-h-dvh max-w-[440px] flex-col justify-center px-6 py-12">
      <div className="over">Merit admin</div>
      <h1 className="disp mt-5 text-2xl leading-none font-bold uppercase">Sign in.</h1>
      <p className="mt-1 text-[13px] text-muted">Manage products, prices and photos for the store.</p>
      {isSupabaseConfigured ? (
        <LoginForm />
      ) : (
        <p className="mt-8 rounded-2xl border border-[#27272A] bg-[#0D0D0F] p-5 text-sm leading-relaxed text-muted">
          Supabase is not connected yet. Add <code>NEXT_PUBLIC_SUPABASE_URL</code> and{" "}
          <code>NEXT_PUBLIC_SUPABASE_ANON_KEY</code> to <code>.env.local</code>, then restart the dev server.
        </p>
      )}
    </div>
  );
}
