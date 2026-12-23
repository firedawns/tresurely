import { useEffect, useState, type ReactNode } from "react";
import { fundUrl, joinUrl } from "@/lib/ledger/links";
import { todayISO } from "@/lib/ledger/money";
import { localDirectory } from "@/lib/ledger/directory";
import { remoteSession, searchChurches, signUpWithPassword } from "@/lib/ledger/remote-api";
import { supabaseConfigured } from "@/lib/supabase/client";
import { churchStepHint, INTENDED_USES } from "@/lib/ledger/roles";
import { CURRENCIES, LEVELS, emailOk, normalizeEmail, profileBlockReason } from "@/lib/ledger/setup";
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
  if (step === "role") return <RoleStep />;
  if (step === "church-id") return <ChurchIdStep />;
  if (step === "not-found") return <NotFoundStep />;
  if (step === "pending") return <PendingStep />;
  if (step === "duplicate") return <DuplicateStep />;
  if (step === "org") return <OrgStep />;
  if (step === "created-id") return <CreatedIdStep />;
  if (step === "churches" || step === "church") return <ChurchesStep />;
  if (step === "fund") return <FundStep />;
  if (step === "balance") return <BalanceStep />;
  if (step === "invite") return <InviteStep />;
  return <Intro />;
}

function Intro() {
  const startSetup = useLedger((s) => s.startSetup);
  const showSignIn = useLedger((s) => s.openLeaderSignIn);
  const loadDemo = useLedger((s) => s.loadDemo);
  const shared = supabaseConfigured();
  return (
    <Shell>
      <p className="text-sm text-muted">Church money, kept simple</p>
      <h1 className="font-display mt-2 text-5xl leading-none tracking-tight">Tresurely</h1>
      <p className="mt-4 max-w-sm text-sm text-muted">
        {shared
          ? "This demo shares one set of books. Sign in with your email and a password. Tresurely does not send money."
          : "Keep track of gifts and expenses for your church. Someone checks each expense, then the treasurer gives the last yes. Tresurely does not send money."}
      </p>
      <div className="mt-8 flex flex-col gap-3">
        <Button onClick={startSetup}>Get started</Button>
        {shared ? (
          <Button variant="ghost" onClick={showSignIn}>
            Already have an account? Sign in
          </Button>
        ) : null}
        <Button variant="ghost" onClick={loadDemo}>
          Load demo data
        </Button>
      </div>
      <p className="mt-6 text-sm text-muted">
        {shared
          ? "Load demo data is for the on-device sample. This shared demo uses real sign-in, so sample books stay off until the shared settings are removed."
          : "Load demo data fills DMW sample books. It is dummy data, and it is not loaded until you ask."}
      </p>
    </Shell>
  );
}

