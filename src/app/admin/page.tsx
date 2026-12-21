import { CalendarDays, Inbox, Lock } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { DeleteButton, EventForm, LoginForm, LogoutButton, MarkReadButton } from "@/components/admin/admin-client";
import { isAdmin } from "@/lib/auth";
import { getEvents } from "@/lib/events";
import { eventCategories, formatEventDate, formatTime } from "@/lib/events-shared";
import { describeEvent, readMessages } from "@/lib/messages";

export const metadata: Metadata = {
  title: "Espace gérant",
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return (
    <section className="min-h-svh bg-sand/60 pt-32 pb-24">
      <div className="mx-auto max-w-site px-5 md:px-8 xl:px-12">
        <Suspense fallback={<p className="text-center text-muted-foreground">Chargement…</p>}>
          <AdminGate />
        </Suspense>
      </div>
    </section>
  );
}

async function AdminGate() {
  if (!(await isAdmin())) {
    return (
      <div className="mx-auto max-w-md rounded-site border border-border/60 bg-card p-8 shadow-card md:p-10">
        <span className="grid size-12 place-items-center rounded-full bg-sand text-fauve-dark">
          <Lock className="size-5" />
        </span>
        <h1 className="mt-6 font-serif text-4xl">Espace gérant</h1>
        <p className="mt-2 mb-8 text-muted-foreground">Connectez-vous pour gérer les événements du site.</p>
        <LoginForm />
      </div>
    );
  }
  return <Dashboard />;
}

async function Dashboard() {
  const [{ upcoming, past }, messages] = await Promise.all([getEvents(), readMessages()]);
  const unread = messages.filter((m) => !m.readAt);

  return (
    <>
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs font-medium tracking-[0.24em] text-fauve-dark uppercase">Espace gérant</p>
          <h1 className="mt-3 font-serif text-5xl">Bonjour</h1>
          <p className="mt-2 text-muted-foreground">
            Ajoutez ou supprimez vos événements : ils apparaissent aussitôt sur la page{" "}
            <Link href="/evenements" className="font-medium text-fauve-dark underline-offset-4 hover:underline">
              Événements
            </Link>{" "}
            et sur l&apos;accueil.
          </p>
        </div>
        <LogoutButton />
      </div>

      <div className="mt-12 grid gap-6 lg:grid-cols-5">
        <div className="rounded-site border border-border/60 bg-card p-6 shadow-card md:p-8 lg:col-span-2">
          <h2 className="font-serif text-3xl">Nouvel événement</h2>
          <p className="mt-1 mb-6 text-sm text-muted-foreground">
            L&apos;image est choisie automatiquement selon le type.
          </p>
          <EventForm />
        </div>

        <div className="rounded-site border border-border/60 bg-card p-6 shadow-card md:p-8 lg:col-span-3">
          <h2 className="flex items-center gap-3 font-serif text-3xl">
            <CalendarDays className="size-6 text-fauve-dark" /> À venir
            <span className="rounded-full bg-sand px-2.5 py-0.5 font-sans text-sm">{upcoming.length}</span>
          </h2>
          <EventList events={upcoming} empty="Aucun événement à venir. Ajoutez-en un avec le formulaire." />

          {past.length > 0 && (
            <>
              <h3 className="mt-10 text-sm font-medium tracking-[0.2em] text-muted-foreground uppercase">Passés</h3>
              <EventList events={past} muted />
            </>
          )}
        </div>
      </div>

      <div className="mt-6 rounded-site border border-border/60 bg-card p-6 shadow-card md:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="flex flex-wrap items-center gap-3 font-serif text-3xl">
            <Inbox className="size-6 text-fauve-dark" /> Messages reçus
            <span className="rounded-full bg-sand px-2.5 py-0.5 font-sans text-sm">{messages.length}</span>
            {unread.length > 0 && (
              <span className="rounded-full bg-fauve px-2.5 py-0.5 font-sans text-sm font-medium text-white">
                {unread.length} {unread.length > 1 ? "nouveaux" : "nouveau"}
              </span>
            )}
          </h2>
          {unread.length > 1 && <MarkReadButton ids={unread.map((m) => m.id)} all />}
        </div>
        {messages.length === 0 ? (
          <p className="mt-6 text-muted-foreground">Aucun message pour l&apos;instant.</p>
        ) : (
          <ul className="mt-6 divide-y divide-border">
            {messages.map((m) => (
              <li key={m.id} className="relative flex gap-4 py-5">
                {/* Liseré orange à gauche tant que le message n'est pas lu */}
                {!m.readAt && <span aria-hidden className="absolute top-5 bottom-5 -left-6 w-1 rounded-full bg-fauve md:-left-8" />}
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    {!m.readAt && (
                      <span className="rounded-full bg-fauve px-2 py-0.5 text-[0.7rem] font-semibold tracking-wide text-white uppercase">
                        Nouveau
                      </span>
                    )}
                    <p className="font-medium">{m.name}</p>
                    <span className="rounded-full bg-sand px-2.5 py-0.5 text-xs">{m.subject}</span>
                    <span className="text-xs text-muted-foreground">
                      {new Intl.DateTimeFormat("fr-FR", { dateStyle: "long", timeStyle: "short", timeZone: "Europe/Paris" }).format(new Date(m.createdAt))}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">
                    <a href={`mailto:${m.email}`} className="hover:text-fauve-dark">{m.email}</a>
                    {m.phone && (
                      <>
                        {" · "}
                        <a href={`tel:${m.phone}`} className="hover:text-fauve-dark">{m.phone}</a>
                      </>
                    )}
                    {m.dogInfo && ` · ${m.dogInfo}`}
                  </p>
                  {m.event && (
                    // Demande de réservation : l'événement tel qu'il était au moment de l'envoi
                    <p className="mt-3 flex items-start gap-2 rounded-site border border-fauve/25 bg-sand/60 px-4 py-2.5 text-sm">
                      <CalendarDays className="mt-0.5 size-4 shrink-0 text-fauve-dark" aria-hidden />
                      <span>
                        <span className="font-medium">Réservation : {m.event.title}</span>
                        <span className="text-muted-foreground"> — {describeEvent(m.event)}</span>
                      </span>
                    </p>
                  )}
                  <p className="mt-3 whitespace-pre-line">{m.message}</p>
                </div>
                <div className="flex items-start gap-1">
                  {!m.readAt && <MarkReadButton ids={[m.id]} />}
                  <DeleteButton id={m.id} kind="message" label={`Message de ${m.name}`} />
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  );
}

function EventList({
  events,
  empty,
  muted,
}: {
  events: Awaited<ReturnType<typeof getEvents>>["upcoming"];
  empty?: string;
  muted?: boolean;
}) {
  if (events.length === 0) return <p className="mt-6 text-muted-foreground">{empty}</p>;
  return (
    <ul className={`mt-4 divide-y divide-border ${muted ? "opacity-60" : ""}`}>
      {events.map((e) => (
        <li key={e.id} className="flex items-center gap-4 py-4">
          <div className="min-w-0 flex-1">
            <p className="truncate font-medium">{e.title}</p>
            <p className="text-sm text-muted-foreground">
              {formatEventDate(e.date)} · {formatTime(e.startTime)} · {eventCategories[e.category].label}
            </p>
          </div>
          <DeleteButton id={e.id} kind="event" label={e.title} />
        </li>
      ))}
    </ul>
  );
}
