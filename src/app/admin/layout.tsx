import Link from "next/link";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { AdminNav } from "@/components/admin/admin-nav";
import { LoginForm } from "@/components/admin/login-form";
import { logoutAction } from "@/app/admin/actions";
import { adminPassword, DEFAULT_ADMIN_PASSWORD, isAdmin } from "@/lib/auth";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Staff panel",
  robots: { index: false, follow: false },
};

export default async function AdminLayout({ children }: { children: ReactNode }) {
  const authed = await isAdmin();

  if (!authed) {
    return (
      <div className="container-page grid min-h-[calc(100vh-8rem)] place-items-center py-14">
        <div className="w-full max-w-sm">
          <LoginForm hint={adminPassword() === DEFAULT_ADMIN_PASSWORD} />
          <p className="mt-4 text-center text-xs text-white/35">
            Not staff?{" "}
            <Link href="/" className="text-brand-300 hover:text-white">
              Back to the shop
            </Link>
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="container-page py-8">
      <div className="grid gap-6 lg:grid-cols-[210px_1fr] lg:items-start">
        <aside className="panel p-3 lg:sticky lg:top-28">
          <div className="px-2 pb-3 pt-1">
            <p className="font-display text-sm font-semibold text-white">NovaByte Ops</p>
            <p className="text-[10px] uppercase tracking-[0.18em] text-white/35">Staff panel</p>
          </div>
          <AdminNav />
          <div className="mt-3 space-y-1.5 border-t border-white/10 pt-3">
            <Link href="/" className="flex items-center gap-2 rounded-lg px-3 py-2 text-[12px] text-white/50 hover:bg-white/5 hover:text-white">
              ↗ View storefront
            </Link>
            <form action={logoutAction}>
              <button
                type="submit"
                className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-[12px] text-white/50 transition hover:bg-rose-500/10 hover:text-rose-300"
              >
                ⏻ Sign out
              </button>
            </form>
          </div>
        </aside>

        <div className="min-w-0">{children}</div>
      </div>
    </div>
  );
}
