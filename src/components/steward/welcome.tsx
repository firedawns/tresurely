import { useState, type ReactNode } from "react";
import { fundUrl, joinUrl } from "@/lib/ledger/links";
import { todayISO } from "@/lib/ledger/money";
import { CURRENCIES, LEVELS, emailOk } from "@/lib/ledger/setup";
import { useLedger } from "@/lib/ledger/store";
import type { Role, UnitKind } from "@/lib/ledger/types";
import { Button, Chip, Field, TextInput } from "./ui";

function Shell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-dvh bg-bg text-fg">
      <div className="mx-auto flex min-h-dvh w-full max-w-md flex-col px-4 pt-10 pb-10 md:border-x md:border-line">{children}</div>
    </div>
  );
}

export function WelcomeScreen() {
  const step = useLedger((s) => s.onboarding);
  if (step === "account") return <AccountStep />;
  if (step === "org") return <OrgStep />;
  if (step === "church") return <ChurchStep />;
  if (step === "fund") return <FundStep />;
  if (step === "balance") return <BalanceStep />;
  if (step === "invite") return <InviteStep />;
  return <Intro />;
}

function Intro() {
  const startSetup = useLedger((s) => s.startSetup);
  const loadDemo = useLedger((s) => s.loadDemo);
  return (
    <Shell>
      <p className="text-sm text-muted">Church fund bookkeeping</p>
      <h1 className="font-display mt-2 text-5xl leading-none tracking-tight">Tresurely</h1>
      <p className="mt-4 max-w-sm text-sm text-muted">
        Tresurely keeps the books for a church family. You record gifts and expenses, and a claim walks through the people who must approve it. Tresurely does not send money.
      </p>
      <div className="mt-8 flex flex-col gap-3">
        <Button onClick={startSetup}>Get started</Button>
        <Button variant="ghost" onClick={loadDemo}>
          Load demo data
        </Button>
      </div>
      <p className="mt-6 text-sm text-muted">Demo data is a sample parish. It is not loaded until you ask for it.</p>
    </Shell>
  );
}

function AccountStep() {
  const saveAccount = useLedger((s) => s.saveAccount);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const ready = name.trim().length > 1 && emailOk(email);
  return (
    <Shell>
      <StepLabel n={1} title="Your account" hint="You are the treasurer setting this up." />
      <form
        className="mt-6 flex flex-col gap-4"
        onSubmit={(event) => {
          event.preventDefault();
          if (ready) saveAccount(name, email);
        }}
      >
        <Field label="Your name">
          <TextInput value={name} onChange={(event) => setName(event.target.value)} placeholder="Thomas Reid" />
        </Field>
        <Field label="Email">
          <TextInput value={email} onChange={(event) => setEmail(event.target.value)} placeholder="thomas@parish.ca" inputMode="email" />
        </Field>
        <p className="text-sm text-muted">No password, no code, and no Google sign-in. The email is how people know the account. Sign-in on this device is still picking your name.</p>
        <Button type="submit" disabled={!ready}>
          Continue
        </Button>
      </form>
    </Shell>
  );
}

function OrgStep() {
  const saveOrg = useLedger((s) => s.saveOrg);
  const [name, setName] = useState("");
  const [kind, setKind] = useState<UnitKind>("local");
  const [currency, setCurrency] = useState("CAD");
  const ready = name.trim().length > 1;
  return (
    <Shell>
      <StepLabel n={2} title="Your organization" hint="The level you sit at. Churches are created under it." />
      <form
        className="mt-6 flex flex-col gap-4"
        onSubmit={(event) => {
          event.preventDefault();
          if (ready) saveOrg({ name, kind, currency });
        }}
      >
        <Field label="Organization name">
          <TextInput value={name} onChange={(event) => setName(event.target.value)} placeholder="Toronto" />
        </Field>
        <div className="flex flex-col gap-2">
          {LEVELS.map((level) => (
            <button
              key={level.kind}
              type="button"
              onClick={() => setKind(level.kind)}
              className={`rounded-3xl px-4 py-3 text-left ${kind === level.kind ? "bg-accent text-accent-fg" : "bg-surface"}`}
            >
              <span className="block font-medium">{level.label}</span>
              <span className={`text-sm ${kind === level.kind ? "text-accent-fg/80" : "text-muted"}`}>{level.hint}</span>
            </button>
          ))}
        </div>
        <div>
          <p className="mb-2 text-sm font-medium text-muted">Currency</p>
          <div className="flex flex-wrap gap-2">
            {CURRENCIES.map((code) => (
              <Chip key={code} selected={currency === code} onClick={() => setCurrency(code)}>
                {code}
              </Chip>
            ))}
          </div>
        </div>
        <Button type="submit" disabled={!ready}>
          Create organization
        </Button>
      </form>
    </Shell>
  );
}

