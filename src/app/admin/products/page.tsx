import Link from "next/link";
import { getAdminProducts } from "@/lib/data";
import { formatPrice } from "@/lib/format";
import { ConfirmSubmit } from "@/components/admin/delete-button";
import { deleteProductAction, toggleProductActiveAction } from "@/app/admin/actions";

export const dynamic = "force-dynamic";

export default async function AdminProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string; deleted?: string }>;
}) {
  const [{ saved, deleted }, items] = await Promise.all([searchParams, getAdminProducts()]);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-[11px] uppercase tracking-[0.2em] text-white/35">Catalogue</p>
          <h1 className="mt-1 font-display text-2xl font-semibold text-white">Products</h1>
          <p className="mt-1 text-xs text-white/45">
            {items.length} listings · {items.filter((item) => item.isActive).length} live in the shop
          </p>
        </div>
        <Link href="/admin/products/new" className="btn btn-primary !py-2 !text-[13px]">
          + Add product
        </Link>
      </div>

      {saved || deleted ? (
        <p className="rounded-xl border border-accent-500/30 bg-accent-500/[0.08] px-4 py-2.5 text-xs text-accent-400">
          {saved ? "Product saved and the storefront cache refreshed." : "Product deleted."}
        </p>
      ) : null}

      <div className="panel overflow-hidden">
        <div className="table-scroll">
          <table className="w-full min-w-[820px] text-left text-[12px]">
            <thead className="text-[10px] uppercase tracking-[0.14em] text-white/35">
              <tr className="border-b border-white/8">
                <th className="px-4 py-3 font-medium">Product</th>
                <th className="px-3 py-3 font-medium">Category</th>
                <th className="px-3 py-3 font-medium">Price</th>
                <th className="px-3 py-3 font-medium">Stock</th>
                <th className="px-3 py-3 font-medium">Status</th>
                <th className="px-4 py-3 text-right font-medium">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-soft">
              {items.map((product) => (
                <tr key={product.id} className="align-middle">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={product.imageUrl}
                        alt=""
                        className="h-10 w-12 shrink-0 rounded-md object-cover"
                      />
                      <div className="min-w-0">
                        <Link href={`/admin/products/${product.id}`} className="block truncate font-medium text-white hover:text-brand-300">
                          {product.name}
                        </Link>
                        <p className="truncate text-[10px] text-white/30">{product.slug}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-3 py-3 capitalize text-white/55">{product.categorySlug}</td>
                  <td className="px-3 py-3 text-white/80">{formatPrice(product.priceCents)}</td>
                  <td className="px-3 py-3">
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                        product.stock === 0
                          ? "bg-rose-400/15 text-rose-300"
                          : product.stock <= 6
                            ? "bg-amber-400/15 text-amber-300"
                            : "bg-white/8 text-white/60"
                      }`}
                    >
                      {product.stock} units
                    </span>
                  </td>
                  <td className="px-3 py-3">
                    <div className="flex flex-wrap gap-1">
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                          product.isActive ? "bg-emerald-400/15 text-emerald-300" : "bg-white/8 text-white/45"
                        }`}
                      >
                        {product.isActive ? "Live" : "Hidden"}
                      </span>
                      {product.featured ? (
                        <span className="rounded-full bg-brand-400/15 px-2 py-0.5 text-[10px] font-semibold text-brand-300">
                          Featured
                        </span>
                      ) : null}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-3">
                      <Link
                        href={`/admin/products/${product.id}`}
                        className="text-[11px] font-semibold text-brand-300 hover:text-white"
                      >
                        Edit
                      </Link>
                      <form action={toggleProductActiveAction}>
                        <input type="hidden" name="id" value={product.id} />
                        <input type="hidden" name="next" value={product.isActive ? "false" : "true"} />
                        <button type="submit" className="text-[11px] font-semibold text-white/45 hover:text-white">
                          {product.isActive ? "Hide" : "Publish"}
                        </button>
                      </form>
                      <ConfirmSubmit
                        action={deleteProductAction}
                        hiddenFields={{ id: product.id }}
                        label="Delete"
                        confirmText={`Delete "${product.name}"? This cannot be undone.`}
                      />
                    </div>
                  </td>
                </tr>
              ))}
              {items.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-4 py-8 text-center text-xs text-white/40">
                    No products yet — add your first listing.
                  </td>
                </tr>
              ) : null}
            </tbody>
          </table>
        </div>
      </div>

      <p className="text-[11px] text-white/30">
        Tip: set a “was” price to show a discount badge, and mark up to four products as featured for the homepage.
      </p>
    </div>
  );
}
