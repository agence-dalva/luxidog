import { Quote } from "lucide-react";
import type { Metadata } from "next";
import { CtaBand } from "@/components/site/cta-band";
import { PageHero } from "@/components/site/page-hero";
import { DogSketch } from "@/components/site/dog-sketch";
import { LinkButton, SectionTitle, Stars } from "@/components/site/primitives";
import { Reveal, RevealGroup, RevealItem } from "@/components/site/reveal";
import { GoogleIcon } from "@/components/site/social-icons";
import { VideoCard } from "@/components/site/video-card";
import { testimonials } from "@/lib/content";
import { photos, videos } from "@/lib/media";
import { site } from "@/lib/site";
import { fr } from "@/lib/typo";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Avis clients",
  description: `Ils ont confié leur chien à Luxi Dog : ${site.rating.value}/5 sur ${site.rating.count} avis Google. Découvrez leurs témoignages.`,
};

export default function AvisPage() {
  const [featured, ...others] = testimonials;

  return (
    <>
      <PageHero
        title="Ce sont eux qui en parlent le mieux."
        image={photos.pereEtFils}
        imagePosition="50% 52%"
      >
        <a
          href={site.socials.google}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-10 inline-flex items-center gap-4 rounded-site border border-border/60 bg-card px-5 py-4 shadow-card transition-[box-shadow,translate] duration-500 hover:-translate-y-1 hover:shadow-card-hover"
        >
          <span className="grid size-11 place-items-center rounded-full bg-sand">
            <GoogleIcon className="size-5" />
          </span>
          <span>
            <span className="flex items-center gap-2">
              <span className="font-serif text-3xl leading-none">{site.rating.value}/5</span>
              <Stars />
            </span>
            <span className="mt-1 block text-sm text-muted-foreground">
              Note moyenne sur {site.rating.count} avis Google
            </span>
          </span>
        </a>
      </PageHero>

      <section className="relative mx-auto max-w-site px-5 py-28 md:px-8 xl:px-12 md:py-36">
        <DogSketch pose="heureux" className="top-24 left-8 hidden w-28 text-forest-900/50 xl:left-12 xl:block" />
        {/* Avis à la une */}
        <Reveal>
          <figure className="mx-auto max-w-5xl text-center">
            <Quote className="mx-auto size-10 text-fauve" />
            <blockquote className="mt-8 font-serif text-[clamp(2rem,4.4vw,3.75rem)] leading-[1.08]">
              « {fr(featured.quote)} »
            </blockquote>
            <figcaption className="mt-8 flex flex-col items-center gap-2">
              <Stars count={featured.rating} />
              <span className="font-medium">{featured.name}</span>
              <span className="text-sm text-muted-foreground">{featured.context}</span>
            </figcaption>
          </figure>
        </Reveal>

        {/* Mur d'avis */}
        <RevealGroup className="mt-24 columns-1 gap-5 md:columns-2 lg:columns-3" stagger={0.08}>
          {others.map((t, i) => (
            <RevealItem
              key={t.name}
              className={cn(
                "mb-5 break-inside-avoid rounded-site border p-8 shadow-card",
                i % 3 === 1 ? "border-forest-900 bg-forest-900 text-cream" : "border-border bg-card",
              )}
            >
              <Stars count={t.rating} />
              <blockquote className="mt-5 font-serif text-2xl leading-snug">« {fr(t.quote)} »</blockquote>
              <div className={cn("mt-6 border-t pt-5", i % 3 === 1 ? "border-cream/10" : "border-border")}>
                <p className="font-medium">{t.name}</p>
                <p className={cn("text-sm", i % 3 === 1 ? "text-cream/60" : "text-muted-foreground")}>
                  {t.context} · Avis Google
                </p>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>

        <Reveal className="mt-14 flex justify-center">
          <LinkButton href={site.socials.google} variant="outline-dark">
            Lire tous les avis sur Google
          </LinkButton>
        </Reveal>
      </section>

      {/* En vidéo */}
      <section className="grain relative bg-forest-950 text-cream">
        <div className="mx-auto max-w-site px-5 py-28 md:px-8 xl:px-12 md:py-36">
          <Reveal>
            <SectionTitle>
              Les progrès, <span className="text-fauve-light italic">en vidéo.</span>
            </SectionTitle>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-md text-lg text-cream/60">
              Parce qu&apos;un chien qui change, ça se voit. Quelques moments filmés au centre et
              lors de nos stages.
            </p>
          </Reveal>
          <RevealGroup className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4 [&_figcaption]:text-cream/50" stagger={0.1}>
            <RevealItem>
              <VideoCard video={videos.tobyTemoignage} />
            </RevealItem>
            <RevealItem className="lg:mt-20">
              <VideoCard video={videos.seanceRaygal} />
            </RevealItem>
            <RevealItem>
              <VideoCard video={videos.tobyProgres} />
            </RevealItem>
            <RevealItem className="lg:mt-20">
              <VideoCard video={videos.tobySuite} />
            </RevealItem>
          </RevealGroup>
        </div>
      </section>

      <CtaBand
        title="Et si votre chien était le prochain ?"
        text="Racontez-nous votre situation : nous vous répondons personnellement et vous proposons la solution la plus adaptée."
      />
    </>
  );
}
