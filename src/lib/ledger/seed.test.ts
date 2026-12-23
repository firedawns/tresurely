import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { DEMO_TITLE, seedEntries, seedEvents, seedPeople, seedPrograms, seedUnits } from "./seed.ts";

describe("DMW demo data", () => {
  it("loads only when asked, and labels the sample as dummy books", () => {
    assert.match(DEMO_TITLE, /DMW sample/i);
    const units = seedUnits();
    assert.ok(units.every((unit) => unit.name.startsWith("DMW Sample")));
    assert.ok(seedPeople().every((person) => person.name.startsWith("Sample ")));
  });

  it("covers funds, opening balances, and expenses across the approval path", () => {
    const programs = seedPrograms();
    const entries = seedEntries();
    assert.ok(programs.some((program) => program.band === "General"));
    assert.ok(programs.every((program) => program.primary.approverId));
    assert.ok(entries.some((entry) => entry.openingBalance));
    const statuses = new Set(entries.filter((entry) => entry.kind === "expense").map((entry) => entry.status));
    assert.equal(statuses.has("pending"), true);
    assert.equal(statuses.has("approved"), true);
    assert.equal(statuses.has("rejected"), true);
    assert.ok(entries.some((entry) => entry.needsSecondApprover));
    assert.ok(entries.some((entry) => entry.paidNote));
    assert.ok(entries.some((entry) => /SAMPLE dummy/i.test(entry.note)));
    assert.equal(seedEvents().length, 0);
  });
});
