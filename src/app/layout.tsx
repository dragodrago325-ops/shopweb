import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { CartProvider } from "@/components/cart-provider";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { SHOP } from "@/lib/shop";

export const metadata: Metadata = {
  title: {
    default: `${SHOP.name} — Computer Sales & Service`,
    template: `%s · ${SHOP.name}`,
  },
  description:
    "NovaByte Computers sells new and certified refurbished laptops, desktops and parts, and repairs what you already own. Free diagnostics, honest quotes, same-day tune-ups.",
  keywords: [
    "computer shop",
    "laptop repair",
    "gaming PC",
    "custom PC build",
    "computer service",
    "refurbished laptops",
  ],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Sora:wght@500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen antialiased">
        <CartProvider>
          <SiteHeader />
          <main>{children}</main>
          <SiteFooter />
        </CartProvider>
      </body>
    </html>
  );
}