function ChurchStep() {
  const addChurch = useLedger((s) => s.addChurch);
  const skip = useLedger((s) => s.skipOnboarding);
  const [name, setName] = useState("");
  const [leader, setLeader] = useState("");
  const [email, setEmail] = useState("");
  const [link, setLink] = useState("");
  const ready = name.trim().length > 1 && leader.trim().length > 1 && (email.trim() === "" || emailOk(email));
  if (link) {
    return (
      <Shell>
        <StepLabel n={3} title="Church leader invite" hint="They confirm their name on this link. It works on this device." />
        <p className="mt-6 break-all rounded-3xl bg-surface px-4 py-4 text-sm">{link}</p>
        <div className="mt-4 flex flex-col gap-3">
          <Button type="button" variant="ghost" onClick={() => void navigator.clipboard?.writeText(link)}>
            Copy link
          </Button>
          <Button type="button" onClick={skip}>
            Continue
          </Button>
        </div>
      </Shell>
    );
  }
  return (
    <Shell>
      <StepLabel n={3} title="First church" hint="Optional. It sits under the level you just created." />
      <form
        className="mt-6 flex flex-col gap-4"
        onSubmit={(event) => {
          event.preventDefault();
          if (!ready) return;
          const id = addChurch({ name, leaderName: leader, leaderEmail: email });
          if (id) setLink(joinUrl(id));
        }}
      >
        <Field label="Church name">
          <TextInput value={name} onChange={(event) => setName(event.target.value)} placeholder="St. Brigid" />
        </Field>
        <Field label="Church leader">
          <TextInput value={leader} onChange={(event) => setLeader(event.target.value)} placeholder="Ruth Abebe" />
        </Field>
        <Field label="Leader email, if you have it">
          <TextInput value={email} onChange={(event) => setEmail(event.target.value)} placeholder="ruth@parish.ca" inputMode="email" />
        </Field>
        <Button type="submit" disabled={!ready}>
          Add church
        </Button>
        <Button type="button" variant="ghost" onClick={skip}>
          Skip for now
        </Button>
      </form>
    </Shell>
  );
}

function FundStep() {
  const createStarterFund = useLedger((s) => s.createStarterFund);
  const skip = useLedger((s) => s.skipOnboarding);
  const [name, setName] = useState("");
  const [purpose, setPurpose] = useState("");
  const [target, setTarget] = useState("");
  const [closesOn, setClosesOn] = useState("");
  const [opened, setOpened] = useState<string | null>(null);
  const ready = name.trim().length > 1 && purpose.trim().length > 1;
  const link = opened ? fundUrl("spend", opened) : "";

  if (opened) {
    return (
      <Shell>
        <StepLabel n={4} title="Expense link" hint="Anyone with this link can submit a claim to this fund only." />
        <p className="mt-6 break-all rounded-3xl bg-surface px-4 py-4 text-sm">{link}</p>
        <div className="mt-4 flex flex-col gap-3">
          <Button type="button" variant="ghost" onClick={() => void navigator.clipboard?.writeText(link)}>
            Copy link
          </Button>
          <Button type="button" onClick={skip}>
            Continue
          </Button>
        </div>
      </Shell>
    );
  }

  return (
    <Shell>
      <StepLabel n={4} title="First fund" hint="Optional. A church fund is approved by its church leader. Otherwise you are the approver, and you still sign last." />
      <form
        className="mt-6 flex flex-col gap-4"
        onSubmit={(event) => {
          event.preventDefault();
          if (!ready) return;
          const dollars = target.trim() === "" ? 0 : Math.round(Number(target) * 100);
          const id = createStarterFund({
            name,
            purpose,
            budget: Number.isFinite(dollars) ? dollars : 0,
            closesOn,
          });
          if (id) setOpened(id);
        }}
      >
        <Field label="Fund name">
          <TextInput value={name} onChange={(event) => setName(event.target.value)} placeholder="Youth Ministry" />
        </Field>
        <Field label="Purpose">
          <TextInput value={purpose} onChange={(event) => setPurpose(event.target.value)} placeholder="Youth nights and the Saturday van" />
        </Field>
        <Field label="Target in dollars, optional">
          <TextInput inputMode="decimal" value={target} onChange={(event) => setTarget(event.target.value)} placeholder="8000" />
        </Field>
        <Field label="Close date, optional">
          <TextInput type="date" value={closesOn} onChange={(event) => setClosesOn(event.target.value)} />
        </Field>
        <Button type="submit" disabled={!ready}>
          Create fund
        </Button>
        <Button type="button" variant="ghost" onClick={skip}>
          Skip for now
        </Button>
      </form>
    </Shell>
  );
}

