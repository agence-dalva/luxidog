"use client";

import { useLenis } from "lenis/react";
import { ArrowUpRight, Menu, Phone, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Logo } from "@/components/site/logo";
import { nav, site } from "@/lib/site";
import { cn } from "@/lib/utils";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // Ferme le menu mobile quand on change de page
  const [menuPath, setMenuPath] = useState(pathname);
  if (menuPath !== pathname) {
    setMenuPath(pathname);
    setOpen(false);
  }

  const lenis = useLenis();
  useEffect(() => {
    if (open) lenis?.stop();
    else lenis?.start();
  }, [open, lenis]);

  return (
    <>
      <header
        className="fixed inset-x-0 top-3 z-50 mx-auto max-w-site px-3 md:top-4 md:px-8 xl:px-12"
      >
        <div
          className="flex h-16 items-center justify-between rounded-site border border-cream/10 bg-forest-950/95 pr-2.5 pl-5 shadow-photo backdrop-blur-md md:pl-6"
        >
          <Link href="/" aria-label="Luxi Dog, accueil">
            <Logo />
          </Link>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Navigation principale">
            {nav.map((item) => {
              const active = pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "group/link relative px-3.5 py-2 text-[0.94rem] font-medium tracking-[0.01em] text-cream/75 transition-colors duration-300 hover:text-cream",
                    active && "text-cream",
                  )}
                >
                  {item.label}
                  {/* Soulignement : se trace de gauche à droite au survol, se retire vers la droite */}
                  <span
                    aria-hidden
                    className={cn(
                      "pointer-events-none absolute inset-x-3.5 bottom-1 h-[1.5px] rounded-full bg-fauve-light transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)]",
                      active
                        ? "scale-x-100"
                        : "origin-right scale-x-0 group-hover/link:origin-left group-hover/link:scale-x-100",
                    )}
                  />
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={site.phoneHref}
              className="hidden items-center gap-2 rounded-site px-3 py-2 text-sm font-medium tracking-[0.01em] text-cream/80 transition-colors hover:text-cream xl:inline-flex"
            >
              <Phone className="size-4 text-fauve-light" />
              {site.phone}
            </a>
            <Link
              href="/contact"
              className="group hidden items-center gap-2 rounded-site bg-fauve px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-fauve-dark sm:inline-flex"
            >
              Nous contacter
              <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              className="grid size-11 place-items-center rounded-site border border-cream/20 text-cream lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-40 flex flex-col bg-forest-950 px-6 pt-28 pb-10 lg:hidden"
          >
            <nav className="flex flex-col" aria-label="Navigation mobile">
              {[{ href: "/", label: "Accueil" }, ...nav, { href: "/contact", label: "Contact" }].map(
                (item, i) => (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 + i * 0.05, duration: 0.5 }}
                  >
                    <Link
                      href={item.href}
                      className="flex items-baseline justify-between border-b border-cream/10 py-4 font-serif text-4xl text-cream"
                    >
                      {item.label}
                      <span className="font-sans text-xs text-cream/40">0{i + 1}</span>
                    </Link>
                  </motion.div>
                ),
              )}
            </nav>
            <div className="mt-auto space-y-2 text-cream/70">
              <a href={site.phoneHref} className="flex items-center gap-2 text-lg text-cream">
                <Phone className="size-4 text-fauve-light" /> {site.phone}
              </a>
              <p className="text-sm">
                {site.address.street}, {site.address.postalCode} {site.address.city}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
