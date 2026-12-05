import { useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useLedger } from "@/lib/ledger/store";

export const Route = createFileRoute("/join/$personId")({
  component: JoinRoute,
});

function JoinRoute() {
  const { personId } = Route.useParams();
  const acceptInvite = useLedger((s) => s.acceptInvite);
  const person = useLedger((s) => s.people.find((item) => item.id === personId));
  const viewerId = useLedger((s) => s.viewerId);
  const signedIn = useLedger((s) => s.signedIn);
  const [ready, setReady] = useState(false);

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
    if (!ready || !person || (signedIn && viewerId === person.id)) return;
    acceptInvite(person.id);
  }, [acceptInvite, person, ready, signedIn, viewerId]);

  return (
    <div className="min-h-dvh bg-bg text-fg">
      <div className="mx-auto flex min-h-dvh w-full max-w-md flex-col px-4 pt-10 md:border-x md:border-line">
        <p className="text-sm text-muted">Tresurely</p>
        {!ready ? <p className="mt-6 text-sm text-muted">Opening the books…</p> : null}
        {ready && person ? (
          <>
            <h1 className="font-display mt-3 text-4xl leading-none tracking-tight">You are in</h1>
            <p className="mt-4 text-sm text-muted">Signed in as {person.name}. The books on this device are the only copy.</p>
            <Link to="/" className="mt-6 text-sm">
              Open the dashboard
            </Link>
          </>
        ) : null}
        {ready && !person ? (
          <>
            <h1 className="font-display mt-3 text-4xl leading-none tracking-tight">Invite not on this device</h1>
            <p className="mt-4 text-sm text-muted">
              Invites live in the browser that created them. Open the link on that device, or ask for a new one there.
            </p>
          </>
        ) : null}
      </div>
    </div>
  );
}
