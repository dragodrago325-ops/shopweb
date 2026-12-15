import { getAdminOrders } from "@/lib/data";
import { formatDateTime, formatPrice } from "@/lib/format";
import { updateOrderStatusAction } from "@/app/admin/actions";
import { ORDER_STATUSES } from "@/lib/shop";

export const dynamic = "force-dynamic";

export default async function AdminOrdersPage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string }>;
}) {
  const [{ saved }, orders] = await Promise.all([searchParams, getAdminOrders()]);

  return (
    <div className="space-y-5">
      <div>
        <p className="text-[11px] uppercase tracking-[0.2em] text-white/35">Sales</p>
        <h1 className="mt-1 font-display text-2xl font-semibold text-white">Reservations & orders</h1>
        <p className="mt-1 text-xs text-white/45">
          {orders.length} orders · totals are calculated from the catalogue at checkout.
        </p>
      </div>

      {saved ? (
        <p className="rounded-xl border border-accent-500/30 bg-accent-500/[0.08] px-4 py-2.5 text-xs text-accent-400">
          Order status updated — the customer's confirmation page now shows the new status.
        </p>
      ) : null}

      {orders.length === 0 ? (
        <div className="panel p-8 text-center text-xs text-white/40">No reservations yet.</div>
      ) : (
        <div className="space-y-3">
          {orders.map((order) => (
            <article key={order.id} className="panel p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <p className="mono text-sm font-semibold text-white">{order.orderNumber}</p>
                    <span className="rounded-full bg-white/8 px-2 py-0.5 text-[10px] font-semibold text-white/60">
                      {order.status}
                    </span>
                  </div>
                  <p className="mt-1 text-[11px] text-white/35">{formatDateTime(order.createdAt)}</p>
                </div>
                <p className="font-display text-lg font-semibold text-white">{formatPrice(order.totalCents)}</p>
              </div>

              <div className="mt-4 grid gap-4 lg:grid-cols-[1.2fr_1fr]">
                <div>
                  <ul className="space-y-1 text-[12px]">
                    {order.items.map((item) => (
                      <li key={item.id} className="flex justify-between gap-3 text-white/60">
                        <span className="truncate">
                          {item.quantity} × {item.name}
                        </span>
                        <span className="shrink-0 text-white/80">{formatPrice(item.unitPriceCents * item.quantity)}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 border-t border-white/8 pt-3 text-[11px] text-white/40">
                    <span>👤 {order.customerName}</span>
                    <span>✉️ {order.email}</span>
                    <span>📞 {order.phone}</span>
                    <span>🚚 {order.fulfillment}</span>
                  </div>
                  {order.address ? <p className="mt-1 text-[11px] text-white/40">📍 {order.address}</p> : null}
                  {order.notes ? <p className="mt-1 text-[11px] italic text-white/40">“{order.notes}”</p> : null}
                </div>

                <form action={updateOrderStatusAction} className="flex items-end gap-2">
                  <input type="hidden" name="id" value={order.id} />
                  <div className="flex-1">
                    <label className="label" htmlFor={`status-${order.id}`}>
                      Update status
                    </label>
                    <select
                      id={`status-${order.id}`}
                      name="status"
                      defaultValue={order.status}
                      className="field !py-2 !text-[12px]"
                    >
                      {ORDER_STATUSES.map((status) => (
                        <option key={status} value={status} className="bg-ink-900">
                          {status}
                        </option>
                      ))}
                    </select>
                  </div>
                  <button type="submit" className="btn btn-primary !py-2 !text-[12px]">
                    Save
                  </button>
                </form>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
