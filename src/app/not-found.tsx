import { LinkButton } from "@/components/site/primitives";

export default function NotFound() {
  return (
    <section className="grain relative flex min-h-svh flex-col items-center justify-center bg-forest-950 px-5 text-center text-cream">
      <p className="font-serif text-[clamp(6rem,20vw,14rem)] leading-none text-fauve-light">404</p>
      <h1 className="mt-4 font-serif text-4xl">Cette piste ne mène nulle part.</h1>
      <p className="mt-3 max-w-md text-cream/60">Même nos meilleurs pisteurs n&apos;ont pas retrouvé cette page.</p>
      <div className="mt-10">
        <LinkButton href="/">Retour à l&apos;accueil</LinkButton>
      </div>
    </section>
  );
}
