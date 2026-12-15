export type EventRsvp = {
  /** Show the RSVP form on the event page. */
  required: boolean;
  /** Max seats. Omit for unlimited. Enforced by the sheet script. */
  capacity?: number;
  /** ISO date; form closes after this. Omit to stay open until the event. */
  deadline?: string;
  /** Max seats one RSVP can take (default 4). 1 hides the seats picker: each guest RSVPs for themselves. */
  maxSeats?: number;
  /**
   * Show a public "Who's joining" list (name + company) on the event page. Turns on required company and job
   * title in the form, plus a notice that name and company are listed. Needs the Apps Script `attendees` feed.
   */
  listAttendees?: boolean;
  /** With listAttendees: show only guests' companies, never their names (for discreet events). */
  companiesOnly?: boolean;
};

export type GalleryPhoto = {
  /** Path in /public. */
  src: string;
  /** Describes the photo for screen readers. */
  alt: string;
  /** Short line shown under the photo in the full-size view. */
  caption?: string;
  /** Width / height. Default 4:3. */
  ratio?: number;
  /** Which part stays in view when the photo is cropped (CSS object-position), e.g. "50% 80%" to keep the bottom. */
  focus?: string;
  /** People in the photo, left to right. Shown as a label under the photo and in the full-size view. */
  people?: PhotoPerson[];
};

export type PhotoPerson = {
  name: string;
  title?: string;
  company?: string;
};

export type EventClip = {
  /** Path in /public. */
  src: string;
  /** Still shown before the clip loads. */
  poster?: string;
  /** Describes the clip for screen readers. */
  alt: string;
  caption?: string;
};

export type SiteEvent = {
  slug: string;
  title: string;
  /** Short line for list cards. */
  tagline: string;
  /** Paragraphs for the detail page. */
  description: string[];
  /** Start / end as ISO with timezone. Upcoming vs past is derived from `end`. */
  start: string;
  end: string;
  venueName: string;
  /** Street address, shown under the venue name. */
  venueAddress?: string;
  venueUrl?: string;
  /** Time not announced yet: hides the clock time and the calendar link. */
  timeTbc?: boolean;
  /** Event hosted elsewhere: detail page gets a button linking out. */
  externalUrl?: string;
  externalLabel?: string;
  /** Promo code shown on the card and detail page. */
  promoCode?: string;
  /** What the code gives, e.g. "15% off your pass". */
  promoNote?: string;
  /** Ticket price shown on card and detail page, e.g. "Free". Omit if not applicable. */
  fee?: string;
  /** e.g. "Members", "Open to all", "Invite only" */
  audience: string;
  rsvp: EventRsvp;
  /** Optional poster in /public. Cards and detail page adapt when absent. */
  poster?: string;
  /** Poster width / height. Default 0.8 (4:5 portrait); use 1 for square. */
  posterRatio?: number;
  /** Replaces the "start – end" clock text when the exact range isn't known. */
  timeLabel?: string;
  /** Replaces the single date on the detail page, for multi-day events, e.g. "9 – 12 November 2026". */
  dateLabel?: string;
  /** Past events show "What guests said" and a feedback link. Set false for events with no attendees to ask (e.g. a delegation trip). */
  testimonials?: boolean;
  /** Event photos, shown as a gallery on the detail page. Keep files in /public/images/events/<slug>/. */
  gallery?: GalleryPhoto[];
  /** Past events: a recap video played at the top of the detail page. Set portrait for a 9:16 recap. */
  video?: { src: string; poster?: string; title: string; subtitle: string; portrait?: boolean };
  /** Short muted portrait clips (a few seconds each), shown as "Moments" above the photos. Files in /public/videos/events/. */
  clips?: EventClip[];
  /** Past events: optional recap link (LinkedIn post, album, slides). */
  recapUrl?: string;
  /** Dummy entries, delete when real events replace them. */
  placeholder?: boolean;
};

