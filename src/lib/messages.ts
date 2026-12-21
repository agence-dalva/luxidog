import "server-only";
import nodemailer from "nodemailer";
import { jsonStore } from "@/lib/json-store";
import { site } from "@/lib/site";

export type ContactMessage = {
  id: string;
  name: string;
  email: string;
  phone?: string;
  subject: string;
  dogInfo?: string;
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

export async function deleteMessage(id: string) {
  await store.update((all) => all.filter((m) => m.id !== id));
}

/**
 * Envoie le message par e-mail si un serveur SMTP est configuré (.env.local).
 * Sans configuration, le message reste consultable dans le back-office.
 */
export async function sendMessageEmail(m: ContactMessage) {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, CONTACT_TO } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) return false;

  const port = Number(SMTP_PORT ?? 465);
  const transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port,
    secure: port === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });

  const lines = [
    `Nom : ${m.name}`,
    `E-mail : ${m.email}`,
    m.phone ? `Téléphone : ${m.phone}` : null,
    `Objet : ${m.subject}`,
    m.dogInfo ? `Chien : ${m.dogInfo}` : null,
    "",
    m.message,
  ].filter((l) => l !== null);

  await transporter.sendMail({
    from: `"Site ${site.name}" <${SMTP_USER}>`,
    to: CONTACT_TO || site.email,
    replyTo: { name: m.name, address: m.email },
    subject: `[Site] ${m.subject} — ${m.name}`,
    text: lines.join("\n"),
  });
  return true;
}
