import type { ApproverSlot, Entry, Person, Program } from "./types";

export type ChainStep = {
  label: string;
  kind: "fund" | "treasurer";
  slot: ApproverSlot | null;
};

export type Gate = { ok: true } | { ok: false; reason: string };

/** Fund approver, up to two optional levels, then the treasurer. */
export function approvalChain(program: Program): ChainStep[] {
  const extra = program.extraLevels.slice(0, 2);
  return [
    { label: "Fund approver", kind: "fund", slot: program.primary },
    ...extra.map((slot, index) => ({
      label: index === 0 ? "Second approver" : "Third approver",
      kind: "fund" as const,
      slot,
    })),
    { label: "Treasurer", kind: "treasurer", slot: null },
  ];
}

export function slotValid(slot: ApproverSlot | undefined, people: Person[]): boolean {
  if (!slot?.approverId || !slot.backupId) return false;
  if (slot.approverId === slot.backupId) return false;
  const ids = new Set(people.map((person) => person.id));
  return ids.has(slot.approverId) && ids.has(slot.backupId);
}

export function fundConfigValid(program: Pick<Program, "primary" | "extraLevels">, people: Person[]): boolean {
  if (!slotValid(program.primary, people)) return false;
  if (program.extraLevels.length > 2) return false;
  return program.extraLevels.every((slot) => slotValid(slot, people));
}

/** Whether this person may approve, send back, or decline the claim at its current step. */
export function canDecide(person: Person, entry: Entry, program: Program): Gate {
  if (entry.kind !== "expense") return { ok: false, reason: "Gifts are not claims." };
  if (entry.status !== "pending") return { ok: false, reason: "This claim is not waiting for a decision." };
  const step = approvalChain(program)[entry.stepIndex];
  if (!step) return { ok: false, reason: "This claim has no approval step." };

  if (step.kind === "treasurer") {
    if (person.role !== "treasurer") return { ok: false, reason: "Waiting on the treasurer." };
    if (person.id === entry.personId) {
      return { ok: false, reason: "The treasurer cannot approve their own claim." };
    }
    return { ok: true };
  }

  const slot = step.slot;
  if (!slot?.approverId || !slot.backupId) {
    return { ok: false, reason: "This step needs an approver and a backup." };
  }
  const assigned = person.id === slot.approverId || person.id === slot.backupId;
  if (!assigned) return { ok: false, reason: "Waiting on the assigned approver." };
  if (person.id === entry.personId) {
    return { ok: false, reason: "An approver cannot approve their own claim." };
  }
  return { ok: true };
}

export function isOnStep(person: Person, entry: Entry, program: Program): boolean {
  if (entry.kind !== "expense" || entry.status !== "pending") return false;
  const step = approvalChain(program)[entry.stepIndex];
  if (!step) return false;
  if (step.kind === "treasurer") return person.role === "treasurer";
  const slot = step.slot;
  if (!slot) return false;
  return person.id === slot.approverId || person.id === slot.backupId;
}

/** Claims sitting on a step this person is assigned to. Own claims are blocked, not actionable. */
export function queueFor(person: Person, entries: Entry[], programs: Program[]) {
  const actionable: Entry[] = [];
  const blocked: Entry[] = [];
  for (const entry of entries) {
    if (!entry.programId) continue;
    const program = programs.find((item) => item.id === entry.programId);
    if (!program || !isOnStep(person, entry, program)) continue;
    const gate = canDecide(person, entry, program);
    if (gate.ok) actionable.push(entry);
    else if (person.id === entry.personId) blocked.push(entry);
  }
  return { actionable, blocked };
}
