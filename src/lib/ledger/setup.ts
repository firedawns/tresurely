import type { IntendedUse } from "./roles";
import type { Entry, Person, Program, Unit, UnitKind } from "./types";

/** Bump when a saved browser must not keep the previous books. */
export const STORAGE_VERSION = 6;

export type OnboardingStep =
  | "welcome"
  | "account"
  | "role"
  | "church-id"
  | "not-found"
  | "pending"
  | "duplicate"
  | "org"
  | "created-id"
  | "churches"
  | "church"
  | "fund"
  | "balance"
  | "invite"
  | "done";

export type BooksKind = "empty" | "own" | "demo";

export type SetupMeta = {
  onboarding: OnboardingStep;
  currency: string;
  checklistDismissed: boolean;
  books: BooksKind;
  pendingAccount: { name: string; email: string; intendedUse?: IntendedUse } | null;
  pendingRequestId: string | null;
  issuedCode: string | null;
};

export const CURRENCIES = ["CAD", "USD", "EUR", "GBP"] as const;

export const LEVELS: { kind: UnitKind; label: string; hint: string }[] = [
  { kind: "national", label: "Country", hint: "Sees every province under it" },
  { kind: "province", label: "Province or region", hint: "Sees the cities and churches under it" },
  { kind: "local", label: "City or area", hint: "Sees the churches in this place" },
  { kind: "church", label: "Local church", hint: "Just this church" },
];

export function blankMeta(): SetupMeta {
  return {
    onboarding: "welcome",
    currency: "CAD",
    checklistDismissed: false,
    books: "empty",
    pendingAccount: null,
    pendingRequestId: null,
    issuedCode: null,
  };
}

/** Zero-width characters mobile keyboards sometimes leave in an email. */
const INVISIBLE = /[\u200B-\u200D\uFEFF\u2060\u00AD]/g;

/** Trim, drop invisible characters, and lowercase. Safe to send to Supabase. */
export function normalizeEmail(value: string): string {
  return value.replace(INVISIBLE, "").trim().toLowerCase();
}

export function emailOk(value: string): boolean {
  const text = value.replace(INVISIBLE, "").trim();
  if (text.length < 5 || text.length > 120 || text.includes(" ")) return false;
  const at = text.indexOf("@");
  return at > 0 && text.indexOf(".", at) > at + 1;
}

/**
 * Account and church-id are in progress. A Supabase session must not move them:
 * sign-up has not finished choosing a church yet.
 */
export function profileStepPinned(step: OnboardingStep): boolean {
  return step === "account" || step === "role" || step === "church-id";
}

/** Why Continue cannot advance. Null when the account step is ready to submit. */
export function profileBlockReason(
  name: string,
  email: string,
  password: string,
  needsPassword: boolean,
): string | null {
  const trimmed = name.trim();
  if (trimmed.length <= 1)
    return trimmed.length === 0 ? "Add your name." : "Name needs at least two letters.";
  if (!emailOk(email)) {
    const cleaned = email.replace(INVISIBLE, "").trim();
    if (!cleaned) return "Add your email.";
    if (cleaned.includes(" "))
      return "That email has a space in it. Delete the space and try again.";
    return "That email does not look usable.";
  }
  if (needsPassword && password.length < 6) return "Password needs at least 6 characters.";
  return null;
}

/** Steps after the account and the organization can be skipped. */
export function nextStep(step: OnboardingStep): OnboardingStep {
  if (step === "created-id") return "churches";
  if (step === "church" || step === "churches") return "fund";
  if (step === "fund") return "balance";
  if (step === "balance") return "invite";
  if (step === "invite") return "done";
  return step;
}

export type CheckItem = {
  id: "fund" | "church" | "invite" | "entry" | "opening";
  label: string;
  hint: string;
  done: boolean;
  optional?: boolean;
};

export function gettingStarted(input: {
  units: Unit[];
  people: Person[];
  programs: Program[];
  entries: Entry[];
}): CheckItem[] {
  return [
    {
      id: "fund",
      label: "Create a fund",
      hint: "Name what the money is for. The expense link opens with the fund.",
      done: input.programs.length > 0,
    },
    {
      id: "church",
      label: "Add a church",
      hint: "A church sits under your level and gets its own leader.",
      done: input.units.some((unit) => unit.kind === "church"),
    },
    {
      id: "invite",
      label: "Invite someone",
      hint: "Church leaders and coordinators only see what you give them.",
      done: input.people.length > 1,
    },
    {
      id: "entry",
      label: "Record a gift or expense",
      hint: "The first money in or out is the start of the books.",
      done: input.entries.some((entry) => !entry.openingBalance),
    },
    {
      id: "opening",
      label: "Record an opening balance",
      hint: "Optional. The amount already in a fund, as of a date.",
      done: input.entries.some((entry) => Boolean(entry.openingBalance)),
      optional: true,
    },
  ];
}

/**
 * Versions before 5 were the filled demo parish. They are cleared on purpose
 * so a returning browser does not look like a fresh install that already has
 * sample books. Demo data loads only from Load demo data.
 */
export function migrateStored(version: number): "wipe" | "keep" {
  return version < 5 ? "wipe" : "keep";
}
