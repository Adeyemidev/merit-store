import Link from "next/link";
import { ProductForm } from "@/components/admin/product-form";
import { categoryLabels } from "@/data/products";
import { requireAdmin } from "@/lib/admin-auth";
import { PRODUCT_KINDS } from "@/lib/catalog-shared";

export default async function NewProductPage() {
  await requireAdmin();
  const categories = PRODUCT_KINDS.map((id) => ({ id, label: categoryLabels[id] }));

  return (
    <>
      <Link href="/admin/products" className="text-sm font-semibold text-muted no-underline hover:text-white">← All products</Link>
      <h1 className="disp mt-4 mb-8 text-[40px] leading-none font-black uppercase">Add product</h1>
      <ProductForm categories={categories} />
    </>
  );
}
