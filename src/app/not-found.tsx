import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container-page grid min-h-[60vh] place-items-center py-16">
      <div className="panel max-w-lg p-10 text-center">
        <p className="mono text-brand-400">404</p>
        <h1 className="mt-3 font-display text-3xl font-semibold text-white">That page isn't on the shelf</h1>
        <p className="mt-2 text-sm text-white/50">
          The link may be old, or the product has sold out and been retired. Try the shop, or ask us and we'll point
          you in the right direction.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <Link href="/products" className="btn btn-primary">
            Browse products
          </Link>
          <Link href="/services/book" className="btn btn-ghost">
            Book a repair
          </Link>
          <Link href="/contact" className="btn btn-ghost">
            Contact us
          </Link>
        </div>
      </div>
    </div>
  );
}
