"use client";

import { motion, useScroll, useTransform } from "motion/react";
import Image, { type StaticImageData } from "next/image";
import { useEffect, useRef, useState } from "react";
import { Eyebrow } from "@/components/site/primitives";

type Item = { src: StaticImageData; alt: string; caption: string; wide?: boolean };

/** Galerie qui défile horizontalement pendant que l'on fait défiler la page (écrans larges). */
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

  return (
    <>
      {/* Grand écran : défilement horizontal piloté par le scroll */}
      <section ref={ref} className="relative hidden h-[320vh] bg-forest-950 text-cream lg:block">
        <div className="sticky top-0 flex h-svh flex-col justify-center overflow-hidden">
          <div className="mx-auto mb-10 w-full max-w-site px-8">
            <Eyebrow tone="light">Sur le terrain</Eyebrow>
            <h2 className="mt-5 font-serif text-[clamp(2.4rem,5vw,4.25rem)] leading-none">
              Le quotidien de la meute.
            </h2>
          </div>
          <motion.div ref={trackRef} style={{ x }} className="flex w-max gap-6 pl-[max(2rem,calc((100vw-var(--container-site))/2+2rem))]">
            {items.map((item) => (
              <figure key={item.caption} className="shrink-0">
                <div
                  className={`relative h-[56vh] overflow-hidden rounded-site ${item.wide ? "w-[52vw]" : "w-[30vw]"}`}
                >
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes={item.wide ? "52vw" : "30vw"}
                    placeholder="blur"
                    className="object-cover"
                  />
                </div>
                <figcaption className="mt-4 text-sm text-cream/60">{item.caption}</figcaption>
              </figure>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Mobile / tablette : carrousel tactile */}
      <section className="bg-forest-950 py-20 text-cream lg:hidden">
        <div className="px-5 md:px-8">
          <Eyebrow tone="light">Sur le terrain</Eyebrow>
          <h2 className="mt-5 font-serif text-5xl leading-none">Le quotidien de la meute.</h2>
        </div>
        <div
          className="mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 md:px-8"
          data-lenis-prevent
        >
          {items.map((item) => (
            <figure key={item.caption} className="w-[78vw] shrink-0 snap-start md:w-[45vw]">
              <div className="relative aspect-[4/5] overflow-hidden rounded-site">
                <Image src={item.src} alt={item.alt} fill sizes="80vw" placeholder="blur" className="object-cover" />
              </div>
              <figcaption className="mt-3 text-sm text-cream/60">{item.caption}</figcaption>
            </figure>
          ))}
        </div>
      </section>
    </>
  );
}
