import type { StaticImageData } from "next/image";
import { photos } from "@/lib/media";

export const eventCategories = {
  balade: { label: "Balade canine", image: photos.balladeForet },
  stage: { label: "Stage", image: photos.reeducationRencontre },
  cours: { label: "Cours collectif", image: photos.raygalPortrait },
  atelier: { label: "Atelier", image: photos.meutePissenlits },
  autre: { label: "Événement", image: photos.huskyEau },
} satisfies Record<string, { label: string; image: StaticImageData }>;

export type EventCategory = keyof typeof eventCategories;

export type LuxiEvent = {
  id: string;
  title: string;
  category: EventCategory;
  /** AAAA-MM-JJ */
  date: string;
  /** HH:MM */
  startTime: string;
  endTime?: string;
  location: string;
  description: string;
  price?: string;
  spots?: string;
  createdAt: string;
};

export function isEventCategory(value: string): value is EventCategory {
  return value in eventCategories;
}

const dateFormatter = new Intl.DateTimeFormat("fr-FR", {
  weekday: "long",
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

export function formatEventDate(date: string) {
  const d = new Date(`${date}T00:00:00Z`);
  const s = dateFormatter.format(d);
  return s.charAt(0).toUpperCase() + s.slice(1);
}

export function eventDateParts(date: string) {
  const d = new Date(`${date}T00:00:00Z`);
  return {
    day: d.getUTCDate().toString().padStart(2, "0"),
    month: new Intl.DateTimeFormat("fr-FR", { month: "short", timeZone: "UTC" })
      .format(d)
      .replace(".", ""),
    year: d.getUTCFullYear(),
  };
}

export function formatTime(time: string) {
  return time.replace(":", "h");
}

/**
 * Tarif tel qu'affiché : « 15 » devient « 15 € », « 12.5 / chien » devient « 12,50 € / chien ».
 * Laissé tel quel s'il contient déjà une devise ou un mot comme « Gratuit ».
 */
export function formatPrice(price: string) {
  const p = price.trim();
  if (!/^\d/.test(p) || /€|eur/i.test(p)) return p;
  return p
    .replace(/^(\d+)(?:[.,](\d{1,2}))?\s*/, (_, int: string, dec?: string) =>
      `${int}${dec ? `,${dec.padEnd(2, "0")}` : ""}\u00a0€ `,
    )
    .trim();
}