function AccountStep() {
  const saveAccount = useLedger((s) => s.saveAccount);
  const resumeSharedSession = useLedger((s) => s.resumeSharedSession);
  const showSignIn = useLedger((s) => s.openLeaderSignIn);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const shared = supabaseConfigured();
  const trimmedName = name.trim();
  const ready = trimmedName.length > 1 && emailOk(email) && (!shared || password.length >= 6);
  const hint =
    shared && !error && !ready && (name.length > 0 || email.length > 0 || password.length > 0)
      ? profileBlockReason(name, email, password, true)
      : null;
  const change = (set: (value: string) => void) => (event: { target: { value: string } }) => {
    set(event.target.value);
    if (error) setError("");
  };
  useEffect(() => {
    if (!shared) return;
    void remoteSession().then((session) => {
      if (session) resumeSharedSession(session);
    });
  }, [resumeSharedSession, shared]);
  return (
    <Shell>
      <StepLabel n={1} title="Your name" hint="Next we ask how you help at church, then a church ID." />
      <form
        className="mt-6 flex flex-col gap-4"
        noValidate
        onSubmit={(event) => {
          event.preventDefault();
          if (submitting) return;
          const nameToSave = name.trim();
          const emailToSave = shared ? normalizeEmail(email) : email.trim();
          const reason = profileBlockReason(nameToSave, emailToSave, password, shared);
          if (reason) {
            if (shared) setError(reason);
            return;
          }
          void (async () => {
            if (shared) {
              setSubmitting(true);
              try {
                const message = await signUpWithPassword(nameToSave, emailToSave, password);
                if (message) {
                  setError(message);
                  return;
                }
              } catch (caught) {
                const message = caught instanceof Error ? caught.message : "";
                setError(message || "Could not create the account. Check the connection and try again.");
                return;
              } finally {
                setSubmitting(false);
              }
            }
            saveAccount(nameToSave, emailToSave);
            if (useLedger.getState().onboarding === "account") {
              setError(useLedger.getState().notice ?? "Add your name and a real email.");
            }
          })();
        }}
      >
        <Field label="Your name">
          <TextInput value={name} onChange={change(setName)} autoComplete="name" placeholder="Thomas Reid" />
        </Field>
        <Field label="Email">
          <TextInput
            value={email}
            onChange={change(setEmail)}
            placeholder="thomas@parish.ca"
            type="email"
            inputMode="email"
            autoComplete="email"
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck={false}
          />
        </Field>
        {shared ? (
          <Field label="Password">
            <TextInput
              type="password"
              value={password}
              onChange={change(setPassword)}
              autoComplete="new-password"
              placeholder="At least 6 characters"
            />
          </Field>
        ) : null}
        <p className="text-sm text-muted">
          {shared
            ? "Email and password for this shared demo. Use a real inbox. Addresses such as example.com are not accepted. If we ask you to confirm the email, open that message, then sign in."
            : "No password and no Google sign-in. The email is how people know you. On this device, signing in is picking your name."}
        </p>
        {error ? (
          <p role="alert" className="rounded-xl border border-line bg-surface-2 px-4 py-3 text-sm text-bad">
            {error}
          </p>
        ) : hint ? (
          <p className="text-sm text-muted">{hint}</p>
        ) : null}
        <Button type="submit" disabled={shared ? submitting : !ready}>
          {shared && submitting ? "Creating account…" : "Continue"}
        </Button>
        {shared ? (
          <Button type="button" variant="ghost" onClick={showSignIn} disabled={submitting}>
            Already have an account? Sign in
          </Button>
        ) : null}
      </form>
    </Shell>
  );
}

function RoleStep() {
  const saveIntendedUse = useLedger((s) => s.saveIntendedUse);
  return (
    <Shell>
      <StepLabel n={2} title="How do you help?" hint="This only sets the wording. A church leader still confirms your real role." />
      <div className="mt-6 flex flex-col gap-3">
        {INTENDED_USES.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => saveIntendedUse(item.id)}
            className="rounded-3xl bg-surface px-5 py-4 text-left"
          >
            <span className="block font-medium">{item.title}</span>
            <span className="text-sm text-muted">{item.hint}</span>
          </button>
        ))}
      </div>
    </Shell>
  );
}

function ChurchIdStep() {
  const submitChurchId = useLedger((s) => s.submitChurchId);
  const startNewOrg = useLedger((s) => s.startNewOrg);
  const intendedUse = useLedger((s) => s.pendingAccount?.intendedUse);
  const [code, setCode] = useState("");
  return (
    <Shell>
      <h1 className="font-display text-4xl leading-none tracking-tight">Enter your church ID</h1>
      <p className="mt-3 text-sm text-muted">{churchStepHint(intendedUse)}</p>
      <form
        className="mt-6 flex flex-col gap-4"
        onSubmit={(event) => {
          event.preventDefault();
          if (code.trim()) submitChurchId(code);
        }}
      >
        <Field label="Church ID">
          <TextInput value={code} onChange={(event) => setCode(event.target.value)} placeholder="STA-4821" autoCapitalize="characters" />
        </Field>
        <Button type="submit" disabled={!code.trim()}>
          Look up
        </Button>
        <Button type="button" variant="ghost" onClick={startNewOrg}>
          Set up a new church or organization
        </Button>
      </form>
    </Shell>
  );
}

function NotFoundStep() {
  const backToChurchId = useLedger((s) => s.backToChurchId);
  const startNewOrg = useLedger((s) => s.startNewOrg);
  return (
    <Shell>
      <h1 className="font-display text-4xl leading-none tracking-tight">No church with that ID</h1>
      <p className="mt-3 text-sm text-muted">
        That code is not on this device. Check the letters and numbers, or set up a new church.
      </p>
      <div className="mt-6 flex flex-col gap-3">
        <Button onClick={backToChurchId}>Try another ID</Button>
        <Button variant="ghost" onClick={startNewOrg}>
          Set up a new church or organization
        </Button>
      </div>
    </Shell>
  );
}

