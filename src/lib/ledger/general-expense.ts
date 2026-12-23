import { withDefaultApprover } from "./approver.ts";
import { uid } from "./money.ts";
import type { Person, Program, Unit } from "./types.ts";

export const GENERAL_FUND_BAND = "General";
export const GENERAL_FUND_NAME = "General reimbursements";
export const GENERAL_FUND_PURPOSE = "Everyday expenses that are not tied to a special event or ministry fund.";

/** Placeholder fund used when someone submits a general expense. */
export function isGeneralFund(program: Pick<Program, "band" | "name">): boolean {
  return program.band === GENERAL_FUND_BAND || program.name === GENERAL_FUND_NAME;
}

export function generalFundId(unitId: string): string {
  return `general-${unitId}`;
}

export function findGeneralFund(programs: Program[], unitId: string): Program | undefined {
  return programs.find((program) => program.unitId === unitId && isGeneralFund(program) && !program.closed);
}

/** Church members can file a general expense on their own church without joining a ministry fund first. */
export function canUseGeneralFund(person: Person, program: Program, units: Unit[]): boolean {
  if (!isGeneralFund(program) || program.closed) return false;
  if (person.unitId === program.unitId) return true;
  const home = units.find((unit) => unit.id === person.unitId);
  return Boolean(home && home.id === program.unitId);
}

export function membersOnUnit(people: Person[], unitId: string): string[] {
  return people.filter((person) => person.unitId === unitId && person.inviteAccepted !== false).map((person) => person.id);
}

export function buildGeneralFund(input: {
  unitId: string;
  people: Person[];
  units: Unit[];
  memberIds?: string[];
}): Program {
  const draft: Program = {
    id: generalFundId(input.unitId),
    name: GENERAL_FUND_NAME,
    band: GENERAL_FUND_BAND,
    budget: 0,
    purpose: GENERAL_FUND_PURPOSE,
    unitId: input.unitId,
    closed: false,
    coordinatorId: null,
    creatorId: null,
    memberIds: input.memberIds ?? membersOnUnit(input.people, input.unitId),
    primary: { approverId: "", backupId: "" },
    extraLevels: [],
  };
  return withDefaultApprover(draft, input.people, input.units);
}

export function ensureGeneralFundIn(
  programs: Program[],
  unitId: string,
  people: Person[],
  units: Unit[],
): { programs: Program[]; fund: Program; created: boolean } {
  const existing = findGeneralFund(programs, unitId);
  if (existing) {
    const members = new Set([...existing.memberIds, ...membersOnUnit(people, unitId)]);
    const fund = { ...existing, memberIds: [...members] };
    return {
      programs: programs.map((program) => (program.id === existing.id ? fund : program)),
      fund,
      created: false,
    };
  }
  const fund = buildGeneralFund({ unitId, people, units });
  // Keep a stable id when the generated one is free; otherwise mint a new one.
  const taken = programs.some((program) => program.id === fund.id);
  const next = taken ? { ...fund, id: uid() } : fund;
  return { programs: [...programs, next], fund: next, created: true };
}

/**
 * Funds this person can charge an expense to, including the church general fund.
 * Specialty funds stay limited to people named on them.
 */
export function expenseFundsFor(person: Person, programs: Program[], units: Unit[], canSee: (program: Program) => boolean): Program[] {
  return programs.filter((program) => {
    if (program.closed) return false;
    if (canSee(program)) return true;
    return canUseGeneralFund(person, program, units);
  });
}
