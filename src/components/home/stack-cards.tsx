"use client";

import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { fr } from "@/lib/typo";

type Item = { title: string; text: string };

/**
 * Cartes qui s'empilent au défilement (grand écran) : chaque carte reste collée
 * en haut, la suivante vient la recouvrir, et les cartes du dessous reculent
 * et s'assombrissent pour donner de la profondeur. Seuls transform et opacity
 * sont animés : aucun coût de mise en page.
 */
export function StackCards({ items }: { items: Item[] }) {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  // L'effet de pile n'existe qu'en grand écran (cartes sticky)
  const [stacked, setStacked] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const update = () => setStacked(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return (
    <ol ref={ref} className="space-y-6 lg:pb-[24vh]">
      {items.map((item, i) => (
        <StackCard
          key={item.title}
          item={item}
          index={i}
          total={items.length}
          progress={scrollYProgress}
          stacked={stacked}
        />
      ))}
    </ol>
  );
}

function StackCard({
  item,
  index,
  total,
  progress,
  stacked,
}: {
  item: Item;
  index: number;
  total: number;
  progress: MotionValue<number>;
  stacked: boolean;
}) {
  const start = index / total;
  const below = total - 1 - index; // nombre de cartes qui viendront la recouvrir
  const scale = useTransform(progress, [start, 1], [1, 1 - below * 0.03]);
  const shade = useTransform(progress, [start, 1], [0, Math.min(below * 0.1, 0.45)]);

  return (
    <li className="lg:sticky" style={{ top: `calc(7.5rem + ${index * 1.4}rem)` }}>
      <motion.div
        style={stacked ? { scale } : undefined}
        className="relative origin-top overflow-hidden rounded-site border border-cream/10 bg-forest-900 shadow-deep"
      >
        {/* Lumière chaude venant du coin, comme un rayon de fin de journée */}
        <div
          aria-hidden
          className="absolute inset-0 bg-[radial-gradient(110%_90%_at_0%_0%,rgb(224_164_108/0.16),transparent_55%),linear-gradient(to_bottom_right,var(--color-forest-800),var(--color-forest-900)_70%)]"
        />
        <div className="relative grid grid-cols-[3.5rem_1fr] items-start gap-6 p-8 md:grid-cols-[5.5rem_1fr] md:gap-8 md:p-12">
          <span
            aria-hidden
            className="bg-linear-to-b from-fauve-light to-fauve-dark bg-clip-text pr-[0.15em] font-serif text-6xl leading-[0.85] text-transparent italic md:text-8xl"
          >
            {index + 1}
          </span>
          <div className="pt-1 md:pt-3">
            <h3 className="font-serif text-3xl leading-tight md:text-4xl">{fr(item.title)}</h3>
            <p className="mt-3 max-w-lg text-cream/65">{fr(item.text)}</p>
          </div>
        </div>
        {stacked && (
          <motion.div
            aria-hidden
            style={{ opacity: shade }}
            className="pointer-events-none absolute inset-0 bg-forest-950"
          />
        )}
      </motion.div>
    </li>
  );
}
