import { useMemo, useState } from "react";
import { ArrowLeft } from "lucide-react";
import { BANDS, EXPENSE_CATEGORIES, INCOME_CATEGORIES } from "@/lib/ledger/seed";
import { fundUrl } from "@/lib/ledger/links";
import {
  availableCash,
  deductibleOn,
  entryPerson,
  giftsOn,
  pendingOn,
  programName,
  spentOn,
  visiblePrograms,
} from "@/lib/ledger/select";
import { money, prettyDate, pushDigit, signedMoney, todayISO } from "@/lib/ledger/money";
import { canSeeProgram, useLedger, useViewer, type Draft } from "@/lib/ledger/store";
import type { Entry, Kind } from "@/lib/ledger/types";
import { BudgetLine, Progress, StatusLabel } from "./bits";
import { Button, Chip, Field, Keypad, TextInput } from "./ui";

function BackHeader({ title, hint }: { title: string; hint?: string }) {
  const back = useLedger((s) => s.back);
  return (
    <header className="flex items-center gap-3 px-4 pt-5 pb-2">
      <button
        type="button"
        onClick={back}
        aria-label="Back"
        className="flex size-11 items-center justify-center rounded-xl border border-line bg-surface"
      >
        <ArrowLeft className="size-5" />
      </button>
      <div className="min-w-0">
        <h1 className="truncate text-lg font-medium">{title}</h1>
        {hint ? <p className="truncate text-sm text-muted">{hint}</p> : null}
      </div>
    </header>
  );
}

export function HomeScreen() {
  const viewer = useViewer();
  const programs = useLedger((s) => s.programs);
  const entries = useLedger((s) => s.entries);
  const people = useLedger((s) => s.people);
  const go = useLedger((s) => s.go);
  const mine = visiblePrograms(viewer, programs);
  const cash = availableCash(entries);
  const openBudgets = mine.reduce((sum, program) => {
    const left = program.budget - spentOn(entries, program.id);
    return sum + Math.max(0, left);
  }, 0);
  const pending = entries.filter((entry) => entry.status === "pending");
  const minePending = entries.filter(
    (entry) => entry.personId === viewer.id && (entry.status === "pending" || entry.status === "changes"),
  );
  const recent = entries
    .filter((entry) => (viewer.role === "admin" ? true : entry.personId === viewer.id))
    .slice(0, 4);

  return (
    <div className="flex flex-col gap-6 px-4 pt-6">
      <header className="flex items-end justify-between gap-3">
        <div>
          <p className="text-sm text-muted">Jesus Youth Ontario</p>
          <h1 className="font-display text-3xl leading-none tracking-tight">Steward</h1>
        </div>
        <button
          type="button"
          onClick={() => go({ name: "people" })}
          className="rounded-full border border-line bg-surface px-3 py-2 text-sm"
        >
          {viewer.role === "admin" ? "Treasurer" : viewer.name.split(" ")[0]}
        </button>
      </header>

      {viewer.role === "admin" ? (
        <section className="rounded-3xl bg-surface p-5">
          <p className="text-sm text-muted">Available funds</p>
          <p className="font-display text-5xl leading-none tracking-tight tabular-nums">{money(cash)}</p>
          <p className="mt-3 text-sm text-muted">Cash after posted gifts and disbursements.</p>
          {openBudgets > cash ? (
            <p className="mt-2 text-sm text-warn">
              Open fund budgets still exceed cash on hand by {money(openBudgets - cash)}.
            </p>
          ) : null}
        </section>
      ) : (
        <section className="rounded-3xl bg-surface p-5">
          <p className="text-sm text-muted">Your bands</p>
          <p className="mt-1 text-lg font-medium">{viewer.bands.join(" · ")}</p>
          <p className="mt-2 text-sm text-muted">
            Submit what your band spent. The treasurer approves before it hits the budget.
          </p>
        </section>
      )}

      <div className="grid grid-cols-2 gap-3">
        {viewer.role === "admin" ? (
          <>
            <Button onClick={() => go({ name: "entry", kind: "income" })}>Add income</Button>
            <Button variant="ghost" onClick={() => go({ name: "entry", kind: "expense" })}>
              Add expense
            </Button>
          </>
        ) : (
          <Button className="col-span-2" onClick={() => go({ name: "entry", kind: "expense" })}>
            Submit a request
          </Button>
        )}
      </div>

      {viewer.role === "admin" && pending.length > 0 ? (
        <button
          type="button"
          onClick={() => go({ name: "approvals" })}
          className="flex items-center justify-between rounded-3xl border border-line bg-surface px-5 py-4 text-left"
        >
          <span>
            <span className="block font-medium">Waiting on you</span>
            <span className="text-sm text-muted">Review before any money moves</span>
          </span>
          <span className="font-display text-3xl tabular-nums">{pending.length}</span>
        </button>
      ) : null}

      {viewer.role === "member" && minePending.length > 0 ? (
        <section className="flex flex-col gap-2">
          <h2 className="text-sm font-medium text-muted">Your open requests</h2>
          {minePending.map((entry) => (
            <EntryRow key={entry.id} entry={entry} people={people} programs={programs} />
          ))}
        </section>
      ) : null}

      <section className="flex flex-col gap-3">
        <div className="flex items-baseline justify-between">
          <h2 className="text-sm font-medium text-muted">
            {viewer.role === "admin" ? "Funds" : "Funds you can charge"}
          </h2>
          <button type="button" onClick={() => go({ name: "programs" })} className="text-sm text-fg">
            All
          </button>
        </div>
        {mine.map((program) => (
          <ProgramCard key={program.id} programId={program.id} />
        ))}
      </section>

      <section className="flex flex-col gap-2 pb-4">
        <div className="flex items-baseline justify-between">
          <h2 className="text-sm font-medium text-muted">Recent</h2>
          <button type="button" onClick={() => go({ name: "activity" })} className="text-sm text-fg">
            Activity
          </button>
        </div>
        {recent.map((entry) => (
          <EntryRow key={entry.id} entry={entry} people={people} programs={programs} />
        ))}
      </section>
    </div>
  );
}

