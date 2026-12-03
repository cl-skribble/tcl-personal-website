import { Token } from "@astryxdesign/core/Token";
import type { Article } from "@/lib/insights";
import { fmtArticleDate, readingMinutes, topics } from "@/lib/insights";

export default function ArticleCard({ a, headingLevel = "h2" }: { a: Article; headingLevel?: "h2" | "h3" }) {
  const H = headingLevel;
  return (
    <article className="group relative flex flex-col rounded-2xl border border-white/10 bg-white/[0.03] p-6 sm:p-7 transition-all duration-300 hover:-translate-y-1 hover:border-blueprint-cyan/60 hover:bg-white/[0.05] hover:shadow-[0_18px_50px_-24px_rgba(14,165,233,0.5)] focus-within:border-blueprint-cyan/60">
      <div className="relative z-10 flex flex-wrap items-center gap-2 mb-5">
        {a.topics.map((t, i) => (
          <Token key={t} size="sm" href={`/insights/topic/${t}`} color={i === 0 ? "blue" : "default"} label={topics[t].label} />
        ))}
      </div>
      <p className="text-white/60 text-xs font-semibold uppercase tracking-[0.18em] mb-2">
        <time dateTime={a.published}>{fmtArticleDate(a.published)}</time>
        <span className="mx-2">·</span>
        {readingMinutes(a)} min read
      </p>
      <H className="font-display font-extrabold uppercase tracking-tight text-2xl sm:text-[1.7rem] leading-[1.05] text-white group-hover:text-blueprint-cyan transition-colors">
        <a href={`/insights/${a.slug}`} className="outline-none after:absolute after:inset-0 after:rounded-2xl focus-visible:after:ring-2 focus-visible:after:ring-blueprint-cyan">{a.title}</a>
      </H>
      <p className="text-white/65 text-[15px] leading-relaxed mt-3 line-clamp-4">{a.description}</p>
      <p aria-hidden="true" className="mt-auto pt-6 inline-flex items-center gap-2 text-sm font-semibold text-blueprint-cyan transition-all group-hover:gap-3">
        Read article <span>→</span>
      </p>
    </article>
  );
}
