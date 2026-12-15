"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { messages, orders, products, repairRequests } from "@/db/schema";
import { adminPassword, ADMIN_COOKIE, isAdmin } from "@/lib/auth";
import { slugify } from "@/lib/format";
import { ORDER_STATUSES, REPAIR_STATUSES } from "@/lib/shop";

async function requireAdmin() {
  if (!(await isAdmin())) redirect("/admin");
}

export async function loginAction(
  _prev: { error?: string },
  formData: FormData,
): Promise<{ error?: string }> {
  const password = String(formData.get("password") ?? "");
  if (password !== adminPassword()) {
    return { error: "That password doesn't match. Try again." };
  }
  const store = await cookies();
  store.set(ADMIN_COOKIE, "1", {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 12,
  });
  redirect("/admin");
}

export async function logoutAction() {
  const store = await cookies();
  store.delete(ADMIN_COOKIE);
  redirect("/admin");
}

function dollarsToCents(value: FormDataEntryValue | null): number {
  const amount = Number(String(value ?? "0").replace(/[^0-9.]/g, ""));
  return Number.isFinite(amount) ? Math.round(amount * 100) : 0;
}

function parseLines(value: FormDataEntryValue | null): string[] {
  return String(value ?? "")
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
}

function parseSpecs(value: FormDataEntryValue | null) {
  return parseLines(value).map((line) => {
    const [label, ...rest] = line.split(":");
    return { label: label.trim(), value: rest.join(":").trim() };
  });
}

async function uniqueSlug(base: string, currentId: number): Promise<string> {
  const root = slugify(base) || `product-${Date.now()}`;
  let candidate = root;
  let counter = 2;
  for (;;) {
    const existing = await db.select({ id: products.id }).from(products).where(eq(products.slug, candidate)).limit(1);
    if (!existing[0] || existing[0].id === currentId) return candidate;
    candidate = `${root}-${counter++}`;
  }
}

export async function saveProductAction(formData: FormData) {
  await requireAdmin();

  const id = Number(formData.get("id") ?? 0);
  const name = String(formData.get("name") ?? "").trim();
  if (!name) redirect(`/admin/products${id ? `/${id}` : "/new"}?error=name`);

  const categorySlug = String(formData.get("categorySlug") ?? "laptops");
  const slug = await uniqueSlug(String(formData.get("slug") ?? name), id);

  const values = {
    slug,
    name,
    brand: String(formData.get("brand") ?? "NovaByte").trim() || "NovaByte",
    categorySlug,
    priceCents: dollarsToCents(formData.get("price")),
    compareAtCents: formData.get("compareAt") ? dollarsToCents(formData.get("compareAt")) : null,
    stock: Math.max(0, Number(formData.get("stock") ?? 0) || 0),
    condition: String(formData.get("condition") ?? "New"),
    badge: String(formData.get("badge") ?? "").trim() || null,
    shortDescription: String(formData.get("shortDescription") ?? "").trim(),
    description: String(formData.get("description") ?? "").trim(),
    specs: parseSpecs(formData.get("specs")),
    highlights: parseLines(formData.get("highlights")),
    imageUrl:
      String(formData.get("imageUrl") ?? "").trim() ||
      "https://images.pexels.com/photos/30469973/pexels-photo-30469973.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=760&w=1100",
    featured: formData.get("featured") === "on",
    isActive: formData.get("isActive") === "on",
    rating: Math.min(50, Math.max(0, Number(formData.get("rating") ?? 48) || 48)),
  };

  if (id) {
    await db.update(products).set(values).where(eq(products.id, id));
  } else {
    await db.insert(products).values(values);
  }

  revalidatePath("/admin/products");
  revalidatePath("/products");
  revalidatePath(`/products/${values.slug}`);
  revalidatePath("/");
  redirect("/admin/products?saved=1");
}

export async function deleteProductAction(formData: FormData) {
  await requireAdmin();
  const id = Number(formData.get("id") ?? 0);
  if (id) await db.delete(products).where(eq(products.id, id));
  revalidatePath("/admin/products");
  revalidatePath("/products");
  revalidatePath("/");
  redirect("/admin/products?deleted=1");
}

export async function toggleProductActiveAction(formData: FormData) {
  await requireAdmin();
  const id = Number(formData.get("id") ?? 0);
  const next = formData.get("next") === "true";
  if (id) await db.update(products).set({ isActive: next }).where(eq(products.id, id));
  revalidatePath("/admin/products");
  revalidatePath("/products");
  redirect("/admin/products");
}

export async function updateOrderStatusAction(formData: FormData) {
  await requireAdmin();
  const id = Number(formData.get("id") ?? 0);
  const status = String(formData.get("status") ?? "Pending");
  if (id && (ORDER_STATUSES as readonly string[]).includes(status)) {
    await db.update(orders).set({ status }).where(eq(orders.id, id));
  }
  revalidatePath("/admin/orders");
  revalidatePath("/admin");
  redirect("/admin/orders?saved=1");
}

export async function updateRepairStatusAction(formData: FormData) {
  await requireAdmin();
  const id = Number(formData.get("id") ?? 0);
  const status = String(formData.get("status") ?? "Received");
  if (id && (REPAIR_STATUSES as readonly string[]).includes(status)) {
    await db.update(repairRequests).set({ status }).where(eq(repairRequests.id, id));
  }
  revalidatePath("/admin/repairs");
  revalidatePath("/admin");
  redirect("/admin/repairs?saved=1");
}

export async function markMessageReadAction(formData: FormData) {
  await requireAdmin();
  const id = Number(formData.get("id") ?? 0);
  if (id) await db.update(messages).set({ isRead: true }).where(eq(messages.id, id));
  revalidatePath("/admin/messages");
  revalidatePath("/admin");
  redirect("/admin/messages");
}
