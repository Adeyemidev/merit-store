import Link from "next/link";
import { signOut } from "@/app/admin/actions";
import { requireAdmin } from "@/lib/admin-auth";

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  const { user } = await requireAdmin();

  return (
    <>
      <header className="sticky top-0 z-10 border-b border-[#1E1E21] bg-ink/95 backdrop-blur">
        <div className="mx-auto flex h-[68px] max-w-[1100px] items-center justify-between gap-4 px-5">
          <Link href="/admin/products" className="disp md:text-xl font-black text-white no-underline uppercase">
            Merit <span className="text-brand">admin</span>
          </Link>
          <div className="flex items-center gap-2 sm:gap-4">
            <Link href="/" target="_blank" className="text-xs font-semibold text-muted no-underline hover:text-white">
              View store 
            </Link>
            <span className="hidden text-sm text-[#71717A] md:inline">{user.email}</span>
            <form action={signOut}>
              <button type="submit" className="btn btn-dark btn-xs">Sign out</button>
            </form>
          </div>
        </div>
      </header>
      <div className="mx-auto max-w-[1100px] px-5 py-8 pb-20">{children}</div>
    </>
  );
}
