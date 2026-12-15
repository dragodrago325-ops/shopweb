"use client";

import { useState } from "react";

export function ContactForm({ defaultSubject = "" }: { defaultSubject?: string }) {
  const [status, setStatus] = useState<"idle" | "saving" | "done" | "error">("idle");
  const [error, setError] = useState("");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setStatus("saving");
    setError("");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const payload: { error?: string } = await response.json();
      if (!response.ok) throw new Error(payload.error ?? "Message could not be sent");
      setStatus("done");
      form.reset();
    } catch (submissionError) {
      setError(submissionError instanceof Error ? submissionError.message : "Something went wrong");
      setStatus("error");
    }
  }

  if (status === "done") {
    return (
      <div className="panel p-8 text-center">
        <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-accent-500/15 text-2xl">📨</span>
        <h2 className="mt-4 font-display text-xl font-semibold text-white">Message received</h2>
        <p className="mx-auto mt-2 max-w-sm text-sm text-white/55">
          Thanks — a real person from the shop will reply, usually the same working day. If it's urgent, call us and
          we'll pick up.
        </p>
        <button type="button" onClick={() => setStatus("idle")} className="btn btn-ghost mt-5">
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="panel p-6">
      <h2 className="font-display text-xl font-semibold text-white">Send us a message</h2>
      <p className="mt-1 text-xs text-white/45">
        Product questions, quotes, business enquiries — or just tell us what you're trying to do.
      </p>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div>
          <label className="label" htmlFor="name">
            Name *
          </label>
          <input id="name" name="name" required className="field" autoComplete="name" />
        </div>
        <div>
          <label className="label" htmlFor="phone">
            Phone
          </label>
          <input id="phone" name="phone" className="field" autoComplete="tel" />
        </div>
        <div className="sm:col-span-2">
          <label className="label" htmlFor="email">
            Email *
          </label>
          <input id="email" name="email" type="email" required className="field" autoComplete="email" />
        </div>
        <div className="sm:col-span-2">
          <label className="label" htmlFor="subject">
            Subject
          </label>
          <input
            id="subject"
            name="subject"
            defaultValue={defaultSubject}
            className="field"
            placeholder="Quote for a gaming PC"
          />
        </div>
        <div className="sm:col-span-2">
          <label className="label" htmlFor="message">
            Message *
          </label>
          <textarea
            id="message"
            name="message"
            required
            rows={5}
            className="field resize-none"
            placeholder="Tell us about the machine, your budget or the problem you're having."
          />
        </div>
      </div>
      {status === "error" ? (
        <p className="mt-3 rounded-lg border border-rose-400/30 bg-rose-500/10 px-3 py-2 text-xs text-rose-300">
          {error}
        </p>
      ) : null}
      <button type="submit" disabled={status === "saving"} className="btn btn-primary mt-5 w-full !py-3">
        {status === "saving" ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}
