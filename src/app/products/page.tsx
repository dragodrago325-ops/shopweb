import Link from "next/link";
import type { Metadata } from "next";
import { ProductCard } from "@/components/product-card";
import { SortSelect } from "@/components/sort-select";
import { getBrands, getCategories, getCategoryCounts, listProducts, type SortKey } from "@/lib/data";
import { formatPrice } from "@/lib/format";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Shop computers, parts & accessories",
  description:
    "Browse new and certified refurbished laptops, desktops, graphics cards, monitors, keyboards and networking gear — all tested in store.",
};

type SearchParams = {
  q?: string;
  category?: string;
  condition?: string;
  brand?: string;
  price?: string;
  sort?: string;
};

const priceBuckets = [
  { key: "under-150", label: "Under $150", min: 0, max: 15000 },
  { key: "150-500", label: "$150 – $500", min: 15000, max: 50000 },
  { key: "500-1200", label: "$500 – $1,200", min: 50000, max: 120000 },
  { key: "over-1200", label: "$1,200 & up", min: 120000, max: 0 },
];

const sortKeys: SortKey[] = ["featured", "price-asc", "price-desc", "newest", "name"];

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const params = await searchParams;
  const sort: SortKey = sortKeys.includes(params.sort as SortKey) ? (params.sort as SortKey) : "featured";
  const bucket = priceBuckets.find((entry) => entry.key === params.price);

  const [categories, counts, brands, items] = await Promise.all([
    getCategories(),
    getCategoryCounts(),
    getBrands(),
    listProducts({
      q: params.q,
      category: params.category,
      condition: params.condition,
      brand: params.brand,
      sort,
      minPriceCents: bucket?.min || undefined,
      maxPriceCents: bucket?.max || undefined,
    }),
  ]);

  const current: Record<string, string> = {};
  if (params.q) current.q = params.q;
  if (params.category) current.category = params.category;
  if (params.condition) current.condition = params.condition;
  if (params.brand) current.brand = params.brand;
  if (params.price) current.price = params.price;
  if (sort !== "featured") current.sort = sort;

  function href(overrides: Record<string, string | undefined>) {
    const next = new URLSearchParams(current);
    for (const [key, value] of Object.entries(overrides)) {
      if (!value) next.delete(key);
      else next.set(key, value);
    }
    const query = next.toString();
    return query ? `/products?${query}` : "/products";
  }

  const activeFilterCount = ["q", "category", "condition", "brand", "price"].filter(
    (key) => current[key],
  ).length;
  const activeCategory = categories.find((category) => category.slug === params.category);

  return (
    <>
      <section className="border-b border-white/10 bg-white/[0.02]">
        <div className="container-page py-10">
          <nav className="flex items-center gap-2 text-xs text-white/40">
            <Link href="/" className="hover:text-white">
              Home
            </Link>
            <span>/</span>
            <span className="text-white/70">Shop</span>
            {activeCategory ? (
              <>
                <span>/</span>
                <span className="text-white/70">{activeCategory.name}</span>
              </>
            ) : null}
          </nav>
          <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h1 className="font-display text-3xl font-semibold text-white sm:text-4xl">
                {params.q ? `Results for “${params.q}”` : activeCategory ? activeCategory.name : "Shop computers & parts"}
              </h1>
              <p className="mt-2 max-w-2xl text-sm text-white/55">
                {activeCategory?.tagline ??
                  "Everything on this page is tested on our bench before it leaves. Don't see it? Ask — we can usually order it for next day."}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span className="chip">{items.length} products</span>
              <Link href="/services/book" className="btn btn-ghost !py-2 !text-[13px]">
                Need advice?
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="container-page py-8">
        <div className="grid gap-8 lg:grid-cols-[240px_1fr]">
          {/* Filters */}
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <details open className="panel p-4 lg:!p-5">
              <summary className="flex cursor-pointer list-none items-center justify-between font-display text-sm font-semibold text-white lg:cursor-default">
                Filters
                {activeFilterCount > 0 ? (
                  <Link href="/products" className="text-[11px] font-medium text-brand-300 hover:text-white">
                    Clear all ({activeFilterCount})
                  </Link>
                ) : null}
              </summary>

              <div className="mt-5 space-y-6">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/40">Category</p>
                  <ul className="mt-2.5 space-y-1">
                    <li>
                      <Link
                        href={href({ category: undefined })}
                        className={`flex items-center justify-between rounded-lg px-2.5 py-1.5 text-[13px] transition ${
                          !params.category ? "bg-brand-500/15 text-white" : "text-white/60 hover:bg-white/5 hover:text-white"
                        }`}
                      >
                        <span>All products</span>
                        <span className="text-[11px] text-white/35">
                          {Object.values(counts).reduce((total, value) => total + value, 0)}
                        </span>
                      </Link>
                    </li>
                    {categories.map((category) => (
                      <li key={category.slug}>
                        <Link
                          href={href({ category: category.slug })}
                          className={`flex items-center justify-between rounded-lg px-2.5 py-1.5 text-[13px] transition ${
                            params.category === category.slug
                              ? "bg-brand-500/15 text-white"
                              : "text-white/60 hover:bg-white/5 hover:text-white"
                          }`}
                        >
                          <span className="flex items-center gap-2">
                            <span className="text-sm">{category.icon}</span>
                            {category.name}
                          </span>
                          <span className="text-[11px] text-white/35">{counts[category.slug] ?? 0}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/40">Price</p>
                  <ul className="mt-2.5 space-y-1">
                    {priceBuckets.map((entry) => (
                      <li key={entry.key}>
                        <Link
                          href={href({ price: params.price === entry.key ? undefined : entry.key })}
                          className={`block rounded-lg px-2.5 py-1.5 text-[13px] transition ${
                            params.price === entry.key
                              ? "bg-brand-500/15 text-white"
                              : "text-white/60 hover:bg-white/5 hover:text-white"
                          }`}
                        >
                          {entry.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/40">Condition</p>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {["New", "Refurbished"].map((condition) => (
                      <Link
                        key={condition}
                        href={href({ condition: params.condition === condition ? undefined : condition })}
                        className={`rounded-full border px-2.5 py-1 text-[12px] transition ${
                          params.condition === condition
                            ? "border-brand-400/60 bg-brand-500/15 text-white"
                            : "border-white/12 text-white/60 hover:border-white/30 hover:text-white"
                        }`}
                      >
                        {condition}
                      </Link>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/40">Brand</p>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {brands.map((brand) => (
                      <Link
                        key={brand}
                        href={href({ brand: params.brand === brand ? undefined : brand })}
                        className={`rounded-full border px-2.5 py-1 text-[12px] transition ${
                          params.brand === brand
                            ? "border-brand-400/60 bg-brand-500/15 text-white"
                            : "border-white/12 text-white/60 hover:border-white/30 hover:text-white"
                        }`}
                      >
                        {brand}
                      </Link>
                    ))}
                  </div>
                </div>

                <div className="rounded-xl border border-white/10 bg-ink-950/40 p-3">
                  <p className="text-[12px] font-semibold text-white">Free fitting on upgrades</p>
                  <p className="mt-1 text-[11px] leading-relaxed text-white/45">
                    Buy a drive, RAM kit or GPU with us and we'll fit it — same day where possible.
                  </p>
                  <Link href="/services#custom-pc-build" className="mt-2 inline-block text-[11px] font-semibold text-brand-300">
                    Ask about fitting →
                  </Link>
                </div>
              </div>
            </details>
          </aside>

          {/* Results */}
          <div>
            <div className="panel mb-5 flex flex-wrap items-center justify-between gap-3 p-3">
              <form action="/products" method="get" className="flex flex-1 items-center gap-2">
                {params.category ? <input type="hidden" name="category" value={params.category} /> : null}
                {params.condition ? <input type="hidden" name="condition" value={params.condition} /> : null}
                {params.price ? <input type="hidden" name="price" value={params.price} /> : null}
                <input
                  type="search"
                  name="q"
                  defaultValue={params.q ?? ""}
                  placeholder="Search by name, brand or type…"
                  className="field !py-2 !text-[13px]"
                />
                <button type="submit" className="btn btn-primary !py-2 !text-[13px]">
                  Search
                </button>
              </form>
              <SortSelect value={sort} baseParams={current} />
            </div>

            {activeFilterCount > 0 ? (
              <div className="mb-4 flex flex-wrap items-center gap-2">
                <span className="text-[11px] uppercase tracking-wide text-white/35">Active:</span>
                {params.q ? <span className="chip">“{params.q}”</span> : null}
                {params.category ? <span className="chip">{params.category}</span> : null}
                {params.condition ? <span className="chip">{params.condition}</span> : null}
                {params.brand ? <span className="chip">{params.brand}</span> : null}
                {bucket ? <span className="chip">{bucket.label}</span> : null}
                <Link href="/products" className="text-[11px] font-medium text-brand-300 hover:text-white">
                  reset
                </Link>
              </div>
            ) : null}

            {items.length === 0 ? (
              <div className="panel p-10 text-center">
                <p className="text-4xl">🧐</p>
                <h2 className="mt-3 font-display text-xl font-semibold text-white">Nothing matched that search</h2>
                <p className="mx-auto mt-2 max-w-md text-sm text-white/50">
                  Try a broader term, clear the filters, or call the shop — we can order most parts for next-day
                  collection.
                </p>
                <div className="mt-5 flex justify-center gap-2">
                  <Link href="/products" className="btn btn-primary">
                    Clear filters
                  </Link>
                  <Link href="/contact" className="btn btn-ghost">
                    Ask us to order it
                  </Link>
                </div>
              </div>
            ) : (
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {items.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}

            <div className="panel mt-6 flex flex-wrap items-center justify-between gap-4 p-5">
              <div>
                <p className="font-display text-sm font-semibold text-white">Buying for a business or school?</p>
                <p className="mt-1 text-xs text-white/50">
                  Volume pricing, imaging and 3-year on-site warranty on business models. Ask for a quote.
                </p>
              </div>
              <Link href="/contact" className="btn btn-ghost !py-2 !text-[13px]">
                Request a quote
              </Link>
            </div>
            <p className="mt-4 text-[11px] text-white/35">
              Prices include taxes. Example instalment shown at checkout is indicative. Free diagnostics apply to
              walk-in hardware faults; data recovery is quoted separately.
            </p>
            {items.some((product) => product.compareAtCents) ? (
              <p className="mt-1 text-[11px] text-white/35">
                Largest saving today:{" "}
                {formatPrice(
                  Math.max(...items.map((product) => (product.compareAtCents ?? product.priceCents) - product.priceCents)),
                )}
              </p>
            ) : null}
          </div>
        </div>
      </section>
    </>
  );
}
