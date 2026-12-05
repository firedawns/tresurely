import { treasurerCovers } from "./scope.ts";
import type { ApproverSlot, Entry, Person, Program, Unit } from "./types.ts";

/**
 * Church funds default to the church leader, who already approves that church's
 * spending. The treasurer stays the last sign-off. A fund held by a city,
 * province, or country has no church leader, so the treasurer of that level is
 * the named approver.
 */
export function defaultApproverId(unitId: string, people: Person[], units: Unit[]): string | null {
  const start = units.find((unit) => unit.id === unitId);
  if (start?.kind === "church") {
    const leader = people.find((person) => person.unitId === start.id && person.role === "church_leader");
    if (leader) return leader.id;
  }
  let current = start;
  const seen = new Set<string>();
  while (current && !seen.has(current.id)) {
    seen.add(current.id);
    const treasurer = people.find((person) => person.unitId === current!.id && person.role === "treasurer");
    if (treasurer) return treasurer.id;
    current = units.find((unit) => unit.id === current?.parentId);
  }
  return people.find((person) => person.role === "treasurer")?.id ?? null;
}

export function withDefaultApprover<T extends Pick<Program, "unitId" | "primary">>(
  program: T,
  people: Person[],
  units: Unit[],
): T {
  if (program.primary.approverId) return program;
  const approverId = defaultApproverId(program.unitId, people, units);
  if (!approverId) return program;
  const backup = people.find(
    (person) =>
      person.id !== approverId &&
      person.unitId === program.unitId &&
      person.role !== "member" &&
      person.role !== "fund_coordinator",
  );
  const primary: ApproverSlot = { approverId, backupId: backup?.id ?? "" };
  return { ...program, primary };
}

export function repairPrograms(programs: Program[], people: Person[], units: Unit[]): Program[] {
  return programs.map((program) => withDefaultApprover(program, people, units));
}

type StepLike = { kind: "fund" | "treasurer"; slot: ApproverSlot | null };

export function assigneesFor(step: StepLike, program: Program, people: Person[], units: Unit[]): Person[] {
  if (step.kind === "treasurer") return people.filter((person) => treasurerCovers(person, program, units));
  const ids = [step.slot?.approverId, step.slot?.backupId].filter((id): id is string => Boolean(id));
  return people.filter((person) => ids.includes(person.id));
}

export type Placement = {
  stepIndex: number;
  escalatedToId: string | null;
  needsSecondApprover: boolean;
  note: string;
};

function unitOf(person: Person, units: Unit[]): Unit | undefined {
  return units.find((unit) => unit.id === person.unitId);
}

/** Treasurer of the unit directly above this person. Does not skip a level. */
export function treasurerOneLevelUp(person: Person, people: Person[], units: Unit[]): Person | null {
  const parentId = unitOf(person, units)?.parentId;
  if (!parentId) return null;
  return (
    people.find((item) => item.unitId === parentId && item.role === "treasurer" && item.id !== person.id) ?? null
  );
}

function peerApprover(person: Person, people: Person[]): Person | null {
  return (
    people.find(
      (item) =>
        item.unitId === person.unitId &&
        item.id !== person.id &&
        (item.role === "treasurer" || item.role === "admin"),
    ) ?? null
  );
}

/**
 * A person never approves their own claim. If they are the only signer at
 * this step, the claim goes to the treasurer one level up. The top treasurer
 * goes to another treasurer or admin in the same organization. Otherwise it
 * waits, and nobody is approved automatically.
 */
export function placeClaim(person: Person, program: Program, steps: StepLike[], people: Person[], units: Unit[]): Placement {
  const draft = { personId: person.id, stepIndex: 0 };
  const index = normalizeStepIndex(draft, steps, program, people, units);
  const skippedOwn = steps.slice(0, index).some((step) => {
    const assignees = assigneesFor(step, program, people, units);
    return assignees.length > 0 && assignees.every((item) => item.id === person.id);
  });
  const others = assigneesFor(steps[index] ?? { kind: "treasurer", slot: null }, program, people, units).filter(
    (item) => item.id !== person.id,
  );
  if (!skippedOwn && others.length > 0) {
    return { stepIndex: index, escalatedToId: null, needsSecondApprover: false, note: "" };
  }
  const up = treasurerOneLevelUp(person, people, units);
  if (up) {
    const level = unitOf(up, units)?.name ?? "the level above";
    return {
      stepIndex: index,
      escalatedToId: up.id,
      needsSecondApprover: false,
      note: `Escalated to ${up.name} (${level}). ${person.name} cannot approve their own claim.`,
    };
  }
  const peer = peerApprover(person, people);
  if (peer) {
    return {
      stepIndex: index,
      escalatedToId: peer.id,
      needsSecondApprover: false,
      note: `Sent to ${peer.name}. ${person.name} cannot approve their own claim, and there is no level above.`,
    };
  }
  return {
    stepIndex: index,
    escalatedToId: null,
    needsSecondApprover: true,
    note: "Needs a second approver. Invite a treasurer or an admin. This claim is not approved.",
  };
}

/** Move past a step where the claimant is the only person who could sign, if someone else can sign later. */
export function normalizeStepIndex(
  entry: Pick<Entry, "personId" | "stepIndex">,
  steps: StepLike[],
  program: Program,
  people: Person[],
  units: Unit[],
): number {
  let index = Math.max(0, entry.stepIndex);
  while (index < steps.length - 1) {
    const assignees = assigneesFor(steps[index]!, program, people, units);
    const others = assignees.filter((person) => person.id !== entry.personId);
    if (others.length > 0) return index;
    const later = steps.slice(index + 1).some((step) =>
      assigneesFor(step, program, people, units).some((person) => person.id !== entry.personId),
    );
    if (!later) return index;
    index += 1;
  }
  return Math.min(index, Math.max(0, steps.length - 1));
}

export function someoneElseCanSign(
  entry: Pick<Entry, "personId">,
  steps: StepLike[],
  fromIndex: number,
  program: Program,
  people: Person[],
  units: Unit[],
): boolean {
  return steps.slice(fromIndex).some((step) =>
    assigneesFor(step, program, people, units).some((person) => person.id !== entry.personId),
  );
}
