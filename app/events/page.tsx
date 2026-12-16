import type { Metadata } from "next";
import PageShell from "@/components/events/PageShell";
import EventCard from "@/components/events/EventCard";
import InviteListForm from "@/components/events/InviteListForm";
import SectionHeading from "@/components/SectionHeading";
import { getAttendees } from "@/lib/attendees";
import { splitEvents, type SiteEvent } from "@/lib/events";

export const metadata: Metadata = {
  title: "Events | Teng Chan Leong",
  description: "Upcoming and past sessions, talks and workshops hosted by Teng Chan Leong.",
};

// Re-evaluate upcoming vs past at most once an hour.
export const revalidate = 3600;

/** Seats taken, for events with a capacity and a public guest list; null when unknown. */
async function seatsTaken(e: SiteEvent) {
  if (!e.rsvp.capacity || !e.rsvp.listAttendees) return null;
  const guests = await getAttendees(e.slug);
  return guests ? guests.reduce((n, g) => n + g.seats, 0) : null;
}

export default async function EventsPage() {
  const { upcoming, past } = splitEvents();
  const taken = await Promise.all(upcoming.map(seatsTaken));
  const plural = (n: number) => `${n} ${n === 1 ? "event" : "events"}`;

  return (
    <PageShell eyebrow="Sessions · Talks · Workshops" title={<>Events</>}>
      <section className="bg-catalyst-navy py-20">
        <div className="max-w-5xl mx-auto px-6 lg:px-8">
          <SectionHeading eyebrow="Coming up" title="Upcoming" aside={upcoming.length ? plural(upcoming.length) : undefined}
            intro="Small rooms, real conversations. Most sessions are invite-only or capped, so RSVP early." />
          {upcoming.length ? (
            <div className="space-y-6">
              {upcoming.map((e, i) => <EventCard key={e.slug} event={e} seatsTaken={taken[i]} />)}
            </div>
          ) : (
            <p className="text-white/55">Nothing scheduled right now. Check back soon.</p>
          )}
        </div>
      </section>

      <section id="get-invited" className="bg-catalyst-navy py-20 border-t border-white/10 scroll-mt-20">
        <div className="max-w-5xl mx-auto px-6 lg:px-8 grid gap-10 lg:grid-cols-[1fr_1.15fr] lg:items-start">
          <SectionHeading eyebrow="Invite list" title={<>Get invited to future events</>}
            intro="Most sessions fill through invitations before they're announced. Tell us a little about you and we'll reach out when there's a room that fits your role and industry." />
          <InviteListForm />
        </div>
      </section>

      {past.length > 0 && (
        <section className="bg-catalyst-navy-l/40 py-20 border-t border-white/10">
          <div className="max-w-5xl mx-auto px-6 lg:px-8">
            <SectionHeading eyebrow="Archive" title="Past" muted aside={plural(past.length)} />
            <div className="space-y-5">
              {past.map((e) => <EventCard key={e.slug} event={e} past />)}
            </div>
          </div>
        </section>
      )}
    </PageShell>
  );
}