function ProgramCard({ programId }: { programId: string }) {
  const program = useLedger((s) => s.programs.find((item) => item.id === programId));
  const entries = useLedger((s) => s.entries);
  const go = useLedger((s) => s.go);
  if (!program) return null;
  const spent = spentOn(entries, program.id);
  return (
    <button
      type="button"
      onClick={() => go({ name: "program", id: program.id })}
      className="flex flex-col gap-3 rounded-3xl bg-surface p-4 text-left"
    >
      <div className="flex items-baseline justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate font-medium">{program.name}</p>
          <p className="text-sm text-muted">{program.band}</p>
        </div>
      </div>
      <Progress spent={spent} budget={program.budget} />
      <BudgetLine spent={spent} budget={program.budget} />
    </button>
  );
}

function EntryRow({
  entry,
  people,
  programs,
}: {
  entry: Entry;
  people: ReturnType<typeof useLedger.getState>["people"];
  programs: ReturnType<typeof useLedger.getState>["programs"];
}) {
  const go = useLedger((s) => s.go);
  return (
    <button
      type="button"
      onClick={() => go({ name: "request", id: entry.id })}
      className="flex items-center justify-between gap-3 rounded-2xl px-1 py-2 text-left"
    >
      <span className="min-w-0">
        <span className="block truncate font-medium">{entry.note || entry.category}</span>
        <span className="block truncate text-sm text-muted">
          {prettyDate(entry.date)} · {programName(programs, entry.programId)} · {entryPerson(people, entry)}
        </span>
      </span>
      <span className="shrink-0 text-right">
        <span
          className={`block tabular-nums ${entry.kind === "income" ? "text-good" : "text-fg"} ${entry.status !== "posted" ? "opacity-70" : ""}`}
        >
          {signedMoney(entry.kind, entry.amount)}
        </span>
        {entry.taxDeductible ? <span className="block text-sm text-good">Tax-deductible</span> : null}
        {entry.status !== "posted" ? <StatusLabel status={entry.status} /> : null}
      </span>
    </button>
  );
}

