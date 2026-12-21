import "server-only";
import { formatEventDate, formatPrice, formatTime } from "@/lib/events-shared";
import type { ContactMessage, EventRef } from "@/lib/messages";
import { site } from "@/lib/site";

/**
 * Modèles des e-mails du formulaire de contact.
 * HTML « à l'ancienne » (tableaux, styles en ligne) : c'est ce que Gmail, Outlook et
 * Apple Mail affichent tous correctement.
 */

const c = {
  page: "#f3efe7",
  card: "#ffffff",
  line: "#ece5d8",
  ink: "#142019",
  muted: "#6f7d68",
  dark: "#0f1712",
  cream: "#f6f2ea",
  sand: "#f7f2e9",
  sandLine: "#eadfcd",
  fauve: "#c07a3c",
  fauveDark: "#9a5a24",
  fauveLight: "#e0a46c",
};
const sans = "-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif";
const serif = "Fraunces,Georgia,'Times New Roman',serif";

const escape = (value: string) =>
  value.replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[ch]!);

/** « 0645274663 » → « 06 45 27 46 63 » ; laissé tel quel s'il n'est pas reconnu */
export function formatPhone(phone: string) {
  const digits = phone.replace(/\D/g, "");
  if (/^0\d{9}$/.test(digits)) return digits.replace(/(\d{2})(?=\d)/g, "$1 ");
  if (/^33\d{9}$/.test(digits)) return `+33 ${digits.slice(2, 3)} ${digits.slice(3).replace(/(\d{2})(?=\d)/g, "$1 ")}`;
  return phone;
}

const eventTime = (e: EventRef) => formatTime(e.startTime) + (e.endTime ? ` – ${formatTime(e.endTime)}` : "");

/** Détails d'un événement, dans l'ordre d'affichage */
function eventRows(e: EventRef): [string, string][] {
  return [
    ["Date", formatEventDate(e.date)],
    ["Horaires", eventTime(e)],
    ["Lieu", e.location],
    ...(e.price ? [["Tarif", formatPrice(e.price)] as [string, string]] : []),
  ];
}

// ——— Briques de mise en page ———

function layout({ preheader, badge, body, footer }: { preheader: string; badge?: string; body: string; footer: string }) {
  return `<!doctype html>
<html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="light"><meta name="supported-color-schemes" content="light"><title>${escape(site.name)}</title>
<style>@media (max-width:480px){.px{padding-left:22px!important;padding-right:22px!important}.outer{padding:20px 10px!important}}</style></head>
<body style="margin:0;padding:0;background:${c.page};-webkit-text-size-adjust:100%">
<div style="display:none;max-height:0;overflow:hidden;opacity:0">${escape(preheader)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${c.page}"><tr><td align="center" class="outer" style="padding:40px 16px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:${c.card};border:1px solid ${c.line};border-radius:18px;overflow:hidden;font-family:${sans};color:${c.ink}">
<tr><td class="px" style="background:${c.dark};padding:24px 32px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr>
<td style="font-family:${serif};font-size:24px;color:${c.cream};letter-spacing:-0.2px">${escape(site.name)}</td>
${badge ? `<td align="right" style="font-size:11px;font-weight:600;letter-spacing:1.6px;text-transform:uppercase;color:${c.fauveLight}">${escape(badge)}</td>` : ""}
</tr></table></td></tr>
${body}
</table>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px"><tr>
<td align="center" style="padding:24px 24px 0;font-family:${sans};font-size:12px;line-height:1.6;color:${c.muted}">${footer}</td>
</tr></table>
</td></tr></table></body></html>`;
}

const section = (html: string, padding = "0 32px 28px") => `<tr><td class="px" style="padding:${padding}">${html}</td></tr>`;

const label = (text: string) =>
  `<p style="margin:0 0 10px;font-size:11px;font-weight:600;letter-spacing:1.6px;text-transform:uppercase;color:${c.muted}">${escape(text)}</p>`;

