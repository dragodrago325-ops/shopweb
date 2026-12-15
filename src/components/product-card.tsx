import Link from "next/link";
import { AddToCart } from "@/components/add-to-cart";
import { discountPercent, formatPrice, ratingStars } from "@/lib/format";
import type { Product } from "@/db/schema";

export function ProductCard({ product }: { product: Product }) {
  const discount = discountPercent(product.priceCents, product.compareAtCents);
  const inStock = product.stock > 0;

  return (
    <article className="panel panel-hover group flex h-full flex-col overflow-hidden">
      <Link href={`/products/${product.slug}`} className="relative block card-image">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={product.imageUrl} alt={product.name} loading="lazy" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950/80 via-transparent to-transparent" />
        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          {discount ? (
            <span className="rounded-full bg-accent-500 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-ink-950">
              −{discount}%
            </span>
          ) : null}
          {product.badge ? (
            <span className="rounded-full bg-ink-950/80 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-white/85 backdrop-blur">
              {product.badge}
            </span>
          ) : null}
        </div>
        <span className="absolute bottom-3 left-3 chip !bg-ink-950/70 !text-white/80">{product.condition}</span>
      </Link>

      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.14em] text-white/40">
          <span>{product.brand}</span>
          <span className="flex items-center gap-1 text-amber-300/90">
            ★ {ratingStars(product.rating)}
          </span>
        </div>
        <h3 className="mt-1.5 line-clamp-2 font-display text-[15px] font-semibold leading-snug text-white">
          <Link href={`/products/${product.slug}`} className="hover:text-brand-300">
            {product.name}
          </Link>
        </h3>
        <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-white/50">{product.shortDescription}</p>

        <div className="mt-3 flex items-end gap-2">
          <span className="font-display text-xl font-semibold text-white">{formatPrice(product.priceCents)}</span>
          {product.compareAtCents ? (
            <span className="pb-0.5 text-xs text-white/35 line-through">
              {formatPrice(product.compareAtCents)}
            </span>
          ) : null}
        </div>

        <p className={`mt-1 text-[11px] font-medium ${inStock ? "text-accent-400" : "text-rose-400"}`}>
          {inStock ? (product.stock <= 5 ? `Only ${product.stock} left in store` : "In stock · ready today") : "Out of stock"}
        </p>

        <div className="mt-3.5 flex gap-2">
          <AddToCart
            compact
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
          <Link
            href={`/products/${product.slug}`}
            className="btn btn-ghost !px-3 !py-2 !text-[13px]"
            aria-label={`View ${product.name}`}
          >
            View
          </Link>
        </div>
      </div>
    </article>
  );
}
