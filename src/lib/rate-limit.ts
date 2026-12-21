import "server-only";
import { headers } from "next/headers";

/*
  Limite le nombre d'essais par adresse IP sur une fenêtre de temps.
  En mémoire : suffisant pour un seul serveur (remis à zéro au redémarrage).
*/
export function rateLimiter({ max, windowMs }: { max: number; windowMs: number }) {
  const hits = new Map<string, number[]>();

  function recent(key: string) {
    const now = Date.now();
    const list = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
    if (list.length) hits.set(key, list);
    else hits.delete(key);
    return list;
  }

  return {
    /** Vrai si cette adresse a épuisé ses essais. */
    blocked: (key: string) => recent(key).length >= max,
    /** Compte un essai pour cette adresse. */
    hit: (key: string) => {
      hits.set(key, [...recent(key), Date.now()]);
    },
    reset: (key: string) => {
      hits.delete(key);
    },
  };
}

/** Adresse IP du visiteur (derrière le proxy de l'hébergeur). */
export async function clientIp() {
  const h = await headers();
  return h.get("x-forwarded-for")?.split(",")[0]?.trim() || h.get("x-real-ip") || "inconnue";
}
