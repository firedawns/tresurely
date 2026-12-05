import { normalizeStepIndex, someoneElseCanSign } from "./approver.ts";
import { canSeeProgram, treasurerCovers } from "./scope.ts";
import type { ApproverSlot, Entry, Person, Program, Unit } from "./types";

export type ChainStep = {
  label: string;
  kind: "fund" | "treasurer";
  slot: ApproverSlot | null;
};

export type Gate = { ok: true } | { ok: false; reason: string };

function namedOnFund(program: Program, personId: string): boolean {
  if (personId === program.primary.approverId || personId === program.primary.backupId) return true;
  return program.extraLevels.some((level) => level.approverId === personId || level.backupId === personId);
}

/** Church leader who opened the fund, when they are not already an approver or backup. */
function creatorSlot(program: Program): ApproverSlot | null {
  const creatorId = program.creatorId;
  if (!creatorId || namedOnFund(program, creatorId)) return null;
  const backup = program.primary.backupId !== creatorId ? program.primary.backupId : program.primary.approverId;
  if (!backup || backup === creatorId) return null;
  return { approverId: creatorId, backupId: backup };
}

export function slotNamed(slot: ApproverSlot | null | undefined): boolean {
  return Boolean(slot?.approverId && slot.approverId !== slot.backupId);
}

/** Fund approver, up to two optional levels, the fund creator when needed, then the treasurer. */
export function approvalChain(program: Program): ChainStep[] {
  const extra = program.extraLevels.slice(0, 2);
  const steps: ChainStep[] = [];
  if (slotNamed(program.primary)) steps.push({ label: "Fund approver", kind: "fund", slot: program.primary });
  extra.forEach((slot, index) => {
    if (!slotNamed(slot)) return;
    steps.push({
      label: index === 0 ? "Second approver" : "Third approver",
      kind: "fund",
      slot,
    });
  });
  const creator = creatorSlot(program);
  if (creator) steps.push({ label: "Fund creator", kind: "fund", slot: creator });
  steps.push({ label: "Treasurer", kind: "treasurer", slot: null });
  return steps;
}

export function slotValid(slot: ApproverSlot | undefined, people: Person[]): boolean {
  if (!slot?.approverId || !slot.backupId) return false;
  if (slot.approverId === slot.backupId) return false;
  const ids = new Set(people.map((person) => person.id));
  return ids.has(slot.approverId) && ids.has(slot.backupId);
}

export function primaryReady(slot: ApproverSlot | undefined, people: Person[]): boolean {
  if (!slot?.approverId) return !slot?.backupId;
  if (slot.backupId && slot.approverId === slot.backupId) return false;
  const ids = new Set(people.map((person) => person.id));
  if (!ids.has(slot.approverId)) return false;
  if (slot.backupId && !ids.has(slot.backupId)) return false;
  return true;
}

export function fundConfigValid(program: Pick<Program, "primary" | "extraLevels">, people: Person[]): boolean {
  if (!primaryReady(program.primary, people)) return false;
  if (!slotNamed(program.primary) && program.extraLevels.length > 0) return false;
  if (program.extraLevels.length > 2) return false;
  return program.extraLevels.every((slot) => slotValid(slot, people));
}

/** Whether this person may approve, send back, or decline the claim at its current step. */
export function canDecide(person: Person, entry: Entry, program: Program, units: Unit[], people?: Person[]): Gate {
  if (entry.kind !== "expense") return { ok: false, reason: "Gifts are not claims." };
  if (entry.status !== "pending") return { ok: false, reason: "This claim is not waiting for a decision." };
  if (!canSeeProgram(person, program, units)) return { ok: false, reason: "This fund is outside your church." };
  const step = approvalChain(program)[entry.stepIndex];
  if (!step) return { ok: false, reason: "This claim has no approval step." };

  if (person.id === entry.personId) {
    const steps = approvalChain(program);
    const alone = Boolean(people && !someoneElseCanSign(entry, steps, entry.stepIndex, program, people, units));
    if (!alone) {
      return {
        ok: false,
        reason: step.kind === "treasurer" ? "The treasurer cannot approve their own claim." : "An approver cannot approve their own claim.",
      };
    }
  }

  if (step.kind === "treasurer") {
    if (!treasurerCovers(person, program, units)) return { ok: false, reason: "Waiting on the treasurer." };
    return { ok: true };
  }

  const slot = step.slot;
  if (!slot?.approverId) return { ok: false, reason: "This step needs an approver." };
  const assigned = person.id === slot.approverId || person.id === slot.backupId;
  if (!assigned) return { ok: false, reason: "Waiting on the assigned approver." };
  return { ok: true };
}

export function isOnStep(person: Person, entry: Entry, program: Program, units: Unit[]): boolean {
  if (entry.kind !== "expense" || entry.status !== "pending") return false;
  if (!canSeeProgram(person, program, units)) return false;
  const step = approvalChain(program)[entry.stepIndex];
  if (!step) return false;
  if (step.kind === "treasurer") return treasurerCovers(person, program, units);
  const slot = step.slot;
  if (!slot) return false;
  return person.id === slot.approverId || person.id === slot.backupId;
}

/** Claims sitting on a step this person is assigned to. Own claims are blocked, not actionable. */
export function queueFor(person: Person, entries: Entry[], programs: Program[], units: Unit[], people: Person[] = []) {
  const actionable: Entry[] = [];
  const blocked: Entry[] = [];
  for (const entry of entries) {
    if (!entry.programId) continue;
    const program = programs.find((item) => item.id === entry.programId);
    if (!program) continue;
    const roster = people.length > 0 ? people : [person];
    const stepIndex = people.length > 0 ? normalizeStepIndex(entry, approvalChain(program), program, people, units) : entry.stepIndex;
    const placed = stepIndex === entry.stepIndex ? entry : { ...entry, stepIndex };
    if (!isOnStep(person, placed, program, units)) continue;
    const gate = canDecide(person, placed, program, units, people.length > 0 ? people : undefined);
    if (gate.ok) actionable.push(entry);
    else if (person.id === entry.personId) blocked.push(entry);
  }
  return { actionable, blocked };
}
