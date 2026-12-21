import { cn } from "@/lib/utils";

/*
  Croquis au crayon de malinois, posés en décor dans les fonds.
  Le dessin sert de masque : sa couleur suit `color` (classes text-*),
  pour un trait vert foncé sur fond clair ou crème sur fond sombre.
*/
const poses = {
  assis: { w: 698, h: 900 },
  heureux: { w: 540, h: 900 },
  aboie: { w: 900, h: 687 },
  couche: { w: 900, h: 551 },
  dort: { w: 874, h: 409 },
  galop: { w: 900, h: 380 },
} as const;

export type DogPose = keyof typeof poses;

export function DogSketch({ pose, className }: { pose: DogPose; className?: string }) {
  const { w, h } = poses[pose];
  const mask = `url(/media/croquis/${pose}.avif) center / contain no-repeat`;
  return (
    <span
      aria-hidden
      className={cn("pointer-events-none absolute block bg-current select-none", className)}
      style={{ aspectRatio: `${w} / ${h}`, mask, WebkitMask: mask }}
    />
  );
}
