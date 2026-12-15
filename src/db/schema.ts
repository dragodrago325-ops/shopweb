import {
  boolean,
  integer,
  jsonb,
  pgTable,
  serial,
  text,
  timestamp,
  varchar,
} from "drizzle-orm/pg-core";

export type ProductSpec = { label: string; value: string };
export type ServiceFeature = string;

export const categories = pgTable("categories", {
  id: serial("id").primaryKey(),
  slug: varchar("slug", { length: 80 }).notNull().unique(),
  name: varchar("name", { length: 120 }).notNull(),
  tagline: text("tagline"),
  icon: varchar("icon", { length: 16 }),
  imageUrl: text("image_url"),
  sortOrder: integer("sort_order").notNull().default(0),
});

export const products = pgTable("products", {
  id: serial("id").primaryKey(),
  slug: varchar("slug", { length: 160 }).notNull().unique(),
  name: varchar("name", { length: 200 }).notNull(),
  brand: varchar("brand", { length: 80 }).notNull(),
  categorySlug: varchar("category_slug", { length: 80 }).notNull(),
  priceCents: integer("price_cents").notNull(),
  compareAtCents: integer("compare_at_cents"),
  stock: integer("stock").notNull().default(0),
  condition: varchar("condition", { length: 40 }).notNull().default("New"),
  badge: varchar("badge", { length: 40 }),
  shortDescription: text("short_description").notNull().default(""),
  description: text("description").notNull().default(""),
  specs: jsonb("specs").$type<ProductSpec[]>().notNull().default([]),
  highlights: jsonb("highlights").$type<string[]>().notNull().default([]),
  imageUrl: text("image_url").notNull().default(""),
  featured: boolean("featured").notNull().default(false),
  rating: integer("rating").notNull().default(48),
  isActive: boolean("is_active").notNull().default(true),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const services = pgTable("services", {
  id: serial("id").primaryKey(),
  slug: varchar("slug", { length: 120 }).notNull().unique(),
  name: varchar("name", { length: 160 }).notNull(),
  tagline: text("tagline").notNull().default(""),
  description: text("description").notNull().default(""),
  priceFromCents: integer("price_from_cents").notNull().default(0),
  turnaround: varchar("turnaround", { length: 80 }).notNull().default("Same day"),
  icon: varchar("icon", { length: 16 }).notNull().default("\u{1F6E0}\u{FE0F}"),
  features: jsonb("features").$type<ServiceFeature[]>().notNull().default([]),
  popular: boolean("popular").notNull().default(false),
  sortOrder: integer("sort_order").notNull().default(0),
});

export const orders = pgTable("orders", {
  id: serial("id").primaryKey(),
  orderNumber: varchar("order_number", { length: 40 }).notNull().unique(),
  customerName: varchar("customer_name", { length: 160 }).notNull(),
  email: varchar("email", { length: 200 }).notNull(),
  phone: varchar("phone", { length: 60 }).notNull(),
  fulfillment: varchar("fulfillment", { length: 40 }).notNull().default("Pickup"),
  address: text("address"),
  notes: text("notes"),
  totalCents: integer("total_cents").notNull(),
  status: varchar("status", { length: 40 }).notNull().default("Pending"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const orderItems = pgTable("order_items", {
  id: serial("id").primaryKey(),
  orderId: integer("order_id")
    .notNull()
    .references(() => orders.id, { onDelete: "cascade" }),
  productId: integer("product_id"),
  name: varchar("name", { length: 200 }).notNull(),
  unitPriceCents: integer("unit_price_cents").notNull(),
  quantity: integer("quantity").notNull().default(1),
});

export const repairRequests = pgTable("repair_requests", {
  id: serial("id").primaryKey(),
  reference: varchar("reference", { length: 40 }).notNull().unique(),
  name: varchar("name", { length: 160 }).notNull(),
  email: varchar("email", { length: 200 }).notNull(),
  phone: varchar("phone", { length: 60 }).notNull(),
  deviceType: varchar("device_type", { length: 80 }).notNull(),
  brandModel: varchar("brand_model", { length: 160 }).notNull().default(""),
  serviceSlug: varchar("service_slug", { length: 120 }).notNull().default("diagnostics"),
  issue: text("issue").notNull().default(""),
  preferredDate: varchar("preferred_date", { length: 40 }).notNull().default(""),
  dropOff: varchar("drop_off", { length: 40 }).notNull().default("Drop-off"),
  status: varchar("status", { length: 40 }).notNull().default("Received"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const messages = pgTable("messages", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 160 }).notNull(),
  email: varchar("email", { length: 200 }).notNull(),
  phone: varchar("phone", { length: 60 }).notNull().default(""),
  subject: varchar("subject", { length: 200 }).notNull().default(""),
  message: text("message").notNull(),
  isRead: boolean("is_read").notNull().default(false),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export type Product = typeof products.$inferSelect;
export type Category = typeof categories.$inferSelect;
export type Service = typeof services.$inferSelect;
export type Order = typeof orders.$inferSelect;
export type OrderItem = typeof orderItems.$inferSelect;
export type RepairRequest = typeof repairRequests.$inferSelect;
export type Message = typeof messages.$inferSelect;
