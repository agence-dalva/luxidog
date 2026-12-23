import { Check } from "lucide-react";
import type { Metadata } from "next";
import { ParallaxImage } from "@/components/home/parallax-image";
import { CtaBand } from "@/components/site/cta-band";
import { FaqSection } from "@/components/site/faq";
import { PageHero } from "@/components/site/page-hero";
import { DogSketch } from "@/components/site/dog-sketch";
import { FacebookPost } from "@/components/site/facebook-post";
import { LinkButton, SectionTitle } from "@/components/site/primitives";
import { Reveal, RevealGroup, RevealItem } from "@/components/site/reveal";
import { VideoCard } from "@/components/site/video-card";
import { formationFaq, formationModules } from "@/lib/content";
import { photos, videos } from "@/lib/media";
import { site } from "@/lib/site";
import { fr } from "@/lib/typo";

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
        title="Devenez éducateur canin."
        intro="Une formation exigeante et concrète, pensée pour celles et ceux qui veulent faire du chien leur métier, ou exercer avec plus d'assurance."
        image={photos.reeducationRencontre}
        imagePosition="50% 30%"
      >
        <div className="mt-10 flex flex-wrap gap-3">
          <LinkButton href="/contact?sujet=formation#infos-pratiques">Nous contacter</LinkButton>
        </div>
      </PageHero>

      {/* Pour qui */}
      <section className="relative mx-auto max-w-site px-5 py-28 md:px-8 xl:px-12 md:py-36">
        <DogSketch pose="assis" className="right-8 hidden top-14 w-32 md:top-20 text-forest-900/50 xl:right-12 xl:block" />
        <Reveal>
          <SectionTitle>Trois profils, une même passion.</SectionTitle>
        </Reveal>
        <RevealGroup className="mt-14 grid gap-5 md:grid-cols-3" stagger={0.1}>
          {audiences.map((a, i) => (
            <RevealItem
              key={a.title}
              className="group flex flex-col gap-8 rounded-site border border-border/60 bg-card p-7 shadow-card transition-[box-shadow,translate] duration-500 hover:-translate-y-1 hover:shadow-card-hover"
            >
              <span className="font-serif text-3xl text-fauve-dark">0{i + 1}</span>
              <div>
                <h3 className="font-serif text-3xl">{fr(a.title)}</h3>
                <p className="mt-2 text-muted-foreground">{fr(a.text)}</p>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </section>

      {/* Programme */}
      <section className="grain relative bg-forest-950 text-cream">
        <div className="mx-auto max-w-site px-5 py-28 md:px-8 xl:px-12 md:py-36">
          <Reveal>
            <SectionTitle>
              Ce que vous allez <span className="text-fauve-light italic">apprendre.</span>
            </SectionTitle>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-md text-lg text-cream/60">
              Chaque notion théorique est immédiatement mise en pratique sur notre terrain.
            </p>
          </Reveal>
          <RevealGroup className="mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {formationModules.map((m, i) => (
              <RevealItem key={m.title} className="group rounded-site border border-cream/8 bg-linear-to-b from-forest-800 to-forest-900 p-8 shadow-deep transition-[translate] duration-500 hover:-translate-y-1 md:p-10">
                <span className="font-serif text-xl text-fauve-light">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-10 font-serif text-3xl leading-tight">{fr(m.title)}</h3>
                <p className="mt-4 text-cream/60">{fr(m.text)}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* Terrain */}
      <section className="relative mx-auto max-w-site px-5 py-28 md:px-8 xl:px-12 md:py-36">
        <DogSketch pose="galop" className="right-2 hidden top-28 w-[24rem] md:top-36 text-forest-900/50 xl:right-4 xl:block" />
        <Reveal>
          <SectionTitle>Le terrain, avant tout.</SectionTitle>
        </Reveal>
        <div className="mt-14 grid items-center gap-16 lg:grid-cols-2">
            <Reveal>
              <p className="text-lg text-muted-foreground">
                Chez Luxi Dog, on n&apos;apprend pas le métier dans un livre. Vous observez, vous
                manipulez, vous vous trompez et vous recommencez, aux côtés d&apos;éducateurs qui
                accompagnent chaque semaine des chiens aux profils très variés, y compris des cas
                difficiles.
              </p>
              <ul className="mt-10 space-y-4">
                {promises.map((p) => (
                  <li key={p} className="flex gap-4">
                    <Check className="mt-0.5 size-5 shrink-0 text-fauve" strokeWidth={2.5} aria-hidden />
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

      {/* Publication Facebook : les coulisses de la formation */}
      <section className="bg-sand">
        <div className="mx-auto grid max-w-site items-center gap-12 px-5 py-28 md:px-8 md:py-36 lg:grid-cols-12 lg:gap-16 xl:px-12">
          <Reveal className="min-w-0 lg:col-span-6">
            <SectionTitle>La formation, au fil des jours.</SectionTitle>
            <p className="mt-6 max-w-lg text-lg text-muted-foreground">
              {fr("Séances sur le terrain, cas concrets, conseils : nous partageons régulièrement les coulisses de la formation sur notre page Facebook.")}
            </p>
            <div className="mt-10">
              <LinkButton href={site.socials.facebook} variant="outline-dark">
                Suivre Luxi Dog sur Facebook
              </LinkButton>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="flex min-w-0 justify-center lg:col-span-6 lg:justify-end">
            <FacebookPost
              href="https://www.facebook.com/Luxidog/posts/pfbid02tiukfXf8qurvMurDDrTokuBKSvt15xwndxgtk77AcJbQFJytHUs6cn8b7qZqJCGPl"
              title="Publication Facebook de Luxi Dog : apprendre le métier, pas juste décrocher un certificat"
            />
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <FaqSection
        className="pt-28 md:pt-36"
        title="Vous vous demandez…"
        items={formationFaq}
        image={photos.meutePissenlits}
        imageAlt="Trois chiens assis dans un champ de pissenlits"
      />

      <CtaBand
        title="Prêt à vous lancer ?"
        text="Demandez le programme détaillé, les prochaines dates et les tarifs : nous vous répondons personnellement."
      />
    </>
  );
}
