import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getOrderByNumber } from "@/lib/data";
import { formatDateTime, formatPrice } from "@/lib/format";
import { ORDER_STATUSES, SHOP } from "@/lib/shop";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Order confirmation",
};

const timeline = ["Pending", "Confirmed", "Preparing", "Ready for pickup", "Completed"];

export default async function OrderPage({ params }: { params: Promise<{ number: string }> }) {
  const { number } = await params;
  const result = await getOrderByNumber(number);
  if (!result) notFound();
  const { order, items } = result;

  const activeIndex = timeline.indexOf(order.status);
  const cancelled = order.status === "Cancelled";

  return (
    <div className="container-page py-10">
      <div className="panel mx-auto max-w-3xl overflow-hidden">
        <div className="relative overflow-hidden border-b border-white/10 bg-gradient-to-br from-brand-500/20 via-ink-900 to-accent-500/10 p-7">
          <div className="absolute inset-0 grid-lines opacity-30" />
          <div className="relative flex flex-wrap items-start justify-between gap-4">
            <div>
              <span className="eyebrow">Reservation logged</span>
              <h1 className="mt-3 font-display text-2xl font-semibold text-white sm:text-3xl">
                Thanks, {order.customerName.split(" ")[0]} — your gear is reserved.
              </h1>
              <p className="mt-2 max-w-xl text-sm text-white/55">
                We've emailed a copy of this to {order.email} and put the items aside. A staff member will call to
                confirm your {order.fulfillment === "Pickup" ? "collection time" : `${order.fulfillment.toLowerCase()} details`}.
              </p>
            </div>
            <div className="rounded-xl border border-white/12 bg-ink-950/60 px-4 py-3 text-right">
              <p className="text-[10px] uppercase tracking-[0.18em] text-white/40">Order</p>
              <p className="mono mt-1 text-sm font-semibold text-accent-400">{order.orderNumber}</p>
              <p className="mt-1 text-[10px] text-white/35">{formatDateTime(order.createdAt)}</p>
            </div>
          </div>
        </div>

        <div className="p-7">
          <div className="grid gap-3 sm:grid-cols-5">
            {timeline.map((step, index) => {
              const done = !cancelled && index <= activeIndex;
              const current = !cancelled && index === activeIndex;
              return (
                <div key={step} className="flex flex-col gap-1.5">
                  <div
                    className={`h-1.5 rounded-full ${
                      cancelled ? "bg-white/10" : done ? "bg-gradient-to-r from-brand-500 to-accent-500" : "bg-white/10"
                    }`}
                  />
                  <p className={`text-[10px] font-medium ${current ? "text-white" : done ? "text-white/60" : "text-white/30"}`}>
                    {step}
                  </p>
                </div>
              );
            })}
          </div>
          {cancelled ? (
            <p className="mt-4 rounded-lg border border-rose-400/30 bg-rose-500/10 px-3 py-2 text-xs text-rose-300">
              This reservation was cancelled. Call the shop if that doesn't look right.
            </p>
          ) : (
            <p className="mt-4 rounded-lg border border-accent-500/25 bg-accent-500/[0.07] px-3 py-2 text-xs text-white/60">
              Current status: <span className="font-semibold text-accent-400">{order.status}</span> · Held for 48 hours
              from {formatDateTime(order.createdAt)}.
            </p>
          )}

          <div className="mt-6 divide-soft">
            {items.map((item) => (
              <div key={item.id} className="flex items-center justify-between gap-4 py-3">
                <div>
                  <p className="text-sm font-medium text-white">{item.name}</p>
                  <p className="text-[11px] text-white/40">
                    Qty {item.quantity} × {formatPrice(item.unitPriceCents)}
                  </p>
                </div>
                <p className="text-sm font-semibold text-white">
                  {formatPrice(item.unitPriceCents * item.quantity)}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-white/10 bg-ink-950/40 p-4 text-xs">
              <p className="text-[10px] uppercase tracking-[0.16em] text-white/35">Contact</p>
              <p className="mt-2 text-sm font-medium text-white">{order.customerName}</p>
              <p className="text-white/50">{order.email}</p>
              <p className="text-white/50">{order.phone}</p>
            </div>
            <div className="rounded-xl border border-white/10 bg-ink-950/40 p-4 text-xs">
              <p className="text-[10px] uppercase tracking-[0.16em] text-white/35">{order.fulfillment}</p>
              <p className="mt-2 leading-relaxed text-white/60">
                {order.fulfillment === "Pickup"
                  ? `${SHOP.addressLine1}, ${SHOP.addressLine2}`
                  : (order.address ?? "Address to be confirmed")}
              </p>
              {order.notes ? <p className="mt-2 italic text-white/40">“{order.notes}”</p> : null}
            </div>
          </div>

          <div className="mt-5 flex items-center justify-between rounded-xl border border-white/12 bg-white/[0.03] px-4 py-3">
            <span className="text-sm text-white/55">Total due on collection</span>
            <span className="font-display text-xl font-semibold text-white">{formatPrice(order.totalCents)}</span>
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            <Link href="/products" className="btn btn-primary">
              Keep shopping
            </Link>
            <a href={SHOP.phoneHref} className="btn btn-ghost">
              Call the shop
            </a>
            <Link href="/services/book" className="btn btn-ghost">
              Add a fitting or repair
            </Link>
          </div>
          <p className="mt-4 text-[10px] text-white/30">
            Status options include: {ORDER_STATUSES.join(" · ")}. Save this page or your order number to track progress.
          </p>
        </div>
      </div>
    </div>
  );
}
