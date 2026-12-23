/**
 * Informations pratiques de Luxi Dog.
 * Tout ce qui s'affiche sur le site (en-tête, pied de page, contact, SEO) vient d'ici.
 */
export const site = {
  name: "Luxi Dog",
  slogan: "La voix canine",
  url: "https://luxidog.fr",
  description:
    "Luxi Dog, éducateur comportementaliste canin en Haute-Saône : formations d'éducateur canin, pension canine de rééducation, cours particuliers et collectifs, balades canines.",
  /** Qui accompagne les chiens, au singulier (« … accompagne chiens et maîtres ») */
  team: "Luxi Dog",
  phone: "07 70 32 78 25",
  phoneHref: "tel:+33770327825",
  email: "contact@luxidog.fr",
  address: {
    street: "4 chemin des Plaines Fouillies",
    postalCode: "70270",
    city: "Saint-Barthélemy",
    region: "Haute-Saône",
  },
  mapsQuery: "4 Chemin des Plaines Fouillies, 70270 Saint-Barthélemy",
  hours: [
    { days: "Lundi – Vendredi", time: "8h – 12h · 14h – 19h" },
    { days: "Samedi", time: "9h – 12h" },
    { days: "Dimanche", time: "9h – 12h" },
  ],
  rating: { value: "4,8", count: 37, source: "Google" },
  socials: {
    facebook: "https://www.facebook.com/Luxidog/",
    instagram: "https://www.instagram.com/luxidog/",
    google:
      "https://www.google.com/search?q=Luxi+Dog+%C3%A9ducateur+comportementaliste+canin",
  },
} as const;

export const nav = [
  { href: "/formations", label: "Formations" },
  { href: "/pension-reeducation", label: "Pension & rééducation" },
  { href: "/evenements", label: "Événements" },
  { href: "/avis", label: "Avis clients" },
] as const;
