"use client";

import { ArrowDown } from "lucide-react";
import { motion, useScroll, useTransform } from "motion/react";
import Image from "next/image";
import { useRef } from "react";
import { HeroFade } from "@/components/site/hero-fade";
import { Eyebrow, LinkButton, Stars } from "@/components/site/primitives";
import { WordsReveal } from "@/components/site/reveal";
import { GoogleIcon } from "@/components/site/social-icons";
import { photos } from "@/lib/media";
import { site } from "@/lib/site";

export function HomeHero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section
      ref={ref}
      className="relative isolate flex min-h-svh items-end overflow-hidden bg-forest-950 text-cream"
    >
      <motion.div style={{ y }} className="absolute inset-0 -z-10 lg:left-[34%]">
        <div className="absolute inset-0">
          <Image
            src={photos.olivierDrogo}
            alt="Olivier, éducateur Luxi Dog, accroupi au bord d'un lac aux côtés de Drogo, son berger malinois"
            fill
            priority
            quality={90}
            sizes="(min-width: 1024px) 66vw, 100vw"
            className="object-cover object-[62%_40%]"
          />
        </div>
      </motion.div>
      <div className="absolute inset-0 -z-10 bg-linear-to-t from-forest-950 via-forest-950/40 to-forest-950/50" />
      <div className="absolute inset-0 -z-10 bg-linear-to-r from-forest-950/80 via-forest-950/30 to-transparent lg:hidden" />
      <div className="absolute inset-y-0 left-0 -z-10 hidden w-[56%] bg-linear-to-r from-forest-950 from-60% to-transparent lg:block" />

      <motion.div style={{ opacity }} className="mx-auto w-full max-w-site px-5 pt-32 pb-12 md:px-8 md:pb-16">
        <HeroFade>
          <Eyebrow tone="light">Éducateurs comportementalistes canins · Haute-Saône</Eyebrow>
        </HeroFade>

        <h1 className="mt-7 max-w-5xl font-serif text-[clamp(3.2rem,9vw,8rem)] leading-[0.92] tracking-[-0.02em]">
          <WordsReveal text="Votre chien a des choses à dire." delay={0.2} />
          <br />
          <span className="text-fauve-light italic">
            <WordsReveal text="Apprenons à l'écouter." delay={0.55} />
          </span>
        </h1>

        <div className="mt-10 flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <HeroFade delay={0.9}>
            <p className="max-w-lg text-lg text-cream/75">
              Formations d&apos;éducateur canin, pension de rééducation et accompagnement des
              maîtres : chez {site.name}, chaque chien est compris avant d&apos;être éduqué.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <LinkButton href="/formations">Devenir éducateur canin</LinkButton>
              <LinkButton href="/pension-reeducation" variant="outline-light">
                Pension & rééducation
              </LinkButton>
            </div>
          </HeroFade>

          <HeroFade delay={1.1}>
            <a
              href={site.socials.google}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 rounded-site border border-cream/15 bg-forest-950/40 px-5 py-4 backdrop-blur-md transition-colors hover:border-cream/30"
            >
              <span className="grid size-11 place-items-center rounded-full bg-cream">
                <GoogleIcon className="size-5" />
              </span>
              <span>
                <span className="flex items-center gap-2">
                  <span className="font-serif text-3xl leading-none">{site.rating.value}</span>
                  <Stars />
                </span>
                <span className="mt-1 block text-sm text-cream/60">
                  {site.rating.count} avis sur Google
                </span>
              </span>
            </a>
          </HeroFade>
        </div>

        <div className="mt-14 hidden items-center gap-3 text-xs tracking-[0.2em] text-cream/50 uppercase md:flex">
          <motion.span
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="grid size-9 place-items-center rounded-full border border-cream/20"
          >
            <ArrowDown className="size-4" />
          </motion.span>
          Découvrir
        </div>
      </motion.div>
    </section>
  );
}
