import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { HomeHero } from "@/components/home/home-hero";
import { HorizontalGallery } from "@/components/home/horizontal-gallery";
import { ParallaxImage } from "@/components/home/parallax-image";
import { CtaBand } from "@/components/site/cta-band";
import { EventCard } from "@/components/site/event-card";
import { LinkButton, SectionTitle } from "@/components/site/primitives";
import { Reveal, RevealGroup, RevealItem } from "@/components/site/reveal";
import { VideoCard } from "@/components/site/video-card";
import { InfiniteMovingCards } from "@/components/ui/infinite-moving-cards";
import { formationModules, pensionSteps, testimonials } from "@/lib/content";
import { getEvents } from "@/lib/events";
import { photos, videos } from "@/lib/media";
import { site } from "@/lib/site";
import { fr } from "@/lib/typo";

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <KeywordsBand />
      <Manifesto />
      <Pillars />
      <FormationSpotlight />
      <PensionMethod />
      <Testimonials />
      <UpcomingEvents />
      <HorizontalGallery
        items={[
          { src: photos.drogoEauSaut, alt: "Drogo bondit dans l'eau", caption: "Drogo, toujours le premier à l'eau", wide: true },
          { src: photos.raygalChiot, alt: "Raygal chiot", caption: "Raygal, les premiers jours" },
          { src: photos.meutePissenlits, alt: "Trois chiens assis dans un champ de pissenlits", caption: "Pause au printemps", wide: true },
          { src: photos.chiensCamion, alt: "Chiens dans le véhicule de transport", caption: "Départ pour la balade" },
          { src: photos.huskyEau, alt: "Un husky nage vers l'objectif", caption: "Prince en pleine baignade", wide: true },
          { src: photos.drogoForet, alt: "Drogo en forêt sur une souche", caption: "Travail en forêt" },
          { src: photos.pensionGroupe, alt: "Chiens de la pension", caption: "Les pensionnaires", wide: true },
        ]}
      />
      <CtaBand />
    </>
  );
}

function KeywordsBand() {
  const words = ["Éducation", "Rééducation", "Formation", "Pension", "Balades canines", "Comportement"];
  return (
    <div className="overflow-hidden border-y border-cream/10 bg-forest-950 py-6 text-cream" aria-hidden>
      <div className="flex w-max animate-marquee [--marquee-duration:45s]">
        {[...words, ...words, ...words, ...words].map((w, i) => (
          <span key={i} className="flex items-center font-serif text-3xl whitespace-nowrap text-cream/80 md:text-4xl">
            {w}
            <span className="mx-8 size-2 rounded-full bg-fauve" />
          </span>
        ))}
      </div>
    </div>
  );
}

