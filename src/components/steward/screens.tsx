import { useMemo, useState } from "react";
import { approvalChain, canDecide, isOnStep, queueFor } from "@/lib/ledger/chain";
import { fundUrl } from "@/lib/ledger/links";
import { money, prettyDate, prettyWhen, pushDigit, signedMoney, todayISO } from "@/lib/ledger/money";
import {
  committedOn,
  deductibleOn,
  entryPerson,
  giftsOn,
  openingOn,
  pendingOn,
  personName,
  programName,
  roleLabel,
  seesAllFunds,
  visiblePrograms,
} from "@/lib/ledger/select";
import { canAddFund, canManageFund, canSeeEntry, churchesInScope, isInSubtree, treasurerCovers, visibleEntries, visiblePeople } from "@/lib/ledger/scope";
import { emailOk, gettingStarted } from "@/lib/ledger/setup";
import { joinUrl } from "@/lib/ledger/links";
import { BANDS, EXPENSE_CATEGORIES, INCOME_CATEGORIES, ORG, ROLES } from "@/lib/ledger/seed";
import { canSeeProgram, useLedger, useViewer, type ClaimDraft, type Draft } from "@/lib/ledger/store";
import { ChurchChips } from "./org";
import type { Entry, JoinRequest, Kind, Program, Role, TimelineAction, Unit } from "@/lib/ledger/types";
import { BudgetLine, ComingLater, Progress, StatusLabel } from "./bits";
import { readReceipt } from "./receipt";
import { BackHeader, Button, Chip, Field, Keypad, TextInput } from "./ui";

export function HomeScreen() {
  const viewer = useViewer();
  const programs = useLedger((s) => s.programs);
  const entries = useLedger((s) => s.entries);
  const people = useLedger((s) => s.people);
  const units = useLedger((s) => s.units);
  const go = useLedger((s) => s.go);
  const booksKind = useLedger((s) => s.books);
  const mine = visiblePrograms(viewer, programs, units);
  const visible = visibleEntries(viewer, entries, programs, units);
  const home = units.find((unit) => unit.id === viewer.unitId);
  const gifts = visible.reduce(
    (sum, entry) => (entry.kind === "income" && entry.status === "posted" && !entry.openingBalance ? sum + entry.amount : sum),
    0,
  );
  const queue = queueFor(viewer, entries, programs, units, people);
  const mineOpen = visible.filter(
    (entry) => entry.personId === viewer.id && entry.kind === "expense" && (entry.status === "pending" || entry.status === "changes"),
  );
  const wide = seesAllFunds(viewer) || viewer.role === "fund_coordinator";
  const recent = visible.filter((entry) => wide || entry.personId === viewer.id).slice(0, 4);
  const books = seesAllFunds(viewer);
  const manyChurches = churchesInScope(viewer, units).length > 1;

  return (
    <div className="flex flex-col gap-6 px-4 pt-6">
      <header className="flex items-end justify-between gap-3">
        <div>
          <p className="text-sm text-muted">{home?.name ?? ORG}</p>
          <h1 className="font-display text-3xl leading-none tracking-tight">Tresurely</h1>
        </div>
        <button type="button" onClick={() => go({ name: "more" })} className="rounded-full border border-line bg-surface px-3 py-2 text-sm">
          {viewer.name.split(" ")[0]}
        </button>
      </header>

      {booksKind === "demo" ? (
        <p className="rounded-3xl border border-line px-4 py-3 text-sm text-muted">
          DMW sample books. This is dummy data for trying expenses and approvals. It is not a real church.
        </p>
      ) : null}

      <GettingStartedCard />
      <JoinRequestBadge />

      {viewer.role === "treasurer" ? (
        <section className="rounded-3xl bg-surface p-5">
          <p className="text-sm text-muted">Gifts on the books</p>
          <p className="font-display text-5xl leading-none tracking-tight tabular-nums">{money(gifts)}</p>
          <p className="mt-3 text-sm text-muted">
            {queue.actionable.length} expenses are waiting for you. You see {home?.name} and the churches under it. Approved expenses
            are paid outside the app.
          </p>
        </section>
      ) : null}

      {viewer.role === "church_leader" ? (
        <section className="rounded-3xl bg-surface p-5">
          <p className="text-sm text-muted">Your church</p>
          <p className="mt-1 text-lg font-medium">{home?.name}</p>
          <p className="mt-2 text-sm text-muted">
            You open funds for this church only. Each fund you create adds you as an approver, and the treasurer still signs last.
          </p>
        </section>
      ) : null}

      {viewer.role === "fund_coordinator" ? (
        <section className="rounded-3xl bg-surface p-5">
          <p className="text-sm text-muted">Funds you coordinate</p>
          <p className="font-display text-5xl leading-none tracking-tight tabular-nums">{mine.length}</p>
          <p className="mt-3 text-sm text-muted">You see the funds you are named on. Other churches stay off this screen.</p>
        </section>
      ) : null}

      {viewer.role === "admin" ? (
        <section className="rounded-3xl bg-surface p-5">
          <p className="text-sm text-muted">Parish setup</p>
          <p className="mt-1 text-lg font-medium">
            {visiblePeople(viewer, people, units).length} people · {mine.length} funds
          </p>
          <p className="mt-2 text-sm text-muted">You set roles and the approval chain for {home?.name}. You do not sign claims.</p>
        </section>
      ) : null}

      {viewer.role === "fund_approver" ? (
        <section className="rounded-3xl bg-surface p-5">
          <p className="text-sm text-muted">Your approval step</p>
          <p className="font-display text-5xl leading-none tracking-tight tabular-nums">{queue.actionable.length}</p>
          <p className="mt-3 text-sm text-muted">Claims where you are the approver or the backup, and not the person who submitted.</p>
        </section>
      ) : null}

      {viewer.role === "member" ? (
        <section className="rounded-3xl bg-surface p-5">
          <p className="text-sm text-muted">Your bands</p>
          <p className="mt-1 text-lg font-medium">{viewer.bands.join(" · ") || home?.name || "Your church"}</p>
          <p className="mt-2 text-sm text-muted">You can send a general expense, or use a fund you were added to. Someone checks it, then the treasurer.</p>
        </section>
      ) : null}

      <div className="grid grid-cols-2 gap-3">
        {viewer.role === "member" || viewer.role === "fund_approver" ? (
          <Button className="col-span-2" onClick={() => go({ name: "entry", kind: "expense" })}>
            Submit an expense
          </Button>
        ) : null}
        {viewer.role === "treasurer" ? (
          <>
            <Button onClick={() => go({ name: "approvals" })}>Treasurer queue</Button>
            <Button variant="ghost" onClick={() => go({ name: "report" })}>
              Weekly report
            </Button>
            <Button variant="ghost" onClick={() => go({ name: "fund", id: "new" })}>
              Add fund
            </Button>
            <Button variant="ghost" onClick={() => go({ name: "church" })}>
              Add church
            </Button>
            <Button variant="ghost" className="col-span-2" onClick={() => go({ name: "tree" })}>
              Org tree
            </Button>
          </>
        ) : null}
        {viewer.role === "church_leader" ? (
          <Button className="col-span-2" onClick={() => go({ name: "fund", id: "new" })}>
            Add fund
          </Button>
        ) : null}
        {viewer.role === "admin" ? (
          <>
            <Button onClick={() => go({ name: "people" })}>People and roles</Button>
            <Button variant="ghost" onClick={() => go({ name: "programs" })}>
              Funds
            </Button>
          </>
        ) : null}
        {books ? (
          <Button variant="ghost" className="col-span-2" onClick={() => go({ name: "entry", kind: "income" })}>
            Record a gift
          </Button>
        ) : null}
      </div>

      {queue.actionable.length > 0 ? (
        <button
          type="button"
          onClick={() => go({ name: "approvals" })}
          className="flex items-center justify-between rounded-3xl border border-line bg-surface px-5 py-4 text-left"
        >
          <span>
            <span className="block font-medium">Waiting on you</span>
            <span className="text-sm text-muted">Open the approval step</span>
          </span>
          <span className="font-display text-3xl tabular-nums">{queue.actionable.length}</span>
        </button>
      ) : null}

      {mineOpen.length > 0 ? (
        <section className="flex flex-col gap-2">
          <h2 className="text-sm font-medium text-muted">Your open expenses</h2>
          {mineOpen.map((entry) => (
            <EntryRow key={entry.id} entry={entry} />
          ))}
        </section>
      ) : null}

      <section className="flex flex-col gap-3">
        <div className="flex items-baseline justify-between">
          <h2 className="text-sm font-medium text-muted">{books ? "Funds" : "Funds you can use"}</h2>
          <button type="button" onClick={() => go({ name: "programs" })} className="text-sm text-fg">
            All
          </button>
        </div>
        {mine.length === 0 ? (
          <p className="rounded-3xl border border-line px-4 py-6 text-sm text-muted">
            No funds yet. A general reimbursements fund opens with the church, so everyday expenses do not need an event.
          </p>
        ) : (
          mine.slice(0, 4).map((program) => <ProgramCard key={program.id} programId={program.id} showChurch={manyChurches} />)
        )}
      </section>

      {viewer.role === "treasurer" || viewer.role === "admin" ? (
        <ComingLater
          title="Payouts — Coming later"
          body="Reimbursement, Interac e-Transfer, cheque printing, and a member wallet are not in this demo. Approved claims read “Approved — paid outside the app.”"
        />
      ) : null}

      <section className="flex flex-col gap-2 pb-4">
        <div className="flex items-baseline justify-between">
          <h2 className="text-sm font-medium text-muted">Recent</h2>
          <button type="button" onClick={() => go({ name: "activity" })} className="text-sm text-fg">
            Activity
          </button>
        </div>
        {recent.map((entry) => (
          <EntryRow key={entry.id} entry={entry} />
        ))}
      </section>
    </div>
  );
}

