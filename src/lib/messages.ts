import "server-only";
import { Resend } from "resend";
import { type ContactSubject, subjectMeta } from "@/app/contact/subjects";
import { jsonStore } from "@/lib/json-store";
import { renderAcknowledgement, renderNotification } from "@/lib/emails";
import { formatEventDate, formatPrice, formatTime } from "@/lib/events-shared";
import { site } from "@/lib/site";

/** Événement visé par une demande de réservation (copie figée au moment de l'envoi). */
export type EventRef = {
  id: string;
  title: string;
  date: string;
  startTime: string;
  endTime?: string;
  location: string;
  price?: string;
};

/** « Samedi 3 janvier 2027, 9h30 – 12h00 · Terrain Luxi Dog · 15 € » */
export function describeEvent(e: EventRef) {
  const time = formatTime(e.startTime) + (e.endTime ? ` – ${formatTime(e.endTime)}` : "");
  return [`${formatEventDate(e.date)}, ${time}`, e.location, e.price && formatPrice(e.price)].filter(Boolean).join(" · ");
}

export type ContactMessage = {
  id: string;
  /** Date de lecture dans le back-office ; absent tant que le message est « nouveau » */
  readAt?: string;
  name: string;
  email: string;
  phone?: string;
  subject: string;
  dogInfo?: string;
  /** Présent quand la personne réserve un événement précis */
  event?: EventRef;
  message: string;
  createdAt: string;
};

const store = jsonStore<ContactMessage>("messages.json");

export function readMessages() {
  return store.read();
}

export async function saveMessage(message: Omit<ContactMessage, "id" | "createdAt">) {
  const saved: ContactMessage = {
    ...message,
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
  };
  await store.update((all) => [saved, ...all]);
  return saved;
}

/** Marque des messages comme lus (pastille « nouveau » retirée dans le back-office). */
export async function markMessagesRead(ids: string[]) {
  const readAt = new Date().toISOString();
  const wanted = new Set(ids);
  await store.update((all) => all.map((m) => (wanted.has(m.id) && !m.readAt ? { ...m, readAt } : m)));
}

export async function deleteMessage(id: string) {
  await store.update((all) => all.filter((m) => m.id !== id));
}

/**
 * Envoie le message à l'équipe via Resend si RESEND_API_KEY est défini (.env.local).
 * Sans clé, le message reste consultable dans le back-office.
 */
export async function sendMessageEmail(m: ContactMessage) {
  const { RESEND_API_KEY, CONTACT_FROM, CONTACT_TO } = process.env;
  if (!RESEND_API_KEY) return false;

  const meta = subjectMeta[m.subject as ContactSubject] ?? subjectMeta["Autre demande"];
  const { html, text } = renderNotification(m);

  const { error } = await new Resend(RESEND_API_KEY).emails.send(
    {
      // Adresse d'un domaine vérifié dans Resend ; onboarding@resend.dev ne sert qu'aux essais
      from: CONTACT_FROM || `Site ${site.name} <onboarding@resend.dev>`,
      to: (CONTACT_TO || site.email).split(",").map((a) => a.trim()),
      // Nom entre guillemets, débarrassé des caractères qui casseraient l'adresse
      replyTo: `"${m.name.replace(/["<>\\]/g, "")}" <${m.email}>`,
      subject: m.event ? `Réservation · ${m.event.title} · ${m.name}` : `${meta.prefix} · ${m.name}`,
      html,
      text,
      tags: [{ name: "objet", value: meta.tag }],
    },
    // Évite un double envoi si la requête est rejouée
    { idempotencyKey: `contact-${m.id}` },
  );
  if (error) throw new Error(`Resend : ${error.message}`);
  return true;
}

/**
 * Accusé de réception envoyé à la personne qui a écrit (contenu neutre : voir emails.ts).
 * Nécessite un expéditeur sur un domaine vérifié (CONTACT_FROM).
 */
export async function sendAcknowledgement(m: ContactMessage) {
  const { RESEND_API_KEY, CONTACT_FROM, CONTACT_TO } = process.env;
  if (!RESEND_API_KEY || !CONTACT_FROM) return false;

  const replyTo = (CONTACT_TO || site.email).split(",")[0].trim();
  const { html, text } = renderAcknowledgement(m);

  const { error } = await new Resend(RESEND_API_KEY).emails.send(
    {
      from: CONTACT_FROM,
      to: m.email,
      replyTo,
      subject: m.event
        ? `Demande de participation bien reçue · ${m.event.title}`
        : `Nous avons bien reçu votre message · ${site.name}`,
      html,
      text,
      tags: [{ name: "type", value: "accuse-reception" }],
    },
    { idempotencyKey: `ack-${m.id}` },
  );
  if (error) throw new Error(`Resend (accusé de réception) : ${error.message}`);
  return true;
}
