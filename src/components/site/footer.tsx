import { ArrowUpRight } from "lucide-react";
import { cacheLife } from "next/cache";
import Link from "next/link";
import { Logo } from "@/components/site/logo";
import { FacebookIcon, InstagramIcon } from "@/components/site/social-icons";
import { nav, site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="grain relative overflow-hidden bg-forest-950 text-cream">
      <div className="mx-auto max-w-site px-5 pt-20 pb-10 md:px-8 xl:px-12">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Logo />
            <p className="mt-6 max-w-sm text-cream/60">
              Éducateurs comportementalistes canins en Haute-Saône. Formations, pension de
              rééducation, cours et balades : nous apprenons aux maîtres à écouter leur chien.
            </p>
            <div className="mt-8 flex gap-3">
              <SocialLink href={site.socials.facebook} label="Facebook">
                <FacebookIcon className="size-4" />
              </SocialLink>
              <SocialLink href={site.socials.instagram} label="Instagram">
                <InstagramIcon className="size-4" />
              </SocialLink>
            </div>
          </div>

          <div className="lg:col-span-2">
            <FooterTitle>Le site</FooterTitle>
            <ul className="space-y-3 text-cream/70">
              {[{ href: "/", label: "Accueil" }, ...nav, { href: "/contact", label: "Contact" }].map(
                (item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="transition-colors hover:text-fauve-light">
                      {item.label}
                    </Link>
                  </li>
                ),
              )}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <FooterTitle>Horaires</FooterTitle>
            <ul className="space-y-3 text-sm text-cream/70">
              {site.hours.map((h) => (
                <li key={h.days}>
                  <span className="block text-cream">{h.days}</span>
                  {h.time}
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <FooterTitle>Nous trouver</FooterTitle>
            <address className="space-y-3 text-cream/70 not-italic">
              <p>
                {site.address.street}
                <br />
                {site.address.postalCode} {site.address.city}
              </p>
              <p>
                <a href={site.phoneHref} className="text-cream hover:text-fauve-light">
                  {site.phone}
                </a>
                <br />
                <a href={`mailto:${site.email}`} className="hover:text-fauve-light">
                  {site.email}
                </a>
              </p>
            </address>
          </div>
        </div>

        <p className="mt-16 font-serif text-2xl text-cream/40 italic">La voix canine.</p>

        <div className="mt-8 flex flex-col gap-4 border-t border-cream/10 pt-8 text-sm text-cream/50 md:flex-row md:items-center md:justify-between">
          <p>
            © <CopyrightYear /> {site.name}. Tous droits réservés.
          </p>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <Link href="/mentions-legales" className="hover:text-cream">
              Mentions légales
            </Link>
            <a
              href="https://www.agence-dalva.fr/"
              target="_blank"
              rel="noopener"
              className="inline-flex items-center gap-1 transition-colors hover:text-fauve-light"
            >
              Site réalisé par Agence Web Dalva <ArrowUpRight className="size-3" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

async function CopyrightYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}

function FooterTitle({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="mb-5 text-xs font-medium tracking-[0.2em] text-fauve-light uppercase">
      {children}
    </h3>
  );
}

function SocialLink({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="grid size-11 place-items-center rounded-site border border-cream/15 text-cream/80 transition-colors hover:border-fauve-light hover:text-fauve-light"
    >
      {children}
    </a>
  );
}
