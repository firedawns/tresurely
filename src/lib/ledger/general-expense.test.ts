import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  buildGeneralFund,
  canUseGeneralFund,
  ensureGeneralFundIn,
  expenseFundsFor,
  findGeneralFund,
  GENERAL_FUND_NAME,
  isGeneralFund,
} from "./general-expense.ts";
import { canSeeProgram } from "./scope.ts";
import type { Person, Program, Unit } from "./types.ts";

const units: Unit[] = [
  { id: "toronto", name: "Toronto", kind: "local", parentId: null },
  { id: "brigid", name: "St. Brigid", kind: "church", parentId: "toronto" },
];

const people: Person[] = [
  { id: "thomas", name: "Thomas", role: "treasurer", bands: [], unitId: "toronto" },
  { id: "ruth", name: "Ruth", role: "church_leader", bands: [], unitId: "brigid" },
  { id: "jonah", name: "Jonah", role: "member", bands: [], unitId: "brigid" },
];

const youth: Program = {
  id: "youth",
  name: "Youth Ministry",
  band: "Youth",
  budget: 0,
  purpose: "Youth nights",
  unitId: "brigid",
  closed: false,
  coordinatorId: null,
  creatorId: null,
  memberIds: ["jonah"],
  primary: { approverId: "ruth", backupId: "" },
  extraLevels: [],
};

describe("general expenses", () => {
  it("builds an editable general fund for a church without an event", () => {
    const fund = buildGeneralFund({ unitId: "brigid", people, units });
    assert.equal(fund.name, GENERAL_FUND_NAME);
    assert.equal(isGeneralFund(fund), true);
    assert.equal(fund.unitId, "brigid");
    assert.ok(fund.memberIds.includes("jonah"));
    assert.equal(fund.primary.approverId, "ruth");
  });

  it("lets a member file against the church general fund even when they are not on a ministry fund", () => {
    const fund = buildGeneralFund({ unitId: "brigid", people, units, memberIds: [] });
    const jonah = people.find((person) => person.id === "jonah")!;
    assert.equal(canSeeProgram(jonah, youth, units), true);
    assert.equal(canUseGeneralFund(jonah, fund, units), true);
    const visible = expenseFundsFor(jonah, [youth, fund], units, (program) => canSeeProgram(jonah, program, units));
    assert.deepEqual(
      visible.map((program) => program.id).sort(),
      [fund.id, "youth"].sort(),
    );
  });

  it("reuses an existing general fund and adds church members", () => {
    const first = ensureGeneralFundIn([], "brigid", people, units);
    assert.equal(first.created, true);
    const again = ensureGeneralFundIn(first.programs, "brigid", people, units);
    assert.equal(again.created, false);
    assert.equal(again.fund.id, first.fund.id);
    assert.equal(findGeneralFund(again.programs, "brigid")?.id, first.fund.id);
  });
});