function BalanceStep() {
  const programs = useLedger((s) => s.programs);
  const setOpeningBalance = useLedger((s) => s.setOpeningBalance);
  const skip = useLedger((s) => s.skipOnboarding);
  const [fundId, setFundId] = useState(programs[0]?.id ?? "");
  const [amount, setAmount] = useState("");
  const [date, setDate] = useState(todayISO());
  const cents = Math.round(Number(amount) * 100);
  const ready = Boolean(fundId) && Number.isFinite(cents) && cents >= 0 && amount.trim() !== "" && Boolean(date);

  if (programs.length === 0) {
    return (
      <Shell>
        <StepLabel n={5} title="Opening balance" hint="Optional. Create a fund first if you want to record what is already in it." />
        <Button className="mt-6" variant="ghost" onClick={skip}>
          Skip for now
        </Button>
      </Shell>
    );
  }

  return (
    <Shell>
      <StepLabel n={5} title="Opening balance" hint="Optional. What is already in the fund, as of a date. This is not a gift." />
      <form
        className="mt-6 flex flex-col gap-4"
        onSubmit={(event) => {
          event.preventDefault();
          if (!ready) return;
          setOpeningBalance(fundId, cents, date);
          skip();
        }}
      >
        {programs.length > 1 ? (
          <Field label="Fund">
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
        ) : (
          <p className="text-sm text-muted">{programs[0]?.name}</p>
        )}
        <Field label="Amount in dollars">
          <TextInput inputMode="decimal" value={amount} onChange={(event) => setAmount(event.target.value)} placeholder="1200" />
        </Field>
        <Field label="As of">
          <TextInput type="date" value={date} onChange={(event) => setDate(event.target.value)} />
        </Field>
        <Button type="submit" disabled={!ready}>
          Record opening balance
        </Button>
        <Button type="button" variant="ghost" onClick={skip}>
          Skip for now
        </Button>
      </form>
    </Shell>
  );
}

function InviteStep() {
  const inviteSomeone = useLedger((s) => s.inviteSomeone);
  const programs = useLedger((s) => s.programs);
  const skip = useLedger((s) => s.skipOnboarding);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<Role>("church_leader");
  const [fundId, setFundId] = useState(programs[0]?.id ?? "");
  const [links, setLinks] = useState<{ name: string; href: string }[]>([]);
  const ready = name.trim().length > 1 && (email.trim() === "" || emailOk(email));

  return (
    <Shell>
      <StepLabel n={6} title="Invite people" hint="Optional. The link works on this device, because the books stay in the browser." />
      <form
        className="mt-6 flex flex-col gap-4"
        onSubmit={(event) => {
          event.preventDefault();
          if (!ready) return;
          const id = inviteSomeone({
            name,
            email,
            role,
            fundId: role === "member" || role === "fund_coordinator" ? fundId : undefined,
          });
          if (!id) return;
          setLinks((current) => [...current, { name: name.trim(), href: joinUrl(id) }]);
          setName("");
          setEmail("");
        }}
      >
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
              className="h-12 w-full rounded-xl border border-line bg-surface-2 px-3 text-base"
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
      </form>
      {links.length > 0 ? (
        <ul className="mt-4 flex flex-col gap-3">
          {links.map((item) => (
            <li key={item.href} className="rounded-3xl bg-surface px-4 py-3">
              <p className="font-medium">{item.name}</p>
              <p className="mt-1 break-all text-sm text-muted">{item.href}</p>
              <button type="button" className="mt-2 text-sm" onClick={() => void navigator.clipboard?.writeText(item.href)}>
                Copy link
              </button>
            </li>
          ))}
        </ul>
      ) : null}
      <Button className="mt-6" variant="ghost" onClick={skip}>
        {links.length > 0 ? "Go to the dashboard" : "Skip for now"}
      </Button>
    </Shell>
  );
}

function StepLabel({ n, title, hint }: { n: number; title: string; hint: string }) {
  return (
    <div>
      <p className="text-sm text-muted">Step {n} of 6</p>
      <h1 className="font-display mt-2 text-4xl leading-none tracking-tight">{title}</h1>
      <p className="mt-3 text-sm text-muted">{hint}</p>
    </div>
  );
}
