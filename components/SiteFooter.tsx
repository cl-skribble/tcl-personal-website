import Image from "next/image";
import { Button } from "@astryxdesign/core/Button";
import { HStack } from "@astryxdesign/core/HStack";
import { BOOKING_EMAIL } from "@/lib/speaking";

const LINKEDIN = "https://linkedin.com/in/tengchanleong";

const columns = [
  {
    title: "Explore",
    links: [
      { label: "Home", href: "/" },
      { label: "About", href: "/#about" },
      { label: "Insights", href: "/insights" },
      { label: "Press & media", href: "/press" },
      { label: "Awards", href: "/#awards" },
    ],
  },
  {
    title: "Work together",
    links: [
      { label: "Speaking", href: "/speaking" },
      { label: "Invite to speak", href: "/speaking#book" },
      { label: "Events", href: "/events" },
      { label: "Regional marketing", href: "/regional-marketing" },
      { label: "SAMA", href: "/#ventures" },
    ],
  },
  {
    title: "Contact",
    links: [
      { label: "Email", href: `mailto:${BOOKING_EMAIL}` },
      { label: "LinkedIn ↗", href: LINKEDIN, external: true },
      { label: "Insights RSS", href: "/insights/feed.xml" },
    ],
  },
];

/** Footer for inner pages: brand and call to action, three link columns, legal row. */
export default function SiteFooter() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#060e1c]">
      <div aria-hidden="true" className="absolute inset-0 blueprint-grid-fine opacity-40" />
      <div className="relative max-w-5xl mx-auto px-6 lg:px-8 pt-16 pb-10">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Image src="/images/cl-mark.png" alt="CL, Teng Chan Leong" width={44} height={44} className="object-contain" />
            <p className="mt-5 font-display font-extrabold uppercase text-2xl leading-tight text-white">
              Big ideas. Bold execution.<br /><span className="text-blueprint-cyan">Southeast Asia.</span>
            </p>
            <p className="mt-3 text-sm text-white/60 leading-relaxed max-w-xs">
              CEO of Skribble Group and founder of SAMA, based in Kuala Lumpur.
            </p>
            <HStack gap={3} wrap="wrap" className="mt-6">
              <Button href={`mailto:${BOOKING_EMAIL}?subject=${encodeURIComponent("Let's connect")}`} variant="primary" label="Let's connect" />
              <Button href={LINKEDIN} target="_blank" rel="noopener noreferrer me" variant="secondary" label="LinkedIn ↗" />
            </HStack>
          </div>

          {columns.map((c) => (
            <nav key={c.title} aria-label={c.title}>
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-blueprint-cyan">{c.title}</p>
              <ul className="space-y-2.5">
                {c.links.map((l) => (
                  <li key={l.href}>
                    <a href={l.href}
                      {...("external" in l && l.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="text-sm text-white/70 hover:text-white underline-offset-4 hover:underline transition-colors">
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-14 flex flex-col-reverse gap-4 border-t border-white/10 pt-6 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Teng Chan Leong. All rights reserved.</p>
          <p className="flex flex-wrap gap-x-6 gap-y-2">
            <a href="/privacy" className="hover:text-white transition-colors">Privacy</a>
            <a href="/terms" className="hover:text-white transition-colors">Terms</a>
            <a href="#top" className="hover:text-white transition-colors">Back to top ↑</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
