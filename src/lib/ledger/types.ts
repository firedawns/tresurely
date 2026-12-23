export type Role =
  | "member"
  | "fund_approver"
  | "fund_coordinator"
  | "church_leader"
  | "treasurer"
  | "admin";

export type Kind = "income" | "expense";

/**
 * `posted` is a recorded gift, or a legacy in-app disbursement.
 * `approved` means the treasurer signed off and payment happens outside the app.
 */
export type Status = "posted" | "pending" | "changes" | "rejected" | "approved";

export type HomeMode = "dashboard" | "simple";

export type UnitKind = "national" | "province" | "local" | "church";

/** A level in the church family. Higher levels contain the units under them. */
export type Unit = {
  id: string;
  name: string;
  kind: UnitKind;
  parentId: string | null;
  /** Public id such as STA-4821. The app assigns it. People do not invent one. */
  code?: string;
  city?: string;
  craNumber?: string;
};

export type ApproverSlot = {
  approverId: string;
  backupId: string;
};

export type Person = {
  id: string;
  name: string;
  role: Role;
  bands: string[];
  /** Home level. A treasurer sees this unit and everything under it. */
  unitId: string;
  /** Supabase auth user, when the shared demo is on. Absent in the on-device books. */
  authUserId?: string;
  /** Collected at setup or on an invite. Sign-in does not email this address. */
  email?: string;
  /** Set when this person was invited. They confirm it on the join link. */
  invitedById?: string;
  /** Secret on the invite link. Not the person id. */
  inviteToken?: string;
  /** False until they finish the join form. Missing means they can sign in. */
  inviteAccepted?: boolean;
};

export type Program = {
  id: string;
  name: string;
  band: string;
  budget: number;
  purpose: string;
  /** Church, or a higher level, that owns this fund. */
  unitId: string;
  closed: boolean;
  /** Optional. A coordinator sees this fund and no others. */
  coordinatorId: string | null;
  /**
   * Church leader who opened the fund. They are inserted as an approver
   * layer before the treasurer when they are not already named on a slot.
   */
  creatorId: string | null;
  /** Members added to this fund. They cannot browse funds they are not on. */
  memberIds: string[];
  /** Optional date after which the expense link stops. */
  closesOn?: string;
  /** Required fund approver and a different backup. Neither may be blank. */
  primary: ApproverSlot;
  /** Zero to two further levels before the treasurer. */
  extraLevels: ApproverSlot[];
};

export type TimelineAction =
  | "submitted"
  | "approved"
  | "returned"
  | "rejected"
  | "resubmitted"
  | "marked_paid"
  | "escalated";

export type TimelineEvent = {
  id: string;
  at: string;
  actorId: string;
  action: TimelineAction;
  comment: string;
  step: string;
};

export type PaidNote = {
  date: string;
  method: string;
  byId: string;
  at: string;
};

export type Entry = {
  id: string;
  kind: Kind;
  amount: number;
  programId: string | null;
  category: string;
  note: string;
  date: string;
  status: Status;
  personId: string;
  reviewNote: string;
  /** Name typed on a public donate or expense link. Empty for in-app entries. */
  externalName: string;
  /** True when the gift came through the fund's donate link. */
  taxDeductible: boolean;
  receiptName: string;
  receiptDataUrl: string;
  /** Index into the fund approval chain. The treasurer is the last step. */
  stepIndex: number;
  timeline: TimelineEvent[];
  paidNote: PaidNote | null;
  /** Level for a gift that is not tagged to a fund. */
  unitId?: string;
  /** A starting balance, not a gift and not a claim. */
  openingBalance?: boolean;
  /** Set when the submitter cannot sign, so one treasurer up (or a peer) must. */
  escalatedToId?: string | null;
  /** No one else can sign. Never approve this automatically. */
  needsSecondApprover?: boolean;
};

export type ParishEvent = {
  id: string;
  title: string;
  date: string;
  time: string;
  place: string;
  blurb: string;
  unitId: string;
};

export type JoinRequest = {
  id: string;
  code: string;
  unitId: string;
  name: string;
  email: string;
  status: "pending" | "approved" | "declined";
  role: Role | null;
  fundId: string | null;
  personId: string | null;
  requesterAuthId?: string;
  createdAt: string;
  decidedAt?: string;
};

export type Registration = {
  id: string;
  eventId: string;
  personId: string;
  headcount: number;
  note: string;
  at: string;
};

export type View =
  | { name: "home" }
  | { name: "programs" }
  | { name: "program"; id: string }
  | { name: "entry"; kind: Kind; programId?: string; entryId?: string }
  | { name: "approvals" }
  | { name: "request"; id: string }
  | { name: "activity" }
  | { name: "people" }
  | { name: "invite" }
  | { name: "claims" }
  | { name: "events" }
  | { name: "event"; id: string }
  | { name: "report" }
  | { name: "balances" }
  | { name: "fund"; id: string }
  | { name: "tree" }
  | { name: "church" }
  | { name: "more" }
  | { name: "requests" }
  | { name: "install" }
  | { name: "receipts" };
