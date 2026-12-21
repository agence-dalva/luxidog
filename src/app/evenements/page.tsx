import type { Metadata } from "next";
import { CtaBand } from "@/components/site/cta-band";
import { EventCard } from "@/components/site/event-card";
import { PageHero } from "@/components/site/page-hero";
import { Eyebrow, LinkButton, SectionTitle } from "@/components/site/primitives";
import { Reveal, RevealGroup, RevealItem } from "@/components/site/reveal";
import { FacebookIcon, InstagramIcon } from "@/components/site/social-icons";
import { getEvents } from "@/lib/events";
import { photos } from "@/lib/media";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Événements & balades canines",
  description:
    "Balades canines, stages, cours collectifs : retrouvez l'agenda des prochains rendez-vous Luxi Dog en Haute-Saône.",
};

export default async function EvenementsPage() {
  const { upcoming, past } = await getEvents();

  return (
    <>
      <PageHero
        eyebrow="Agenda"
        title="Balades, stages & rendez-vous."
        intro="Des moments pour progresser ensemble, rencontrer d'autres passionnés et offrir à votre chien de belles sorties encadrées."
        image={photos.balladeForetPaysage}
        imagePosition="50% 40%"
      />

      <section className="mx-auto max-w-site px-5 py-28 md:px-8 md:py-36">
        <Reveal>
          <Eyebrow>À venir</Eyebrow>
          <SectionTitle className="mt-5 mb-14">Les prochaines dates.</SectionTitle>
        </Reveal>

        {upcoming.length > 0 ? (
          <RevealGroup className="grid gap-5" stagger={0.1}>
            {upcoming.map((event) => (
              <RevealItem key={event.id}>
                <EventCard event={event} />
              </RevealItem>
            ))}
          </RevealGroup>
        ) : (
          <Reveal>
            <div className="rounded-site border border-dashed border-border p-12 text-center">
              <p className="font-serif text-3xl">Aucune date annoncée pour le moment.</p>
              <p className="mx-auto mt-3 max-w-md text-muted-foreground">
                Les prochains rendez-vous arrivent bientôt. Suivez-nous sur les réseaux pour être
                prévenu en premier.
              </p>
            </div>
          </Reveal>
        )}

        <Reveal className="mt-16">
          <div className="flex flex-col items-start gap-6 rounded-site bg-sand p-8 md:flex-row md:items-center md:justify-between md:p-10">
            <div>
              <p className="font-serif text-3xl">Envie de participer ?</p>
              <p className="mt-2 text-muted-foreground">
                Les places sont limitées : réservez par téléphone ou via le formulaire de contact.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <LinkButton href="/contact?sujet=evenement" variant="dark">
                Réserver ma place
              </LinkButton>
              <a
                href={site.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="grid size-12 place-items-center rounded-full border border-forest-900/20 transition-colors hover:border-forest-900"
              >
                <FacebookIcon className="size-5" />
              </a>
              <a
                href={site.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="grid size-12 place-items-center rounded-full border border-forest-900/20 transition-colors hover:border-forest-900"
              >
                <InstagramIcon className="size-5" />
              </a>
            </div>
          </div>
        </Reveal>

        {past.length > 0 && (
          <div className="mt-28">
            <Reveal>
              <Eyebrow>Ils ont eu lieu</Eyebrow>
              <SectionTitle className="mt-5 mb-14 text-[clamp(2rem,3.5vw,3rem)]">Événements passés.</SectionTitle>
            </Reveal>
            <RevealGroup className="grid gap-5">
              {past.slice(0, 6).map((event) => (
                <RevealItem key={event.id}>
                  <EventCard event={event} past />
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
        )}
      </section>

      <CtaBand />
    </>
  );
}
