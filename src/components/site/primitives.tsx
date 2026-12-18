import { ArrowRight, Star } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export function Eyebrow({
  children,
  className,
  tone = "dark",
}: {
  children: React.ReactNode;
  className?: string;
  tone?: "dark" | "light";
}) {
  return (
    <p
      className={cn(
        "inline-flex items-center gap-3 text-xs font-medium tracking-[0.24em] uppercase",
        tone === "dark" ? "text-fauve-dark" : "text-fauve-light",
        className,
      )}
    >
      <span className={cn("h-px w-8", tone === "dark" ? "bg-fauve-dark/60" : "bg-fauve-light/60")} />
      {children}
    </p>
  );
}

export function SectionTitle({
  children,
  className,
  as: Tag = "h2",
}: {
  children: React.ReactNode;
  className?: string;
  as?: "h1" | "h2" | "h3";
}) {
  return (
    <Tag
      className={cn(
        "font-serif text-[clamp(2.4rem,5vw,4.25rem)] leading-[1.02] tracking-[-0.01em]",
        className,
      )}
    >
      {children}
    </Tag>
  );
}

type LinkButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: "fauve" | "light" | "dark" | "outline-light" | "outline-dark";
  className?: string;
};

export function LinkButton({ href, children, variant = "fauve", className }: LinkButtonProps) {
  const styles = {
    fauve: "bg-fauve text-forest-950 hover:bg-fauve-light",
    light: "bg-cream text-forest-950 hover:bg-white",
    dark: "bg-forest-900 text-cream hover:bg-forest-800",
    "outline-light": "border border-cream/30 text-cream hover:border-cream hover:bg-cream/5",
    "outline-dark": "border border-forest-900/25 text-forest-900 hover:border-forest-900",
  }[variant];

  const isExternal = href.startsWith("http") || href.startsWith("tel:") || href.startsWith("mailto:");
  const classes = cn(
    "group inline-flex h-12 items-center justify-center gap-3 rounded-full pr-2 pl-6 text-[0.95rem] font-medium transition-colors duration-300",
    styles,
    className,
  );
  const content = (
    <>
      {children}
      <span
        className={cn(
          "grid size-8 place-items-center rounded-full transition-transform duration-300 group-hover:translate-x-0.5",
          variant === "fauve" || variant === "light" ? "bg-forest-950 text-cream" : "bg-fauve text-forest-950",
        )}
      >
        <ArrowRight className="size-4" />
      </span>
    </>
  );

  const newTab = href.startsWith("http");
  return isExternal ? (
    <a href={href} className={classes} {...(newTab && { target: "_blank", rel: "noopener noreferrer" })}>
      {content}
    </a>
  ) : (
    <Link href={href} className={classes}>
      {content}
    </Link>
  );
}

export function Stars({ count = 5, className }: { count?: number; className?: string }) {
  return (
    <span className={cn("inline-flex gap-0.5 text-fauve", className)} aria-label={`${count} étoiles sur 5`}>
      {Array.from({ length: 5 }, (_, i) => (
        <Star key={i} className={cn("size-4", i < count ? "fill-current" : "opacity-30")} />
      ))}
    </span>
  );
}
