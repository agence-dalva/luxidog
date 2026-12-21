import Image from "next/image";
import { LinkButton } from "@/components/site/primitives";
import { Reveal } from "@/components/site/reveal";
import { photos } from "@/lib/media";
import { site } from "@/lib/site";
import { fr } from "@/lib/typo";

export function CtaBand({
  title = "Parlons de votre chien.",
  text = "Un comportement qui vous inquiète, un projet de formation, une question ? Décrivez-nous votre situation : nous vous répondons personnellement.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="px-3 py-3 md:px-5 md:py-5">
      <div className="relative isolate overflow-hidden rounded-site bg-forest-900 text-cream shadow-photo">
        <Image
          src={photos.balladeForetPaysage}
          alt=""
          fill
          sizes="100vw"
          placeholder="blur"
          className="-z-10 object-cover object-[50%_45%] opacity-70"
        />
        <div className="absolute inset-0 -z-10 bg-linear-to-r from-forest-950 via-forest-950/75 to-forest-950/10" />
        <div className="mx-auto max-w-site px-6 py-24 md:px-12 md:py-32">
          <Reveal>
            <h2 className="font-serif text-[clamp(2.8rem,7vw,5.75rem)] leading-[0.95]">{fr(title)}</h2>
          </Reveal>
          <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:items-end">
            <Reveal delay={0.1} className="lg:col-span-8">
              <p className="max-w-xl text-lg text-cream/70">{fr(text)}</p>
            </Reveal>
            <Reveal delay={0.15} className="flex flex-col gap-3 sm:flex-row lg:col-span-4 lg:justify-end">
              <LinkButton href="/contact">Écrire un message</LinkButton>
              <LinkButton href={site.phoneHref} variant="outline-light">
                {site.phone}
              </LinkButton>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
