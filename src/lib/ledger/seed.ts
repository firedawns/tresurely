import type { Entry, ParishEvent, Person, Program, Registration, TimelineEvent } from "./types";

export const ORG = "St. Brigid Parish";
export const ORG_PLACE = "Toronto";
export const BANDS = ["Youth", "Outreach", "Facilities"] as const;

export const EXPENSE_CATEGORIES = [
  "Venue",
  "Travel",
  "Supplies",
  "Food",
  "Printing",
  "Honorarium",
  "Other",
] as const;

export const INCOME_CATEGORIES = ["Offering", "Registration", "Donation", "Grant", "Other"] as const;

export const ADMIN_ID = "amelia";
export const TREASURER_ID = "thomas";

export const ROLES = ["member", "fund_approver", "treasurer", "admin"] as const;

function receiptSvg(title: string, amount: string): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="360"><rect width="640" height="360" fill="#f4f1ea"/><rect x="28" y="28" width="584" height="304" fill="none" stroke="#1e201b" stroke-width="3"/><text x="52" y="92" font-family="Georgia, serif" font-size="28" fill="#141510">${title}</text><text x="52" y="156" font-family="Georgia, serif" font-size="48" fill="#141510">${amount}</text><text x="52" y="214" font-family="sans-serif" font-size="18" fill="#6f6b62">St. Brigid Parish · sample receipt</text><text x="52" y="252" font-family="sans-serif" font-size="16" fill="#6f6b62">Demo only. Not a real invoice.</text></svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

export function seedPeople(): Person[] {
  const all = [...BANDS];
  return [
    { id: ADMIN_ID, name: "Amelia Costa", role: "admin", bands: all },
    { id: TREASURER_ID, name: "Thomas Reid", role: "treasurer", bands: all },
    { id: "daniel", name: "Daniel Mathew", role: "fund_approver", bands: ["Youth", "Facilities"] },
    { id: "priya", name: "Priya Nair", role: "fund_approver", bands: ["Youth", "Outreach"] },
    { id: "sara", name: "Sara Joseph", role: "fund_approver", bands: ["Outreach", "Facilities"] },
    { id: "helen", name: "Helen Okonkwo", role: "fund_approver", bands: ["Facilities", "Outreach"] },
    { id: "jonah", name: "Jonah Lee", role: "member", bands: ["Youth"] },
    { id: "grace", name: "Grace Fernandes", role: "member", bands: ["Outreach", "Facilities"] },
  ];
}

export function seedPrograms(): Program[] {
  return [
    {
      id: "youth",
      name: "Youth Ministry",
      band: "Youth",
      budget: 800_000,
      primary: { approverId: "daniel", backupId: "priya" },
      extraLevels: [],
    },
    {
      id: "outreach",
      name: "Parish Outreach",
      band: "Outreach",
      budget: 450_000,
      primary: { approverId: "sara", backupId: "helen" },
      extraLevels: [{ approverId: "priya", backupId: "daniel" }],
    },
    {
      id: "facilities",
      name: "Building Care",
      band: "Facilities",
      budget: 1_200_000,
      primary: { approverId: "helen", backupId: "daniel" },
      extraLevels: [
        { approverId: "sara", backupId: "priya" },
        { approverId: "priya", backupId: "sara" },
      ],
    },
  ];
}

function stamp(
  id: string,
  at: string,
  actorId: string,
  action: TimelineEvent["action"],
  comment: string,
  step: string,
): TimelineEvent {
  return { id, at, actorId, action, comment, step };
}

const emptyClaim = {
  kind: "expense" as const,
  externalName: "",
  taxDeductible: false,
  reviewNote: "",
  paidNote: null,
};

