import type { Entry, Person, Program, Role } from "./types";

export function isPosted(entry: Entry): boolean {
  return entry.status === "posted";
}

export function availableCash(entries: Entry[]): number {
  return entries.reduce((sum, entry) => {
    if (!isPosted(entry)) return sum;
    return sum + (entry.kind === "income" ? entry.amount : -entry.amount);
  }, 0);
}

export function spentOn(entries: Entry[], programId: string): number {
  return entries.reduce((sum, entry) => {
    if (!isPosted(entry) || entry.kind !== "expense" || entry.programId !== programId) return sum;
    return sum + entry.amount;
  }, 0);
}

/** Approved claims plus any legacy in-app disbursement. Informational only — nothing is paid here. */
export function committedOn(entries: Entry[], programId: string): number {
  return entries.reduce((sum, entry) => {
    if (entry.kind !== "expense" || entry.programId !== programId) return sum;
    if (entry.status !== "approved" && entry.status !== "posted") return sum;
    return sum + entry.amount;
  }, 0);
}

export function giftsOn(entries: Entry[], programId: string): number {
  return entries.reduce((sum, entry) => {
    if (!isPosted(entry) || entry.kind !== "income" || entry.programId !== programId) return sum;
    return sum + entry.amount;
  }, 0);
}

export function pendingOn(entries: Entry[], programId: string): number {
  return entries.reduce((sum, entry) => {
    if (entry.status !== "pending" && entry.status !== "changes") return sum;
    if (entry.kind !== "expense" || entry.programId !== programId) return sum;
    return sum + entry.amount;
  }, 0);
}

export function personName(people: Person[], id: string): string {
  if (id === "link") return "Public link";
  return people.find((person) => person.id === id)?.name ?? "Someone";
}

export function entryPerson(people: Person[], entry: { personId: string; externalName?: string }): string {
  if (entry.externalName) return entry.externalName;
  return personName(people, entry.personId);
}

export function deductibleOn(entries: Entry[], programId: string): number {
  return entries.reduce((sum, entry) => {
    if (!isPosted(entry) || !entry.taxDeductible || entry.programId !== programId) return sum;
    return sum + entry.amount;
  }, 0);
}

export function programName(programs: Program[], id: string | null): string {
  if (!id) return "General purse";
  return programs.find((program) => program.id === id)?.name ?? "Fund";
}

export function roleLabel(role: Role): string {
  if (role === "fund_approver") return "Fund approver";
  if (role === "treasurer") return "Treasurer";
  if (role === "admin") return "Admin";
  return "Member";
}

export function seesAllFunds(person: Person): boolean {
  return person.role === "admin" || person.role === "treasurer";
}

export function visiblePrograms(person: Person, programs: Program[]): Program[] {
  if (seesAllFunds(person)) return programs;
  return programs.filter((program) => person.bands.includes(program.band) || assignedToFund(person, program));
}

function assignedToFund(person: Person, program: Program): boolean {
  const ids = [program.primary.approverId, program.primary.backupId];
  for (const level of program.extraLevels) ids.push(level.approverId, level.backupId);
  return ids.includes(person.id);
}