function PendingStep() {
  const request = useLedger((s) => s.joinRequests.find((item) => item.id === s.pendingRequestId));
  const check = useLedger((s) => s.checkJoinRequest);
  const openLeader = useLedger((s) => s.openLeaderSignIn);
  const back = useLedger((s) => s.backToChurchId);
  const notice = useLedger((s) => s.notice);
  const declined = request?.status === "declined";
  return (
    <Shell>
      <h1 className="font-display text-4xl leading-none tracking-tight">{declined ? "Request declined" : "Request pending"}</h1>
      <p className="mt-3 text-sm text-muted">
        {declined
          ? "A leader declined this request. You still cannot see any funds."
          : "A church leader or treasurer has to approve you. Until then you see no funds, balances, or claims."}
      </p>
      {request ? <p className="mt-4 text-sm">Church ID {request.code}</p> : null}
      {notice ? <p className="mt-3 text-sm text-muted">{notice}</p> : null}
      <div className="mt-6 flex flex-col gap-3">
        {declined ? null : <Button onClick={check}>Check again</Button>}
        <Button variant="ghost" onClick={openLeader}>
          Leader sign-in on this device
        </Button>
        <Button variant="ghost" onClick={back}>
          Enter a different ID
        </Button>
      </div>
    </Shell>
  );
}

function DuplicateStep() {
  const units = useLedger((s) => s.units);
  const requests = useLedger((s) => s.joinRequests);
  const requestJoin = useLedger((s) => s.requestJoin);
  const [name, setName] = useState("");
  const [city, setCity] = useState("");
  const saveOrg = useLedger((s) => s.saveOrg);
  const [matches, setMatches] = useState<ReturnType<ReturnType<typeof localDirectory>["searchByNameCity"]>>([]);
  const [looked, setLooked] = useState(false);
  const [createAnyway, setCreateAnyway] = useState(false);
  const [kind, setKind] = useState<UnitKind>("church");
  const [currency, setCurrency] = useState("CAD");
  const [cra, setCra] = useState("");
  return (
    <Shell>
      <h1 className="font-display text-4xl leading-none tracking-tight">Is this your church?</h1>
      <p className="mt-3 text-sm text-muted">We look for the same name and city before creating a second organization.</p>
      <form
        className="mt-6 flex flex-col gap-4"
        onSubmit={(event) => {
          event.preventDefault();
          void (async () => {
            if (supabaseConfigured()) setMatches(await searchChurches(name, city));
            else setMatches(localDirectory(units, requests).searchByNameCity(name, city));
            setLooked(true);
          })();
        }}
      >
        <Field label="Name">
          <TextInput value={name} onChange={(event) => setName(event.target.value)} placeholder="St. Brigid" />
        </Field>
        <Field label="City">
          <TextInput value={city} onChange={(event) => setCity(event.target.value)} placeholder="Toronto" />
        </Field>
        <Button type="submit" disabled={name.trim().length < 2 || city.trim().length < 2}>
          Search
        </Button>
      </form>
      {looked && matches.length === 0 ? <p className="mt-4 text-sm text-muted">No match on this device.</p> : null}
      <div className="mt-4 flex flex-col gap-3">
        {matches.map((match) => (
          <button key={match.code} type="button" onClick={() => requestJoin(match.code)} className="rounded-3xl bg-surface px-4 py-3 text-left">
            <span className="block font-medium">{match.name}</span>
            <span className="text-sm text-muted">
              {match.city} · {match.code}
            </span>
          </button>
        ))}
        {looked && matches.length > 0 && !createAnyway ? (
          <Button type="button" variant="ghost" onClick={() => setCreateAnyway(true)}>
            None of these — create a new one
          </Button>
        ) : null}
        {looked && (matches.length === 0 || createAnyway) ? (
          <>
            <div className="flex flex-col gap-2">
              {LEVELS.map((level) => (
                <button
                  key={level.kind}
                  type="button"
                  onClick={() => setKind(level.kind)}
                  className={`rounded-3xl px-4 py-3 text-left ${kind === level.kind ? "bg-accent text-accent-fg" : "bg-surface"}`}
                >
                  <span className="block font-medium">{level.label}</span>
                </button>
              ))}
            </div>
            <Field label="CRA charity number, if you have one">
              <TextInput value={cra} onChange={(event) => setCra(event.target.value)} placeholder="123456789 RR 0001" />
            </Field>
            <div className="flex flex-wrap gap-2">
              {CURRENCIES.map((code) => (
                <Chip key={code} selected={currency === code} onClick={() => setCurrency(code)}>
                  {code}
                </Chip>
              ))}
            </div>
            <Button type="button" onClick={() => saveOrg({ name, city, kind, currency, craNumber: cra })}>
              Create this organization
            </Button>
          </>
        ) : null}
      </div>
    </Shell>
  );
}

