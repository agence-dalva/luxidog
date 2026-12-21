"use client";

import { EyeOff } from "lucide-react";
import Image, { type StaticImageData } from "next/image";
import { useState } from "react";
import { cn } from "@/lib/utils";

/** Image choquante (morsure) floutée par défaut, révélée à la demande. */
export function SensitiveImage({
  src,
  alt,
  className,
}: {
  src: StaticImageData;
  alt: string;
  className?: string;
}) {
  const [revealed, setRevealed] = useState(false);
  return (
    <div className={cn("relative overflow-hidden rounded-site bg-forest-900 shadow-photo", className)}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(min-width: 1024px) 25vw, 50vw"
        className={cn(
          "object-cover transition-[filter,transform] duration-700",
          !revealed && "scale-110 blur-2xl",
        )}
      />
      {!revealed && (
        <button
          type="button"
          onClick={() => setRevealed(true)}
          className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-forest-950/40 p-4 text-center text-sm text-cream"
        >
          <EyeOff className="size-5" />
          <span className="font-medium">Image sensible</span>
          <span className="text-xs text-cream/70">Cliquer pour afficher</span>
        </button>
      )}
    </div>
  );
}