export function ProgramsScreen({ tab = false }: { tab?: boolean }) {
  const viewer = useViewer();
  const programs = useLedger((s) => s.programs);
  const addProgram = useLedger((s) => s.addProgram);
  const [band, setBand] = useState<string>("All");
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [newBand, setNewBand] = useState<string>(BANDS[0]);
  const [budget, setBudget] = useState("");
  const list = visiblePrograms(viewer, programs).filter((program) => band === "All" || program.band === band);

  return (
    <div>
      {tab ? (
        <header className="px-4 pt-6">
          <p className="text-sm text-muted">Jesus Youth Ontario</p>
          <h1 className="text-lg font-medium">Funds</h1>
        </header>
      ) : (
        <BackHeader title="Funds" hint={viewer.role === "admin" ? "Every band" : viewer.bands.join(", ")} />
      )}
      <div className="flex gap-2 overflow-x-auto px-4 py-3">
        {["All", ...BANDS].map((item) => (
          <Chip key={item} selected={band === item} onClick={() => setBand(item)}>
            {item}
          </Chip>
        ))}
      </div>
      <div className="flex flex-col gap-3 px-4">
        {list.map((program) => (
          <ProgramCard key={program.id} programId={program.id} />
        ))}
        {list.length === 0 ? <p className="py-6 text-sm text-muted">Nothing in this band yet.</p> : null}
      </div>
      {viewer.role === "admin" ? (
        <div className="px-4 pt-6 pb-4">
          {open ? (
            <form
              className="flex flex-col gap-4 rounded-3xl bg-surface p-4"
              onSubmit={(event) => {
                event.preventDefault();
                const cents = Math.round(Number(budget) * 100);
                if (!name.trim() || !Number.isFinite(cents) || cents <= 0) return;
                addProgram(name, newBand, cents);
                setName("");
                setBudget("");
                setOpen(false);
              }}
            >
              <Field label="Fund name">
                <TextInput value={name} onChange={(event) => setName(event.target.value)} placeholder="Advent evening" />
              </Field>
              <div className="flex flex-wrap gap-2">
                {BANDS.map((item) => (
                  <Chip key={item} selected={newBand === item} onClick={() => setNewBand(item)}>
                    {item}
                  </Chip>
                ))}
              </div>
              <Field label="Budget in dollars">
                <TextInput
                  inputMode="decimal"
                  value={budget}
                  onChange={(event) => setBudget(event.target.value)}
                  placeholder="1500"
                />
              </Field>
              <Button type="submit">Create fund</Button>
            </form>
          ) : (
            <Button variant="ghost" className="w-full" onClick={() => setOpen(true)}>
              New fund
            </Button>
          )}
        </div>
      ) : null}
    </div>
  );
}

export function ProgramScreen({ id }: { id: string }) {
  const program = useLedger((s) => s.programs.find((item) => item.id === id));
  const entries = useLedger((s) => s.entries);
  const people = useLedger((s) => s.people);
  const programs = useLedger((s) => s.programs);
  const go = useLedger((s) => s.go);
  const viewer = useViewer();
  if (!program || !canSeeProgram(viewer, program)) {
    return (
      <div>
        <BackHeader title="Program" />
        <p className="px-4 py-8 text-sm text-muted">This fund is not on your bands.</p>
      </div>
    );
  }
  const spent = spentOn(entries, program.id);
  const gifts = giftsOn(entries, program.id);
  const deductible = deductibleOn(entries, program.id);
  const waiting = pendingOn(entries, program.id);
  const rows = entries.filter((entry) => entry.programId === program.id);

  return (
    <div>
      <BackHeader title={program.name} hint={program.band} />
      <div className="flex flex-col gap-4 px-4 pt-3">
        <section className="rounded-3xl bg-surface p-5">
          <p className="text-sm text-muted">Budget remaining</p>
          <p className="font-display text-4xl tracking-tight tabular-nums">{money(program.budget - spent)}</p>
          <div className="mt-4">
            <Progress spent={spent} budget={program.budget} />
          </div>
          <p className="mt-3 text-sm text-muted">
            {money(spent)} disbursed of {money(program.budget)}. Gifts in: {money(gifts)}.
            {deductible > 0 ? ` Tax-deductible: ${money(deductible)}.` : ""}
          </p>
          {waiting > 0 ? (
            <p className="mt-1 text-sm text-warn">{money(waiting)} is waiting and not counted yet.</p>
          ) : null}
        </section>
        {viewer.role === "admin" ? <ShareLinks programId={program.id} /> : null}
        {viewer.role === "admin" ? (
          <Button onClick={() => go({ name: "entry", kind: "expense", programId: program.id })}>
            Add expense to this fund
          </Button>
        ) : (
          <Button onClick={() => go({ name: "entry", kind: "expense", programId: program.id })}>
            Submit a request
          </Button>
        )}
        <section className="flex flex-col">
          {rows.map((entry) => (
            <EntryRow key={entry.id} entry={entry} people={people} programs={programs} />
          ))}
          {rows.length === 0 ? <p className="py-6 text-sm text-muted">No movement on this fund yet.</p> : null}
        </section>
      </div>
    </div>
  );
}

