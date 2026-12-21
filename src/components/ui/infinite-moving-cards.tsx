"use client";

/*
  Adapté du composant « Infinite Moving Cards » d'Aceternity UI.
  Différences : la liste est dupliquée par React (et non en clonant le DOM),
  ce qui évite les doublons quand la page est remontée par la navigation Next.
*/
import { Quote } from "lucide-react";
import { Stars } from "@/components/site/primitives";
import { cn } from "@/lib/utils";

type Item = { quote: string; name: string; title: string; rating?: number };

export const InfiniteMovingCards = ({
  items,
  direction = "left",
  speed = "normal",
  pauseOnHover = true,
  className,
}: {
  items: Item[];
  direction?: "left" | "right";
  speed?: "fast" | "normal" | "slow";
  pauseOnHover?: boolean;
  className?: string;
}) => {
  const duration = { fast: "30s", normal: "60s", slow: "100s" }[speed];

  return (
    <div
      className={cn(
        "relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,white_12%,white_88%,transparent)]",
        className,
      )}
      style={{ "--marquee-duration": duration, "--marquee-gap": "1.25rem" } as React.CSSProperties}
    >
      <ul
        className={cn(
          "flex w-max animate-marquee gap-5 pt-4 pb-14",
          direction === "right" && "[animation-direction:reverse]",
          pauseOnHover && "hover:[animation-play-state:paused]",
        )}
      >
        {[...items, ...items].map((item, idx) => (
          <li
            key={idx}
            aria-hidden={idx >= items.length}
            className="relative flex w-[320px] shrink-0 flex-col rounded-site border border-cream/10 bg-linear-to-b from-forest-800 to-forest-900 p-8 text-cream shadow-deep md:w-[420px]"
          >
            <Quote className="size-7 text-fauve" />
            <blockquote className="mt-5 flex-1 font-serif text-xl leading-snug md:text-2xl">
              {item.quote}
            </blockquote>
            <div className="mt-8 flex items-end justify-between gap-4 border-t border-cream/10 pt-5">
              <div>
                <p className="font-medium">{item.name}</p>
                <p className="text-sm text-cream/50">{item.title}</p>
              </div>
              {item.rating && <Stars count={item.rating} />}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};
