import { useState } from "react";
import { ORG } from "@/lib/ledger/seed";
import { personName } from "@/lib/ledger/select";
import { isInSubtree } from "@/lib/ledger/scope";
import { prettyDate } from "@/lib/ledger/money";
import { useLedger, useViewer } from "@/lib/ledger/store";
import { BackHeader, Button, Field, TextInput } from "./ui";

export function EventsScreen({ tab = false }: { tab?: boolean }) {
  const events = useLedger((s) => s.events);
  const units = useLedger((s) => s.units);
  const registrations = useLedger((s) => s.registrations);
  const viewer = useViewer();
  const go = useLedger((s) => s.go);
  const sorted = events.filter((event) => isInSubtree(units, viewer.unitId, event.unitId)).sort((a, b) => a.date.localeCompare(b.date));

  return (
    <div>
      {tab ? (
        <header className="px-4 pt-6">
          <p className="text-sm text-muted">{ORG}</p>
          <h1 className="text-lg font-medium">Events</h1>
        </header>
      ) : (
        <BackHeader title="Events" hint="Register with a headcount" />
      )}
      <div className="flex flex-col gap-3 px-4 pt-3">
        {sorted.map((event) => {
          const seats = registrations
            .filter((row) => row.eventId === event.id)
            .reduce((sum, row) => sum + row.headcount, 0);
          return (
            <button
              key={event.id}
              type="button"
              onClick={() => go({ name: "event", id: event.id })}
              className="rounded-3xl bg-surface p-4 text-left"
            >
              <p className="text-sm text-muted">
                {prettyDate(event.date, true)} · {event.time}
              </p>
              <p className="mt-1 font-medium">{event.title}</p>
              <p className="text-sm text-muted">{event.place}</p>
              <p className="mt-2 text-sm text-muted">{seats} people registered</p>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function EventScreen({ id }: { id: string }) {
  const event = useLedger((s) => s.events.find((item) => item.id === id));
  const units = useLedger((s) => s.units);
  const registrations = useLedger((s) => s.registrations);
  const people = useLedger((s) => s.people);
  const register = useLedger((s) => s.register);
  const cancel = useLedger((s) => s.cancelRegistration);
  const viewer = useViewer();
  const mine = registrations.find((row) => row.eventId === id && row.personId === viewer.id);
  const [headcount, setHeadcount] = useState(mine ? String(mine.headcount) : "1");
  const [note, setNote] = useState(mine?.note ?? "");
  const staff = viewer.role === "admin" || viewer.role === "treasurer";
  const rows = registrations.filter((row) => row.eventId === id);

  if (!event || !isInSubtree(units, viewer.unitId, event.unitId)) {
    return (
      <div>
        <BackHeader title="Event" />
        <p className="px-4 py-8 text-sm text-muted">That event is not in your church.</p>
      </div>
    );
  }

  const count = Number(headcount);
  const ready = Number.isFinite(count) && count >= 1 && count <= 20;

  return (
    <div>
      <BackHeader title={event.title} hint={`${prettyDate(event.date, true)} · ${event.time}`} />
      <div className="flex flex-col gap-4 px-4 pt-3">
        <section className="rounded-3xl bg-surface p-5">
          <p className="text-sm text-muted">{event.place}</p>
          <p className="mt-2">{event.blurb}</p>
        </section>
        <form
          className="flex flex-col gap-4"
          onSubmit={(submit) => {
            submit.preventDefault();
            if (!ready) return;
            register(event.id, count, note);
          }}
        >
          <Field label="Headcount, including you">
            <TextInput
              inputMode="numeric"
              value={headcount}
              onChange={(change) => setHeadcount(change.target.value)}
            />
          </Field>
          <Field label="Note for the organizers">
            <TextInput value={note} onChange={(change) => setNote(change.target.value)} placeholder="Bringing a salad" />
          </Field>
          <Button type="submit" disabled={!ready}>
            {mine ? "Update registration" : "Register"}
          </Button>
          {mine ? (
            <Button type="button" variant="ghost" onClick={() => cancel(mine.id)}>
              Cancel my registration
            </Button>
          ) : null}
        </form>
        {staff ? (
          <section className="flex flex-col gap-2 pb-4">
            <h2 className="text-sm font-medium text-muted">Registrations</h2>
            {rows.length === 0 ? <p className="text-sm text-muted">No one has registered yet.</p> : null}
            {rows.map((row) => (
              <div key={row.id} className="flex items-baseline justify-between gap-3 rounded-2xl px-1 py-2">
                <span className="min-w-0">
                  <span className="block font-medium">{personName(people, row.personId)}</span>
                  {row.note ? <span className="block truncate text-sm text-muted">{row.note}</span> : null}
                </span>
                <span className="tabular-nums">{row.headcount}</span>
              </div>
            ))}
          </section>
        ) : (
          <p className="pb-4 text-sm text-muted">
            {rows.reduce((sum, row) => sum + row.headcount, 0)} people are registered. The list of names is for the admin and the treasurer.
          </p>
        )}
      </div>
    </div>
  );
}
