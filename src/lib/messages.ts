import "server-only";
import { Resend } from "resend";
import { type ContactSubject, subjectMeta } from "@/app/contact/subjects";
import { jsonStore } from "@/lib/json-store";
import { formatEventDate, formatTime } from "@/lib/events-shared";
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
  return [`${formatEventDate(e.date)}, ${time}`, e.location, e.price].filter(Boolean).join(" · ");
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

const escape = (value: string) =>
  value.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

/** E-mail reçu par l'équipe : objet en évidence, coordonnées cliquables, message. */
function renderEmail(m: ContactMessage) {
  const link = (href: string, label: string) => `<a href="${escape(href)}" style="color:#9a5a24">${escape(label)}</a>`;
  // [libellé, texte brut, version HTML]
  const fields: [string, string, string][] = [
    ["Nom", m.name, escape(m.name)],
    ["E-mail", m.email, link(`mailto:${m.email}`, m.email)],
    ...(m.phone ? [["Téléphone", m.phone, link(`tel:${m.phone}`, m.phone)] as [string, string, string]] : []),
    ...(m.dogInfo ? [["Chien", m.dogInfo, escape(m.dogInfo)] as [string, string, string]] : []),
    ...(m.event
      ? [
          [
            "Événement",
            `${m.event.title} — ${describeEvent(m.event)}`,
            `<strong>${escape(m.event.title)}</strong><br>${escape(describeEvent(m.event))}`,
          ] as [string, string, string],
        ]
      : []),
  ];
  const html = `<!doctype html><html lang="fr"><body style="margin:0;background:#f6f2ea;font-family:-apple-system,Segoe UI,Helvetica,Arial,sans-serif;color:#142019">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="padding:32px 16px"><tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#ffffff;border-radius:14px;overflow:hidden">
<tr><td style="background:#0d1410;padding:24px 28px;color:#f6f2ea;font-family:Georgia,serif;font-size:22px">${escape(site.name)} <span style="color:#e0a46c;font-size:14px;font-family:-apple-system,Segoe UI,Helvetica,Arial,sans-serif">· nouveau message</span></td></tr>
<tr><td style="padding:28px 28px 8px">
<span style="display:inline-block;background:#ece4d6;color:#9a5a24;border-radius:999px;padding:6px 14px;font-size:13px;font-weight:600">${escape(m.subject)}</span>
<table role="presentation" cellpadding="0" cellspacing="0" style="margin-top:20px;font-size:15px;line-height:1.5">
${fields.map(([k, , v]) => `<tr><td style="padding:4px 16px 4px 0;color:#6f7d68;white-space:nowrap;vertical-align:top">${k}</td><td style="padding:4px 0">${v}</td></tr>`).join("")}
</table></td></tr>
<tr><td style="padding:12px 28px 28px"><div style="background:#f6f2ea;border-radius:10px;padding:18px 20px;font-size:15px;line-height:1.6;white-space:pre-line">${escape(m.message)}</div>
<p style="margin:20px 0 0;font-size:13px;color:#6f7d68">Répondez directement à cet e-mail pour écrire à ${escape(m.name)}. Le message est aussi enregistré dans l'espace gérant du site.</p></td></tr>
</table></td></tr></table></body></html>`;

  const text = [`Objet : ${m.subject}`, ...fields.map(([k, v]) => `${k} : ${v}`), "", m.message].join("\n");

  return { html, text };
}

/**
 * Envoie le message à l'équipe via Resend si RESEND_API_KEY est défini (.env.local).
 * Sans clé, le message reste consultable dans le back-office.
 */
export async function sendMessageEmail(m: ContactMessage) {
  const { RESEND_API_KEY, CONTACT_FROM, CONTACT_TO } = process.env;
  if (!RESEND_API_KEY) return false;

  const meta = subjectMeta[m.subject as ContactSubject] ?? subjectMeta["Autre demande"];
  const { html, text } = renderEmail(m);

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
 * Accusé de réception envoyé à la personne qui a écrit.
 * Volontairement neutre : il ne reprend ni son nom ni son message (seulement l'objet
 * et l'événement, choisis dans des listes fermées), pour que le formulaire ne puisse pas servir à
 * envoyer un texte arbitraire à une adresse tierce depuis l'adresse Luxi Dog.
 * Nécessite un expéditeur sur un domaine vérifié (CONTACT_FROM).
 */
export async function sendAcknowledgement(m: ContactMessage) {
  const { RESEND_API_KEY, CONTACT_FROM, CONTACT_TO } = process.env;
  if (!RESEND_API_KEY || !CONTACT_FROM) return false;

  const replyTo = (CONTACT_TO || site.email).split(",")[0].trim();
  const subjectLabel = escape(m.subject);
  const html = `<!doctype html><html lang="fr"><body style="margin:0;background:#f6f2ea;font-family:-apple-system,Segoe UI,Helvetica,Arial,sans-serif;color:#142019">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="padding:32px 16px"><tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#ffffff;border-radius:14px;overflow:hidden">
<tr><td style="background:#0d1410;padding:24px 28px;color:#f6f2ea;font-family:Georgia,serif;font-size:22px">${escape(site.name)}</td></tr>
<tr><td style="padding:32px 28px 8px;font-size:16px;line-height:1.6">
<p style="margin:0 0 16px;font-family:Georgia,serif;font-size:24px;line-height:1.25">Merci, nous avons bien reçu votre message.</p>
<p style="margin:0 0 16px">Bonjour,</p>
<p style="margin:0 0 16px">${m.event ? `Votre demande de participation à <strong>${escape(m.event.title)}</strong> (${escape(describeEvent(m.event))})` : `Votre demande « <strong>${subjectLabel}</strong> »`} nous est bien parvenue. ${escape(site.team)} vous répondent personnellement, en général sous 48&nbsp;heures.</p>
<p style="margin:0 0 16px">Pour une question urgente, vous pouvez nous appeler au <a href="${escape(site.phoneHref)}" style="color:#9a5a24;font-weight:600">${escape(site.phone)}</a>.</p>
<p style="margin:0">À très vite,<br>L'équipe ${escape(site.name)}</p>
</td></tr>
<tr><td style="padding:24px 28px 28px;font-size:13px;color:#6f7d68">${escape(site.address.street)}, ${escape(site.address.postalCode)} ${escape(site.address.city)}<br>Vous recevez cet e-mail car votre adresse a été saisie dans le formulaire de contact de notre site.</td></tr>
</table></td></tr></table></body></html>`;
  const text = [
    "Merci, nous avons bien reçu votre message.",
    "",
    "Bonjour,",
    `${m.event ? `Votre demande de participation à « ${m.event.title} » (${describeEvent(m.event)})` : `Votre demande « ${m.subject} »`} nous est bien parvenue. ${site.team} vous répondent personnellement, en général sous 48 heures.`,
    `Pour une question urgente : ${site.phone}.`,
    "",
    `À très vite,\nL'équipe ${site.name}`,
  ].join("\n");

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
