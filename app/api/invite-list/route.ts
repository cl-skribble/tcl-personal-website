import { INDUSTRIES, YEARS_MAX } from "@/lib/inviteList";

const clean = (v: unknown, max: number) =>
  typeof v === "string" ? v.trim().replace(/\s+/g, " ").slice(0, max) : "";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** "Get invited to future events" sign-ups. Stored in the "_Invite list" tab of the RSVP sheet. */
export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: pretend success so bots move on.
  if (clean(body.website, 50)) return Response.json({ ok: true, status: "received" });

  const name = clean(body.name, 120);
  const title = clean(body.title, 120);
  const company = clean(body.company, 160);
  const email = clean(body.email, 160).toLowerCase();
  const phone = clean(body.phone, 40);
  const picked = clean(body.industry, 80);
  const other = clean(body.industryOther, 80);
  const industry = picked === "Other" ? other : picked;
  const yearsText = clean(body.years, 4);
  const years = Number(yearsText);

  if (!name || !title || !company || !email || !phone || !industry || yearsText === "") {
    return Response.json({ ok: false, error: "Please fill in every field." }, { status: 400 });
  }
  if (!EMAIL.test(email)) {
    return Response.json({ ok: false, error: "Please check your email address." }, { status: 400 });
  }
  if (phone.replace(/[^0-9]/g, "").length < 8) {
    return Response.json({ ok: false, error: "Please check your WhatsApp number." }, { status: 400 });
  }
  if (!(INDUSTRIES as readonly string[]).includes(picked)) {
    return Response.json({ ok: false, error: "Please pick your industry from the list." }, { status: 400 });
  }
  if (!Number.isInteger(years) || years < 0 || years > YEARS_MAX) {
    return Response.json({ ok: false, error: `Years in the industry should be a whole number from 0 to ${YEARS_MAX}.` }, { status: 400 });
  }

  const row = {
    secret: process.env.RSVP_WEBHOOK_SECRET ?? "",
    kind: "invite",
    // Deliberately no "eventSlug": an Apps Script deployment without the invite branch then fails and
    // writes nothing, instead of filing this as an RSVP in some event tab.
    name, title, company, industry, years, email, phone,
  };

  const url = process.env.RSVP_WEBHOOK_URL;
  if (!url) {
    if (process.env.NODE_ENV !== "production") {
      console.log("[invite-list:dev] RSVP_WEBHOOK_URL not set, not stored:", { ...row, secret: "***" });
      return Response.json({ ok: true, status: "received" });
    }
    console.error("[invite-list] RSVP_WEBHOOK_URL is not configured");
    return Response.json({ ok: false, error: "Sign-up is temporarily unavailable. Please message us on WhatsApp." }, { status: 503 });
  }

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" }, // Apps Script web apps reject JSON preflight
      body: JSON.stringify(row),
      redirect: "follow",
      cache: "no-store",
    });
    const out = await res.json();
    if (out.ok && (out.status === "received" || out.status === "duplicate")) {
      return Response.json({ ok: true, status: out.status });
    }
    console.error("[invite-list] sheet rejected:", out);
  } catch (err) {
    console.error("[invite-list] webhook failed:", err);
  }
  return Response.json({ ok: false, error: "Could not save your details. Please try again." }, { status: 502 });
}
