"use client";

import { MapPin } from "lucide-react";
import { useState } from "react";
import { site } from "@/lib/site";

/** Carte Google chargée seulement au clic : pas de cookies tiers sans action du visiteur. */
export function MapEmbed() {
  const [loaded, setLoaded] = useState(false);
  const query = encodeURIComponent(site.mapsQuery);

  return (
    <div className="relative aspect-[16/10] overflow-hidden rounded-site bg-forest-900 shadow-photo md:aspect-[21/9]">
      {loaded ? (
        <iframe
          title={`Plan d'accès ${site.name}`}
          src={`https://www.google.com/maps?q=${query}&output=embed`}
          className="absolute inset-0 size-full border-0 grayscale-[35%]"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      ) : (
        <button
          type="button"
          onClick={() => setLoaded(true)}
          className="group absolute inset-0 flex flex-col items-center justify-center gap-4 bg-[radial-gradient(circle_at_center,var(--color-forest-700),var(--color-forest-950))] text-cream"
        >
          <span className="grid size-16 place-items-center rounded-full bg-fauve text-forest-950 transition-transform duration-500 group-hover:scale-110">
            <MapPin className="size-7" />
          </span>
          <span className="font-serif text-3xl">Afficher le plan d&apos;accès</span>
          <span className="max-w-xs text-center text-sm text-cream/60">
            La carte est fournie par Google Maps et ne se charge qu&apos;avec votre accord.
          </span>
        </button>
      )}
    </div>
  );
}
