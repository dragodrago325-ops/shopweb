"use client";

import Link from "next/link";
import { useState } from "react";
import { DEVICE_TYPES, DROP_OFF_OPTIONS, SHOP } from "@/lib/shop";

type ServiceOption = { slug: string; name: string; priceFromCents: number };

export function RepairForm({
  services,
  defaultService,
}: {
  services: ServiceOption[];
  defaultService?: string;
}) {
  const [status, setStatus] = useState<"idle" | "saving" | "done" | "error">("idle");
  const [reference, setReference] = useState("");
  const [error, setError] = useState("");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setStatus("saving");
    setError("");
    try {
      const response = await fetch("/api/repair-requests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const payload: { reference?: string; error?: string } = await response.json();
      if (!response.ok) throw new Error(payload.error ?? "Could not submit the booking");
      setReference(payload.reference ?? "");
      setStatus("done");
      form.reset();
    } catch (submissionError) {
      setError(submissionError instanceof Error ? submissionError.message : "Something went wrong");
      setStatus("error");
    }
  }

  if (status === "done") {
    return (
      <div className="panel p-7 text-center">
        <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-accent-500/15 text-2xl">✅</span>
        <h2 className="mt-4 font-display text-2xl font-semibold text-white">Bench slot requested</h2>
        <p className="mx-auto mt-2 max-w-md text-sm text-white/55">
          We've logged your repair. Keep this reference — our technician will call you to confirm a drop-off time,
          usually within one business hour.
        </p>
        <p className="mono mt-5 inline-block rounded-xl border border-white/12 bg-ink-950/60 px-4 py-2 text-base font-semibold text-accent-400">
          {reference}
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <Link href={`/track?ref=${reference}`} className="btn btn-primary">
            Track this repair
          </Link>
          <button type="button" onClick={() => setStatus("idle")} className="btn btn-ghost">
            Book another machine
          </button>
          <Link href="/services" className="btn btn-ghost">
            Back to services
          </Link>
        </div>
        <p className="mt-4 text-[11px] text-white/35">
          Need it sooner? Call {SHOP.phone} and we'll try to fit you in today.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="panel p-6">
      <h2 className="font-display text-xl font-semibold text-white">Book a free diagnosis</h2>
      <p className="mt-1 text-xs text-white/45">
        Takes about a minute. No payment now — we agree a fixed price before any work starts.
      </p>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div>
          <label className="label" htmlFor="name">
            Your name *
          </label>
          <input id="name" name="name" required className="field" placeholder="Alex Morgan" autoComplete="name" />
        </div>
        <div>
          <label className="label" htmlFor="phone">
            Phone *
          </label>
          <input
            id="phone"
            name="phone"
            required
            className="field"
            placeholder="(555) 000-0000"
            autoComplete="tel"
          />
        </div>
        <div className="sm:col-span-2">
          <label className="label" htmlFor="email">
            Email *
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            className="field"
            placeholder="you@example.com"
            autoComplete="email"
          />
        </div>
        <div>
          <label className="label" htmlFor="deviceType">
            Device type *
          </label>
          <select id="deviceType" name="deviceType" required className="field" defaultValue="Laptop">
            {DEVICE_TYPES.map((type) => (
              <option key={type} value={type} className="bg-ink-900">
                {type}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="label" htmlFor="brandModel">
            Brand & model
          </label>
          <input id="brandModel" name="brandModel" className="field" placeholder="Dell XPS 13 9310" />
        </div>
        <div className="sm:col-span-2">
          <label className="label" htmlFor="serviceSlug">
            Service needed
          </label>
          <select id="serviceSlug" name="serviceSlug" className="field" defaultValue={defaultService ?? "diagnostics"}>
            {services.map((service) => (
              <option key={service.slug} value={service.slug} className="bg-ink-900">
                {service.name}
              </option>
            ))}
          </select>
        </div>
        <div className="sm:col-span-2">
          <label className="label" htmlFor="issue">
            What's happening? *
          </label>
          <textarea
            id="issue"
            name="issue"
            required
            rows={4}
            className="field resize-none"
            placeholder="Describe the fault, when it started, and anything you've already tried."
          />
        </div>
        <div>
          <label className="label" htmlFor="preferredDate">
            Preferred drop-off
          </label>
          <input id="preferredDate" name="preferredDate" type="date" className="field" />
        </div>
        <div>
          <label className="label" htmlFor="dropOff">
            How will we get it?
          </label>
          <select id="dropOff" name="dropOff" className="field" defaultValue="Drop-off">
            {DROP_OFF_OPTIONS.map((option) => (
              <option key={option} value={option} className="bg-ink-900">
                {option}
              </option>
            ))}
          </select>
        </div>
      </div>

      {status === "error" ? (
        <p className="mt-4 rounded-lg border border-rose-400/30 bg-rose-500/10 px-3 py-2 text-xs text-rose-300">
          {error}
        </p>
      ) : null}

      <button type="submit" disabled={status === "saving"} className="btn btn-primary mt-5 w-full !py-3">
        {status === "saving" ? "Sending…" : "Request bench slot"}
      </button>
      <p className="mt-3 text-center text-[11px] text-white/35">
        By submitting you agree to be contacted about this repair. We never share your details.
      </p>
    </form>
  );
}
