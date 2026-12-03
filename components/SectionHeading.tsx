/** Section heading used across inner pages: cyan rule + eyebrow, a large condensed title, optional intro and aside. */
export default function SectionHeading({
  eyebrow, title, intro, aside, id, muted = false,
}: {
  eyebrow?: string; title: React.ReactNode; intro?: React.ReactNode; aside?: React.ReactNode; id?: string; muted?: boolean;
}) {
  return (
    <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="max-w-3xl">
        {eyebrow && (
          <p className="mb-3 flex items-center gap-3 text-blueprint-cyan text-xs font-semibold uppercase tracking-[0.25em]">
            <span aria-hidden="true" className="h-px w-8 bg-blueprint-cyan" />
            {eyebrow}
          </p>
        )}
        <h2 id={id} className={`font-display font-extrabold uppercase tracking-tight leading-[0.95] text-4xl sm:text-5xl ${muted ? "text-white/75" : "text-white"}`}>
          {title}
        </h2>
        {intro && <p className="mt-4 text-white/65 text-[17px] leading-relaxed">{intro}</p>}
      </div>
      {aside && <div className="shrink-0 text-sm text-white/55">{aside}</div>}
    </div>
  );
}