function ShareLinks({ programId }: { programId: string }) {
  return (
    <section className="flex flex-col gap-3">
      <h2 className="text-sm font-medium text-muted">Share this fund</h2>
      <ShareRow
        title="Donate link"
        body="A gift through this link is recorded in the giver’s name as tax-deductible."
        href={fundUrl("give", programId)}
      />
      <ShareRow
        title="Expense link"
        body="A submission waits for approval, then is deducted from this fund."
        href={fundUrl("spend", programId)}
      />
    </section>
  );
}

function ShareRow({ title, body, href }: { title: string; body: string; href: string }) {
  const [copied, setCopied] = useState(false);
  const path = href.replace(/^https?:\/\/[^/]+/, "");
  return (
    <div className="rounded-3xl bg-surface p-4">
      <p className="font-medium">{title}</p>
      <p className="mt-1 text-sm text-muted">{body}</p>
      <input
        readOnly
        value={path}
        onFocus={(event) => event.currentTarget.select()}
        className="mt-3 h-12 w-full truncate rounded-xl border border-line bg-surface-2 px-3 text-sm text-fg"
      />
      <Button
        variant="ghost"
        className="mt-3 w-full"
        onClick={() => {
          const finish = () => {
            setCopied(true);
            window.setTimeout(() => setCopied(false), 1600);
          };
          if (navigator.clipboard?.writeText) {
            void navigator.clipboard.writeText(href).then(finish).catch(finish);
            return;
          }
          finish();
        }}
      >
        {copied ? "Copied" : "Copy link"}
      </Button>
    </div>
  );
}

export function EntryScreen({
  kind,
  programId,
  entryId,
}: {
  kind: Kind;
  programId?: string;
  entryId?: string;
}) {
  const viewer = useViewer();
  const programs = useLedger((s) => s.programs);
  const existing = useLedger((s) => s.entries.find((entry) => entry.id === entryId));
  const postEntry = useLedger((s) => s.postEntry);
  const submitRequest = useLedger((s) => s.submitRequest);
  const resubmit = useLedger((s) => s.resubmit);
  const allowed = visiblePrograms(viewer, programs);
  const member = viewer.role === "member";
  const categories = kind === "income" ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;

  const [amount, setAmount] = useState(existing?.amount ?? 0);
  const [category, setCategory] = useState(existing?.category ?? categories[0]);
  const [chosen, setChosen] = useState<string | null>(existing?.programId ?? programId ?? (member ? allowed[0]?.id ?? null : null));
  const [note, setNote] = useState(existing?.note ?? "");
  const [date, setDate] = useState(existing?.date ?? todayISO());

  const title = entryId ? "Update request" : member ? "Submit request" : kind === "income" ? "Add income" : "Add expense";

  function save() {
    if (amount <= 0 || !category) return;
    if ((member || kind === "expense") && !chosen) return;
    const draft: Draft = {
      kind: member ? "expense" : kind,
      amount,
      programId: chosen,
      category,
      note: note.trim(),
      date,
    };
    if (entryId) resubmit(entryId, draft);
    else if (member) submitRequest(draft);
    else postEntry(draft);
  }

  return (
    <div>
      <BackHeader
        title={title}
        hint={member ? "The treasurer reviews this before it is disbursed." : "Posts straight into the books."}
      />
      <div className="flex flex-col gap-4 px-4 pt-2">
        <div className="rounded-3xl bg-surface px-4 py-6 text-center">
          <p className="font-display text-5xl tracking-tight tabular-nums">{money(amount)}</p>
        </div>
        <Keypad onKey={(key) => setAmount((current) => pushDigit(current, key))} />
        <div className="flex gap-2 overflow-x-auto pb-1">
          {categories.map((item) => (
            <Chip key={item} selected={category === item} onClick={() => setCategory(item)}>
              {item}
            </Chip>
          ))}
        </div>
        <Field label={member || kind === "expense" ? "Fund" : "Fund, if this gift is tagged"}>
          <div className="flex flex-col gap-2">
            {!member && kind === "income" ? (
              <button
                type="button"
                onClick={() => setChosen(null)}
                className={`h-12 rounded-xl px-4 text-left text-sm ${chosen === null ? "bg-accent text-accent-fg" : "border border-line bg-surface-2"}`}
              >
                General purse
              </button>
            ) : null}
            {allowed.map((program) => (
              <button
                key={program.id}
                type="button"
                onClick={() => setChosen(program.id)}
                className={`h-12 rounded-xl px-4 text-left text-sm ${chosen === program.id ? "bg-accent text-accent-fg" : "border border-line bg-surface-2"}`}
              >
                {program.name}
                <span className={chosen === program.id ? "text-accent-fg/70" : "text-muted"}> · {program.band}</span>
              </button>
            ))}
          </div>
        </Field>
        <Field label="What was this for?">
          <TextInput value={note} onChange={(event) => setNote(event.target.value)} placeholder="Bus charter for Saturday" />
        </Field>
        <Field label="Date">
          <TextInput type="date" value={date} onChange={(event) => setDate(event.target.value)} />
        </Field>
        <Button onClick={save} disabled={amount <= 0 || ((member || kind === "expense") && !chosen)}>
          {entryId ? "Send update" : member ? "Submit for approval" : "Save"}
        </Button>
      </div>
    </div>
  );
}

