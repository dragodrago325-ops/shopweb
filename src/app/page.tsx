import Link from "next/link";
import { ProductCard } from "@/components/product-card";
import { getCategories, getCategoryCounts, getFeaturedProducts, getServices } from "@/lib/data";
import { formatPrice } from "@/lib/format";
import { SHOP } from "@/lib/shop";
import { BENCH_IMAGE, HERO_IMAGE, WORKSHOP_IMAGE } from "@/db/seed";

export const dynamic = "force-dynamic";

const trustPoints = [
  { icon: "🔍", title: "Free diagnostics", copy: "30-point check, written quote, no obligation." },
  { icon: "🛡️", title: "90-day repair warranty", copy: "Parts and labour covered on every bench job." },
  { icon: "⚡", title: "Same-day tune-ups", copy: "Most clean-ups are done before we close." },
  { icon: "♻️", title: "Trade-ins welcome", copy: "Old laptop becomes credit on a new one." },
];

const process = [
  { step: "01", title: "Tell us what's wrong", copy: "Book online in a minute or just walk in with the machine." },
  { step: "02", title: "Free diagnosis", copy: "We test properly and explain the fault in plain language." },
  { step: "03", title: "Fixed price, signed off", copy: "You approve the quote before a single screw comes out." },
  { step: "04", title: "Repair & warranty", copy: "Collected in 24–48h, backed by 90 days of cover." },
];

const testimonials = [
  {
    quote:
      "My laptop screen died the week before my dissertation deadline. They had it replaced and my files intact the next afternoon. Genuinely the most straightforward repair I've ever paid for.",
    name: "Priya R.",
    detail: "Screen replacement · Dell XPS",
  },
  {
    quote:
      "They talked me out of the expensive graphics card I thought I needed and built a machine that runs my editing work beautifully for less. That's why I keep coming back.",
    name: "Marcus T.",
    detail: "Custom edit workstation",
  },
  {
    quote:
      "We moved our whole clinic over to their support plan. Issues get answered the same morning, and they keep spares of our docking stations. Faultless for two years.",
    name: "Greenfield Clinic",
    detail: "Business IT support",
  },
];

const reasons = [
  {
    icon: "🧑‍🔧",
    title: "Real technicians, not a call centre",
    copy: "Two CompTIA-certified techs on the bench every day. You talk to the person who fixes it.",
  },
  {
    icon: "💬",
    title: "Honest advice first",
    copy: "If a $40 SSD fixes it, that's what we'll quote. We don't upsell you a new machine.",
  },
  {
    icon: "🔩",
    title: "Built and tested in store",
    copy: "Every gaming PC and refurb gets a burn-in test and a clean Windows install.",
  },
  {
    icon: "📦",
    title: "Genuine parts, in stock",
    copy: "Panels, batteries, SSDs and adapters held for the most common models.",
  },
];