function ProgramCard({ programId, showChurch = false }: { programId: string; showChurch?: boolean }) {
  const program = useLedger((s) => s.programs.find((item) => item.id === programId));
  const entries = useLedger((s) => s.entries);
  const units = useLedger((s) => s.units);
  const go = useLedger((s) => s.go);
  if (!program) return null;
  const spent = committedOn(entries, program.id);
  const church = units.find((unit) => unit.id === program.unitId)?.name;
  return (
    <button
      type="button"
      onClick={() => go({ name: "program", id: program.id })}
      className="flex flex-col gap-3 rounded-3xl bg-surface p-4 text-left"
    >
      <div className="min-w-0">
        <p className="truncate font-medium">{program.name}</p>
        <p className="text-sm text-muted">
          {program.band}
          {showChurch && church ? ` · ${church}` : ""}
          {program.closed ? " · Closed" : ""}
        </p>
      </div>
      <Progress spent={spent} budget={program.budget} />
      <BudgetLine spent={spent} budget={program.budget} />
    </button>
  );
}

function EntryRow({ entry }: { entry: Entry }) {
  const go = useLedger((s) => s.go);
  const people = useLedger((s) => s.people);
  const programs = useLedger((s) => s.programs);
  const quiet = entry.status === "pending" || entry.status === "changes";
  return (
    <button
      type="button"
      onClick={() => go({ name: "request", id: entry.id })}
      className="flex items-center justify-between gap-3 rounded-2xl px-1 py-2 text-left"
    >
      <span className="min-w-0">
        <span className="block truncate font-medium">{entry.openingBalance ? "Opening balance" : entry.note || entry.category}</span>
        <span className="block truncate text-sm text-muted">
          {prettyDate(entry.date)} · {programName(programs, entry.programId)} · {entryPerson(people, entry)}
        </span>
      </span>
      <span className="shrink-0 text-right">
        <span className={`block tabular-nums ${entry.kind === "income" ? "text-good" : "text-fg"} ${quiet ? "opacity-70" : ""}`}>
          {signedMoney(entry.kind, entry.amount)}
        </span>
        {entry.taxDeductible ? <span className="block text-sm text-good">Tax-deductible</span> : null}
        {entry.needsSecondApprover ? (
          <span className="block text-sm text-warn">Needs a second approver</span>
        ) : entry.kind === "expense" && entry.status !== "posted" ? (
          <StatusLabel status={entry.status} compact />
        ) : null}
      </span>
    </button>
  );
}

