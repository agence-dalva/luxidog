"use client";

import { Check, CheckCheck, Loader2, LogOut, Plus, Trash2 } from "lucide-react";
import { useActionState, useEffect, useRef, useTransition } from "react";
import { toast } from "sonner";
import { createEvent, login, logout, markRead, removeEvent, removeMessage, type FormState } from "@/app/admin/actions";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { eventCategories } from "@/lib/events-shared";

const field = "h-11 rounded-site bg-background px-3.5 text-base shadow-none";

export function LoginForm() {
  const [state, action, pending] = useActionState<FormState, FormData>(login, {});
  return (
    <form action={action} className="grid gap-4">
      <div className="grid gap-2">
        <Label htmlFor="password">Mot de passe</Label>
        <Input id="password" name="password" type="password" autoComplete="current-password" required autoFocus className={field} />
      </div>
      {state.error && <p className="text-sm text-destructive">{state.error}</p>}
      <Button type="submit" disabled={pending} className="h-11 rounded-site bg-forest-900 text-base text-cream hover:bg-forest-800">
        {pending && <Loader2 className="animate-spin" />}
        Se connecter
      </Button>
    </form>
  );
}

export function LogoutButton() {
  const [pending, start] = useTransition();
  return (
    <Button variant="outline" size="lg" disabled={pending} onClick={() => start(() => logout())} className="rounded-site px-4">
      <LogOut /> Déconnexion
    </Button>
  );
}

export function EventForm() {
  const [state, action, pending] = useActionState<FormState, FormData>(createEvent, {});
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.ok) {
      toast.success("Événement publié sur le site !");
      formRef.current?.reset();
    }
    if (state.error) toast.error(state.error);
  }, [state]);

  return (
    <form ref={formRef} action={action} className="grid gap-4">
      <div className="grid gap-2">
        <Label htmlFor="title">Titre</Label>
        <Input id="title" name="title" required placeholder="Ex. : Balade canine au lac" className={field} />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="category">Type d&apos;événement</Label>
        <select id="category" name="category" required defaultValue="balade" className={`${field} w-full border border-input outline-none focus-visible:ring-3 focus-visible:ring-ring/50`}>
          {Object.entries(eventCategories).map(([key, c]) => (
            <option key={key} value={key}>
              {c.label}
            </option>
          ))}
        </select>
      </div>
      <div className="grid grid-cols-[1.5fr_1fr_1fr] gap-3">
        <div className="grid gap-2">
          <Label htmlFor="date">Date</Label>
          <Input id="date" name="date" type="date" required className={field} />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="startTime">Début</Label>
          <Input id="startTime" name="startTime" type="time" required defaultValue="09:30" className={field} />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="endTime">Fin</Label>
          <Input id="endTime" name="endTime" type="time" className={field} />
        </div>
      </div>
      <div className="grid gap-2">
        <Label htmlFor="location">Lieu</Label>
        <Input id="location" name="location" required defaultValue="Terrain Luxi Dog, Saint-Barthélemy" className={field} />
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div className="grid gap-2">
          <Label htmlFor="price">
            Tarif <span className="font-normal text-muted-foreground">(facultatif)</span>
          </Label>
          <Input id="price" name="price" placeholder="Ex. : 15 € / chien" className={field} />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="spots">
            Places <span className="font-normal text-muted-foreground">(facultatif)</span>
          </Label>
          <Input id="spots" name="spots" placeholder="Ex. : 10 places" className={field} />
        </div>
      </div>
      <div className="grid gap-2">
        <Label htmlFor="description">Description</Label>
        <Textarea id="description" name="description" required rows={4} placeholder="Programme, public, ce qu'il faut prévoir…" className="rounded-site bg-background px-3.5 py-2.5 text-base shadow-none" />
      </div>
      <Button type="submit" disabled={pending} className="mt-2 h-12 rounded-site bg-fauve text-base text-white hover:bg-fauve-dark">
        {pending ? <Loader2 className="animate-spin" /> : <Plus />}
        Publier l&apos;événement
      </Button>
    </form>
  );
}

export function DeleteButton({
  id,
  kind,
  label,
}: {
  id: string;
  kind: "event" | "message";
  label: string;
}) {
  const [pending, start] = useTransition();
  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button variant="ghost" size="icon" disabled={pending} aria-label={`Supprimer ${label}`} className="text-muted-foreground hover:bg-destructive/10 hover:text-destructive">
          {pending ? <Loader2 className="animate-spin" /> : <Trash2 />}
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Supprimer {kind === "event" ? "cet événement" : "ce message"} ?</AlertDialogTitle>
          <AlertDialogDescription>
            « {label} » sera définitivement supprimé{kind === "event" ? " du site" : ""}.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Annuler</AlertDialogCancel>
          <AlertDialogAction
            variant="destructive"
            onClick={() =>
              start(async () => {
                await (kind === "event" ? removeEvent(id) : removeMessage(id));
                toast.success(kind === "event" ? "Événement supprimé." : "Message supprimé.");
              })
            }
          >
            Supprimer
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

/** Retire la pastille « nouveau » d'un message, ou de tous (`all`). */
export function MarkReadButton({ ids, all = false }: { ids: string[]; all?: boolean }) {
  const [pending, start] = useTransition();
  const onClick = () =>
    start(async () => {
      await markRead(ids);
      if (all) toast.success("Tous les messages sont marqués comme lus.");
    });

  if (all) {
    return (
      <Button variant="outline" size="sm" disabled={pending} onClick={onClick} className="rounded-site font-sans">
        {pending ? <Loader2 className="animate-spin" /> : <CheckCheck />} Tout marquer comme lu
      </Button>
    );
  }
  return (
    <Button
      variant="ghost"
      size="icon"
      disabled={pending}
      onClick={onClick}
      aria-label="Marquer comme lu"
      title="Marquer comme lu"
      className="text-muted-foreground hover:bg-sand hover:text-forest-900"
    >
      {pending ? <Loader2 className="animate-spin" /> : <Check />}
    </Button>
  );
}
