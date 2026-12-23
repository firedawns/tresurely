import { supabaseConfigured } from "@/lib/supabase/client";
import { claimOpenSeat, pullLedger, pushLedger, remoteSession, type RemoteSession } from "./remote-api";
import { stampSession, type LedgerSlice } from "./remote-map";
import { profileStepPinned } from "./setup";
import { useLedger } from "./store";

let kickPull: (() => void) | null = null;

/** Run a sync pull now. Used after sign-in so the screen does not wait on the poll. */
export function kickRemoteSync(): void {
  kickPull?.();
}

function sliceOf(state: {
  units: LedgerSlice["units"];
  people: LedgerSlice["people"];
  programs: LedgerSlice["programs"];
  entries: LedgerSlice["entries"];
  events: LedgerSlice["events"];
  registrations: LedgerSlice["registrations"];
  joinRequests: LedgerSlice["joinRequests"];
}): LedgerSlice {
  return {
    units: state.units,
    people: state.people,
    programs: state.programs,
    entries: state.entries,
    events: state.events,
    registrations: state.registrations,
    joinRequests: state.joinRequests,
  };
}

/**
 * Keep the on-screen books aligned with Supabase. No-ops when the URL and anon
 * key are unset, so the on-device app is unchanged.
 */
export function startRemoteSync(): () => void {
  if (!supabaseConfigured()) return () => undefined;
  let applying = false;
  let ready = false;
  let lastSlice: LedgerSlice | null = null;
  let session: RemoteSession | null = null;
  let timer = 0;
  let pulling = false;

  const apply = (slice: LedgerSlice) => {
    const state = useLedger.getState();
    const people = stampSession(slice.people, session);
    const mine = session
      ? people.find((person) => person.authUserId === session?.userId)
      : undefined;
    const ownRequest = session
      ? slice.joinRequests.find(
          (request) => request.email.toLowerCase() === session?.email.toLowerCase(),
        )
      : undefined;
    const inSetup = [
      "role",
      "created-id",
      "churches",
      "church",
      "org",
      "duplicate",
      "fund",
      "balance",
      "invite",
    ].includes(state.onboarding);
    // Sign-up just created a session. Do not skip the church step or send them back.
    const pinning = profileStepPinned(state.onboarding);
    applying = true;
    const nextSlice = { ...slice, people };
    useLedger.setState({
      units: slice.units,
      people,
      programs: slice.programs,
      entries: slice.entries,
      events: slice.events,
      registrations: slice.registrations,
      joinRequests: slice.joinRequests,
      ...(mine && !pinning
        ? {
            viewerId: mine.id,
            signedIn: true,
            books: "own" as const,
            ...(inSetup ? {} : { onboarding: "done" as const }),
          }
        : {}),
      ...(ownRequest && !mine && !inSetup && !pinning
        ? {
            pendingRequestId: ownRequest.id,
            pendingAccount: state.pendingAccount ?? {
              name: ownRequest.name,
              email: ownRequest.email,
            },
            onboarding: "pending" as const,
            signedIn: false,
          }
        : {}),
      ...(session &&
      !mine &&
      !ownRequest &&
      !pinning &&
      state.onboarding === "done" &&
      !state.signedIn
        ? {
            pendingAccount: state.pendingAccount ?? { name: session.name, email: session.email },
            onboarding: "church-id" as const,
          }
        : {}),
    });
    lastSlice = nextSlice;
    applying = false;
  };

  const changed = <T extends { id: string }>(prev: T[] | undefined, next: T[]): T[] => {
    const before = new Map((prev ?? []).map((item) => [item.id, JSON.stringify(item)]));
    return next.filter((item) => before.get(item.id) !== JSON.stringify(item));
  };

  // A poll that notices the new session can move onboarding before Continue
  // finishes. Leave the account step alone until sign-up returns.
  const pull = async () => {
    if (pulling) return;
    pulling = true;
    try {
      session = await remoteSession();
      const state = useLedger.getState();
      // Account submit is in flight, or the person came back after confirming email.
      if (state.onboarding === "account") {
        if (session) useLedger.getState().resumeSharedSession(session);
        return;
      }
      if (!session) return;
      await claimOpenSeat();
      const slice = await pullLedger();
      if (!slice) return;
      apply(slice);
    } finally {
      pulling = false;
    }
  };

  const push = async () => {
    if (!ready || applying) return;
    const raw = sliceOf(useLedger.getState());
    const people = stampSession(raw.people, session);
    const slice: LedgerSlice = {
      units: changed(lastSlice?.units, raw.units),
      people: changed(lastSlice?.people, people),
      programs: changed(lastSlice?.programs, raw.programs),
      entries: changed(lastSlice?.entries, raw.entries),
      events: changed(lastSlice?.events, raw.events),
      registrations: changed(lastSlice?.registrations, raw.registrations),
      joinRequests: changed(lastSlice?.joinRequests, raw.joinRequests),
    };
    if (Object.values(slice).every((rows) => rows.length === 0)) return;
    try {
      await pushLedger(slice, session);
      lastSlice = { ...raw, people };
    } catch (error) {
      useLedger.setState({
        notice: error instanceof Error ? error.message : "The shared books rejected that change.",
      });
    }
  };

  const empty: LedgerSlice = {
    units: [],
    people: [],
    programs: [],
    entries: [],
    events: [],
    registrations: [],
    joinRequests: [],
  };
  applying = true;
  if (useLedger.getState().books === "demo") {
    useLedger.setState({ onboarding: "welcome", signedIn: false, books: "empty", viewerId: "" });
  }
  useLedger.setState(empty);
  lastSlice = empty;
  applying = false;

  void (async () => {
    try {
      await pull();
    } catch (error) {
      useLedger.setState({
        notice: error instanceof Error ? error.message : "Could not open the shared books.",
      });
    } finally {
      ready = true;
    }
  })();

  const pullNow = () => {
    void pull().catch(() => undefined);
  };
  kickPull = pullNow;
  const unsubscribe = useLedger.subscribe((state, prev) => {
    if (prev.onboarding === "account" && state.onboarding !== "account") pullNow();
    void push();
  });
  timer = window.setInterval(() => {
    void pull().catch(() => undefined);
  }, 4000);

  return () => {
    if (kickPull === pullNow) kickPull = null;
    unsubscribe();
    window.clearInterval(timer);
  };
}
