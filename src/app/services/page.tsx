import Link from "next/link";
import type { Metadata } from "next";
import { getServices } from "@/lib/data";
import { formatPrice } from "@/lib/format";
import { SHOP } from "@/lib/shop";
import { WORKSHOP_IMAGE } from "@/db/seed";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Repairs & computer service",
  description:
    "Laptop screen replacement, virus removal, custom PC builds, data recovery, diagnostics and business IT support. Free diagnosis and 90-day repair warranty.",
};

const faqs = [
  {
    q: "How much does a repair cost?",
    a: "Diagnosis is free. We inspect the machine, tell you exactly what's wrong and give you a fixed quote before any work starts. You only pay if you approve the quote.",
  },
  {
    q: "How long will my repair take?",
    a: "Most tune-ups and upgrades are same-day. Screen replacements are usually 24–48 hours depending on part availability. Data recovery can take 3–7 days. We'll always give you a realistic date up front.",
  },
  {
    q: "Will I lose my data?",
    a: "No. We never wipe a drive without asking, and we back up your data before any storage work. If a drive is failing we'll discuss recovery options with you first.",
  },
  {
    q: "What warranty do you give on repairs?",
    a: "90 days on parts and labour for every bench repair. New products carry the full manufacturer warranty, and our certified refurbished machines come with a 6-month in-store warranty.",
  },
  {
    q: "Do you repair Macs as well as Windows machines?",
    a: "Yes. We handle MacBook batteries, screens, storage upgrades and logic board diagnostics, alongside Windows laptops, desktops and all-in-ones.",
  },
  {
    q: "Can you come to my office?",
    a: "For business support customers, yes — on-site visits are included in the monthly plan. For one-off jobs we can arrange home pickup and delivery locally for a small fee.",
  },
];

export default async function ServicesPage() {
  const services = await getServices();
  const popular = services.filter((service) => service.popular);

  return (
    <>
      <section className="relative overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 grid-lines opacity-30" />
        <div className="container-page relative grid gap-10 py-14 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <span className="eyebrow">Repair & service centre</span>
            <h1 className="mt-4 font-display text-[clamp(2.2rem,4.6vw,3.5rem)] font-semibold leading-[1.05] text-white">
              Broken, slow or just <span className="text-gradient">fed up</span>? Bring it in.
            </h1>
            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-white/60">
              Free diagnostics, fixed quotes and repairs completed on site — not shipped off to a warehouse. We work on
              laptops, desktops, Macs, printers and small-office networks.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/services/book" className="btn btn-primary !px-6 !py-3">
                Book a free diagnosis
              </Link>
              <a href={SHOP.phoneHref} className="btn btn-ghost !px-6 !py-3">
                Call {SHOP.phone}
              </a>
            </div>
            <div className="mt-7 flex flex-wrap gap-x-6 gap-y-2 text-[12px] text-white/50">
              <span>✓ No fix, no fee on logical recoveries</span>
              <span>✓ 90-day repair warranty</span>
              <span>✓ Genuine parts in stock</span>
            </div>
          </div>
          <div className="panel overflow-hidden p-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={WORKSHOP_IMAGE}
              alt="NovaByte technician working on a computer repair"
              className="h-[280px] w-full rounded-xl object-cover sm:h-[340px]"
            />
          </div>
        </div>
      </section>

      <section className="container-page py-14">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="eyebrow">Service menu</span>
            <h2 className="mt-3 font-display text-3xl font-semibold text-white">Fixed prices, no surprises</h2>
            <p className="mt-2 max-w-xl text-sm text-white/55">
              Prices below are starting points for the most common jobs. You'll always get an exact figure after the
              free diagnosis.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {popular.map((service) => (
              <span key={service.slug} className="chip !text-brand-300">
                ★ {service.name}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-7 grid gap-4 md:grid-cols-2 lg:grid-cols-3" id="menu">
          {services.map((service) => (
            <article key={service.slug} id={service.slug} className="panel panel-hover flex flex-col p-6">
              <div className="flex items-start justify-between gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-500/12 text-xl">
                  {service.icon}
                </span>
                {service.popular ? (
                  <span className="rounded-full bg-accent-500/15 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-accent-400">
                    Popular
                  </span>
                ) : null}
              </div>
              <h3 className="mt-4 font-display text-lg font-semibold text-white">{service.name}</h3>
              <p className="mt-1 text-[13px] text-brand-300">{service.tagline}</p>
              <p className="mt-2 flex-1 text-xs leading-relaxed text-white/50">{service.description}</p>
              <ul className="mt-4 space-y-1.5">
                {service.features.map((feature) => (
                  <li key={feature} className="flex gap-2 text-[12px] text-white/60">
                    <span className="text-accent-400">✓</span>
                    {feature}
                  </li>
                ))}
              </ul>
              <div className="mt-5 flex items-end justify-between border-t border-white/10 pt-4">
                <div>
                  <p className="font-display text-xl font-semibold text-white">
                    {service.priceFromCents === 0 ? "Free" : `From ${formatPrice(service.priceFromCents)}`}
                  </p>
                  <p className="text-[11px] text-white/40">Turnaround: {service.turnaround}</p>
                </div>
                <Link href={`/services/book?service=${service.slug}`} className="btn btn-primary !py-2 !text-[12px]">
                  Book this
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-white/10 bg-white/[0.02] py-14">
        <div className="container-page grid gap-6 lg:grid-cols-2">
          <div>
            <span className="eyebrow">Good to know</span>
            <h2 className="mt-3 font-display text-3xl font-semibold text-white">Questions we get every day</h2>
            <div className="mt-5 space-y-2.5">
              {faqs.map((faq, index) => (
                <details
                  key={faq.q}
                  open={index === 0}
                  className="panel group p-4 [&_summary::-webkit-details-marker]:hidden"
                >
                  <summary className="flex cursor-pointer items-center justify-between gap-3 text-sm font-semibold text-white">
                    {faq.q}
                    <span className="text-brand-300 transition group-open:rotate-45">+</span>
                  </summary>
                  <p className="mt-2.5 text-[13px] leading-relaxed text-white/55">{faq.a}</p>
                </details>
              ))}
            </div>
          </div>

          <div className="panel flex flex-col justify-between p-6">
            <div>
              <span className="eyebrow">Shop details</span>
              <h3 className="mt-3 font-display text-xl font-semibold text-white">Where to find the bench</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/55">
                {SHOP.addressLine1}
                <br />
                {SHOP.addressLine2}
              </p>
              <p className="mt-2 text-xs text-white/40">{SHOP.mapNote}</p>
              <div className="mt-5 space-y-2 text-sm">
                {SHOP.hours.map((entry) => (
                  <div key={entry.day} className="flex justify-between gap-3 border-b border-white/8 pb-2 text-white/60">
                    <span>{entry.day}</span>
                    <span className="font-medium text-white">{entry.time}</span>
                  </div>
                ))}
              </div>
              <div className="mt-5 rounded-xl border border-white/10 bg-ink-950/40 p-4">
                <p className="text-[12px] font-semibold text-white">Before you come in</p>
                <ul className="mt-2 space-y-1 text-[11px] text-white/50">
                  <li>• Bring your charger and any dongles</li>
                  <li>• Note your login password (or ask us to reset it)</li>
                  <li>• Back up if the machine still boots — or ask us to</li>
                </ul>
              </div>
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link href="/services/book" className="btn btn-primary">
                Reserve a bench slot
              </Link>
              <Link href="/track" className="text-[11px] font-semibold text-brand-300 hover:text-white">
                Already booked? Track your repair →
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
