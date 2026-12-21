"use server";

import { z } from "zod";
import { getEvents } from "@/lib/events";
import { type EventRef, saveMessage, sendAcknowledgement, sendMessageEmail } from "@/lib/messages";
import { clientIp, rateLimiter } from "@/lib/rate-limit";
import { contactSubjects } from "./subjects";

// Champs courts : une seule ligne (ils finissent dans les en-têtes de l'e-mail)
const line = (max: number) => z.string().trim().max(max).regex(/^[^\r\n]*$/, "Une seule ligne, sans retour à la ligne.");

const schema = z.object({
  name: line(120).min(2, "Indiquez votre nom."),
  email: z.email("Adresse e-mail invalide.").trim().max(200),
  phone: z
    .string()
    .trim()
    .max(30)
    .regex(/^\+?[\d\s().-]{6,}$/, "Numéro de téléphone invalide.")
    .optional(),
  subject: z.enum(contactSubjects, "Choisissez un objet."),
  dogInfo: line(200).optional(),
  eventId: z.uuid().optional(),
  message: z.string().trim().min(10, "Votre message est un peu court.").max(5000),
  consent: z.literal("on", "Merci d'accepter que nous utilisions vos données pour vous répondre."),
});

// 5 messages par adresse IP toutes les 10 minutes : largement assez pour un humain
const contactLimit = rateLimiter({ max: 5, windowMs: 10 * 60_000 });

export type ContactState = {
  status: "idle" | "success" | "error";
  message?: string;
  fieldErrors?: Partial<Record<keyof z.infer<typeof schema>, string[]>>;
  /** Valeurs saisies, renvoyées pour ne rien perdre en cas d'erreur */
  values?: Record<string, string>;
};

export async function sendContact(_prev: ContactState, formData: FormData): Promise<ContactState> {
  // Champ piège invisible : rempli uniquement par les robots
  if (formData.get("website")) return { status: "success" };

  const raw = Object.fromEntries(
    [...formData.entries()].map(([k, v]) => [k, typeof v === "string" ? v : ""]),
  ) as Record<string, string>;
  const parsed = schema.safeParse({
    ...raw,
    phone: raw.phone || undefined,
    dogInfo: raw.dogInfo || undefined,
    eventId: raw.eventId || undefined,
  });

  if (!parsed.success) {
    return {
      status: "error",
      message: "Certains champs sont à corriger.",
      fieldErrors: z.flattenError(parsed.error).fieldErrors,
      values: raw,
    };
  }

  const ip = await clientIp();
  if (contactLimit.blocked(ip)) {
    return {
      status: "error",
      message: "Vous avez envoyé plusieurs messages à la suite : réessayez dans quelques minutes, ou appelez-nous.",
      values: raw,
    };
  }
  contactLimit.hit(ip);

  const { name, email, phone, subject, dogInfo, eventId, message } = parsed.data;

  // Réservation : l'événement doit exister et être encore à venir ; on en garde une copie
  // (date, lieu, prix…) pour que le message reste lisible même si l'événement change.
  let event: EventRef | undefined;
  if (eventId && subject === "Événements & balades") {
    const found = (await getEvents()).upcoming.find((e) => e.id === eventId);
    if (!found) {
      return {
        status: "error",
        message: "Certains champs sont à corriger.",
        fieldErrors: { eventId: ["Cet événement n'est plus disponible. Choisissez-en un autre."] },
        values: { ...raw, eventId: "" },
      };
    }
    const { id, title, date, startTime, endTime, location, price } = found;
    event = { id, title, date, startTime, endTime, location, price };
  }

  const saved = await saveMessage({ name, email, phone, subject, dogInfo, event, message });

  // Le message est déjà enregistré : un échec d'envoi ne bloque pas l'internaute
  const [notification, acknowledgement] = await Promise.allSettled([
    sendMessageEmail(saved),
    sendAcknowledgement(saved),
  ]);
  if (notification.status === "rejected") console.error("[contact] notification impossible", notification.reason);
  if (acknowledgement.status === "rejected") console.error("[contact] accusé de réception impossible", acknowledgement.reason);

  return {
    status: "success",
    message: "Merci ! Votre message est bien parti, nous vous répondons rapidement.",
  };
}
