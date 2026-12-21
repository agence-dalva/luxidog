"use client";

import { motion, useScroll, useTransform } from "motion/react";
import Image from "next/image";
import { useRef } from "react";
import { HeroFade } from "@/components/site/hero-fade";
import { LinkButton, Stars } from "@/components/site/primitives";
import { WordsReveal } from "@/components/site/reveal";
import { GoogleIcon } from "@/components/site/social-icons";
import { photos } from "@/lib/media";
import { site } from "@/lib/site";
import { coverVw } from "@/lib/image-sizes";
import { fr } from "@/lib/typo";

/**
 * En-tête de l'accueil : texte à gauche, photo encadrée à droite.
 * La photo n'occupe que 5 colonnes sur 12 du conteneur (1440 px) : elle reste nette,
 * même sur écran Retina, au lieu d'être étirée en plein écran.
 */
export function HomeHero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  // Léger glissement de la photo dans son cadre (transform seul, sans coût de rendu)
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "10%"]);

  return (
    <section ref={ref} className="relative overflow-hidden bg-background">
      <div className="mx-auto grid max-w-site items-center gap-14 px-5 pt-28 pb-20 md:px-8 xl:px-12 md:pt-36 md:pb-28 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-7">
          <h1 className="font-serif text-[clamp(3rem,6.2vw,6rem)] leading-[0.95] tracking-[-0.02em] text-forest-900">
            <WordsReveal text="Votre chien a des choses à dire." delay={0.1} />
            <br />
            <span className="text-fauve-dark italic">
              <WordsReveal text="Apprenons à l'écouter." delay={0.45} />
            </span>
          </h1>

          <HeroFade delay={0.8}>
            <p className="mt-8 max-w-lg text-lg text-muted-foreground md:text-xl">
              {fr(
                `Formations d'éducateur canin, pension de rééducation et accompagnement des maîtres en Haute-Saône : chez ${site.name}, chaque chien est compris avant d'être éduqué.`,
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

        <div className="relative lg:col-span-5">
          <HeroFade delay={0.15}>
            <div className="relative aspect-4/3 overflow-hidden rounded-site bg-forest-900 shadow-photo lg:aspect-4/5">
              <motion.div style={{ y }} className="absolute -inset-y-[6%] inset-x-0">
                <Image
                  src={photos.olivierDrogo}
                  alt="Olivier, éducateur Luxi Dog, accroupi au bord d'un lac aux côtés de Drogo, son berger malinois"
                  fill
                  priority
                  quality={90}
                  // Photo paysage dans un cadre vertical : recadrée, elle s'affiche ~1,9× plus large que le cadre
                  sizes={`(min-width: 1024px) ${coverVw(photos.olivierDrogo, 4 / 5, 38)}vw, ${coverVw(photos.olivierDrogo, 4 / 3, 100)}vw`}
                  className="object-cover object-[62%_40%]"
                />
              </motion.div>
            </div>
          </HeroFade>

          {/* Note Google, posée à cheval sur la photo */}
          <HeroFade delay={1.05}>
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
