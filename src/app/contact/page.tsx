import { Clock, Mail, MapPin, Phone } from "lucide-react";
import type { Metadata } from "next";
import { Suspense } from "react";
import { ContactForm } from "@/components/contact/contact-form";
import { MapEmbed } from "@/components/contact/map-embed";
import { PageHero } from "@/components/site/page-hero";
import { Eyebrow } from "@/components/site/primitives";
import { Reveal } from "@/components/site/reveal";
import { FacebookIcon, InstagramIcon } from "@/components/site/social-icons";
import { photos } from "@/lib/media";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact & infos pratiques",
  description: `Contactez Luxi Dog à ${site.address.city} : ${site.phone}. Horaires, adresse, plan d'accès et formulaire de contact.`,
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Parlons de votre chien."
        intro="Une question, un projet de formation, un comportement qui vous inquiète ? Écrivez-nous ou appelez-nous : nous vous répondons personnellement."
        image={photos.raygalPortrait}
        imagePosition="40% 40%"
      />

      <section className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Infos pratiques */}
          <Reveal id="infos-pratiques" className="scroll-mt-28 lg:col-span-5">
            <Eyebrow>Infos pratiques</Eyebrow>
            <ul className="mt-10 space-y-8">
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
                  className="inline-flex h-11 items-center gap-2 rounded-full border border-forest-900/20 px-5 text-sm transition-colors hover:border-forest-900"
                >
                  <Icon className="size-4" /> {label}
                </a>
              ))}
            </div>
          </Reveal>

          {/* Formulaire */}
          <Reveal delay={0.1} className="lg:col-span-7">
            <div className="relative rounded-[2rem] border border-border bg-card p-6 shadow-[0_40px_80px_-50px_rgb(20_32_25/0.35)] md:p-10">
              <h2 className="font-serif text-4xl">Écrivez-nous</h2>
              <p className="mt-2 mb-8 text-muted-foreground">Nous vous répondons personnellement, au plus vite.</p>
              <Suspense fallback={<div className="min-h-[520px]" />}>
                <ContactForm />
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
