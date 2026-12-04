export type Role = "member" | "fund_approver" | "treasurer" | "admin";
export type Kind = "income" | "expense";

/**
 * `posted` is a recorded gift, or a legacy in-app disbursement.
 * `approved` means the treasurer signed off and payment happens outside the app.
 */
export type Status = "posted" | "pending" | "changes" | "rejected" | "approved";

export type HomeMode = "dashboard" | "simple";

export type ApproverSlot = {
  approverId: string;
  backupId: string;
};

export type Person = {
  id: string;
  name: string;
  role: Role;
  bands: string[];
};

export type Program = {
  id: string;
  name: string;
  band: string;
  budget: number;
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
  | "marked_paid";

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
};

export type ParishEvent = {
  id: string;
  title: string;
  date: string;
  time: string;
  place: string;
  blurb: string;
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
  | { name: "more" }
  | { name: "install" }
  | { name: "receipts" };
