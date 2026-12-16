"use client";

import { useState } from "react";
import { Card } from "@astryxdesign/core/Card";
import { VStack } from "@astryxdesign/core/VStack";
import { Grid } from "@astryxdesign/core/Grid";
import { Heading } from "@astryxdesign/core/Heading";
import { Text } from "@astryxdesign/core/Text";
import { TextInput } from "@astryxdesign/core/TextInput";
import { Selector } from "@astryxdesign/core/Selector";
import { Banner } from "@astryxdesign/core/Banner";
import { Button } from "@astryxdesign/core/Button";
import { INDUSTRIES } from "@/lib/inviteList";

type Status = "idle" | "sending" | "received" | "duplicate" | "error";

const EMPTY = { name: "", title: "", company: "", industry: "", industryOther: "", years: "", email: "", phone: "", website: "" };

export default function InviteListForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");
  const [form, setForm] = useState(EMPTY);
  const set = (k: keyof typeof form) => (v: string) => setForm((f) => ({ ...f, [k]: v }));

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!form.industry) {
      setStatus("error");
      setMessage("Please pick your industry.");
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch("/api/invite-list", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const json = await res.json();
      if (res.ok && json.ok) {
        setStatus(json.status === "duplicate" ? "duplicate" : "received");
      } else {
        setStatus("error");
        setMessage(json.error ?? "Something went wrong. Please try again.");
      }
    } catch {
      setStatus("error");
      setMessage("Network error. Please try again.");
    }
  }

  if (status === "received" || status === "duplicate") {
    return (
      <Card padding={8}>
        <VStack gap={3} hAlign="center">
          <Heading level={3} justify="center" className="font-display uppercase text-3xl">
            {status === "received" ? "You're on the list." : "Already on the list."}
          </Heading>
          <Text as="p" color="secondary" justify="center">
            {status === "received"
              ? "Thanks. We'll reach out on WhatsApp or email when there's a session that fits you."
              : "We already have you with this email, so nothing more to do."}
          </Text>
        </VStack>
      </Card>
    );
  }

  return (
    <Card padding={6}>
      <form onSubmit={onSubmit}>
        <VStack gap={5}>
          <TextInput label="Full name" htmlName="name" value={form.name} onChange={set("name")} isRequired autoComplete="name" />

          <Grid columns={{ minWidth: 180, repeat: "fit" }} gap={5}>
            <TextInput label="Job title" htmlName="title" value={form.title} onChange={set("title")} isRequired
              autoComplete="organization-title" placeholder="e.g. Head of Marketing" />
            <TextInput label="Company" htmlName="company" value={form.company} onChange={set("company")} isRequired
              autoComplete="organization" />
          </Grid>

          <Grid columns={{ minWidth: 180, repeat: "fit" }} gap={5}>
            <Selector label="Industry" htmlName="industry" value={form.industry || undefined} isRequired
              placeholder="Choose one" onChange={(v) => set("industry")(v ?? "")}
              options={INDUSTRIES.map((x) => ({ value: x, label: x }))} />
            <TextInput label="Years in this industry" htmlName="years" value={form.years} isRequired
              onChange={(v) => set("years")(v.replace(/[^0-9]/g, "").slice(0, 2))}
              inputMode="numeric" placeholder="e.g. 8" />
          </Grid>

          {form.industry === "Other" && (
            <TextInput label="Your industry" htmlName="industryOther" value={form.industryOther}
              onChange={set("industryOther")} isRequired />
          )}

          <Grid columns={{ minWidth: 180, repeat: "fit" }} gap={5}>
            <TextInput label="Email" type="email" htmlName="email" value={form.email} onChange={set("email")}
              isRequired autoComplete="email" inputMode="email" />
            <TextInput label="WhatsApp number" type="tel" htmlName="phone" value={form.phone} onChange={set("phone")}
              isRequired placeholder="+60 12 345 6789" autoComplete="tel" inputMode="tel" />
          </Grid>

          <Text as="p" color="secondary" size="sm">
            Used only to invite you to Chan Leong&apos;s events. Never shown on the website or shared.
          </Text>

          {/* Honeypot: hidden from people, bots fill it in */}
          <input hidden aria-hidden="true" tabIndex={-1} autoComplete="off" name="website"
            value={form.website} onChange={(e) => set("website")(e.target.value)} />

          {status === "error" && <Banner status="error" title={message} collapsible={false} />}

          <Button type="submit" variant="primary" size="lg" width="100%" isLoading={status === "sending"}
            label="Invite me to future events" />
        </VStack>
      </form>
    </Card>
  );
}
