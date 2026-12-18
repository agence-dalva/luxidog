"use server";

import { refresh, updateTag } from "next/cache";
import { z } from "zod";
import { checkPassword, createSession, destroySession, isAdmin } from "@/lib/auth";
import { EVENTS_TAG, addEvent, deleteEvent } from "@/lib/events";
import { eventCategories, type EventCategory } from "@/lib/events-shared";
import { deleteMessage } from "@/lib/messages";

export type FormState = { ok?: boolean; error?: string };

export async function login(_prev: FormState, formData: FormData): Promise<FormState> {
  const password = String(formData.get("password") ?? "");
  if (!checkPassword(password)) {
    await new Promise((r) => setTimeout(r, 800)); // ralentit les essais à répétition
    return { error: "Mot de passe incorrect." };
  }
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

const eventSchema = z.object({
  title: z.string().trim().min(3, "Titre trop court.").max(120),
  category: z.enum(categoryKeys),
  date: z.iso.date("Date invalide."),
  startTime: z.string().regex(/^\d{2}:\d{2}$/, "Heure invalide."),
  endTime: z
    .string()
    .regex(/^\d{2}:\d{2}$/)
    .optional(),
  location: z.string().trim().min(2, "Indiquez un lieu.").max(160),
  description: z.string().trim().min(10, "Ajoutez quelques mots de description.").max(2000),
  price: z.string().trim().max(60).optional(),
  spots: z.string().trim().max(60).optional(),
});

export async function createEvent(_prev: FormState, formData: FormData): Promise<FormState> {
  await requireAdmin();
  const raw = Object.fromEntries(formData);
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
  await deleteEvent(id);
  updateTag(EVENTS_TAG);
}

export async function removeMessage(id: string) {
  await requireAdmin();
  await deleteMessage(id);
  refresh();
}
