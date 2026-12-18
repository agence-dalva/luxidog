import { cn } from "@/lib/utils";

/** Marque texte provisoire, en attendant le fichier du logo Luxi Dog. */
export function Logo({ className, tone = "light" }: { className?: string; tone?: "light" | "dark" }) {
  return (
    <span className={cn("group inline-flex items-center gap-3", className)}>
      <span
        className={cn(
          "grid size-10 place-items-center rounded-full border transition-colors",
          tone === "light"
            ? "border-cream/30 text-cream group-hover:border-fauve-light"
            : "border-forest-900/20 text-forest-900 group-hover:border-fauve",
        )}
        aria-hidden
      >
        <PawMark className="size-5" />
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-serif text-[1.65rem] tracking-tight",
            tone === "light" ? "text-cream" : "text-forest-900",
          )}
        >
          Luxi Dog
        </span>
        <span
          className={cn(
            "mt-1 text-[0.62rem] font-medium tracking-[0.28em] uppercase",
            tone === "light" ? "text-fauve-light" : "text-fauve-dark",
          )}
        >
          La voix canine
        </span>
      </span>
    </span>
  );
}

export function PawMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <ellipse cx="12" cy="16.2" rx="5.2" ry="4.4" />
      <ellipse cx="5.2" cy="10.4" rx="2.1" ry="2.7" transform="rotate(-18 5.2 10.4)" />
      <ellipse cx="9.4" cy="6.2" rx="2.2" ry="2.9" transform="rotate(-6 9.4 6.2)" />
      <ellipse cx="14.6" cy="6.2" rx="2.2" ry="2.9" transform="rotate(6 14.6 6.2)" />
      <ellipse cx="18.8" cy="10.4" rx="2.1" ry="2.7" transform="rotate(18 18.8 10.4)" />
    </svg>
  );
}
