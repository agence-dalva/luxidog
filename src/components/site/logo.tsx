import { cn } from "@/lib/utils";

/** Marque texte provisoire, en attendant le fichier du logo Luxi Dog. */
export function Logo({ className, tone = "light" }: { className?: string; tone?: "light" | "dark" }) {
  return (
    <span className={cn("group inline-flex items-center gap-2.5", className)}>
      <PawMark
        className={cn(
          "size-7 transition-colors duration-300",
          tone === "light" ? "text-cream group-hover:text-fauve-light" : "text-forest-900 group-hover:text-fauve",
        )}
      />
      <span
        className={cn(
          "font-serif text-[1.7rem] leading-none tracking-tight",
          tone === "light" ? "text-cream" : "text-forest-900",
        )}
      >
        Luxi Dog
      </span>
    </span>
  );
}

export function PawMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <ellipse cx="12" cy="16.2" rx="5.2" ry="4.4" />
      <ellipse cx="5.2" cy="10.4" rx="2.1" ry="2.7" transform="rotate(-18 5.2 10.4)" />
      <ellipse cx="9.4" cy="6.2" rx="2.2" ry="2.9" transform="rotate(-6 9.4 6.2)" />
      <ellipse cx="14.6" cy="6.2" rx="2.2" ry="2.9" transform="rotate(6 14.6 6.2)" />
      <ellipse cx="18.8" cy="10.4" rx="2.1" ry="2.7" transform="rotate(18 18.8 10.4)" />
    </svg>
  );
}
