import Image from "next/image";
import Link from "next/link";
import { Badge } from "@astryxdesign/core/Badge";
import { countdown, dateParts, fmtTime, rsvpOpen, type SiteEvent } from "@/lib/events";

/**
 * One event in a list. Upcoming cards carry a countdown, RSVP state and, when the event has a capacity and a
 * public guest list, how many seats are left (`seatsTaken` comes from the page, which reads the sheet).
 */
export default function EventCard({
  event, past = false, seatsTaken,
}: { event: SiteEvent; past?: boolean; seatsTaken?: number | null }) {
  const { day, month, year, weekday } = dateParts(event.start);
  const open = rsvpOpen(event);
  const soon = past ? null : countdown(event.start);
  const cap = event.rsvp.capacity;
  const left = !past && cap && typeof seatsTaken === "number" ? Math.max(0, cap - seatsTaken) : null;
  const cta = past
    ? (event.recapUrl ? "View recap" : event.gallery?.length ? "Photos & details" : "Details")
    : open ? (event.fee?.toLowerCase() === "free" ? "Details & free RSVP" : "Details & RSVP")
    : event.externalUrl ? "Details & event site" : "Details";

  return (
    <Link
      href={`/events/${event.slug}`}
      className={`group relative flex flex-col sm:flex-row gap-6 sm:gap-8 rounded-2xl border p-6 sm:p-8 transition-all duration-300 hover:-translate-y-1 focus-visible:-translate-y-1 ${
        past
          ? "border-white/10 bg-white/[0.02] hover:border-white/30 hover:bg-white/[0.04]"
          : "border-catalyst-blue/40 bg-catalyst-navy-l hover:border-blueprint-cyan hover:shadow-[0_18px_50px_-20px_rgba(14,165,233,0.45)]"
      }`}
    >
      {/* Accent rail on upcoming events */}
      {!past && <span aria-hidden="true" className="absolute left-0 top-6 bottom-6 w-1 rounded-r-full bg-blueprint-cyan" />}

      <div className="flex gap-6 sm:gap-8 min-w-0 flex-1">
        {/* Date block */}
        <div className="shrink-0 w-20 sm:w-24 text-center border-r border-white/10 pr-6 sm:pr-8">
          <div className={`text-[11px] font-semibold tracking-[0.25em] mb-1 ${past ? "text-white/55" : "text-white/70"}`}>{weekday}</div>
          <div className={`font-display font-extrabold text-5xl sm:text-6xl leading-none ${past ? "text-white/50" : "text-white"}`}>
            {day}
          </div>
          <div className={`font-display font-bold text-lg tracking-[0.2em] mt-1 ${past ? "text-white/55" : "text-blueprint-cyan"}`}>
            {month}
          </div>
          <div className="text-xs text-white/55 mt-1">{year}</div>
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2 mb-3">
            {past ? <Badge variant="neutral" label="Past event" /> : soon && <Badge variant="cyan" label={soon} />}
            {open && <Badge variant="success" label="RSVP open" />}
            {left !== null && (left === 0
              ? <Badge variant="error" label="Fully booked" />
              : <Badge variant={left <= 5 ? "warning" : "neutral"} label={`${left} ${left === 1 ? "seat" : "seats"} left`} />)}
            {event.fee && <Badge variant="neutral" label={event.fee} />}
            {event.promoCode && !past && (
              <Badge variant="blue" label={`Code: ${event.promoCode}${event.promoNote ? ` · ${event.promoNote.replace(" your pass", "")}` : ""}`} />
            )}
            {event.placeholder && <Badge variant="yellow" label="Sample" />}
          </div>

          <h3 className={`font-display font-extrabold uppercase tracking-tight leading-[1.05] text-2xl sm:text-3xl transition-colors ${
            past ? "text-white/80 group-hover:text-white" : "text-white group-hover:text-blueprint-cyan"
          }`}>
            {event.title}
          </h3>
          <p className="mt-3 text-white/65 text-[15px] leading-relaxed max-w-xl">{event.tagline}</p>

          <dl className="mt-4 grid gap-1 text-sm">
            <div className="flex gap-2"><dt className="text-white/55 w-12 shrink-0">When</dt>
              <dd className="text-white/75">{event.timeLabel ?? (event.timeTbc ? "Time TBC" : `${fmtTime(event.start)} – ${fmtTime(event.end)}`)}</dd></div>
            <div className="flex gap-2"><dt className="text-white/55 w-12 shrink-0">Where</dt>
              <dd className="text-white/75">{event.venueName}</dd></div>
            <div className="flex gap-2"><dt className="text-white/55 w-12 shrink-0">For</dt>
              <dd className="text-white/75">{event.audience}</dd></div>
          </dl>

          <span className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-sm font-semibold text-white transition-all group-hover:gap-3 group-hover:border-blueprint-cyan group-hover:bg-blueprint-cyan/10">
            {cta}
            <span aria-hidden="true">→</span>
          </span>
        </div>
      </div>

      {/* Poster: only when the event has one. Full-width on mobile, 4:5 thumbnail on desktop. */}
      {event.poster && (
        <div style={{ aspectRatio: event.posterRatio ?? 0.8 }} className={`relative shrink-0 w-full max-w-[300px] sm:w-[200px] sm:max-w-none self-center sm:self-start overflow-hidden rounded-xl border border-white/10 ${past ? "opacity-70 group-hover:opacity-100" : ""} transition-opacity`}>
          <Image
            src={event.poster}
            alt={`${event.title} poster`}
            fill
            sizes="(min-width: 640px) 200px, 300px"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        </div>
      )}
    </Link>
  );
}
