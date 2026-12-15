import { getRepairRequests, getServices } from "@/lib/data";
import { formatDateTime } from "@/lib/format";
import { updateRepairStatusAction } from "@/app/admin/actions";
import { REPAIR_STATUSES } from "@/lib/shop";

export const dynamic = "force-dynamic";

const urgencyStyles: Record<string, string> = {
  Received: "border-amber-400/30",
  Diagnosing: "border-brand-400/30",
  "Awaiting parts": "border-orange-400/30",
  "In progress": "border-brand-400/30",
  Completed: "border-emerald-400/30",
  Collected: "border-white/10",
};

export default async function AdminRepairsPage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string }>;
}) {
  const [{ saved }, repairs, services] = await Promise.all([
    searchParams,
    getRepairRequests(),
    getServices(),
  ]);

  const serviceName = (slug: string) => services.find((service) => service.slug === slug)?.name ?? slug;

  return (
    <div className="space-y-5">
      <div>
        <p className="text-[11px] uppercase tracking-[0.2em] text-white/35">Workshop</p>
        <h1 className="mt-1 font-display text-2xl font-semibold text-white">Repair queue</h1>
        <p className="mt-1 text-xs text-white/45">
          {repairs.length} bookings · {repairs.filter((repair) => repair.status !== "Collected").length} still open
        </p>
      </div>

      {saved ? (
        <p className="rounded-xl border border-accent-500/30 bg-accent-500/[0.08] px-4 py-2.5 text-xs text-accent-400">
          Repair status updated.
        </p>
      ) : null}

      {repairs.length === 0 ? (
        <div className="panel p-8 text-center text-xs text-white/40">No repair bookings yet.</div>
      ) : (
        <div className="space-y-3">
          {repairs.map((repair) => (
            <article key={repair.id} className={`panel border-l-2 p-5 ${urgencyStyles[repair.status] ?? "border-white/10"}`}>
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="mono text-sm font-semibold text-white">{repair.reference}</p>
                    <span className="rounded-full bg-white/8 px-2 py-0.5 text-[10px] font-semibold text-white/60">
                      {repair.status}
                    </span>
                    <span className="rounded-full bg-brand-400/12 px-2 py-0.5 text-[10px] font-semibold text-brand-300">
                      {serviceName(repair.serviceSlug)}
                    </span>
                  </div>
                  <p className="mt-1 text-[11px] text-white/35">
                    Booked {formatDateTime(repair.createdAt)}
                    {repair.preferredDate ? ` · preferred ${repair.preferredDate}` : ""}
                  </p>
                </div>
                <p className="text-[11px] uppercase tracking-wide text-white/40">{repair.dropOff}</p>
              </div>

              <div className="mt-3 grid gap-4 lg:grid-cols-[1.3fr_1fr]">
                <div>
                  <p className="text-[13px] font-medium text-white">
                    {repair.name} · {repair.deviceType} {repair.brandModel ? `(${repair.brandModel})` : ""}
                  </p>
                  <p className="mt-1.5 text-[12px] leading-relaxed text-white/55">{repair.issue}</p>
                  <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-white/40">
                    <span>✉️ {repair.email}</span>
                    <span>📞 {repair.phone}</span>
                  </div>
                </div>

                <form action={updateRepairStatusAction} className="flex items-end gap-2">
                  <input type="hidden" name="id" value={repair.id} />
                  <div className="flex-1">
                    <label className="label" htmlFor={`repair-status-${repair.id}`}>
                      Update status
                    </label>
                    <select
                      id={`repair-status-${repair.id}`}
                      name="status"
                      defaultValue={repair.status}
                      className="field !py-2 !text-[12px]"
                    >
                      {REPAIR_STATUSES.map((status) => (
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
