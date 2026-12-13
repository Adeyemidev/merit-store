import Image from "next/image";
import Link from "next/link";
import { toggleAvailable } from "@/app/admin/actions";
import { DeleteButton } from "@/components/admin/delete-button";
import { requireAdmin } from "@/lib/admin-auth";
import type { ProductRow } from "@/lib/catalog-shared";
import { formatNaira } from "@/lib/format";
import {adminCategoryLabel} from "@/lib/catalog-shared";

export default async function AdminProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string; deleted?: string }>;
}) {
  const { supabase } = await requireAdmin();
  const { saved, deleted } = await searchParams;

  const { data, error } = await supabase
    .from("products")
    .select("*")
    .order("created_at", { ascending: false })
    .returns<ProductRow[]>();
  const products = data ?? [];

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="disp m-0 text-[13px] md:text-xl leading-none font-bold md:font-black uppercase">Products</h1>
          <p className="mt-2 text-muted text-xs">{products.length} in the store</p>
        </div>
        <Link href="/admin/products/new" className=" no-underline btn btn-orange text-white btn-xs">+ Add product</Link>
      </div>

      {saved && <p role="status" className="mt-6 rounded-xl border border-green-500/30 bg-green-500/10 px-4 py-3 text-sm text-green-300">Saved. The shop is updated.</p>}
      {deleted && <p role="status" className="mt-6 rounded-xl border border-green-500/30 bg-green-500/10 px-4 py-3 text-sm text-green-300">Product deleted.</p>}
      {error && <p role="alert" className="mt-6 rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-300">Could not load products: {error.message}</p>}

      {products.length === 0 && !error ? (
        <div className="mt-10 rounded-3xl border border-dashed border-[#27272A] p-12 text-center text-muted">
          No products yet. Tap <span className="font-bold text-white">Add product</span> to create the first one.
        </div>
      ) : (
        <ul className="mt-4 grid gap-4 p-0">
          {products.map((p) => (
            <li key={p.id} className="flex list-none flex-wrap items-center gap-4 rounded-3xl border border-[#27272A] bg-[#0D0D0F] p-3">
              <div className="relative size-[76px] flex-none overflow-hidden rounded-2xl bg-[#18181B]">
                {p.images[0] && <Image src={p.images[0]} alt="" fill sizes="76px" unoptimized className="object-cover" />}
              </div>
              <div className="min-w-0 flex-[1_1_220px]">
                <div className="truncate text-xs font-bold">{p.name}</div>
                <div className=" text-xs  text-muted">
                  {adminCategoryLabel(p.kind)} · <span className="font-semibold text-white">{formatNaira(p.price)}</span>
                </div>
                <div className="mt-2 flex flex-wrap gap-2 text-[10px] font-semibold">
                  <span className={`rounded-full px-3 py-1 ${p.available ? "bg-green-500/15 text-green-300" : "bg-[#27272A] text-[#A1A1AA]"}`}>
                    {p.available ? "Showing in shop" : "Hidden"}
                  </span>
                  {p.featured && <span className="rounded-full bg-brand/15 px-3 py-1 text-brand-soft">Featured</span>}
                  {p.images.length === 0 && <span className="rounded-full bg-yellow-500/15 px-3 py-1 text-yellow-300">No photo</span>}
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <Link href={`/admin/products/${p.id}/edit`} className="btn btn-white btn-xs no-underline">Edit</Link>
                <form action={toggleAvailable}>
                  <input type="hidden" name="id" value={p.id} />
                  <input type="hidden" name="next" value={String(!p.available)} />
                  <button type="submit" className="btn btn-dark btn-xs">{p.available ? "Hide" : "Show"}</button>
                </form>
                <DeleteButton id={p.id} name={p.name} />
              </div>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