/** Lignes « libellé / valeur » séparées par un filet ; les valeurs sont déjà en HTML */
function rows(items: [string, string][], { compact = false } = {}) {
  const pad = compact ? "7px" : "12px";
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="font-size:15px;line-height:1.5">
${items
  .map(
    ([k, v], i) => `<tr>
<td width="${compact ? 84 : 112}" valign="top" style="padding:${pad} 16px ${pad} 0;color:${c.muted};font-size:14px;white-space:nowrap;${i && !compact ? `border-top:1px solid ${c.line};` : ""}">${escape(k)}</td>
<td valign="top" style="padding:${pad} 0;${i && !compact ? `border-top:1px solid ${c.line};` : ""}">${v}</td>
</tr>`,
  )
  .join("")}
</table>`;
}

/** Encadré sable avec le titre de l'événement et ses détails */
function eventCard(e: EventRef) {
  const items = eventRows(e).map(([k, v]): [string, string] => [k, k === "Tarif" ? `<strong>${escape(v)}</strong>` : escape(v)]);
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${c.sand};border:1px solid ${c.sandLine};border-radius:14px">
<tr><td style="padding:20px 20px 14px">
<p style="margin:0 0 4px;font-size:11px;font-weight:600;letter-spacing:1.6px;text-transform:uppercase;color:${c.fauveDark}">Événement</p>
<p style="margin:0 0 10px;font-family:${serif};font-size:21px;line-height:1.25">${escape(e.title)}</p>
${rows(items, { compact: true })}
</td></tr></table>`;
}

function button(href: string, text: string, variant: "dark" | "outline" = "dark") {
  const style =
    variant === "dark"
      ? `background:${c.ink};color:${c.cream};border:1px solid ${c.ink}`
      : `background:${c.card};color:${c.ink};border:1px solid #cfc6b6`;
  return `<a href="${escape(href)}" style="display:inline-block;${style};border-radius:10px;padding:12px 20px;font-size:14px;font-weight:600;text-decoration:none">${escape(text)}</a>`;
}

const receivedAt = (iso: string) =>
  new Intl.DateTimeFormat("fr-FR", { dateStyle: "full", timeStyle: "short", timeZone: "Europe/Paris" })
    .format(new Date(iso))
    .replace(":", " h ");

const firstName = (name: string) => name.trim().split(/\s+/)[0];

// ——— E-mail reçu par l'équipe ———

export function renderNotification(m: ContactMessage) {
  const e = m.event;
  const heading = e ? `${m.name} souhaite réserver une\u00a0place` : `${m.name} vous a écrit`;
  const replySubject = `Re : ${e ? e.title : m.subject}`;

  const contact: [string, string][] = [
    ["Nom", escape(m.name)],
    ["E-mail", `<a href="mailto:${escape(m.email)}" style="color:${c.fauveDark}">${escape(m.email)}</a>`],
    ...(m.phone
      ? [["Téléphone", `<a href="tel:${escape(m.phone.replace(/[^\d+]/g, ""))}" style="color:${c.fauveDark}">${escape(formatPhone(m.phone))}</a>`] as [string, string]]
      : []),
    ...(m.dogInfo ? [["Son chien", escape(m.dogInfo)] as [string, string]] : []),
  ];

  const body = [
    section(
      `<p style="margin:0 0 10px;font-size:12px;font-weight:600;letter-spacing:1.4px;text-transform:uppercase;color:${c.fauveDark}">${escape(m.subject)}</p>
<h1 style="margin:0;font-family:${serif};font-size:28px;line-height:1.2;font-weight:400">${escape(heading)}</h1>
<p style="margin:8px 0 0;font-size:14px;color:${c.muted}">Reçu le ${escape(receivedAt(m.createdAt))}</p>`,
      "36px 32px 28px",
    ),
    e ? section(eventCard(e)) : "",
    section(label("Coordonnées") + rows(contact)),
    section(
      label("Message") +
        `<div style="border-left:3px solid ${c.fauve};padding:2px 0 2px 18px;font-size:16px;line-height:1.65;white-space:pre-line">${escape(m.message)}</div>`,
    ),
    section(
      `${button(`mailto:${m.email}?subject=${encodeURIComponent(replySubject)}`, `Répondre à ${firstName(m.name)}`)}${
        m.phone ? `&nbsp;&nbsp;${button(`tel:${m.phone.replace(/[^\d+]/g, "")}`, "Appeler", "outline")}` : ""
      }`,
      "4px 32px 32px",
    ),
    section(
      `<p style="margin:0;font-size:13px;line-height:1.6;color:${c.muted}">Vous pouvez aussi répondre directement à cet e-mail. Le message est enregistré dans <a href="${site.url}/admin" style="color:${c.muted}">l’espace gérant</a> du site.</p>`,
      `20px 32px 24px;border-top:1px solid ${c.line}`,
    ),
  ].join("\n");

  const html = layout({
    preheader: e ? `${e.title} · ${formatEventDate(e.date)}` : m.message.slice(0, 120),
    badge: e ? "Réservation" : "Nouveau message",
    body,
    footer: `Message envoyé depuis le formulaire de contact de ${escape(site.url.replace(/^https?:\/\//, ""))}`,
  });

  const text = [
    heading,
    `Objet : ${m.subject}`,
    `Reçu le ${receivedAt(m.createdAt)}`,
    ...(e ? ["", `ÉVÉNEMENT : ${e.title}`, ...eventRows(e).map(([k, v]) => `${k} : ${v}`)] : []),
    "",
    "COORDONNÉES",
    `Nom : ${m.name}`,
    `E-mail : ${m.email}`,
    ...(m.phone ? [`Téléphone : ${formatPhone(m.phone)}`] : []),
    ...(m.dogInfo ? [`Son chien : ${m.dogInfo}`] : []),
    "",
    "MESSAGE",
    m.message,
  ].join("\n");

  return { html, text };
}

