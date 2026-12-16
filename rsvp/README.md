# RSVP storage

RSVPs from `/events/<slug>` post to `app/api/rsvp/route.ts`, which validates them and forwards each one to a **Google Sheet** through a small Apps Script web app. One tab per event; columns: Timestamp, Name, WhatsApp, Email, Company, Seats, Notes, Status, then Title and Show on website (added at the end so older tabs are untouched).

Why a Sheet: no database to run, you can read and export the list on your phone, filter it, and mail-merge or WhatsApp-broadcast from it. Duplicate and capacity checks happen inside the script.

## One-time setup (about 5 minutes)

1. Create a Google Sheet named "Website RSVPs".
2. Extensions > Apps Script. Replace the contents with `rsvp/google-apps-script.gs`.
3. Project Settings > Script properties > add `SECRET` = a long random string.
4. Deploy > New deployment > Web app. Execute as: **Me**. Who has access: **Anyone**. Copy the Web app URL.
5. Set two environment variables where the site is hosted (and in `.env.local` for local testing):
   - `RSVP_WEBHOOK_URL` = the Web app URL
   - `RSVP_WEBHOOK_SECRET` = the same string as `SECRET`
6. Redeploy the site.

Without `RSVP_WEBHOOK_URL`, production returns "RSVP temporarily unavailable" (it never pretends to save). In dev it logs the RSVP to the console only.

## Public guest list ("Who's joining")

For events with `rsvp.listAttendees: true` the page lists confirmed guests (name + company only) who ticked the guest-list notice. The page reads it from the Apps Script's `doGet` (`?action=attendees&slug=...`), which returns only name and company, no secret needed. **After changing `google-apps-script.gs`, paste it into the Apps Script editor and redeploy (Deploy > Manage deployments > edit > New version)**, otherwise the form still saves but the list stays hidden. Change a row's Status to anything but `Confirmed` to take a guest off the list.

## Testimonials (past events)

Send attendees the per-event link `https://tengchanleong.com/events/<slug>/feedback` (e.g. `/events/getting-started-with-ai/feedback`). The form takes a one-line feedback (English, Bahasa Melayu or Chinese, up to 160 characters), name, job title and company, plus a consent tick. It only accepts submissions after the event has ended.

Submissions land in the **`_Testimonials`** tab of the same sheet with Status `Pending`. Change Status to **`Approved`** to publish a line under "What guests said" on the event page (the page refreshes within about 5 minutes). Leave it as anything else to keep it hidden. Edit the Feedback cell if you need to fix a typo. One entry per name per event.

Needs the updated `google-apps-script.gs` pasted in and redeployed as a new version (same as above).

Preview locally with sample quotes: `TESTIMONIALS_DEMO=1 npm run dev` (ignored in production).

## Invite list (future events)

The "Get invited to future events" section on `/events` posts to `app/api/invite-list/route.ts`. Sign-ups land in the private **`_Invite list`** tab of the same sheet: Timestamp, Name, Title, Company, Industry, Years in industry, Email, WhatsApp, Status (`New`). One row per email; a repeat sign-up returns "already on the list". Nothing from this tab is shown on the site.

Needs the updated `google-apps-script.gs` pasted in and redeployed as a new version. Until then the form answers "Could not save your details" and writes nothing.

## Adding an event

Add an entry to `lib/events.ts`. Set `rsvp: { required: true, capacity?: number, deadline?: ISO }`. Events move from Upcoming to Past automatically after their end time.

## Data notes

The sheet holds names, phone numbers and emails: keep it private to your account and tell attendees what it is used for (event updates).
