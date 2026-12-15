import type { EventClip } from "@/lib/events";

/**
 * Short muted moments from an event: portrait loops that play inline, no sound, no controls.
 * Used alongside the photo gallery; the full recap with sound lives in the VideoCard at the top.
 */
export default function Clips({ clips }: { clips: EventClip[] }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
      {clips.map((c) => (
        <figure key={c.src} className="relative overflow-hidden rounded-xl border border-white/10 bg-white/[0.03]">
          <video
            src={c.src}
            poster={c.poster}
            className="block aspect-[9/16] w-full object-cover"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-label={c.alt}
          />
          {c.caption && (
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent px-3 pb-2.5 pt-8 text-[13px] text-white/90">
              {c.caption}
            </figcaption>
          )}
        </figure>
      ))}
    </div>
  );
}
