import type { Entry, ParishEvent, Person, Program, Registration, TimelineEvent, Unit } from "./types";

export const ORG = "St. Brigid Parish";
export const ORG_PLACE = "Toronto";
export const DEMO_TITLE = "Church family";
export const DEMO_PLACE = "Canada";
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
export const ONTARIO_TREASURER_ID = "claire";
export const CANADA_TREASURER_ID = "naomi";
export const CHURCH_LEADER_ID = "ruth";

export const UNIT_CANADA = "canada";
export const UNIT_ONTARIO = "ontario";
export const UNIT_TORONTO = "toronto";
export const UNIT_LONDON = "london";
export const UNIT_BRIGID = "brigid";
export const UNIT_ANNE = "anne";
export const UNIT_PAUL = "paul";

export const ROLES = ["member", "fund_approver", "fund_coordinator", "church_leader", "treasurer", "admin"] as const;

function receiptSvg(title: string, amount: string): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="360"><rect width="640" height="360" fill="#f4f1ea"/><rect x="28" y="28" width="584" height="304" fill="none" stroke="#1e201b" stroke-width="3"/><text x="52" y="92" font-family="Georgia, serif" font-size="28" fill="#141510">${title}</text><text x="52" y="156" font-family="Georgia, serif" font-size="48" fill="#141510">${amount}</text><text x="52" y="214" font-family="sans-serif" font-size="18" fill="#6f6b62">Sample receipt</text><text x="52" y="252" font-family="sans-serif" font-size="16" fill="#6f6b62">Demo only. Not a real invoice.</text></svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

export function seedUnits(): Unit[] {
  return [
    { id: UNIT_CANADA, name: "Canada", kind: "national", parentId: null, code: "CAN-2401", city: "Ottawa" },
    { id: UNIT_ONTARIO, name: "Ontario", kind: "province", parentId: UNIT_CANADA, code: "ONT-3512", city: "Toronto" },
    { id: UNIT_TORONTO, name: "Toronto", kind: "local", parentId: UNIT_ONTARIO, code: "TOR-6190", city: "Toronto" },
    { id: UNIT_LONDON, name: "London", kind: "local", parentId: UNIT_ONTARIO, code: "LON-7742", city: "London" },
    { id: UNIT_BRIGID, name: "St. Brigid", kind: "church", parentId: UNIT_TORONTO, code: "STB-4821", city: "Toronto" },
    { id: UNIT_ANNE, name: "St. Anne", kind: "church", parentId: UNIT_TORONTO, code: "STA-2638", city: "Toronto" },
    { id: UNIT_PAUL, name: "St. Paul", kind: "church", parentId: UNIT_LONDON, code: "STP-9054", city: "London" },
  ];
}

export function seedPeople(): Person[] {
  const all = [...BANDS];
  return [
    { id: CANADA_TREASURER_ID, name: "Naomi Singh", role: "treasurer", bands: all, unitId: UNIT_CANADA },
    { id: ONTARIO_TREASURER_ID, name: "Claire Beaulieu", role: "treasurer", bands: all, unitId: UNIT_ONTARIO },
    { id: TREASURER_ID, name: "Thomas Reid", role: "treasurer", bands: all, unitId: UNIT_TORONTO },
    { id: "owen", name: "Owen Blake", role: "treasurer", bands: all, unitId: UNIT_LONDON },
    { id: ADMIN_ID, name: "Amelia Costa", role: "admin", bands: all, unitId: UNIT_BRIGID },
    { id: "daniel", name: "Daniel Mathew", role: "fund_approver", bands: ["Youth", "Facilities"], unitId: UNIT_BRIGID },
    { id: "priya", name: "Priya Nair", role: "fund_approver", bands: ["Youth", "Outreach"], unitId: UNIT_BRIGID },
    { id: "sara", name: "Sara Joseph", role: "fund_approver", bands: ["Outreach", "Facilities"], unitId: UNIT_BRIGID },
    { id: "helen", name: "Helen Okonkwo", role: "fund_approver", bands: ["Facilities", "Outreach"], unitId: UNIT_BRIGID },
    { id: "jonah", name: "Jonah Lee", role: "member", bands: ["Youth"], unitId: UNIT_BRIGID },
    { id: "grace", name: "Grace Fernandes", role: "member", bands: ["Outreach", "Facilities"], unitId: UNIT_BRIGID },
    { id: CHURCH_LEADER_ID, name: "Ruth Abebe", role: "church_leader", bands: [], unitId: UNIT_ANNE },
    { id: "leah", name: "Leah Thomas", role: "fund_approver", bands: ["Youth", "Outreach"], unitId: UNIT_ANNE },
    { id: "sam", name: "Sam Patel", role: "fund_approver", bands: ["Outreach", "Facilities"], unitId: UNIT_ANNE },
    { id: "imani", name: "Imani Brooks", role: "fund_coordinator", bands: ["Youth"], unitId: UNIT_ANNE },
    { id: "noah", name: "Noah Kim", role: "member", bands: ["Outreach"], unitId: UNIT_ANNE },
    { id: "nora", name: "Nora Ellis", role: "church_leader", bands: [], unitId: UNIT_PAUL },
    { id: "maya", name: "Maya Singh", role: "fund_approver", bands: ["Outreach"], unitId: UNIT_PAUL },
    { id: "chris", name: "Chris Doyle", role: "fund_approver", bands: ["Facilities"], unitId: UNIT_PAUL },
    { id: "ada", name: "Ada Mensah", role: "member", bands: ["Outreach", "Facilities"], unitId: UNIT_PAUL },
  ];
}

