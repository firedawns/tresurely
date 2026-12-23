import { readableAuthError, signUpFailureMessage, thrownAuthMessage } from "./auth-error";
import { emailOk, normalizeEmail } from "./setup";
import type { DirectoryUnit } from "./directory";
import type { JoinRequest } from "./types";
import {
  entryFromRow,
  entryToRow,
  eventFromRow,
  eventToRow,
  fundFromRow,
  fundToRow,
  joinFromRow,
  joinToRow,
  personFromRow,
  personToRow,
  registrationFromRow,
  registrationToRow,
  stampSession,
  unitFromRow,
  unitToRow,
  type LedgerSlice,
} from "./remote-map";
import { supabase, supabaseConfigured } from "@/lib/supabase/client";

export type RemoteSession = { userId: string; email: string; name: string };

function accountName(user: {
  email?: string | null;
  user_metadata?: Record<string, unknown> | null;
}): string {
  const meta = user.user_metadata ?? {};
  const full = typeof meta.full_name === "string" ? meta.full_name.trim() : "";
  const named = typeof meta.name === "string" ? meta.name.trim() : "";
  if (full) return full;
  if (named) return named;
  const local = (user.email ?? "").split("@")[0]?.trim() ?? "";
  return local || "Member";
}

function asUnit(row: {
  id: string;
  name: string;
  kind: string;
  code: string;
  city: string;
}): DirectoryUnit {
  return {
    unitId: row.id,
    name: row.name,
    kind: row.kind as DirectoryUnit["kind"],
    code: row.code,
    city: row.city ?? "",
  };
}

export async function remoteSession(): Promise<RemoteSession | null> {
  const db = supabase();
  if (!db) return null;
  const { data } = await db.auth.getSession();
  const user = data.session?.user;
  if (!user?.email) return null;
  return { userId: user.id, email: normalizeEmail(user.email), name: accountName(user) };
}

const SIGN_UP_WAIT_MS = 20_000;
const SIGN_UP_FAILED_FALLBACK = "Could not create the account. Check the connection and try again.";

function withTimeout<T>(promise: Promise<T>, ms: number): Promise<T> {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(
      () =>
        reject(new Error("Could not reach the shared books. Check the connection and try again.")),
      ms,
    );
    promise.then(
      (value) => {
        clearTimeout(timer);
        resolve(value);
      },
      (error: unknown) => {
        clearTimeout(timer);
        reject(error instanceof Error ? error : new Error(SIGN_UP_FAILED_FALLBACK));
      },
    );
  });
}

export async function signUpWithPassword(
  name: string,
  email: string,
  password: string,
): Promise<string | null> {
  const db = supabase();
  if (!db) return "Supabase is not configured.";
  const trimmedName = name.trim();
  const trimmedEmail = normalizeEmail(email);
  if (!trimmedName || !emailOk(trimmedEmail)) return "Add your name and a real email.";
  try {
    const { data, error } = await withTimeout(
      db.auth.signUp({
        email: trimmedEmail,
        password,
        options: { data: { name: trimmedName } },
      }),
      SIGN_UP_WAIT_MS,
    );
    const identities = data.user?.identities;
    const duplicate = Array.isArray(identities) && identities.length === 0;
    let hasSession = Boolean(data.session);
    if (!error && !hasSession && !duplicate) {
      try {
        hasSession = Boolean(await remoteSession());
      } catch {
        hasSession = false;
      }
    }
    return signUpFailureMessage(error, identities, hasSession);
  } catch (caught) {
    return thrownAuthMessage(caught);
  }
}

export async function signInWithPassword(email: string, password: string): Promise<string | null> {
  const db = supabase();
  if (!db) return "Supabase is not configured.";
  try {
    const { error } = await db.auth.signInWithPassword({ email: normalizeEmail(email), password });
    return readableAuthError(error);
  } catch (caught) {
    return thrownAuthMessage(caught, "Could not sign in. Check the connection and try again.");
  }
}

export async function signOutRemote(): Promise<void> {
  await supabase()?.auth.signOut();
}

export async function lookupChurch(code: string): Promise<DirectoryUnit | null> {
  if (!supabaseConfigured()) return null;
  const db = supabase();
  if (!db) return null;
  const { data, error } = await db.rpc("lookup_church", { church_code: code });
  if (error || !Array.isArray(data) || data.length === 0) return null;
  return asUnit(data[0] as { id: string; name: string; kind: string; code: string; city: string });
}

export async function searchChurches(name: string, city: string): Promise<DirectoryUnit[]> {
  const db = supabase();
  if (!db) return [];
  const { data, error } = await db.rpc("search_churches", { church_name: name, church_city: city });
  if (error || !Array.isArray(data)) return [];
  return data.map((row) =>
    asUnit(row as { id: string; name: string; kind: string; code: string; city: string }),
  );
}

