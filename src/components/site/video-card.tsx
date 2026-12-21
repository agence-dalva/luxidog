"use client";

import { Play } from "lucide-react";
import { useRef, useState } from "react";
import type { Video } from "@/lib/media";
import { cn } from "@/lib/utils";

/** Vidéo légère : seule l'affiche est chargée, la vidéo démarre au clic. */
export function VideoCard({
  video,
  className,
  showCaption = true,
}: {
  video: Video;
  className?: string;
  showCaption?: boolean;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  return (
    <figure className={cn("group", className)}>
      <div
        className="relative overflow-hidden rounded-site bg-black shadow-photo"
        style={{ aspectRatio: `${video.width} / ${video.height}` }}
      >
        <video
          ref={ref}
          src={video.src}
          poster={video.poster}
          preload="none"
          playsInline
          controls={playing}
          onPause={() => ref.current?.ended && setPlaying(false)}
          className="absolute inset-0 size-full object-contain"
        />
        {!playing && (
          <button
            type="button"
            onClick={() => {
              setPlaying(true);
              void ref.current?.play();
            }}
            className="absolute inset-0 flex flex-col justify-end bg-linear-to-t from-forest-950/80 via-forest-950/10 to-transparent p-5 text-left text-cream"
            aria-label={`Lire la vidéo : ${video.title}`}
          >
            <span className="absolute top-1/2 left-1/2 grid size-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-cream/15 backdrop-blur-md transition-all duration-500 group-hover:scale-110 group-hover:bg-fauve">
              <Play className="size-6 translate-x-0.5 fill-current" />
            </span>
            <span className="font-serif text-2xl leading-tight">{video.title}</span>
          </button>
        )}
      </div>
      {showCaption && <figcaption className="mt-3 text-sm text-muted-foreground">{video.caption}</figcaption>}
    </figure>
  );
}
