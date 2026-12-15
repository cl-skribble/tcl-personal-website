import { Button } from "@astryxdesign/core/Button";
import { HStack } from "@astryxdesign/core/HStack";
import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import PageShell from "@/components/events/PageShell";
import RsvpForm from "@/components/events/RsvpForm";
import PromoCode from "@/components/events/PromoCode";
import Testimonials from "@/components/events/Testimonials";
import Gallery from "@/components/events/Gallery";
import Clips from "@/components/events/Clips";
import VideoCard from "@/components/speaking/VideoCard";
import { getAttendees } from "@/lib/attendees";
import { getTestimonials } from "@/lib/testimonials";
import {
  calendarUrl, events, fmtDate, fmtTime, getEvent, isPast, rsvpOpen,
} from "@/lib/events";

export const revalidate = 3600;

export function generateStaticParams() {
  return events.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata(
  { params }: { params: Promise<{ slug: string }> },
): Promise<Metadata> {
  const { slug } = await params;
  const e = getEvent(slug);
  if (!e) return {};
  return {
    title: `${e.title} | Teng Chan Leong`,
    description: e.tagline,
    openGraph: { title: e.title, description: e.tagline, type: "website" },
  };
}

/** Splits "**bold** rest" into bold and plain spans. */
function inlineBold(text: string) {
  return text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
    part.startsWith("**") && part.endsWith("**")
      ? <strong key={i} className="font-semibold text-white">{part.slice(2, -2)}</strong>
      : part,
  );
}

/** Description lines: "- item" becomes a bullet list, "**text**" a bold lead-in. */
function renderDescription(lines: string[]) {
  const out: React.ReactNode[] = [];
  let items: string[] = [];
  const flush = () => {
    if (!items.length) return;
    out.push(
      <ul key={`ul-${out.length}`} className="list-disc pl-6 space-y-2 marker:text-blueprint-cyan">
        {items.map((t, i) => <li key={i}>{inlineBold(t)}</li>)}
      </ul>,
    );
    items = [];
  };
  lines.forEach((l, i) => {
    if (l.startsWith("- ")) { items.push(l.slice(2)); return; }
    flush();
    const bold = l.match(/^\*\*(.+)\*\*$/);
    out.push(bold
      ? <p key={i} className="font-semibold text-white">{bold[1]}</p>
      : <p key={i}>{inlineBold(l)}</p>);
  });
  flush();
  return out;
}

function Fact({ k, children }: { k: string; children: React.ReactNode }) {
  return (
    <div>
      <dt className="text-[11px] font-semibold uppercase tracking-widest text-blueprint-cyan mb-1">{k}</dt>
      <dd className="text-white text-[15px]">{children}</dd>
    </div>
  );
}