export const events: SiteEvent[] = [
  {
    slug: "ledger-finance-roundtable-dec-2026",
    title: "LEDGER: Finance Roundtable Dinner",
    tagline:
      "LEDGER, Leaders, Executives & Decision-makers Gathering for an Evening Roundtable: an intimate early dinner for the financial industry. 18 seats.",
    description: [
      "LEDGER stands for Leaders, Executives & Decision-makers Gathering for an Evening Roundtable. It brings together people in banking, investment, capital markets and the services around them.",
      "Smaller than PROPEL by design: 18 seats, one table, people Chan Leong knows and trusts. Not open networking.",
      "**How the evening worked**",
      "- 5:00 PM start, before the city traffic builds",
      "- A sharing round: everyone stood up and told a short story from their work",
      "- Time to talk properly in a small group",
      "- Dinner together at one long table",
      "Thank you to everyone who joined us on 15 December at Amazonas. The recap, a few moments and photos from the evening are below.",
    ],
    start: "2026-12-15T17:00:00+08:00",
    end: "2026-12-15T20:00:00+08:00",
    timeLabel: "5:00 PM – 8:00 PM · early dinner",
    venueName: "Amazonas, The Exchange TRX",
    venueAddress: "PL09 & L04.03, Park Level, The Exchange TRX, Kuala Lumpur",
    venueUrl: "https://www.google.com/maps/search/?api=1&query=Amazonas+The+Exchange+TRX+Kuala+Lumpur",
    audience: "Financial industry leaders. By invitation.",
    fee: "Hosted",
    rsvp: {
      required: true,
      capacity: 18,
      deadline: "2026-12-13T23:59:59+08:00",
      maxSeats: 1,
      listAttendees: true,
      companiesOnly: true,
    },
    video: {
      src: "/videos/events/ledger-finance-roundtable-recap.mp4",
      poster: "/images/events/ledger-finance-roundtable-dec-2026/recap-poster.jpg",
      title: "The evening in 60 seconds",
      subtitle: "Stories from bankers and finance leaders at Amazonas, TRX",
      portrait: true,
    },
    clips: [
      { src: "/videos/events/ledger-clip-welcome.mp4", poster: "/images/events/ledger-finance-roundtable-dec-2026/ledger-clip-welcome-poster.jpg", alt: "Chan Leong standing at the long table, welcoming the guests", caption: "The welcome" },
      { src: "/videos/events/ledger-clip-sharing.mp4", poster: "/images/events/ledger-finance-roundtable-dec-2026/ledger-clip-sharing-poster.jpg", alt: "A guest in a pink blouse standing to share a story with the table", caption: "The sharing round" },
      { src: "/videos/events/ledger-clip-stories.mp4", poster: "/images/events/ledger-finance-roundtable-dec-2026/ledger-clip-stories-poster.jpg", alt: "A guest in a dark suit telling a story while others listen", caption: "Stories from the floor" },
      { src: "/videos/events/ledger-clip-dinner.mp4", poster: "/images/events/ledger-finance-roundtable-dec-2026/ledger-clip-dinner-poster.jpg", alt: "Grilled steak with green and orange sauces on a wooden board", caption: "Then dinner" },
    ],
    gallery: [
      { src: "/images/events/ledger-finance-roundtable-dec-2026/05-four-guests.jpg", alt: "Chan Leong with three guests in front of the painted wall at Amazonas", caption: "LEDGER at Amazonas, 15 December", people: [{ name: "Teng Chan Leong", title: "Founder & CEO", company: "Skribble & BLWN" }, { name: "Alen Wong", company: "Hamershlag Private" }, { name: "Ken Yap", company: "RHB Bank" }, { name: "Yeoh Siew Peng", title: "Head of FDI Desk", company: "AmBank" }] },
      { src: "/images/events/ledger-finance-roundtable-dec-2026/01-arrivals.jpg", alt: "Chan Leong and a guest smiling at the camera as guests arrive", caption: "Arrivals from 5 PM", people: [{ name: "Fong Wei Ziet", company: "Ziet Media" }, { name: "Teng Chan Leong", title: "Founder & CEO", company: "Skribble & BLWN" }] },
      { src: "/images/events/ledger-finance-roundtable-dec-2026/02-sharing-round.jpg", alt: "A guest in a batik shirt standing at the table, mid-story", caption: "The sharing round", ratio: 3 / 4, people: [{ name: "Yeoh Chen Chow", title: "Chairman", company: "KL Foodie" }] },
      { src: "/images/events/ledger-finance-roundtable-dec-2026/03-three-in-suits.jpg", alt: "Chan Leong standing between two guests in the restaurant", caption: "Around the room", ratio: 3 / 4, people: [{ name: "Ben Quah", title: "CEO", company: "Labuan IBFC" }, { name: "Teng Chan Leong", title: "Founder & CEO", company: "Skribble & BLWN" }, { name: "Christopher Tock", company: "Maybank" }] },
      { src: "/images/events/ledger-finance-roundtable-dec-2026/04-by-the-art-wall.jpg", alt: "Chan Leong with two guests by the art wall", caption: "By the art wall", people: [{ name: "Jia Shing Wee", company: "Khazanah Nasional" }, { name: "Fong Wei Ziet", company: "Ziet Media" }, { name: "Teng Chan Leong", title: "Founder & CEO", company: "Skribble & BLWN" }] },
      { src: "/images/events/ledger-finance-roundtable-dec-2026/06-table-selfie.jpg", alt: "Chan Leong takes a selfie with guests seated at the dinner table", caption: "Dinner together", people: [{ name: "Yeoh Chen Chow", title: "Chairman", company: "KL Foodie" }, { name: "Teng Chan Leong", title: "Founder & CEO", company: "Skribble & BLWN" }] },
      { src: "/images/events/ledger-finance-roundtable-dec-2026/07-good-friends.jpg", alt: "Chan Leong and a guest with an arm around each other, smiling", caption: "Old friends, same table", ratio: 3 / 4, people: [{ name: "Teng Chan Leong", title: "Founder & CEO", company: "Skribble & BLWN" }, { name: "Ang Jian Wei", company: "Bank Negara Malaysia" }] },
      { src: "/images/events/ledger-finance-roundtable-dec-2026/00-at-the-bar.jpg", alt: "Chan Leong with two guests at the bar", caption: "One more chat at the bar", people: [{ name: "Christopher Tock", company: "Maybank" }, { name: "Eve" }, { name: "Teng Chan Leong", title: "Founder & CEO", company: "Skribble & BLWN" }] },
      { src: "/images/events/ledger-finance-roundtable-dec-2026/08-after-dinner.jpg", alt: "Chan Leong with two guests in The Exchange TRX after dinner", caption: "After dinner at The Exchange TRX", ratio: 3 / 4, people: [{ name: "Teng Chan Leong", title: "Founder & CEO", company: "Skribble & BLWN" }, { name: "Yeoh Chen Chow", title: "Chairman", company: "KL Foodie" }, { name: "Hannah" }] },
      { src: "/images/events/ledger-finance-roundtable-dec-2026/09-one-last-selfie.jpg", alt: "Chan Leong takes a group selfie with four others in the mall after dinner", caption: "One last selfie", people: [{ name: "Eve" }, { name: "Eric" }, { name: "Yeoh Chen Chow", title: "Chairman", company: "KL Foodie" }, { name: "Hannah" }, { name: "Teng Chan Leong", title: "Founder & CEO", company: "Skribble & BLWN" }] },
    ],
  },

  {
    slug: "propel-property-roundtable-nov-2026",
    title: "PROPEL: Property Roundtable Dinner",
    tagline:
      "PROPEL, the Property Roundtable Of Partners, Experts & Leaders: an early-dinner roundtable for real estate and the services around it. 30 seats.",
    description: [
      "PROPEL stands for Property Roundtable Of Partners, Experts & Leaders. It brings together people in real estate and the services that keep it moving: developers, real estate managers and suppliers.",
      "This is a small, closed-circle evening for people Chan Leong knows well and trusts, not open networking. The idea is simple: put recent contacts who would benefit from each other at the same table.",
      "**How the evening works**",
      "- 5:00 PM start, so we get there before the evening jam",
      "- A short sharing discussion around the table",
      "- Proper time to network, in a small group",
      "- Then dinner together",
      "**Good to know**",
      "- Limited to 30 guests, one seat per person. Everyone RSVPs for themselves",
      "- RM100 per person, only to cover food and drinks",
      "- Venue: De.Wan 1958 by Chef Wan at Bangsar Shopping Centre",
      "Thank you to everyone who joined us on 30 November. Photos from the evening are below.",
    ],
    start: "2026-11-30T17:00:00+08:00",
    end: "2026-11-30T21:00:00+08:00",
    timeLabel: "5:00 PM · early dinner",
    venueName: "De.Wan 1958 by Chef Wan",
    venueAddress: "Bangsar Shopping Centre, Bangsar, Kuala Lumpur",
    venueUrl: "https://www.google.com/maps/search/?api=1&query=De.Wan+1958+by+Chef+Wan+Bangsar+Shopping+Centre",
    audience: "Developers, real estate managers & suppliers. Close circle.",
    fee: "RM100 per person (food & drinks)",
    rsvp: {
      required: true,
      capacity: 30,
      deadline: "2026-11-29T23:59:59+08:00",
      maxSeats: 1,
      listAttendees: true,
    },
    poster: "/images/events/propel-roundtable-poster.jpg",
    gallery: [
      { src: "/images/events/propel-property-roundtable-nov-2026/00-group-photo.jpg", alt: "Group photo of the PROPEL guests standing together in the private dining room at De.Wan 1958", caption: "The PROPEL table, 30 November" },
      { src: "/images/events/propel-property-roundtable-nov-2026/01-the-table.jpg", alt: "A large round table set for dinner in the De.Wan 1958 dining room, with guests taking their seats", caption: "De.Wan 1958 by Chef Wan, Bangsar Shopping Centre" },
      { src: "/images/events/propel-property-roundtable-nov-2026/02-arrivals.jpg", alt: "Guests smiling and chatting in small groups as they arrive", caption: "Arrivals from 5 PM", ratio: 3 / 4 },
      { src: "/images/events/propel-property-roundtable-nov-2026/03-in-conversation.jpg", alt: "A guest in a white shirt listening during a conversation", caption: "Developers, managers and suppliers in one room", ratio: 3 / 4 },
      { src: "/images/events/propel-property-roundtable-nov-2026/04-first-hellos.jpg", alt: "Two guests talking while one checks a phone", caption: "First hellos", ratio: 3 / 4 },
      { src: "/images/events/propel-property-roundtable-nov-2026/05-catching-up.jpg", alt: "A guest in a dark polo shirt smiling mid-conversation", caption: "Catching up before dinner", ratio: 3 / 4 },
      { src: "/images/events/propel-property-roundtable-nov-2026/06-sharing.jpg", alt: "A guest in an orange shirt speaking to the group", caption: "The sharing round", ratio: 3 / 4 },
      { src: "/images/events/propel-property-roundtable-nov-2026/07-standing-chats.jpg", alt: "Guests standing and talking in a small circle in the restaurant", caption: "Proper time to network", ratio: 3 / 4 },
      { src: "/images/events/propel-property-roundtable-nov-2026/08-dinner-starts.jpg", alt: "Guests seated at the round table, starting dinner and talking", caption: "Then dinner together", ratio: 3 / 4 },
      { src: "/images/events/propel-property-roundtable-nov-2026/09-table-waves.jpg", alt: "Three guests at the table smiling and waving at the camera", caption: "Around the table", ratio: 3 / 4 },
      { src: "/images/events/propel-property-roundtable-nov-2026/10-around-the-table.jpg", alt: "Three guests seated at the dinner table smiling at the camera", caption: "New contacts, same table", ratio: 3 / 4 },
      { src: "/images/events/propel-property-roundtable-nov-2026/11-thumbs-up.jpg", alt: "Three guests at the dinner table, one giving a thumbs up", caption: "Good food, better company" },
    ],
  },

  {
    slug: "rehda-youth-takun-retreat-nov-2026",
    title: "REHDA Youth Year-End Social Retreat 2026",
    tagline:
      "Tennis, pickleball and good conversation with Malaysia's next generation of property developers at Takun Retreat Club.",
    description: [
      "Some of the best conversations in an industry don't happen in a boardroom. They happen courtside, in all-white sports attire, between rallies.",
      "REHDA Youth brought young property developers and people from across the property industry together at Takun Retreat Club in Rawang for its year-end social retreat. No fixed teams, no formal matches: play, cheer from the sidelines, or simply eat and catch up.",
      "**How the evening ran:**",
      "- 3.30 pm: arrival and registration",
      "- 4.15 pm: welcome remarks by Mr. Choy Kin Mann, Chairman of REHDA Youth",
      "- 4.30 pm: pickleball and tennis social play",
      "- 6.00 pm: the group photo",
      "- 6.30 pm: buffet dinner",
      "- 8.00 pm: wrap-up",
      "**What I took home:**",
      "- A shared game lowers the guard faster than any name card.",
      "- The next generation of developers is building relationships early, and building them across companies, not only within them.",
      "- Showing up for the community matters as much as showing up for the deal.",
      "Thank you to Kin Mann, Vinny and the REHDA Youth Committee for having us. It was a fun, easy evening with great company.",
      "Photos by ImpactFrames.",
    ],
    start: "2026-11-21T16:00:00+08:00",
    end: "2026-11-21T21:00:00+08:00",
    venueName: "Pepe @ Takun Retreat Club",
    venueAddress: "KM-20, Jalan Ipoh-Rawang, Taman Rekreasi Templer, 48000 Rawang, Selangor",
    venueUrl: "https://www.google.com/maps/search/?api=1&query=Takun+Retreat+Club+Rawang",
    audience: "REHDA Youth members & industry guests",
    rsvp: { required: false },
    testimonials: false,
    gallery: [
      { src: "/images/events/rehda-youth-takun-retreat-nov-2026/00-group-photo.jpg", alt: "Group photo of REHDA Youth members and guests in white sports attire on the lawn at Takun Retreat Club, with the REHDA Youth banner and limestone hills behind", caption: "The REHDA Youth crowd at Takun Retreat Club", ratio: 3 / 2 },
      { src: "/images/events/rehda-youth-takun-retreat-nov-2026/00b-chan-leong-selfie.jpg", alt: "Chan Leong takes a smiling selfie with six fellow players in white sports attire by the terracotta wall at the pickleball courts", caption: "A courtside selfie between games", ratio: 4 / 3 },
      { src: "/images/events/rehda-youth-takun-retreat-nov-2026/01-chan-leong-courtside.jpg", alt: "Chan Leong with three other guests by the grass tennis court, drinks in hand", caption: "Courtside with friends", ratio: 3 / 2 },
      { src: "/images/events/rehda-youth-takun-retreat-nov-2026/02-welcome-remarks.jpg", alt: "A speaker holding a microphone gives remarks at the registration area", caption: "Welcome remarks to open the evening", ratio: 3 / 2 },
      { src: "/images/events/rehda-youth-takun-retreat-nov-2026/03-pickleball-rally.jpg", alt: "A guest leaps to return a high ball during a pickleball game on a terracotta court", caption: "Pickleball social play", ratio: 3 / 2 },
      { src: "/images/events/rehda-youth-takun-retreat-nov-2026/04-tennis-on-grass.jpg", alt: "Players on the grass tennis court framed by tall trees", caption: "Tennis on the grass court", ratio: 3 / 2 },
      { src: "/images/events/rehda-youth-takun-retreat-nov-2026/05-pickleball-crew.jpg", alt: "A group of players posing and cheering beside the pickleball net", caption: "No fixed teams, just good games", ratio: 3 / 2 },
      { src: "/images/events/rehda-youth-takun-retreat-nov-2026/06-chan-leong-dinner.jpg", alt: "Chan Leong smiling at the long dinner table with other guests", caption: "Dinner and conversation", ratio: 3 / 2 },
      { src: "/images/events/rehda-youth-takun-retreat-nov-2026/07-dinner-table.jpg", alt: "Guests leaning in and smiling around the dinner table", caption: "Catching up over the buffet", ratio: 3 / 2 },
      { src: "/images/events/rehda-youth-takun-retreat-nov-2026/08-rehda-youth.jpg", alt: "REHDA Youth roll-up banner on the lawn", caption: "Thank you, REHDA Youth", ratio: 2 / 3 },
    ],
  },

  {
    slug: "conclave-cmo-fireside-nov-2026",
    title: "Conclave: Fireside Dinner with a Regional CMO",
    tagline:
      "An evening of candid leadership lessons from a CMO who has spent well over a decade building one business.",
    description: [
      "Conclave brings leaders from marketing, consulting, finance, healthcare, tech and startups to one table for an honest conversation with a guest.",
      "This edition's guest was a regional CMO who joined as the very first marketing hire and grew with the business for well over a decade. The session ran under Chatham House rules, so here are the lessons rather than the quotes.",
      "**Nine lessons I took home:**",
      "- Will matters more than skill. Skill can be taught. Will can't.",
      "- Marketing is the art of building the business. Know the P&L, or you're just running campaigns.",
      "- Don't chase awards. Celebrate results, but when the team wins one, let them enjoy it.",
      "- Operate at your level. The more senior you get, the less your job is the campaign.",
      "- Write down what your role needs, then ask honestly whether you're still the right person for it.",
      "- You can't force growth on people. Help them see it for themselves, and help them hire better.",
      "- For some founders, the company is a calling. Respect it, and watch for burnout in yourself and your team.",
      "- There's a difference between objecting and standing in front of the bus.",
      "- Even at the top, the honest sentiment is: we could have done better.",
      "The conversation also went into AI and the future of large operational teams, brand crises on social media, and blending culture after an acquisition.",
      "Thank you to Akram for organising Conclave, and to our guest for the candour.",
    ],
    start: "2026-11-18T18:15:00+08:00",
    end: "2026-11-18T23:00:00+08:00",
    venueName: "Private dinner venue",
    audience: "Invite only",
    rsvp: { required: false },
    testimonials: false,
    gallery: [
      { src: "/images/events/conclave-cmo-fireside-nov-2026/00-community.jpg", alt: "Group photo of the Conclave attendees and the guest in front of the Conclave screen", caption: "The Conclave table, 18 November" },
      { src: "/images/events/conclave-cmo-fireside-nov-2026/10-mingling.jpg", alt: "Chan Leong chatting with another attendee before dinner", caption: "Before the session", ratio: 3 / 4 },
      { src: "/images/events/conclave-cmo-fireside-nov-2026/01-guest-speaking.jpg", alt: "The guest CMO answering a question with a microphone at the dinner table", caption: "Our guest in conversation", ratio: 3 / 4, focus: "55% 45%" },
      { src: "/images/events/conclave-cmo-fireside-nov-2026/02-guest-listening.jpg", alt: "The guest smiling while seated with other attendees along the table", caption: "Around the table", ratio: 3 / 4 },
      { src: "/images/events/conclave-cmo-fireside-nov-2026/07-chan-leong-sharing.jpg", alt: "Chan Leong speaking into a microphone at the dinner table", caption: "Chan Leong adding a view", ratio: 3 / 4 },
      { src: "/images/events/conclave-cmo-fireside-nov-2026/03-floor-question.jpg", alt: "An attendee standing with a microphone asking a question", caption: "Questions from the floor", ratio: 3 / 4 },
      { src: "/images/events/conclave-cmo-fireside-nov-2026/04-attendee-sharing.jpg", alt: "An attendee in a batik shirt sharing a view into the microphone", caption: "Everyone had a view to share", ratio: 3 / 4 },
      { src: "/images/events/conclave-cmo-fireside-nov-2026/08-chan-leong-listening.jpg", alt: "Chan Leong listening closely at the table, hand on chin", caption: "Taking it all in", ratio: 3 / 4 },
      { src: "/images/events/conclave-cmo-fireside-nov-2026/09-table-conversation.jpg", alt: "Chan Leong in conversation with a microphone while attendees beside him listen", caption: "The conversation goes round the table", ratio: 3 / 4 },
      { src: "/images/events/conclave-cmo-fireside-nov-2026/05-round-table.jpg", alt: "An attendee speaking while two others listen at the long table", caption: "Leaders from across industries", ratio: 3 / 4 },
      { src: "/images/events/conclave-cmo-fireside-nov-2026/06-after-the-session.jpg", alt: "Two attendees smiling for a selfie in front of the Conclave screen", caption: "Catching up after the session" },
    ],
  },

  {
    slug: "getting-started-with-ai",
    title: "Getting Started with AI: Real Use Cases for Real Businesses",
    tagline:
      "A practical intro to using AI across your whole business, with real examples you can copy.",
    description: [
      "Most people know AI is a big deal. Fewer know where to actually start.",
      "This is a hands-on session on how AI can be used across a business, not just in marketing. Chan Leong shares real use cases from running Skribble and SAMA day to day, and you get to try them yourself, then pick what fits your own work.",
      "**What we could explore hands-on:**",
      "- Contact card syncing and building directories",
      "- Automating repetitive workflows",
      "- Email triage, so your inbox stops running your day",
      "- Dashboards for finance, operations and performance",
      "- Reports and client portals",
      "- Social media management and content creation",
      "**Guest speaker: Thomas Au**",
      "Thomas is a creative director who helps marketing teams master AI content creation.",
      "His teaching blends professional film industry standards, creative direction principles, and the latest AI tools to deliver productivity outcomes.",
      "Whether you run a business, lead a team or work in marketing, operations or finance, you'll leave with something you can use the next day.",
      "Bring your laptop. And bring your messiest process.",
    ],
    start: "2026-10-29T14:00:00+08:00",
    end: "2026-10-29T16:00:00+08:00",
    venueName: "Skribble Office",
    venueAddress: "Unit E-15-02, Level 15, Plaza Mont Kiara, No. 2, Jalan Kiara, Mont Kiara, 50480 Kuala Lumpur",
    venueUrl: "https://www.google.com/maps/search/?api=1&query=Plaza+Mont+Kiara+No.+2+Jalan+Kiara+50480+Kuala+Lumpur",
    audience: "Business owners, team leads & professionals",
    fee: "Free",
    rsvp: { required: true, deadline: "2026-10-28T23:59:59+08:00" },
    poster: "/images/events/getting-started-with-ai-poster.jpg",
    gallery: [
      { src: "/images/events/getting-started-with-ai/02-packed-room.jpg", alt: "A full room of attendees facing the screen at the Skribble office", caption: "A full room at the Skribble office" },
      { src: "/images/events/getting-started-with-ai/03-thomas-demo.jpg", alt: "Guest speaker Thomas Au explaining an image workflow on screen", caption: "Thomas Au on AI content creation", ratio: 3 / 4 },
      { src: "/images/events/getting-started-with-ai/04-thomas-workflow.jpg", alt: "Thomas Au walking the room through a node-based image workflow", caption: "Walking through a node-based image workflow" },
      { src: "/images/events/getting-started-with-ai/05-chan-leong.jpg", alt: "Chan Leong presenting in front of the screen", caption: "Chan Leong on running a business with AI", ratio: 3 / 4 },
      { src: "/images/events/getting-started-with-ai/06-room-chan-leong.jpg", alt: "View from the back of the room during Chan Leong's segment", caption: "Real use cases from Skribble and SAMA" },
      { src: "/images/events/getting-started-with-ai/07-platforms.jpg", alt: "Chan Leong pointing at a slide while attendees watch", caption: "Two platforms, one vision", ratio: 3 / 4 },
      { src: "/images/events/getting-started-with-ai/08-question.jpg", alt: "An attendee asking a question from her seat", caption: "Questions from the floor", ratio: 3 / 4 },
      { src: "/images/events/getting-started-with-ai/09-audience.jpg", alt: "Attendees listening closely", caption: "Business owners, team leads and professionals" },
      { src: "/images/events/getting-started-with-ai/10-after.jpg", alt: "Chan Leong talking with an attendee after the session", caption: "Following up after the session", ratio: 3 / 4 },
      { src: "/images/events/getting-started-with-ai/11-networking.jpg", alt: "Attendees chatting in small groups after the session", caption: "Staying back to talk" },
      { src: "/images/events/getting-started-with-ai/01-class-photo.jpg", alt: "Group photo of the session attendees at the Skribble office", caption: "The 29 October class" },
    ],
  },

  {
    slug: "beyondfest-2026",
    title: "BeyondFest 2026",
    tagline: "Speaking at BeyondFest: one day in Kuala Lumpur for founders building a business worth selling.",
    description: [
      "BeyondFest 2026 is a one-day festival in Kuala Lumpur for founders building a business worth selling, not just a job with better hours.",
      "Teng Chan Leong joins as Speaker 4 of 19, sharing the story of building two companies, Skribble and SAMA, with real numbers.",
      "Passes, the full speaker line-up and the programme are on the official event website.",
    ],
    start: "2026-11-13T09:00:00+08:00",
    end: "2026-11-13T18:00:00+08:00",
    timeTbc: true,
    venueName: "Greybox GMBB",
    venueAddress: "Bukit Bintang, Kuala Lumpur",
    venueUrl: "https://www.google.com/maps/search/?api=1&query=Greybox+GMBB+Bukit+Bintang+Kuala+Lumpur",
    audience: "Founders",
    rsvp: { required: false },
    externalUrl: "https://www.thebeyondfest.com",
    externalLabel: "Get passes on thebeyondfest.com",
    promoCode: "BF26SAMA15",
    promoNote: "15% off your pass",
    poster: "/images/events/beyondfest-2026-poster.jpg",
    gallery: [
      { src: "/images/events/beyondfest-2026/01-group-photo.jpg", alt: "BeyondFest 2026 group photo on stage at Greybox GMBB", caption: "BeyondFest 2026 at Greybox GMBB", ratio: 1600 / 967 },
      { src: "/images/events/beyondfest-2026/03-panel-eavesdrop.jpg", alt: "The Eavesdrop panel on stage with Teng Chan Leong, Nur Farzana, Sofea Mastan and moderator Kristina Gazi, speaker cards on the screen", caption: "On stage for the Eavesdrop panel on content and communications", ratio: 1600 / 1067 },
      { src: "/images/events/beyondfest-2026/04-keynote-system-and-soul.jpg", alt: "The host on stage in front of a slide reading System is what you build, soul is what you nourish", caption: "System and Soul, the theme of the day", ratio: 1600 / 1141 },
      { src: "/images/events/beyondfest-2026/05-chan-leong-panel.jpg", alt: "Teng Chan Leong speaking into a microphone during the panel", caption: "Be real, and be consistent", ratio: 1600 / 1067 },
      { src: "/images/events/beyondfest-2026/06-audience-cheering.jpg", alt: "Audience members throwing their hands up and cheering in their seats", caption: "The crowd at Greybox GMBB", ratio: 1600 / 1067 },
      { src: "/images/events/beyondfest-2026/07-chan-leong-phone-demo.jpg", alt: "Teng Chan Leong holding up a phone towards the audience while speaking", caption: "Making it practical on stage", ratio: 1600 / 1067 },
      { src: "/images/events/beyondfest-2026/08-main-stage-panel.jpg", alt: "Wide shot of a four-person panel on the main stage with a full audience", caption: "A full room for the founder panels", ratio: 1600 / 1032 },
      { src: "/images/events/beyondfest-2026/09-chan-leong-on-stage.jpg", alt: "Teng Chan Leong gesturing while speaking, BeyondFest 2026 text on the screen behind", caption: "Use AI to edit, not to create", ratio: 1600 / 989 },
      { src: "/images/events/beyondfest-2026/10-energy-chair-lift.jpg", alt: "The host lifting a chair over his head and laughing during the energy break", caption: "Energy break, BeyondFest style", ratio: 1600 / 1187 },
      { src: "/images/events/beyondfest-2026/11-chan-leong-with-panelist.jpg", alt: "Teng Chan Leong seated on stage beside fellow panelist Nur Farzana", caption: "With fellow panelist Nur Farzana", ratio: 1600 / 1067 },
      { src: "/images/events/beyondfest-2026/12-energy-booster.jpg", alt: "The whole room on its feet with arms up during the Energy Booster session", caption: "Energy Booster: everyone on their feet", ratio: 1600 / 1112 },
      { src: "/images/events/beyondfest-2026/13-chan-leong-making-a-point.jpg", alt: "Teng Chan Leong making a point with both hands while holding the microphone", caption: "Belonging beats attention", ratio: 1600 / 1067 },
      { src: "/images/events/beyondfest-2026/02-speakers.jpg", alt: "Speakers and organisers in front of the BeyondFest banners", caption: "Speakers and organisers" },
      { src: "/images/events/beyondfest-2026/14-chan-leong-closing-thought.jpg", alt: "Teng Chan Leong raising a hand as he speaks on stage", caption: "On the Eavesdrop panel", ratio: 1600 / 1067 },
    ],
  },

  {
    slug: "the-franchise-insider-brand-edition",
    title: "The Franchise Insider: Brand Edition",
    tagline:
      "Malaysia's first event built for franchise brands: 100 brand owners, 10 roundtables, no sales pitches. Chan Leong spoke on cracking the Meta Ads code for 2027.",
    description: [
      "The Franchise Insider: Brand Edition brought 100 franchise brand owners to HELP University in Subang on 3 December 2026. It was a full day of stage sessions and facilitated roundtables, with one handpicked expert at every table and no sales pitches.",
      "**On stage: Cracking the Meta Ads Code for 2027**",
      "Chan Leong's morning session was on what now decides performance on Meta, and what franchise brands should do about it. The ideas the room took away:",
      "- **More money no longer wins.** Better creative does. Creative is the one lever brands still control.",
      "- **Let the market pick the winner.** Put many ads out, 200 or 2,000, and let the results show what works. No single person or team can review every ad.",
      "- **Your brand guideline has a new reader.** Write brand guidelines for the AI agents that produce your ads, not only for people.",
      "- **Consistent brand, different creative.** Consistency matters for branding; differentiation matters at the point of conversion. The skill is balancing the two.",
      "- **Reviews beat your website.** Nobody picks a restaurant from its website. They decide from reviews on social.",
      "- **From the Q&A:** the cheapest leads on Meta are the ones you earn without running ads.",
      "**In the afternoon: Table 05**",
      "Chan Leong facilitated Table 05, \"Brand fund vs local marketing: who pays, who controls?\", in both roundtable rounds.",
      "Organised by MYFranchiseGuide with the Malaysian Franchise Association (MFA). Skribble was a Gold Partner, alongside HELP University, RakanSales, Gamuda, LPP Law and USEA.",
    ],
    start: "2026-12-03T09:00:00+08:00",
    end: "2026-12-03T17:30:00+08:00",
    venueName: "HELP University",
    venueAddress: "Subang campus",
    venueUrl: "https://www.google.com/maps/search/?api=1&query=HELP+University+Subang+Jaya",
    audience: "Franchise brand owners & senior teams",
    rsvp: { required: false },
    testimonials: false,
    externalUrl: "https://asiafranchiseguide.com/tfi-brand-edition",
    externalLabel: "Organiser's event page",
    poster: "/images/events/franchise-insider-brand-edition-poster.jpg",
    posterRatio: 0.75,
    video: {
      src: "/videos/tfi-brand-edition-recap.mp4",
      poster: "/images/speaking/tfi-brand-edition-recap.jpg",
      title: "The day in 90 seconds",
      subtitle: "Six ideas from Cracking the Meta Ads Code for 2027",
    },
    gallery: [
      { src: "/images/events/franchise-insider-brand-edition/07-cracking-the-code.jpg", alt: "Teng Chan Leong on stage at HELP University in front of a screen reading Cracking the Meta Ads Code for 2027", caption: "Cracking the Meta Ads Code for 2027" },
      { src: "/images/events/franchise-insider-brand-edition/08-mid-talk.jpg", alt: "Chan Leong mid-gesture on stage beside The Franchise Insider lectern", caption: "Mid-talk at HELP University" },
      { src: "/images/events/franchise-insider-brand-edition/09-every-malaysian-on-social.jpg", alt: "Chan Leong in front of a slide reading Practically every Malaysian is on social", caption: "Practically every Malaysian is on social" },
      { src: "/images/events/franchise-insider-brand-edition/03-the-market-decides.jpg", alt: "Chan Leong gesturing towards a slide on stage", caption: "Let the market pick the winner" },
      { src: "/images/events/franchise-insider-brand-edition/04-brand-guidelines.jpg", alt: "Chan Leong walking the stage mid-talk", caption: "Brand guidelines for AI to read" },
      { src: "/images/events/franchise-insider-brand-edition/05-qa.jpg", alt: "Chan Leong taking questions in front of a slide with a LinkedIn QR code", caption: "Q&A" },
      { src: "/images/events/franchise-insider-brand-edition/10-intro-slide.jpg", alt: "Chan Leong on stage beside his introduction slide listing Skribble Group, SAMA and his awards", caption: "Hi, I'm Chan Leong", ratio: 3 / 4 },
      { src: "/images/events/franchise-insider-brand-edition/11-be-the-same-be-different.jpg", alt: "Chan Leong presenting a pink and teal slide reading Be the same and Be different", caption: "Branding says be the same. The algorithm says be different.", ratio: 3 / 4 },
      { src: "/images/events/franchise-insider-brand-edition/01-group.jpg", alt: "About thirty speakers and partners in front of The Franchise Insider backdrop", caption: "Speakers and partners" },
      { src: "/images/events/franchise-insider-brand-edition/06-group-tall.jpg", alt: "Group photo of the day's speakers and partners in the hall", caption: "Thank you, MFA and MYFranchiseGuide", ratio: 3 / 4 },
    ],
  },

  /* Past events */
  {
    slug: "seoul-business-mission-nov-2026",
    title: "Seoul Business Mission 2026",
    tagline:
      "Four days in Seoul with the Skribble team, meeting Korean trade bodies, investors and partners on moving brands between Korea and Southeast Asia.",
    description: [
      "In November 2026 Chan Leong led a six-person Skribble delegation to Seoul, at the invitation of SnE Company, the Korean agri-tech firm Skribble supports on its entry into Malaysia.",
      "Over four days the team met trade associations, investors, consultants and Malaysia's trade office in Korea, all around one question: how to help brands move in both directions, Korean brands into Southeast Asia and Malaysian brands into Korea. Chan Leong also introduced SAMA, the Strategic Asia Marketing Alliance, as a regional partner for Korean companies looking south.",
      "**Who we met**",
      "- **SnE Company**, our hosts, at their Seoul office",
      "- **MATRADE Seoul**, the Malaysia Trade & Investment Centre at the Embassy of Malaysia, on government support for cross-border brands",
      "- **KOIMA**, the Korea Importers Association, organisers of the Korea Import Expo (KIE 2027 at COEX, 30 June to 2 July 2027)",
      "- **KAR**, introduced through MATRADE Seoul",
      "- **HBT Consulting**, who bring Korean F&B and retail brands to Malaysia",
      "- **Artyz**, which runs Korea and Japan business programmes",
      "- **Bigbang Angels** and **Pancras Partners**, on supporting startups entering Southeast Asia and Korea",
      "- **Bgood**, our Korean partner, who opened several of these doors",
      "**What comes next**",
      "Follow-ups are under way with MATRADE Seoul, KOIMA and KAR, and Malaysian companies interested in exhibiting at KIE 2027 can reach out to Skribble.",
    ],
    start: "2026-11-09T06:30:00+09:00",
    end: "2026-11-12T11:00:00+09:00",
    dateLabel: "9 – 12 November 2026",
    timeLabel: "Four days",
    venueName: "Seoul, South Korea",
    venueAddress: "Gangnam and Jongno",
    audience: "Skribble delegation",
    rsvp: { required: false },
    testimonials: false,
    poster: "/images/events/korea-2026/01-matrade-seoul.jpg",
    posterRatio: 4 / 3,
    gallery: [
      { src: "/images/events/korea-2026/01-matrade-seoul.jpg", alt: "The Skribble delegation with the MATRADE Seoul team at the Embassy of Malaysia", caption: "With MATRADE Seoul at the Embassy of Malaysia" },
      { src: "/images/events/korea-2026/02-sne-office.jpg", alt: "The Skribble team with SnE Company staff holding SNE signs in their office", caption: "At the SnE Company office" },
      { src: "/images/events/korea-2026/03-global-startup-center.jpg", alt: "The group in front of a curved screen reading Welcome to Global Startup Center", caption: "Global Startup Center, Seoul" },
      { src: "/images/events/korea-2026/04-k-startup-wall.jpg", alt: "The group pointing at Southeast Asian flags on the K-Startup Grand Challenge world map", caption: "Pointing south at the K-Startup Grand Challenge wall" },
      { src: "/images/events/korea-2026/05-handshake.jpg", alt: "Two men shaking hands in front of the K-Startup Grand Challenge map", caption: "Shaking on it" },
      { src: "/images/events/korea-2026/06-gift-exchange.jpg", alt: "Two men exchanging gift bags in a meeting room", caption: "Exchanging gifts with our hosts", ratio: 3 / 4 },
      { src: "/images/events/korea-2026/07-working-session.jpg", alt: "Around a meeting table with laptops and coffee", caption: "Working session in Seoul" },
      { src: "/images/events/korea-2026/12-heads-down.jpg", alt: "The team working on laptops around a long meeting table", caption: "Heads down between meetings" },
      { src: "/images/events/korea-2026/08-team-photo.jpg", alt: "Nine people making finger-heart gestures outside a meeting room", caption: "After the session" },
      { src: "/images/events/korea-2026/10-dinner.jpg", alt: "Group selfie with Korean hosts around a dinner table", caption: "Dinner with our Korean hosts" },
      { src: "/images/events/korea-2026/11-lunch.jpg", alt: "The team at lunch over bowls of samgyetang", caption: "Samgyetang lunch" },
      { src: "/images/events/korea-2026/09-gwanghwamun.jpg", alt: "Team selfie in front of Gwanghwamun gate", caption: "Gwanghwamun, between meetings", ratio: 3 / 4 },
    ],
  },

  {
    slug: "sme-ceo-forum-2026",
    title: "SME CEO Forum 2026",
    tagline: "Panellist: Future-Proofing Your Business with AI and Tech.",
    description: [
      "The SME CEO Forum 2026, organised by SAMENTA (Small and Medium Enterprises Association), ran under the theme \"The SME Structural Pivot: From Survival to Greatness\".",
      "Teng Chan Leong joined as a panellist on Panel II, Future-Proofing Your Business with AI and Tech, alongside sessions on ESG and global market access, a policy makers vs SMEs dialogue, and real lessons in scaling to greatness.",
    ],
    start: "2026-10-21T09:00:00+08:00",
    end: "2026-10-21T17:00:00+08:00",
    timeLabel: "9:00 AM onwards · Panel II at 12:15 PM",
    venueName: "PJPAC",
    venueAddress: "Petaling Jaya Performing Arts Center, Petaling Jaya",
    venueUrl: "https://www.google.com/maps/search/?api=1&query=Petaling+Jaya+Performing+Arts+Centre",
    audience: "SME owners & CEOs",
    rsvp: { required: false },
    externalUrl: "https://ceoforum.asia",
    externalLabel: "Event website",
    poster: "/images/events/sme-ceo-forum-2026-poster.jpg",
    posterRatio: 1,
    gallery: [
      { src: "/images/events/sme-ceo-forum-2026/01-panel-stage.jpg", alt: "Panel II on stage under the Future-Proofing Your Business with AI and Tech screen", caption: "Panel II: Future-Proofing Your Business with AI and Tech", focus: "50% 85%" },
      { src: "/images/events/sme-ceo-forum-2026/02-hall.jpg", alt: "View of the panel from the audience at PJPAC", caption: "The hall at PJPAC", ratio: 3 / 4 },
      { src: "/images/events/sme-ceo-forum-2026/03-panel-speaking.jpg", alt: "Panellists on stage, one speaking into a microphone", caption: "On the panel", ratio: 3 / 4 },
      { src: "/images/events/sme-ceo-forum-2026/05-backdrop.jpg", alt: "Three people at the SME CEO Forum 2026 backdrop", caption: "At the SME CEO Forum 2026 backdrop" },
      { src: "/images/events/sme-ceo-forum-2026/04-panel-closeup.jpg", alt: "Close-up of the panellists on stage", caption: "Talking AI for SMEs", ratio: 3 / 4 },
    ],
  },
];

