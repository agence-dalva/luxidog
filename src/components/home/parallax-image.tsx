"use client";

import { motion, useScroll, useTransform } from "motion/react";
import Image, { type StaticImageData } from "next/image";
import { useRef } from "react";
import { cn } from "@/lib/utils";

/** Image qui glisse légèrement dans son cadre au défilement. */
export function ParallaxImage({
  src,
  alt,
  className,
  sizes = "50vw",
  strength = 4,
  position,
}: {
  src: StaticImageData;
  alt: string;
  className?: string;
  sizes?: string;
  strength?: number;
  position?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [`-${strength}%`, `${strength}%`]);

  return (
    <div ref={ref} className={cn("relative overflow-hidden shadow-photo", className)}>
      <motion.div style={{ y }} className="absolute -inset-y-[5%] inset-x-0">
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          placeholder="blur"
          className="object-cover"
          style={position ? { objectPosition: position } : undefined}
        />
      </motion.div>
    </div>
  );
}
