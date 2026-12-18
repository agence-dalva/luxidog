import Image, { type StaticImageData } from "next/image";
import { Eyebrow } from "@/components/site/primitives";
import { WordsReveal } from "@/components/site/reveal";
import { HeroFade } from "@/components/site/hero-fade";
import { fr } from "@/lib/typo";

/** En-tête des pages intérieures : grande photo, titre révélé mot par mot. */
export function PageHero({
  eyebrow,
  title,
  intro,
  image,
  imagePosition = "center",
  children,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  image: StaticImageData;
  imagePosition?: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="relative isolate flex min-h-[78svh] items-end overflow-hidden bg-forest-950 text-cream">
      <div className="absolute inset-0 -z-10">
        <Image
          src={image}
          alt=""
          fill
          priority
          placeholder="blur"
          sizes="100vw"
          className="object-cover"
          style={{ objectPosition: imagePosition }}
        />
      </div>
      <div className="absolute inset-0 -z-10 bg-linear-to-t from-forest-950 via-forest-950/55 to-forest-950/30" />
      <div className="absolute inset-0 -z-10 bg-linear-to-r from-forest-950/70 to-transparent" />

      <div className="mx-auto w-full max-w-7xl px-5 pt-36 pb-16 md:px-8 md:pb-24">
        <HeroFade>
          <Eyebrow tone="light">{eyebrow}</Eyebrow>
        </HeroFade>
        <h1 className="mt-6 max-w-4xl font-serif text-[clamp(3rem,8vw,6.5rem)] leading-[0.95] tracking-[-0.015em]">
          <WordsReveal text={fr(title)} delay={0.15} />
        </h1>
        {intro && (
          <HeroFade delay={0.5}>
            <p className="mt-8 max-w-2xl text-lg text-cream/75 md:text-xl">{fr(intro)}</p>
          </HeroFade>
        )}
        {children && <HeroFade delay={0.65}>{children}</HeroFade>}
      </div>
    </section>
  );
}
