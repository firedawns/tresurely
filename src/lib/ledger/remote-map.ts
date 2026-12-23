import type { Entry, JoinRequest, ParishEvent, Person, Program, Registration, Unit } from "./types";

export type LedgerSlice = {
  units: Unit[];
  people: Person[];
  programs: Program[];
  entries: Entry[];
  events: ParishEvent[];
  registrations: Registration[];
  joinRequests: JoinRequest[];
};

type Row = Record<string, unknown>;

export function unitToRow(unit: Unit): Row {
  return {
    id: unit.id,
    name: unit.name,
    kind: unit.kind,
    parent_id: unit.parentId,
    code: unit.code ?? null,
    city: unit.city ?? "",
    cra_number: unit.craNumber ?? null,
  };
}

export function unitFromRow(row: Row): Unit {
  const unit: Unit = {
    id: String(row.id),
    name: String(row.name),
    kind: row.kind as Unit["kind"],
    parentId: (row.parent_id as string | null) ?? null,
  };
  if (row.code) unit.code = String(row.code);
  if (row.city) unit.city = String(row.city);
  if (row.cra_number) unit.craNumber = String(row.cra_number);
  return unit;
}

export function personToRow(person: Person): Row {
  return {
    id: person.id,
    auth_user_id: person.authUserId ?? null,
    name: person.name,
    email: person.email ?? null,
    role: person.role,
    bands: person.bands,
    unit_id: person.unitId,
    invited_by_id: person.invitedById ?? null,
    invite_accepted: person.inviteAccepted ?? null,
    invite_token: person.inviteToken ?? null,
  };
}

export function personFromRow(row: Row): Person {
  return {
    id: String(row.id),
    authUserId: (row.auth_user_id as string | null) ?? undefined,
    name: String(row.name),
    email: (row.email as string | null) ?? undefined,
    role: row.role as Person["role"],
    bands: (row.bands as string[]) ?? [],
    unitId: String(row.unit_id),
    invitedById: (row.invited_by_id as string | null) ?? undefined,
    inviteAccepted: row.invite_accepted == null ? undefined : Boolean(row.invite_accepted),
  };
}

export function fundToRow(program: Program): Row {
  return {
    id: program.id,
    name: program.name,
    band: program.band,
    budget: program.budget,
    purpose: program.purpose,
    unit_id: program.unitId,
    closed: program.closed,
    coordinator_id: program.coordinatorId,
    creator_id: program.creatorId,
    member_ids: program.memberIds,
    closes_on: program.closesOn ?? null,
    primary_approver_id: program.primary.approverId,
    primary_backup_id: program.primary.backupId,
    extra_levels: program.extraLevels,
  };
}

export function fundFromRow(row: Row): Program {
  return {
    id: String(row.id),
    name: String(row.name),
    band: String(row.band ?? "General"),
    budget: Number(row.budget ?? 0),
    purpose: String(row.purpose ?? ""),
    unitId: String(row.unit_id),
    closed: Boolean(row.closed),
    coordinatorId: (row.coordinator_id as string | null) ?? null,
    creatorId: (row.creator_id as string | null) ?? null,
    memberIds: (row.member_ids as string[]) ?? [],
    ...(row.closes_on ? { closesOn: String(row.closes_on) } : {}),
    primary: {
      approverId: String(row.primary_approver_id ?? ""),
      backupId: String(row.primary_backup_id ?? ""),
    },
    extraLevels: (row.extra_levels as Program["extraLevels"]) ?? [],
  };
}

export function entryToRow(entry: Entry): Row {
  return {
    id: entry.id,
    kind: entry.kind,
    amount: entry.amount,
    program_id: entry.programId,
    category: entry.category,
    note: entry.note,
    entry_date: entry.date,
    status: entry.status,
    person_id: entry.personId,
    review_note: entry.reviewNote,
    external_name: entry.externalName,
    tax_deductible: entry.taxDeductible,
    receipt_name: entry.receiptName,
    receipt_path: entry.receiptDataUrl.startsWith("data:") ? "" : entry.receiptDataUrl,
    step_index: entry.stepIndex,
    timeline: entry.timeline,
    paid_note: entry.paidNote,
    unit_id: entry.unitId ?? null,
    opening_balance: Boolean(entry.openingBalance),
    escalated_to_id: entry.escalatedToId ?? null,
    needs_second_approver: Boolean(entry.needsSecondApprover),
  };
}

