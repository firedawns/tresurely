import type { Entry, Person, Program } from "./types";

export const ORG = "Jesus Youth Ontario";
export const BANDS = ["Youth", "Formation", "Outreach", "Family"] as const;

export const EXPENSE_CATEGORIES = [
  "Venue",
  "Travel",
  "Supplies",
  "Food",
  "Printing",
  "Honorarium",
  "Other",
] as const;

export const INCOME_CATEGORIES = [
  "Offering",
  "Registration",
  "Donation",
  "Grant",
  "Other",
] as const;

export const ADMIN_ID = "amelia";

export function seedPeople(): Person[] {
  return [
    { id: ADMIN_ID, name: "Amelia Costa", role: "admin", bands: [...BANDS] },
    { id: "daniel", name: "Daniel Mathew", role: "member", bands: ["Youth", "Formation"] },
    { id: "sara", name: "Sara Joseph", role: "member", bands: ["Outreach"] },
  ];
}

export function seedPrograms(): Program[] {
  return [
    { id: "retreat", name: "Youth Retreat", band: "Youth", budget: 800_000 },
    { id: "hs30", name: "HS30 Challenge", band: "Formation", budget: 250_000 },
    { id: "outreach", name: "Parish Outreach", band: "Outreach", budget: 100_000 },
    { id: "family", name: "Family Day", band: "Family", budget: 300_000 },
  ];
}

export function seedEntries(): Entry[] {
  return [
    {
      id: "e1",
      kind: "income",
      amount: 940_000,
      programId: null,
      category: "Donation",
      note: "Fall donor gifts",
      date: "2026-11-02",
      status: "posted",
      personId: ADMIN_ID,
      reviewNote: "",
      externalName: "",
      taxDeductible: false,
    },
    {
      id: "e2",
      kind: "income",
      amount: 320_000,
      programId: "retreat",
      category: "Registration",
      note: "Retreat registrations",
      date: "2026-11-12",
      status: "posted",
      personId: ADMIN_ID,
      reviewNote: "",
      externalName: "",
      taxDeductible: false,
    },
    {
      id: "e3",
      kind: "income",
      amount: 115_000,
      programId: "hs30",
      category: "Offering",
      note: "HS30 contributions",
      date: "2026-11-18",
      status: "posted",
      personId: ADMIN_ID,
      reviewNote: "",
      externalName: "",
      taxDeductible: false,
    },
    {
      id: "e4",
      kind: "expense",
      amount: 420_000,
      programId: "retreat",
      category: "Venue",
      note: "Venue deposit",
      date: "2026-11-20",
      status: "posted",
      personId: ADMIN_ID,
      reviewNote: "",
      externalName: "",
      taxDeductible: false,
    },
    {
      id: "e5",
      kind: "expense",
      amount: 100_000,
      programId: "retreat",
      category: "Travel",
      note: "Speaker travel",
      date: "2026-11-28",
      status: "posted",
      personId: ADMIN_ID,
      reviewNote: "",
      externalName: "",
      taxDeductible: false,
    },
    {
      id: "e6",
      kind: "expense",
      amount: 38_000,
      programId: "hs30",
      category: "Printing",
      note: "Challenge booklets",
      date: "2026-11-22",
      status: "posted",
      personId: ADMIN_ID,
      reviewNote: "",
      externalName: "",
      taxDeductible: false,
    },
    {
      id: "e7",
      kind: "expense",
      amount: 12_000,
      programId: "outreach",
      category: "Food",
      note: "Welcome table snacks",
      date: "2026-11-29",
      status: "posted",
      personId: ADMIN_ID,
      reviewNote: "",
      externalName: "",
      taxDeductible: false,
    },
    {
      id: "e8",
      kind: "expense",
      amount: 64_000,
      programId: "retreat",
      category: "Travel",
      note: "Bus charter for Saturday",
      date: "2026-12-01",
      status: "pending",
      personId: "daniel",
      reviewNote: "",
      externalName: "",
      taxDeductible: false,
    },
    {
      id: "e9",
      kind: "expense",
      amount: 8_500,
      programId: "hs30",
      category: "Supplies",
      note: "Notebooks for the 30 days",
      date: "2026-12-02",
      status: "pending",
      personId: "daniel",
      reviewNote: "",
      externalName: "",
      taxDeductible: false,
    },
    {
      id: "e10",
      kind: "expense",
      amount: 4_600,
      programId: "outreach",
      category: "Printing",
      note: "Parish flyers",
      date: "2026-12-02",
      status: "changes",
      personId: "sara",
      reviewNote: "Add the print shop name so we can match the receipt.",
      externalName: "",
      taxDeductible: false,
    },
  ];
}
