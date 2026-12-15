import { getCategories } from "@/lib/data";
import { ProductForm } from "@/components/admin/product-form";

export const dynamic = "force-dynamic";

export default async function NewProductPage() {
  const categories = await getCategories();

  return (
    <div className="space-y-5">
      <div>
        <p className="text-[11px] uppercase tracking-[0.2em] text-white/35">Catalogue</p>
        <h1 className="mt-1 font-display text-2xl font-semibold text-white">Add a product</h1>
        <p className="mt-1 text-xs text-white/45">
          Fill in the details below — it goes live in the shop as soon as you publish.
        </p>
      </div>
      <ProductForm categories={categories.map((category) => ({ slug: category.slug, name: category.name }))} />
    </div>
  );
}