export function seedEntries(): Entry[] {
  return [
    {
      id: "gift-fall",
      kind: "income",
      amount: 420_000,
      programId: null,
      category: "Offering",
      note: "November general offering",
      date: "2026-11-16",
      status: "posted",
      personId: TREASURER_ID,
      reviewNote: "",
      externalName: "",
      taxDeductible: false,
      receiptName: "",
      receiptDataUrl: "",
      stepIndex: 0,
      timeline: [],
      paidNote: null,
    },
    {
      id: "gift-potluck",
      kind: "income",
      amount: 36_000,
      programId: "outreach",
      category: "Donation",
      note: "Potluck freewill gifts",
      date: "2026-11-23",
      status: "posted",
      personId: "link",
      reviewNote: "",
      externalName: "The Okeke family",
      taxDeductible: true,
      receiptName: "",
      receiptDataUrl: "",
      stepIndex: 0,
      timeline: [],
      paidNote: null,
    },
    {
      id: "claim-bus",
      ...emptyClaim,
      amount: 24_860,
      programId: "youth",
      category: "Travel",
      note: "Van rental for the youth night",
      date: "2026-12-01",
      status: "pending",
      personId: "jonah",
      receiptName: "van-rental.svg",
      receiptDataUrl: receiptSvg("Van rental", "$248.60"),
      stepIndex: 0,
      timeline: [
        stamp("tl-bus-1", "2026-12-01T14:10:00.000Z", "jonah", "submitted", "Saturday night drop-off.", "Submitted"),
      ],
    },
    {
      id: "claim-snacks",
      ...emptyClaim,
      amount: 8_640,
      programId: "outreach",
      category: "Food",
      note: "Welcome table groceries",
      date: "2026-12-02",
      status: "pending",
      personId: "grace",
      receiptName: "metro-receipt.jpg",
      receiptDataUrl: "",
      stepIndex: 2,
      timeline: [
        stamp("tl-snacks-1", "2026-12-02T13:05:00.000Z", "grace", "submitted", "Coffee, fruit, and cups.", "Submitted"),
        stamp("tl-snacks-2", "2026-12-02T18:40:00.000Z", "sara", "approved", "Matches the outreach plan.", "Fund approver"),
        stamp("tl-snacks-3", "2026-12-03T15:12:00.000Z", "priya", "approved", "Second look is fine.", "Second approver"),
      ],
    },
    {
      id: "claim-daniel",
      ...emptyClaim,
      amount: 4_215,
      programId: "youth",
      category: "Supplies",
      note: "Name tags and markers",
      date: "2026-12-03",
      status: "pending",
      personId: "daniel",
      receiptName: "staples.jpg",
      receiptDataUrl: "",
      stepIndex: 0,
      timeline: [
        stamp(
          "tl-daniel-1",
          "2026-12-03T16:20:00.000Z",
          "daniel",
          "submitted",
          "Priya has the backup approval. I cannot sign my own.",
          "Submitted",
        ),
      ],
    },
    {
      id: "claim-flyers",
      ...emptyClaim,
      amount: 4_600,
      programId: "outreach",
      category: "Printing",
      note: "Neighbourhood flyers",
      date: "2026-12-02",
      status: "changes",
      personId: "sara",
      reviewNote: "Add the print shop name so the receipt can be matched.",
      receiptName: "",
      receiptDataUrl: "",
      stepIndex: 0,
      timeline: [
        stamp("tl-flyers-1", "2026-12-02T11:00:00.000Z", "sara", "submitted", "200 copies for the food drive.", "Submitted"),
        stamp(
          "tl-flyers-2",
          "2026-12-02T19:05:00.000Z",
          "helen",
          "returned",
          "Add the print shop name so the receipt can be matched.",
          "Fund approver",
        ),
      ],
    },
    {
      id: "claim-honor",
      ...emptyClaim,
      amount: 15_000,
      programId: "facilities",
      category: "Honorarium",
      note: "Guest speaker thank-you",
      date: "2026-12-01",
      status: "rejected",
      personId: "grace",
      reviewNote: "Needs a parish council minute before it can be a building-care expense.",
      receiptName: "",
      receiptDataUrl: "",
      stepIndex: 0,
      timeline: [
        stamp("tl-honor-1", "2026-12-01T17:30:00.000Z", "grace", "submitted", "Sunday guest.", "Submitted"),
        stamp(
          "tl-honor-2",
          "2026-12-01T21:10:00.000Z",
          "helen",
          "rejected",
          "Needs a parish council minute before it can be a building-care expense.",
          "Fund approver",
        ),
      ],
    },
    {
      id: "claim-venue",
      ...emptyClaim,
      amount: 22_000,
      programId: "youth",
      category: "Venue",
      note: "Hall kitchen deposit",
      date: "2026-12-02",
      status: "approved",
      personId: "jonah",
      receiptName: "hall-deposit.svg",
      receiptDataUrl: receiptSvg("Hall kitchen deposit", "$220.00"),
      stepIndex: 1,
      timeline: [
        stamp("tl-venue-1", "2026-12-02T09:15:00.000Z", "jonah", "submitted", "Deposit for the winter retreat kitchen.", "Submitted"),
        stamp("tl-venue-2", "2026-12-02T12:40:00.000Z", "daniel", "approved", "Receipt matches the hall invoice.", "Fund approver"),
        stamp("tl-venue-3", "2026-12-03T10:05:00.000Z", TREASURER_ID, "approved", "Approved. Pay outside the app.", "Treasurer"),
      ],
    },
    {
      id: "claim-paint",
      ...emptyClaim,
      amount: 9_650,
      programId: "facilities",
      category: "Supplies",
      note: "Touch-up paint for the hall",
      date: "2026-12-03",
      status: "approved",
      personId: "helen",
      receiptName: "paint-store.jpg",
      receiptDataUrl: "",
      stepIndex: 3,
      paidNote: {
        date: "2026-12-04",
        method: "Parish cheque 2144, outside the app",
        byId: TREASURER_ID,
        at: "2026-12-04T15:00:00.000Z",
      },
      timeline: [
        stamp("tl-paint-1", "2026-12-03T11:20:00.000Z", "helen", "submitted", "One gallon, hall cream.", "Submitted"),
        stamp("tl-paint-2", "2026-12-03T14:00:00.000Z", "daniel", "approved", "Backup sign-off. Helen cannot sign her own.", "Fund approver"),
        stamp("tl-paint-3", "2026-12-03T18:10:00.000Z", "sara", "approved", "Fine.", "Second approver"),
        stamp("tl-paint-4", "2026-12-04T13:30:00.000Z", "priya", "approved", "Third look done.", "Third approver"),
        stamp("tl-paint-5", "2026-12-04T14:45:00.000Z", TREASURER_ID, "approved", "Approved. Pay outside the app.", "Treasurer"),
        stamp(
          "tl-paint-6",
          "2026-12-04T15:00:00.000Z",
          TREASURER_ID,
          "marked_paid",
          "Parish cheque 2144, outside the app",
          "Marked as paid",
        ),
      ],
    },
    {
      id: "claim-kettle",
      ...emptyClaim,
      amount: 3_520,
      programId: "facilities",
      category: "Supplies",
      note: "Rectory kettle replacement",
      date: "2026-12-04",
      status: "pending",
      personId: TREASURER_ID,
      receiptName: "kettle.jpg",
      receiptDataUrl: "",
      stepIndex: 3,
      timeline: [
        stamp("tl-kettle-1", "2026-12-04T12:10:00.000Z", TREASURER_ID, "submitted", "The old one failed on Sunday.", "Submitted"),
        stamp("tl-kettle-2", "2026-12-04T13:00:00.000Z", "helen", "approved", "Needed.", "Fund approver"),
        stamp("tl-kettle-3", "2026-12-04T13:40:00.000Z", "sara", "approved", "Agreed.", "Second approver"),
        stamp("tl-kettle-4", "2026-12-04T14:20:00.000Z", "priya", "approved", "Passed to the treasurer.", "Third approver"),
      ],
    },
    {
      id: "claim-books",
      ...emptyClaim,
      amount: 2_800,
      programId: "youth",
      category: "Supplies",
      note: "Advent journals",
      date: "2026-11-18",
      status: "pending",
      personId: "jonah",
      receiptName: "",
      receiptDataUrl: "",
      stepIndex: 0,
      timeline: [
        stamp("tl-books-1", "2026-11-18T20:00:00.000Z", "jonah", "submitted", "Still open from November.", "Submitted"),
      ],
    },
  ];
}

export function seedEvents(): ParishEvent[] {
  return [
    {
      id: "potluck",
      title: "Advent parish potluck",
      date: "2026-12-14",
      time: "12:30",
      place: "Parish hall",
      blurb: "Bring a dish to share. Families sign up with a headcount so the hall can set tables.",
    },
    {
      id: "retreat",
      title: "Youth winter retreat",
      date: "2027-01-17",
      time: "09:00",
      place: "Queen of Apostles centre",
      blurb: "One night away for the youth group. Register yourself and say if a parent is coming along.",
    },
  ];
}

export function seedRegistrations(): Registration[] {
  return [
    {
      id: "reg-jonah",
      eventId: "potluck",
      personId: "jonah",
      headcount: 4,
      note: "Bringing rice and a salad.",
      at: "2026-12-01T18:00:00.000Z",
    },
    {
      id: "reg-grace",
      eventId: "potluck",
      personId: "grace",
      headcount: 2,
      note: "",
      at: "2026-12-02T12:00:00.000Z",
    },
    {
      id: "reg-daniel",
      eventId: "retreat",
      personId: "daniel",
      headcount: 1,
      note: "Driving the van.",
      at: "2026-11-28T16:00:00.000Z",
    },
  ];
}
