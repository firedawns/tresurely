import { useState } from "react";
import { signInWithPassword } from "@/lib/ledger/remote-api";
import { kickRemoteSync } from "@/lib/ledger/remote-sync";
import { DEMO_PLACE, DEMO_TITLE, ROLES } from "@/lib/ledger/seed";
import { roleLabel } from "@/lib/ledger/select";
import { emailOk } from "@/lib/ledger/setup";
import { useLedger } from "@/lib/ledger/store";
import { supabaseConfigured } from "@/lib/supabase/client";
import type { Role } from "@/lib/ledger/types";
import { Button, Field, TextInput } from "./ui";

export function LoginScreen() {
  if (supabaseConfigured()) return <EmailLogin />;
  return <NameLogin />;
}

function EmailLogin() {
  const startSetup = useLedger((s) => s.startSetup);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const ready = emailOk(email) && password.length >= 6;
  return (
    <div className="min-h-dvh bg-bg text-fg">
      <div className="mx-auto flex min-h-dvh w-full max-w-md flex-col px-4 pt-10 pb-10 md:border-x md:border-line">
        <p className="text-sm text-muted">Tresurely</p>
        <h1 className="font-display mt-2 text-5xl leading-none tracking-tight">Sign in</h1>
        <p className="mt-4 max-w-sm text-sm text-muted">Email and password. If you just created an account, confirm the email first, then sign in here.</p>
        <form
          className="mt-8 flex flex-col gap-4"
          noValidate
          onSubmit={(event) => {
            event.preventDefault();
            if (!ready || submitting) return;
            setError("");
            setSubmitting(true);
            void (async () => {
              try {
                const message = await signInWithPassword(email, password);
                if (message) {
                  setError(message);
                  return;
                }
                kickRemoteSync();
              } catch (caught) {
                const message = caught instanceof Error ? caught.message : "";
                setError(message || "Could not sign in. Check the connection and try again.");
              } finally {
                setSubmitting(false);
              }
            })();
          }}
        >
          <Field label="Email">
            <TextInput
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              type="email"
              inputMode="email"
              autoComplete="email"
              autoCapitalize="none"
              autoCorrect="off"
              spellCheck={false}
            />
          </Field>
          <Field label="Password">
            <TextInput type="password" value={password} onChange={(event) => setPassword(event.target.value)} />
          </Field>
          {error ? (
            <p role="alert" className="rounded-xl border border-line bg-surface-2 px-4 py-3 text-sm text-bad">
              {error}
            </p>
          ) : null}
          <Button type="submit" disabled={!ready || submitting}>
            {submitting ? "Signing in…" : "Sign in"}
          </Button>
          <Button type="button" variant="ghost" onClick={startSetup}>
            New here? Create an account
          </Button>
        </form>
      </div>
    </div>
  );
}

function NameLogin() {
  const people = useLedger((s) => s.people);
  const units = useLedger((s) => s.units);
  const books = useLedger((s) => s.books);
  const signIn = useLedger((s) => s.signIn);
  const pendingRequestId = useLedger((s) => s.pendingRequestId);
  const returnToRequest = useLedger((s) => s.returnToRequest);
  const org = units.find((unit) => unit.parentId === null) ?? units[0];
  const [role, setRole] = useState<Role | null>(null);
  const list = people.filter((person) => person.role === role && person.inviteAccepted !== false);

  return (
    <div className="min-h-dvh bg-bg text-fg">
      <div className="mx-auto flex min-h-dvh w-full max-w-md flex-col px-4 pt-10 pb-10 md:border-x md:border-line">
        <p className="text-sm text-muted">{books === "demo" ? `${DEMO_TITLE} · ${DEMO_PLACE}` : (org?.name ?? "Tresurely")}</p>
        <h1 className="font-display mt-2 text-5xl leading-none tracking-tight">{books === "demo" ? "Tresurely" : "Sign in"}</h1>
        <p className="mt-4 max-w-sm text-sm text-muted">
          {books === "demo"
            ? "DMW sample books. Pick a role, then a person. This is dummy data. There is no password, and nothing is paid inside the app."
            : "Pick your name. There is no password. People only appear here after they are invited on this device."}
        </p>

        {pendingRequestId ? (
          <button type="button" onClick={returnToRequest} className="mt-4 self-start text-sm text-muted">
            Back to my request
          </button>
        ) : null}

        {role === null ? (
          <div className="mt-8 flex flex-col gap-3">
            {ROLES.map((item) => {
              const count = people.filter((person) => person.role === item).length;
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => setRole(item)}
                  className="flex items-center justify-between rounded-3xl bg-surface px-5 py-4 text-left"
                >
                  <span>
                    <span className="block font-medium">{roleLabel(item)}</span>
                    <span className="text-sm text-muted">
                      {count} {count === 1 ? "person" : "people"}
                    </span>
                  </span>
                  <span className="text-sm text-muted">Open</span>
                </button>
              );
            })}
          </div>
        ) : (
          <div className="mt-8 flex flex-col gap-3">
            <button type="button" onClick={() => setRole(null)} className="self-start text-sm text-muted">
              All roles
            </button>
            <h2 className="text-lg font-medium">{roleLabel(role)}</h2>
            {list.map((person) => (
              <button
                key={person.id}
                type="button"
                onClick={() => signIn(person.id)}
                className="rounded-3xl bg-surface px-5 py-4 text-left"
              >
                <span className="block font-medium">Sign in as {person.name}</span>
                <span className="text-sm text-muted">{units.find((unit) => unit.id === person.unitId)?.name}</span>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
