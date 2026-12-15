"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useCart } from "@/components/cart-provider";
import { formatPrice } from "@/lib/format";
import { FULFILLMENT_OPTIONS } from "@/lib/shop";

export default function CartPage() {
  const { lines, subtotalCents, setQuantity, remove, clear, hydrated } = useCart();
  const router = useRouter();
  const [fulfillment, setFulfillment] = useState<string>("Pickup");
  const [status, setStatus] = useState<"idle" | "saving" | "error">("idle");
  const [error, setError] = useState("");

  async function handleCheckout(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (lines.length === 0) return;
    const formData = new FormData(event.currentTarget);
    setStatus("saving");
    setError("");

    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName: formData.get("customerName"),
          email: formData.get("email"),
          phone: formData.get("phone"),
          fulfillment,
          address: formData.get("address"),
          notes: formData.get("notes"),
          items: lines.map((line) => ({ id: line.id, quantity: line.quantity })),
        }),
      });
      const payload: { orderNumber?: string; error?: string } = await response.json();
      if (!response.ok || !payload.orderNumber) {
        throw new Error(payload.error ?? "Could not place the order");
      }
      clear();
      router.push(`/order/${payload.orderNumber}`);
    } catch (submissionError) {
      setError(submissionError instanceof Error ? submissionError.message : "Something went wrong");
      setStatus("error");
    }
  }

  if (!hydrated) {
    return (
      <div className="container-page py-20 text-center text-sm text-white/40">Loading your cart…</div>
    );
  }

  if (lines.length === 0) {
    return (
      <div className="container-page py-16">
        <div className="panel mx-auto max-w-xl p-10 text-center">
          <span className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-brand-500/12 text-3xl">🛒</span>
          <h1 className="mt-5 font-display text-2xl font-semibold text-white">Your cart is empty</h1>
          <p className="mt-2 text-sm text-white/50">
            Browse laptops, desktops, parts and accessories — or ask us to spec something to your budget.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            <Link href="/products" className="btn btn-primary">
              Shop all products
            </Link>
            <Link href="/services/book" className="btn btn-ghost">
              Book a repair instead
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container-page py-10">
      <nav className="flex items-center gap-2 text-xs text-white/40">
        <Link href="/" className="hover:text-white">
          Home
        </Link>
        <span>/</span>
        <Link href="/products" className="hover:text-white">
          Shop
        </Link>
        <span>/</span>
        <span className="text-white/70">Cart</span>
      </nav>

      <div className="mt-4 flex flex-wrap items-end justify-between gap-3">
        <h1 className="font-display text-3xl font-semibold text-white">
          Your cart <span className="text-white/35">({lines.length})</span>
        </h1>
        <button type="button" onClick={clear} className="text-xs font-medium text-white/40 hover:text-rose-300">
          Empty cart
        </button>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1.35fr_0.65fr] lg:items-start">
        <div className="space-y-3">
          {lines.map((line) => (
            <div key={line.id} className="panel flex gap-4 p-3">
              <Link href={`/products/${line.slug}`} className="shrink-0">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={line.imageUrl}
                  alt={line.name}
                  className="h-20 w-24 rounded-lg object-cover sm:h-24 sm:w-28"
                />
              </Link>
              <div className="flex flex-1 flex-col justify-between gap-2">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.16em] text-white/35">{line.brand}</p>
                    <Link href={`/products/${line.slug}`} className="font-display text-sm font-semibold text-white hover:text-brand-300">
                      {line.name}
                    </Link>
                    <p className="mt-0.5 text-[11px] text-accent-400">In stock · collect today</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => remove(line.id)}
                    className="text-white/30 transition hover:text-rose-300"
                    aria-label={`Remove ${line.name}`}
                  >
                    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
                    </svg>
                  </button>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <div className="inline-flex items-center rounded-lg border border-white/12 bg-white/5">
                    <button
                      type="button"
                      onClick={() => setQuantity(line.id, line.quantity - 1)}
                      className="grid h-8 w-8 place-items-center text-white/60 hover:text-white"
                      aria-label="Decrease quantity"
                    >
                      −
                    </button>
                    <span className="w-7 text-center text-xs font-semibold">{line.quantity}</span>
                    <button
                      type="button"
                      onClick={() => setQuantity(line.id, line.quantity + 1)}
                      className="grid h-8 w-8 place-items-center text-white/60 hover:text-white"
                      aria-label="Increase quantity"
                    >
                      +
                    </button>
                  </div>
                  <p className="font-display text-sm font-semibold text-white">
                    {formatPrice(line.priceCents * line.quantity)}
                  </p>
                </div>
              </div>
            </div>
          ))}

          <div className="panel flex flex-wrap items-center justify-between gap-3 p-4">
            <p className="text-xs text-white/50">
              Buying a part and want it fitted? Add a fitting note at checkout — we'll do it while you wait.
            </p>
            <Link href="/products" className="btn btn-ghost !py-2 !text-[12px]">
              Continue shopping
            </Link>
          </div>
        </div>

        <form onSubmit={handleCheckout} className="panel p-5">
          <h2 className="font-display text-lg font-semibold text-white">Checkout</h2>
          <p className="mt-1 text-[11px] text-white/40">
            Reserve online, pay in store or on delivery. Nothing is charged now.
          </p>

          <div className="mt-4 space-y-3">
            <div>
              <label className="label" htmlFor="customerName">
                Full name *
              </label>
              <input id="customerName" name="customerName" required className="field" autoComplete="name" />
            </div>
            <div>
              <label className="label" htmlFor="email">
                Email *
              </label>
              <input id="email" name="email" type="email" required className="field" autoComplete="email" />
            </div>
            <div>
              <label className="label" htmlFor="phone">
                Phone *
              </label>
              <input id="phone" name="phone" required className="field" autoComplete="tel" />
            </div>
            <div>
              <label className="label" htmlFor="fulfillment">
                Collection or delivery
              </label>
              <select
                id="fulfillment"
                name="fulfillment"
                className="field"
                value={fulfillment}
                onChange={(event) => setFulfillment(event.target.value)}
              >
                {FULFILLMENT_OPTIONS.map((option) => (
                  <option key={option} value={option} className="bg-ink-900">
                    {option === "Pickup"
                      ? "Free pickup — Circuit Lane"
                      : option === "Local delivery"
                        ? "Local delivery (+$9)"
                        : "Nationwide shipping (+$14)"}
                  </option>
                ))}
              </select>
            </div>
            {fulfillment !== "Pickup" ? (
              <div>
                <label className="label" htmlFor="address">
                  Delivery address *
                </label>
                <textarea id="address" name="address" required rows={2} className="field resize-none" />
              </div>
            ) : null}
            <div>
              <label className="label" htmlFor="notes">
                Notes for the shop
              </label>
              <textarea
                id="notes"
                name="notes"
                rows={2}
                className="field resize-none"
                placeholder="Setup, fitting, deposit questions…"
              />
            </div>
          </div>

          <dl className="mt-5 space-y-2 border-t border-white/10 pt-4 text-sm">
            <div className="flex justify-between text-white/55">
              <dt>Subtotal</dt>
              <dd className="text-white">{formatPrice(subtotalCents)}</dd>
            </div>
            <div className="flex justify-between text-white/55">
              <dt>{fulfillment}</dt>
              <dd className="text-accent-400">
                {fulfillment === "Pickup" ? "Free" : fulfillment === "Local delivery" ? "$9.00" : "$14.00"}
              </dd>
            </div>
            <div className="flex justify-between border-t border-white/10 pt-2.5 font-display text-base font-semibold text-white">
              <dt>Due on collection</dt>
              <dd>
                {formatPrice(
                  subtotalCents +
                    (fulfillment === "Local delivery" ? 900 : fulfillment === "Shipping" ? 1400 : 0),
                )}
              </dd>
            </div>
          </dl>

          {status === "error" ? (
            <p className="mt-3 rounded-lg border border-rose-400/30 bg-rose-500/10 px-3 py-2 text-xs text-rose-300">
              {error}
            </p>
          ) : null}

          <button type="submit" disabled={status === "saving"} className="btn btn-primary mt-4 w-full !py-3">
            {status === "saving" ? "Reserving…" : "Place reservation"}
          </button>
          <p className="mt-3 text-[10px] leading-relaxed text-white/35">
            We'll hold your items for 48 hours and confirm by phone or email. Prices include taxes. 14-day returns on
            unopened items.
          </p>
        </form>
      </div>
    </div>
  );
}
