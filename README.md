# Luxi Dog — La voix canine

Site vitrine de Luxi Dog, éducateurs comportementalistes canins (Saint-Barthélemy, Haute-Saône).
Réalisation : Agence Web Dalva. Domaine : luxidog.fr

## Stack

- Next.js 16.5 (App Router, Cache Components, Turbopack) · React 19.3
- Tailwind CSS 4.3 · shadcn/ui (Radix) · Aceternity UI (défilé d'avis)
- Motion 15 (animations) · Lenis (défilement fluide)
- TypeScript 7 (`@typescript/native`) + TypeScript 6 en alias pour ESLint, comme le recommande la doc Next
- Zod 4 (validation) · Nodemailer (e-mails du formulaire)

## Démarrer

```bash
npm install
cp .env.example .env.local   # puis remplir les valeurs
npm run dev                  # http://localhost:3000
```

## Pages

| Route | Contenu |
| --- | --- |
| `/` | Accueil |
| `/formations` | Formation éducateur canin |
| `/pension-reeducation` | Pension de rééducation, cas de Toby |
| `/evenements` | Agenda (alimenté par le back-office) |
| `/avis` | Avis clients et vidéos |
| `/contact` | Infos pratiques, formulaire, plan |
| `/admin` | Back-office (non indexé) |
| `/mentions-legales` | Mentions légales (à compléter) |

## Back-office

`/admin`, protégé par le mot de passe `ADMIN_PASSWORD` (session signée par `SESSION_SECRET`).
Le gérant peut :

- ajouter un événement (titre, type, date, horaires, lieu, tarif, places, description) ;
- supprimer un événement ;
- lire et supprimer les messages reçus par le formulaire de contact.

L'image d'un événement est choisie automatiquement selon son type (`src/lib/events-shared.ts`).

## Données

Événements et messages sont stockés en JSON dans `data/` (ignoré par git).
Cela suppose un hébergement avec disque persistant (VPS, serveur Node).
Pour un hébergement serverless (Vercel…), remplacer les fonctions de `src/lib/events.ts`
et `src/lib/messages.ts` par une base de données : le reste du site ne change pas.

## Où modifier quoi

- Coordonnées, horaires, réseaux : `src/lib/site.ts`
- Avis, programme de formation, étapes de la pension, FAQ : `src/lib/content.ts`
- Photos et vidéos : `src/lib/media.ts` (fichiers dans `public/media/`)
- Couleurs et polices : `src/app/globals.css`, `src/app/layout.tsx`

Les fichiers sources d'origine du client sont dans `PhotosVideos/` (ignoré par git).
