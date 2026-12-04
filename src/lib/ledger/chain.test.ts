import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { approvalChain, canDecide, fundConfigValid } from "./chain.ts";
import { weekBounds, weeklySummary } from "./report.ts";
import { seedEntries, seedPeople, seedPrograms } from "./seed.ts";
import type { Person } from "./types.ts";

const people = seedPeople();
const programs = seedPrograms();
const entries = seedEntries();

function person(id: string): Person {
  const found = people.find((item) => item.id === id);
  if (!found) throw new Error(id);
  return found;
}

describe("approval chain", () => {
  it("always ends with the treasurer and keeps extra levels to two", () => {
    const youth = programs.find((item) => item.id === "youth");
    const building = programs.find((item) => item.id === "facilities");
    assert.ok(youth && building);
    assert.deepEqual(
      approvalChain(youth).map((step) => step.label),
      ["Fund approver", "Treasurer"],
    );
    assert.equal(approvalChain(building).length, 4);
    assert.equal(approvalChain(building).at(-1)?.kind, "treasurer");
  });

  it("refuses a blank approver or a backup who is the same person", () => {
    assert.equal(fundConfigValid({ primary: { approverId: "", backupId: "priya" }, extraLevels: [] }, people), false);
    assert.equal(fundConfigValid({ primary: { approverId: "daniel", backupId: "daniel" }, extraLevels: [] }, people), false);
    assert.equal(fundConfigValid({ primary: { approverId: "daniel", backupId: "priya" }, extraLevels: [] }, people), true);
  });

  it("blocks an approver and the treasurer from their own claims", () => {
    const youth = programs.find((item) => item.id === "youth");
    const building = programs.find((item) => item.id === "facilities");
    const own = entries.find((item) => item.id === "claim-daniel");
    const kettle = entries.find((item) => item.id === "claim-kettle");
    const bus = entries.find((item) => item.id === "claim-bus");
    assert.ok(youth && building && own && kettle && bus);

    const daniel = canDecide(person("daniel"), own, youth);
    assert.equal(daniel.ok, false);
    if (!daniel.ok) assert.match(daniel.reason, /own claim/);

    const priya = canDecide(person("priya"), own, youth);
    assert.equal(priya.ok, true);

    const thomas = canDecide(person("thomas"), kettle, building);
    assert.equal(thomas.ok, false);
    if (!thomas.ok) assert.match(thomas.reason, /treasurer/);

    const danielOnBus = canDecide(person("daniel"), bus, youth);
    assert.equal(danielOnBus.ok, true);
    const jonah = canDecide(person("jonah"), bus, youth);
    assert.equal(jonah.ok, false);
  });
});

describe("weekly summary", () => {
  it("groups the sample week by fund", () => {
    const { start, end } = weekBounds("2026-12-04");
    assert.equal(start, "2026-11-30");
    assert.equal(end, "2026-12-06");
    const rows = weeklySummary(entries, programs, start, end);
    const youth = rows.find((row) => row.programId === "youth");
    assert.ok(youth);
    assert.equal(youth.approvedCount, 1);
    assert.ok(youth.pendingCount >= 1);
    const facilities = rows.find((row) => row.programId === "facilities");
    assert.ok(facilities);
    assert.equal(facilities.rejectedCount, 1);
    assert.equal(facilities.approvedCount, 1);
  });
});
