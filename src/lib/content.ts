/**
 * Contenus éditoriaux du site.
 * Les avis proviennent des avis Google publics de Luxi Dog.
 */

export type Testimonial = {
  quote: string;
  name: string;
  context: string;
  rating: number;
};

import { fr } from "@/lib/typo";

const testimonialsRaw: Testimonial[] = [
  {
    quote:
      "Olivier et Hélène ont su résoudre mon problème avec Jeff, son agressivité vis-à-vis de ses congénères.",
    name: "Geneviève L.",
    context: "Agressivité envers les congénères",
    rating: 5,
  },
  {
    quote:
      "Un grand merci à Olivier et Hélène qui, en quelques séances particulières, ont fait de notre Lisa une chienne plus du tout craintive…",
    name: "Hervé P.",
    context: "Chienne craintive",
    rating: 5,
  },
  {
    quote:
      "Olivier a su me montrer comment corriger son comportement : au bout de deux jours, je voyais déjà des changements !",
    name: "Mihael C.",
    context: "Rééducation",
    rating: 5,
  },
  {
    quote:
      "Après 3 séances à mon domicile, mon malinois de 7 ans est devenu plus obéissant…",
    name: "Marie G.",
    context: "Cours à domicile",
    rating: 5,
  },
  {
    quote: "Super éducateur qui va droit au but. Toujours disponible pour des conseils.",
    name: "Robin G.",
    context: "Éducation",
    rating: 5,
  },
  {
    quote:
      "Excellente expérience, à poursuivre dans le temps, pour un compagnon canin bien dans sa tête et dans son corps.",
    name: "Eurydice E.",
    context: "Suivi au long cours",
    rating: 5,
  },
  {
    quote: "Je recommande vivement Olivier et Hélène !",
    name: "Claire M.",
    context: "Éducation",
    rating: 5,
  },
];

export const testimonials = testimonialsRaw.map((t) => ({ ...t, quote: fr(t.quote) }));

export const formationModules = [
  {
    title: "Comprendre le chien",
    text: "Éthologie, communication et langage canin, besoins fondamentaux, développement du chiot à l'adulte.",
  },
  {
    title: "Les mécanismes d'apprentissage",
    text: "Comment le chien apprend, motivation, timing, cohérence : les bases d'une éducation qui tient dans la durée.",
  },
  {
    title: "Troubles du comportement",
    text: "Peurs, réactivité, agressivité, anxiété : identifier les causes, évaluer les risques, construire un plan de travail.",
  },
  {
    title: "Pratique terrain",
    text: "Manipulation, lecture du chien en temps réel, travail avec des chiens de tous profils, accompagnés par un professionnel.",
  },
  {
    title: "Accompagner les maîtres",
    text: "Expliquer, transmettre, faire progresser le binôme : le métier d'éducateur, c'est aussi la pédagogie humaine.",
  },
  {
    title: "Cadre légal et installation",
    text: "Réglementation, chiens catégorisés, sécurité, responsabilité : les clés pour exercer sereinement.",
  },
];

export const pensionSteps = [
  {
    title: "Bilan comportemental",
    text: "Une première rencontre pour comprendre l'histoire du chien, son environnement et la problématique. Rien n'est décidé sans ce bilan.",
  },
  {
    title: "Séjour en pension",
    text: "Le chien est pris en charge dans un cadre calme et structuré, loin des habitudes qui entretiennent le problème.",
  },
  {
    title: "Travail quotidien",
    text: "Séances sur le terrain, socialisation encadrée, sorties en extérieur : des progrès réguliers, filmés et partagés avec vous.",
  },
  {
    title: "Passation au maître",
    text: "Vous apprenez à votre tour les bons gestes, avec votre chien, pour que les acquis tiennent à la maison.",
  },
  {
    title: "Suivi après le retour",
    text: "Nous restons disponibles pour vous conseiller et ajuster si besoin, le temps que la nouvelle routine s'installe.",
  },
];

export const pensionIssues = [
  "Agressivité envers les humains ou les congénères",
  "Morsures",
  "Peurs et chiens craintifs",
  "Réactivité en laisse",
  "Destructions, anxiété de séparation",
  "Absence de rappel",
];

export const pensionFaq = [
  {
    q: "Combien de temps dure un séjour de rééducation ?",
    a: "Chaque chien est différent : la durée est définie avec vous après le bilan comportemental, en fonction de la problématique et des progrès observés.",
  },
  {
    q: "Mon chien va-t-il oublier ce qu'il a appris en rentrant à la maison ?",
    a: "C'est tout l'enjeu de la passation : avant le retour, nous travaillons avec vous et votre chien pour que vous sachiez reproduire les bons gestes au quotidien.",
  },
  {
    q: "Prenez-vous en charge les chiens qui ont déjà mordu ?",
    a: "Oui, c'est l'une de nos spécialités. Chaque situation est évaluée lors du bilan pour définir un accompagnement adapté et sécurisé.",
  },
  {
    q: "Quels sont les tarifs ?",
    a: "Les tarifs dépendent de la durée du séjour et de l'accompagnement nécessaire. Contactez-nous pour un devis personnalisé après le bilan.",
  },
];

export const formationFaq = [
  {
    q: "À qui s'adresse la formation ?",
    a: "Aux personnes en reconversion qui veulent faire du chien leur métier, aux professionnels du monde canin (pension, élevage, toilettage, refuge) et aux passionnés qui veulent aller plus loin.",
  },
  {
    q: "Comment se déroule la formation ?",
    a: "La théorie est systématiquement mise en pratique sur le terrain, avec de vrais chiens et de vraies problématiques. Le programme détaillé et le calendrier sont envoyés sur demande.",
  },
  {
    q: "Quels sont les tarifs et les prochaines dates ?",
    a: "Contactez-nous : nous vous envoyons le programme complet, les dates des prochaines sessions et les tarifs.",
  },
];
