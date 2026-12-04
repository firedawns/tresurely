import { create } from "zustand";
import { persist } from "zustand/middleware";
import { approvalChain, canDecide, fundConfigValid } from "./chain";
import { uid } from "./money";
import { roleLabel } from "./select";
import {
  ADMIN_ID,
  seedEntries,
  seedEvents,
  seedPeople,
  seedPrograms,
  seedRegistrations,
} from "./seed";
import type {
  ApproverSlot,
  Entry,
  HomeMode,
  Kind,
  PaidNote,
  ParishEvent,
  Person,
  Program,
  Registration,
  Role,
  TimelineEvent,
  View,
} from "./types";

type Data = {
  viewerId: string;
  signedIn: boolean;
  homeMode: HomeMode;
  people: Person[];
  programs: Program[];
  entries: Entry[];
  events: ParishEvent[];
  registrations: Registration[];
};

type Ledger = Data & {
  view: View;
  history: View[];
  notice: string | null;
  hydrated: boolean;
  go: (view: View) => void;
  back: () => void;
  root: (view: View) => void;
  setViewer: (id: string) => void;
  signIn: (id: string) => void;
  signOut: () => void;
  setHomeMode: (mode: HomeMode) => void;
  dismissNotice: () => void;
  postEntry: (draft: Draft) => void;
  submitRequest: (draft: ClaimDraft) => void;
  resubmit: (id: string, draft: ClaimDraft) => void;
  approveStep: (id: string, comment: string) => void;
  sendBack: (id: string, reason: string) => void;
  decline: (id: string, reason: string) => void;
  /** Legacy in-app disbursement. The demo UI does not call this. */
  disburse: (id: string) => void;
  markPaid: (id: string, date: string, method: string) => void;
  invite: (name: string, role: Role, bands: string[]) => void;
  updatePerson: (id: string, patch: { name?: string; role?: Role; bands?: string[] }) => void;
  addProgram: (name: string, band: string, budget: number, primary: ApproverSlot, extraLevels: ApproverSlot[]) => void;
  updateProgram: (
    id: string,
    patch: Partial<Pick<Program, "name" | "band" | "budget" | "primary" | "extraLevels">>,
  ) => void;
  recordGift: (programId: string, draft: GiftDraft) => void;
  submitPublicExpense: (programId: string, draft: PublicExpenseDraft) => void;
  register: (eventId: string, headcount: number, note: string) => void;
  cancelRegistration: (id: string) => void;
  reset: () => void;
};

export type Draft = {
  kind: Kind;
  amount: number;
  programId: string | null;
  category: string;
  note: string;
  date: string;
};

export type ClaimDraft = Draft & {
  receiptName: string;
  receiptDataUrl: string;
};

export type GiftDraft = {
  amount: number;
  note: string;
  date: string;
  externalName: string;
};

export type PublicExpenseDraft = {
  amount: number;
  category: string;
  note: string;
  date: string;
  externalName: string;
};

function blankEntry(
  partial: Omit<Entry, "externalName" | "taxDeductible" | "receiptName" | "receiptDataUrl" | "stepIndex" | "timeline" | "paidNote"> &
    Partial<Pick<Entry, "externalName" | "taxDeductible" | "receiptName" | "receiptDataUrl" | "stepIndex" | "timeline" | "paidNote">>,
): Entry {
  return {
    externalName: "",
    taxDeductible: false,
    receiptName: "",
    receiptDataUrl: "",
    stepIndex: 0,
    timeline: [],
    paidNote: null,
    ...partial,
  };
}

function fresh(): Data {
  return {
    viewerId: ADMIN_ID,
    signedIn: false,
    homeMode: "dashboard",
    people: seedPeople(),
    programs: seedPrograms(),
    entries: seedEntries(),
    events: seedEvents(),
    registrations: seedRegistrations(),
  };
}

function pop(get: () => Ledger): { view: View; history: View[] } {
  const history = get().history;
  if (history.length === 0) return { view: { name: "home" }, history: [] };
  return { view: history[history.length - 1]!, history: history.slice(0, -1) };
}

function eventStamp(actorId: string, action: TimelineEvent["action"], comment: string, step: string): TimelineEvent {
  return { id: uid(), at: new Date().toISOString(), actorId, action, comment, step };
}

