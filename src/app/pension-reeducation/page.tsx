import type { Metadata } from "next";
import Image from "next/image";
import { ParallaxImage } from "@/components/home/parallax-image";
import { CtaBand } from "@/components/site/cta-band";
import { Faq } from "@/components/site/faq";
import { PageHero } from "@/components/site/page-hero";
import { Eyebrow, LinkButton, SectionTitle } from "@/components/site/primitives";
import { Reveal, RevealGroup, RevealItem } from "@/components/site/reveal";
import { SensitiveImage } from "@/components/site/sensitive-image";
import { VideoCard } from "@/components/site/video-card";
import { pensionFaq, pensionIssues, pensionSteps } from "@/lib/content";
import { photos, videos } from "@/lib/media";

export const metadata: Metadata = {
  title: "Pension canine de rééducation",
  description:
    "Agressivité, morsures, peurs, réactivité : la pension de rééducation Luxi Dog prend en charge votre chien et vous accompagne jusqu'au retour à la maison.",
};

export default function PensionPage() {
  return (
    <>
      <PageHero
        eyebrow="Pension canine de rééducation"
        title="Repartir sur de bonnes bases."
        intro="Quand un comportement devient difficile à vivre, ou dangereux, un séjour encadré permet de casser les mauvaises habitudes et de reconstruire une relation de confiance."
        image={photos.pensionInterieur}
        imagePosition="50% 62%"
      >
        <div className="mt-10 flex flex-wrap gap-3">
          <LinkButton href="/contact?sujet=pension">Demander un bilan</LinkButton>
        </div>
      </PageHero>

      {/* Problématiques */}
      <section className="mx-auto max-w-site px-5 py-28 md:px-8 md:py-36">
        <div className="grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal>
              <Eyebrow>Pour quels chiens ?</Eyebrow>
              <SectionTitle className="mt-5">Les situations que nous accompagnons.</SectionTitle>
              <p className="mt-6 text-lg text-muted-foreground">
                La rééducation s&apos;adresse aux chiens dont le comportement met en difficulté
                leur famille ou leur entourage. Aucun chien n&apos;est « perdu » : il a besoin
                qu&apos;on le comprenne, puis qu&apos;on lui donne un cadre.
              </p>
            </Reveal>
          </div>
          <RevealGroup className="grid content-start gap-3 sm:grid-cols-2 lg:col-span-7">
            {pensionIssues.map((issue) => (
              <RevealItem
                key={issue}
                className="flex items-center gap-4 rounded-site border border-border bg-card px-6 py-5 font-serif text-2xl"
              >
                <span className="size-2 shrink-0 rounded-full bg-fauve" />
                {issue}
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* Méthode */}
      <section className="grain relative bg-forest-950 text-cream">
        <div className="mx-auto max-w-site px-5 py-28 md:px-8 md:py-36">
          <Reveal>
            <Eyebrow tone="light">Notre méthode</Eyebrow>
            <SectionTitle className="mt-5 max-w-3xl">
              Cinq étapes, <span className="text-fauve-light italic">un seul objectif :</span> que ça
              tienne à la maison.
            </SectionTitle>
          </Reveal>
          <RevealGroup className="relative mt-20 grid gap-10 md:grid-cols-5 md:gap-6" stagger={0.12}>
            <div className="absolute top-6 right-0 left-0 hidden h-px bg-cream/15 md:block" />
            {pensionSteps.map((step, i) => (
              <RevealItem key={step.title} className="relative">
                <span className="relative grid size-12 place-items-center rounded-full bg-fauve font-serif text-xl text-forest-950">
                  {i + 1}
                </span>
                <h3 className="mt-6 font-serif text-3xl leading-tight">{step.title}</h3>
                <p className="mt-3 text-sm text-cream/60">{step.text}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* Le lieu */}
      <section className="mx-auto max-w-site px-5 py-28 md:px-8 md:py-36">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          <div className="grid grid-cols-2 gap-4">
            <Reveal y={50}>
              <ParallaxImage
                src={photos.drogoEauCourse}
                alt="Drogo court dans l'eau vers l'objectif"
                className="aspect-[3/4] rounded-site"
                sizes="25vw"
              />
            </Reveal>
            <Reveal y={80} delay={0.15} className="mt-16">
              <ParallaxImage
                src={photos.pensionGroupe}
                alt="Trois chiens et un chat de la maison, côte à côte"
                className="aspect-[3/4] rounded-site"
                sizes="25vw"
                position="40% 50%"
              />
            </Reveal>
          </div>
          <Reveal>
            <Eyebrow>Le séjour</Eyebrow>
            <SectionTitle className="mt-5">Un cadre calme, structuré, bienveillant.</SectionTitle>
            <p className="mt-6 text-lg text-muted-foreground">
              Pendant son séjour, votre chien vit au rythme de la maison : repos, sorties,
              séances de travail sur le terrain, socialisation encadrée avec nos propres chiens.
              Vous recevez régulièrement des nouvelles et des vidéos de ses progrès.
            </p>
            <div className="mt-10">
              <LinkButton href="/contact?sujet=pension" variant="dark">
                Parler de mon chien
              </LinkButton>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Cas Toby */}
      <section id="toby" className="scroll-mt-24 bg-sand">
        <div className="mx-auto max-w-site px-5 py-28 md:px-8 md:py-36">
          <div className="grid gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <Eyebrow>Cas réel</Eyebrow>
              <SectionTitle className="mt-5">L&apos;histoire de Toby.</SectionTitle>
              <p className="mt-6 text-lg text-forest-800/80">
                Toby a gravement mordu son maître à la main. Une situation qui pousse souvent les
                familles à envisager le pire. Après son passage au centre, Toby a retrouvé des
                repères, du calme, et une relation apaisée avec sa famille.
              </p>
              <div className="mt-10 grid grid-cols-2 gap-3">
                <SensitiveImage
                  src={photos.tobyMorsure1}
                  alt="Main du maître de Toby recousue après une morsure"
                  className="aspect-[3/4]"
                />
                <SensitiveImage
                  src={photos.tobyMorsure2}
                  alt="Points de suture après la morsure de Toby"
                  className="aspect-[3/4]"
                />
              </div>
              <p className="mt-3 text-xs text-muted-foreground">Avant : les blessures causées par Toby.</p>
            </Reveal>
            <RevealGroup className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:col-span-7" stagger={0.12}>
              <RevealItem>
                <VideoCard video={videos.tobyProgres} />
              </RevealItem>
              <RevealItem className="sm:mt-16">
                <VideoCard video={videos.tobySuite} />
              </RevealItem>
              <RevealItem className="col-span-2 sm:col-span-1 sm:mt-32">
                <VideoCard video={videos.tobyTemoignage} />
              </RevealItem>
            </RevealGroup>
          </div>
        </div>
      </section>

      {/* Passation */}
      <section className="mx-auto max-w-site px-5 py-28 md:px-8 md:py-36">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <Eyebrow>La passation</Eyebrow>
            <SectionTitle className="mt-5">Vous repartez avec les bons gestes.</SectionTitle>
            <p className="mt-6 text-lg text-muted-foreground">
              En fin de séjour, nous travaillons avec vous et votre chien, en situation réelle.
              C&apos;est la clé pour que les progrès durent.
            </p>
          </Reveal>
          <RevealGroup className="grid grid-cols-2 gap-4 sm:gap-6 lg:col-span-7" stagger={0.12}>
            <RevealItem>
              <VideoCard video={videos.stageJohanna} />
            </RevealItem>
            <RevealItem className="mt-16">
              <VideoCard video={videos.stageJohannaElsaVanessa} />
            </RevealItem>
          </RevealGroup>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-site px-5 pb-28 md:px-8 md:pb-36">
        <div className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <Eyebrow>Questions fréquentes</Eyebrow>
            <SectionTitle className="mt-5">Avant de nous confier votre chien.</SectionTitle>
            <div className="relative mt-10 hidden aspect-square overflow-hidden rounded-site lg:block">
              <Image src={photos.huskyEau} alt="Prince, husky, nage vers l'objectif" fill sizes="30vw" placeholder="blur" className="object-cover" />
            </div>
          </Reveal>
          <Reveal className="lg:col-span-8" delay={0.1}>
            <Faq items={pensionFaq} />
          </Reveal>
        </div>
      </section>

      <CtaBand
        title="Votre chien vous inquiète ?"
        text="Décrivez-nous la situation. Nous vous proposons un premier bilan pour définir ensemble l'accompagnement le plus adapté."
      />
    </>
  );
}