export function ApprovalsScreen({ tab = false }: { tab?: boolean }) {
  const entries = useLedger((s) => s.entries);
  const people = useLedger((s) => s.people);
  const programs = useLedger((s) => s.programs);
  const pending = entries.filter((entry) => entry.status === "pending");
  return (
    <div>
      {tab ? (
        <header className="px-4 pt-6 pb-2">
          <p className="text-sm text-muted">Jesus Youth Ontario</p>
          <h1 className="text-lg font-medium">Approvals</h1>
          <p className="text-sm text-muted">Nothing is disbursed until you say so.</p>
        </header>
      ) : (
        <BackHeader title="Approvals" hint="Nothing is disbursed until you say so" />
      )}
      <div className="flex flex-col px-4 pt-2">
        {pending.length === 0 ? (
          <p className="py-10 text-sm text-muted">The queue is clear.</p>
        ) : (
          pending.map((entry) => <EntryRow key={entry.id} entry={entry} people={people} programs={programs} />)
        )}
      </div>
    </div>
  );
}

export function RequestScreen({ id }: { id: string }) {
  const entry = useLedger((s) => s.entries.find((item) => item.id === id));
  const people = useLedger((s) => s.people);
  const programs = useLedger((s) => s.programs);
  const viewer = useViewer();
  const approve = useLedger((s) => s.approve);
  const reject = useLedger((s) => s.reject);
  const requestChanges = useLedger((s) => s.requestChanges);
  const go = useLedger((s) => s.go);
  const [note, setNote] = useState("");

  if (!entry) {
    return (
      <div>
        <BackHeader title="Request" />
        <p className="px-4 py-8 text-sm text-muted">That entry is gone.</p>
      </div>
    );
  }

  const mine = entry.personId === viewer.id;
  const admin = viewer.role === "admin";

  return (
    <div>
      <BackHeader title={entry.note || entry.category} hint={programName(programs, entry.programId)} />
      <div className="flex flex-col gap-4 px-4 pt-3">
        <section className="rounded-3xl bg-surface p-5">
          <p className={`font-display text-5xl tracking-tight tabular-nums ${entry.kind === "income" ? "text-good" : ""}`}>
            {signedMoney(entry.kind, entry.amount)}
          </p>
          <p className="mt-3 text-sm text-muted">
            {entry.category} · {prettyDate(entry.date)} · {entryPerson(people, entry)}
          </p>
          <div className="mt-2">
            <StatusLabel status={entry.status} />
          </div>
          {entry.taxDeductible ? <p className="mt-3 text-sm text-good">Marked tax-deductible for {entry.externalName}.</p> : null}
          {entry.reviewNote ? <p className="mt-3 text-sm text-warn">{entry.reviewNote}</p> : null}
        </section>

        {admin && entry.status === "pending" ? (
          <div className="flex flex-col gap-3">
            <Button onClick={() => approve(entry.id)}>Approve and disburse</Button>
            <Field label="Ask for a clearer note">
              <TextInput value={note} onChange={(event) => setNote(event.target.value)} placeholder="Need the vendor name" />
            </Field>
            <Button
              variant="ghost"
              disabled={!note.trim()}
              onClick={() => requestChanges(entry.id, note.trim())}
            >
              Send back
            </Button>
            <Button variant="danger" onClick={() => reject(entry.id)}>
              Decline
            </Button>
          </div>
        ) : null}

        {mine && entry.status === "changes" ? (
          <Button onClick={() => go({ name: "entry", kind: "expense", entryId: entry.id, programId: entry.programId ?? undefined })}>
            Update and resubmit
          </Button>
        ) : null}

        {!admin && entry.status === "pending" ? (
          <p className="text-sm text-muted">Waiting on the treasurer. The budget will not change until this is disbursed.</p>
        ) : null}
      </div>
    </div>
  );
}

