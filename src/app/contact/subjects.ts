export const contactSubjects = [
  "Formation éducateur canin",
  "Pension & rééducation",
  "Cours d'éducation",
  "Événements & balades",
  "Autre demande",
] as const;

export type ContactSubject = (typeof contactSubjects)[number];

/** Repère court par objet : préfixe du titre de l'e-mail et tag Resend (filtrage). */
export const subjectMeta: Record<ContactSubject, { tag: string; prefix: string }> = {
  "Formation éducateur canin": { tag: "formation", prefix: "Formation" },
  "Pension & rééducation": { tag: "pension", prefix: "Pension" },
  "Cours d'éducation": { tag: "cours", prefix: "Cours" },
  "Événements & balades": { tag: "evenements", prefix: "Événements" },
  "Autre demande": { tag: "autre", prefix: "Demande" },
};
