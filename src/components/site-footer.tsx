import Link from "next/link";
import { SHOP } from "@/lib/shop";

const serviceLinks = [
  { href: "/services#laptop-screen-replacement", label: "Screen replacement" },
  { href: "/services#virus-removal-tune-up", label: "Virus removal & tune-up" },
  { href: "/services#custom-pc-build", label: "Custom PC builds" },
  { href: "/services#data-recovery", label: "Data recovery" },
  { href: "/services#business-it-support", label: "Business IT support" },
  { href: "/track", label: "Track a repair" },
];

const shopLinks = [
  { href: "/products", label: "All products" },
  { href: "/products?category=laptops", label: "Laptops" },
  { href: "/products?category=desktops", label: "Desktop PCs" },
  { href: "/products?category=components", label: "Components" },
  { href: "/products?category=peripherals", label: "Peripherals" },
];

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-white/10 bg-ink-950/70">
      <div className="container-page py-14">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-brand-500 to-accent-500">
                <svg viewBox="0 0 24 24" className="h-5 w-5 text-white" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <rect x="6" y="6" width="12" height="12" rx="2.5" />
                  <path d="M9 3v3M15 3v3M9 18v3M15 18v3M3 9h3M3 15h3M18 9h3M18 15h3" strokeLinecap="round" />
                </svg>
              </span>
              <div>
                <p className="font-display text-base font-semibold text-white">
                  Novabyte<span className="text-brand-400">.</span>
                </p>
                <p className="text-[10px] uppercase tracking-[0.22em] text-white/40">Computers · Sales & Service</p>
              </div>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/55">{SHOP.promise}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              <a href={SHOP.phoneHref} className="chip hover:border-brand-400/60 hover:text-white">
                📞 {SHOP.phone}
              </a>
              <a href={SHOP.emailHref} className="chip hover:border-brand-400/60 hover:text-white">
                ✉️ Email us
              </a>
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/45">Shop</p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {shopLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-white/65 transition hover:text-brand-300">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/45">Services</p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {serviceLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-white/65 transition hover:text-brand-300">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/45">Visit the shop</p>
            <address className="mt-4 space-y-1 text-sm not-italic leading-relaxed text-white/65">
              <p>{SHOP.addressLine1}</p>
              <p>{SHOP.addressLine2}</p>
            </address>
            <ul className="mt-4 space-y-1.5 text-xs text-white/55">
              {SHOP.hours.map((entry) => (
                <li key={entry.day} className="flex justify-between gap-3">
                  <span>{entry.day}</span>
                  <span className="text-white/75">{entry.time}</span>
                </li>
              ))}
            </ul>
            <Link href="/contact" className="btn btn-ghost mt-5 w-full !py-2 !text-[13px]">
              Get directions
            </Link>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-6 text-xs text-white/40 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {SHOP.name}. All prices in USD, taxes included.</p>
          <div className="flex items-center gap-4">
            <span>Visa · Mastercard · Amex · Cash · Bank transfer</span>
            <Link href="/admin" className="text-white/35 transition hover:text-brand-300">
              Staff login
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