export default async function EventPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const e = getEvent(slug);
  if (!e) notFound();

  const past = isPast(e);
  const open = rsvpOpen(e);
  const guests = e.rsvp.listAttendees ? await getAttendees(e.slug) : null;
  // Discreet events: drop names before anything reaches the page, list each company once.
  const companies = guests && e.rsvp.companiesOnly
    ? [...new Set(guests.map((g) => g.company).filter(Boolean))].sort((a, b) => a.localeCompare(b))
    : null;
  const showTestimonials = past && e.testimonials !== false;
  const testimonials = showTestimonials ? await getTestimonials(e.slug) : [];

  return (
    <PageShell eyebrow={past ? "Past event" : "Upcoming event"} title={e.title}>
      <section className="bg-catalyst-navy py-16">
        <div className="max-w-5xl mx-auto px-6 lg:px-8 grid lg:grid-cols-[1fr_420px] gap-12">
          <div>
            {past && e.video && (
              <div className={e.video.portrait ? "mb-10 max-w-sm" : "mb-10"}>
                <VideoCard {...e.video} landscape={!e.video.portrait} eyebrow="Recap" />
              </div>
            )}
            <div className="space-y-5 text-white/75 text-[17px] leading-relaxed">
              {renderDescription(e.description)}
            </div>
            {/* Skip the poster when it is also the gallery's lead photo */}
            {e.poster && !e.gallery?.some((g) => g.src === e.poster) && (
              <a href={e.poster} target="_blank" rel="noopener noreferrer"
                style={{ aspectRatio: e.posterRatio ?? 0.8 }}
                className="group relative block mt-10 w-full max-w-[420px] overflow-hidden rounded-2xl border border-white/10"
                aria-label={`Open ${e.title} poster full size`}>
                <Image
                  src={e.poster}
                  alt={`${e.title} poster`}
                  fill
                  sizes="420px"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                />
              </a>
            )}
            {guests && (
              <div className="mt-12">
                <div className="flex items-baseline justify-between gap-4 border-b border-white/10 pb-3 mb-5">
                  <h2 className="font-display font-extrabold uppercase text-2xl text-white">Who&apos;s joining</h2>
                  {e.rsvp.capacity && (
                    <p className="text-sm text-blueprint-cyan font-semibold">{guests.reduce((n, g) => n + g.seats, 0)} of {e.rsvp.capacity} seats taken</p>
                  )}
                </div>
                {guests.length === 0 ? (
                  <p className="text-white/60 text-[15px]">No guests listed yet. RSVP and be the first.</p>
                ) : companies ? (
                  <ul className="grid sm:grid-cols-2 gap-x-8 gap-y-3">
                    {companies.map((c) => (
                      <li key={c} className="text-white font-semibold">{c}</li>
                    ))}
                  </ul>
                ) : (
                  <ul className="grid sm:grid-cols-2 gap-x-8 gap-y-4">
                    {guests.map((g, i) => (
                      <li key={`${g.name}-${i}`}>
                        <span className="block text-white font-semibold">{g.name}{g.seats > 1 && <span className="ml-2 text-xs font-semibold text-blueprint-cyan">+{g.seats - 1}</span>}</span>
                        {g.company && <span className="block text-white/60 text-sm">{g.company}</span>}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
            {past && e.recapUrl && (
              <HStack className="mt-8">
                <Button href={e.recapUrl} target="_blank" rel="noopener noreferrer" variant="primary" label="View recap" />
              </HStack>
            )}
          </div>

          <aside className="space-y-6">
            <dl className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 space-y-5">
              <Fact k="Date">{e.dateLabel ?? fmtDate(e.start)}</Fact>
              <Fact k="Time">{e.timeLabel ?? (e.timeTbc ? "To be announced" : `${fmtTime(e.start)} – ${fmtTime(e.end)} (MYT)`)}</Fact>
              <Fact k="Venue">
                {e.venueUrl ? (
                  <a href={e.venueUrl} target="_blank" rel="noopener noreferrer" className="underline decoration-white/30 underline-offset-4 hover:decoration-white">
                    {e.venueName}
                  </a>
                ) : e.venueName}
                {e.venueAddress && <span className="block text-white/60 text-sm mt-1">{e.venueAddress}</span>}
              </Fact>
              {e.fee && <Fact k="Fee">{e.fee}</Fact>}
              <Fact k="Who it's for">{e.audience}</Fact>
              {!past && !e.timeTbc && (
                <a href={calendarUrl(e)} target="_blank" rel="noopener noreferrer"
                  className="inline-block text-sm font-semibold text-blueprint-cyan hover:text-white transition-colors">
                  + Add to Google Calendar
                </a>
              )}
            </dl>

            {e.promoCode && !past && <PromoCode code={e.promoCode} note={e.promoNote} />}
            {e.externalUrl && (
              <Button href={e.externalUrl} target="_blank" rel="noopener noreferrer" variant="primary" size="lg" width="100%"
                label={`${e.externalLabel ?? "Event website"} ↗`} />
            )}
            {open && (
              <RsvpForm
                eventSlug={e.slug}
                eventTitle={e.title}
                free={e.fee?.toLowerCase() === "free"}
                maxSeats={e.rsvp.maxSeats}
                listAttendees={e.rsvp.listAttendees}
                companiesOnly={e.rsvp.companiesOnly}
              />
            )}
            {!past && e.rsvp.required && !open && (
              <p className="text-white/60 text-[15px]">RSVP for this event has closed.</p>
            )}
            {!past && !e.rsvp.required && (
              <p className="text-white/60 text-[15px]">{e.externalUrl ? (e.fee ? "No RSVP with us needed. Tickets are sold on the event website." : "No RSVP with us needed. Register on the event website.") : "No RSVP needed. Just turn up."}</p>
            )}
          </aside>
        </div>
      </section>
      {e.clips && e.clips.length > 0 && (
        <section className="bg-catalyst-navy pb-16" aria-labelledby="clips-heading">
          <div className="max-w-5xl mx-auto px-6 lg:px-8">
            <div className="border-t border-white/10 pt-14">
              <div className="flex items-baseline justify-between gap-4 mb-8">
                <h2 id="clips-heading" className="font-display font-extrabold uppercase text-3xl sm:text-4xl text-white">Moments</h2>
                <p className="text-sm text-white/50">{e.clips.length} {e.clips.length === 1 ? "clip" : "clips"}</p>
              </div>
              <Clips clips={e.clips} />
            </div>
          </div>
        </section>
      )}
      {e.gallery && e.gallery.length > 0 && (
        <section className="bg-catalyst-navy pb-16" aria-labelledby="gallery-heading">
          <div className="max-w-5xl mx-auto px-6 lg:px-8">
            <div className="border-t border-white/10 pt-14">
              <div className="flex items-baseline justify-between gap-4 mb-8">
                <h2 id="gallery-heading" className="font-display font-extrabold uppercase text-3xl sm:text-4xl text-white">Photos</h2>
                <p className="text-sm text-white/50">{e.gallery.length} {e.gallery.length === 1 ? "photo" : "photos"}</p>
              </div>
              <Gallery photos={e.gallery} title={e.title} />
            </div>
          </div>
        </section>
      )}
      {showTestimonials && <Testimonials items={testimonials} feedbackHref={`/events/${e.slug}/feedback`} />}
    </PageShell>
  );
}
