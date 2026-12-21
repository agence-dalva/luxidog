"use client";

import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";
import { fr } from "@/lib/typo";

type Step = { title: string; text: string };

/**
 * Frise des étapes : grands chiffres italiques reliés par un fil qui se remplit
 * au défilement. Chaque étape « s'allume » quand le fil l'atteint.
 * Seuls transform et opacity sont animés.
 */
export function PensionTimeline({ steps }: { steps: Step[] }) {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });

  return (
    <ol ref={ref}>
      {steps.map((step, i) => (
        <TimelineStep key={step.title} step={step} index={i} total={steps.length} progress={scrollYProgress} />
      ))}
    </ol>
  );
}

function TimelineStep({
  step,
  index,
  total,
  progress,
}: {
  step: Step;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  // Instant où le fil atteint cette étape, puis la suivante
  const at = index / total;
  const next = (index + 1) / total;
  const lit = useTransform(progress, [at - 0.08, at], [0, 1]);
  const numberOpacity = useTransform(lit, [0, 1], [0.2, 1]);
  const cardOpacity = useTransform(lit, [0, 1], [0.45, 1]);
  const cardY = useTransform(lit, [0, 1], [12, 0]);
  const fill = useTransform(progress, [at, next], [0, 1]);
  const isLast = index === total - 1;

  return (
    <li className="relative grid grid-cols-[3.2rem_1fr] gap-5 pb-6 last:pb-0 md:grid-cols-[5rem_1fr] md:gap-8 md:pb-8">
      <div className="relative flex justify-center">
        <motion.span
          aria-hidden
          style={{ opacity: numberOpacity }}
          className="pr-[0.12em] font-serif text-5xl leading-none text-forest-900 italic md:text-7xl"
        >
          {index + 1}
        </motion.span>
        {/* Fil vers l'étape suivante : piste pâle + remplissage fauve */}
        {!isLast && (
          <span aria-hidden className="absolute top-16 -bottom-4 left-1/2 w-px -translate-x-1/2 md:top-22 md:-bottom-6">
            <span className="absolute inset-0 bg-forest-900/10" />
            <motion.span
              style={{ scaleY: fill }}
              className="absolute inset-0 origin-top bg-linear-to-b from-fauve to-fauve-dark"
            />
          </span>
        )}
      </div>
      <motion.div
        style={{ opacity: cardOpacity, y: cardY }}
        className="rounded-site border border-forest-900/5 bg-card p-6 shadow-photo md:p-8"
      >
        <h3 className="font-serif text-3xl leading-tight text-forest-950">{fr(step.title)}</h3>
        <p className="mt-2 text-forest-900/70">{fr(step.text)}</p>
      </motion.div>
    </li>
  );
}
