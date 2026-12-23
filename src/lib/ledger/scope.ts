import { canUseGeneralFund } from "./general-expense.ts";
import { todayISO } from "./money.ts";
import type { Entry, Person, Program, Unit } from "./types";

/** Ids of `rootId` and every unit under it. Parents and siblings are absent. */
export function subtreeIds(units: Unit[], rootId: string): Set<string> {
  const children = new Map<string, string[]>();
  for (const unit of units) {
    if (!unit.parentId) continue;
    const list = children.get(unit.parentId) ?? [];
    list.push(unit.id);
    children.set(unit.parentId, list);
  }
  const ids = new Set<string>();
  const stack = [rootId];
  while (stack.length > 0) {
    const id = stack.pop();
    if (!id || ids.has(id)) continue;
    ids.add(id);
    for (const child of children.get(id) ?? []) stack.push(child);
  }
  return ids;
}

export function isInSubtree(units: Unit[], rootId: string, unitId: string): boolean {
  return subtreeIds(units, rootId).has(unitId);
}

export function visibleUnits(person: Person, units: Unit[]): Unit[] {
  const ids = subtreeIds(units, person.unitId);
  return units.filter((unit) => ids.has(unit.id));
}

export function churchesInScope(person: Person, units: Unit[]): Unit[] {
  return visibleUnits(person, units).filter((unit) => unit.kind === "church");
}

export function unitDepth(units: Unit[], id: string): number {
  let depth = 0;
  let current = units.find((unit) => unit.id === id);
  const seen = new Set<string>();
  while (current?.parentId) {
    if (seen.has(current.id)) break;
    seen.add(current.id);
    depth += 1;
    current = units.find((unit) => unit.id === current?.parentId);
  }
  return depth;
}

export function unitKindLabel(kind: Unit["kind"]): string {
  if (kind === "national") return "National";
  if (kind === "province") return "Province";
  if (kind === "local") return "City";
  return "Church";
}

function assigned(person: Person, program: Program): boolean {
  if (person.id === program.primary.approverId || person.id === program.primary.backupId) return true;
  return program.extraLevels.some((level) => level.approverId === person.id || level.backupId === person.id);
}

/**
 * Visibility lives here, not in the screen. A person sees their own level and
 * the units under it. They never see a parent or a sibling branch.
 * Members only see funds they have been added to.
 */
export function canSeeProgram(person: Person, program: Program, units: Unit[]): boolean {
  if (!isInSubtree(units, person.unitId, program.unitId)) return false;
  if (person.role === "treasurer" || person.role === "admin" || person.role === "church_leader") return true;
  if (program.coordinatorId === person.id || program.creatorId === person.id) return true;
  if (assigned(person, program)) return true;
  if (canUseGeneralFund(person, program, units)) return true;
  return program.memberIds.includes(person.id);
}

export function canManageFund(person: Person, program: Program, units: Unit[]): boolean {
  if (!isInSubtree(units, person.unitId, program.unitId)) return false;
  if (person.role === "church_leader") return program.unitId === person.unitId;
  return person.role === "treasurer" || person.role === "admin";
}

export function canAddChurch(person: Person): boolean {
  return person.role === "treasurer" || person.role === "admin";
}

export function canAddFund(person: Person): boolean {
  return person.role === "treasurer" || person.role === "admin" || person.role === "church_leader";
}

/** Treasurer step: this person sits at the fund's level or on a level above it. */
export function treasurerCovers(person: Person, program: Program, units: Unit[]): boolean {
  return person.role === "treasurer" && isInSubtree(units, person.unitId, program.unitId);
}

export function visiblePrograms(person: Person, programs: Program[], units: Unit[]): Program[] {
  return programs.filter((program) => canSeeProgram(person, program, units));
}

export function entryUnitId(entry: Entry, programs: Program[]): string | null {
  if (entry.programId) return programs.find((program) => program.id === entry.programId)?.unitId ?? null;
  return entry.unitId ?? null;
}

export function canSeeEntry(person: Person, entry: Entry, programs: Program[], units: Unit[]): boolean {
  if (entry.programId) {
    const program = programs.find((item) => item.id === entry.programId);
    if (!program) return false;
    if (canSeeProgram(person, program, units)) return true;
    return entry.personId === person.id && isInSubtree(units, person.unitId, program.unitId);
  }
  const unitId = entry.unitId;
  if (!unitId || !isInSubtree(units, person.unitId, unitId)) return false;
  return person.role === "treasurer" || person.role === "admin" || entry.personId === person.id;
}

export function visibleEntries(person: Person, entries: Entry[], programs: Program[], units: Unit[]): Entry[] {
  return entries.filter((entry) => canSeeEntry(person, entry, programs, units));
}

export function visiblePeople(person: Person, people: Person[], units: Unit[]): Person[] {
  const ids = subtreeIds(units, person.unitId);
  if (person.role === "treasurer" || person.role === "admin" || person.role === "church_leader") {
    return people.filter((item) => ids.has(item.unitId));
  }
  return people.filter((item) => item.id === person.id);
}

export function fundAcceptsClaims(program: Program, today = todayISO()): boolean {
  if (program.closed) return false;
  if (program.closesOn && program.closesOn < today) return false;
  return true;
}
