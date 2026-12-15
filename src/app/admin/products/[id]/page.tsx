import Link from "next/link";
import { notFound } from "next/navigation";
import { getCategories, getProductById } from "@/lib/data";
import { ProductForm } from "@/components/admin/product-form";

export const dynamic = "force-dynamic";

export default async function EditProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const numericId = Number(id);
  if (!Number.isInteger(numericId)) notFound();

  const [product, categories] = await Promise.all([getProductById(numericId), getCategories()]);
  if (!product) notFound();

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <Link href="/admin/products" className="text-[11px] font-semibold text-brand-300 hover:text-white">
            ← Back to products
          </Link>
          <h1 className="mt-2 font-display text-2xl font-semibold text-white">Edit product</h1>
          <p className="mt-1 text-xs text-white/45">{product.name}</p>
        </div>
        <div className="flex gap-2">
          <Link href={`/products/${product.slug}`} className="btn btn-ghost !py-2 !text-[12px]">
            View live page
          </Link>
        </div>
      </div>
      <ProductForm
        product={product}
        categories={categories.map((category) => ({ slug: category.slug, name: category.name }))}
      />
    </div>
  );
}
