import Link from "next/link";
import type { Metadata } from "next";
import { RepairForm } from "@/components/repair-form";
import { getServices } from "@/lib/data";
import { SHOP } from "@/lib/shop";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Book a repair or service",
  description:
    "Request a free diagnosis and bench slot at NovaByte Computers. Tell us about your laptop, desktop, printer or network and we'll confirm a drop-off time.",
};

const steps = [
  { title: "Tell us the fault", copy: "Send the form — no payment, no commitment." },
  { title: "We confirm a time", copy: "A technician calls you within one business hour." },
  { title: "Free diagnosis", copy: "Drop the machine in and we inspect it properly." },
  { title: "Fixed quote, then repair", copy: "You approve the price before we start work." },
];

export default async function BookRepairPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  const [{ service }, services] = await Promise.all([searchParams, getServices()]);
  const selected = services.find((entry) => entry.slug === service);

  return (
    <div className="container-page py-10">
      <nav className="flex items-center gap-2 text-xs text-white/40">
        <Link href="/" className="hover:text-white">
          Home
        </Link>
        <span>/</span>
        <Link href="/services" className="hover:text-white">
          Services
        </Link>
        <span>/</span>
        <span className="text-white/70">Book a repair</span>
      </nav>

      <div className="mt-5 grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <span className="eyebrow">Free diagnosis</span>
          <h1 className="mt-3 font-display text-3xl font-semibold leading-tight text-white sm:text-4xl">
            Let's get your machine working again
          </h1>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/55">
            {selected
              ? `You're booking: ${selected.name}. `
              : "Laptop, desktop, Mac, printer or office network — we can help. "}
            Fill in the form and we'll confirm a bench slot. Walk-ins are welcome too, but booked slots jump the queue.
          </p>

          <div className="mt-6">
            <RepairForm
              defaultService={selected?.slug}
              services={services.map((entry) => ({
                slug: entry.slug,
                name: entry.name,
                priceFromCents: entry.priceFromCents,
              }))}
            />
          </div>
        </div>

        <aside className="space-y-4">
          <div className="panel p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/45">What happens next</p>
            <ol className="mt-4 space-y-3">
              {steps.map((step, index) => (
                <li key={step.title} className="flex gap-3">
                  <span className="mono mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full border border-brand-400/40 bg-brand-500/10 text-[10px] text-brand-300">
                    {index + 1}
                  </span>
                  <div>
                    <p className="text-[13px] font-semibold text-white">{step.title}</p>
                    <p className="text-[11px] leading-relaxed text-white/45">{step.copy}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {selected ? (
            <div className="panel p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/45">Selected service</p>
              <div className="mt-3 flex items-start gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-500/12 text-lg">
                  {selected.icon}
                </span>
                <div>
                  <p className="font-display text-sm font-semibold text-white">{selected.name}</p>
                  <p className="text-[11px] text-white/45">{selected.tagline}</p>
                  <p className="mt-1 text-[11px] text-accent-400">Turnaround: {selected.turnaround}</p>
                </div>
              </div>
              <Link href="/services" className="mt-3 inline-block text-[11px] font-semibold text-brand-300">
                Change service →
              </Link>
            </div>
          ) : null}

          <div className="panel p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/45">Need us sooner?</p>
            <a href={SHOP.phoneHref} className="mt-2 block font-display text-lg font-semibold text-white">
              {SHOP.phone}
            </a>
            <p className="mt-1 text-[11px] text-white/45">Mon–Fri 9:00–18:30 · Sat 10:00–16:00</p>
            <div className="mt-4 border-t border-white/10 pt-3 text-[11px] leading-relaxed text-white/45">
              {SHOP.addressLine1}
              <br />
              {SHOP.addressLine2}
              <br />
              <span className="text-white/30">{SHOP.mapNote}</span>
            </div>
          </div>

          <div className="rounded-xl border border-accent-500/25 bg-accent-500/[0.07] p-4 text-[11px] leading-relaxed text-white/60">
            <p className="font-semibold text-accent-400">90-day repair warranty</p>
            Every bench repair is covered for parts and labour. If the same fault returns, we fix it again for free.
          </div>
        </aside>
      </div>
    </div>
  );
}
