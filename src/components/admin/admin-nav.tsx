"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/admin", label: "Dashboard", icon: "▤" },
  { href: "/admin/products", label: "Products", icon: "▦" },
  { href: "/admin/orders", label: "Orders", icon: "▧" },
  { href: "/admin/repairs", label: "Repairs", icon: "⚒" },
  { href: "/admin/messages", label: "Messages", icon: "✉" },
];

export function AdminNav() {
  const pathname = usePathname();

  return (
    <nav className="flex gap-1 overflow-x-auto lg:flex-col lg:gap-1.5">
      {links.map((link) => {
        const active = link.href === "/admin" ? pathname === "/admin" : pathname.startsWith(link.href);
        return (
          <Link
            key={link.href}
            href={link.href}
            className={`flex shrink-0 items-center gap-2.5 rounded-xl px-3 py-2.5 text-[13px] font-medium transition ${
              active
                ? "bg-brand-500/15 text-white shadow-[inset_0_0_0_1px_rgba(110,168,255,0.25)]"
                : "text-white/55 hover:bg-white/5 hover:text-white"
            }`}
          >
            <span className="text-sm">{link.icon}</span>
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}
