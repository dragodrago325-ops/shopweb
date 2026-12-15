"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useCart } from "@/components/cart-provider";
import { SHOP } from "@/lib/shop";

function LogoMark() {
  return (
    <span className="relative grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-brand-500 via-brand-600 to-accent-500 shadow-[0_10px_24px_rgba(37,99,235,0.45)]">
      <svg viewBox="0 0 24 24" className="h-5 w-5 text-white" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="6" y="6" width="12" height="12" rx="2.5" />
        <path d="M10 10h4v4h-4z" strokeLinecap="round" />
        <path d="M9 3v3M15 3v3M9 18v3M15 18v3M3 9h3M3 15h3M18 9h3M18 15h3" strokeLinecap="round" />
      </svg>
    </span>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const { count, hydrated } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);
  const [query, setQuery] = useState("");

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  function submitSearch(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const term = query.trim();
    router.push(term ? `/products?q=${encodeURIComponent(term)}` : "/products");
  }

  return (
    <header className="sticky top-0 z-50">
      <div className="hidden border-b border-white/5 bg-ink-950/80 backdrop-blur md:block">
        <div className="container-page flex items-center justify-between py-2 text-[11px] tracking-wide text-white/55">
          <p className="flex items-center gap-2">
            <span className="inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-accent-400" />
            Free 30-point hardware diagnostics — no obligation quote
          </p>
          <div className="flex items-center gap-5">
            <a href={SHOP.phoneHref} className="hover:text-white">
              {SHOP.phone}
            </a>
            <span className="text-white/20">|</span>
            <span>Mon–Fri 9:00–18:30 · Sat 10:00–16:00</span>
          </div>
        </div>
      </div>

      <div className="border-b border-white/10 bg-ink-950/85 backdrop-blur-xl">
        <div className="container-page flex h-16 items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-3">
            <LogoMark />
            <span className="leading-tight">
              <span className="block font-display text-[15px] font-semibold tracking-tight text-white">
                NovaByte<span className="text-brand-400">.</span>
              </span>
              <span className="block text-[10px] font-medium uppercase tracking-[0.22em] text-white/40">
                Computers
              </span>
            </span>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex">
            {SHOP.nav.map((item) => {
              const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`rounded-lg px-3 py-2 text-sm font-medium transition ${
                    active ? "bg-white/10 text-white" : "text-white/65 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <form onSubmit={submitSearch} className="hidden xl:block">
              <label className="relative block">
                <span className="sr-only">Search products</span>
                <svg
                  viewBox="0 0 24 24"
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/35"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <circle cx="11" cy="11" r="7" />
                  <path d="m20 20-3.2-3.2" strokeLinecap="round" />
                </svg>
                <input
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search gear…"
                  className="field w-52 !py-2 !pl-9 !text-[13px]"
                />
              </label>
            </form>

            <Link
              href="/cart"
              className="relative inline-flex h-10 items-center gap-2 rounded-xl border border-white/12 bg-white/5 px-3 text-sm font-medium text-white/85 transition hover:border-brand-400/50 hover:bg-brand-500/10"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M3 4h2l2.2 11.2a2 2 0 0 0 2 1.6h7.9a2 2 0 0 0 2-1.6L21 8H6" strokeLinecap="round" />
                <circle cx="10" cy="20" r="1.3" />
                <circle cx="18" cy="20" r="1.3" />
              </svg>
              <span className="hidden sm:inline">Cart</span>
              <span className="grid min-w-5 place-items-center rounded-full bg-brand-500 px-1.5 text-[11px] font-bold text-white">
                {hydrated ? count : 0}
              </span>
            </Link>

            <Link href="/services/book" className="btn btn-primary hidden md:inline-flex">
              Book a repair
            </Link>

            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-label="Toggle navigation"
              aria-expanded={menuOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/12 bg-white/5 text-white lg:hidden"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
                {menuOpen ? <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" /> : <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />}
              </svg>
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="border-t border-white/10 bg-ink-900/95 px-5 pb-5 pt-3 lg:hidden">
            <form onSubmit={submitSearch} className="mb-3">
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search laptops, parts, repairs…"
                className="field"
              />
            </form>
            <div className="grid gap-1">
              {SHOP.nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="rounded-lg px-3 py-2.5 text-sm font-medium text-white/80 hover:bg-white/5 hover:text-white"
                >
                  {item.label}
                </Link>
              ))}
              <Link href="/cart" className="rounded-lg px-3 py-2.5 text-sm font-medium text-white/80 hover:bg-white/5">
                Cart ({hydrated ? count : 0})
              </Link>
              <Link href="/services/book" className="btn btn-primary mt-2">
                Book a repair
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
