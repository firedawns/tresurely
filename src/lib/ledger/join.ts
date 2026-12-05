import type { Person, Program, Unit } from "./types";

export type InviteContext = {
  inviterName: string;
  orgName: string;
  churchName: string | null;
  fundName: string | null;
};

export function inviteContext(person: Person, people: Person[], units: Unit[], programs: Program[]): InviteContext {
  const inviter = people.find((item) => item.id === person.invitedById);
  let org = units.find((unit) => unit.id === person.unitId);
  const seen = new Set<string>();
  while (org?.parentId && !seen.has(org.id)) {
    seen.add(org.id);
    const parent = units.find((unit) => unit.id === org?.parentId);
    if (!parent) break;
    org = parent;
  }
  const home = units.find((unit) => unit.id === person.unitId);
  const fund =
    person.role === "fund_coordinator"
      ? programs.find((program) => program.coordinatorId === person.id)
      : person.role === "member"
        ? programs.find((program) => program.memberIds.includes(person.id))
        : undefined;
  return {
    inviterName: inviter?.name ?? "Your treasurer",
    orgName: org?.name ?? "this church family",
    churchName: home?.kind === "church" ? home.name : null,
    fundName: fund?.name ?? null,
  };
}
