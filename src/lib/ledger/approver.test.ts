import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { approvalChain, canDecide } from "./chain.ts";
import { defaultApproverId, normalizeStepIndex, withDefaultApprover } from "./approver.ts";
import { openingOn } from "./select.ts";
import { inviteContext } from "./join.ts";
import { weekBounds, weeklySummary } from "./report.ts";
import type { Entry, Person, Program, Unit } from "./types.ts";

const units: Unit[] = [
  { id: "toronto", name: "Toronto", kind: "local", parentId: null },
  { id: "brigid", name: "St. Brigid", kind: "church", parentId: "toronto" },
];

const treasurer: Person = { id: "ada", name: "Ada Mensah", role: "treasurer", bands: [], unitId: "toronto" };
const leader: Person = { id: "ruth", name: "Ruth Abebe", role: "church_leader", bands: [], unitId: "brigid" };
const member: Person = { id: "jonah", name: "Jonah Lee", role: "member", bands: [], unitId: "brigid" };

function bareFund(unitId: string): Program {
  return {
    id: "youth",
    name: "Youth",
    band: "Youth",
    budget: 0,
    purpose: "Nights",
    unitId,
    closed: false,
    coordinatorId: null,
    creatorId: null,
    memberIds: [],
    primary: { approverId: "", backupId: "" },
    extraLevels: [],
  };
}

describe("default approver", () => {
  it("uses the church leader on a church fund and the treasurer above that", () => {
    assert.equal(defaultApproverId("brigid", [treasurer, leader], units), "ruth");
    assert.equal(defaultApproverId("toronto", [treasurer, leader], units), "ada");
    const fund = withDefaultApprover(bareFund("brigid"), [treasurer, leader, member], units);
    assert.equal(fund.primary.approverId, "ruth");
    assert.equal(approvalChain(fund).at(-1)?.kind, "treasurer");
    assert.ok(approvalChain(fund).some((step) => step.slot?.approverId === "ruth"));
  });

  it("skips a step only the claimant can sign when someone else can sign later", () => {
    const fund = withDefaultApprover(bareFund("brigid"), [treasurer, leader], units);
    const claim = { personId: "ruth", stepIndex: 0 };
    const steps = approvalChain(fund);
    const index = normalizeStepIndex(claim, steps, fund, [treasurer, leader], units);
    assert.equal(steps[index]?.kind, "treasurer");
    const gate = canDecide(
      treasurer,
      { ...claimEntry("ruth"), programId: fund.id, stepIndex: index },
      fund,
      units,
      [treasurer, leader],
    );
    assert.equal(gate.ok, true);
  });

  it("lets the only treasurer sign when nobody else exists", () => {
    const fund = withDefaultApprover(bareFund("toronto"), [treasurer], units);
    const entry = claimEntry("ada");
    const gate = canDecide(treasurer, entry, fund, units, [treasurer]);
    assert.equal(gate.ok, true);
  });
});

describe("opening balance", () => {
  it("counts a posted opening entry and leaves ordinary gifts separate", () => {
    const entries: Entry[] = [
      claimEntry("ada", { kind: "income", status: "posted", amount: 50_000, openingBalance: true, date: "2026-12-01", programId: "youth" }),
      claimEntry("ada", { kind: "income", status: "posted", amount: 10_000, date: "2026-12-02", programId: "youth", id: "gift" }),
    ];
    assert.equal(openingOn(entries, "youth"), 50_000);
    const { start, end } = weekBounds("2026-12-04");
    const row = weeklySummary(entries, [bareFund("toronto")], start, end)[0];
    assert.equal(row?.openingTotal, 50_000);
    assert.equal(row?.approvedCount, 0);
  });
});

describe("invite join context", () => {
  it("names the inviter, the organization, and the fund", () => {
    const guest: Person = {
      id: "imani",
      name: "Imani Brooks",
      email: "imani@parish.ca",
      role: "fund_coordinator",
      bands: [],
      unitId: "brigid",
      invitedById: "ada",
      inviteAccepted: false,
    };
    const fund = { ...bareFund("brigid"), coordinatorId: "imani" };
    const context = inviteContext(guest, [treasurer, leader, guest], units, [fund]);
    assert.equal(context.inviterName, "Ada Mensah");
    assert.equal(context.orgName, "Toronto");
    assert.equal(context.churchName, "St. Brigid");
    assert.equal(context.fundName, "Youth");
  });
});

function claimEntry(personId: string, patch: Partial<Entry> = {}): Entry {
  return {
    id: "claim",
    kind: "expense",
    amount: 100,
    programId: "youth",
    category: "Supplies",
    note: "Paper",
    date: "2026-12-04",
    status: "pending",
    personId,
    reviewNote: "",
    externalName: "",
    taxDeductible: false,
    receiptName: "",
    receiptDataUrl: "",
    stepIndex: 0,
    timeline: [],
    paidNote: null,
    ...patch,
  };
}
