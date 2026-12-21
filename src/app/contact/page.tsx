import { Clock, Mail, MapPin, Phone } from "lucide-react";
import type { Metadata } from "next";
import { Suspense } from "react";
import { ContactForm, type BookableEvent } from "@/components/contact/contact-form";
import { DogSketch } from "@/components/site/dog-sketch";
import { MapEmbed } from "@/components/contact/map-embed";
import { Reveal } from "@/components/site/reveal";
import { FacebookIcon, InstagramIcon } from "@/components/site/social-icons";
import { getEvents } from "@/lib/events";
import { formatEventDate, formatPrice, formatTime } from "@/lib/events-shared";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact & infos pratiques",
  description: `Contactez Luxi Dog à ${site.address.city} : ${site.phone}. Horaires, adresse, plan d'accès et formulaire de contact.`,
};

export default function ContactPage() {
  return (
    <>
      {/* On va droit au formulaire (avec assez d'espace au-dessus pour voir le chien). Mobile : formulaire, infos, puis le plan */}
      <section className="mx-auto max-w-site px-5 pt-52 pb-24 md:px-8 md:pb-32 lg:pt-80 xl:px-12">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Infos pratiques */}
          <Reveal id="infos-pratiques" className="scroll-mt-28 lg:col-span-5">
            <ul className="space-y-8">
              <Info icon={Phone} title="Téléphone">
                <a href={site.phoneHref} className="font-serif text-3xl hover:text-fauve-dark">
                  {site.phone}
                </a>
              </Info>
              <Info icon={Mail} title="E-mail">
                <a href={`mailto:${site.email}`} className="text-lg hover:text-fauve-dark">
                  {site.email}
                </a>
              </Info>
              <Info icon={MapPin} title="Adresse">
                <p className="text-lg">
                  {site.address.street}
                  <br />
                  {site.address.postalCode} {site.address.city}
                </p>
              </Info>
              <Info icon={Clock} title="Horaires">
                <table className="w-full max-w-xs text-left">
                  <tbody>
                    {site.hours.map((h) => (
                      <tr key={h.days} className="border-b border-border last:border-0">
                        <th className="py-2 pr-4 font-normal text-muted-foreground">{h.days}</th>
                        <td className="py-2">{h.time}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </Info>
            </ul>
            <div className="mt-10 flex gap-3">
              {[
                { href: site.socials.facebook, label: "Facebook", Icon: FacebookIcon },
                { href: site.socials.instagram, label: "Instagram", Icon: InstagramIcon },
              ].map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center gap-2 rounded-site border border-forest-900/20 px-5 text-sm transition-colors hover:border-forest-900"
                >
                  <Icon className="size-4" /> {label}
                </a>
              ))}
            </div>
          </Reveal>

          {/* Formulaire */}
          <Reveal delay={0.1} className="order-first lg:order-none lg:col-span-7">
            <div className="relative rounded-site border border-border/60 bg-card p-6 shadow-card md:p-10">
              {/* Chien heureux assis sur le bord de la carte */}
              <DogSketch pose="heureux" className="right-6 bottom-[calc(100%-0.6rem)] w-20 text-forest-900/80 md:right-12 md:w-32" />
              <h1 className="font-serif text-4xl">Écrivez-nous</h1>
              <p className="mt-2 mb-8 text-muted-foreground">Nous vous répondons personnellement, au plus vite.</p>
              <Suspense fallback={<div className="min-h-[520px]" />}>
                <ContactFormWithEvents />
              </Suspense>
            </div>
          </Reveal>
        </div>

        <Reveal className="mt-20">
          <MapEmbed />
        </Reveal>
      </section>
    </>
  );
}

/** Les événements à venir, déjà mis en forme, pour pouvoir en réserver un depuis le formulaire. */
async function ContactFormWithEvents() {
  const { upcoming } = await getEvents();
  const events: BookableEvent[] = upcoming.map((e) => ({
    id: e.id,
    title: e.title,
    date: formatEventDate(e.date),
    shortDate: new Intl.DateTimeFormat("fr-FR", { day: "numeric", month: "short", timeZone: "UTC" }).format(
      new Date(`${e.date}T00:00:00Z`),
    ),
    time: formatTime(e.startTime) + (e.endTime ? ` – ${formatTime(e.endTime)}` : ""),
    location: e.location,
    price: e.price && formatPrice(e.price),
    spots: e.spots,
  }));
  return <ContactForm events={events} />;
}

function Info({
  icon: Icon,
  title,
  children,
}: {
  icon: typeof Phone;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <li className="grid grid-cols-[3rem_1fr] gap-4">
      <span className="grid size-12 place-items-center rounded-full bg-sand text-fauve-dark">
        <Icon className="size-5" />
      </span>
      <div className="pt-1">
        <p className="mb-1 text-xs font-medium tracking-[0.2em] text-muted-foreground uppercase">{title}</p>
        {children}
      </div>
    </li>
  );
}
