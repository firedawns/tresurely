import { useEffect, useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { EXPENSE_CATEGORIES, ORG } from "@/lib/ledger/seed";
import { money, pushDigit, todayISO } from "@/lib/ledger/money";
import { fundAcceptsClaims } from "@/lib/ledger/scope";
import { useLedger } from "@/lib/ledger/store";
import { Button, Chip, Field, Keypad, TextInput } from "./ui";

function useBooksReady() {
  const [ready, setReady] = useState(() => useLedger.persist.hasHydrated());
  useEffect(() => {
    if (useLedger.persist.hasHydrated()) {
      setReady(true);
      return;
    }
    const pending = useLedger.persist.rehydrate();
    if (pending && typeof (pending as Promise<void>).then === "function") {
      void (pending as Promise<void>).then(() => setReady(true));
      return;
    }
    setReady(true);
  }, []);
  return ready;
}

function Shell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-dvh bg-bg text-fg">
      <div className="mx-auto min-h-dvh w-full max-w-md px-4 pt-6 pb-10 md:border-x md:border-line">
        <Link to="/" className="text-sm text-muted">
          {ORG}
        </Link>
        {children}
      </div>
    </div>
  );
}

export function PublicGift({ programId }: { programId: string }) {
  const ready = useBooksReady();
  const program = useLedger((s) => s.programs.find((item) => item.id === programId));
  const recordGift = useLedger((s) => s.recordGift);
  const [amount, setAmount] = useState(0);
  const [name, setName] = useState("");
  const [note, setNote] = useState("");
  const [done, setDone] = useState(false);

  if (!ready) {
    return (
      <Shell>
        <p className="pt-8 text-sm text-muted">Opening the fund…</p>
      </Shell>
    );
  }

  if (!program) {
    return (
      <Shell>
        <h1 className="font-display mt-6 text-3xl tracking-tight">This link is closed</h1>
        <p className="mt-2 text-sm text-muted">The fund is no longer open for gifts.</p>
      </Shell>
    );
  }

  if (done) {
    return (
      <Shell>
        <h1 className="font-display mt-6 text-4xl tracking-tight">Gift recorded</h1>
        <p className="mt-3 text-lg">
          {money(amount)} to {program.name} is marked tax-deductible for {name.trim()}.
        </p>
        <p className="mt-2 text-sm text-muted">
          This is the parish record. An official CRA receipt is not issued here. That step is still coming later.
        </p>
        <Button
          className="mt-6 w-full"
          onClick={() => {
            setDone(false);
            setAmount(0);
            setNote("");
          }}
        >
          Give again
        </Button>
      </Shell>
    );
  }

  return (
    <Shell>
      <p className="mt-6 text-sm text-muted">{program.band}</p>
      <h1 className="font-display text-4xl leading-none tracking-tight">Give to {program.name}</h1>
      <p className="mt-3 text-sm text-muted">
        Your name is stored with the gift and marked tax-deductible in the parish books. This is not an official CRA receipt.
      </p>
      <div className="mt-6 flex flex-col gap-4">
        <div className="rounded-3xl bg-surface px-4 py-6 text-center">
          <p className="font-display text-5xl tracking-tight tabular-nums">{money(amount)}</p>
        </div>
        <Keypad onKey={(key) => setAmount((current) => pushDigit(current, key))} />
        <Field label="Your name">
          <TextInput value={name} onChange={(event) => setName(event.target.value)} placeholder="Jordan Lee" />
        </Field>
        <Field label="Note, if you want one">
          <TextInput value={note} onChange={(event) => setNote(event.target.value)} placeholder="Youth retreat weekend" />
        </Field>
        <Button
          disabled={amount <= 0 || !name.trim()}
          onClick={() => {
            recordGift(program.id, {
              amount,
              note: note.trim(),
              date: todayISO(),
              externalName: name,
            });
            setDone(true);
          }}
        >
          Record tax-deductible gift
        </Button>
      </div>
    </Shell>
  );
}

export function PublicExpense({ programId }: { programId: string }) {
  const ready = useBooksReady();
  const program = useLedger((s) => s.programs.find((item) => item.id === programId));
  const submit = useLedger((s) => s.submitPublicExpense);
  const [amount, setAmount] = useState(0);
  const [name, setName] = useState("");
  const [note, setNote] = useState("");
  const [category, setCategory] = useState<string>(EXPENSE_CATEGORIES[0]);
  const [done, setDone] = useState(false);

  if (!ready) {
    return (
      <Shell>
        <p className="pt-8 text-sm text-muted">Opening the fund…</p>
      </Shell>
    );
  }

  if (!program || !fundAcceptsClaims(program)) {
    return (
      <Shell>
        <h1 className="font-display mt-6 text-3xl tracking-tight">This link is closed</h1>
        <p className="mt-2 text-sm text-muted">The fund is no longer taking expense submissions.</p>
      </Shell>
    );
  }

  if (done) {
    return (
      <Shell>
        <h1 className="font-display mt-6 text-4xl tracking-tight">Sent for approval</h1>
        <p className="mt-3 text-lg">
          {money(amount)} for {program.name} will follow the fund’s approvers, then the treasurer.
        </p>
        <p className="mt-2 text-sm text-muted">Tresurely does not send the money. Payment, if approved, happens outside the app.</p>
      </Shell>
    );
  }

  return (
    <Shell>
      <p className="mt-6 text-sm text-muted">{program.band}</p>
      <h1 className="font-display text-4xl leading-none tracking-tight">Expense for {program.name}</h1>
      <p className="mt-3 text-sm text-muted">The fund’s approvers review this, then the treasurer. Nothing is paid inside the app.</p>
      <div className="mt-6 flex flex-col gap-4">
        <div className="rounded-3xl bg-surface px-4 py-6 text-center">
          <p className="font-display text-5xl tracking-tight tabular-nums">{money(amount)}</p>
        </div>
        <Keypad onKey={(key) => setAmount((current) => pushDigit(current, key))} />
        <div className="flex gap-2 overflow-x-auto pb-1">
          {EXPENSE_CATEGORIES.map((item) => (
            <Chip key={item} selected={category === item} onClick={() => setCategory(item)}>
              {item}
            </Chip>
          ))}
        </div>
        <Field label="Your name">
          <TextInput value={name} onChange={(event) => setName(event.target.value)} placeholder="Daniel Mathew" />
        </Field>
        <Field label="What was this for?">
          <TextInput value={note} onChange={(event) => setNote(event.target.value)} placeholder="Bus charter for Saturday" />
        </Field>
        <Button
          disabled={amount <= 0 || !name.trim()}
          onClick={() => {
            const accepted = submit(program.id, {
              amount,
              category,
              note: note.trim(),
              date: todayISO(),
              externalName: name,
            });
            if (accepted) setDone(true);
          }}
        >
          Submit for approval
        </Button>
      </div>
    </Shell>
  );
}
