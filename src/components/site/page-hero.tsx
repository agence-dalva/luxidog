import { cn } from "@/lib/utils";
import Image, { type StaticImageData } from "next/image";
import { WordsReveal } from "@/components/site/reveal";
import { HeroFade } from "@/components/site/hero-fade";
import { coverVw } from "@/lib/image-sizes";
import { fr } from "@/lib/typo";

/**
 * En-tête des pages intérieures : titre à gauche, photo encadrée à droite.
 * Cadre portrait sur grand écran : les photos du client (souvent verticales)
 * y gardent toute leur netteté.
 */
export function PageHero({
  title,
  intro,
  image,
  imagePosition = "center",
  className,
  children,
}: {
  title: string;
  intro?: string;
  image: StaticImageData;
  imagePosition?: string;
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <section className={cn("bg-background", className)}>
      <div className="mx-auto grid max-w-site items-center gap-12 px-5 pt-28 pb-16 md:px-8 xl:px-12 md:pt-36 md:pb-24 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-7">
          <h1 className="max-w-3xl font-serif text-[clamp(2.8rem,6vw,5.75rem)] leading-[0.98] tracking-[-0.015em] text-forest-900">
            <WordsReveal text={fr(title)} delay={0.1} />
          </h1>
          {intro && (
            <HeroFade delay={0.45}>
              <p className="mt-8 max-w-xl text-lg text-muted-foreground md:text-xl">{fr(intro)}</p>
            </HeroFade>
          )}
          {children && <HeroFade delay={0.6}>{children}</HeroFade>}
        </div>

        <div className="lg:col-span-5">
          <HeroFade delay={0.15}>
            <div className="relative aspect-4/3 overflow-hidden rounded-site bg-forest-900 shadow-photo lg:aspect-4/5">
              <Image
                src={image}
                alt=""
                fill
                priority
                quality={90}
                // Cadre 4:3 pleine largeur sur mobile, 4:5 sur 5 colonnes (~38vw) sur grand écran
                sizes={`(min-width: 1024px) ${coverVw(image, 4 / 5, 38)}vw, ${coverVw(image, 4 / 3, 100)}vw`}
                className="object-cover"
                style={{ objectPosition: imagePosition }}
              />
            </div>
          </HeroFade>
        </div>
      </div>
    </section>
  );
}
