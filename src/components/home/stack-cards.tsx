import { fr } from "@/lib/typo";

type Item = { title: string; text: string };

/**
 * Cartes qui s'empilent au défilement (grand écran) : chaque carte reste collée
 * en haut et la suivante vient la recouvrir exactement. Rien n'est animé :
 * seul le positionnement sticky travaille, sans coût au défilement.
 */
export function StackCards({ items }: { items: Item[] }) {
  return (
    <ol className="space-y-6 lg:pb-[24vh]">
      {items.map((item, index) => (
        <li key={item.title} className="lg:sticky lg:top-32">
          <div className="rounded-site border border-forest-900/5 bg-card shadow-photo">
            <div className="grid grid-cols-[3.5rem_1fr] items-start gap-6 p-8 md:grid-cols-[5.5rem_1fr] md:gap-8 md:p-12">
              <span aria-hidden className="pr-[0.15em] font-serif text-6xl leading-[0.85] text-forest-900 italic md:text-8xl">
                {index + 1}
              </span>
              <div className="pt-1 md:pt-3">
                <h3 className="font-serif text-3xl leading-tight text-forest-950 md:text-4xl">{fr(item.title)}</h3>
                <p className="mt-3 max-w-lg text-forest-900/70">{fr(item.text)}</p>
              </div>
            </div>
          </div>
        </li>
      ))}
    </ol>
  );
}