export default async function HomePage() {
  const [categories, counts, featured, services] = await Promise.all([
    getCategories(),
    getCategoryCounts(),
    getFeaturedProducts(4),
    getServices(),
  ]);

  const previewServices = services.slice(0, 3);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 grid-lines opacity-40" />
        <div className="absolute -left-40 top-0 h-96 w-96 rounded-full bg-brand-500/20 blur-[120px]" />
        <div className="absolute right-0 top-24 h-80 w-80 rounded-full bg-accent-500/15 blur-[120px]" />
        <div className="container-page relative grid gap-12 py-14 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:py-20">
          <div>
            <span className="eyebrow">
              <span className="h-1.5 w-1.5 rounded-full bg-accent-400" />
              Sales · Service · Upgrades
            </span>
            <h1 className="mt-5 font-display text-[clamp(2.4rem,5.4vw,4rem)] font-semibold leading-[1.03] text-white">
              Computers that <span className="text-gradient">just work</span> — and people who fix them.
            </h1>
            <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-white/60">
              {SHOP.promise} New laptops and desktops you can see running before you buy, certified refurbished
              machines with real warranties, and a repair bench that's been on Circuit Lane for twelve years.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/products" className="btn btn-primary !px-6 !py-3">
                Shop computers & parts
              </Link>
              <Link href="/services/book" className="btn btn-ghost !px-6 !py-3">
                Book a repair
              </Link>
            </div>

            <div className="mt-9 grid max-w-lg grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-4">
              {SHOP.stats.map((stat) => (
                <div key={stat.label}>
                  <p className="font-display text-xl font-semibold text-white">{stat.value}</p>
                  <p className="mt-0.5 text-[11px] leading-tight text-white/45">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="panel overflow-hidden p-2">
              <div className="relative overflow-hidden rounded-2xl">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={HERO_IMAGE}
                  alt="Gaming and work computers set up in the NovaByte showroom"
                  className="h-[300px] w-full object-cover sm:h-[380px]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/20 to-transparent" />
                <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.22em] text-white/55">Now on the showroom floor</p>
                    <p className="mt-1 font-display text-lg font-semibold text-white">QHD gaming builds from $1,799</p>
                  </div>
                  <Link
                    href="/products?category=desktops"
                    className="btn btn-light shrink-0 !px-3 !py-2 !text-xs"
                  >
                    Take a look
                  </Link>
                </div>
              </div>
            </div>

            <div className="panel absolute -bottom-8 -left-3 w-56 p-3.5 sm:-left-8">
              <div className="flex items-center gap-2.5">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-accent-500/15 text-base">🔧</span>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wide text-accent-400">Repair bench</p>
                  <p className="text-xs text-white/60">Walk-in diagnostics free</p>
                </div>
              </div>
              <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/10">
                <div className="h-full w-[78%] rounded-full bg-gradient-to-r from-brand-500 to-accent-500" />
              </div>
              <p className="mt-2 text-[10px] text-white/40">Most jobs finished in 24–48 hours</p>
            </div>
          </div>
        </div>
      </section>

      {/* Trust strip */}
      <section className="border-b border-white/10 bg-white/[0.02]">
        <div className="container-page grid gap-4 py-6 sm:grid-cols-2 lg:grid-cols-4">
          {trustPoints.map((item) => (
            <div key={item.title} className="flex items-start gap-3">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-white/10 bg-white/5 text-base">
                {item.icon}
              </span>
              <div>
                <p className="text-[13px] font-semibold text-white">{item.title}</p>
                <p className="text-[11px] leading-snug text-white/45">{item.copy}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="container-page py-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="eyebrow">Browse the shop</span>
            <h2 className="mt-3 font-display text-3xl font-semibold text-white">What we stock</h2>
            <p className="mt-2 max-w-xl text-sm text-white/55">
              Laptops, desktops, components and desk gear — everything in the catalogue is on the shelf or one day away.
            </p>
          </div>
          <Link href="/products" className="btn btn-ghost !py-2 !text-[13px]">
            View full catalogue →
          </Link>
        </div>

        <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => (
            <Link
              key={category.slug}
              href={`/products?category=${category.slug}`}
              className="panel panel-hover group relative overflow-hidden"
            >
              <div className="relative h-36 overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={category.imageUrl ?? ""}
                  alt={category.name}
                  loading="lazy"
                  className="h-full w-full object-cover opacity-70 transition duration-500 group-hover:scale-105 group-hover:opacity-90"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-900 via-ink-900/40 to-transparent" />
                <span className="absolute left-4 top-4 grid h-8 w-8 place-items-center rounded-lg bg-ink-950/70 text-base backdrop-blur">
                  {category.icon}
                </span>
              </div>
              <div className="relative -mt-8 px-4 pb-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-base font-semibold text-white">{category.name}</h3>
                  <span className="chip">{counts[category.slug] ?? 0} items</span>
                </div>
                <p className="mt-1 text-xs text-white/50">{category.tagline}</p>
                <span className="mt-3 inline-flex items-center gap-1 text-[12px] font-semibold text-brand-300">
                  Shop {category.name.toLowerCase()}
                  <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2.2">
                    <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured products */}
      <section className="border-y border-white/10 bg-white/[0.02] py-16">
        <div className="container-page">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="eyebrow">Staff picks</span>
              <h2 className="mt-3 font-display text-3xl font-semibold text-white">Popular this month</h2>
              <p className="mt-2 max-w-xl text-sm text-white/55">
                The machines and upgrades customers keep asking for. Prices include fitting where it makes sense.
              </p>
            </div>
            <Link href="/products?sort=featured" className="btn btn-ghost !py-2 !text-[13px]">
              All staff picks →
            </Link>
          </div>

          <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Sales vs service */}
      <section className="container-page py-16">
        <div className="grid gap-5 lg:grid-cols-2">
          <div className="panel relative overflow-hidden p-7">
            <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-brand-500/20 blur-3xl" />
            <span className="eyebrow">Buy</span>
            <h3 className="mt-4 font-display text-2xl font-semibold text-white">New & refurbished computers</h3>
            <p className="mt-2 text-sm leading-relaxed text-white/60">
              Every machine is unboxed, updated and tested before it goes on the floor. Certified refurbished stock
              comes with our own 6-month warranty and a fresh licensed Windows install.
            </p>
            <ul className="mt-5 space-y-2.5 text-sm text-white/70">
              {[
                "Laptops from $289, gaming rigs built to your budget",
                "Trade in your old machine for store credit",
                "Free setup, data migration and Office install",
                "Interest-free instalments available in store",
              ].map((line) => (
                <li key={line} className="flex gap-2">
                  <span className="mt-0.5 text-accent-400">✓</span>
                  <span>{line}</span>
                </li>
              ))}
            </ul>
            <Link href="/products" className="btn btn-primary mt-6">
              Browse products
            </Link>
          </div>

          <div className="panel relative overflow-hidden p-0">
            <div className="relative h-44">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={WORKSHOP_IMAGE} alt="Technician repairing a computer at the workbench" className="h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-900 via-ink-900/50 to-transparent" />
              <div className="absolute bottom-4 left-6">
                <span className="eyebrow">Fix</span>
                <h3 className="mt-2 font-display text-2xl font-semibold text-white">Repairs done properly</h3>
              </div>
            </div>
            <div className="p-7 pt-5">
              <p className="text-sm leading-relaxed text-white/60">
                Screens, batteries, keyboards, liquid damage, data recovery, virus clean-ups and upgrades. Free
                diagnosis, fixed quote up front, and 90 days of warranty on the work.
              </p>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {previewServices.map((service) => (
                  <div key={service.slug} className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
                    <p className="text-[13px] font-semibold text-white">{service.name}</p>
                    <p className="mt-1 text-[11px] text-white/45">
                      {service.priceFromCents === 0 ? "Free" : `From ${formatPrice(service.priceFromCents)}`} ·{" "}
                      {service.turnaround}
                    </p>
                  </div>
                ))}
                <div className="rounded-xl border border-dashed border-white/15 p-3">
                  <p className="text-[13px] font-semibold text-brand-300">+ 3 more services</p>
                  <p className="mt-1 text-[11px] text-white/45">Diagnostics, data recovery, business IT</p>
                </div>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link href="/services/book" className="btn btn-primary">
                  Book a repair
                </Link>
                <Link href="/services" className="btn btn-ghost">
                  See all services
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="border-y border-white/10 bg-white/[0.02] py-16">
        <div className="container-page">
          <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
            <div>
              <span className="eyebrow">How the bench works</span>
              <h2 className="mt-3 font-display text-3xl font-semibold text-white">No surprises, no jargon</h2>
              <p className="mt-3 text-sm leading-relaxed text-white/55">
                You'll always know what's wrong, what it costs, and when it's ready. If a repair isn't worth it, we'll
                say so — we'd rather keep you as a customer than sell you a job you don't need.
              </p>
              <div className="mt-6 overflow-hidden rounded-2xl border border-white/10">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={BENCH_IMAGE} alt="Close-up of a technician working on a motherboard" className="h-44 w-full object-cover" />
              </div>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {process.map((item) => (
                <div key={item.step} className="panel p-5">
                  <span className="mono text-brand-400">{item.step}</span>
                  <h3 className="mt-3 font-display text-base font-semibold text-white">{item.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-white/50">{item.copy}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Why us */}
      <section className="container-page py-16">
        <div className="text-center">
          <span className="eyebrow">Why NovaByte</span>
          <h2 className="mt-3 font-display text-3xl font-semibold text-white">A computer shop you can walk into</h2>
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((reason) => (
            <div key={reason.title} className="panel p-5">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-500/12 text-lg">{reason.icon}</span>
              <h3 className="mt-4 font-display text-[15px] font-semibold text-white">{reason.title}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-white/50">{reason.copy}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="border-y border-white/10 bg-white/[0.02] py-16">
        <div className="container-page">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="eyebrow">Real customers</span>
              <h2 className="mt-3 font-display text-3xl font-semibold text-white">4.9/5 from 380+ local reviews</h2>
            </div>
            <div className="text-sm text-amber-300">★★★★★</div>
          </div>
          <div className="mt-7 grid gap-4 lg:grid-cols-3">
            {testimonials.map((item) => (
              <figure key={item.name} className="panel flex flex-col p-6">
                <div className="text-sm text-amber-300">★★★★★</div>
                <blockquote className="mt-3 flex-1 text-sm leading-relaxed text-white/70">“{item.quote}”</blockquote>
                <figcaption className="mt-5 border-t border-white/10 pt-3">
                  <p className="text-[13px] font-semibold text-white">{item.name}</p>
                  <p className="text-[11px] text-white/45">{item.detail}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Visit CTA */}
      <section className="container-page py-16">
        <div className="panel relative overflow-hidden p-8 sm:p-10">
          <div className="absolute inset-0 grid-lines opacity-30" />
          <div className="absolute -right-24 top-0 h-64 w-64 rounded-full bg-accent-500/20 blur-[100px]" />
          <div className="relative grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
            <div>
              <span className="eyebrow">Come in</span>
              <h2 className="mt-3 font-display text-3xl font-semibold leading-tight text-white">
                Bring the machine in. We'll tell you exactly what it needs.
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/60">
                Free diagnostics, no appointment needed for drop-offs, and a coffee while you wait. Or book a slot and
                we'll have the bench ready for you.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link href="/services/book" className="btn btn-primary">
                  Book a repair slot
                </Link>
                <a href={SHOP.phoneHref} className="btn btn-ghost">
                  Call {SHOP.phone}
                </a>
              </div>
            </div>
            <div className="rounded-2xl border border-white/10 bg-ink-950/50 p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/45">Shop hours</p>
              <ul className="mt-3 space-y-2 text-sm">
                {SHOP.hours.map((entry) => (
                  <li key={entry.day} className="flex justify-between gap-3 text-white/65">
                    <span>{entry.day}</span>
                    <span className="font-medium text-white">{entry.time}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-4 border-t border-white/10 pt-4 text-xs leading-relaxed text-white/50">
                {SHOP.addressLine1}
                <br />
                {SHOP.addressLine2}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
