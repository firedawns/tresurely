import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { approvalChain, canDecide } from "./chain.ts";
import { defaultApproverId, normalizeStepIndex, placeClaim, withDefaultApprover } from "./approver.ts";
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

  it("never lets the submitter approve, and sends a church leader up one level", () => {
    const province: Unit = { id: "ontario", name: "Ontario", kind: "province", parentId: null };
    const city: Unit = { id: "toronto", name: "Toronto", kind: "local", parentId: "ontario" };
    const church: Unit = { id: "brigid", name: "St. Brigid", kind: "church", parentId: "toronto" };
    const tree = [province, city, church];
    const claire: Person = { id: "claire", name: "Claire Beaulieu", role: "treasurer", bands: [], unitId: "ontario" };
    const ada: Person = { ...treasurer, unitId: "toronto" };
    const ruth: Person = { ...leader, unitId: "brigid" };
    const fund = withDefaultApprover(bareFund("brigid"), [claire, ada, ruth], tree);
    const placed = placeClaim(ruth, fund, approvalChain(fund), [claire, ada, ruth], tree);
    assert.equal(placed.escalatedToId, "ada");
    assert.equal(placed.needsSecondApprover, false);
    assert.match(placed.note, /Escalated to Ada Mensah/);
    const entry = claimEntry("ruth", { stepIndex: placed.stepIndex, escalatedToId: placed.escalatedToId });
    assert.equal(canDecide(ruth, entry, fund, tree, [claire, ada, ruth]).ok, false);
    assert.equal(canDecide(ada, entry, fund, tree, [claire, ada, ruth]).ok, true);
    assert.equal(canDecide(claire, entry, fund, tree, [claire, ada, ruth]).ok, false);
  });

  it("sends the top treasurer's own claim to another treasurer or admin there", () => {
    const admin: Person = { id: "amelia", name: "Amelia Costa", role: "admin", bands: [], unitId: "toronto" };
    const fund = { ...bareFund("toronto"), primary: { approverId: "ada", backupId: "" } };
    const placed = placeClaim(treasurer, fund, approvalChain(fund), [treasurer, admin], units);
    assert.equal(placed.needsSecondApprover, false);
    assert.equal(placed.escalatedToId, "amelia");
    const entry = claimEntry("ada", { escalatedToId: "amelia" });
    assert.equal(canDecide(treasurer, entry, fund, units).ok, false);
    assert.equal(canDecide(admin, entry, fund, units).ok, true);
  });

  it("holds the top treasurer's own claim when nobody else can sign", () => {
    const fund = withDefaultApprover(bareFund("toronto"), [treasurer], units);
    const placed = placeClaim(treasurer, fund, approvalChain(fund), [treasurer], units);
    assert.equal(placed.needsSecondApprover, true);
    assert.equal(placed.escalatedToId, null);
    const entry = claimEntry("ada", { needsSecondApprover: true });
    const gate = canDecide(treasurer, entry, fund, units, [treasurer]);
    assert.equal(gate.ok, false);
    if (!gate.ok) assert.match(gate.reason, /second approver/);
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
