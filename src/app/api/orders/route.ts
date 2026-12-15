import { eq, inArray, sql } from "drizzle-orm";
import { db } from "@/db";
import { orderItems, orders, products } from "@/db/schema";
import { ensureSeeded } from "@/db/seed";
import { generateReference } from "@/lib/format";
import { FULFILLMENT_OPTIONS } from "@/lib/shop";

export const dynamic = "force-dynamic";

type IncomingItem = { id: number; quantity: number };

function clean(value: unknown, fallback = ""): string {
  return typeof value === "string" ? value.trim() : fallback;
}

export async function POST(request: Request) {
  try {
    await ensureSeeded();
    const body: Record<string, unknown> = await request.json();

    const customerName = clean(body.customerName);
    const email = clean(body.email);
    const phone = clean(body.phone);
    const notes = clean(body.notes);
    const fulfillment = (FULFILLMENT_OPTIONS as readonly string[]).includes(clean(body.fulfillment))
      ? clean(body.fulfillment)
      : "Pickup";
    const address = clean(body.address);

    if (!customerName || !email || !phone) {
      return Response.json({ error: "Name, email and phone are required." }, { status: 400 });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return Response.json({ error: "Please enter a valid email address." }, { status: 400 });
    }
    if (fulfillment !== "Pickup" && !address) {
      return Response.json({ error: "Please add a delivery address." }, { status: 400 });
    }

    const rawItems: unknown = body.items;
    if (!Array.isArray(rawItems) || rawItems.length === 0) {
      return Response.json({ error: "Your cart is empty." }, { status: 400 });
    }

    const requested: IncomingItem[] = rawItems
      .map((item) => {
        const record = item as Record<string, unknown>;
        return { id: Number(record.id), quantity: Math.min(Math.max(Number(record.quantity) || 1, 1), 20) };
      })
      .filter((item) => Number.isInteger(item.id) && item.id > 0);

    if (requested.length === 0) {
      return Response.json({ error: "Your cart is empty." }, { status: 400 });
    }

    const catalog = await db
      .select()
      .from(products)
      .where(inArray(products.id, requested.map((item) => item.id)));

    const resolved = requested.flatMap((item) => {
      const product = catalog.find((entry) => entry.id === item.id);
      if (!product || !product.isActive || product.stock < 1) return [];
      return [{ product, quantity: Math.min(item.quantity, product.stock) }];
    });

    if (resolved.length === 0) {
      return Response.json(
        { error: "Those items are no longer available. Please refresh your cart." },
        { status: 409 },
      );
    }

    const itemsTotal = resolved.reduce((total, line) => total + line.product.priceCents * line.quantity, 0);
    const fulfillmentFee = fulfillment === "Local delivery" ? 900 : fulfillment === "Shipping" ? 1400 : 0;
    const totalCents = itemsTotal + fulfillmentFee;
    const orderNumber = generateReference("NV");

    const created = await db.transaction(async (tx) => {
      const [order] = await tx
        .insert(orders)
        .values({
          orderNumber,
          customerName: customerName.slice(0, 160),
          email: email.slice(0, 200),
          phone: phone.slice(0, 60),
          fulfillment,
          address: address ? address.slice(0, 500) : null,
          notes: notes ? notes.slice(0, 2000) : null,
          totalCents,
          status: "Pending",
        })
        .returning({ id: orders.id, orderNumber: orders.orderNumber });

      await tx.insert(orderItems).values(
        resolved.map((line) => ({
          orderId: order.id,
          productId: line.product.id,
          name: line.product.name,
          unitPriceCents: line.product.priceCents,
          quantity: line.quantity,
        })),
      );

      for (const line of resolved) {
        await tx
          .update(products)
          .set({ stock: sql`greatest(${products.stock} - ${line.quantity}, 0)` })
          .where(eq(products.id, line.product.id));
      }

      return order;
    });

    return Response.json({ orderNumber: created.orderNumber }, { status: 201 });
  } catch (error) {
    console.error("order creation failed", error);
    return Response.json({ error: "We couldn't place that order. Please call the shop." }, { status: 500 });
  }
}
