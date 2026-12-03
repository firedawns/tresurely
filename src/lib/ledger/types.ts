export type Role = "admin" | "member";
export type Kind = "income" | "expense";
export type Status = "posted" | "pending" | "changes" | "rejected";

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
  | { name: "invite" };
