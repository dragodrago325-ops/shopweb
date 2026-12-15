import Link from "next/link";
import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";
import { SHOP } from "@/lib/shop";

export const metadata: Metadata = {
  title: "Visit the shop & contact us",
  description:
    "Find NovaByte Computers on Circuit Lane. Opening hours, phone, email, directions and a direct message form for sales and service enquiries.",
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ subject?: string }>;
}) {
  const { subject } = await searchParams;

  return (
    <div className="container-page py-10">
      <nav className="flex items-center gap-2 text-xs text-white/40">
        <Link href="/" className="hover:text-white">
          Home
        </Link>
        <span>/</span>
        <span className="text-white/70">Contact</span>
      </nav>

      <div className="mt-5 grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
        <div>
          <span className="eyebrow">Come and see us</span>
          <h1 className="mt-3 font-display text-3xl font-semibold leading-tight text-white sm:text-4xl">
            Two minutes from the station, coffee on the bench
          </h1>
          <p className="mt-3 max-w-lg text-sm leading-relaxed text-white/55">
            We're a real shop with a real counter. Bring the machine in for a free look, try the demo keyboards, or
            talk through a build before you spend a penny.
          </p>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <a href={SHOP.phoneHref} className="panel panel-hover p-4">
              <p className="text-[10px] uppercase tracking-[0.18em] text-white/35">Call</p>
              <p className="mt-1 text-sm font-semibold text-white">{SHOP.phone}</p>
              <p className="text-[11px] text-white/40">Fastest for repair questions</p>
            </a>
            <a href={SHOP.emailHref} className="panel panel-hover p-4">
              <p className="text-[10px] uppercase tracking-[0.18em] text-white/35">Email</p>
              <p className="mt-1 truncate text-sm font-semibold text-white">hello@novabyte…</p>
              <p className="text-[11px] text-white/40">Replies within one working day</p>
            </a>
          </div>

          <div className="panel mt-4 overflow-hidden">
            <div className="relative h-44 overflow-hidden bg-ink-900 grid-lines">
              <div className="absolute inset-0 bg-gradient-to-br from-brand-500/15 via-transparent to-accent-500/10" />
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
                <span className="relative inline-flex h-10 w-10 items-center justify-center">
                  <span className="absolute inset-0 animate-ping rounded-full bg-brand-500/30" />
                  <span className="relative grid h-9 w-9 place-items-center rounded-full bg-brand-500 text-white shadow-[0_8px_20px_rgba(37,99,235,0.5)]">
                    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M12 21s7-5.4 7-11a7 7 0 1 0-14 0c0 5.6 7 11 7 11Z" />
                      <circle cx="12" cy="10" r="2.4" />
                    </svg>
                  </span>
                </span>
                <p className="mt-2 text-[11px] font-semibold text-white">NovaByte Computers</p>
                <p className="text-[10px] text-white/45">{SHOP.addressLine1}</p>
              </div>
              <span className="absolute bottom-2 right-3 text-[9px] uppercase tracking-[0.16em] text-white/25">
                Riverside · CA
              </span>
            </div>
            <div className="p-4">
              <p className="text-sm font-semibold text-white">
                {SHOP.addressLine1}, {SHOP.addressLine2}
              </p>
              <p className="mt-1 text-[11px] text-white/45">{SHOP.mapNote}</p>
              <ul className="mt-3 space-y-1.5 text-[12px]">
                {SHOP.hours.map((entry) => (
                  <li key={entry.day} className="flex justify-between gap-3 text-white/55">
                    <span>{entry.day}</span>
                    <span className="font-medium text-white/85">{entry.time}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="panel mt-4 p-4">
            <p className="text-[10px] uppercase tracking-[0.18em] text-white/35">Quick answers</p>
            <div className="mt-2 space-y-2 text-[12px] text-white/55">
              <p>• Diagnostics are free — no appointment needed for drop-offs.</p>
              <p>• Booked repairs are prioritised over walk-ins.</p>
              <p>• Trade-ins valued on the spot; credit applied to any purchase.</p>
              <p>• Business and school quotes turned around in 24 hours.</p>
            </div>
          </div>
        </div>

        <div className="lg:sticky lg:top-28 lg:self-start">
          <ContactForm defaultSubject={subject ?? ""} />

          <div className="panel mt-4 p-5">
            <p className="text-sm font-semibold text-white">After hours?</p>
            <p className="mt-1 text-[12px] leading-relaxed text-white/50">
              Use the booking form and pick a drop-off date — we'll have a bench slot waiting when we open.
            </p>
            <div className="mt-3 flex gap-2">
              <Link href="/services/book" className="btn btn-ghost !py-2 !text-[12px]">
                Book a repair
              </Link>
              <Link href="/products" className="btn btn-ghost !py-2 !text-[12px]">
                Browse stock
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
