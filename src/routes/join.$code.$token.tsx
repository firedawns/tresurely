import { useEffect, useState } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { resolveInvite } from "@/lib/ledger/directory";
import { claimInvite, lookupInvite, remoteSession } from "@/lib/ledger/remote-api";
import { supabaseConfigured } from "@/lib/supabase/client";
import { inviteContext } from "@/lib/ledger/join";
import { emailOk } from "@/lib/ledger/setup";
import { useLedger } from "@/lib/ledger/store";
import { Button, Field, TextInput } from "@/components/steward/ui";

export const Route = createFileRoute("/join/$code/$token")({
  component: JoinRoute,
});

function JoinRoute() {
  const { code, token } = Route.useParams();
  const navigate = useNavigate();
  const people = useLedger((s) => s.people);
  const units = useLedger((s) => s.units);
  const programs = useLedger((s) => s.programs);
  const completeJoin = useLedger((s) => s.completeJoin);
  const acceptInvite = useLedger((s) => s.acceptInvite);
  const [ready, setReady] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [seeded, setSeeded] = useState(false);
  const invited = resolveInvite(code, token, units, people);
  const person = invited
    ? people.find((item) => item.id === token || item.inviteToken === token)
    : undefined;
  const [remoteInvite, setRemoteInvite] = useState<{ id: string; name: string; email: string } | null>(null);
  const [needsSignIn, setNeedsSignIn] = useState(false);

  useEffect(() => {
    const persist = useLedger.persist;
    if (!persist) {
      setReady(true);
      return;
    }
    if (persist.hasHydrated()) {
      setReady(true);
      return;
    }
    const pending = persist.rehydrate();
    if (pending && typeof (pending as Promise<void>).then === "function") {
      void (pending as Promise<void>).then(() => setReady(true));
      return;
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!person || seeded) return;
    setName(person.name);
    setEmail(person.email ?? "");
    setSeeded(true);
  }, [person, seeded]);

  useEffect(() => {
    if (!ready || person || !supabaseConfigured()) return;
    void remoteSession().then((session) => {
      if (!session) {
        setNeedsSignIn(true);
        return;
      }
      return lookupInvite(token).then((found) => {
        if (!found) return;
        setRemoteInvite(found);
        setName(found.name);
        setEmail(found.email);
      });
    });
  }, [person, ready, token]);

  const context = person ? inviteContext(person, people, units, programs) : null;
  const readyForm = name.trim().length > 1 && emailOk(email);

  return (
    <div className="min-h-dvh bg-bg text-fg">
      <div className="mx-auto flex min-h-dvh w-full max-w-md flex-col px-4 pt-10 pb-10 md:border-x md:border-line">
        <p className="text-sm text-muted">Tresurely</p>
        {!ready ? <p className="mt-6 text-sm text-muted">Opening the books…</p> : null}
        {ready && needsSignIn && !person ? (
          <>
            <h1 className="font-display mt-3 text-4xl leading-none tracking-tight">Sign in to join</h1>
            <p className="mt-4 text-sm text-muted">Open Tresurely, sign in with the invited email, then open this invite link again.</p>
          </>
        ) : null}
        {ready && !person && !remoteInvite && !needsSignIn ? (
          <>
            <h1 className="font-display mt-3 text-4xl leading-none tracking-tight">Invite not on this device</h1>
            <p className="mt-4 text-sm text-muted">
              An invite link needs the church ID and a token from the device that created it. A church ID on its own does not open the books.
            </p>
          </>
        ) : null}
        {ready && person && context && person.inviteAccepted ? (
          <>
            <h1 className="font-display mt-3 text-4xl leading-none tracking-tight">You already joined</h1>
            <p className="mt-4 text-sm text-muted">
              {context.inviterName} invited you to {context.orgName}. Sign in to see only your funds.
            </p>
            <Button
              className="mt-6"
              onClick={() => {
                if (acceptInvite(person.id)) void navigate({ to: "/" });
              }}
            >
              Open your dashboard
            </Button>
          </>
        ) : null}
        {ready && !person && remoteInvite ? (
          <>
            <h1 className="font-display mt-3 text-4xl leading-none tracking-tight">Join this church</h1>
            <p className="mt-4 text-sm text-muted">Sign in with the invited email, then confirm your name to join.</p>
            <form
              className="mt-6 flex flex-col gap-4"
              onSubmit={(event) => {
                event.preventDefault();
                if (!readyForm) return;
                void (async () => {
                  const claimed = await claimInvite(token, name, email);
                  if (!claimed) return;
                  if (completeJoin(claimed, name, email)) void navigate({ to: "/" });
                })();
              }}
            >
              <Field label="Your name">
                <TextInput value={name} onChange={(event) => setName(event.target.value)} />
              </Field>
              <Field label="Email">
                <TextInput value={email} onChange={(event) => setEmail(event.target.value)} inputMode="email" />
              </Field>
              <Button type="submit" disabled={!readyForm}>
                Join
              </Button>
            </form>
          </>
        ) : null}
        {ready && person && context && person.inviteAccepted !== true ? (
          <>
            <h1 className="font-display mt-3 text-4xl leading-none tracking-tight">Join {context.orgName}</h1>
            <p className="mt-4 text-sm text-muted">
              {context.inviterName} invited you
              {context.churchName ? ` to ${context.churchName}` : ""}
              {context.fundName ? ` · ${context.fundName}` : ""}. You will see only what this invite allows.
            </p>
            <form
              className="mt-6 flex flex-col gap-4"
              onSubmit={(event) => {
                event.preventDefault();
                if (!readyForm) return;
                void (async () => {
                  if (supabaseConfigured()) {
                    const claimed = await claimInvite(token, name, email);
                    if (!claimed) return;
                  }
                  if (completeJoin(person.id, name, email)) void navigate({ to: "/" });
                })();
              }}
            >
              <Field label="Your name">
                <TextInput value={name} onChange={(event) => setName(event.target.value)} />
              </Field>
              <Field label="Email">
                <TextInput value={email} onChange={(event) => setEmail(event.target.value)} inputMode="email" />
              </Field>
              <Button type="submit" disabled={!readyForm}>
                Join
              </Button>
            </form>
          </>
        ) : null}
      </div>
    </div>
  );
}
