"use client";

import Image from "next/image";
import { useState } from "react";

type Props = { watchHref: string; embedUrl: string; poster: string; title: string };

// Shows our own cover photo, because YouTube's cover shows another speaker.
// The player loads on click. Without JavaScript the cover links to YouTube.
export default function TalkVideo({ watchHref, embedUrl, poster, title }: Props) {
  const [playing, setPlaying] = useState(false);

  return (
    <div className="relative aspect-video bg-panel rounded-sm overflow-hidden">
      {playing ? (
        <iframe
          src={embedUrl}
          title={`Video: ${title}`}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
          className="absolute inset-0 w-full h-full"
        />
      ) : (
        <a
          href={watchHref}
          onClick={(e) => {
            if (e.metaKey || e.ctrlKey || e.shiftKey) return;
            e.preventDefault();
            setPlaying(true);
          }}
          className="group absolute inset-0 block"
        >
          <Image
            src={poster}
            alt="Daniela Kinsella on stage at AWS re:Invent 2026"
            fill
            priority
            sizes="(max-width: 1024px) 90vw, 700px"
            className="object-cover"
          />
          <span className="absolute left-4 bottom-4 md:left-6 md:bottom-6 inline-flex items-center gap-2.5 px-4 py-2.5 md:px-5 md:py-3 rounded-full bg-accent text-ink text-sm md:text-base font-bold group-hover:bg-white transition-colors">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M6 3.5v17l14-8.5z" />
            </svg>
            Watch my part (15 min)
          </span>
        </a>
      )}
    </div>
  );
}
