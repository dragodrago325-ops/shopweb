import Link from "next/link";
import type { Product } from "@/db/schema";
import { saveProductAction } from "@/app/admin/actions";

const conditions = ["New", "Refurbished", "Open box", "Ex-display"];

export function ProductForm({
  product,
  categories,
}: {
  product?: Product;
  categories: { slug: string; name: string }[];
}) {
  const specsText = (product?.specs ?? []).map((spec) => `${spec.label}: ${spec.value}`).join("\n");
  const highlightsText = (product?.highlights ?? []).join("\n");

  return (
    <form action={saveProductAction} className="space-y-4">
      {product ? <input type="hidden" name="id" value={product.id} /> : null}

      <div className="panel p-5">
        <h2 className="font-display text-sm font-semibold text-white">Product basics</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label className="label" htmlFor="name">
              Product name *
            </label>
            <input
              id="name"
              name="name"
              required
              defaultValue={product?.name}
              className="field"
              placeholder="ASUS ROG Strix G16 (2025)"
            />
          </div>
          <div>
            <label className="label" htmlFor="brand">
              Brand *
            </label>
            <input id="brand" name="brand" required defaultValue={product?.brand} className="field" placeholder="ASUS" />
          </div>
          <div>
            <label className="label" htmlFor="categorySlug">
              Category *
            </label>
            <select
              id="categorySlug"
              name="categorySlug"
              defaultValue={product?.categorySlug ?? categories[0]?.slug ?? "laptops"}
              className="field"
            >
              {categories.map((category) => (
                <option key={category.slug} value={category.slug} className="bg-ink-900">
                  {category.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="label" htmlFor="slug">
              URL slug
            </label>
            <input
              id="slug"
              name="slug"
              defaultValue={product?.slug}
              className="field"
              placeholder="auto-generated from the name"
            />
          </div>
          <div>
            <label className="label" htmlFor="condition">
              Condition
            </label>
            <select id="condition" name="condition" defaultValue={product?.condition ?? "New"} className="field">
              {conditions.map((condition) => (
                <option key={condition} value={condition} className="bg-ink-900">
                  {condition}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="panel p-5">
        <h2 className="font-display text-sm font-semibold text-white">Pricing & stock</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <label className="label" htmlFor="price">
              Price (USD) *
            </label>
            <input
              id="price"
              name="price"
              required
              inputMode="decimal"
              defaultValue={product ? (product.priceCents / 100).toFixed(2) : ""}
              className="field"
              placeholder="1449.00"
            />
          </div>
          <div>
            <label className="label" htmlFor="compareAt">
              Was price (USD)
            </label>
            <input
              id="compareAt"
              name="compareAt"
              inputMode="decimal"
              defaultValue={product?.compareAtCents ? (product.compareAtCents / 100).toFixed(2) : ""}
              className="field"
              placeholder="1599.00"
            />
          </div>
          <div>
            <label className="label" htmlFor="stock">
              Units in stock
            </label>
            <input
              id="stock"
              name="stock"
              type="number"
              min={0}
              defaultValue={product?.stock ?? 0}
              className="field"
            />
          </div>
          <div>
            <label className="label" htmlFor="badge">
              Badge
            </label>
            <input id="badge" name="badge" defaultValue={product?.badge ?? ""} className="field" placeholder="Best seller" />
          </div>
          <div>
            <label className="label" htmlFor="rating">
              Rating (0–50)
            </label>
            <input
              id="rating"
              name="rating"
              type="number"
              min={0}
              max={50}
              defaultValue={product?.rating ?? 48}
              className="field"
            />
          </div>
          <div className="sm:col-span-2 lg:col-span-3">
            <label className="label" htmlFor="imageUrl">
              Image URL
            </label>
            <input
              id="imageUrl"
              name="imageUrl"
              defaultValue={product?.imageUrl}
              className="field"
              placeholder="https://…"
            />
          </div>
        </div>
        <div className="mt-4 flex flex-wrap gap-5">
          <label className="flex items-center gap-2 text-xs text-white/60">
            <input type="checkbox" name="featured" defaultChecked={product?.featured ?? false} className="h-4 w-4 accent-blue-500" />
            Feature on the homepage
          </label>
          <label className="flex items-center gap-2 text-xs text-white/60">
            <input type="checkbox" name="isActive" defaultChecked={product?.isActive ?? true} className="h-4 w-4 accent-blue-500" />
            Visible in the shop
          </label>
        </div>
      </div>

      <div className="panel p-5">
        <h2 className="font-display text-sm font-semibold text-white">Descriptions</h2>
        <div className="mt-4 space-y-4">
          <div>
            <label className="label" htmlFor="shortDescription">
              Short description (card / meta) *
            </label>
            <textarea
              id="shortDescription"
              name="shortDescription"
              rows={2}
              defaultValue={product?.shortDescription}
              className="field resize-none"
              placeholder="One or two sentences shown on product cards."
            />
          </div>
          <div>
            <label className="label" htmlFor="description">
              Full description
            </label>
            <textarea
              id="description"
              name="description"
              rows={5}
              defaultValue={product?.description}
              className="field"
              placeholder="The full write-up shown on the product page."
            />
          </div>
          <div className="grid gap-4 lg:grid-cols-2">
            <div>
              <label className="label" htmlFor="specs">
                Specifications — one per line, “Label: Value”
              </label>
              <textarea
                id="specs"
                name="specs"
                rows={6}
                defaultValue={specsText}
                className="field mono"
                placeholder={"Processor: Intel Core i7\nMemory: 16GB DDR5\nStorage: 1TB NVMe SSD"}
              />
            </div>
            <div>
              <label className="label" htmlFor="highlights">
                Highlights — one per line
              </label>
              <textarea
                id="highlights"
                name="highlights"
                rows={6}
                defaultValue={highlightsText}
                className="field"
                placeholder={"Free setup in store\nExtended warranty available"}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <button type="submit" className="btn btn-primary !px-6">
          {product ? "Save changes" : "Publish product"}
        </button>
        <Link href="/admin/products" className="btn btn-ghost">
          Cancel
        </Link>
        {product ? (
          <Link href={`/products/${product.slug}`} className="text-[12px] font-semibold text-brand-300 hover:text-white">
            View on storefront →
          </Link>
        ) : null}
      </div>
    </form>
  );
}
