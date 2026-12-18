import { fr } from "@/lib/typo";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <Accordion type="single" collapsible className="border-t border-border">
      {items.map((item) => (
        <AccordionItem key={item.q} value={item.q} className="border-b border-border">
          <AccordionTrigger className="py-6 text-left font-serif text-2xl font-normal hover:no-underline md:text-[1.7rem]">
            {fr(item.q)}
          </AccordionTrigger>
          <AccordionContent className="pb-6 text-base text-muted-foreground">{fr(item.a)}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