function findClaim(state: Ledger, id: string): { entry: Entry; program: Program; person: Person } | null {
  const entry = state.entries.find((item) => item.id === id);
  const person = state.people.find((item) => item.id === state.viewerId);
  const program = state.programs.find((item) => item.id === entry?.programId);
  if (!entry || !person || !program) return null;
  return { entry, program, person };
}

export const useLedger = create<Ledger>()(
  persist(
    (set, get) => ({
      ...fresh(),
      view: { name: "home" },
      history: [],
      notice: null,
      hydrated: false,
      go: (view) => set({ history: [...get().history, get().view], view, notice: null }),
      back: () => {
        const history = get().history;
        if (history.length === 0) {
          set({ view: { name: "home" }, notice: null });
          return;
        }
        set({ view: history[history.length - 1]!, history: history.slice(0, -1), notice: null });
      },
      root: (view) => set({ view, history: [], notice: null }),
      setViewer: (id) => set({ viewerId: id, signedIn: true, view: { name: "home" }, history: [], notice: null }),
      signIn: (id) => set({ viewerId: id, signedIn: true, view: { name: "home" }, history: [], notice: null }),
      signOut: () => set({ signedIn: false, view: { name: "home" }, history: [], notice: null }),
      setHomeMode: (homeMode) => set({ homeMode }),
      dismissNotice: () => set({ notice: null }),
      postEntry: (draft) => {
        const personId = get().viewerId;
        const entry = blankEntry({ id: uid(), ...draft, status: "posted", personId, reviewNote: "" });
        const nav = pop(get);
        set({
          entries: [entry, ...get().entries],
          notice: draft.kind === "income" ? "Gift recorded in the parish books." : "Expense posted.",
          ...nav,
        });
      },
      submitRequest: (draft) => {
        const personId = get().viewerId;
        const entry = blankEntry({
          id: uid(),
          ...draft,
          kind: "expense",
          status: "pending",
          personId,
          reviewNote: "",
          stepIndex: 0,
          timeline: [eventStamp(personId, "submitted", draft.note, "Submitted")],
        });
        const nav = pop(get);
        set({
          entries: [entry, ...get().entries],
          notice: "Claim sent to the fund approver.",
          ...nav,
        });
      },
      resubmit: (id, draft) => {
        const personId = get().viewerId;
        const nav = pop(get);
        set({
          entries: get().entries.map((entry) =>
            entry.id === id
              ? {
                  ...entry,
                  ...draft,
                  kind: "expense",
                  status: "pending",
                  reviewNote: "",
                  stepIndex: 0,
                  paidNote: null,
                  timeline: [...entry.timeline, eventStamp(personId, "resubmitted", draft.note, "Resubmitted")],
                }
              : entry,
          ),
          notice: "Updated and sent back to the first approver.",
          ...nav,
        });
      },
      approveStep: (id, comment) => {
        const state = get();
        const found = findClaim(state, id);
        if (!found) return;
        const gate = canDecide(found.person, found.entry, found.program);
        if (!gate.ok) {
          set({ notice: gate.reason });
          return;
        }
        const steps = approvalChain(found.program);
        const step = steps[found.entry.stepIndex];
        const last = found.entry.stepIndex >= steps.length - 1;
        const nav = pop(get);
        set({
          entries: state.entries.map((entry) =>
            entry.id === id
              ? {
                  ...entry,
                  status: last ? "approved" : "pending",
                  stepIndex: last ? entry.stepIndex : entry.stepIndex + 1,
                  reviewNote: "",
                  timeline: [
                    ...entry.timeline,
                    eventStamp(found.person.id, "approved", comment.trim(), step?.label ?? "Approval"),
                  ],
                }
              : entry,
          ),
          notice: last
            ? "Approved — paid outside the app."
            : `Passed to ${steps[found.entry.stepIndex + 1]?.label ?? "the next approver"}.`,
          ...nav,
        });
      },
      sendBack: (id, reason) => {
        const state = get();
        const found = findClaim(state, id);
        if (!found) return;
        const gate = canDecide(found.person, found.entry, found.program);
        if (!gate.ok) {
          set({ notice: gate.reason });
          return;
        }
        const trimmed = reason.trim();
        if (!trimmed) return;
        const step = approvalChain(found.program)[found.entry.stepIndex];
        const nav = pop(get);
        set({
          entries: state.entries.map((entry) =>
            entry.id === id
              ? {
                  ...entry,
                  status: "changes",
                  reviewNote: trimmed,
                  timeline: [...entry.timeline, eventStamp(found.person.id, "returned", trimmed, step?.label ?? "Approval")],
                }
              : entry,
          ),
          notice: "Sent back with a reason.",
          ...nav,
        });
      },
      decline: (id, reason) => {
        const state = get();
        const found = findClaim(state, id);
        if (!found) return;
        const gate = canDecide(found.person, found.entry, found.program);
        if (!gate.ok) {
          set({ notice: gate.reason });
          return;
        }
        const trimmed = reason.trim();
        if (!trimmed) return;
        const step = approvalChain(found.program)[found.entry.stepIndex];
        const nav = pop(get);
        set({
          entries: state.entries.map((entry) =>
            entry.id === id
              ? {
                  ...entry,
                  status: "rejected",
                  reviewNote: trimmed,
                  timeline: [...entry.timeline, eventStamp(found.person.id, "rejected", trimmed, step?.label ?? "Approval")],
                }
              : entry,
          ),
          notice: "Claim rejected. Nothing is paid.",
          ...nav,
        });
      },
      disburse: (id) => {
        const nav = pop(get);
        set({
          entries: get().entries.map((entry) =>
            entry.id === id ? { ...entry, status: "posted", reviewNote: "" } : entry,
          ),
          notice: "Recorded as an in-app disbursement.",
          ...nav,
        });
      },
      markPaid: (id, date, method) => {
        const state = get();
        const person = state.people.find((item) => item.id === state.viewerId);
        const entry = state.entries.find((item) => item.id === id);
        if (!person || !entry) return;
        if (person.role !== "treasurer") {
          set({ notice: "Only the treasurer marks a claim paid." });
          return;
        }
        if (entry.status !== "approved") {
          set({ notice: "Mark paid only after the treasurer has approved." });
          return;
        }
        if (entry.personId === person.id) {
          set({ notice: "The treasurer cannot mark their own claim paid." });
          return;
        }
        const trimmed = method.trim();
        if (!date || !trimmed) return;
        const note: PaidNote = { date, method: trimmed, byId: person.id, at: new Date().toISOString() };
        set({
          entries: state.entries.map((item) =>
            item.id === id
              ? {
                  ...item,
                  paidNote: note,
                  timeline: [...item.timeline, eventStamp(person.id, "marked_paid", trimmed, "Marked as paid")],
                }
              : item,
          ),
          notice: "Marked as paid. The money still moved outside Steward.",
        });
      },
      invite: (name, role, bands) => {
        const person: Person = { id: uid(), name: name.trim(), role, bands };
        set({
          people: [...get().people, person],
          notice: `${person.name} added as ${roleLabel(role)}. Switch person to open Steward as them.`,
        });
      },
      updatePerson: (id, patch) => {
        const people = get().people;
        const nextRole = patch.role;
        if (nextRole && nextRole !== "admin") {
          const admins = people.filter((person) => person.role === "admin" && person.id !== id);
          if (admins.length === 0 && people.find((person) => person.id === id)?.role === "admin") {
            set({ notice: "Keep at least one admin." });
            return;
          }
        }
        set({
          people: people.map((person) => (person.id === id ? { ...person, ...patch, name: patch.name?.trim() || person.name } : person)),
          notice: "Person updated.",
        });
      },
      addProgram: (name, band, budget, primary, extraLevels) => {
        const draft = { primary, extraLevels: extraLevels.slice(0, 2) };
        if (!fundConfigValid(draft, get().people)) {
          set({ notice: "Each level needs an approver and a different backup." });
          return;
        }
        const program: Program = { id: uid(), name: name.trim(), band, budget, ...draft };
        set({
          programs: [...get().programs, program],
          notice: `${program.name} is open.`,
          view: { name: "program", id: program.id },
          history: [],
        });
      },
      updateProgram: (id, patch) => {
        const current = get().programs.find((program) => program.id === id);
        if (!current) return;
        const next: Program = {
          ...current,
          ...patch,
          name: patch.name?.trim() || current.name,
          extraLevels: (patch.extraLevels ?? current.extraLevels).slice(0, 2),
        };
        if (!fundConfigValid(next, get().people)) {
          set({ notice: "Each level needs an approver and a different backup." });
          return;
        }
        set({
          programs: get().programs.map((program) => (program.id === id ? next : program)),
          notice: "Fund saved.",
          view: { name: "program", id },
          history: [],
        });
      },
      recordGift: (programId, draft) => {
        const entry = blankEntry({
          id: uid(),
          kind: "income",
          amount: draft.amount,
          programId,
          category: "Donation",
          note: draft.note,
          date: draft.date,
          status: "posted",
          personId: "link",
          reviewNote: "",
          externalName: draft.externalName.trim(),
          taxDeductible: true,
        });
        set({ entries: [entry, ...get().entries] });
      },
      submitPublicExpense: (programId, draft) => {
        const entry = blankEntry({
          id: uid(),
          kind: "expense",
          amount: draft.amount,
          programId,
          category: draft.category,
          note: draft.note,
          date: draft.date,
          status: "pending",
          personId: "link",
          reviewNote: "",
          externalName: draft.externalName.trim(),
          stepIndex: 0,
          timeline: [eventStamp("link", "submitted", draft.note, "Submitted")],
        });
        set({ entries: [entry, ...get().entries] });
      },
      register: (eventId, headcount, note) => {
        const personId = get().viewerId;
        const count = Math.max(1, Math.min(20, Math.round(headcount)));
        const existing = get().registrations.find((item) => item.eventId === eventId && item.personId === personId);
        const row: Registration = {
          id: existing?.id ?? uid(),
          eventId,
          personId,
          headcount: count,
          note: note.trim(),
          at: new Date().toISOString(),
        };
        set({
          registrations: existing
            ? get().registrations.map((item) => (item.id === existing.id ? row : item))
            : [...get().registrations, row],
          notice: existing ? "Registration updated." : "You are registered.",
        });
      },
      cancelRegistration: (id) => {
        set({
          registrations: get().registrations.filter((item) => item.id !== id),
          notice: "Registration removed.",
        });
      },
      reset: () => {
        const signedIn = get().signedIn;
        const homeMode = get().homeMode;
        const viewerId = get().people.some((person) => person.id === get().viewerId) ? get().viewerId : ADMIN_ID;
        set({
          ...fresh(),
          signedIn,
          homeMode,
          viewerId,
          view: { name: "home" },
          history: [],
          notice: "Sample parish restored.",
        });
      },
    }),
    {
      name: "steward-ledger-v1",
      version: 3,
      skipHydration: true,
      partialize: (state) => ({
        viewerId: state.viewerId,
        signedIn: state.signedIn,
        homeMode: state.homeMode,
        people: state.people,
        programs: state.programs,
        entries: state.entries,
        events: state.events,
        registrations: state.registrations,
      }),
      merge: (persisted, current) => {
        const saved = persisted as Partial<Data> | undefined;
        if (!saved?.people || !saved.programs || !saved.entries || !saved.viewerId) return current;
        return {
          ...current,
          viewerId: saved.viewerId,
          signedIn: saved.signedIn ?? false,
          homeMode: saved.homeMode ?? "dashboard",
          people: saved.people,
          programs: saved.programs,
          entries: saved.entries,
          events: saved.events ?? seedEvents(),
          registrations: saved.registrations ?? [],
        };
      },
      migrate: (persisted, version) => {
        if (version < 3) return fresh();
        return persisted as Data;
      },
    },
  ),
);

export function useViewer() {
  return useLedger((s) => s.people.find((p) => p.id === s.viewerId) ?? s.people[0]!);
}

export function canSeeProgram(person: Person, program: Program): boolean {
  if (person.role === "admin" || person.role === "treasurer") return true;
  if (person.bands.includes(program.band)) return true;
  const ids = [program.primary.approverId, program.primary.backupId];
  for (const level of program.extraLevels) ids.push(level.approverId, level.backupId);
  return ids.includes(person.id);
}