function OrgStep({ initialName = "", initialCity = "" }: { initialName?: string; initialCity?: string }) {
  const saveOrg = useLedger((s) => s.saveOrg);
  const [name, setName] = useState(initialName);
  const [city, setCity] = useState(initialCity);
  const [cra, setCra] = useState("");
  const [kind, setKind] = useState<UnitKind>("church");
  const [currency, setCurrency] = useState("CAD");
  const ready = name.trim().length > 1 && city.trim().length > 1;
  return (
    <Shell>
      <StepLabel n={3} title="Your church" hint="Start with this church or the wider group it belongs to." />
      <form
        className="mt-6 flex flex-col gap-4"
        onSubmit={(event) => {
          event.preventDefault();
          if (ready) saveOrg({ name, city, kind, currency, craNumber: cra });
        }}
      >
        <Field label="Organization name">
          <TextInput value={name} onChange={(event) => setName(event.target.value)} placeholder="St. Brigid" />
        </Field>
        <Field label="City">
          <TextInput value={city} onChange={(event) => setCity(event.target.value)} placeholder="Toronto" />
        </Field>
        <Field label="CRA charity number, if you have one">
          <TextInput value={cra} onChange={(event) => setCra(event.target.value)} placeholder="123456789 RR 0001" />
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

function CreatedIdStep() {
  const code = useLedger((s) => s.issuedCode);
  const skip = useLedger((s) => s.skipOnboarding);
  return (
    <Shell>
      <h1 className="font-display text-4xl leading-none tracking-tight">Your church ID</h1>
      <p className="mt-3 text-sm text-muted">Share this code. People request to join with it. They cannot type an ID of their own.</p>
      <p className="mt-6 rounded-3xl bg-surface px-4 py-6 text-center font-display text-4xl tracking-tight">{code}</p>
      <div className="mt-4 flex flex-col gap-3">
        <Button type="button" variant="ghost" onClick={() => code && void navigator.clipboard?.writeText(code)}>
          Copy ID
        </Button>
        <Button
          type="button"
          variant="ghost"
          onClick={() => {
            if (!code) return;
            if (navigator.share) void navigator.share({ title: "Tresurely church ID", text: code });
            else void navigator.clipboard?.writeText(code);
          }}
        >
          Share ID
        </Button>
        <Button type="button" onClick={skip}>
          Add churches
        </Button>
      </div>
    </Shell>
  );
}

function ChurchesStep() {
  const units = useLedger((s) => s.units);
  const viewerId = useLedger((s) => s.viewerId);
  const people = useLedger((s) => s.people);
  const addSetupUnit = useLedger((s) => s.addSetupUnit);
  const skip = useLedger((s) => s.skipOnboarding);
  const viewer = people.find((person) => person.id === viewerId);
  const parents = units.filter((unit) => unit.kind !== "church" && (unit.id === viewer?.unitId || unit.parentId));
  const [parentId, setParentId] = useState(viewer?.unitId ?? "");
  const [kind, setKind] = useState<UnitKind>("church");
  const [name, setName] = useState("");
  const [city, setCity] = useState("");
  const [leader, setLeader] = useState("");
  const [email, setEmail] = useState("");
  const added = units.filter((unit) => unit.parentId);
  const ready = name.trim().length > 1 && (kind !== "church" || leader.trim().length > 1);
  return (
    <Shell>
      <h1 className="font-display text-4xl leading-none tracking-tight">Churches and levels</h1>
      <p className="mt-3 text-sm text-muted">Add as many as you need. Each church gets its own ID.</p>
      <form
        className="mt-6 flex flex-col gap-4"
        onSubmit={(event) => {
          event.preventDefault();
          if (!ready) return;
          addSetupUnit({ name, city, kind, parentId, leaderName: leader, leaderEmail: email });
          setName("");
          setLeader("");
          setEmail("");
        }}
      >
        <Field label="Under">
          <select className="h-12 w-full rounded-xl border border-line bg-surface-2 px-3" value={parentId} onChange={(event) => setParentId(event.target.value)}>
            {parents.map((unit) => (
              <option key={unit.id} value={unit.id}>
                {unit.name}
              </option>
            ))}
          </select>
        </Field>
        <div className="flex flex-wrap gap-2">
          {LEVELS.map((level) => (
            <Chip key={level.kind} selected={kind === level.kind} onClick={() => setKind(level.kind)}>
              {level.label}
            </Chip>
          ))}
        </div>
        <Field label="Name">
          <TextInput value={name} onChange={(event) => setName(event.target.value)} placeholder="St. Brigid" />
        </Field>
        <Field label="City">
          <TextInput value={city} onChange={(event) => setCity(event.target.value)} placeholder="Toronto" />
        </Field>
        {kind === "church" ? (
          <>
            <Field label="Church leader">
              <TextInput value={leader} onChange={(event) => setLeader(event.target.value)} placeholder="Ruth Abebe" />
            </Field>
            <Field label="Leader email, if you have it">
              <TextInput value={email} onChange={(event) => setEmail(event.target.value)} placeholder="ruth@parish.ca" inputMode="email" />
            </Field>
          </>
        ) : null}
        <Button type="submit" disabled={!ready}>
          Add another
        </Button>
      </form>
      <ul className="mt-4 flex flex-col gap-2">
        {added.map((unit) => (
          <li key={unit.id} className="rounded-2xl bg-surface px-4 py-3 text-sm">
            <span className="font-medium">{unit.name}</span>
            <span className="text-muted"> · {unit.code}</span>
          </li>
        ))}
      </ul>
      <Button className="mt-4" variant="ghost" onClick={skip}>
        Continue
      </Button>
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
        <StepLabel n={5} title="Expense link" hint="Anyone with this link can send an expense to this fund only." />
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
      <StepLabel n={5} title="First fund" hint="Optional. A general reimbursements fund is already open, so people can submit everyday expenses without creating an event." />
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
        <StepLabel n={6} title="Opening balance" hint="Optional. Create a fund first if you want to record what is already in it." />
        <Button className="mt-6" variant="ghost" onClick={skip}>
          Skip for now
        </Button>
      </Shell>
    );
  }

  return (
    <Shell>
      <StepLabel n={6} title="Opening balance" hint="Optional. What is already in the fund, as of a date. This is not a gift." />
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
  const units = useLedger((s) => s.units);
  const churches = units.filter((unit) => unit.kind === "church" && unit.code);
  const [churchId, setChurchId] = useState(churches[0]?.id ?? units.find((unit) => unit.code)?.id ?? "");
  const [fundId, setFundId] = useState(programs[0]?.id ?? "");
  const [links, setLinks] = useState<{ name: string; href: string }[]>([]);
  const ready = name.trim().length > 1 && (email.trim() === "" || emailOk(email));

  return (
    <Shell>
      <StepLabel n={7} title="Invite people" hint="Pick a church, then add people. The link carries that church ID." />
      <form
        className="mt-6 flex flex-col gap-4"
        onSubmit={(event) => {
          event.preventDefault();
          if (!ready) return;
          const code = units.find((unit) => unit.id === churchId)?.code;
          const id = inviteSomeone({
            name,
            email,
            role,
            unitId: churchId,
            fundId: role === "member" || role === "fund_coordinator" ? fundId : undefined,
          });
          if (!id || !code) return;
          setLinks((current) => [...current, { name: name.trim(), href: joinUrl(code, id) }]);
          setName("");
          setEmail("");
        }}
      >
        <Field label="Church">
          <select
            className="h-12 w-full rounded-xl border border-line bg-surface-2 px-3"
            value={churchId}
            onChange={(event) => setChurchId(event.target.value)}
          >
            {(churches.length > 0 ? churches : units.filter((unit) => unit.code)).map((unit) => (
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
      <p className="text-sm text-muted">Step {n} of 7</p>
      <h1 className="font-display mt-2 text-4xl leading-none tracking-tight">{title}</h1>
      <p className="mt-3 text-sm text-muted">{hint}</p>
    </div>
  );
}
