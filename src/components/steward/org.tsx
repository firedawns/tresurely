import { useState } from "react";
import { committedOn } from "@/lib/ledger/select";
import { money } from "@/lib/ledger/money";
import {
  canAddChurch,
  churchesInScope,
  isInSubtree,
  unitDepth,
  unitKindLabel,
  visibleEntries,
  visiblePrograms,
  visibleUnits,
} from "@/lib/ledger/scope";
import { useLedger, useViewer } from "@/lib/ledger/store";
import type { Person, Unit } from "@/lib/ledger/types";
import { BackHeader, Button, Chip, Field, SelectInput, TextInput } from "./ui";

export function fundHomes(viewer: Person, units: Unit[]): Unit[] {
  const churches = churchesInScope(viewer, units);
  const own = units.find((unit) => unit.id === viewer.unitId);
  if (own && own.kind !== "church" && !churches.some((unit) => unit.id === own.id)) return [...churches, own];
  return churches.length > 0 ? churches : own ? [own] : [];
}

export function ChurchChips({ value, onChange }: { value: string; onChange: (id: string) => void }) {
  const viewer = useViewer();
  const units = useLedger((s) => s.units);
  const churches = churchesInScope(viewer, units);
  if (churches.length < 2) return null;
  const home = units.find((unit) => unit.id === viewer.unitId);
  return (
    <div className="flex gap-2 overflow-x-auto px-4 pb-1">
      <Chip selected={value === "all"} onClick={() => onChange("all")}>
        {home ? `All ${home.name}` : "All"}
      </Chip>
      {churches.map((church) => (
        <Chip key={church.id} selected={value === church.id} onClick={() => onChange(church.id)}>
          {church.name}
        </Chip>
      ))}
    </div>
  );
}

