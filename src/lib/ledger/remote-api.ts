import { readableAuthError } from "./auth-error";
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

export type RemoteSession = { userId: string; email: string };

function asUnit(row: { id: string; name: string; kind: string; code: string; city: string }): DirectoryUnit {
  return { unitId: row.id, name: row.name, kind: row.kind as DirectoryUnit["kind"], code: row.code, city: row.city ?? "" };
}

export async function remoteSession(): Promise<RemoteSession | null> {
  const db = supabase();
  if (!db) return null;
  const { data } = await db.auth.getSession();
  const user = data.session?.user;
  if (!user?.email) return null;
  return { userId: user.id, email: user.email };
}

export async function signUpWithPassword(name: string, email: string, password: string): Promise<string | null> {
  const db = supabase();
  if (!db) return "Supabase is not configured.";
  const { error } = await db.auth.signUp({
    email: email.trim(),
    password,
    options: { data: { name: name.trim() } },
  });
  if (error) return readableAuthError(error);
  const session = await remoteSession();
  if (!session) return "Check your email to confirm the account, or turn off email confirmation for this demo.";
  return null;
}

export async function signInWithPassword(email: string, password: string): Promise<string | null> {
  const db = supabase();
  if (!db) return "Supabase is not configured.";
  const { error } = await db.auth.signInWithPassword({ email: email.trim(), password });
  return readableAuthError(error);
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
  return data.map((row) => asUnit(row as { id: string; name: string; kind: string; code: string; city: string }));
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
  const failed = [units, people, funds, entries, events, registrations, requests].find((result) => result.error);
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

async function uploadReceipt(entryId: string, dataUrl: string, name: string): Promise<string | null> {
  const db = supabase();
  if (!db || !dataUrl.startsWith("data:")) return null;
  const match = /^data:([^;]+);base64,(.*)$/.exec(dataUrl);
  if (!match) return null;
  const bytes = Uint8Array.from(atob(match[2] ?? ""), (char) => char.charCodeAt(0));
  const path = `${entryId}/${name || "receipt"}`;
  const { error } = await db.storage.from("receipts").upload(path, bytes, { contentType: match[1], upsert: true });
  if (error) return null;
  return path;
}

export async function pushLedger(slice: LedgerSlice, session: RemoteSession | null): Promise<void> {
  const db = supabase();
  if (!db) return;
  const people = stampSession(slice.people, session);
  const entries = [];
  for (const entry of slice.entries) {
    let next = entry;
    if (entry.receiptDataUrl.startsWith("data:")) {
      const path = await uploadReceipt(entry.id, entry.receiptDataUrl, entry.receiptName || "receipt");
      if (path) next = { ...entry, receiptDataUrl: path };
    }
    entries.push(next);
  }
  const writes: Array<PromiseLike<{ error: { message: string } | null }>> = [];
  if (slice.units.length) writes.push(db.from("units").upsert(slice.units.map(unitToRow)));
  if (people.length) writes.push(db.from("people").upsert(people.map(personToRow)));
  if (slice.programs.length) writes.push(db.from("funds").upsert(slice.programs.map(fundToRow)));
  if (entries.length) writes.push(db.from("entries").upsert(entries.map(entryToRow)));
  if (slice.events.length) writes.push(db.from("parish_events").upsert(slice.events.map(eventToRow)));
  if (slice.registrations.length) writes.push(db.from("registrations").upsert(slice.registrations.map(registrationToRow)));
  if (slice.joinRequests.length) writes.push(db.from("join_requests").upsert(slice.joinRequests.map(joinToRow)));
  const results = await Promise.all(writes);
  const error = results.find((result) => result.error)?.error;
  if (error) throw new Error(error.message);
}

export async function insertJoinRequest(request: JoinRequest): Promise<string | null> {
  const db = supabase();
  if (!db) return "Supabase is not configured.";
  const { error } = await db.from("join_requests").insert(joinToRow(request));
  return error ? error.message : null;
}
