import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductForm } from "@/components/admin/product-form";
import { categoryLabels } from "@/data/products";
import { requireAdmin } from "@/lib/admin-auth";
import { PRODUCT_KINDS, type ProductRow } from "@/lib/catalog-shared";

export default async function EditProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { supabase } = await requireAdmin();
  const { id } = await params;

  const { data: product } = await supabase.from("products").select("*").eq("id", id).maybeSingle<ProductRow>();
  if (!product) notFound();

  const categories = PRODUCT_KINDS.map((k) => ({ id: k, label: categoryLabels[k] }));

  return (
    <>
      <Link href="/admin/products" className="text-sm font-semibold text-muted no-underline hover:text-white">← All products</Link>
      <h1 className="disp mt-4 mb-8 text-[40px] leading-none font-black uppercase">Edit product</h1>
      <ProductForm key={product.id} categories={categories} product={product} />
    </>
  );
}
