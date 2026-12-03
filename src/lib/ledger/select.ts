import type { Entry, Person, Program } from "./types";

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

export function visiblePrograms(person: Person, programs: Program[]): Program[] {
  if (person.role === "admin") return programs;
  return programs.filter((program) => person.bands.includes(program.band));
}