export function ActivityScreen() {
  const viewer = useViewer();
  const entries = useLedger((s) => s.entries);
  const people = useLedger((s) => s.people);
  const programs = useLedger((s) => s.programs);
  const [filter, setFilter] = useState<"all" | "posted" | "waiting">("all");

  const rows = useMemo(() => {
    return entries.filter((entry) => {
      if (viewer.role === "member" && entry.personId !== viewer.id) return false;
      if (filter === "posted") return entry.status === "posted";
      if (filter === "waiting") return entry.status === "pending" || entry.status === "changes";
      return true;
    });
  }, [entries, filter, viewer]);

  return (
    <div>
      <BackHeader title={viewer.role === "admin" ? "Activity" : "Your requests"} />
      <div className="flex gap-2 px-4 py-3">
        {(
          [
            ["all", "All"],
            ["posted", "Posted"],
            ["waiting", "Waiting"],
          ] as const
        ).map(([key, label]) => (
          <Chip key={key} selected={filter === key} onClick={() => setFilter(key)}>
            {label}
          </Chip>
        ))}
      </div>
      <div className="flex flex-col px-4">
        {rows.map((entry) => (
          <EntryRow key={entry.id} entry={entry} people={people} programs={programs} />
        ))}
        {rows.length === 0 ? <p className="py-8 text-sm text-muted">Nothing here yet.</p> : null}
      </div>
    </div>
  );
}

export function PeopleScreen() {
  const viewer = useViewer();
  const people = useLedger((s) => s.people);
  const go = useLedger((s) => s.go);
  const reset = useLedger((s) => s.reset);
  const setViewer = useLedger((s) => s.setViewer);

  return (
    <div className="px-4 pt-6">
      <p className="text-sm text-muted">Jesus Youth Ontario</p>
      <h1 className="text-lg font-medium">Open as</h1>
      <p className="mt-1 mb-4 text-sm text-muted">
        An invite link drops someone into their bands. Switch here to see both sides.
      </p>
      <div className="flex flex-col gap-3">
        {people.map((person) => (
          <button
            key={person.id}
            type="button"
            onClick={() => setViewer(person.id)}
            className={`flex items-center justify-between rounded-2xl px-4 py-3 text-left ${person.id === viewer.id ? "bg-accent text-accent-fg" : "bg-surface"}`}
          >
            <span>
              <span className="block font-medium">{person.name}</span>
              <span className={`text-sm ${person.id === viewer.id ? "opacity-70" : "text-muted"}`}>
                {person.role === "admin" ? "Treasurer · all bands" : person.bands.join(" · ")}
              </span>
            </span>
          </button>
        ))}
        {viewer.role === "admin" ? (
          <Button variant="ghost" onClick={() => go({ name: "invite" })}>
            Invite someone to a band
          </Button>
        ) : null}
        <button type="button" onClick={reset} className="h-11 text-sm text-muted">
          Restore sample books
        </button>
      </div>
    </div>
  );
}

export function InviteScreen() {
  const invite = useLedger((s) => s.invite);
  const [name, setName] = useState("");
  const [bands, setBands] = useState<string[]>(["Youth"]);

  function toggle(band: string) {
    setBands((current) => (current.includes(band) ? current.filter((item) => item !== band) : [...current, band]));
  }

  return (
    <div>
      <BackHeader title="Invite" hint="They only see the bands you choose" />
      <form
        className="flex flex-col gap-4 px-4 pt-3"
        onSubmit={(event) => {
          event.preventDefault();
          if (!name.trim() || bands.length === 0) return;
          invite(name, bands);
        }}
      >
        <Field label="Name">
          <TextInput value={name} onChange={(event) => setName(event.target.value)} placeholder="Leah Thomas" />
        </Field>
        <div>
          <p className="mb-2 text-sm font-medium text-muted">Bands</p>
          <div className="flex flex-wrap gap-2">
            {BANDS.map((band) => (
              <Chip key={band} selected={bands.includes(band)} onClick={() => toggle(band)}>
                {band}
              </Chip>
            ))}
          </div>
        </div>
        <p className="text-sm text-muted">
          Sending the invite opens Steward as that person, the way their link would.
        </p>
        <Button type="submit" disabled={!name.trim() || bands.length === 0}>
          Send invite link
        </Button>
      </form>
    </div>
  );
}
