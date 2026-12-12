import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductDetail } from "@/components/product/product-detail";
import { ProductCard } from "@/components/product/product-card";
import { IconBox } from "@/components/ui/icon";
import { SectionHeading } from "@/components/ui/section-heading";
import { categoryLabels } from "@/data/products";
import { site } from "@/data/site";
import { getCatalog, getCatalogProduct } from "@/lib/catalog";

type Params = { slug: string };

export async function generateStaticParams(): Promise<Params[]> {
  const products = await getCatalog();
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const product = await getCatalogProduct(slug);
  if (!product) return {};
  return {
    title: product.name,
    description: product.summary,
    openGraph: {
      title: product.name,
      description: product.summary,
      images: product.images?.[0] ? [product.images[0]] : undefined,
    },
  };
}

export default async function ProductPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const product = await getCatalogProduct(slug);
  if (!product) notFound();

  const catalog = await getCatalog();
  const related = product.related.flatMap((s) => catalog.filter((p) => p.slug === s));
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.summary,
    image: product.images,
    brand: { "@type": "Brand", name: site.name },
    offers: {
      "@type": "Offer",
      priceCurrency: "NGN",
      price: product.price,
      availability: "https://schema.org/InStock",
      url: `${site.url}/product/${product.slug}`,
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="pt-8 pb-6">
        <div className="wrap">
          <nav aria-label="Breadcrumb" className="mb-7 text-sm text-muted">
            <Link href="/" className="no-underline hover:text-white">Home</Link> &nbsp;/&nbsp;{" "}
            <Link href={`/shop?category=${product.kind}`} className="no-underline hover:text-white">
              {categoryLabels[product.kind]}
            </Link>{" "}
            &nbsp;/&nbsp; <span className="font-semibold text-white">{product.name}</span>
          </nav>
          <ProductDetail key={product.slug} product={product} />
        </div>
      </section>

      <section className="pt-20 pb-6">
        <div className="wrap">
          <SectionHeading eyebrow="Why you'll love it" title="Play you can feel." />
          <div className="g4">
            {product.features.map((f) => (
              <div key={f.title} className="card p-8">
                <IconBox name={f.icon} />
                <h3 className="disp mt-6 mb-2.5 text-2xl font-extrabold">{f.title}</h3>
                <p className="m-0 text-[15px] leading-[1.65] text-muted">{f.text}</p>
              </div>
            ))}
          </div>
          {product.note && (
            <div className="mt-6 rounded-[22px] border border-[#27272A] bg-[#0D0D0F] px-[30px] py-[26px] text-base leading-[1.6] text-muted">
              <span className="font-extrabold text-white">{product.note.lead}</span> {product.note.text}
            </div>
          )}
        </div>
      </section>

      <section className="pt-20 pb-[104px]">
        <div className="wrap">
          <SectionHeading eyebrow="Complete the set" title="Pairs well with." action={{ href: "/shop", label: "Shop all →" }} />
          <div className="g4">
            {related.map((p) => (
              <ProductCard key={p.slug} product={p} artHeight={240} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