export const isPast = (e: SiteEvent, now = new Date()) =>
  new Date(e.end).getTime() < now.getTime();

export const rsvpOpen = (e: SiteEvent, now = new Date()) =>
  e.rsvp.required &&
  !isPast(e, now) &&
  (!e.rsvp.deadline || new Date(e.rsvp.deadline).getTime() >= now.getTime());

export function splitEvents(now = new Date()) {
  const upcoming = events
    .filter((e) => !isPast(e, now))
    .sort((a, b) => +new Date(a.start) - +new Date(b.start));
  const past = events
    .filter((e) => isPast(e, now))
    .sort((a, b) => +new Date(b.start) - +new Date(a.start));
  return { upcoming, past };
}

export const getEvent = (slug: string) => events.find((e) => e.slug === slug);

const TZ = "Asia/Kuala_Lumpur";

export const fmtDate = (iso: string) =>
  new Intl.DateTimeFormat("en-GB", {
    weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: TZ,
  }).format(new Date(iso));

export const fmtTime = (iso: string) =>
  new Intl.DateTimeFormat("en-US", {
    hour: "numeric", minute: "2-digit", timeZone: TZ,
  }).format(new Date(iso));

export const dateParts = (iso: string) => {
  const d = new Date(iso);
  const f = (o: Intl.DateTimeFormatOptions) =>
    new Intl.DateTimeFormat("en-GB", { ...o, timeZone: TZ }).format(d);
  return {
    day: f({ day: "2-digit" }), month: f({ month: "short" }).toUpperCase(), year: f({ year: "numeric" }),
    weekday: f({ weekday: "short" }).toUpperCase(),
  };
};

/** "Today", "Tomorrow", "In 11 days" or "In 3 weeks", counted in Malaysia calendar days. Null once it has started. */
export const countdown = (iso: string, now = new Date()) => {
  const day = (d: Date) => new Intl.DateTimeFormat("en-CA", { timeZone: TZ }).format(d);
  const days = Math.round((+new Date(day(new Date(iso))) - +new Date(day(now))) / 86_400_000);
  if (days < 0) return null;
  if (days === 0) return "Today";
  if (days === 1) return "Tomorrow";
  if (days < 21) return `In ${days} days`;
  return `In ${Math.round(days / 7)} weeks`;
};

/** Google Calendar "add event" link. */
export function calendarUrl(e: SiteEvent) {
  const z = (iso: string) => new Date(iso).toISOString().replace(/[-:]|\.\d{3}/g, "");
  const p = new URLSearchParams({
    action: "TEMPLATE",
    text: e.title,
    dates: `${z(e.start)}/${z(e.end)}`,
    details: e.tagline,
    location: e.venueUrl ?? e.venueName,
  });
  return `https://calendar.google.com/calendar/render?${p}`;
}
