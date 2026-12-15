import Link from "next/link";
import { getAdminOrders, getAdminStats, getRepairRequests } from "@/lib/data";
import { formatDateTime, formatPrice } from "@/lib/format";

export const dynamic = "force-dynamic";

const statusStyles: Record<string, string> = {
  Pending: "bg-amber-400/15 text-amber-300",
  Confirmed: "bg-brand-400/15 text-brand-300",
  Preparing: "bg-brand-400/15 text-brand-300",
  "Ready for pickup": "bg-accent-500/15 text-accent-400",
  Completed: "bg-emerald-400/15 text-emerald-300",
  Cancelled: "bg-rose-400/15 text-rose-300",
  Received: "bg-amber-400/15 text-amber-300",
  Diagnosing: "bg-brand-400/15 text-brand-300",
  "Awaiting parts": "bg-orange-400/15 text-orange-300",
  "In progress": "bg-brand-400/15 text-brand-300",
  Collected: "bg-emerald-400/15 text-emerald-300",
};

export default async function AdminDashboardPage() {
  const [stats, orders, repairs] = await Promise.all([
    getAdminStats(),
    getAdminOrders(),
    getRepairRequests(),
  ]);

  const kpis = [
    { label: "Revenue booked", value: formatPrice(stats.revenueCents), hint: `${stats.totalOrders} reservations` },
    { label: "Products listed", value: String(stats.totalProducts), hint: `${stats.totalStock} units on shelf` },
    { label: "Open repairs", value: String(stats.activeRepairs), hint: "Not yet collected" },
    { label: "Unread messages", value: String(stats.unreadMessages), hint: "From the contact form" },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-[11px] uppercase tracking-[0.2em] text-white/35">Overview</p>
          <h1 className="mt-1 font-display text-2xl font-semibold text-white">Dashboard</h1>
          <p className="mt-1 text-xs text-white/45">
            Live figures from the shop database — sales, workshop queue and stock alerts.
          </p>
        </div>
        <div className="flex gap-2">
          <Link href="/admin/products/new" className="btn btn-primary !py-2 !text-[13px]">
            + Add product
          </Link>
          <Link href="/admin/orders" className="btn btn-ghost !py-2 !text-[13px]">
            All orders
          </Link>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {kpis.map((kpi) => (
          <div key={kpi.label} className="panel p-4">
            <p className="text-[10px] uppercase tracking-[0.16em] text-white/35">{kpi.label}</p>
            <p className="mt-2 font-display text-2xl font-semibold text-white">{kpi.value}</p>
            <p className="mt-1 text-[11px] text-white/40">{kpi.hint}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-4 xl:grid-cols-[1.4fr_1fr]">
        <section className="panel overflow-hidden">
          <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5">
            <h2 className="font-display text-sm font-semibold text-white">Recent reservations</h2>
            <Link href="/admin/orders" className="text-[11px] font-semibold text-brand-300">
              View all →
            </Link>
          </div>
          {orders.length === 0 ? (
            <p className="p-5 text-xs text-white/40">No reservations yet.</p>
          ) : (
            <div className="table-scroll">
              <table className="w-full text-left text-[12px]">
                <thead className="text-[10px] uppercase tracking-[0.14em] text-white/35">
                  <tr className="border-b border-white/8">
                    <th className="px-5 py-2.5 font-medium">Order</th>
                    <th className="px-3 py-2.5 font-medium">Customer</th>
                    <th className="px-3 py-2.5 font-medium">Items</th>
                    <th className="px-3 py-2.5 font-medium">Total</th>
                    <th className="px-5 py-2.5 font-medium">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-soft">
                  {orders.slice(0, 6).map((order) => (
                    <tr key={order.id}>
                      <td className="px-5 py-3">
                        <p className="mono text-white/85">{order.orderNumber}</p>
                        <p className="text-[10px] text-white/30">{formatDateTime(order.createdAt)}</p>
                      </td>
                      <td className="px-3 py-3 text-white/70">{order.customerName}</td>
                      <td className="px-3 py-3 text-white/50">{order.items.length}</td>
                      <td className="px-3 py-3 font-medium text-white">{formatPrice(order.totalCents)}</td>
                      <td className="px-5 py-3">
                        <span
                          className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                            statusStyles[order.status] ?? "bg-white/10 text-white/60"
                          }`}
                        >
                          {order.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        <div className="space-y-4">
          <section className="panel p-5">
            <h2 className="font-display text-sm font-semibold text-white">Low stock watchlist</h2>
            <p className="mt-1 text-[11px] text-white/35">Six units or fewer on the shelf.</p>
            <ul className="mt-3 space-y-2">
              {stats.lowStock.map((item) => (
                <li key={item.id} className="flex items-center justify-between gap-3">
                  <Link href={`/admin/products/${item.id}`} className="truncate text-[12px] text-white/65 hover:text-brand-300">
                    {item.name}
                  </Link>
                  <span
                    className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                      item.stock === 0 ? "bg-rose-400/15 text-rose-300" : "bg-amber-400/15 text-amber-300"
                    }`}
                  >
                    {item.stock} left
                  </span>
                </li>
              ))}
              {stats.lowStock.length === 0 ? <li className="text-xs text-white/40">Everything is well stocked.</li> : null}
            </ul>
            <Link href="/admin/products" className="mt-4 inline-block text-[11px] font-semibold text-brand-300">
              Manage inventory →
            </Link>
          </section>

          <section className="panel p-5">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-sm font-semibold text-white">Workshop queue</h2>
              <Link href="/admin/repairs" className="text-[11px] font-semibold text-brand-300">
                All →
              </Link>
            </div>
            <ul className="mt-3 space-y-2.5">
              {repairs.slice(0, 5).map((repair) => (
                <li key={repair.id} className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="truncate text-[12px] font-medium text-white/80">{repair.name}</p>
                    <p className="truncate text-[10px] text-white/35">
                      {repair.deviceType} · {repair.brandModel || "—"}
                    </p>
                  </div>
                  <span
                    className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                      statusStyles[repair.status] ?? "bg-white/10 text-white/60"
                    }`}
                  >
                    {repair.status}
                  </span>
                </li>
              ))}
              {repairs.length === 0 ? <li className="text-xs text-white/40">No repairs booked.</li> : null}
            </ul>
          </section>
        </div>
      </div>

      <section className="panel p-5">
        <h2 className="font-display text-sm font-semibold text-white">Quick actions</h2>
        <div className="mt-3 flex flex-wrap gap-2">
          <Link href="/admin/products/new" className="btn btn-ghost !py-2 !text-[12px]">
            List a new product
          </Link>
          <Link href="/admin/orders" className="btn btn-ghost !py-2 !text-[12px]">
            Update an order
          </Link>
          <Link href="/admin/repairs" className="btn btn-ghost !py-2 !text-[12px]">
            Move a repair along
          </Link>
          <Link href="/admin/messages" className="btn btn-ghost !py-2 !text-[12px]">
            Read enquiries
          </Link>
          <Link href="/" className="btn btn-ghost !py-2 !text-[12px]">
            Open storefront
          </Link>
        </div>
      </section>
    </div>
  );
}
