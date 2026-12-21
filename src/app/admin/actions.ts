"use server";

import { refresh, updateTag } from "next/cache";
import { z } from "zod";
import { checkPassword, createSession, destroySession, isAdmin } from "@/lib/auth";
import { EVENTS_TAG, addEvent, deleteEvent } from "@/lib/events";
import { eventCategories, type EventCategory } from "@/lib/events-shared";
import { deleteMessage, markMessagesRead } from "@/lib/messages";
import { clientIp, rateLimiter } from "@/lib/rate-limit";

export type FormState = { ok?: boolean; error?: string };

// 5 mauvais mots de passe par adresse IP, puis 15 minutes d'attente
const loginLimit = rateLimiter({ max: 5, windowMs: 15 * 60_000 });

export async function login(_prev: FormState, formData: FormData): Promise<FormState> {
  const ip = await clientIp();
  if (loginLimit.blocked(ip)) {
    return { error: "Trop de tentatives. Réessayez dans quelques minutes." };
  }
  const password = String(formData.get("password") ?? "");
  if (!checkPassword(password)) {
    loginLimit.hit(ip);
    await new Promise((r) => setTimeout(r, 800)); // ralentit les essais à répétition
    return { error: "Mot de passe incorrect." };
  }
  loginLimit.reset(ip);
  await createSession();
  refresh();
  return { ok: true };
}

export async function logout() {
  await destroySession();
  refresh();
}

async function requireAdmin() {
  if (!(await isAdmin())) throw new Error("Non autorisé");
}

const categoryKeys = Object.keys(eventCategories) as [EventCategory, ...EventCategory[]];

// Champs courts : une seule ligne, sans retour chariot
const line = (max: number) => z.string().trim().max(max).regex(/^[^\r\n]*$/, "Une seule ligne, sans retour à la ligne.");
const time = z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/, "Heure invalide.");

const eventSchema = z
  .object({
    title: line(120).min(3, "Titre trop court."),
    category: z.enum(categoryKeys, "Type d'événement invalide."),
    date: z.iso.date("Date invalide."),
    startTime: time,
    endTime: time.optional(),
    location: line(160).min(2, "Indiquez un lieu."),
    description: z.string().trim().min(10, "Ajoutez quelques mots de description.").max(2000),
    price: line(60).optional(),
    spots: line(60).optional(),
  })
  .refine((e) => !e.endTime || e.endTime > e.startTime, {
    message: "L'heure de fin doit être après l'heure de début.",
    path: ["endTime"],
  });

const idSchema = z.uuid();

export async function createEvent(_prev: FormState, formData: FormData): Promise<FormState> {
  await requireAdmin();
  const raw = Object.fromEntries(
    [...formData.entries()].map(([k, v]) => [k, typeof v === "string" ? v : ""]),
  );
  const parsed = eventSchema.safeParse({
    ...raw,
    endTime: raw.endTime || undefined,
    price: raw.price || undefined,
    spots: raw.spots || undefined,
  });
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Formulaire invalide." };
  }
  await addEvent(parsed.data);
  updateTag(EVENTS_TAG);
  return { ok: true };
}

export async function removeEvent(id: string) {
  await requireAdmin();
  await deleteEvent(idSchema.parse(id));
  updateTag(EVENTS_TAG);
}

export async function removeMessage(id: string) {
  await requireAdmin();
  await deleteMessage(idSchema.parse(id));
  refresh();
}

export async function markRead(ids: string[]) {
  await requireAdmin();
  await markMessagesRead(z.array(idSchema).min(1).max(500).parse(ids));
  refresh();
}
