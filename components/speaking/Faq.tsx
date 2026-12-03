"use client";

import { Collapsible, CollapsibleGroup } from "@astryxdesign/core/Collapsible";

/** Speaking FAQ as an accordion: one answer open at a time, the first open by default. */
export default function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <CollapsibleGroup type="single" defaultValue="faq-0" hasDividers density="spacious" className="faq border-y border-white/10">
      {items.map((f, i) => (
        <Collapsible key={f.q} value={`faq-${i}`}
          trigger={<span className="text-white font-semibold text-[17px] leading-snug">{f.q}</span>}>
          <p className="text-base text-white/75 leading-relaxed max-w-2xl pb-2">{f.a}</p>
        </Collapsible>
      ))}
    </CollapsibleGroup>
  );
}