function Manifesto() {
  const stats = [
    { value: site.rating.value, unit: "/5", label: "Note moyenne Google" },
    { value: String(site.rating.count), unit: "", label: "Avis clients" },
    { value: "7", unit: "j/7", label: "À l'écoute toute la semaine" },
    { value: "2", unit: "", label: "Éducateurs passionnés" },
  ];
  return (
    <section className="mx-auto max-w-site px-5 py-28 md:px-8 md:py-40 xl:px-12">
      <div className="grid items-center gap-16 lg:grid-cols-12">
        <div className="relative z-10 lg:col-span-7">
          <Reveal>
            <p className="font-serif text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.1] text-forest-900">
              Un chien n&apos;est jamais « méchant » ni « têtu » :{" "}
              <span className="text-fauve-dark italic">il communique.</span> Notre métier, c&apos;est
              de traduire ce qu&apos;il exprime et de vous donner les clés pour lui répondre.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-8 max-w-xl text-lg text-muted-foreground">
              {site.team} accompagnent chiens et maîtres en Haute-Saône, depuis leur centre de
              Saint-Barthélemy. Patience, cohérence et respect du chien : une
              méthode qui donne des résultats durables, même dans les cas les plus difficiles.
            </p>
          </Reveal>
          {/* Chiffres : carte ombrée qui déborde sur la photo */}
          <RevealGroup className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-site border border-border/60 bg-border/70 shadow-card-hover md:grid-cols-4 lg:-mr-32">
            {stats.map((s) => (
              <RevealItem key={s.label} className="bg-card p-6 md:p-7">
                <p className="font-serif text-5xl leading-none text-forest-900">
                  {s.value}
                  <span className="text-2xl text-fauve-dark">{s.unit}</span>
                </p>
                <p className="mt-3 text-sm text-muted-foreground">{s.label}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>

        <div className="relative lg:col-span-5">
          {/* Panneau sable en retrait : donne un plan de plus derrière la photo */}
          <div aria-hidden className="absolute -inset-x-3 top-16 -bottom-8 rounded-site bg-sand md:-inset-x-6 lg:top-20 lg:-right-10 lg:-bottom-12 lg:left-16" />
          <Reveal y={60} className="relative">
            <ParallaxImage
              src={photos.raygalVoiture}
              alt="Olivier au volant, avec Raygal installé sur son épaule"
              className="aspect-4/5 rounded-site"
              sizes="(min-width: 1024px) 36vw, 100vw"
            />
          </Reveal>
          <Reveal delay={0.25} className="absolute -top-10 -right-3 hidden w-44 md:block lg:-right-8">
            <ParallaxImage
              src={photos.raygalPortrait}
              alt="Raygal, berger malinois, couché sur le gravier"
              className="aspect-square rounded-site border-[6px] border-background"
              sizes="180px"
              strength={8}
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Pillars() {
  const pillars = [
    {
      n: "01",
      href: "/formations",
      title: "Formations éducateur canin",
      text: "Faites du chien votre métier : une formation concrète, ancrée dans le terrain, au contact de vrais chiens.",
      image: photos.reeducationRencontre,
      className: "lg:col-span-7 lg:row-span-2 min-h-[520px] lg:min-h-[760px]",
    },
    {
      n: "02",
      href: "/pension-reeducation",
      title: "Pension de rééducation",
      text: "Agressivité, peurs, morsures : un séjour encadré pour repartir sur de bonnes bases.",
      image: photos.pensionInterieur,
      className: "lg:col-span-5 min-h-[420px]",
    },
    {
      n: "03",
      href: "/contact",
      title: "Cours & accompagnement",
      text: "Séances individuelles à domicile, cours collectifs, école du chiot : nous adaptons l'éducation à votre quotidien.",
      image: photos.pereEtFils,
      className: "lg:col-span-5 min-h-[420px]",
    },
  ];

  return (
    <section className="mx-auto max-w-site px-5 pb-28 md:px-8 xl:px-12 md:pb-40">
      <div className="mb-14 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <Reveal>
          <SectionTitle className="max-w-2xl">Ce que nous faisons, et ce que nous faisons bien.</SectionTitle>
        </Reveal>
      </div>
      <RevealGroup className="grid gap-5 lg:grid-cols-12" stagger={0.12}>
        {pillars.map((p) => (
          <RevealItem key={p.n} className={p.className}>
            <Link
              href={p.href}
              className="group relative isolate flex h-full min-h-[inherit] flex-col justify-end overflow-hidden rounded-site bg-forest-900 p-8 text-cream shadow-photo transition-[translate] duration-500 hover:-translate-y-1 md:p-10"
            >
              <Image
                src={p.image}
                alt=""
                fill
                placeholder="blur"
                sizes="(min-width: 1024px) 55vw, 100vw"
                className="-z-10 object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 -z-10 bg-linear-to-t from-forest-950 via-forest-950/40 to-transparent" />
              <span className="absolute top-8 left-8 font-serif text-lg text-cream/70 md:top-10 md:left-10">{p.n}</span>
              <span className="absolute top-6 right-6 grid size-12 place-items-center rounded-full bg-cream/10 backdrop-blur-md transition-all duration-500 group-hover:rotate-45 group-hover:bg-fauve group-hover:text-forest-950">
                <ArrowUpRight className="size-5" />
              </span>
              <h3 className="font-serif text-4xl leading-none md:text-5xl">{fr(p.title)}</h3>
              <p className="mt-4 max-w-md text-cream/75">{fr(p.text)}</p>
            </Link>
          </RevealItem>
        ))}
      </RevealGroup>
    </section>
  );
}

function FormationSpotlight() {
  return (
    <section className="grain relative bg-forest-950 text-cream">
      <div className="mx-auto grid max-w-site items-start gap-16 px-5 py-28 md:px-8 xl:px-12 md:py-40 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <Reveal>
              <SectionTitle>
                Faites du chien <span className="text-fauve-light italic">votre métier.</span>
              </SectionTitle>
              <p className="mt-6 max-w-md text-lg text-cream/70">
                Reconversion, professionnels du monde canin ou passionnés : notre formation
                d&apos;éducateur canin vous transmet un savoir-faire de terrain, éprouvé chaque jour
                auprès de chiens de tous profils.
              </p>
              <div className="mt-10">
                <LinkButton href="/formations">Découvrir la formation</LinkButton>
              </div>
            </Reveal>
            <Reveal delay={0.2} className="mt-14 hidden lg:block">
              <VideoCard video={videos.agilityDrogo} className="[&_figcaption]:text-cream/50" />
            </Reveal>
          </div>
        </div>
        {/* Modules : cartes qui s'empilent les unes sur les autres au défilement (CSS sticky, sans JS) */}
        <ol className="space-y-5 lg:col-span-7 lg:pb-24">
          {formationModules.map((m, i) => (
            <li key={m.title} className="lg:sticky" style={{ top: `calc(7.5rem + ${i * 1.1}rem)` }}>
              <Reveal y={40}>
                <div className="flex gap-6 rounded-site border border-cream/10 bg-linear-to-br from-forest-800 to-forest-900 p-7 shadow-deep md:gap-8 md:p-10">
                  <span className="grid size-12 shrink-0 place-items-center rounded-full bg-fauve font-serif text-xl text-forest-950">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="font-serif text-3xl leading-tight md:text-4xl">{fr(m.title)}</h3>
                    <p className="mt-3 max-w-lg text-cream/65">{fr(m.text)}</p>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function PensionMethod() {
  return (
    <section className="bg-linear-to-b from-background via-sand/70 to-background">
      <div className="mx-auto grid max-w-site gap-16 px-5 py-28 md:px-8 md:py-40 xl:px-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <Reveal>
            <SectionTitle>Une méthode claire, du bilan au retour à la maison.</SectionTitle>
          </Reveal>
          {/* Frise : pastilles reliées par un fil, chaque étape dans une carte ombrée */}
          <ol className="relative mt-14 space-y-5">
            <span
              aria-hidden
              className="absolute top-6 bottom-6 left-6 w-px -translate-x-1/2 bg-linear-to-b from-fauve via-fauve/40 to-forest-900/10"
            />
            {pensionSteps.map((step, i) => (
              <Reveal
                as="li"
                key={step.title}
                delay={0.06 * i}
                className="relative grid grid-cols-[3rem_1fr] items-start gap-5 md:gap-7"
              >
                <span className="relative grid size-12 place-items-center rounded-full bg-fauve font-serif text-xl text-forest-950 shadow-card">
                  {i + 1}
                </span>
                <div className="rounded-site border border-border/60 bg-card p-6 shadow-card transition-[box-shadow,translate] duration-500 hover:-translate-y-1 hover:shadow-card-hover md:p-7">
                  <h3 className="font-serif text-3xl leading-tight">{fr(step.title)}</h3>
                  <p className="mt-2 text-muted-foreground">{fr(step.text)}</p>
                </div>
              </Reveal>
            ))}
          </ol>
          <Reveal className="mt-10">
            <LinkButton href="/pension-reeducation" variant="dark">
              Tout savoir sur la pension
            </LinkButton>
          </Reveal>
        </div>
        <div className="lg:col-span-5">
          <Reveal y={60} className="lg:sticky lg:top-28">
            <div className="rounded-site border border-border/60 bg-card p-4 shadow-card-hover">
              <VideoCard video={videos.tobyTemoignage} showCaption={false} />
              <div className="px-3 pt-5 pb-2">
                <p className="text-xs font-medium tracking-[0.2em] text-fauve-dark uppercase">Cas réel</p>
                <p className="mt-2 font-serif text-3xl leading-tight">
                  Toby mordait son maître. Il se promène aujourd&apos;hui en toute sérénité.
                </p>
                <Link
                  href="/pension-reeducation#toby"
                  className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-fauve-dark hover:underline"
                >
                  Lire son histoire <ArrowUpRight className="size-4" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section className="grain relative overflow-hidden bg-forest-900 py-28 text-cream md:py-36">
      <div className="mx-auto mb-14 flex max-w-site flex-col gap-6 px-5 md:flex-row md:items-end md:justify-between md:px-8 xl:px-12">
        <Reveal>
          <SectionTitle className="max-w-2xl">
            {site.rating.value}/5, et des chiens <span className="text-fauve-light italic">transformés.</span>
          </SectionTitle>
        </Reveal>
        <Reveal delay={0.1}>
          <LinkButton href="/avis" variant="outline-light">
            Tous les avis
          </LinkButton>
        </Reveal>
      </div>
      <InfiniteMovingCards
        items={testimonials.map((t) => ({ quote: fr(t.quote), name: t.name, title: t.context, rating: t.rating }))}
        speed="slow"
      />
    </section>
  );
}

async function UpcomingEvents() {
  const { upcoming } = await getEvents();
  const next = upcoming.slice(0, 2);

  return (
    <section className="mx-auto max-w-site px-5 py-28 md:px-8 xl:px-12 md:py-40">
      <div className="mb-14 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <Reveal>
          <SectionTitle className="max-w-2xl">Balades, stages & rendez-vous.</SectionTitle>
        </Reveal>
        <Reveal delay={0.1}>
          <LinkButton href="/evenements" variant="outline-dark">
            Tout l&apos;agenda
          </LinkButton>
        </Reveal>
      </div>
      {next.length > 0 ? (
        <RevealGroup className="grid gap-5">
          {next.map((event) => (
            <RevealItem key={event.id}>
              <EventCard event={event} />
            </RevealItem>
          ))}
        </RevealGroup>
      ) : (
        <Reveal>
          <p className="rounded-site border border-dashed border-border p-10 text-center text-muted-foreground">
            Les prochaines dates arrivent bientôt. Suivez-nous sur Facebook et Instagram pour ne rien manquer.
          </p>
        </Reveal>
      )}
    </section>
  );
}
