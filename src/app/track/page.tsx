import Link from "next/link";
import type { Metadata } from "next";
import { getRepairByReference, getServiceBySlug } from "@/lib/data";
import { formatDateTime } from "@/lib/format";
import { SHOP } from "@/lib/shop";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Track your repair",
  description: "Check the status of your NovaByte repair using the reference from your booking confirmation.",
};

const stages = ["Received", "Diagnosing", "In progress", "Completed", "Collected"];

export default async function TrackPage({
  searchParams,
}: {
  searchParams: Promise<{ ref?: string }>;
}) {
  const { ref } = await searchParams;
  const repair = ref ? await getRepairByReference(ref) : null;
  const service = repair ? await getServiceBySlug(repair.serviceSlug) : null;
  const activeIndex = repair ? stages.indexOf(repair.status) : -1;

  return (
    <div className="container-page py-12">
      <div className="mx-auto max-w-2xl">
        <span className="eyebrow">Workshop tracker</span>
        <h1 className="mt-3 font-display text-3xl font-semibold text-white">Track your repair</h1>
        <p className="mt-2 text-sm text-white/55">
          Enter the reference from your booking confirmation (it looks like <span className="mono text-brand-300">RP-123456</span>).
        </p>

        <form action="/track" method="get" className="panel mt-5 flex flex-wrap items-center gap-2 p-3">
          <input
            name="ref"
            defaultValue={ref ?? ""}
            placeholder="RP-123456"
            className="field mono flex-1 uppercase"
            aria-label="Repair reference"
          />
          <button type="submit" className="btn btn-primary !py-2.5">
            Check status
          </button>
        </form>

        {ref && !repair ? (
          <div className="panel mt-4 p-6 text-center">
            <p className="text-3xl">🔍</p>
            <p className="mt-2 text-sm font-semibold text-white">No repair found for “{ref}”</p>
            <p className="mt-1 text-xs text-white/45">
              Double-check the reference from your email, or call us on {SHOP.phone} and we'll look it up.
            </p>
          </div>
        ) : null}

        {repair ? (
          <div className="panel mt-4 overflow-hidden">
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-white/10 bg-white/[0.03] p-5">
              <div>
                <p className="mono text-sm font-semibold text-accent-400">{repair.reference}</p>
                <p className="mt-1 text-[11px] text-white/40">Booked {formatDateTime(repair.createdAt)}</p>
              </div>
              <span className="rounded-full bg-brand-400/15 px-2.5 py-1 text-[11px] font-semibold text-brand-300">
                {repair.status}
              </span>
            </div>
            <div className="p-5">
              <div className="grid gap-2 sm:grid-cols-5">
                {stages.map((stage, index) => (
                  <div key={stage}>
                    <div
                      className={`h-1.5 rounded-full ${
                        index <= activeIndex ? "bg-gradient-to-r from-brand-500 to-accent-500" : "bg-white/10"
                      }`}
                    />
                    <p className={`mt-1.5 text-[10px] ${index <= activeIndex ? "text-white/70" : "text-white/30"}`}>
                      {stage}
                    </p>
                  </div>
                ))}
              </div>

              <dl className="mt-5 divide-soft text-[13px]">
                <div className="flex justify-between gap-4 py-2.5">
                  <dt className="text-white/45">Service</dt>
                  <dd className="text-right font-medium text-white">{service?.name ?? repair.serviceSlug}</dd>
                </div>
                <div className="flex justify-between gap-4 py-2.5">
                  <dt className="text-white/45">Device</dt>
                  <dd className="text-right font-medium text-white">
                    {repair.deviceType} {repair.brandModel ? `· ${repair.brandModel}` : ""}
                  </dd>
                </div>
                <div className="flex justify-between gap-4 py-2.5">
                  <dt className="text-white/45">Reported issue</dt>
                  <dd className="max-w-[60%] text-right text-white/70">{repair.issue}</dd>
                </div>
                <div className="flex justify-between gap-4 py-2.5">
                  <dt className="text-white/45">Handover</dt>
                  <dd className="text-right font-medium text-white">
                    {repair.dropOff}
                    {repair.preferredDate ? ` · ${repair.preferredDate}` : ""}
                  </dd>
                </div>
              </dl>

              <div className="mt-4 flex flex-wrap gap-2">
                <a href={SHOP.phoneHref} className="btn btn-primary !py-2 !text-[12px]">
                  Call the bench
                </a>
                <Link href="/services" className="btn btn-ghost !py-2 !text-[12px]">
                  Service menu
                </Link>
              </div>
            </div>
          </div>
        ) : null}

        {!ref ? (
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <div className="panel p-4">
              <p className="text-[12px] font-semibold text-white">No reference yet?</p>
              <p className="mt-1 text-[11px] text-white/45">Book a free diagnosis and we'll send one straight back.</p>
              <Link href="/services/book" className="mt-3 inline-block text-[11px] font-semibold text-brand-300">
                Book a repair →
              </Link>
            </div>
            <div className="panel p-4">
              <p className="text-[12px] font-semibold text-white">Checking an order instead?</p>
              <p className="mt-1 text-[11px] text-white/45">
                Order status lives on your confirmation page — we email the link at checkout.
              </p>
              <Link href="/products" className="mt-3 inline-block text-[11px] font-semibold text-brand-300">
                Browse the shop →
              </Link>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
