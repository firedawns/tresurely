import { create } from "zustand";
import { persist } from "zustand/middleware";
import { placeClaim, repairPrograms, withDefaultApprover } from "./approver";
import { ensureGeneralFundIn, findGeneralFund } from "./general-expense";
import type { IntendedUse } from "./roles";
import { makeChurchCode } from "./church-id";
import { localDirectory } from "./directory";
import { insertJoinRequest, lookupChurch, signOutRemote } from "./remote-api";
import { supabaseConfigured } from "@/lib/supabase/client";
import { approvalChain, canDecide, fundConfigValid } from "./chain";
import { inviteSecret, uid } from "./money";
import { roleLabel } from "./select";
import {
  canAddChurch,
  canAddFund,
  canManageFund,
  canSeeProgram,
  fundAcceptsClaims,
  isInSubtree,
  treasurerCovers,
} from "./scope";
import {
  ADMIN_ID,
  seedEntries,
  seedEvents,
  seedPeople,
  seedPrograms,
  seedRegistrations,
  seedUnits,
} from "./seed";
import { blankMeta, emailOk, nextStep, STORAGE_VERSION, type BooksKind, type OnboardingStep } from "./setup";
import type {
  ApproverSlot,
  Entry,
  HomeMode,
  Kind,
  PaidNote,
  ParishEvent,
  Person,
  Program,
  JoinRequest,
  Registration,
  Role,
  TimelineEvent,
  Unit,
  View,
} from "./types";

type Data = {
  viewerId: string;
  signedIn: boolean;
  homeMode: HomeMode;
  units: Unit[];
  people: Person[];
  programs: Program[];
  entries: Entry[];
  events: ParishEvent[];
  registrations: Registration[];
  onboarding: OnboardingStep;
  currency: string;
  checklistDismissed: boolean;
  books: BooksKind;
  pendingAccount: { name: string; email: string; intendedUse?: IntendedUse } | null;
  pendingRequestId: string | null;
  issuedCode: string | null;
  joinRequests: JoinRequest[];
};

export type FundInput = {
  name: string;
  purpose: string;
  band: string;
  budget: number;
  unitId: string;
  primary: ApproverSlot;
  extraLevels: ApproverSlot[];
  coordinatorId: string | null;
  memberIds?: string[];
};

export type ChurchInput = {
  name: string;
  leaderId?: string;
  leaderName?: string;
  leaderEmail?: string;
};

export type StarterFundInput = {
  name: string;
  purpose: string;
  budget: number;
  closesOn: string;
};

export type InviteInput = {
  name: string;
  email: string;
  role: Role;
  fundId?: string;
  unitId?: string;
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
  addProgram: (input: FundInput) => void;
  updateProgram: (
    id: string,
    patch: Partial<
      Pick<Program, "name" | "purpose" | "band" | "budget" | "unitId" | "primary" | "extraLevels" | "coordinatorId" | "closed" | "memberIds">
    >,
  ) => void;
  addChurch: (input: ChurchInput) => string | null;
  addUnitPerson: (name: string, role: Role, unitId: string) => string | null;
  startSetup: () => void;
  saveAccount: (name: string, email: string) => void;
  saveIntendedUse: (intendedUse: IntendedUse) => void;
  resumeSharedSession: (session: { name: string; email: string; userId: string }) => void;
  saveOrg: (input: { name: string; city: string; kind: Unit["kind"]; currency: string; craNumber: string }) => void;
  submitChurchId: (code: string) => void;
  startNewOrg: () => void;
  requestJoin: (code: string) => void;
  checkJoinRequest: () => void;
  backToChurchId: () => void;
  openLeaderSignIn: () => void;
  returnToRequest: () => void;
  addSetupUnit: (input: { name: string; city: string; kind: Unit["kind"]; parentId: string; leaderName: string; leaderEmail: string }) => string | null;
  decideJoinRequest: (id: string, decision: { status: "approved"; role: Role; fundId: string | null } | { status: "declined" }) => void;
  skipOnboarding: () => void;
  createStarterFund: (input: StarterFundInput) => string | null;
  inviteSomeone: (input: InviteInput) => string | null;
  acceptInvite: (personId: string) => boolean;
  completeJoin: (personId: string, name: string, email: string) => boolean;
  setOpeningBalance: (programId: string, amount: number, date: string) => void;
  loadDemo: () => void;
  clearAll: () => void;
  dismissChecklist: () => void;
  recordGift: (programId: string, draft: GiftDraft) => void;
  submitPublicExpense: (programId: string, draft: PublicExpenseDraft) => boolean;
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
    viewerId: "",
    signedIn: false,
    homeMode: "dashboard",
    units: [],
    people: [],
    programs: [],
    entries: [],
    events: [],
    registrations: [],
    joinRequests: [],
    ...blankMeta(),
  };
}

