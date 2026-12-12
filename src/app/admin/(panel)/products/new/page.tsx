import Link from "next/link";
import { ProductForm } from "@/components/admin/product-form";
import { ADMIN_CATEGORIES } from "@/lib/catalog-shared";
import { requireAdmin } from "@/lib/admin-auth";

export default async function NewProductPage() {
  await requireAdmin();
  const categories = ADMIN_CATEGORIES;

  return (
    <>
      <Link href="/admin/products" className="text-sm font-semibold text-muted no-underline hover:text-white">← All products</Link>
      <h1 className="disp mt-4 mb-8 text-[40px] leading-none font-black uppercase">Add product</h1>
      <ProductForm categories={categories} />
    </>
  );
}
