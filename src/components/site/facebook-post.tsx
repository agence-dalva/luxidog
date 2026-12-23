"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

/**
 * Publication Facebook intégrée (plugin officiel « post.php »).
 * Facebook dessine le post à la largeur demandée dans l'URL (350 à 750 px) : on mesure
 * le conteneur pour ne jamais le couper sur mobile. Le visuel occupe un format 5:4.
 */
export function FacebookPost({ href, title, className }: { href: string; title: string; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  // Mesurée au montage : l'iframe n'est créée qu'une fois la place connue
  const [width, setWidth] = useState<number | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // Une seule mesure : recharger l'iframe à chaque redimensionnement serait pénible
    setWidth(Math.max(350, Math.min(500, Math.floor(el.clientWidth))));
  }, []);

  return (
    <div ref={ref} className={cn("w-full max-w-[500px]", className)}>
      <div className="aspect-5/4 w-full overflow-hidden rounded-site bg-forest-950 shadow-photo">
        {width && (
          <iframe
            src={`https://www.facebook.com/plugins/post.php?href=${encodeURIComponent(href)}&show_text=true&width=${width}`}
            title={title}
            width={width}
            height={Math.round(width * 0.8)}
            loading="lazy"
            scrolling="no"
            allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
            allowFullScreen
            className="block border-0"
          />
        )}
      </div>
    </div>
  );
}
