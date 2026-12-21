"use client";

import { motion, useScroll, useTransform } from "motion/react";
import Image, { type StaticImageData } from "next/image";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

type Item = { src: StaticImageData; alt: string; caption: string; wide?: boolean };

const intro = "Balades, baignades, travail en forêt : la vie au centre, entre deux séances.";

/**
 * Galerie « Sur le terrain » : sur grand écran, les photos défilent à l'horizontale
 * pendant que l'on fait défiler la page. Chaque photo glisse aussi légèrement dans son
 * cadre (parallaxe) : uniquement des transform, sans coût de rendu.
 */
export function HorizontalGallery({ items }: { items: Item[] }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const trackRef = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);

  useEffect(() => {
    const measure = () => {
      const track = trackRef.current;
      if (track) setDistance(Math.max(0, track.scrollWidth - window.innerWidth + 64));
    };
    measure();
    const observer = new ResizeObserver(measure);
    if (trackRef.current) observer.observe(trackRef.current);
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  const x = useTransform(scrollYProgress, [0.05, 0.95], [0, -distance]);
  const innerX = useTransform(scrollYProgress, [0, 1], ["5%", "-5%"]);

  return (
    <>
      {/* Grand écran : défilement horizontal piloté par le scroll */}
      <section ref={ref} className="relative hidden h-[340vh] bg-forest-950 text-cream lg:block">
        <div className="sticky top-0 flex h-svh flex-col justify-center overflow-hidden pt-16">
          <div className="mx-auto mb-12 flex w-full max-w-site items-end justify-between gap-10 px-8 xl:px-12">
            <h2 className="font-serif text-[clamp(2.4rem,5vw,4.25rem)] leading-none">
              Le quotidien de la meute.
            </h2>
            <p className="max-w-sm text-cream/60">{intro}</p>
          </div>
          <motion.div
            ref={trackRef}
            style={{ x }}
            className="flex w-max items-center gap-8 pl-[max(2rem,calc((100vw-var(--container-site))/2+2rem))] xl:pl-[max(3rem,calc((100vw-var(--container-site))/2+3rem))]"
          >
            {items.map((item, i) => (
              <figure
                key={item.caption}
                className={cn(
                  "relative h-[58vh] shrink-0 overflow-hidden rounded-site bg-forest-900 shadow-deep",
                  item.wide ? "w-[46vw]" : "w-[28vw]",
                  // Quinconce : une photo plus haute, une plus basse
                  i % 2 === 0 ? "-translate-y-5" : "translate-y-5",
                )}
              >
                <motion.div style={{ x: innerX }} className="absolute inset-y-0 -inset-x-[7%]">
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes={item.wide ? "54vw" : "34vw"}
                    className="object-cover"
                  />
                </motion.div>
                <figcaption className="absolute inset-x-0 bottom-0 bg-linear-to-t from-forest-950/85 via-forest-950/30 to-transparent px-7 pt-24 pb-6 font-serif text-2xl leading-tight">
                  {item.caption}
                </figcaption>
              </figure>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Mobile / tablette : carrousel tactile */}
      <section className="bg-forest-950 py-20 text-cream lg:hidden">
        <div className="px-5 md:px-8">
          <h2 className="font-serif text-5xl leading-none">Le quotidien de la meute.</h2>
          <p className="mt-5 max-w-md text-cream/60">{intro}</p>
        </div>
        <div
          className="mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-10 md:px-8"
          data-lenis-prevent
        >
          {items.map((item) => (
            <figure
              key={item.caption}
              className="relative aspect-4/5 w-[78vw] shrink-0 snap-start overflow-hidden rounded-site bg-forest-900 shadow-deep md:w-[45vw]"
            >
              <Image src={item.src} alt={item.alt} fill sizes="80vw" className="object-cover" />
              <figcaption className="absolute inset-x-0 bottom-0 bg-linear-to-t from-forest-950/85 to-transparent px-5 pt-16 pb-5 font-serif text-xl leading-tight">
                {item.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
    </>
  );
}
