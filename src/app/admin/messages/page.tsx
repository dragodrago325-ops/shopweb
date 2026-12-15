import { getMessages } from "@/lib/data";
import { formatDateTime } from "@/lib/format";
import { markMessageReadAction } from "@/app/admin/actions";

export const dynamic = "force-dynamic";

export default async function AdminMessagesPage() {
  const messages = await getMessages();

  return (
    <div className="space-y-5">
      <div>
        <p className="text-[11px] uppercase tracking-[0.2em] text-white/35">Enquiries</p>
        <h1 className="mt-1 font-display text-2xl font-semibold text-white">Messages</h1>
        <p className="mt-1 text-xs text-white/45">
          {messages.filter((message) => !message.isRead).length} unread of {messages.length} total
        </p>
      </div>

      {messages.length === 0 ? (
        <div className="panel p-8 text-center text-xs text-white/40">No messages yet.</div>
      ) : (
        <div className="space-y-3">
          {messages.map((message) => (
            <article key={message.id} className={`panel p-5 ${message.isRead ? "opacity-70" : ""}`}>
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="text-[13px] font-semibold text-white">{message.subject || "Website enquiry"}</p>
                    {!message.isRead ? (
                      <span className="rounded-full bg-accent-500/15 px-2 py-0.5 text-[10px] font-semibold text-accent-400">
                        New
                      </span>
                    ) : null}
                  </div>
                  <p className="mt-1 text-[11px] text-white/35">
                    {message.name} · {message.email}
                    {message.phone ? ` · ${message.phone}` : ""} · {formatDateTime(message.createdAt)}
                  </p>
                </div>
                {!message.isRead ? (
                  <form action={markMessageReadAction}>
                    <input type="hidden" name="id" value={message.id} />
                    <button type="submit" className="btn btn-ghost !py-1.5 !text-[11px]">
                      Mark read
                    </button>
                  </form>
                ) : (
                  <span className="text-[10px] uppercase tracking-wide text-white/30">Read</span>
                )}
              </div>
              <p className="mt-3 whitespace-pre-line text-[12px] leading-relaxed text-white/60">{message.message}</p>
              <a
                href={`mailto:${message.email}?subject=Re: ${encodeURIComponent(message.subject || "Your enquiry")}`}
                className="mt-3 inline-block text-[11px] font-semibold text-brand-300 hover:text-white"
              >
                Reply by email →
              </a>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