export function ProgramsScreen({ tab = false }: { tab?: boolean }) {
  const viewer = useViewer();
  const programs = useLedger((s) => s.programs);
  const units = useLedger((s) => s.units);
  const go = useLedger((s) => s.go);
  const [band, setBand] = useState<string>("All");
  const [church, setChurch] = useState("all");
  const home = units.find((unit) => unit.id === viewer.unitId);
  const manyChurches = churchesInScope(viewer, units).length > 1;
  const list = visiblePrograms(viewer, programs, units).filter((program) => {
    if (church !== "all" && program.unitId !== church) return false;
    return band === "All" || program.band === band;
  });

  return (
    <div>
      {tab ? (
        <header className="px-4 pt-6">
          <p className="text-sm text-muted">{home?.name ?? ORG}</p>
          <h1 className="text-lg font-medium">Funds</h1>
        </header>
      ) : (
        <BackHeader title="Funds" hint={manyChurches ? "Your level and the churches under it" : (home?.name ?? viewer.bands.join(", "))} />
      )}
      <ChurchChips value={church} onChange={setChurch} />
      <div className="flex gap-2 overflow-x-auto px-4 py-3">
        {["All", ...BANDS].map((item) => (
          <Chip key={item} selected={band === item} onClick={() => setBand(item)}>
            {item}
          </Chip>
        ))}
      </div>
      <div className="flex flex-col gap-3 px-4">
        {list.map((program) => (
          <ProgramCard key={program.id} programId={program.id} showChurch={manyChurches} />
        ))}
        {list.length === 0 ? (
          <p className="rounded-3xl border border-line px-4 py-6 text-sm text-muted">
            No funds in this view. Add a fund to open an expense link, or clear the church filter.
          </p>
        ) : null}
      </div>
      {canAddFund(viewer) ? (
        <div className="flex flex-col gap-3 px-4 pt-6 pb-4">
          <Button className="w-full" onClick={() => go({ name: "fund", id: "new" })}>
            Add fund
          </Button>
          {viewer.role === "treasurer" || viewer.role === "admin" ? (
            <Button variant="ghost" className="w-full" onClick={() => go({ name: "church" })}>
              Add church
            </Button>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}

export function ProgramScreen({ id }: { id: string }) {
  const program = useLedger((s) => s.programs.find((item) => item.id === id));
  const entries = useLedger((s) => s.entries);
  const people = useLedger((s) => s.people);
  const units = useLedger((s) => s.units);
  const go = useLedger((s) => s.go);
  const updateProgram = useLedger((s) => s.updateProgram);
  const viewer = useViewer();
  if (!program || !canSeeProgram(viewer, program, units)) {
    return (
      <div>
        <BackHeader title="Fund" />
        <p className="px-4 py-8 text-sm text-muted">This fund is not in your church.</p>
      </div>
    );
  }
  const church = units.find((unit) => unit.id === program.unitId)?.name;
  const manages = canManageFund(viewer, program, units);
  const approved = committedOn(entries, program.id);
  const gifts = giftsOn(entries, program.id);
  const deductible = deductibleOn(entries, program.id);
  const waiting = pendingOn(entries, program.id);
  const rows = entries.filter((entry) => entry.programId === program.id);
  const steps = approvalChain(program);

  return (
    <div>
      <BackHeader title={program.name} hint={[church, program.band, program.closed ? "Closed" : ""].filter(Boolean).join(" · ")} />
      <div className="flex flex-col gap-4 px-4 pt-3 pb-4">
        <section className="rounded-3xl bg-surface p-5">
          {program.purpose ? <p className="mb-3 text-sm text-muted">{program.purpose}</p> : null}
          <p className="text-sm text-muted">Budget still open</p>
          <p className="font-display text-4xl tracking-tight tabular-nums">{money(program.budget - approved)}</p>
          <div className="mt-4">
            <Progress spent={approved} budget={program.budget} />
          </div>
          <p className="mt-3 text-sm text-muted">
            {money(approved)} approved of {money(program.budget)}. Gifts tagged here: {money(gifts)}.
            {openingOn(entries, program.id) > 0 ? ` Opening balance: ${money(openingOn(entries, program.id))}.` : ""}
            {deductible > 0 ? ` Tax-deductible: ${money(deductible)}.` : ""} Payment of claims happens outside the app.
          </p>
          {waiting > 0 ? <p className="mt-1 text-sm text-warn">{money(waiting)} is still in review.</p> : null}
        </section>

        <section className="flex flex-col gap-2">
          <h2 className="text-sm font-medium text-muted">Approval chain</h2>
          <ol className="flex flex-col gap-2">
            {steps.map((step, index) => (
              <li key={step.label} className="rounded-2xl bg-surface px-4 py-3">
                <p className="text-sm text-muted">
                  Step {index + 1} · {step.label}
                </p>
                <p className="mt-1 text-sm">
                  {step.kind === "treasurer"
                    ? "Treasurer role · final sign-off"
                    : `${personName(people, step.slot?.approverId ?? "")}${step.slot?.backupId ? ` · backup ${personName(people, step.slot.backupId)}` : ""}`}
                </p>
              </li>
            ))}
          </ol>
        </section>

        {manages ? <OpeningForm programId={program.id} /> : null}
        {manages ? (
          <Button variant="ghost" onClick={() => go({ name: "fund", id: program.id })}>
            Edit fund
          </Button>
        ) : null}
        {manages ? (
          <Button variant="ghost" onClick={() => updateProgram(program.id, { closed: !program.closed })}>
            {program.closed ? "Reopen fund" : "Close fund"}
          </Button>
        ) : null}
        {manages ? <ShareLinks programId={program.id} closed={program.closed} /> : null}
        {program.closed ? (
          <p className="text-sm text-muted">This fund is closed. The expense link is off.</p>
        ) : (
          <Button onClick={() => go({ name: "entry", kind: "expense", programId: program.id })}>Submit a claim</Button>
        )}
        {seesAllFunds(viewer) ? (
          <Button variant="ghost" onClick={() => go({ name: "entry", kind: "income", programId: program.id })}>
            Record a gift
          </Button>
        ) : null}
        <section className="flex flex-col">
          {rows.map((entry) => (
            <EntryRow key={entry.id} entry={entry} />
          ))}
          {rows.length === 0 ? <p className="py-6 text-sm text-muted">No movement on this fund yet.</p> : null}
        </section>
      </div>
    </div>
  );
}

function ShareLinks({ programId, closed }: { programId: string; closed: boolean }) {
  return (
    <section className="flex flex-col gap-3">
      <h2 className="text-sm font-medium text-muted">Share this fund</h2>
      <ShareRow
        title="Donate link"
        body="A gift is recorded in the giver’s name and marked tax-deductible. Official CRA receipts are not issued here."
        href={fundUrl("give", programId)}
      />
      <ShareRow
        title="Expense link"
        body={
          closed
            ? "This fund is closed. The link no longer accepts a claim."
            : "This link is for this fund only, and it stays open until the fund is closed. Tresurely does not send the money."
        }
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

export function EntryScreen({ kind, programId, entryId }: { kind: Kind; programId?: string; entryId?: string }) {
  const viewer = useViewer();
  const programs = useLedger((s) => s.programs);
  const units = useLedger((s) => s.units);
  const existing = useLedger((s) => s.entries.find((entry) => entry.id === entryId));
  const postEntry = useLedger((s) => s.postEntry);
  const submitRequest = useLedger((s) => s.submitRequest);
  const resubmit = useLedger((s) => s.resubmit);
  const books = seesAllFunds(viewer);
  const income = kind === "income" && books && !entryId;
  const allowed = visiblePrograms(viewer, programs, units).filter((program) => income || !program.closed);
  const general = allowed.find((program) => program.band === "General" && program.unitId === viewer.unitId) ?? allowed.find((program) => program.band === "General");
  const categories = income ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;

  const [amount, setAmount] = useState(existing?.amount ?? 0);
  const [category, setCategory] = useState(existing?.category ?? categories[0]);
  const [chosen, setChosen] = useState<string | null>(
    existing?.programId ?? programId ?? (income ? allowed[0]?.id ?? null : general?.id ?? allowed[0]?.id ?? null),
  );
  const [note, setNote] = useState(existing?.note ?? "");
  const [date, setDate] = useState(existing?.date ?? todayISO());
  const [receiptName, setReceiptName] = useState(existing?.receiptName ?? "");
  const [receiptDataUrl, setReceiptDataUrl] = useState(existing?.receiptDataUrl ?? "");
  const [receiptError, setReceiptError] = useState("");

  const title = entryId ? "Update expense" : income ? "Record a gift" : "Submit an expense";

  function save() {
    if (amount <= 0 || !note.trim() || !date) return;
    if (!income && !chosen && !general) {
      submitRequest({
        kind: "expense",
        amount,
        programId: null,
        category,
        note: note.trim(),
        date,
        receiptName,
        receiptDataUrl,
      });
      return;
    }
    if (!income && !chosen) return;
    if (income) {
      const draft: Draft = { kind: "income", amount, programId: chosen, category, note: note.trim(), date };
      postEntry(draft);
      return;
    }
    const draft: ClaimDraft = {
      kind: "expense",
      amount,
      programId: chosen,
      category,
      note: note.trim(),
      date,
      receiptName,
      receiptDataUrl,
    };
    if (entryId) resubmit(entryId, draft);
    else submitRequest(draft);
  }

  return (
    <div>
      <BackHeader
        title={title}
        hint={
          income
            ? "Saved in the church books. This is not an official tax receipt."
            : "Pick a fund and a category. You do not need to create an event first."
        }
      />
      <div className="flex flex-col gap-4 px-4 pt-2 pb-6">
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
        <Field label={income ? "Fund, if this gift belongs to one" : "Fund"}>
          <div className="flex flex-col gap-2">
            {income ? (
              <button
                type="button"
                onClick={() => setChosen(null)}
                className={`h-12 rounded-xl px-4 text-left text-sm ${chosen === null ? "bg-accent text-accent-fg" : "border border-line bg-surface-2"}`}
              >
                General church money
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setChosen(general?.id ?? null)}
                className={`h-12 rounded-xl px-4 text-left text-sm ${chosen === (general?.id ?? null) || (!chosen && !general) ? "bg-accent text-accent-fg" : "border border-line bg-surface-2"}`}
              >
                General expense
                <span className={chosen === (general?.id ?? null) ? "text-accent-fg/70" : "text-muted"}> · no event needed</span>
              </button>
            )}
            {allowed
              .filter((program) => income || program.id !== general?.id)
              .map((program) => (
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
        <Field label="Description">
          <TextInput value={note} onChange={(event) => setNote(event.target.value)} placeholder="Van rental for youth night" />
        </Field>
        <Field label="Date">
          <TextInput type="date" value={date} onChange={(event) => setDate(event.target.value)} />
        </Field>
        {income ? null : (
          <Field label="Receipt">
            <input
              type="file"
              accept="image/*"
              className="block w-full text-sm text-muted file:mr-3 file:h-12 file:rounded-xl file:border-0 file:bg-surface-2 file:px-4 file:text-fg"
              onChange={(event) => {
                const file = event.target.files?.[0];
                if (!file) return;
                setReceiptError("");
                void readReceipt(file)
                  .then((receipt) => {
                    setReceiptName(receipt.name);
                    setReceiptDataUrl(receipt.dataUrl);
                    if (!receipt.dataUrl) setReceiptError("Stored the file name. The image was too large or not a photo.");
                  })
                  .catch(() => setReceiptError("That file could not be read."));
              }}
            />
            {receiptName ? <span className="text-sm text-muted">{receiptName}</span> : null}
            {receiptError ? <span className="text-sm text-warn">{receiptError}</span> : null}
            {receiptDataUrl ? (
              <img src={receiptDataUrl} alt="Receipt preview" className="mt-2 max-h-40 rounded-xl border border-line object-contain" />
            ) : null}
          </Field>
        )}
        <Button onClick={save} disabled={amount <= 0 || !note.trim() || !date || (!income && !chosen && !general && allowed.length > 0)}>
          {entryId ? "Send update" : income ? "Save gift" : "Send for approval"}
        </Button>
      </div>
    </div>
  );
}

export function ApprovalsScreen({ tab = false }: { tab?: boolean }) {
  const entries = useLedger((s) => s.entries);
  const programs = useLedger((s) => s.programs);
  const units = useLedger((s) => s.units);
  const people = useLedger((s) => s.people);
  const viewer = useViewer();
  const queue = queueFor(viewer, entries, programs, units, people);
  const treasurer = viewer.role === "treasurer";
  return (
    <div>
      {tab ? (
        <header className="px-4 pt-6 pb-2">
          <p className="text-sm text-muted">{ORG}</p>
          <h1 className="text-lg font-medium">{treasurer ? "Treasurer queue" : "Your step"}</h1>
          <p className="text-sm text-muted">
            {treasurer ? "Final approval. Payment stays outside the app." : "You can sign a step only when you are not the claimant."}
          </p>
        </header>
      ) : (
        <BackHeader
          title={treasurer ? "Treasurer queue" : "Your step"}
          hint={treasurer ? "Final approval" : "Approver or backup"}
        />
      )}
      <div className="flex flex-col px-4 pt-2">
        {queue.actionable.length === 0 && queue.blocked.length === 0 ? (
          <p className="rounded-3xl border border-line px-4 py-6 text-sm text-muted">
            Nothing is waiting on you. Claims show up here after someone submits an expense to a fund you can see.
          </p>
        ) : null}
        {queue.actionable.map((entry) => (
          <EntryRow key={entry.id} entry={entry} />
        ))}
        {queue.blocked.length > 0 ? (
          <section className="mt-4">
            <h2 className="text-sm font-medium text-muted">Your own claims on this step</h2>
            <p className="mt-1 mb-2 text-sm text-muted">You cannot approve, send back, or reject your own claim.</p>
            {queue.blocked.map((entry) => (
              <EntryRow key={entry.id} entry={entry} />
            ))}
          </section>
        ) : null}
      </div>
    </div>
  );
}

export function RequestScreen({ id }: { id: string }) {
  const entry = useLedger((s) => s.entries.find((item) => item.id === id));
  const people = useLedger((s) => s.people);
  const programs = useLedger((s) => s.programs);
  const units = useLedger((s) => s.units);
  const viewer = useViewer();
  const approveStep = useLedger((s) => s.approveStep);
  const sendBack = useLedger((s) => s.sendBack);
  const decline = useLedger((s) => s.decline);
  const markPaid = useLedger((s) => s.markPaid);
  const go = useLedger((s) => s.go);
  const [comment, setComment] = useState("");
  const [paidDate, setPaidDate] = useState(todayISO());
  const [paidMethod, setPaidMethod] = useState("");

  if (!entry || !canSeeEntry(viewer, entry, programs, units)) {
    return (
      <div>
        <BackHeader title="Claim" />
        <p className="px-4 py-8 text-sm text-muted">That claim is not in your books.</p>
      </div>
    );
  }

  const program: Program | undefined = programs.find((item) => item.id === entry.programId);
  const steps = program && entry.kind === "expense" ? approvalChain(program) : [];
  const step = steps[entry.stepIndex];
  const gate = program && entry.kind === "expense" ? canDecide(viewer, entry, program, units) : { ok: false as const, reason: "" };
  const onStep = program ? isOnStep(viewer, entry, program, units) : false;
  const mine = entry.personId === viewer.id;

  return (
    <div>
      <BackHeader title={entry.note || entry.category} hint={programName(programs, entry.programId)} />
      <div className="flex flex-col gap-4 px-4 pt-3 pb-6">
        <section className="rounded-3xl bg-surface p-5">
          <p className={`font-display text-5xl tracking-tight tabular-nums ${entry.kind === "income" ? "text-good" : ""}`}>
            {signedMoney(entry.kind, entry.amount)}
          </p>
          <p className="mt-3 text-sm text-muted">
            {entry.category} · {prettyDate(entry.date, true)} · {entryPerson(people, entry)}
          </p>
          <div className="mt-3">
            {entry.needsSecondApprover ? (
              <span className="text-sm font-medium text-warn">Needs a second approver</span>
            ) : (
              <StatusLabel status={entry.status} />
            )}
          </div>
          {entry.escalatedToId ? (
            <p className="mt-2 text-sm text-muted">Escalated to {personName(people, entry.escalatedToId)}. The person who submitted it cannot sign.</p>
          ) : null}
          {entry.status === "approved" ? (
            <p className="mt-2 text-sm text-good">Approved — paid outside the app.</p>
          ) : null}
          {entry.taxDeductible ? (
            <p className="mt-3 text-sm text-good">Marked tax-deductible for {entry.externalName}. Not an official CRA receipt.</p>
          ) : null}
          {entry.reviewNote ? <p className="mt-3 text-sm text-warn">{entry.reviewNote}</p> : null}
          {entry.paidNote ? (
            <p className="mt-3 text-sm text-muted">
              Marked as paid {prettyDate(entry.paidNote.date, true)} · {entry.paidNote.method} · {personName(people, entry.paidNote.byId)}
            </p>
          ) : null}
          {entry.receiptName ? <p className="mt-3 text-sm text-muted">Receipt: {entry.receiptName}</p> : null}
          {entry.receiptDataUrl ? (
            <img src={entry.receiptDataUrl} alt="Receipt" className="mt-3 max-h-48 rounded-xl border border-line object-contain" />
          ) : null}
        </section>

        {steps.length > 0 ? (
          <ol className="flex flex-col gap-2">
            {steps.map((item, index) => {
              const passed = entry.status === "approved" || index < entry.stepIndex;
              const current = entry.status === "pending" && index === entry.stepIndex;
              return (
                <li key={item.label} className={`rounded-2xl px-4 py-3 ${current ? "bg-surface" : "bg-surface/60"}`}>
                  <p className="text-sm text-muted">
                    Step {index + 1}
                    {current ? " · now" : passed ? " · done" : ""}
                  </p>
                  <p className="text-sm">
                    {item.label}
                    {item.slot
                      ? ` · ${personName(people, item.slot.approverId)}${item.slot.backupId ? ` or ${personName(people, item.slot.backupId)}` : ""}`
                      : " · final sign-off"}
                  </p>
                </li>
              );
            })}
          </ol>
        ) : null}

        {entry.timeline.length > 0 ? (
          <section className="flex flex-col gap-3">
            <h2 className="text-sm font-medium text-muted">Timeline</h2>
            {entry.timeline.map((item) => (
              <div key={item.id}>
                <p className="text-sm font-medium">
                  {item.step && item.step !== actionLabel(item.action)
                    ? `${actionLabel(item.action)} · ${item.step}`
                    : actionLabel(item.action)}
                </p>
                <p className="text-sm text-muted">
                  {personName(people, item.actorId)} · {prettyWhen(item.at)}
                </p>
                {item.comment ? <p className="text-sm">{item.comment}</p> : null}
              </div>
            ))}
          </section>
        ) : null}

        {entry.needsSecondApprover ? (
          <section className="rounded-3xl border border-line px-4 py-4">
            <h2 className="font-medium">Needs a second approver</h2>
            <p className="mt-2 text-sm text-muted">
              You cannot approve your own claim, and there is no treasurer one level up. Invite a treasurer or an admin. This claim stays unapproved.
            </p>
            <Button className="mt-4" variant="ghost" onClick={() => go({ name: "invite" })}>
              Invite someone
            </Button>
          </section>
        ) : null}

        {gate.ok ? (
          <div className="flex flex-col gap-3">
            <Field label={step ? `Comment for ${step.label}` : "Comment"}>
              <TextInput value={comment} onChange={(event) => setComment(event.target.value)} placeholder="Receipt matches the invoice" />
            </Field>
            <Button onClick={() => approveStep(entry.id, comment)}>Approve</Button>
            <Button variant="ghost" disabled={!comment.trim()} onClick={() => sendBack(entry.id, comment.trim())}>
              Reject and send back
            </Button>
            <Button variant="danger" disabled={!comment.trim()} onClick={() => decline(entry.id, comment.trim())}>
              Decline claim
            </Button>
            <p className="text-sm text-muted">Reject sends the claim back to the member with your reason. Decline closes it.</p>
          </div>
        ) : null}

        {entry.status === "pending" && onStep && !gate.ok ? <p className="text-sm text-warn">{gate.reason}</p> : null}

        {entry.status === "pending" && !onStep && !entry.needsSecondApprover ? (
          <p className="text-sm text-muted">
            {entry.escalatedToId
              ? `Waiting on ${personName(people, entry.escalatedToId)}.`
              : `Waiting on ${step?.label ?? "the next approver"}.${step?.slot ? ` ${personName(people, step.slot.approverId)}${step.slot.backupId ? ` or ${personName(people, step.slot.backupId)}` : ""}.` : " The treasurer signs last."}`}
          </p>
        ) : null}

        {mine && entry.status === "changes" ? (
          <Button onClick={() => go({ name: "entry", kind: "expense", entryId: entry.id, programId: entry.programId ?? undefined })}>
            Update and resubmit
          </Button>
        ) : null}

        {entry.status === "approved" && program && treasurerCovers(viewer, program, units) && !entry.paidNote && viewer.id !== entry.personId ? (
          <form
            className="flex flex-col gap-3"
            onSubmit={(submit) => {
              submit.preventDefault();
              if (!paidMethod.trim()) return;
              markPaid(entry.id, paidDate, paidMethod);
            }}
          >
            <h2 className="text-sm font-medium text-muted">Marked as paid</h2>
            <Field label="Date paid">
              <TextInput type="date" value={paidDate} onChange={(event) => setPaidDate(event.target.value)} />
            </Field>
            <Field label="Method, in your own words">
              <TextInput
                value={paidMethod}
                onChange={(event) => setPaidMethod(event.target.value)}
                placeholder="Parish cheque 2148, outside the app"
              />
            </Field>
            <Button type="submit" disabled={!paidMethod.trim() || !paidDate}>
              Mark as paid
            </Button>
          </form>
        ) : null}

        {entry.kind === "expense" && (entry.status === "approved" || entry.status === "posted") ? (
          <ComingLater
            title="Payouts — Coming later"
            body="The in-app disbursement, Interac e-Transfer, and cheque printing stay off. Use Mark as paid when the parish has paid the member outside Tresurely."
          >
            <Button variant="ghost" className="mt-3 w-full" disabled>
              Disburse from the fund
            </Button>
          </ComingLater>
        ) : null}
      </div>
    </div>
  );
}

function actionLabel(action: TimelineAction): string {
  if (action === "submitted") return "Submitted";
  if (action === "approved") return "Approved";
  if (action === "returned") return "Sent back";
  if (action === "rejected") return "Rejected";
  if (action === "resubmitted") return "Resubmitted";
  if (action === "escalated") return "Escalated";
  return "Marked as paid";
}

export function ActivityScreen({ tab = false }: { tab?: boolean }) {
  const viewer = useViewer();
  const entries = useLedger((s) => s.entries);
  const programs = useLedger((s) => s.programs);
  const units = useLedger((s) => s.units);
  const [filter, setFilter] = useState<"all" | "approved" | "waiting">("all");
  const wide = seesAllFunds(viewer) || viewer.role === "fund_coordinator";
  const visible = visibleEntries(viewer, entries, programs, units);

  const rows = useMemo(() => {
    return visible.filter((entry) => {
      if (!wide && entry.personId !== viewer.id) return false;
      if (filter === "approved") return entry.status === "approved" || entry.status === "posted";
      if (filter === "waiting") return entry.status === "pending" || entry.status === "changes";
      return true;
    });
  }, [visible, filter, viewer.id, wide]);

  return (
    <div>
      {tab ? (
        <header className="px-4 pt-6">
          <p className="text-sm text-muted">{ORG}</p>
          <h1 className="text-lg font-medium">{wide ? "Activity" : "My claims"}</h1>
        </header>
      ) : (
        <BackHeader title={wide ? "Activity" : "My claims"} />
      )}
      <div className="flex gap-2 px-4 py-3">
        {(
          [
            ["all", "All"],
            ["approved", "Approved"],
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
          <EntryRow key={entry.id} entry={entry} />
        ))}
        {rows.length === 0 ? (
          <p className="rounded-3xl border border-line px-4 py-6 text-sm text-muted">
            No transactions yet. Record a gift or submit an expense and it will show up here.
          </p>
        ) : null}
      </div>
    </div>
  );
}

export function ClaimsScreen() {
  return <ActivityScreen tab />;
}

export function PeopleScreen() {
  const viewer = useViewer();
  const people = useLedger((s) => s.people);
  const units = useLedger((s) => s.units);
  const go = useLedger((s) => s.go);
  const list = visiblePeople(viewer, people, units);
  if (viewer.role !== "admin") {
    return (
      <div>
        <BackHeader title="People" />
        <p className="px-4 py-6 text-sm text-muted">An admin manages people and roles. You can switch person from More.</p>
      </div>
    );
  }
  return (
    <div className="px-4 pt-6 pb-6">
      <p className="text-sm text-muted">{ORG}</p>
      <h1 className="text-lg font-medium">People and roles</h1>
      <p className="mt-1 mb-4 text-sm text-muted">Roles decide which screens someone sees. Fund approvers are also named on each fund.</p>
      <div className="flex flex-col gap-3">
        {list.map((person) => (
          <PersonCard key={`${person.id}-${person.role}-${person.bands.join("-")}`} personId={person.id} />
        ))}
        <Button variant="ghost" onClick={() => go({ name: "invite" })}>
          Add a person
        </Button>
      </div>
    </div>
  );
}

function PersonCard({ personId }: { personId: string }) {
  const person = useLedger((s) => s.people.find((item) => item.id === personId));
  const units = useLedger((s) => s.units);
  const updatePerson = useLedger((s) => s.updatePerson);
  const [open, setOpen] = useState(false);
  const [role, setRole] = useState<Role>(person?.role ?? "member");
  const [bands, setBands] = useState<string[]>(person?.bands ?? []);
  if (!person) return null;

  function toggle(band: string) {
    setBands((current) => (current.includes(band) ? current.filter((item) => item !== band) : [...current, band]));
  }

  return (
    <div className="rounded-3xl bg-surface p-4">
      <button type="button" onClick={() => setOpen((value) => !value)} className="flex w-full items-center justify-between text-left">
        <span>
          <span className="block font-medium">{person.name}</span>
          <span className="text-sm text-muted">
            {roleLabel(person.role)} · {units.find((unit) => unit.id === person.unitId)?.name}
            {person.bands.length > 0 ? ` · ${person.bands.join(" · ")}` : ""}
          </span>
        </span>
        <span className="text-sm text-muted">{open ? "Close" : "Edit"}</span>
      </button>
      {open ? (
        <div className="mt-4 flex flex-col gap-3">
          <div className="flex flex-wrap gap-2">
            {ROLES.map((item) => (
              <Chip key={item} selected={role === item} onClick={() => setRole(item)}>
                {roleLabel(item)}
              </Chip>
            ))}
          </div>
          <div className="flex flex-wrap gap-2">
            {BANDS.map((band) => (
              <Chip key={band} selected={bands.includes(band)} onClick={() => toggle(band)}>
                {band}
              </Chip>
            ))}
          </div>
          <Button
            onClick={() => {
              updatePerson(person.id, { role, bands });
              setOpen(false);
            }}
          >
            Save
          </Button>
        </div>
      ) : null}
    </div>
  );
}

function OpeningForm({ programId }: { programId: string }) {
  const existing = useLedger((s) => s.entries.find((entry) => entry.openingBalance && entry.programId === programId));
  const setOpeningBalance = useLedger((s) => s.setOpeningBalance);
  const [amount, setAmount] = useState(existing ? String(existing.amount / 100) : "");
  const [date, setDate] = useState(existing?.date ?? todayISO());
  const cents = Math.round(Number(amount) * 100);
  const ready = amount.trim() !== "" && Number.isFinite(cents) && cents >= 0 && Boolean(date);
  return (
    <form
      className="flex flex-col gap-3 rounded-3xl bg-surface p-4"
      onSubmit={(event) => {
        event.preventDefault();
        if (!ready) return;
        setOpeningBalance(programId, cents, date);
      }}
    >
      <div>
        <p className="font-medium">Opening balance</p>
        <p className="text-sm text-muted">What is already in this fund, as of a date. Not a gift.</p>
      </div>
      <Field label="Amount in dollars">
        <TextInput inputMode="decimal" value={amount} onChange={(event) => setAmount(event.target.value)} placeholder="1200" />
      </Field>
      <Field label="As of">
        <TextInput type="date" value={date} onChange={(event) => setDate(event.target.value)} />
      </Field>
      <Button type="submit" disabled={!ready}>
        {existing ? "Update opening balance" : "Record opening balance"}
      </Button>
    </form>
  );
}

function pendingForViewer(viewerUnitId: string, units: Unit[], requests: JoinRequest[]) {
  return requests.filter((request) => request.status === "pending" && isInSubtree(units, viewerUnitId, request.unitId));
}

function JoinRequestBadge() {
  const viewer = useViewer();
  const units = useLedger((s) => s.units);
  const requests = useLedger((s) => s.joinRequests);
  const go = useLedger((s) => s.go);
  if (viewer.role !== "treasurer" && viewer.role !== "church_leader" && viewer.role !== "admin") return null;
  const pending = pendingForViewer(viewer.unitId, units, requests);
  if (pending.length === 0) return null;
  return (
    <button type="button" onClick={() => go({ name: "requests" })} className="rounded-3xl bg-accent px-5 py-4 text-left text-accent-fg">
      <span className="block text-sm">Join requests</span>
      <span className="font-display text-4xl leading-none tracking-tight">{pending.length}</span>
      <span className="mt-2 block text-sm">Someone asked to join with a church ID. Approve a role, or decline.</span>
    </button>
  );
}

export function JoinRequestsScreen() {
  const viewer = useViewer();
  const units = useLedger((s) => s.units);
  const programs = useLedger((s) => s.programs);
  const requests = useLedger((s) => s.joinRequests);
  const decide = useLedger((s) => s.decideJoinRequest);
  const pending = pendingForViewer(viewer.unitId, units, requests);
  const [role, setRole] = useState<Role>("member");
  const [fundId, setFundId] = useState(programs[0]?.id ?? "");
  const needsFund = role === "member" || role === "fund_coordinator";
  return (
    <div className="px-4 pt-6 pb-8">
      <BackHeader title="Join requests" hint="A church ID never opens the books by itself." />
      {pending.length === 0 ? <p className="text-sm text-muted">No one is waiting.</p> : null}
      <ul className="flex flex-col gap-4">
        {pending.map((request) => (
          <li key={request.id} className="rounded-3xl bg-surface p-5">
            <p className="font-medium">{request.name}</p>
            <p className="text-sm text-muted">
              {request.email} · {request.code}
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {(
                [
                  ["member", "Member"],
                  ["fund_coordinator", "Coordinator"],
                  ["church_leader", "Church leader"],
                  ["fund_approver", "Approver"],
                ] as const
              ).map(([value, label]) => (
                <Chip key={value} selected={role === value} onClick={() => setRole(value)}>
                  {label}
                </Chip>
              ))}
            </div>
            {needsFund ? (
              <Field label="Fund they can see">
                <select className="mt-2 h-12 w-full rounded-xl border border-line bg-surface-2 px-3" value={fundId} onChange={(event) => setFundId(event.target.value)}>
                  {programs.map((program) => (
                    <option key={program.id} value={program.id}>
                      {program.name}
                    </option>
                  ))}
                </select>
              </Field>
            ) : null}
            <div className="mt-4 flex flex-col gap-2">
              <Button
                disabled={needsFund && !fundId}
                onClick={() => decide(request.id, { status: "approved", role, fundId: needsFund ? fundId : null })}
              >
                Approve
              </Button>
              <Button variant="ghost" onClick={() => decide(request.id, { status: "declined" })}>
                Decline
              </Button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

function GettingStartedCard() {
  const dismissed = useLedger((s) => s.checklistDismissed);
  const dismiss = useLedger((s) => s.dismissChecklist);
  const booksKind = useLedger((s) => s.books);
  const units = useLedger((s) => s.units);
  const people = useLedger((s) => s.people);
  const programs = useLedger((s) => s.programs);
  const entries = useLedger((s) => s.entries);
  const go = useLedger((s) => s.go);
  const viewer = useViewer();
  if (booksKind !== "own" || dismissed) return null;
  if (viewer.role !== "treasurer" && viewer.role !== "admin" && viewer.role !== "church_leader") return null;
  const items = gettingStarted({ units, people, programs, entries });
  const finished = items.filter((item) => item.done).length;
  return (
    <section className="rounded-3xl bg-surface p-5">
      <div className="flex items-baseline justify-between gap-3">
        <h2 className="font-medium">Getting started</h2>
        <button type="button" className="text-sm text-muted" onClick={dismiss}>
          Dismiss
        </button>
      </div>
      <p className="mt-1 text-sm text-muted">
        {finished} of {items.length} done
      </p>
      <ul className="mt-3 flex flex-col gap-3">
        {items.map((item) => (
          <li key={item.id}>
            <button
              type="button"
              className="w-full text-left"
              onClick={() => {
                if (item.id === "fund") go({ name: "fund", id: "new" });
                if (item.id === "church") go({ name: "church" });
                if (item.id === "invite") go({ name: "invite" });
                if (item.id === "entry") go({ name: "entry", kind: "income" });
                if (item.id === "opening") {
                  const fund = programs[0];
                  if (fund) go({ name: "program", id: fund.id });
                  else go({ name: "fund", id: "new" });
                }
              }}
            >
              <span className={item.done ? "text-muted" : "font-medium"}>{item.done ? `Done · ${item.label}` : item.label}</span>
              <span className="block text-sm text-muted">{item.hint}</span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function InviteScreen() {
  const viewer = useViewer();
  const invite = useLedger((s) => s.invite);
  const inviteSomeone = useLedger((s) => s.inviteSomeone);
  const programs = useLedger((s) => s.programs);
  const [link, setLink] = useState("");
  const [name, setName] = useState("");
  const [role, setRole] = useState<Role>("member");
  const [bands, setBands] = useState<string[]>(["Youth"]);

  if (viewer.role === "treasurer" || viewer.role === "church_leader") {
    return (
      <InviteLinkForm
        programs={programs}
        onCreate={(input) => {
          const id = inviteSomeone(input);
          const code = useLedger.getState().units.find((unit) => unit.id === (input.unitId ?? useLedger.getState().viewerId))?.code;
          setLink(id && code ? joinUrl(code, id) : "");
        }}
        link={link}
      />
    );
  }

  if (viewer.role !== "admin") {
    return (
      <div>
        <BackHeader title="Add a person" />
        <p className="px-4 py-8 text-sm text-muted">Ask a treasurer to invite you. You only see funds you are added to.</p>
      </div>
    );
  }

  function toggle(band: string) {
    setBands((current) => (current.includes(band) ? current.filter((item) => item !== band) : [...current, band]));
  }

  return (
    <div>
      <BackHeader title="Add a person" hint="They appear on the demo sign-in list" />
      <form
        className="flex flex-col gap-4 px-4 pt-3 pb-6"
        onSubmit={(event) => {
          event.preventDefault();
          if (!name.trim() || bands.length === 0) return;
          invite(name, role, bands);
          setName("");
        }}
      >
        <Field label="Name">
          <TextInput value={name} onChange={(event) => setName(event.target.value)} placeholder="Leah Thomas" />
        </Field>
        <div className="flex flex-wrap gap-2">
          {ROLES.map((item) => (
            <Chip key={item} selected={role === item} onClick={() => setRole(item)}>
              {roleLabel(item)}
            </Chip>
          ))}
        </div>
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
        <Button type="submit" disabled={!name.trim() || bands.length === 0}>
          Add person
        </Button>
      </form>
    </div>
  );
}

function InviteLinkForm({
  programs,
  onCreate,
  link,
}: {
  programs: Program[];
  onCreate: (input: { name: string; email: string; role: Role; fundId?: string; unitId?: string }) => void;
  link: string;
}) {
  const units = useLedger((s) => s.units);
  const viewer = useViewer();
  const churches = units.filter((unit) => unit.kind === "church" && unit.code && isInSubtree(units, viewer.unitId, unit.id));
  const targets = churches.length > 0 ? churches : units.filter((unit) => unit.code && isInSubtree(units, viewer.unitId, unit.id));
  const [churchId, setChurchId] = useState(targets[0]?.id ?? viewer.unitId);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<Role>("church_leader");
  const [fundId, setFundId] = useState(programs[0]?.id ?? "");
  const ready = name.trim().length > 1 && (email.trim() === "" || emailOk(email));
  return (
    <div>
      <BackHeader title="Invite someone" hint="The link carries the church ID" />
      <form
        className="flex flex-col gap-4 px-4 pt-3 pb-6"
        onSubmit={(event) => {
          event.preventDefault();
          if (!ready) return;
          onCreate({
            name,
            email,
            role,
            unitId: churchId,
            fundId: role === "member" || role === "fund_coordinator" ? fundId : undefined,
          });
          setName("");
          setEmail("");
        }}
      >
        <Field label="Church">
          <select className="h-12 w-full rounded-xl border border-line bg-surface-2 px-3" value={churchId} onChange={(event) => setChurchId(event.target.value)}>
            {targets.map((unit) => (
              <option key={unit.id} value={unit.id}>
                {unit.name} · {unit.code}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Name">
          <TextInput value={name} onChange={(event) => setName(event.target.value)} placeholder="Imani Brooks" />
        </Field>
        <Field label="Email, if you have it">
          <TextInput value={email} onChange={(event) => setEmail(event.target.value)} placeholder="imani@parish.ca" inputMode="email" />
        </Field>
        <div className="flex flex-wrap gap-2">
          {(
            [
              ["church_leader", "Church leader"],
              ["fund_coordinator", "Coordinator"],
              ["member", "Member"],
            ] as const
          ).map(([value, label]) => (
            <Chip key={value} selected={role === value} onClick={() => setRole(value)}>
              {label}
            </Chip>
          ))}
        </div>
        {role !== "church_leader" && programs.length > 0 ? (
          <Field label="Fund they can see">
            <select
              className="h-12 w-full rounded-xl border border-line bg-surface-2 px-3"
              value={fundId}
              onChange={(event) => setFundId(event.target.value)}
            >
              {programs.map((program) => (
                <option key={program.id} value={program.id}>
                  {program.name}
                </option>
              ))}
            </select>
          </Field>
        ) : null}
        <Button type="submit" disabled={!ready}>
          Create invite link
        </Button>
        {link ? <p className="break-all text-sm text-muted">{link}</p> : null}
        {link ? (
          <Button type="button" variant="ghost" onClick={() => void navigator.clipboard?.writeText(link)}>
            Copy link
          </Button>
        ) : null}
        <p className="text-sm text-muted">Members only see the fund you attach. There is no email server, so copy the link.</p>
      </form>
    </div>
  );
}
