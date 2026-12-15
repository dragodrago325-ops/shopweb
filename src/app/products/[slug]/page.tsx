import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { AddToCart } from "@/components/add-to-cart";
import { ProductCard } from "@/components/product-card";
import { getProductBySlug, getRelatedProducts } from "@/lib/data";
import { discountPercent, formatPrice, ratingStars } from "@/lib/format";
import { SHOP } from "@/lib/shop";

export const dynamic = "force-dynamic";

type Params = { slug: string };

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return { title: "Product not found" };
  return {
    title: product.name,
    description: product.shortDescription,
  };
}

export default async function ProductPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product || !product.isActive) notFound();

  const related = await getRelatedProducts(product, 3);
  const discount = discountPercent(product.priceCents, product.compareAtCents);
  const inStock = product.stock > 0;

  return (
    <div className="container-page py-8">
      <nav className="flex flex-wrap items-center gap-2 text-xs text-white/40">
        <Link href="/" className="hover:text-white">
          Home
        </Link>
        <span>/</span>
        <Link href="/products" className="hover:text-white">
          Shop
        </Link>
        <span>/</span>
        <Link href={`/products?category=${product.categorySlug}`} className="capitalize hover:text-white">
          {product.categorySlug}
        </Link>
        <span>/</span>
        <span className="text-white/70">{product.name}</span>
      </nav>

      <div className="mt-6 grid gap-8 lg:grid-cols-2">
        <div>
          <div className="panel relative overflow-hidden p-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={product.imageUrl}
              alt={product.name}
              className="h-[320px] w-full rounded-xl object-cover sm:h-[440px]"
            />
            <div className="absolute left-4 top-4 flex flex-wrap gap-2">
              {discount ? (
                <span className="rounded-full bg-accent-500 px-2.5 py-1 text-[11px] font-bold uppercase text-ink-950">
                  Save {discount}%
                </span>
              ) : null}
              {product.badge ? (
                <span className="rounded-full bg-ink-950/80 px-2.5 py-1 text-[11px] font-semibold text-white/85 backdrop-blur">
                  {product.badge}
                </span>
              ) : null}
            </div>
          </div>
          <div className="mt-3 grid grid-cols-3 gap-3">
            {[
              { icon: "🔧", title: "In-store fitting", copy: "Same day upgrades" },
              { icon: "🛡️", title: "Warranty", copy: "Full manufacturer cover" },
              { icon: "📦", title: "Collect today", copy: inStock ? "Reserve in minutes" : "Order in 1–2 days" },
            ].map((item) => (
              <div key={item.title} className="panel p-3 text-center">
                <p className="text-base">{item.icon}</p>
                <p className="mt-1 text-[11px] font-semibold text-white">{item.title}</p>
                <p className="text-[10px] text-white/40">{item.copy}</p>
              </div>
            ))}
          </div>
        </div>

        <div>
          <div className="flex items-center gap-3 text-xs">
            <span className="chip">{product.brand}</span>
            <span className="chip">{product.condition}</span>
            <span className="flex items-center gap-1 text-amber-300">
              ★ {ratingStars(product.rating)}
              <span className="text-white/35">({Math.round(product.rating * 7)} reviews)</span>
            </span>
          </div>

          <h1 className="mt-3 font-display text-3xl font-semibold leading-tight text-white sm:text-4xl">
            {product.name}
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-white/60">{product.shortDescription}</p>

          <div className="mt-5 flex flex-wrap items-end gap-3">
            <span className="font-display text-3xl font-semibold text-white">{formatPrice(product.priceCents)}</span>
            {product.compareAtCents ? (
              <span className="pb-1 text-sm text-white/35 line-through">{formatPrice(product.compareAtCents)}</span>
            ) : null}
            {discount ? (
              <span className="mb-1 rounded-full bg-accent-500/15 px-2 py-0.5 text-[11px] font-semibold text-accent-400">
                You save {formatPrice((product.compareAtCents ?? 0) - product.priceCents)}
              </span>
            ) : null}
          </div>
          <p className="mt-1 text-xs text-white/40">
            Or 4 interest-free payments of {formatPrice(Math.round(product.priceCents / 4))} in store.
          </p>

          <p className={`mt-4 flex items-center gap-2 text-[13px] font-medium ${inStock ? "text-accent-400" : "text-rose-400"}`}>
            <span className={`h-2 w-2 rounded-full ${inStock ? "bg-accent-400" : "bg-rose-400"}`} />
            {inStock ? `In stock — ${product.stock} available at Circuit Lane` : "Out of stock — ask us to order it"}
          </p>

          {product.highlights.length > 0 ? (
            <ul className="mt-4 space-y-1.5">
              {product.highlights.map((highlight) => (
                <li key={highlight} className="flex gap-2 text-[13px] text-white/65">
                  <span className="text-accent-400">✓</span>
                  {highlight}
                </li>
              ))}
            </ul>
          ) : null}

          <div className="mt-6">
            <AddToCart
              showQuantity
              stock={product.stock}
              product={{
                id: product.id,
                slug: product.slug,
                name: product.name,
                brand: product.brand,
                priceCents: product.priceCents,
                imageUrl: product.imageUrl,
              }}
            />
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            <a href={SHOP.phoneHref} className="btn btn-ghost !py-2 !text-[13px]">
              📞 Call to reserve
            </a>
            <Link
              href={`/contact?subject=${encodeURIComponent(`Question about ${product.name}`)}`}
              className="btn btn-ghost !py-2 !text-[13px]"
            >
              ✉️ Ask a question
            </Link>
          </div>

          <div className="mt-6 grid gap-2 rounded-xl border border-white/10 bg-ink-950/40 p-4 text-[12px] text-white/55">
            <p className="flex items-center gap-2">
              <span className="text-brand-300">🏪</span> Collect free from {SHOP.addressLine1}, usually within the hour.
            </p>
            <p className="flex items-center gap-2">
              <span className="text-brand-300">🚚</span> Local delivery $9 · nationwide shipping $14 (insured).
            </p>
            <p className="flex items-center gap-2">
              <span className="text-brand-300">↩️</span> 14-day returns on unopened items, 12-month warranty on new stock.
            </p>
          </div>
        </div>
      </div>

      {/* Details */}
      <div className="mt-10 grid gap-6 lg:grid-cols-[1.3fr_1fr]">
        <div className="panel p-6">
          <h2 className="font-display text-lg font-semibold text-white">About this {product.categorySlug.replace(/s$/, "")}</h2>
          <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-white/60">{product.description}</p>
          <div className="mt-5 flex flex-wrap gap-2">
            <span className="chip">{product.brand}</span>
            <span className="chip">{product.condition}</span>
            <span className="chip capitalize">{product.categorySlug}</span>
            {inStock ? <span className="chip !text-accent-400">In stock</span> : null}
          </div>
        </div>

        <div className="panel p-6">
          <h2 className="font-display text-lg font-semibold text-white">Specifications</h2>
          <dl className="mt-3 divide-soft text-sm">
            {product.specs.map((spec) => (
              <div key={spec.label} className="flex justify-between gap-4 py-2.5">
                <dt className="text-white/45">{spec.label}</dt>
                <dd className="max-w-[60%] text-right font-medium text-white/85">{spec.value}</dd>
              </div>
            ))}
            {product.specs.length === 0 ? <p className="py-3 text-sm text-white/45">Specs on request.</p> : null}
          </dl>
        </div>
      </div>

      {/* Service upsell */}
      <div className="panel mt-6 flex flex-wrap items-center justify-between gap-4 p-6">
        <div>
          <h2 className="font-display text-lg font-semibold text-white">Want it set up, upgraded or installed?</h2>
          <p className="mt-1 max-w-2xl text-sm text-white/55">
            Add fitting, Windows setup or a data migration and we'll have it ready when you collect. Existing machine
            feeling slow? Free diagnostics are available while you're in.
          </p>
        </div>
        <div className="flex gap-2">
          <Link href="/services/book" className="btn btn-primary">
            Book fitting
          </Link>
          <Link href="/services" className="btn btn-ghost">
            Our services
          </Link>
        </div>
      </div>

      {related.length > 0 ? (
        <section className="mt-12">
          <div className="flex items-end justify-between gap-4">
            <h2 className="font-display text-2xl font-semibold text-white">You might also like</h2>
            <Link href={`/products?category=${product.categorySlug}`} className="text-[13px] font-semibold text-brand-300">
              More in {product.categorySlug} →
            </Link>
          </div>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
