"use server";

import { z } from "zod";
import { saveMessage, sendMessageEmail } from "@/lib/messages";
import { contactSubjects } from "./subjects";

const schema = z.object({
  name: z.string().trim().min(2, "Indiquez votre nom.").max(120),
  email: z.email("Adresse e-mail invalide.").trim().max(200),
  phone: z.string().trim().max(30).optional(),
  subject: z.enum(contactSubjects, "Choisissez un objet."),
  dogInfo: z.string().trim().max(200).optional(),
  message: z.string().trim().min(10, "Votre message est un peu court.").max(5000),
  consent: z.literal("on", "Merci d'accepter que nous utilisions vos données pour vous répondre."),
});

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
  });

  if (!parsed.success) {
    return {
      status: "error",
      message: "Certains champs sont à corriger.",
      fieldErrors: z.flattenError(parsed.error).fieldErrors,
      values: raw,
    };
  }

  const { name, email, phone, subject, dogInfo, message } = parsed.data;
  const saved = await saveMessage({ name, email, phone, subject, dogInfo, message });

  try {
    await sendMessageEmail(saved);
  } catch (error) {
    // Le message est déjà enregistré : on ne bloque pas l'internaute
    console.error("[contact] envoi e-mail impossible", error);
  }

  return {
    status: "success",
    message: "Merci ! Votre message est bien parti, nous vous répondons rapidement.",
  };
}
