import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Mentions légales",
  robots: { index: false },
};

/* Les éléments entre crochets sont à compléter avec les informations légales du client. */
export default function MentionsLegalesPage() {
  return (
    <section className="mx-auto max-w-3xl px-5 pt-36 pb-28 md:px-8">
      <h1 className="font-serif text-6xl">Mentions légales</h1>
      <div className="mt-12 space-y-10 text-muted-foreground [&_h2]:mb-3 [&_h2]:font-serif [&_h2]:text-3xl [&_h2]:text-foreground">
        <div>
          <h2>Éditeur du site</h2>
          <p>
            {site.name} — [forme juridique, nom du responsable]
            <br />
            {site.address.street}, {site.address.postalCode} {site.address.city}
            <br />
            SIRET : [à compléter]
            <br />
            Téléphone : {site.phone} · E-mail : {site.email}
            <br />
            Directeur de la publication : [à compléter]
          </p>
        </div>
        <div>
          <h2>Conception & réalisation</h2>
          <p>Agence Web Dalva</p>
        </div>
        <div>
          <h2>Hébergement</h2>
          <p>
            <span className="text-foreground">Site internet</span> : Vercel Inc.
            <br />
            440 N Barranca Avenue #4133, Covina, CA 91723, États-Unis
            <br />
            <a href="https://vercel.com/contact" className="underline underline-offset-4 hover:text-foreground">vercel.com/contact</a>
          </p>
          <p className="mt-5">
            <span className="text-foreground">Nom de domaine et messagerie</span> : Hostinger International Ltd
            <br />
            61 Lordou Vironos str., 6023 Larnaca, Chypre
            <br />
            <a href="https://www.hostinger.com/fr/contact" className="underline underline-offset-4 hover:text-foreground">hostinger.com/fr/contact</a>
          </p>
        </div>
        <div>
          <h2>Données personnelles</h2>
          <p>
            Les informations transmises via le formulaire de contact sont utilisées uniquement pour
            répondre à votre demande. Elles ne sont ni cédées ni vendues à des tiers. Conformément au
            RGPD, vous pouvez demander l&apos;accès, la rectification ou la suppression de vos données
            en écrivant à {site.email}.
          </p>
        </div>
        <div>
          <h2>Cookies</h2>
          <p>
            Ce site n&apos;utilise pas de cookies publicitaires ni de mesure d&apos;audience. La carte
            Google Maps de la page Contact ne se charge qu&apos;à votre demande. La publication
            Facebook présentée sur la page Formations est chargée depuis Facebook, qui peut déposer
            ses propres cookies.
          </p>
        </div>
        <div>
          <h2>Crédits photos</h2>
          <p>Photos et vidéos : {site.name}, tous droits réservés.</p>
        </div>
      </div>
    </section>
  );
}
