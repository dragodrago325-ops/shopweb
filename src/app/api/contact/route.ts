import { db } from "@/db";
import { messages } from "@/db/schema";
import { ensureSeeded } from "@/db/seed";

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
    const message = clean(body.message);

    if (!name || !email || !message) {
      return Response.json({ error: "Name, email and a message are required." }, { status: 400 });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return Response.json({ error: "Please enter a valid email address." }, { status: 400 });
    }

    await db.insert(messages).values({
      name: name.slice(0, 160),
      email: email.slice(0, 200),
      phone: clean(body.phone).slice(0, 60),
      subject: clean(body.subject, "Website enquiry").slice(0, 200),
      message: message.slice(0, 4000),
    });

    return Response.json({ ok: true }, { status: 201 });
  } catch (error) {
    console.error("contact message failed", error);
    return Response.json({ error: "Message could not be sent. Please email us directly." }, { status: 500 });
  }
}
