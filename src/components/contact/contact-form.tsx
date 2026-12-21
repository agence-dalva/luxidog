"use client";

import { ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useActionState, useEffect, useState } from "react";
import { toast } from "sonner";
import { sendContact, type ContactState } from "@/app/contact/actions";
import { contactSubjects } from "@/app/contact/subjects";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

const presets: Record<string, (typeof contactSubjects)[number]> = {
  formation: "Formation éducateur canin",
  pension: "Pension & rééducation",
  cours: "Cours d'éducation",
  evenement: "Événements & balades",
};

const fieldClass =
  "h-12 rounded-site border-border bg-background px-4 text-base shadow-none focus-visible:border-fauve focus-visible:ring-fauve/20";

export function ContactForm() {
  const [formKey, setFormKey] = useState(0);
  return <ContactFormInner key={formKey} onReset={() => setFormKey((k) => k + 1)} />;
}

function ContactFormInner({ onReset }: { onReset: () => void }) {
  const params = useSearchParams();
  const preset = presets[params.get("sujet") ?? ""];
  const [state, action, pending] = useActionState<ContactState, FormData>(sendContact, { status: "idle" });
  const v = state.values ?? {};

  useEffect(() => {
    if (state.status === "success") toast.success("Message envoyé !");
    if (state.status === "error") toast.error(state.message ?? "Une erreur est survenue.");
  }, [state]);

  if (state.status === "success") {
    return (
      <div className="flex min-h-[520px] flex-col items-center justify-center text-center">
        <CheckCircle2 className="size-14 text-fauve" strokeWidth={1.5} />
        <p className="mt-6 font-serif text-4xl">Merci, c&apos;est bien reçu.</p>
        <p className="mt-3 max-w-sm text-muted-foreground">{state.message}</p>
        <button
          type="button"
          onClick={onReset}
          className="mt-8 text-sm font-medium text-fauve-dark underline-offset-4 hover:underline"
        >
          Envoyer un autre message
        </button>
      </div>
    );
  }

  const err = (field: keyof NonNullable<ContactState["fieldErrors"]>) => state.fieldErrors?.[field]?.[0];

  return (
    <form action={action} className="grid gap-5" noValidate>
      {/* Champ piège pour les robots : invisible pour les humains */}
      <div aria-hidden className="absolute -left-[9999px] h-0 overflow-hidden">
        <label>
          Site web
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Nom & prénom" htmlFor="name" error={err("name")}>
          <Input id="name" name="name" defaultValue={v.name} autoComplete="name" required className={fieldClass} aria-invalid={!!err("name")} />
        </Field>
        <Field label="E-mail" htmlFor="email" error={err("email")}>
          <Input id="email" name="email" defaultValue={v.email} type="email" autoComplete="email" required className={fieldClass} aria-invalid={!!err("email")} />
        </Field>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Téléphone" htmlFor="phone" optional error={err("phone")}>
          <Input id="phone" name="phone" defaultValue={v.phone} type="tel" autoComplete="tel" className={fieldClass} aria-invalid={!!err("phone")} />
        </Field>
        <Field label="Objet" htmlFor="subject" error={err("subject")}>
          <select
            id="subject"
            name="subject"
            defaultValue={v.subject ?? preset ?? ""}
            required
            className={cn(fieldClass, "w-full appearance-none border bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2216%22 height=%2216%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%235b655d%22 stroke-width=%222%22><path d=%22m6 9 6 6 6-6%22/></svg>')] bg-[position:right_1rem_center] bg-no-repeat pr-10 outline-none focus-visible:ring-3")}
          >
            <option value="" disabled>
              Choisir…
            </option>
            {contactSubjects.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <Field label="Votre chien" htmlFor="dogInfo" optional hint="Race, âge, sexe…" error={err("dogInfo")}>
        <Input id="dogInfo" name="dogInfo" defaultValue={v.dogInfo} placeholder="Ex. : malinois mâle de 2 ans" className={fieldClass} aria-invalid={!!err("dogInfo")} />
      </Field>

      <Field label="Votre message" htmlFor="message" error={err("message")}>
        <Textarea
          id="message"
          name="message"
          defaultValue={v.message}
          rows={6}
          required
          placeholder="Décrivez-nous votre situation ou votre projet…"
          className="min-h-40 rounded-site border-border bg-background px-4 py-3 text-base shadow-none focus-visible:border-fauve focus-visible:ring-fauve/20"
          aria-invalid={!!err("message")}
        />
      </Field>

      <div>
        <label className="flex items-start gap-3 text-sm text-muted-foreground">
          <input type="checkbox" name="consent" required defaultChecked={v.consent === "on"} className="mt-0.5 size-4 shrink-0 accent-[var(--color-fauve)]" />
          J&apos;accepte que mes données soient utilisées uniquement pour répondre à ma demande. Elles ne
          sont jamais transmises à des tiers.
        </label>
        {err("consent") && <p className="mt-2 text-sm text-destructive">{err("consent")}</p>}
      </div>

      <button
        type="submit"
        disabled={pending}
        className="group mt-2 inline-flex h-14 items-center justify-center gap-2.5 rounded-site bg-forest-900 px-7 text-base font-medium text-cream transition-colors hover:bg-forest-800 disabled:opacity-70 sm:justify-self-start"
      >
        {pending ? "Envoi en cours…" : "Envoyer le message"}
        {pending ? (
          <Loader2 className="size-4 animate-spin" />
        ) : (
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
        )}
      </button>
    </form>
  );
}

function Field({
  label,
  htmlFor,
  error,
  optional,
  hint,
  children,
}: {
  label: string;
  htmlFor: string;
  error?: string;
  optional?: boolean;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="grid gap-2">
      <Label htmlFor={htmlFor} className="text-sm font-medium">
        {label}
        {optional && <span className="font-normal text-muted-foreground">(facultatif)</span>}
        {hint && <span className="ml-auto font-normal text-muted-foreground">{hint}</span>}
      </Label>
      {children}
      {error && <p className="text-sm text-destructive">{error}</p>}
    </div>
  );
}
