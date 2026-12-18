"use client";

import { ReactLenis, useLenis } from "lenis/react";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

/** À chaque changement de page : va à l'ancre demandée (#...) s'il y en a une, sinon en haut. */
function ScrollOnRouteChange() {
  const lenis = useLenis();
  const pathname = usePathname();
  useEffect(() => {
    if (!lenis) return;
    const id = decodeURIComponent(window.location.hash.slice(1));
    const target = id ? document.getElementById(id) : null;
    if (!target) {
      lenis.scrollTo(0, { immediate: true });
      return;
    }
    lenis.scrollTo(0, { immediate: true });
    // Laisse la page se mettre en place avant de glisser jusqu'à l'ancre
    const timer = window.setTimeout(() => lenis.scrollTo(target, { offset: -112 }), 150);
    return () => window.clearTimeout(timer);
  }, [pathname, lenis]);
  return null;
}

export function SmoothScroll({ children }: { children: React.ReactNode }) {
  return (
    <ReactLenis root options={{ lerp: 0.1, smoothWheel: true, anchors: { offset: -96 } }}>
      <ScrollOnRouteChange />
      {children}
    </ReactLenis>
  );
}