function demoBooks(): Data {
  return {
    viewerId: ADMIN_ID,
    signedIn: false,
    homeMode: "dashboard",
    units: seedUnits(),
    people: seedPeople(),
    programs: seedPrograms(),
    entries: seedEntries(),
    events: seedEvents(),
    registrations: seedRegistrations(),
    onboarding: "done",
    currency: "CAD",
    checklistDismissed: true,
    books: "demo",
    pendingAccount: null,
    pendingRequestId: null,
    issuedCode: null,
    joinRequests: [],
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

function viewerOf(state: Ledger): Person | undefined {
  return state.people.find((item) => item.id === state.viewerId);
}

function findClaim(state: Ledger, id: string): { entry: Entry; program: Program; person: Person } | null {
  const entry = state.entries.find((item) => item.id === id);
  const person = viewerOf(state);
  const program = state.programs.find((item) => item.id === entry?.programId);
  if (!entry || !person || !program) return null;
  if (!canSeeProgram(person, program, state.units)) return null;
  return { entry, program, person };
}

function peopleInScope(state: Ledger, ids: string[], rootId: string): boolean {
  return ids.every((id) => {
    const person = state.people.find((item) => item.id === id);
    return Boolean(person && isInSubtree(state.units, rootId, person.unitId));
  });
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
      signIn: (id) => {
        const person = get().people.find((item) => item.id === id);
        if (!person || person.inviteAccepted === false) {
          set({ notice: "Open the invite link to join. Picking a name is for people who already joined." });
          return;
        }
        set({ viewerId: id, signedIn: true, view: { name: "home" }, history: [], notice: null });
      },
      signOut: () => {
        if (supabaseConfigured()) void signOutRemote();
        set({ signedIn: false, viewerId: "", view: { name: "home" }, history: [], notice: null });
      },
      setHomeMode: (homeMode) => set({ homeMode }),
      dismissNotice: () => set({ notice: null }),
      postEntry: (draft) => {
        const state = get();
        const viewer = viewerOf(state);
        if (!viewer || (viewer.role !== "treasurer" && viewer.role !== "admin" && viewer.role !== "church_leader")) {
          set({ notice: "Only the treasurer records a gift." });
          return;
        }
        if (draft.programId) {
          const program = state.programs.find((item) => item.id === draft.programId);
          if (!program || !canSeeProgram(viewer, program, state.units)) {
            set({ notice: "That fund is outside your church." });
            return;
          }
        }
        const entry = blankEntry({
          id: uid(),
          ...draft,
          status: "posted",
          personId: viewer.id,
          reviewNote: "",
          unitId: draft.programId ? undefined : viewer.unitId,
        });
        const nav = pop(get);
        set({
          entries: [entry, ...get().entries],
          notice: draft.kind === "income" ? "Gift recorded in the parish books." : "Expense posted.",
          ...nav,
        });
      },
      submitRequest: (draft) => {
        const state = get();
        const viewer = viewerOf(state);
        let programs = state.programs;
        let program = programs.find((item) => item.id === draft.programId);
        if (viewer && !draft.programId) {
          program = findGeneralFund(programs, viewer.unitId);
          if (!program && canAddFund(viewer)) {
            const ensured = ensureGeneralFundIn(programs, viewer.unitId, state.people, state.units);
            programs = ensured.programs;
            program = ensured.fund;
          }
        }
        if (!viewer || !program || !canSeeProgram(viewer, program, state.units)) {
          set({
            notice: draft.programId
              ? "That fund is not open for you."
              : "Ask the treasurer to open general reimbursements, then submit this expense.",
          });
          return;
        }
        if (!fundAcceptsClaims(program)) {
          set({ notice: "This fund is closed." });
          return;
        }
        const drafted = blankEntry({
          id: uid(),
          ...draft,
          kind: "expense",
          status: "pending",
          personId: viewer.id,
          reviewNote: "",
          stepIndex: 0,
          timeline: [eventStamp(viewer.id, "submitted", draft.note, "Submitted")],
        });
        const placed = placeClaim(viewer, program, approvalChain(program), state.people, state.units);
        const entry = {
          ...drafted,
          programId: program.id,
          stepIndex: placed.stepIndex,
          escalatedToId: placed.escalatedToId,
          needsSecondApprover: placed.needsSecondApprover,
          timeline: placed.note
            ? [...drafted.timeline, eventStamp(viewer.id, "escalated", placed.note, "Escalated")]
            : drafted.timeline,
        };
        const nav = pop(get);
        set({
          programs,
          entries: [entry, ...get().entries],
          notice: placed.needsSecondApprover
            ? "Needs a second approver. Invite a treasurer or an admin."
            : placed.escalatedToId
              ? "Escalated one level up. You cannot approve your own claim."
              : "Claim sent to the fund approver.",
          ...nav,
        });
      },
      resubmit: (id, draft) => {
        const state = get();
        const viewer = viewerOf(state);
        const current = state.entries.find((entry) => entry.id === id);
        const program = state.programs.find((item) => item.id === (draft.programId ?? current?.programId));
        if (!viewer || !current || current.personId !== viewer.id || !program || !canSeeProgram(viewer, program, state.units)) {
          set({ notice: "That claim is not yours to update." });
          return;
        }
        if (!fundAcceptsClaims(program)) {
          set({ notice: "This fund is closed." });
          return;
        }
        const nav = pop(get);
        set({
          entries: state.entries.map((entry) =>
            entry.id === id
              ? {
                  ...entry,
                  ...draft,
                  kind: "expense",
                  status: "pending",
                  reviewNote: "",
                  stepIndex: 0,
                  paidNote: null,
                  timeline: [...entry.timeline, eventStamp(viewer.id, "resubmitted", draft.note, "Resubmitted")],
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
        const gate = canDecide(found.person, found.entry, found.program, state.units, state.people);
        if (!gate.ok) {
          set({ notice: gate.reason });
          return;
        }
        const steps = approvalChain(found.program);
        const step = steps[found.entry.stepIndex];
        const last = Boolean(found.entry.escalatedToId) || found.entry.stepIndex >= steps.length - 1;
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
        const gate = canDecide(found.person, found.entry, found.program, state.units, state.people);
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
        const gate = canDecide(found.person, found.entry, found.program, state.units, state.people);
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
        const program = state.programs.find((item) => item.id === entry?.programId);
        if (!person || !entry || !program) return;
        if (!treasurerCovers(person, program, state.units)) {
          set({ notice: "Only the treasurer for this church marks a claim paid." });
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
          notice: "Marked as paid. The money still moved outside Tresurely.",
        });
      },
      invite: (name, role, bands) => {
        const state = get();
        const viewer = viewerOf(state);
        if (!viewer || viewer.role !== "admin") {
          set({ notice: "Only an admin adds people." });
          return;
        }
        const person: Person = { id: uid(), name: name.trim(), role, bands, unitId: viewer.unitId };
        if (!person.name) return;
        set({
          people: [...state.people, person],
          notice: `${person.name} added as ${roleLabel(role)}. Switch person to open Tresurely as them.`,
        });
      },
      updatePerson: (id, patch) => {
        const state = get();
        const viewer = viewerOf(state);
        const people = state.people;
        const target = people.find((person) => person.id === id);
        if (!viewer || viewer.role !== "admin" || !target || !isInSubtree(state.units, viewer.unitId, target.unitId)) {
          set({ notice: "That person is outside your church." });
          return;
        }
        const nextRole = patch.role;
        if (nextRole && nextRole !== "admin") {
          const admins = people.filter((person) => person.role === "admin" && person.id !== id);
          if (admins.length === 0 && target.role === "admin") {
            set({ notice: "Keep at least one admin." });
            return;
          }
        }
        set({
          people: people.map((person) => (person.id === id ? { ...person, ...patch, name: patch.name?.trim() || person.name } : person)),
          notice: "Person updated.",
        });
      },
      addProgram: (input) => {
        const state = get();
        const viewer = viewerOf(state);
        if (!viewer || !canAddFund(viewer)) {
          set({ notice: "You cannot open a fund at this level." });
          return;
        }
        const unitId = viewer.role === "church_leader" ? viewer.unitId : input.unitId;
        if (!isInSubtree(state.units, viewer.unitId, unitId)) {
          set({ notice: "That church is outside your level." });
          return;
        }
        const name = input.name.trim();
        const purpose = input.purpose.trim();
        if (!name || !purpose) {
          set({ notice: "Name the fund and say what it is for." });
          return;
        }
        const draft = { primary: input.primary, extraLevels: input.extraLevels.slice(0, 2) };
        if (!fundConfigValid(draft, state.people)) {
          set({ notice: "Each level needs an approver and a different backup." });
          return;
        }
        const named = [
          draft.primary.approverId,
          draft.primary.backupId,
          ...draft.extraLevels.flatMap((level) => [level.approverId, level.backupId]),
        ].filter((id) => Boolean(id));
        if (!peopleInScope(state, named, viewer.unitId)) {
          set({ notice: "Approvers have to be people you can see." });
          return;
        }
        const coordinator = applyCoordinator(state, input.coordinatorId, viewer.unitId);
        if (input.coordinatorId && !coordinator) {
          set({ notice: "The coordinator has to be someone you can see." });
          return;
        }
        const program = withDefaultApprover(
          {
            id: uid(),
            name,
            purpose,
            band: input.band,
            budget: input.budget,
            unitId,
            closed: false,
            coordinatorId: input.coordinatorId || null,
            creatorId: viewer.role === "church_leader" ? viewer.id : null,
            memberIds: input.memberIds ?? [],
            ...draft,
          },
          state.people,
          state.units,
        );
        set({
          people: coordinator?.people ?? state.people,
          programs: [...state.programs, program],
          notice: program.creatorId ? `${program.name} is open. You are an approver on it.` : `${program.name} is open.`,
          view: { name: "program", id: program.id },
          history: [],
        });
      },
      updateProgram: (id, patch) => {
        const state = get();
        const viewer = viewerOf(state);
        const current = state.programs.find((program) => program.id === id);
        if (!viewer || !current || !canManageFund(viewer, current, state.units)) {
          set({ notice: "You cannot change this fund." });
          return;
        }
        const unitId = patch.unitId ?? current.unitId;
        if (!isInSubtree(state.units, viewer.unitId, unitId) || (viewer.role === "church_leader" && unitId !== viewer.unitId)) {
          set({ notice: "That church is outside your level." });
          return;
        }
        const next: Program = {
          ...current,
          ...patch,
          unitId,
          name: patch.name?.trim() || current.name,
          purpose: patch.purpose?.trim() || current.purpose,
          coordinatorId: patch.coordinatorId === undefined ? current.coordinatorId : patch.coordinatorId || null,
          extraLevels: (patch.extraLevels ?? current.extraLevels).slice(0, 2),
        };
        if (!fundConfigValid(next, state.people)) {
          set({ notice: "Each level needs an approver and a different backup." });
          return;
        }
        const named = [
          next.primary.approverId,
          next.primary.backupId,
          ...next.extraLevels.flatMap((level) => [level.approverId, level.backupId]),
        ];
        if (!peopleInScope(state, named, viewer.unitId)) {
          set({ notice: "Approvers have to be people you can see." });
          return;
        }
        const coordinator = applyCoordinator(state, next.coordinatorId, viewer.unitId);
        if (next.coordinatorId && !coordinator) {
          set({ notice: "The coordinator has to be someone you can see." });
          return;
        }
        set({
          people: coordinator?.people ?? state.people,
          programs: state.programs.map((program) => (program.id === id ? next : program)),
          notice: next.closed ? `${next.name} is closed. The expense link is off.` : "Fund saved.",
          view: { name: "program", id },
          history: [],
        });
      },
      addChurch: (input) => {
        const state = get();
        const viewer = viewerOf(state);
        if (!viewer || !canAddChurch(viewer)) {
          set({ notice: "Only a treasurer adds a church under their own level." });
          return null;
        }
        const name = input.name.trim();
        if (!name) return null;
        const churchId = uid();
        let people = state.people;
        let leaderName = "";
        if (input.leaderId) {
          const target = people.find((person) => person.id === input.leaderId);
          if (!target || !isInSubtree(state.units, viewer.unitId, target.unitId)) {
            set({ notice: "Choose a person you can see." });
            return null;
          }
          if (target.role === "treasurer" || target.role === "admin" || target.id === viewer.id) {
            set({ notice: "Treasurers and admins keep their seat. Pick a member, or add a new church leader." });
            return null;
          }
          leaderName = target.name;
          people = people.map((person) =>
            person.id === target.id ? { ...person, role: "church_leader", unitId: churchId } : person,
          );
        } else {
          leaderName = input.leaderName?.trim() ?? "";
          if (!leaderName) {
            set({ notice: "Name the church leader." });
            return null;
          }
          people = [
            ...people,
            {
              id: uid(),
              name: leaderName,
              email: input.leaderEmail?.trim() || undefined,
              role: "church_leader",
              bands: [],
              unitId: churchId,
              invitedById: viewer.id,
              inviteToken: inviteSecret(),
              inviteAccepted: false,
            },
          ];
        }
        const church: Unit = {
          id: churchId,
          name,
          kind: "church",
          parentId: viewer.unitId,
          city: state.units.find((unit) => unit.id === viewer.unitId)?.city,
          code: makeChurchCode(
            name,
            state.units.flatMap((unit) => (unit.code ? [unit.code] : [])),
          ),
        };
        const withChurch = [...state.units, church];
        const general = ensureGeneralFundIn(state.programs, churchId, people, withChurch);
        const settingUp = state.onboarding !== "done";
        const leader = people.find((person) => person.unitId === churchId && person.role === "church_leader");
        set({
          units: withChurch,
          people,
          programs: general.programs,
          notice: `${church.name} is ${church.code}. ${leaderName} joins from their invite link.`,
          ...(settingUp ? {} : { view: { name: "tree" as const }, history: [] }),
        });
        return leader?.id ?? null;
      },
      addUnitPerson: (name, role, unitId) => {
        const state = get();
        const viewer = viewerOf(state);
        const trimmed = name.trim();
        if (!viewer || !canAddFund(viewer) || !trimmed) return null;
        if (!isInSubtree(state.units, viewer.unitId, unitId)) {
          set({ notice: "That church is outside your level." });
          return null;
        }
        if (role !== "member" && role !== "fund_approver" && role !== "fund_coordinator") {
          set({ notice: "Add a member, an approver, or a coordinator." });
          return null;
        }
        const person: Person = { id: uid(), name: trimmed, role, bands: [], unitId };
        set({
          people: [...state.people, person],
          notice: `${person.name} can sign in as ${roleLabel(role)}.`,
        });
        return person.id;
      },
      recordGift: (programId, draft) => {
        const program = get().programs.find((item) => item.id === programId);
        if (!program) return;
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
        const program = get().programs.find((item) => item.id === programId);
        if (!program || !fundAcceptsClaims(program)) return false;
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
        return true;
      },
      register: (eventId, headcount, note) => {
        const state = get();
        const viewer = viewerOf(state);
        const event = state.events.find((item) => item.id === eventId);
        if (!viewer || !event || !isInSubtree(state.units, viewer.unitId, event.unitId)) {
          set({ notice: "That event is not in your church." });
          return;
        }
        const personId = viewer.id;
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
      startSetup: () => set({ onboarding: "account", notice: null }),
      saveAccount: (name, email) => {
        const trimmed = name.trim();
        if (!trimmed || !emailOk(email)) {
          set({ notice: "Add your name and a real email. Tresurely does not send a code." });
          return;
        }
        set({
          pendingAccount: { name: trimmed, email: email.trim() },
          onboarding: "role",
          notice: null,
        });
      },
      saveIntendedUse: (intendedUse) => {
        const pending = get().pendingAccount;
        if (!pending) {
          set({ onboarding: "account", notice: "Add your name and email first." });
          return;
        }
        set({
          pendingAccount: { ...pending, intendedUse },
          onboarding: "church-id",
          notice: null,
        });
      },
      resumeSharedSession: (session) => {
        const state = get();
        const mine = state.people.find((person) => person.authUserId === session.userId);
        if (mine) {
          set({
            viewerId: mine.id,
            signedIn: true,
            books: "own",
            onboarding: "done",
            pendingAccount: null,
            notice: null,
          });
          return;
        }
        set({
          pendingAccount: {
            name: state.pendingAccount?.name || session.name,
            email: session.email,
            intendedUse: state.pendingAccount?.intendedUse,
          },
          onboarding: state.pendingAccount?.intendedUse ? "church-id" : "role",
          signedIn: false,
          notice: "Your email is confirmed. Continue setting up this church.",
        });
      },
      submitChurchId: (code) => {
        const state = get();
        const account = state.pendingAccount;
        if (!account) return;
        if (supabaseConfigured()) {
          void lookupChurch(code).then(async (found) => {
            if (!found) {
              set({ onboarding: "not-found", notice: null });
              return;
            }
            const request: JoinRequest = {
              id: `req-${found.unitId}-${account.email.toLowerCase()}`,
              code: found.code,
              unitId: found.unitId,
              name: account.name,
              email: account.email,
              status: "pending",
              role: null,
              fundId: null,
              personId: null,
              createdAt: new Date().toISOString(),
            };
            const error = await insertJoinRequest(request);
            if (error) {
              set({ notice: error });
              return;
            }
            set({
              joinRequests: [...get().joinRequests.filter((item) => item.id !== request.id), request],
              pendingRequestId: request.id,
              onboarding: "pending",
              signedIn: false,
              notice: null,
            });
          });
          return;
        }
        const requests = [...state.joinRequests];
        const directory = localDirectory(state.units, requests);
        const found = directory.lookupById(code);
        if (!found) {
          set({ onboarding: "not-found", notice: null });
          return;
        }
        const request = directory.createJoinRequest({ code: found.code, name: account.name, email: account.email });
        if (!request) return;
        set({
          joinRequests: requests,
          pendingRequestId: request.id,
          onboarding: "pending",
          signedIn: false,
          notice: null,
        });
      },
      startNewOrg: () => set({ onboarding: "duplicate", notice: null }),
      requestJoin: (code) => {
        const state = get();
        const account = state.pendingAccount;
        if (!account) return;
        if (supabaseConfigured()) {
          void lookupChurch(code).then(async (found) => {
            if (!found) {
              set({ notice: "That church ID is not on this device." });
              return;
            }
            const request: JoinRequest = {
              id: `req-${found.unitId}-${account.email.toLowerCase()}`,
              code: found.code,
              unitId: found.unitId,
              name: account.name,
              email: account.email,
              status: "pending",
              role: null,
              fundId: null,
              personId: null,
              createdAt: new Date().toISOString(),
            };
            const error = await insertJoinRequest(request);
            if (error) {
              set({ notice: error });
              return;
            }
            set({
              joinRequests: [...get().joinRequests.filter((item) => item.id !== request.id), request],
              pendingRequestId: request.id,
              onboarding: "pending",
              signedIn: false,
              notice: null,
            });
          });
          return;
        }
        const requests = [...state.joinRequests];
        const request = localDirectory(state.units, requests).createJoinRequest({
          code,
          name: account.name,
          email: account.email,
        });
        if (!request) {
          set({ notice: "That church ID is not on this device." });
          return;
        }
        set({ joinRequests: requests, pendingRequestId: request.id, onboarding: "pending", signedIn: false, notice: null });
      },
      checkJoinRequest: () => {
        const state = get();
        const request = state.joinRequests.find((item) => item.id === state.pendingRequestId);
        if (!request || request.status !== "approved" || !request.personId) {
          set({ notice: request?.status === "declined" ? "This request was declined." : "Still waiting for a leader." });
          return;
        }
        set({
          viewerId: request.personId,
          signedIn: true,
          onboarding: "done",
          books: "own",
          view: { name: "home" },
          history: [],
          notice: "You are in. You only see what this church shared with you.",
        });
      },
      backToChurchId: () => set({ onboarding: "church-id", pendingRequestId: null, notice: null }),
      openLeaderSignIn: () => set({ onboarding: "done", signedIn: false, notice: null }),
      returnToRequest: () => {
        if (!get().pendingRequestId) return;
        set({ onboarding: "pending", signedIn: false, view: { name: "home" }, history: [], notice: null });
      },
      addSetupUnit: (input) => {
        const state = get();
        const viewer = viewerOf(state);
        const name = input.name.trim();
        if (!viewer || !name) return null;
        const parentId = input.parentId || viewer.unitId;
        if (!isInSubtree(state.units, viewer.unitId, parentId)) return null;
        const code = makeChurchCode(
          name,
          state.units.flatMap((unit) => (unit.code ? [unit.code] : [])),
        );
        const unitId = uid();
        const leaderName = input.leaderName.trim();
        let people = state.people;
        if (input.kind === "church" && leaderName) {
          people = [
            ...people,
            {
              id: uid(),
              name: leaderName,
              email: input.leaderEmail.trim() || undefined,
              role: "church_leader" as const,
              bands: [],
              unitId,
              invitedById: viewer.id,
              inviteToken: inviteSecret(),
              inviteAccepted: false,
            },
          ];
        }
        const unit: Unit = {
          id: unitId,
          name,
          kind: input.kind,
          parentId,
          code,
          city: input.city.trim(),
        };
        const units = [...state.units, unit];
        const programs =
          input.kind === "church"
            ? ensureGeneralFundIn(state.programs, unitId, people, units).programs
            : state.programs;
        set({ units, people, programs, issuedCode: code, notice: `${name} is ${code}.` });
        return code;
      },
      decideJoinRequest: (id, decision) => {
        const state = get();
        const viewer = viewerOf(state);
        if (!viewer || (viewer.role !== "treasurer" && viewer.role !== "church_leader" && viewer.role !== "admin")) {
          set({ notice: "A church leader or treasurer decides join requests." });
          return;
        }
        const requests = state.joinRequests.map((item) => ({ ...item }));
        const decided = localDirectory(state.units, requests).decideJoinRequest(id, decision);
        if (!decided || !isInSubtree(state.units, viewer.unitId, decided.unitId)) {
          set({ notice: "That request is not in your church." });
          return;
        }
        if (decided.status !== "approved" || !decided.role) {
          set({ joinRequests: requests, notice: "Request declined." });
          return;
        }
        const personId = uid();
        decided.personId = personId;
        const person: Person = {
          id: personId,
          name: decided.name,
          email: decided.email,
          role: decided.role,
          bands: [],
          unitId: decided.unitId,
          inviteAccepted: true,
          invitedById: viewer.id,
          authUserId: decided.requesterAuthId,
        };
        let programs = state.programs;
        if (decided.fundId && decided.role === "member") {
          programs = programs.map((program) =>
            program.id === decided.fundId ? { ...program, memberIds: [...program.memberIds, personId] } : program,
          );
        }
        const general = findGeneralFund(programs, decided.unitId);
        if (general && decided.role === "member" && !general.memberIds.includes(personId)) {
          programs = programs.map((program) =>
            program.id === general.id ? { ...program, memberIds: [...program.memberIds, personId] } : program,
          );
        }
        if (decided.fundId && decided.role === "fund_coordinator") {
          programs = programs.map((program) => (program.id === decided.fundId ? { ...program, coordinatorId: personId } : program));
        }
        set({
          joinRequests: requests,
          people: [...state.people, person],
          programs,
          notice: `${person.name} can sign in.`,
        });
      },
      saveOrg: (input) => {
        const state = get();
        const pending = state.pendingAccount;
        const name = input.name.trim();
        const city = input.city.trim();
        if (!pending || !name || !city) {
          set({ notice: "Name the organization and its city." });
          return;
        }
        const code = makeChurchCode(
          name,
          state.units.flatMap((unit) => (unit.code ? [unit.code] : [])),
        );
        const unitId = uid();
        const personId = uid();
        const unit: Unit = {
          id: unitId,
          name,
          kind: input.kind,
          parentId: null,
          code,
          city,
          craNumber: input.craNumber.trim() || undefined,
        };
        const person: Person = {
          id: personId,
          name: pending.name,
          email: pending.email,
          role: "treasurer",
          bands: [],
          unitId,
        };
        const units = [...state.units, unit];
        const people = [...state.people, person];
        const general = ensureGeneralFundIn(state.programs, unitId, people, units);
        set({
          units,
          people,
          programs: general.programs,
          viewerId: personId,
          signedIn: true,
          currency: input.currency || "CAD",
          books: "own",
          pendingAccount: pending,
          issuedCode: code,
          onboarding: "created-id",
          notice: null,
          view: { name: "home" },
          history: [],
        });
      },
      skipOnboarding: () => {
        const step = nextStep(get().onboarding);
        if (step === get().onboarding) return;
        set({ onboarding: step, notice: null, view: { name: "home" }, history: [] });
      },
      createStarterFund: (input) => {
        const state = get();
        const viewer = viewerOf(state);
        const name = input.name.trim();
        const purpose = input.purpose.trim();
        if (!viewer || !name || !purpose) {
          set({ notice: "Name the fund and say what it is for." });
          return null;
        }
        const program = withDefaultApprover(
          {
            id: uid(),
            name,
            purpose,
            band: "General",
            budget: Math.max(0, Math.round(input.budget)),
            unitId: viewer.unitId,
            closed: false,
            closesOn: input.closesOn || undefined,
            coordinatorId: null,
            creatorId: null,
            memberIds: [],
            primary: { approverId: "", backupId: "" },
            extraLevels: [],
          },
          state.people,
          state.units,
        );
        set({
          programs: [...state.programs, program],
          notice: `${program.name} is open.`,
        });
        return program.id;
      },
      inviteSomeone: (input) => {
        const state = get();
        const viewer = viewerOf(state);
        const name = input.name.trim();
        if (!viewer || (viewer.role !== "treasurer" && viewer.role !== "admin" && viewer.role !== "church_leader")) {
          set({ notice: "A treasurer invites people." });
          return null;
        }
        if (!name) return null;
        if (input.email.trim() && !emailOk(input.email)) {
          set({ notice: "That email does not look usable." });
          return null;
        }
        const churches = state.units.filter(
          (unit) => unit.kind === "church" && isInSubtree(state.units, viewer.unitId, unit.id),
        );
        const requested =
          input.unitId && isInSubtree(state.units, viewer.unitId, input.unitId) ? input.unitId : null;
        const unitId = requested ?? (input.role === "church_leader" && churches.length > 0 ? churches[churches.length - 1]!.id : viewer.unitId);
        const person: Person = {
          id: uid(),
          name,
          email: input.email.trim() || undefined,
          role: input.role,
          bands: [],
          unitId,
          invitedById: viewer.id,
          inviteToken: inviteSecret(),
          inviteAccepted: false,
        };
        let programs = state.programs;
        if (input.fundId && input.role === "member") {
          programs = programs.map((program) =>
            program.id === input.fundId && canSeeProgram(viewer, program, state.units)
              ? { ...program, memberIds: program.memberIds.includes(person.id) ? program.memberIds : [...program.memberIds, person.id] }
              : program,
          );
        }
        const general = findGeneralFund(programs, unitId);
        if (general && input.role === "member" && !general.memberIds.includes(person.id)) {
          programs = programs.map((program) =>
            program.id === general.id ? { ...program, memberIds: [...program.memberIds, person.id] } : program,
          );
        }
        if (input.fundId && input.role === "fund_coordinator") {
          programs = programs.map((program) =>
            program.id === input.fundId && canSeeProgram(viewer, program, state.units)
              ? { ...program, coordinatorId: person.id }
              : program,
          );
        }
        set({
          people: [...state.people, person],
          programs,
          notice: `${person.name} can open their invite link on this device.`,
        });
        return person.inviteToken ?? person.id;
      },
      acceptInvite: (personId) => {
        const person = get().people.find((item) => item.id === personId);
        if (!person || person.inviteAccepted === false) return false;
        set({
          viewerId: person.id,
          signedIn: true,
          onboarding: "done",
          view: { name: "home" },
          history: [],
          notice: `Signed in as ${person.name}.`,
        });
        return true;
      },
      completeJoin: (personId, name, email) => {
        const person = get().people.find((item) => item.id === personId);
        const trimmed = name.trim();
        if (!person || !trimmed || !emailOk(email)) {
          set({ notice: "Add your name and email to join." });
          return false;
        }
        set({
          people: get().people.map((item) =>
            item.id === personId ? { ...item, name: trimmed, email: email.trim(), inviteAccepted: true } : item,
          ),
          viewerId: personId,
          signedIn: true,
          onboarding: "done",
          view: { name: "home" },
          history: [],
          notice: `Signed in as ${trimmed}.`,
        });
        return true;
      },
      setOpeningBalance: (programId, amount, date) => {
        const state = get();
        const viewer = viewerOf(state);
        const program = state.programs.find((item) => item.id === programId);
        if (!viewer || !program || !canManageFund(viewer, program, state.units)) {
          set({ notice: "Only the treasurer or church leader records an opening balance." });
          return;
        }
        const cents = Math.round(amount);
        if (!date || !Number.isFinite(cents) || cents < 0) {
          set({ notice: "Add the amount and the as-of date." });
          return;
        }
        const existing = state.entries.find((entry) => entry.openingBalance && entry.programId === programId);
        if (existing) {
          set({
            entries: state.entries.map((entry) =>
              entry.id === existing.id ? { ...entry, amount: cents, date, note: "Opening balance" } : entry,
            ),
            notice: "Opening balance updated.",
          });
          return;
        }
        const entry = blankEntry({
          id: uid(),
          kind: "income",
          amount: cents,
          programId,
          category: "Opening balance",
          note: "Opening balance",
          date,
          status: "posted",
          personId: viewer.id,
          reviewNote: "",
          openingBalance: true,
        });
        set({
          entries: [entry, ...state.entries],
          notice: "Opening balance recorded.",
        });
      },
      loadDemo: () => {
        if (supabaseConfigured()) {
          set({
            notice:
              "This shared demo keeps real sign-in books on the server. Load demo data only fills sample books on this device when the shared server is off. Sign in, or open the app without the shared settings, to try the DMW sample.",
          });
          return;
        }
        set({
          ...demoBooks(),
          view: { name: "home" },
          history: [],
          notice: "DMW sample books loaded. Pick a person. This is dummy data, not your church.",
        });
      },
      clearAll: () => {
        if (supabaseConfigured()) {
          void signOutRemote();
          set({
            ...fresh(),
            notice: "Signed out. The shared books stay on the server.",
          });
          return;
        }
        set({
          ...fresh(),
          view: { name: "home" },
          history: [],
          notice: null,
        });
      },
      dismissChecklist: () => set({ checklistDismissed: true }),
      reset: () => {
        set({
          ...demoBooks(),
          view: { name: "home" },
          history: [],
          notice: "DMW sample books loaded again.",
        });
      },
    }),
    {
      name: "steward-ledger-v1",
      version: STORAGE_VERSION,
      skipHydration: true,
      partialize: (state) => ({
        viewerId: state.viewerId,
        signedIn: state.signedIn,
        homeMode: state.homeMode,
        units: state.units,
        people: state.people,
        programs: state.programs,
        entries: state.entries,
        events: state.events,
        registrations: state.registrations,
        onboarding: state.onboarding,
        currency: state.currency,
        checklistDismissed: state.checklistDismissed,
        books: state.books,
        pendingAccount: state.pendingAccount,
        pendingRequestId: state.pendingRequestId,
        issuedCode: state.issuedCode,
        joinRequests: state.joinRequests,
      }),
      merge: (persisted, current) => {
        const saved = persisted as Partial<Data> | undefined;
        if (!saved || !Array.isArray(saved.people) || !Array.isArray(saved.units) || !saved.onboarding) return current;
        return {
          ...current,
          viewerId: saved.viewerId ?? "",
          signedIn: saved.signedIn ?? false,
          homeMode: saved.homeMode ?? "dashboard",
          units: saved.units,
          people: saved.people,
          programs: repairPrograms(saved.programs ?? [], saved.people, saved.units),
          entries: saved.entries ?? [],
          events: saved.events ?? [],
          registrations: saved.registrations ?? [],
          onboarding: saved.onboarding,
          currency: saved.currency ?? "CAD",
          checklistDismissed: saved.checklistDismissed ?? false,
          books: saved.books ?? (saved.people.length === 0 ? "empty" : "own"),
          pendingAccount: saved.pendingAccount ?? null,
          pendingRequestId: saved.pendingRequestId ?? null,
          issuedCode: saved.issuedCode ?? null,
          joinRequests: saved.joinRequests ?? [],
        };
      },
      migrate: (persisted, version) => {
        if (version < STORAGE_VERSION) return fresh();
        return persisted as Data;
      },
    },
  ),
);

const NOBODY: Person = { id: "", name: "", role: "member", bands: [], unitId: "" };

export function useViewer() {
  return useLedger((s) => s.people.find((p) => p.id === s.viewerId) ?? s.people[0] ?? NOBODY);
}

function applyCoordinator(state: Ledger, coordinatorId: string | null, rootId: string): { people: Person[] } | null {
  if (!coordinatorId) return { people: state.people };
  const coordinator = state.people.find((person) => person.id === coordinatorId);
  if (!coordinator || !isInSubtree(state.units, rootId, coordinator.unitId)) return null;
  if (coordinator.role !== "member") return { people: state.people };
  return {
    people: state.people.map((person) => (person.id === coordinator.id ? { ...person, role: "fund_coordinator" } : person)),
  };
}

export { canSeeProgram } from "./scope";
