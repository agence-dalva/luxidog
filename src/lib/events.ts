import "server-only";
import { promises as fs } from "node:fs";
import path from "node:path";
import { cacheLife, cacheTag } from "next/cache";
import type { LuxiEvent } from "@/lib/events-shared";

/*
  Stockage des événements dans data/events.json.
  Simple et suffisant pour un hébergement sur serveur (VPS, IONOS, etc.).
  Pour un hébergement serverless (Vercel), remplacer ces deux fonctions
  par une base de données : le reste du site n'a pas à changer.
*/
const DATA_DIR = path.join(process.cwd(), "data");
const EVENTS_FILE = path.join(DATA_DIR, "events.json");

export const EVENTS_TAG = "events";

async function readAll(): Promise<LuxiEvent[]> {
  try {
    const raw = await fs.readFile(EVENTS_FILE, "utf8");
    return JSON.parse(raw) as LuxiEvent[];
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return [];
    throw error;
  }
}

async function writeAll(events: LuxiEvent[]) {
  await fs.mkdir(DATA_DIR, { recursive: true });
  const tmp = `${EVENTS_FILE}.tmp`;
  await fs.writeFile(tmp, JSON.stringify(events, null, 2), "utf8");
  await fs.rename(tmp, EVENTS_FILE);
}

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

  const all = (await readAll()).sort(byDate);
  const now = today();
  return {
    upcoming: all.filter((e) => e.date >= now),
    past: all.filter((e) => e.date < now).reverse(),
  };
}

export async function addEvent(event: Omit<LuxiEvent, "id" | "createdAt">) {
  const all = await readAll();
  const created: LuxiEvent = {
    ...event,
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
  };
  await writeAll([...all, created]);
  return created;
}

export async function deleteEvent(id: string) {
  const all = await readAll();
  await writeAll(all.filter((e) => e.id !== id));
}
