import { Clock, MapPin, Ticket, Users } from "lucide-react";
import Image from "next/image";
import {
  eventCategories,
  eventDateParts,
  formatEventDate,
  formatPrice,
  formatTime,
  type LuxiEvent,
} from "@/lib/events-shared";
import { LinkButton } from "@/components/site/primitives";
import { cn } from "@/lib/utils";
import { fr } from "@/lib/typo";

export function EventCard({ event, past = false }: { event: LuxiEvent; past?: boolean }) {
  const cat = eventCategories[event.category];
  const { day, month } = eventDateParts(event.date);

  return (
    <article
      className={cn(
        "group grid overflow-hidden rounded-site border border-border/60 bg-card shadow-card transition-[box-shadow,translate] duration-500 hover:-translate-y-1 hover:shadow-card-hover md:grid-cols-[280px_1fr]",
        past && "opacity-70",
      )}
    >
      <div className="relative aspect-[16/10] overflow-hidden md:aspect-auto">
        <Image
          src={cat.image}
          alt=""
          fill
          sizes="(min-width: 768px) 280px, 100vw"
          placeholder="blur"
          className={cn(
            "object-cover transition-transform duration-700 group-hover:scale-105",
            past && "grayscale",
          )}
        />
        <div className="absolute top-4 left-4 flex flex-col items-center rounded-site bg-cream/95 px-4 py-2 text-forest-950 backdrop-blur">
          <span className="font-serif text-3xl leading-none">{day}</span>
          <span className="text-xs font-medium tracking-wider uppercase">{month}</span>
        </div>
      </div>
      <div className="flex flex-col p-6 md:p-8">
        <p className="text-xs font-medium tracking-[0.2em] text-fauve-dark uppercase">{cat.label}</p>
        <h3 className="mt-3 font-serif text-3xl leading-tight">{fr(event.title)}</h3>
        <p className="mt-1 text-sm text-muted-foreground">{formatEventDate(event.date)}</p>
        <p className="mt-4 whitespace-pre-line text-forest-800/80">{fr(event.description)}</p>
        <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 border-t border-border pt-5 text-sm">
          <Meta icon={Clock}>
            {formatTime(event.startTime)}
            {event.endTime && ` – ${formatTime(event.endTime)}`}
          </Meta>
          <Meta icon={MapPin}>{event.location}</Meta>
          {event.price && <Meta icon={Ticket}>{formatPrice(event.price)}</Meta>}
          {event.spots && <Meta icon={Users}>{event.spots}</Meta>}
        </div>
        {!past && (
          // Ouvre le formulaire de contact avec cet événement déjà choisi
          <div className="mt-6 flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
            <p className="font-serif text-xl italic text-forest-800">Envie de participer ?</p>
            <LinkButton href={`/contact?evenement=${event.id}`} variant="dark">
              Réserver ma place
            </LinkButton>
          </div>
        )}
      </div>
    </article>
  );
}

function Meta({ icon: Icon, children }: { icon: typeof Clock; children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-2">
      <Icon className="size-4 text-fauve-dark" aria-hidden />
      <span>{children}</span>
    </div>
  );
}