export function OrgTreeScreen() {
  const viewer = useViewer();
  const units = useLedger((s) => s.units);
  const programs = useLedger((s) => s.programs);
  const entries = useLedger((s) => s.entries);
  const people = useLedger((s) => s.people);
  const go = useLedger((s) => s.go);
  const home = units.find((unit) => unit.id === viewer.unitId);
  const visible = visibleUnits(viewer, units);
  const funds = visiblePrograms(viewer, programs, units);
  const rows = visibleEntries(viewer, entries, programs, units);
  const rootDepth = unitDepth(units, viewer.unitId);
  const ordered = [...visible].sort(
    (a, b) => unitDepth(units, a.id) - unitDepth(units, b.id) || a.name.localeCompare(b.name),
  );
  const gifts = rows.reduce((sum, entry) => (entry.kind === "income" && entry.status === "posted" ? sum + entry.amount : sum), 0);
  const approved = rows.reduce(
    (sum, entry) => (entry.kind === "expense" && (entry.status === "approved" || entry.status === "posted") ? sum + entry.amount : sum),
    0,
  );

  if (!canAddChurch(viewer)) {
    return (
      <div>
        <BackHeader title="Org tree" />
        <p className="px-4 py-8 text-sm text-muted">The org tree is for the treasurer of this level.</p>
      </div>
    );
  }

  return (
    <div>
      <BackHeader title="Org tree" hint="Your level, and everything under it" />
      <div className="flex flex-col gap-4 px-4 pt-3 pb-6">
        <section className="rounded-3xl bg-surface p-5">
          <p className="text-sm text-muted">Consolidated · {home?.name}</p>
          <p className="font-display mt-2 text-4xl leading-none tracking-tight tabular-nums">{money(gifts)}</p>
          <p className="mt-3 text-sm text-muted">
            Gifts on the books. {money(approved)} in approved claims, paid outside the app. A level above you stays hidden, and so do
            sibling regions.
          </p>
        </section>
        {funds.length === 0 ? (
          <p className="rounded-3xl border border-line px-4 py-4 text-sm text-muted">
            No funds under {home?.name ?? "this level"} yet. Add a fund, or add a church and let its leader open one.
          </p>
        ) : null}
        <div className="grid grid-cols-2 gap-3">
          <Button onClick={() => go({ name: "fund", id: "new" })}>Add fund</Button>
          <Button variant="ghost" onClick={() => go({ name: "church" })}>
            Add church
          </Button>
        </div>
        <ol className="flex flex-col">
          {ordered.map((unit) => {
            const depth = Math.max(0, unitDepth(units, unit.id) - rootDepth);
            const pad = ["pl-0", "pl-4", "pl-8", "pl-12", "pl-16"][Math.min(depth, 4)];
            const lead =
              people.find((person) => person.unitId === unit.id && (person.role === "treasurer" || person.role === "church_leader")) ??
              people.find((person) => person.unitId === unit.id && person.role === "admin");
            const here = funds.filter((program) => program.unitId === unit.id);
            return (
              <li key={unit.id} className={`${pad} border-l border-line py-2`}>
                <p className="text-sm text-muted">{unitKindLabel(unit.kind)}</p>
                <p className="font-medium">{unit.name}</p>
                <p className="text-sm text-muted">
                  {lead
                    ? `${lead.name} · ${lead.role === "church_leader" ? "Church leader" : lead.role === "admin" ? "Admin" : "Treasurer"}`
                    : "No lead named"}
                </p>
                {here.length > 0 ? (
                  <ul className="mt-2 flex flex-col gap-2">
                    {here.map((program) => (
                      <li key={program.id}>
                        <button
                          type="button"
                          onClick={() => go({ name: "program", id: program.id })}
                          className="flex w-full items-center justify-between gap-3 rounded-2xl bg-surface px-3 py-2 text-left"
                        >
                          <span>
                            <span className="block text-sm font-medium">{program.name}</span>
                            <span className="text-sm text-muted">{program.closed ? "Closed" : program.band}</span>
                          </span>
                          <span className="text-sm tabular-nums">{money(committedOn(entries, program.id))}</span>
                        </button>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}

export function AddChurchScreen() {
  const viewer = useViewer();
  const units = useLedger((s) => s.units);
  const people = useLedger((s) => s.people);
  const addChurch = useLedger((s) => s.addChurch);
  const home = units.find((unit) => unit.id === viewer.unitId);
  const [name, setName] = useState("");
  const [mode, setMode] = useState<"new" | "existing">("new");
  const [leaderId, setLeaderId] = useState("");
  const [leaderName, setLeaderName] = useState("");
  const choices = people.filter(
    (person) => isInSubtree(units, viewer.unitId, person.unitId) && person.id !== viewer.id && person.role !== "treasurer" && person.role !== "admin",
  );

  if (!canAddChurch(viewer)) {
    return (
      <div>
        <BackHeader title="Add church" />
        <p className="px-4 py-8 text-sm text-muted">Only a treasurer adds a church under their own level.</p>
      </div>
    );
  }

  const ready = name.trim().length > 0 && (mode === "new" ? leaderName.trim().length > 0 : leaderId.length > 0);

  return (
    <div>
      <BackHeader title="Add church" hint={home ? `Under ${home.name}` : "Under your level"} />
      <form
        className="flex flex-col gap-4 px-4 pt-3 pb-6"
        onSubmit={(event) => {
          event.preventDefault();
          if (!ready) return;
          addChurch(mode === "existing" ? { name, leaderId } : { name, leaderName });
        }}
      >
        <p className="text-sm text-muted">
          The new church sits under {home?.name}. Its church leader signs in with no password and can open funds for that church only.
        </p>
        <Field label="Church name">
          <TextInput value={name} onChange={(event) => setName(event.target.value)} placeholder="St. Mark" />
        </Field>
        <div className="flex gap-2">
          <Chip selected={mode === "new"} onClick={() => setMode("new")}>
            New person
          </Chip>
          <Chip selected={mode === "existing"} onClick={() => setMode("existing")}>
            Someone already here
          </Chip>
        </div>
        {mode === "new" ? (
          <Field label="Church leader">
            <TextInput value={leaderName} onChange={(event) => setLeaderName(event.target.value)} placeholder="Leah Thomas" />
          </Field>
        ) : (
          <Field label="Church leader">
            <SelectInput value={leaderId} onChange={(event) => setLeaderId(event.target.value)}>
              <option value="">Choose a person</option>
              {choices.map((person) => (
                <option key={person.id} value={person.id}>
                  {person.name}
                </option>
              ))}
            </SelectInput>
          </Field>
        )}
        <Button type="submit" disabled={!ready}>
          Add church
        </Button>
      </form>
    </div>
  );
}