export function entryFromRow(row: Row): Entry {
  return {
    id: String(row.id),
    kind: row.kind as Entry["kind"],
    amount: Number(row.amount),
    programId: (row.program_id as string | null) ?? null,
    category: String(row.category ?? ""),
    note: String(row.note ?? ""),
    date: String(row.entry_date),
    status: row.status as Entry["status"],
    personId: String(row.person_id),
    reviewNote: String(row.review_note ?? ""),
    externalName: String(row.external_name ?? ""),
    taxDeductible: Boolean(row.tax_deductible),
    receiptName: String(row.receipt_name ?? ""),
    receiptDataUrl: String(row.receipt_path ?? ""),
    stepIndex: Number(row.step_index ?? 0),
    timeline: (row.timeline as Entry["timeline"]) ?? [],
    paidNote: (row.paid_note as Entry["paidNote"]) ?? null,
    unitId: (row.unit_id as string | null) ?? undefined,
    openingBalance: Boolean(row.opening_balance) || undefined,
    escalatedToId: (row.escalated_to_id as string | null) ?? undefined,
    needsSecondApprover: Boolean(row.needs_second_approver) || undefined,
  };
}

export function eventToRow(event: ParishEvent): Row {
  return {
    id: event.id,
    title: event.title,
    event_date: event.date,
    event_time: event.time,
    place: event.place,
    blurb: event.blurb,
    unit_id: event.unitId,
  };
}

export function eventFromRow(row: Row): ParishEvent {
  return {
    id: String(row.id),
    title: String(row.title),
    date: String(row.event_date),
    time: String(row.event_time ?? ""),
    place: String(row.place ?? ""),
    blurb: String(row.blurb ?? ""),
    unitId: String(row.unit_id),
  };
}

export function registrationToRow(row: Registration): Row {
  return {
    id: row.id,
    event_id: row.eventId,
    person_id: row.personId,
    headcount: row.headcount,
    note: row.note,
    at: row.at,
  };
}

export function registrationFromRow(row: Row): Registration {
  return {
    id: String(row.id),
    eventId: String(row.event_id),
    personId: String(row.person_id),
    headcount: Number(row.headcount ?? 1),
    note: String(row.note ?? ""),
    at: String(row.at),
  };
}

export function joinToRow(request: JoinRequest): Row {
  return {
    id: request.id,
    code: request.code,
    unit_id: request.unitId,
    name: request.name,
    email: request.email,
    status: request.status,
    role: request.role,
    fund_id: request.fundId,
    person_id: request.personId,
    requester_auth_id: request.requesterAuthId ?? null,
    created_at: request.createdAt,
    decided_at: request.decidedAt ?? null,
  };
}

export function joinFromRow(row: Row): JoinRequest {
  return {
    id: String(row.id),
    code: String(row.code),
    unitId: String(row.unit_id),
    name: String(row.name),
    email: String(row.email),
    status: row.status as JoinRequest["status"],
    role: (row.role as JoinRequest["role"]) ?? null,
    fundId: (row.fund_id as string | null) ?? null,
    personId: (row.person_id as string | null) ?? null,
    requesterAuthId: (row.requester_auth_id as string | null) ?? undefined,
    createdAt: String(row.created_at),
    decidedAt: (row.decided_at as string | null) ?? undefined,
  };
}

/** Keep a person linked only when the shared books already attached this account. */
export function stampSession(people: Person[], session: { userId: string; email: string } | null): Person[] {
  if (!session) return people;
  return people.map((person) => {
    if (person.authUserId === session.userId) return person;
    return person;
  });
}

export function sliceSignature(slice: LedgerSlice): string {
  return JSON.stringify(slice);
}
