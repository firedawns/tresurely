import { create } from "zustand";
import { persist } from "zustand/middleware";
import { ADMIN_ID, seedEntries, seedPeople, seedPrograms } from "./seed";
import type { Entry, Kind, Person, Program, View } from "./types";
import { uid } from "./money";

type Data = {
  viewerId: string;
  people: Person[];
  programs: Program[];
  entries: Entry[];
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
  dismissNotice: () => void;
  postEntry: (draft: Draft) => void;
  submitRequest: (draft: Draft) => void;
  resubmit: (id: string, draft: Draft) => void;
  approve: (id: string) => void;
  reject: (id: string) => void;
  requestChanges: (id: string, note: string) => void;
  invite: (name: string, bands: string[]) => void;
  addProgram: (name: string, band: string, budget: number) => void;
  recordGift: (programId: string, draft: GiftDraft) => void;
  submitPublicExpense: (programId: string, draft: PublicExpenseDraft) => void;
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

function blankEntry(partial: Omit<Entry, "externalName" | "taxDeductible"> & Partial<Pick<Entry, "externalName" | "taxDeductible">>): Entry {
  return { externalName: "", taxDeductible: false, ...partial };
}

function fresh(): Data {
  return {
    viewerId: ADMIN_ID,
    people: seedPeople(),
    programs: seedPrograms(),
    entries: seedEntries(),
  };
}

function pop(get: () => Ledger): { view: View; history: View[] } {
  const history = get().history;
  if (history.length === 0) return { view: { name: "home" }, history: [] };
  return { view: history[history.length - 1]!, history: history.slice(0, -1) };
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
      setViewer: (id) => set({ viewerId: id, view: { name: "home" }, history: [], notice: null }),
      dismissNotice: () => set({ notice: null }),
      postEntry: (draft) => {
        const personId = get().viewerId;
        const entry: Entry = blankEntry({ id: uid(), ...draft, status: "posted", personId, reviewNote: "" });
        const nav = pop(get);
        set({
          entries: [entry, ...get().entries],
          notice: draft.kind === "income" ? "Gift recorded." : "Expense posted.",
          ...nav,
        });
      },
      submitRequest: (draft) => {
        const entry: Entry = blankEntry({
          id: uid(),
          ...draft,
          kind: "expense",
          status: "pending",
          personId: get().viewerId,
          reviewNote: "",
        });
        const nav = pop(get);
        set({
          entries: [entry, ...get().entries],
          notice: "Sent to the treasurer for approval.",
          ...nav,
        });
      },
      resubmit: (id, draft) => {
        const nav = pop(get);
        set({
          entries: get().entries.map((entry) =>
            entry.id === id
              ? { ...entry, ...draft, kind: "expense", status: "pending", reviewNote: "" }
              : entry,
          ),
          notice: "Updated and sent back for approval.",
          ...nav,
        });
      },
      approve: (id) => {
        const nav = pop(get);
        set({
          entries: get().entries.map((entry) =>
            entry.id === id ? { ...entry, status: "posted", reviewNote: "" } : entry,
          ),
          notice: "Approved and disbursed. The program budget now includes it.",
          ...nav,
        });
      },
      reject: (id) => {
        const nav = pop(get);
        set({
          entries: get().entries.map((entry) =>
            entry.id === id ? { ...entry, status: "rejected" } : entry,
          ),
          notice: "Request declined. Nothing was taken from the budget.",
          ...nav,
        });
      },
      requestChanges: (id, note) => {
        const nav = pop(get);
        set({
          entries: get().entries.map((entry) =>
            entry.id === id ? { ...entry, status: "changes", reviewNote: note } : entry,
          ),
          notice: "Sent back for a clearer note.",
          ...nav,
        });
      },
      invite: (name, bands) => {
        const person: Person = { id: uid(), name: name.trim(), role: "member", bands };
        set({
          people: [...get().people, person],
          notice: `${person.name} can open Steward and submit against those bands.`,
          view: { name: "home" },
          history: [],
          viewerId: person.id,
        });
      },
      addProgram: (name, band, budget) => {
        const program: Program = { id: uid(), name: name.trim(), band, budget };
        set({
          programs: [...get().programs, program],
          notice: `${program.name} is open. Copy the donate link or the expense link.`,
          view: { name: "program", id: program.id },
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
        });
        set({ entries: [entry, ...get().entries] });
      },
      reset: () =>
        set({
          ...fresh(),
          view: { name: "home" },
          history: [],
          notice: "Sample books restored.",
        }),
    }),
    {
      name: "steward-ledger-v1",
      version: 2,
      skipHydration: true,
      partialize: (state) => ({
        viewerId: state.viewerId,
        people: state.people,
        programs: state.programs,
        entries: state.entries,
      }),
      migrate: (persisted) => {
        const state = persisted as {
          viewerId?: string;
          people?: Person[];
          programs?: Program[];
          entries?: Array<Partial<Entry>>;
        };
        if (!state?.entries || !state.people || !state.programs || !state.viewerId) return persisted as Data;
        return {
          viewerId: state.viewerId,
          people: state.people,
          programs: state.programs,
          entries: state.entries.map((entry) => ({
            ...(entry as Entry),
            externalName: entry.externalName ?? "",
            taxDeductible: entry.taxDeductible ?? false,
          })),
        };
      },
    },
  ),
);

export function useViewer() {
  return useLedger((s) => s.people.find((p) => p.id === s.viewerId) ?? s.people[0]!);
}

export function canSeeProgram(person: Person, program: Program): boolean {
  return person.role === "admin" || person.bands.includes(program.band);
}
