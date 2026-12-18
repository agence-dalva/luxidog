"use client";

import { useLenis } from "lenis/react";
import { ArrowUpRight, Menu, Phone, X } from "lucide-react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Logo } from "@/components/site/logo";
import { nav, site } from "@/lib/site";
import { cn } from "@/lib/utils";

/** Pages sans grand visuel sombre en tête : l'en-tête est opaque d'emblée. */
const SOLID_ROUTES = ["/admin", "/mentions-legales"];

export function Header() {
  const pathname = usePathname();
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 40);
    setHidden(y > 400 && y > prev && !open);
  });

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

  const solid = scrolled || SOLID_ROUTES.some((r) => pathname.startsWith(r));

  return (
    <>
      <motion.header
        animate={{ y: hidden ? "-100%" : "0%" }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-500",
          solid
            ? "bg-forest-950/85 shadow-[0_1px_0_rgb(255_255_255/0.06)] backdrop-blur-xl"
            : "bg-transparent",
        )}
      >
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 md:px-8">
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
                  className={cn(
                    "relative rounded-full px-4 py-2 text-[0.92rem] text-cream/80 transition-colors hover:text-cream",
                    active && "text-cream",
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-full bg-cream/10"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className="relative">{item.label}</span>
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={site.phoneHref}
              className="hidden items-center gap-2 rounded-full px-3 py-2 text-sm text-cream/80 transition-colors hover:text-cream xl:inline-flex"
            >
              <Phone className="size-4 text-fauve-light" />
              {site.phone}
            </a>
            <Link
              href="/contact"
              className="group hidden items-center gap-2 rounded-full bg-fauve px-5 py-2.5 text-sm font-medium text-forest-950 transition-colors hover:bg-fauve-light sm:inline-flex"
            >
              Nous contacter
              <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              className="grid size-11 place-items-center rounded-full border border-cream/20 text-cream lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>
      </motion.header>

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
