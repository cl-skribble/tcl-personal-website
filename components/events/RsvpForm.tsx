"use client";

import { useState } from "react";
import { Card } from "@astryxdesign/core/Card";
import { VStack } from "@astryxdesign/core/VStack";
import { Grid } from "@astryxdesign/core/Grid";
import { Heading } from "@astryxdesign/core/Heading";
import { Text } from "@astryxdesign/core/Text";
import { TextInput } from "@astryxdesign/core/TextInput";
import { TextArea } from "@astryxdesign/core/TextArea";
import { Selector } from "@astryxdesign/core/Selector";
import { CheckboxInput } from "@astryxdesign/core/CheckboxInput";
import { Banner } from "@astryxdesign/core/Banner";
import { Button } from "@astryxdesign/core/Button";

type Status = "idle" | "sending" | "confirmed" | "duplicate" | "full" | "error";

const seatLabel = (n: number) => (n === 1 ? "1 (just me)" : n === 2 ? "2 (me + 1 guest)" : String(n));

export default function RsvpForm({
  eventSlug, eventTitle, free = false, maxSeats = 4, listAttendees = false, companiesOnly = false,
}: { eventSlug: string; eventTitle: string; free?: boolean; maxSeats?: number; listAttendees?: boolean; companiesOnly?: boolean }) {
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");
  const [form, setForm] = useState({ name: "", phone: "", email: "", company: "", title: "", guests: "1", notes: "", website: "" });
  const [showOnPage, setShowOnPage] = useState(false);
  const set = (k: keyof typeof form) => (v: string) => setForm((f) => ({ ...f, [k]: v }));

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (listAttendees && !showOnPage) {
      setStatus("error");
      setMessage("Please tick the guest-list box to continue.");
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch("/api/rsvp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, showOnPage: showOnPage ? "yes" : "", eventSlug }),
      });
      const json = await res.json();
      if (res.ok && json.ok) {
        setStatus(json.status);
      } else {
        setStatus("error");
        setMessage(json.error ?? "Something went wrong. Please try again.");
      }
    } catch {
      setStatus("error");
      setMessage("Network error. Please try again.");
    }
  }

  if (status === "confirmed" || status === "duplicate") {
    return (
      <Card padding={8}>
        <VStack gap={3} hAlign="center">
          <Heading level={3} justify="center" className="font-display uppercase text-3xl">
            {status === "confirmed" ? "You're in." : "Already registered."}
          </Heading>
          <Text as="p" color="secondary" justify="center">
            {status === "confirmed"
              ? `Your RSVP for ${eventTitle} is recorded. We'll message you on WhatsApp with details closer to the date.`
              : "We already have an RSVP with these details, so nothing more to do."}
          </Text>
        </VStack>
      </Card>
    );
  }

  if (status === "full") {
    return (
      <Card padding={8}>
        <VStack gap={3} hAlign="center">
          <Heading level={3} justify="center" className="font-display uppercase text-3xl">Fully booked</Heading>
          <Text as="p" color="secondary" justify="center">
            All seats are taken. Message us on WhatsApp and we&apos;ll add you to the waitlist.
          </Text>
        </VStack>
      </Card>
    );
  }

  const consent = companiesOnly
    ? "I understand my company will be listed under “Who's joining” on this page."
    : "I understand my name and company will be listed under “Who's joining” on this page.";
  const consentNote = companiesOnly
    ? "My name, phone number, email and job title stay private."
    : "My phone number, email and job title stay private.";

  return (
    <Card padding={6}>
      <form onSubmit={onSubmit} noValidate={false}>
        <VStack gap={5}>
          <Heading level={3} className="font-display uppercase text-2xl">
            {free ? "Reserve your free seat" : "Reserve your seat"}
          </Heading>

          <TextInput label="Full name" htmlName="name" value={form.name} onChange={set("name")} isRequired autoComplete="name" />

          <Grid columns={{ minWidth: 180, repeat: "fit" }} gap={5}>
            <TextInput label="WhatsApp number" type="tel" htmlName="phone" value={form.phone} onChange={set("phone")}
              isRequired placeholder="+60 12 345 6789" autoComplete="tel" inputMode="tel" />
            <TextInput label="Email" type="email" htmlName="email" value={form.email} onChange={set("email")}
              isRequired autoComplete="email" inputMode="email" />
          </Grid>

          <Grid columns={{ minWidth: 180, repeat: "fit" }} gap={5}>
            <TextInput label="Company" htmlName="company" value={form.company} onChange={set("company")}
              isRequired={listAttendees} isOptional={!listAttendees} autoComplete="organization" />
            <TextInput label="Job title" htmlName="title" value={form.title} onChange={set("title")}
              isRequired={listAttendees} isOptional={!listAttendees} autoComplete="organization-title" />
          </Grid>

          {maxSeats > 1 && (
            <Selector label="Seats" htmlName="guests" value={form.guests} onChange={(v) => set("guests")(v ?? "1")}
              options={Array.from({ length: maxSeats }, (_, i) => ({ value: String(i + 1), label: seatLabel(i + 1) }))} />
          )}

          <TextArea label="Anything we should know?" isOptional htmlName="notes" value={form.notes} onChange={set("notes")}
            rows={3} maxLength={500} />

          {listAttendees && (
            <CheckboxInput label={consent} description={consentNote} value={showOnPage} onChange={setShowOnPage} />
          )}

          {/* Honeypot: hidden from people, bots fill it in */}
          <input hidden aria-hidden="true" tabIndex={-1} autoComplete="off" name="website"
            value={form.website} onChange={(e) => set("website")(e.target.value)} />

          {status === "error" && <Banner status="error" title={message} collapsible={false} />}

          <Button type="submit" variant="primary" size="lg" width="100%" isLoading={status === "sending"}
            label={free ? "Confirm free RSVP" : "Confirm RSVP"} />
        </VStack>
      </form>
    </Card>
  );
}
