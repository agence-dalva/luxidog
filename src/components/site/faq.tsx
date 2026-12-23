import Image, { type StaticImageData } from "next/image";
import { SectionTitle } from "@/components/site/primitives";
import { Reveal } from "@/components/site/reveal";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { coverVw } from "@/lib/image-sizes";
import { fr } from "@/lib/typo";
import { cn } from "@/lib/utils";

type FaqItem = { q: string; a: string };

export function Faq({ items }: { items: FaqItem[] }) {
  return (
    <Accordion type="single" collapsible className="space-y-3">
      {items.map((item) => (
        <AccordionItem
          key={item.q}
          value={item.q}
          className="rounded-site border border-border/60 bg-card px-6 shadow-card transition-shadow duration-500 data-[state=open]:shadow-card-hover md:px-8"
        >
          <AccordionTrigger className="py-6 text-left font-serif text-2xl font-normal hover:no-underline md:text-[1.6rem]">
            {fr(item.q)}
          </AccordionTrigger>
          <AccordionContent className="pb-6 text-base text-muted-foreground">{fr(item.a)}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}

/** Section FAQ : titre sur toute la largeur, photo à gauche, questions à droite. */
export function FaqSection({
  title,
  items,
  image,
  imageAlt,
  imagePosition,
  className,
}: {
  title: string;
  items: FaqItem[];
  image: StaticImageData;
  imageAlt: string;
  imagePosition?: string;
  /** Ex. une marge haute quand la section précédente a un fond différent */
  className?: string;
}) {
  return (
    <section className={cn("mx-auto max-w-site px-5 pb-28 md:px-8 md:pb-36 xl:px-12", className)}>
      <Reveal>
        <SectionTitle>{fr(title)}</SectionTitle>
      </Reveal>
      <div className="mt-14 grid items-start gap-10 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:sticky lg:top-28 lg:col-span-5">
          <div className="relative aspect-4/3 overflow-hidden rounded-site shadow-photo lg:aspect-4/5">
            <Image
              src={image}
              alt={imageAlt}
              fill
              sizes={`(min-width: 1024px) ${coverVw(image, 4 / 5, 38)}vw, ${coverVw(image, 4 / 3, 100)}vw`}
              className="object-cover"
              style={imagePosition ? { objectPosition: imagePosition } : undefined}
            />
          </div>
        </Reveal>
        <Reveal delay={0.1} className="lg:col-span-7">
          <Faq items={items} />
        </Reveal>
      </div>
    </section>
  );
}
