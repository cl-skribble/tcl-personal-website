"use client";

import { useRef, useState } from "react";

/**
 * A talk clip. Portrait (9:16) by default; `landscape` makes it a wide 16:9 feature.
 * The overlay starts playback; once playing, the native controls take over (pause brings the overlay back).
 */
export default function VideoCard({
  src, title, subtitle, poster, landscape = false, eyebrow = "Latest talk",
}: { src: string; title: string; subtitle: string; poster?: string; landscape?: boolean; eyebrow?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  const play = () => { ref.current?.play(); };

  return (
    <div className={`group relative rounded-2xl overflow-hidden bg-catalyst-navy border transition-colors ${
      landscape ? "border-catalyst-blue/30 hover:border-blueprint-cyan/60" : "border-catalyst-blue/15 hover:border-catalyst-blue/35"
    }`}>
      <video ref={ref} src={src} poster={poster} controls={playing}
        className={`w-full object-cover ${landscape ? "aspect-video" : "aspect-[9/16]"}`}
        playsInline preload="metadata"
        onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onEnded={() => setPlaying(false)}/>
      {!playing && (
        <button type="button" onClick={play} aria-label={`Play: ${title}`}
          className="absolute inset-0 w-full cursor-pointer bg-catalyst-navy/45 flex items-center justify-center group-hover:bg-catalyst-navy/30 transition-colors">
          <span className={`rounded-full bg-warm-white/90 flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform border border-catalyst-blue/20 ${landscape ? "w-14 h-14 sm:w-20 sm:h-20 -translate-y-6 sm:translate-y-0" : "w-14 h-14"}`}>
            <svg className={`${landscape ? "w-5 h-5 sm:w-7 sm:h-7" : "w-5 h-5"} text-catalyst-navy translate-x-0.5`} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M8 5v14l11-7z"/>
            </svg>
          </span>
          <span className={`absolute bottom-0 left-0 right-0 text-left bg-gradient-to-t from-catalyst-navy/95 to-transparent ${landscape ? "p-4 sm:p-8" : "p-4"}`}>
            {landscape && <span className="block text-blueprint-cyan text-xs font-semibold uppercase tracking-[0.2em] mb-1 sm:mb-2">{eyebrow}</span>}
            <span className={`block text-warm-white font-semibold leading-tight ${landscape ? "text-base sm:text-2xl font-black" : "text-sm"}`}>{title}</span>
            <span className={`text-warm-white/60 mt-0.5 ${landscape ? "hidden sm:block text-sm" : "block text-xs"}`}>{subtitle}</span>
          </span>
        </button>
      )}
    </div>
  );
}
