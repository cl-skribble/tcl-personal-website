"use client";

import { useState } from "react";
import { Card } from "@astryxdesign/core/Card";
import { VStack } from "@astryxdesign/core/VStack";
import { HStack } from "@astryxdesign/core/HStack";
import { Grid } from "@astryxdesign/core/Grid";
import { Heading } from "@astryxdesign/core/Heading";
import { Text } from "@astryxdesign/core/Text";
import { TextInput } from "@astryxdesign/core/TextInput";
import { TextArea } from "@astryxdesign/core/TextArea";
import { CheckboxInput } from "@astryxdesign/core/CheckboxInput";
import { Banner } from "@astryxdesign/core/Banner";
import { Button } from "@astryxdesign/core/Button";
import { QUOTE_MAX, hasHan } from "@/lib/testimonials";

type Status = "idle" | "sending" | "received" | "duplicate" | "error";

const EXAMPLES = [
  { tag: "EN", text: "I left with three ideas I used the very next day." },
  { tag: "BM", text: "Sesi yang praktikal, terus boleh guna di pejabat." },
  { tag: "中文", text: "内容很实用，第二天就用上了。" },
];

export default function TestimonialForm({ eventSlug, eventTitle }: { eventSlug: string; eventTitle: string }) {
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");
  const [form, setForm] = useState({ quote: "", name: "", title: "", company: "", website: "" });
  const [consent, setConsent] = useState(false);
  const set = (k: keyof typeof form) => (v: string) => setForm((f) => ({ ...f, [k]: v }));

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!consent) {
      setStatus("error");
      setMessage("Please tick the box so we can show your feedback.");
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch("/api/testimonial", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, consent: "yes", eventSlug }),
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
        <VStack gap={4} hAlign="center">
          <Heading level={3} justify="center" className="font-display uppercase text-3xl sm:text-4xl">
            Thank you · Terima kasih · <span lang="zh">谢谢</span>
          </Heading>
          <Text as="p" color="secondary" justify="center">
            {status === "received"
              ? `Your feedback on ${eventTitle} is in. It will appear on the event page once it has been reviewed.`
              : "We already have feedback from you for this event, so nothing more to do."}
          </Text>
        </VStack>
      </Card>
    );
  }

  return (
    <Card padding={6}>
      <form onSubmit={onSubmit}>
        <VStack gap={6}>
          {/* Language notice: make it obvious all three are welcome */}
          <Banner status="info" title="Any language is fine" collapsible={false}
            description={
              <VStack gap={1}>
                <Text>Write in English, Bahasa Melayu or Chinese, whichever feels natural.</Text>
                <Text>Boleh tulis dalam Bahasa Melayu, English atau Cina.</Text>
                <Text><span lang="zh">可以用中文、英文或马来文填写，我们会按原文展示。</span></Text>
              </VStack>
            } />

          <VStack gap={2}>
            <TextArea
              label="Your one-line feedback"
              description="Maklum balas satu ayat · 一句话感想"
              htmlName="quote" isRequired rows={3} maxLength={QUOTE_MAX}
              value={form.quote} onChange={set("quote")}
              placeholder="What stayed with you from the session?"
              hasSpellCheck={!hasHan(form.quote)}
            />
            <HStack gap={2} wrap="wrap">
              {EXAMPLES.map((x) => (
                <Button key={x.tag} size="sm" variant="secondary" onClick={() => set("quote")(x.text)}
                  tooltip={`Use example: ${x.text}`}
                  label={`${x.tag} · ${x.text.length > 26 ? `${x.text.slice(0, 26)}…` : x.text}`} />
              ))}
            </HStack>
          </VStack>

          <TextInput label="Full name" htmlName="name" value={form.name} onChange={set("name")} isRequired autoComplete="name" />

          <Grid columns={{ minWidth: 180, repeat: "fit" }} gap={5}>
            <TextInput label="Job title" htmlName="title" value={form.title} onChange={set("title")} isRequired
              autoComplete="organization-title" placeholder="e.g. Head of Marketing" />
            <TextInput label="Company" htmlName="company" value={form.company} onChange={set("company")} isRequired
              autoComplete="organization" />
          </Grid>

          <CheckboxInput
            label="You may show my feedback with my name, job title and company"
            description="On tengchanleong.com and in materials about Chan Leong's events."
            value={consent} onChange={setConsent} />

          {/* Honeypot: hidden from people, bots fill it in */}
          <input hidden aria-hidden="true" tabIndex={-1} autoComplete="off" name="website"
            value={form.website} onChange={(e) => set("website")(e.target.value)} />

          {status === "error" && <Banner status="error" title={message} collapsible={false} />}

          <Button type="submit" variant="primary" size="lg" width="100%" isLoading={status === "sending"} label="Send feedback" />
        </VStack>
      </form>
    </Card>
  );
}