export async function pullLedger(): Promise<LedgerSlice | null> {
  const db = supabase();
  if (!db) return null;
  const [units, people, funds, entries, events, registrations, requests] = await Promise.all([
    db.from("units").select("*"),
    db.from("people").select("*"),
    db.from("funds").select("*"),
    db.from("entries").select("*"),
    db.from("parish_events").select("*"),
    db.from("registrations").select("*"),
    db.from("join_requests").select("*"),
  ]);
  const failed = [units, people, funds, entries, events, registrations, requests].find(
    (result) => result.error,
  );
  if (failed?.error) throw new Error(failed.error.message);
  return {
    units: (units.data ?? []).map((row) => unitFromRow(row)),
    people: (people.data ?? []).map((row) => personFromRow(row)),
    programs: (funds.data ?? []).map((row) => fundFromRow(row)),
    entries: (entries.data ?? []).map((row) => entryFromRow(row)),
    events: (events.data ?? []).map((row) => eventFromRow(row)),
    registrations: (registrations.data ?? []).map((row) => registrationFromRow(row)),
    joinRequests: (requests.data ?? []).map((row) => joinFromRow(row)),
  };
}

async function uploadReceipt(
  entryId: string,
  dataUrl: string,
  name: string,
): Promise<string | null> {
  const db = supabase();
  if (!db || !dataUrl.startsWith("data:")) return null;
  const match = /^data:([^;]+);base64,(.*)$/.exec(dataUrl);
  if (!match) return null;
  const bytes = Uint8Array.from(atob(match[2] ?? ""), (char) => char.charCodeAt(0));
  const path = `${entryId}/${name || "receipt"}`;
  const { error } = await db.storage
    .from("receipts")
    .upload(path, bytes, { contentType: match[1], upsert: true });
  if (error) return null;
  return path;
}

export async function pushLedger(slice: LedgerSlice, session: RemoteSession | null): Promise<void> {
  const db = supabase();
  if (!db) return;
  const people = stampSession(slice.people, session);
  const entries: typeof slice.entries = [];
  for (const entry of slice.entries) {
    let next = entry;
    if (entry.receiptDataUrl.startsWith("data:")) {
      const path = await uploadReceipt(
        entry.id,
        entry.receiptDataUrl,
        entry.receiptName || "receipt",
      );
      if (path) next = { ...entry, receiptDataUrl: path };
    }
    entries.push(next);
  }
  // Write parents before children. A parallel upsert can insert people before
  // their church exists, which is one way a signed-in account ends up with no rows.
  const writes: Array<{ run: () => PromiseLike<{ error: { message: string } | null }> }> = [];
  if (slice.units.length) writes.push({ run: () => db.from("units").upsert(slice.units.map(unitToRow)) });
  if (people.length) writes.push({ run: () => db.from("people").upsert(people.map(personToRow)) });
  if (slice.programs.length) writes.push({ run: () => db.from("funds").upsert(slice.programs.map(fundToRow)) });
  if (entries.length) writes.push({ run: () => db.from("entries").upsert(entries.map(entryToRow)) });
  if (slice.events.length)
    writes.push({ run: () => db.from("parish_events").upsert(slice.events.map(eventToRow)) });
  if (slice.registrations.length)
    writes.push({ run: () => db.from("registrations").upsert(slice.registrations.map(registrationToRow)) });
  if (slice.joinRequests.length)
    writes.push({ run: () => db.from("join_requests").upsert(slice.joinRequests.map(joinToRow)) });
  for (const write of writes) {
    const result = await write.run();
    if (result.error) throw new Error(result.error.message);
  }
}

export async function claimInvite(token: string, name: string, email: string): Promise<string | null> {
  const db = supabase();
  if (!db) return null;
  const { data, error } = await db.rpc("claim_invite", {
    invite_token: token,
    person_name: name,
    person_email: email,
  });
  if (error) return null;
  return typeof data === "string" ? data : null;
}

export async function claimOpenSeat(): Promise<string | null> {
  const db = supabase();
  if (!db) return null;
  const { data, error } = await db.rpc("claim_open_seat");
  if (error) return null;
  return typeof data === "string" ? data : null;
}

export async function lookupInvite(token: string): Promise<{
  id: string;
  name: string;
  email: string;
  unitId: string;
  inviteAccepted: boolean;
} | null> {
  const db = supabase();
  if (!db) return null;
  const { data, error } = await db.rpc("lookup_invite", { invite_token: token });
  if (error || !data || typeof data !== "object") return null;
  const row = data as { id?: string; name?: string; email?: string; unit_id?: string; invite_accepted?: boolean };
  if (!row.id) return null;
  return {
    id: row.id,
    name: row.name ?? "",
    email: row.email ?? "",
    unitId: row.unit_id ?? "",
    inviteAccepted: Boolean(row.invite_accepted),
  };
}

export async function insertJoinRequest(request: JoinRequest): Promise<string | null> {
  const db = supabase();
  if (!db) return "Supabase is not configured.";
  const { error } = await db.from("join_requests").insert(joinToRow(request));
  return error ? error.message : null;
}
