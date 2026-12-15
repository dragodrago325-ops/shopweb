import { db } from "@/db";
import { repairRequests } from "@/db/schema";
import { ensureSeeded } from "@/db/seed";
import { generateReference } from "@/lib/format";
import { DEVICE_TYPES, DROP_OFF_OPTIONS } from "@/lib/shop";

export const dynamic = "force-dynamic";

function clean(value: unknown, fallback = ""): string {
  return typeof value === "string" ? value.trim() : fallback;
}

export async function POST(request: Request) {
  try {
    await ensureSeeded();
    const body: Record<string, unknown> = await request.json();

    const name = clean(body.name);
    const email = clean(body.email);
    const phone = clean(body.phone);
    const issue = clean(body.issue);
    const deviceType = clean(body.deviceType, "Laptop");

    if (!name || !email || !phone || !issue) {
      return Response.json({ error: "Name, email, phone and a description are required." }, { status: 400 });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return Response.json({ error: "Please enter a valid email address." }, { status: 400 });
    }

    const dropOff = DROP_OFF_OPTIONS.includes(clean(body.dropOff) as (typeof DROP_OFF_OPTIONS)[number])
      ? clean(body.dropOff)
      : "Drop-off";

    const reference = generateReference("RP");

    await db.insert(repairRequests).values({
      reference,
      name: name.slice(0, 160),
      email: email.slice(0, 200),
      phone: phone.slice(0, 60),
      deviceType: (DEVICE_TYPES as readonly string[]).includes(deviceType) ? deviceType : "Other",
      brandModel: clean(body.brandModel).slice(0, 160),
      serviceSlug: clean(body.serviceSlug, "diagnostics").slice(0, 120),
      issue: issue.slice(0, 2000),
      preferredDate: clean(body.preferredDate).slice(0, 40),
      dropOff,
      status: "Received",
    });

    return Response.json({ reference }, { status: 201 });
  } catch (error) {
    console.error("repair request failed", error);
    return Response.json({ error: "We couldn't save that booking. Please call the shop." }, { status: 500 });
  }
}
