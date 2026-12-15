import { and, asc, count, desc, eq, gte, ilike, inArray, lte, ne, or, sql, sum } from "drizzle-orm";
import { db } from "@/db";
import {
  categories,
  messages,
  orderItems,
  orders,
  products,
  repairRequests,
  services,
  type Category,
  type Product,
  type Service,
} from "@/db/schema";
import { ensureSeeded } from "@/db/seed";

export type SortKey = "featured" | "price-asc" | "price-desc" | "newest" | "name";

export type ProductFilters = {
  q?: string;
  category?: string;
  sort?: SortKey;
  condition?: string;
  brand?: string;
  minPriceCents?: number;
  maxPriceCents?: number;
  inStock?: boolean;
};

function orderBy(sort: SortKey | undefined) {
  switch (sort) {
    case "price-asc":
      return asc(products.priceCents);
    case "price-desc":
      return desc(products.priceCents);
    case "newest":
      return desc(products.createdAt);
    case "name":
      return asc(products.name);
    default:
      return desc(products.featured);
  }
}

export async function getCategories(): Promise<Category[]> {
  await ensureSeeded();
  return db.select().from(categories).orderBy(asc(categories.sortOrder));
}

export async function getCategoryCounts(): Promise<Record<string, number>> {
  await ensureSeeded();
  const rows = await db
    .select({ categorySlug: products.categorySlug, total: count() })
    .from(products)
    .where(eq(products.isActive, true))
    .groupBy(products.categorySlug);
  return Object.fromEntries(rows.map((row) => [row.categorySlug, Number(row.total)]));
}

export async function listProducts(filters: ProductFilters = {}): Promise<Product[]> {
  await ensureSeeded();
  const conditions = [eq(products.isActive, true)];

  if (filters.q) {
    const term = `%${filters.q.trim()}%`;
    conditions.push(
      or(
        ilike(products.name, term),
        ilike(products.brand, term),
        ilike(products.shortDescription, term),
        ilike(products.categorySlug, term),
      )!,
    );
  }
  if (filters.category) conditions.push(eq(products.categorySlug, filters.category));
  if (filters.condition) conditions.push(eq(products.condition, filters.condition));
  if (filters.brand) conditions.push(eq(products.brand, filters.brand));
  if (filters.minPriceCents) conditions.push(gte(products.priceCents, filters.minPriceCents));
  if (filters.maxPriceCents) conditions.push(lte(products.priceCents, filters.maxPriceCents));
  if (filters.inStock) conditions.push(gte(products.stock, 1));

  return db
    .select()
    .from(products)
    .where(and(...conditions))
    .orderBy(orderBy(filters.sort), desc(products.rating));
}

export async function getFeaturedProducts(limit = 4): Promise<Product[]> {
  await ensureSeeded();
  return db
    .select()
    .from(products)
    .where(and(eq(products.isActive, true), eq(products.featured, true)))
    .orderBy(desc(products.rating))
    .limit(limit);
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  await ensureSeeded();
  const rows = await db.select().from(products).where(eq(products.slug, slug)).limit(1);
  return rows[0] ?? null;
}

export async function getProductById(id: number): Promise<Product | null> {
  await ensureSeeded();
  const rows = await db.select().from(products).where(eq(products.id, id)).limit(1);
  return rows[0] ?? null;
}

export async function getRelatedProducts(product: Product, limit = 3): Promise<Product[]> {
  return db
    .select()
    .from(products)
    .where(
      and(
        eq(products.isActive, true),
        eq(products.categorySlug, product.categorySlug),
        ne(products.id, product.id),
      ),
    )
    .orderBy(desc(products.featured))
    .limit(limit);
}

export async function getBrands(): Promise<string[]> {
  await ensureSeeded();
  const rows = await db
    .selectDistinct({ brand: products.brand })
    .from(products)
    .where(eq(products.isActive, true))
    .orderBy(asc(products.brand));
  return rows.map((row) => row.brand);
}

export async function getServices(): Promise<Service[]> {
  await ensureSeeded();
  return db.select().from(services).orderBy(asc(services.sortOrder));
}

export async function getServiceBySlug(slug: string): Promise<Service | null> {
  await ensureSeeded();
  const rows = await db.select().from(services).where(eq(services.slug, slug)).limit(1);
  return rows[0] ?? null;
}

export async function getProductsByIds(ids: number[]): Promise<Product[]> {
  if (ids.length === 0) return [];
  await ensureSeeded();
  return db.select().from(products).where(inArray(products.id, ids));
}

export async function getOrderByNumber(orderNumber: string) {
  await ensureSeeded();
  const rows = await db.select().from(orders).where(eq(orders.orderNumber, orderNumber)).limit(1);
  const order = rows[0];
  if (!order) return null;
  const items = await db.select().from(orderItems).where(eq(orderItems.orderId, order.id));
  return { order, items };
}

export async function getAdminProducts(): Promise<Product[]> {
  await ensureSeeded();
  return db.select().from(products).orderBy(desc(products.createdAt), desc(products.id));
}

export async function getAdminOrders() {
  await ensureSeeded();
  const rows = await db.select().from(orders).orderBy(desc(orders.createdAt)).limit(60);
  const ids = rows.map((row) => row.id);
  const items = ids.length
    ? await db.select().from(orderItems).where(inArray(orderItems.orderId, ids))
    : [];
  return rows.map((order) => ({
    ...order,
    items: items.filter((item) => item.orderId === order.id),
  }));
}

export async function getRepairRequests() {
  await ensureSeeded();
  return db.select().from(repairRequests).orderBy(desc(repairRequests.createdAt)).limit(80);
}

export async function getRepairByReference(reference: string) {
  await ensureSeeded();
  const rows = await db
    .select()
    .from(repairRequests)
    .where(eq(repairRequests.reference, reference.trim().toUpperCase()))
    .limit(1);
  return rows[0] ?? null;
}

export async function getMessages() {
  await ensureSeeded();
  return db.select().from(messages).orderBy(desc(messages.createdAt)).limit(80);
}

export async function getAdminStats() {
  await ensureSeeded();
  const [productRow] = await db
    .select({
      totalProducts: count(),
      totalStock: sql<number>`coalesce(sum(${products.stock}), 0)`,
    })
    .from(products);

  const [orderRow] = await db
    .select({ totalOrders: count(), revenue: sum(orders.totalCents) })
    .from(orders)
    .where(ne(orders.status, "Cancelled"));

  const [repairRow] = await db
    .select({ totalRepairs: count() })
    .from(repairRequests)
    .where(ne(repairRequests.status, "Collected"));

  const [messageRow] = await db
    .select({ unread: count() })
    .from(messages)
    .where(eq(messages.isRead, false));

  const lowStock = await db
    .select({ id: products.id, name: products.name, stock: products.stock, slug: products.slug })
    .from(products)
    .where(and(eq(products.isActive, true), lte(products.stock, 6)))
    .orderBy(asc(products.stock))
    .limit(6);

  return {
    totalProducts: Number(productRow?.totalProducts ?? 0),
    totalStock: Number(productRow?.totalStock ?? 0),
    totalOrders: Number(orderRow?.totalOrders ?? 0),
    revenueCents: Number(orderRow?.revenue ?? 0),
    activeRepairs: Number(repairRow?.totalRepairs ?? 0),
    unreadMessages: Number(messageRow?.unread ?? 0),
    lowStock,
  };
}
