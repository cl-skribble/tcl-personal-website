"use client";

import { Collapsible } from "@astryxdesign/core/Collapsible";

type Keynote = { title: string; tagline: string; tag: string; summary: string; takeaways: string[] };

/** Signature keynotes as numbered cards; the detail sits behind a "What audiences learn" toggle. */
export default function Topics({ keynotes }: { keynotes: Keynote[] }) {
  return (
    <ol className="grid gap-5 md:grid-cols-2">
      {keynotes.map((k, i) => (
        <li key={k.title}
          className={`group relative flex flex-col rounded-2xl border border-white/10 bg-catalyst-navy-l p-6 sm:p-7 transition-colors hover:border-blueprint-cyan/50 ${
            i === 0 ? "md:col-span-2" : ""
          }`}>
          <div className="flex items-start gap-5">
            <span aria-hidden="true" className="font-display font-extrabold text-5xl leading-none text-blueprint-cyan/35 group-hover:text-blueprint-cyan transition-colors tabular-nums">
              {String(i + 1).padStart(2, "0")}
            </span>
            <div className="min-w-0">
              <p className="text-blueprint-cyan text-xs font-semibold uppercase tracking-[0.2em] mb-2">{k.tag}</p>
              <h3 className="font-display font-extrabold uppercase tracking-tight text-white text-2xl sm:text-[1.75rem] leading-[1.05]">{k.title}</h3>
              <p className="text-white/65 mt-2 leading-relaxed">{k.tagline}</p>
            </div>
          </div>
          <div className="mt-5 border-t border-white/10 pt-2">
            <Collapsible defaultIsOpen={false}
              trigger={<span className="text-sm font-semibold text-blueprint-cyan">What audiences learn</span>}>
              <p className="text-[15px] text-white/75 leading-relaxed mb-4">{k.summary}</p>
              <ul className="space-y-2">
                {k.takeaways.map((t) => (
                  <li key={t} className="flex items-start gap-3 text-sm text-white/85">
                    <span aria-hidden="true" className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blueprint-cyan" />
                    {t}
                  </li>
                ))}
              </ul>
            </Collapsible>
          </div>
        </li>
      ))}
    </ol>
  );
}
