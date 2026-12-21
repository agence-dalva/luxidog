import { fr } from "@/lib/typo";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <Accordion type="single" collapsible className="space-y-3">
      {items.map((item) => (
        <AccordionItem key={item.q} value={item.q} className="rounded-site border border-border/60 bg-card px-6 shadow-card transition-shadow duration-500 data-[state=open]:shadow-card-hover md:px-8">
          <AccordionTrigger className="py-6 text-left font-serif text-2xl font-normal hover:no-underline md:text-[1.7rem]">
            {fr(item.q)}
          </AccordionTrigger>
          <AccordionContent className="pb-6 text-base text-muted-foreground">{fr(item.a)}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