function fund(
  partial: Omit<Program, "purpose" | "closed" | "coordinatorId" | "creatorId" | "memberIds"> &
    Partial<Pick<Program, "purpose" | "closed" | "coordinatorId" | "creatorId" | "memberIds">>,
): Program {
  return {
    purpose: "",
    closed: false,
    coordinatorId: null,
    creatorId: null,
    memberIds: [],
    ...partial,
  };
}

export function seedPrograms(): Program[] {
  return [
    fund({
      id: "youth",
      name: "Youth Ministry",
      band: "Youth",
      budget: 800_000,
      purpose: "Youth nights, retreats, and the Saturday van.",
      unitId: UNIT_BRIGID,
      memberIds: ["jonah"],
      primary: { approverId: "daniel", backupId: "priya" },
      extraLevels: [],
    }),
    fund({
      id: "outreach",
      name: "Parish Outreach",
      band: "Outreach",
      budget: 450_000,
      purpose: "Welcome table, neighbourhood flyers, and the food drive.",
      unitId: UNIT_BRIGID,
      memberIds: ["grace"],
      primary: { approverId: "sara", backupId: "helen" },
      extraLevels: [{ approverId: "priya", backupId: "daniel" }],
    }),
    fund({
      id: "facilities",
      name: "Building Care",
      band: "Facilities",
      budget: 1_200_000,
      purpose: "Hall, rectory, and ordinary building upkeep.",
      unitId: UNIT_BRIGID,
      memberIds: ["grace"],
      primary: { approverId: "helen", backupId: "daniel" },
      extraLevels: [
        { approverId: "sara", backupId: "priya" },
        { approverId: "priya", backupId: "sara" },
      ],
    }),
    fund({
      id: "anne-choir",
      name: "Choir and music",
      band: "Youth",
      budget: 180_000,
      purpose: "Sheet music, guest musicians, and piano tuning.",
      unitId: UNIT_ANNE,
      coordinatorId: "imani",
      creatorId: CHURCH_LEADER_ID,
      primary: { approverId: "leah", backupId: "sam" },
      extraLevels: [],
    }),
    fund({
      id: "anne-meals",
      name: "Community meals",
      band: "Outreach",
      budget: 240_000,
      purpose: "Thursday supper for neighbours.",
      unitId: UNIT_ANNE,
      creatorId: CHURCH_LEADER_ID,
      memberIds: ["noah"],
      primary: { approverId: "sam", backupId: "leah" },
      extraLevels: [],
    }),
    fund({
      id: "paul-food",
      name: "Food bank",
      band: "Outreach",
      budget: 300_000,
      purpose: "Groceries for the Friday pantry.",
      unitId: UNIT_PAUL,
      memberIds: ["ada"],
      primary: { approverId: "maya", backupId: "chris" },
      extraLevels: [],
    }),
    fund({
      id: "paul-hall",
      name: "Hall upkeep",
      band: "Facilities",
      budget: 500_000,
      purpose: "Heat, small repairs, and hall supplies.",
      unitId: UNIT_PAUL,
      memberIds: ["ada"],
      primary: { approverId: "chris", backupId: "maya" },
      extraLevels: [{ approverId: "maya", backupId: "chris" }],
    }),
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
      unitId: UNIT_BRIGID,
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
    {
      id: "gift-anne",
      kind: "income",
      amount: 12_500,
      programId: "anne-meals",
      category: "Donation",
      note: "Thursday supper gift",
      date: "2026-12-03",
      status: "posted",
      personId: CHURCH_LEADER_ID,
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
      id: "claim-scores",
      ...emptyClaim,
      amount: 6_400,
      programId: "anne-choir",
      category: "Supplies",
      note: "Advent anthem copies",
      date: "2026-12-03",
      status: "pending",
      personId: "noah",
      receiptName: "",
      receiptDataUrl: "",
      stepIndex: 0,
      timeline: [stamp("tl-scores-1", "2026-12-03T19:00:00.000Z", "noah", "submitted", "Choir copies for Sunday.", "Submitted")],
    },
    {
      id: "claim-pantry",
      ...emptyClaim,
      amount: 18_200,
      programId: "paul-food",
      category: "Food",
      note: "Friday pantry restock",
      date: "2026-12-02",
      status: "approved",
      personId: "ada",
      receiptName: "",
      receiptDataUrl: "",
      stepIndex: 1,
      timeline: [
        stamp("tl-pantry-1", "2026-12-02T15:00:00.000Z", "ada", "submitted", "Rice, oil, and tins.", "Submitted"),
        stamp("tl-pantry-2", "2026-12-02T18:00:00.000Z", "maya", "approved", "Matches the pantry list.", "Fund approver"),
        stamp("tl-pantry-3", "2026-12-03T11:00:00.000Z", "owen", "approved", "Approved. Pay outside the app.", "Treasurer"),
      ],
    },
    {
      id: "claim-heat",
      ...emptyClaim,
      amount: 42_000,
      programId: "paul-hall",
      category: "Other",
      note: "Hall gas bill",
      date: "2026-12-04",
      status: "pending",
      personId: "ada",
      receiptName: "",
      receiptDataUrl: "",
      stepIndex: 2,
      timeline: [
        stamp("tl-heat-1", "2026-12-04T09:00:00.000Z", "ada", "submitted", "December bill.", "Submitted"),
        stamp("tl-heat-2", "2026-12-04T10:30:00.000Z", "chris", "approved", "Hall account.", "Fund approver"),
        stamp("tl-heat-3", "2026-12-04T12:00:00.000Z", "maya", "approved", "Second look done.", "Second approver"),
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
      unitId: UNIT_BRIGID,
    },
    {
      id: "retreat",
      title: "Youth winter retreat",
      date: "2027-01-17",
      time: "09:00",
      place: "Queen of Apostles centre",
      blurb: "One night away for the youth group. Register yourself and say if a parent is coming along.",
      unitId: UNIT_BRIGID,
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
