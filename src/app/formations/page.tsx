import { Check } from "lucide-react";
import type { Metadata } from "next";
import { ParallaxImage } from "@/components/home/parallax-image";
import { CtaBand } from "@/components/site/cta-band";
import { Faq } from "@/components/site/faq";
import { PageHero } from "@/components/site/page-hero";
import { Eyebrow, LinkButton, SectionTitle } from "@/components/site/primitives";
import { Reveal, RevealGroup, RevealItem } from "@/components/site/reveal";
import { VideoCard } from "@/components/site/video-card";
import { formationFaq, formationModules } from "@/lib/content";
import { photos, videos } from "@/lib/media";

export const metadata: Metadata = {
  title: "Formation éducateur canin",
  description:
    "Devenez éducateur canin avec Luxi Dog : une formation concrète, ancrée dans le terrain, en Haute-Saône. Comportement, apprentissage, rééducation, pédagogie.",
};

const audiences = [
  {
    title: "Reconversion",
    text: "Vous voulez faire du chien votre métier et cherchez une formation solide, au contact du réel.",
  },
  {
    title: "Professionnels du chien",
    text: "Pension, élevage, toilettage, refuge, association : approfondissez votre lecture du comportement.",
  },
  {
    title: "Passionnés exigeants",
    text: "Vous voulez comprendre en profondeur le fonctionnement du chien et aller plus loin que l'éducation de base.",
  },
];

const promises = [
  "Une pédagogie fondée sur la pratique, avec de vrais chiens et de vraies problématiques",
  "Un suivi personnalisé tout au long de la formation",
  "Des cas concrets issus de notre pension de rééducation",
  "Un accompagnement par des éducateurs en activité",
];

export default function FormationsPage() {
  return (
    <>
      <PageHero
        eyebrow="Formation professionnelle"
        title="Devenez éducateur canin."
        intro="Une formation exigeante et concrète, pensée pour celles et ceux qui veulent faire du chien leur métier, ou exercer avec plus d'assurance."
        image={photos.reeducationRencontre}
        imagePosition="50% 18%"
      >
        <div className="mt-10 flex flex-wrap gap-3">
          <LinkButton href="/contact?sujet=formation#infos-pratiques">Nous contacter</LinkButton>
        </div>
      </PageHero>

      {/* Pour qui */}
      <section className="mx-auto max-w-site px-5 py-28 md:px-8 md:py-36">
        <div className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <Eyebrow>Pour qui ?</Eyebrow>
            <SectionTitle className="mt-5">Trois profils, une même passion.</SectionTitle>
          </Reveal>
          <RevealGroup className="grid gap-4 lg:col-span-7" stagger={0.1}>
            {audiences.map((a, i) => (
              <RevealItem
                key={a.title}
                className="group grid grid-cols-[3rem_1fr] gap-5 rounded-site border border-border bg-card p-7 transition-colors hover:border-fauve/50"
              >
                <span className="font-serif text-3xl text-fauve-dark">0{i + 1}</span>
                <div>
                  <h3 className="font-serif text-3xl">{a.title}</h3>
                  <p className="mt-2 text-muted-foreground">{a.text}</p>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* Programme */}
      <section className="grain relative bg-forest-950 text-cream">
        <div className="mx-auto max-w-site px-5 py-28 md:px-8 md:py-36">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <Reveal>
              <Eyebrow tone="light">Le programme</Eyebrow>
              <SectionTitle className="mt-5 max-w-2xl">
                Ce que vous allez <span className="text-fauve-light italic">apprendre.</span>
              </SectionTitle>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="max-w-sm text-cream/60">
                Chaque notion théorique est immédiatement mise en pratique sur notre terrain.
              </p>
            </Reveal>
          </div>
          <RevealGroup className="mt-16 grid gap-px overflow-hidden rounded-site bg-cream/10 md:grid-cols-2 lg:grid-cols-3">
            {formationModules.map((m, i) => (
              <RevealItem key={m.title} className="group bg-forest-950 p-8 transition-colors duration-500 hover:bg-forest-900 md:p-10">
                <span className="font-serif text-xl text-fauve-light">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-10 font-serif text-3xl leading-tight">{m.title}</h3>
                <p className="mt-4 text-cream/60">{m.text}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* Terrain */}
      <section className="mx-auto max-w-site px-5 py-28 md:px-8 md:py-36">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          <Reveal>
            <Eyebrow>Notre différence</Eyebrow>
            <SectionTitle className="mt-5">Le terrain, avant tout.</SectionTitle>
            <p className="mt-6 text-lg text-muted-foreground">
              Chez Luxi Dog, on n&apos;apprend pas le métier dans un livre. Vous observez, vous
              manipulez, vous vous trompez et vous recommencez, aux côtés d&apos;éducateurs qui
              accompagnent chaque semaine des chiens aux profils très variés, y compris des cas
              difficiles.
            </p>
            <ul className="mt-10 space-y-4">
              {promises.map((p) => (
                <li key={p} className="flex gap-4">
                  <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-fauve text-forest-950">
                    <Check className="size-3.5" strokeWidth={3} />
                  </span>
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </Reveal>
          <div className="grid grid-cols-2 gap-4">
            <Reveal y={50}>
              <VideoCard video={videos.seanceRaygal} showCaption={false} />
            </Reveal>
            <Reveal y={80} delay={0.15} className="mt-16">
              <ParallaxImage
                src={photos.drogoForet}
                alt="Drogo en position d'attente sur une souche, en forêt"
                className="aspect-[9/16] rounded-site"
                sizes="25vw"
              />
            </Reveal>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-4xl px-5 pb-28 md:px-8 md:pb-36">
        <Reveal>
          <Eyebrow>Questions fréquentes</Eyebrow>
          <SectionTitle className="mt-5 mb-12">Vous vous demandez…</SectionTitle>
          <Faq items={formationFaq} />
        </Reveal>
      </section>

      <CtaBand
        title="Prêt à vous lancer ?"
        text="Demandez le programme détaillé, les prochaines dates et les tarifs : nous vous répondons personnellement."
      />
    </>
  );
}
