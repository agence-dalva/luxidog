import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import type { LuxiEvent } from "@/lib/events-shared";
import { jsonStore } from "@/lib/json-store";

/*
  Stockage des événements dans data/events.json (voir json-store).
  Pour un hébergement serverless (Vercel), remplacer le stockage
  par une base de données : le reste du site n'a pas à changer.
*/
const store = jsonStore<LuxiEvent>("events.json");

export const EVENTS_TAG = "events";

function byDate(a: LuxiEvent, b: LuxiEvent) {
  return `${a.date}T${a.startTime}`.localeCompare(`${b.date}T${b.startTime}`);
}

function today() {
  // Date du jour à Paris, au format AAAA-MM-JJ
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Paris" }).format(new Date());
}

/** Tous les événements, triés, séparés en « à venir » et « passés ». */
export async function getEvents() {
  "use cache";
  cacheTag(EVENTS_TAG);
  cacheLife("hours");

  const all = (await store.read()).sort(byDate);
  const now = today();
  return {
    upcoming: all.filter((e) => e.date >= now),
    past: all.filter((e) => e.date < now).reverse(),
  };
}

export async function addEvent(event: Omit<LuxiEvent, "id" | "createdAt">) {
  const created: LuxiEvent = {
    ...event,
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
  };
  await store.update((all) => [...all, created]);
  return created;
}

export async function deleteEvent(id: string) {
  await store.update((all) => all.filter((e) => e.id !== id));
}
