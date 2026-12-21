"use client";

import { motion, useScroll, useTransform } from "motion/react";
import Image from "next/image";
import { useRef } from "react";
import { HeroFade } from "@/components/site/hero-fade";
import { RotatingWords } from "@/components/site/rotating-words";
import { LinkButton, Stars } from "@/components/site/primitives";
import { WordsReveal } from "@/components/site/reveal";
import { GoogleIcon } from "@/components/site/social-icons";
import { photos } from "@/lib/media";
import { site } from "@/lib/site";
import { fr } from "@/lib/typo";

/**
 * En-tête de l'accueil : texte à gauche, photo encadrée à droite.
 * La photo n'occupe que 5 colonnes sur 12 du conteneur (1440 px) : elle reste nette,
 * même sur écran Retina, au lieu d'être étirée en plein écran.
 */
/** Éducation, rééducation, formation, pension, balades, comportement : les métiers de Luxi Dog. */
const taglineWords = [
  "l'éducation de votre chien.",
  "sa rééducation.",
  "votre formation d'éducateur.",
  "sa pension.",
  "vos balades canines.",
  "comprendre son comportement.",
];

export function HomeHero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  // Léger glissement de la photo dans son cadre (transform seul, sans coût de rendu)
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "10%"]);

  return (
    // Plein écran : la section fait la hauteur de la fenêtre (svh : stable sur mobile)
    <section ref={ref} className="relative flex min-h-svh flex-col overflow-hidden bg-background">
      <div className="mx-auto flex w-full max-w-site flex-1 flex-col gap-10 px-5 pt-28 pb-14 md:px-8 md:pt-32 xl:px-12 lg:grid lg:grid-cols-12 lg:items-center lg:gap-16 lg:pb-12">
        <div className="lg:col-span-7">
          <h1 className="font-serif text-[clamp(3rem,6.2vw,6rem)] leading-[0.95] tracking-[-0.02em] text-forest-900">
            <WordsReveal text="Votre chien a des choses à dire." delay={0.1} />
            <br />
            <span className="text-fauve-dark italic">
              <WordsReveal text="Apprenons à l'écouter." delay={0.45} />
            </span>
          </h1>

          <HeroFade delay={0.8}>
            {/* Les mots-clés du site, qui se relaient en fondu dans la phrase */}
            <p className="mt-8 font-serif text-[clamp(1.4rem,2.1vw,1.9rem)] leading-snug text-forest-900">
              En Haute-Saône, pour
              <br />
              <RotatingWords words={taglineWords} className="text-fauve-dark" />
            </p>
            <p className="mt-5 max-w-lg text-lg text-muted-foreground">
              {fr(
                `${site.team} accompagnent chiens et maîtres depuis leur centre de Saint-Barthélemy : chez ${site.name}, chaque chien est compris avant d'être éduqué.`,
              )}
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <LinkButton href="/formations">Devenir éducateur canin</LinkButton>
              <LinkButton href="/pension-reeducation" variant="outline-dark">
                Pension & rééducation
              </LinkButton>
            </div>
          </HeroFade>
        </div>

        {/* Photo carrée à côté du texte sur grand écran, plafonnée pour laisser respirer la section */}
        <div className="relative min-h-72 flex-1 lg:col-span-5 lg:aspect-square lg:max-h-[calc(100svh-14rem)] lg:min-h-80 lg:flex-none">
          <HeroFade delay={0.15} className="absolute inset-0">
            <div className="relative h-full overflow-hidden rounded-site bg-forest-900 shadow-photo">
              <motion.div style={{ y }} className="absolute -inset-y-[6%] inset-x-0">
                <Image
                  src={photos.olivierDrogo}
                  alt="Olivier, éducateur Luxi Dog, accroupi au bord d'un lac aux côtés de Drogo, son berger malinois"
                  fill
                  priority
                  quality={90}
                  // Cadre à hauteur de fenêtre : recadrée, la photo s'affiche bien plus large que
                  // le cadre (souvent ~80 % de l'écran). On demande donc la pleine largeur ; Next
                  // plafonne de toute façon à la taille de la source (2160 px).
                  sizes="(min-width: 1024px) 100vw, 200vw"
                  className="object-cover object-[62%_40%]"
                />
              </motion.div>
            </div>
          </HeroFade>

          {/* Note Google, posée à cheval sur la photo. Le conteneur est calé en bas de la photo :
              pendant l'animation (transform), c'est lui qui sert de repère à la carte. */}
          <HeroFade delay={1.05} className="absolute inset-x-0 bottom-0">
            <a
              href={site.socials.google}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute -bottom-8 left-4 flex items-center gap-4 rounded-site border border-border/60 bg-card px-5 py-4 shadow-card-hover transition-[translate] duration-500 hover:-translate-y-1 lg:-left-10"
            >
              <span className="grid size-11 place-items-center rounded-full bg-sand">
                <GoogleIcon className="size-5" />
              </span>
              <span>
                <span className="flex items-center gap-2">
                  <span className="font-serif text-3xl leading-none text-forest-900">{site.rating.value}</span>
                  <Stars />
                </span>
                <span className="mt-1 block text-sm text-muted-foreground">
                  {site.rating.count} avis sur Google
                </span>
              </span>
            </a>
          </HeroFade>
        </div>
      </div>
    </section>
  );
}