// ——— Accusé de réception envoyé à la personne ———
// Volontairement neutre : ni son nom ni son message, seulement l'objet et l'événement
// (choisis dans des listes fermées). Le formulaire ne peut donc pas servir à envoyer
// un texte arbitraire à une adresse tierce depuis l'adresse Luxi Dog.

export function renderAcknowledgement(m: ContactMessage) {
  const e = m.event;
  const intro = e
    ? "Votre demande de participation nous est bien parvenue. Nous revenons vers vous pour confirmer votre place."
    : `Votre demande « ${m.subject} » nous est bien parvenue.`;
  const answer = `${site.team} vous répondent personnellement, en général sous 48 heures.`;
  const address = `${site.address.street}, ${site.address.postalCode} ${site.address.city}`;

  const body = [
    section(
      `<h1 style="margin:0 0 20px;font-family:${serif};font-size:28px;line-height:1.2;font-weight:400">Merci, c’est bien reçu.</h1>
<p style="margin:0 0 14px;font-size:16px;line-height:1.65">Bonjour,</p>
<p style="margin:0 0 14px;font-size:16px;line-height:1.65">${escape(intro)}</p>
<p style="margin:0;font-size:16px;line-height:1.65">${escape(answer).replace("48 heures", "48&nbsp;heures")}</p>`,
      "36px 32px 28px",
    ),
    e ? section(eventCard(e)) : "",
    section(
      `<p style="margin:0 0 14px;font-size:15px;line-height:1.6;color:${c.muted}">Une question urgente\u00a0? Appelez-nous directement.</p>${button(site.phoneHref, site.phone, "outline")}`,
    ),
    section(
      `<p style="margin:0;font-size:16px;line-height:1.65">À très vite,<br><span style="font-family:${serif};font-size:19px">${escape(site.team)}</span><br><span style="font-size:14px;color:${c.muted}">${escape(site.name)} · ${escape(site.slogan)}</span></p>`,
      `24px 32px 28px;border-top:1px solid ${c.line}`,
    ),
  ].join("\n");

  const html = layout({
    preheader: e ? `${e.title} · ${formatEventDate(e.date)}` : answer,
    body,
    footer: `${escape(address)} · <a href="${site.url}" style="color:${c.muted}">${escape(site.url.replace(/^https?:\/\//, ""))}</a><br>Vous recevez cet e-mail car votre adresse a été saisie dans notre formulaire de contact.`,
  });

  const text = [
    "Merci, c’est bien reçu.",
    "",
    "Bonjour,",
    intro,
    ...(e ? ["", `ÉVÉNEMENT : ${e.title}`, ...eventRows(e).map(([k, v]) => `${k} : ${v}`)] : []),
    "",
    answer,
    `Une question urgente\u00a0? ${site.phone}`,
    "",
    `À très vite,\n${site.team} · ${site.name}`,
    "",
    address,
    site.url,
  ].join("\n");

  return { html, text };
}
