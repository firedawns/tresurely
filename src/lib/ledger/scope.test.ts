import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { queueFor } from "./chain.ts";
import {
  canSeeEntry,
  canSeeProgram,
  churchesInScope,
  isInSubtree,
  visiblePrograms,
  visibleUnits,
} from "./scope.ts";
import { seedEntries, seedPeople, seedPrograms, seedUnits } from "./seed.ts";
import type { Person, Program } from "./types.ts";

const people = seedPeople();
const programs = seedPrograms();
const entries = seedEntries();
const units = seedUnits();

function person(id: string): Person {
  const found = people.find((item) => item.id === id);
  if (!found) throw new Error(id);
  return found;
}

function ids(list: { id: string }[]): string[] {
  return list.map((item) => item.id).sort();
}

describe("org visibility", () => {
  it("keeps a lower level from seeing parents or siblings", () => {
    const ruth = visibleUnits(person("ruth"), units).map((unit) => unit.id);
    assert.deepEqual(ruth, ["anne"]);
    assert.equal(isInSubtree(units, "toronto", "anne"), true);
    assert.equal(isInSubtree(units, "anne", "toronto"), false);
    assert.equal(isInSubtree(units, "toronto", "paul"), false);
    assert.equal(isInSubtree(units, "london", "brigid"), false);

    const toronto = ids(visiblePrograms(person("thomas"), programs, units));
    assert.deepEqual(toronto, ["anne-choir", "anne-meals", "facilities", "general-anne", "general-brigid", "outreach", "youth"]);

    const ontario = ids(visiblePrograms(person("claire"), programs, units));
    assert.ok(ontario.includes("paul-food"));
    assert.ok(ontario.includes("youth"));

    const canada = visiblePrograms(person("naomi"), programs, units);
    assert.equal(canada.length, programs.length);

    const london = ids(visiblePrograms(person("owen"), programs, units));
    assert.deepEqual(london, ["general-paul", "paul-food", "paul-hall"]);
  });

  it("limits members, coordinators, and church leaders to their own funds", () => {
    assert.deepEqual(ids(visiblePrograms(person("jonah"), programs, units)), ["general-brigid", "youth"]);
    assert.deepEqual(ids(visiblePrograms(person("grace"), programs, units)), ["facilities", "general-brigid", "outreach"]);
    assert.deepEqual(ids(visiblePrograms(person("ruth"), programs, units)), ["anne-choir", "anne-meals", "general-anne"]);
    assert.deepEqual(ids(visiblePrograms(person("imani"), programs, units)), ["anne-choir", "general-anne"]);
    assert.deepEqual(ids(visiblePrograms(person("noah"), programs, units)), ["anne-meals", "general-anne"]);
    assert.deepEqual(ids(visiblePrograms(person("amelia"), programs, units)), ["facilities", "general-brigid", "outreach", "youth"]);
    assert.deepEqual(
      churchesInScope(person("claire"), units).map((unit) => unit.id).sort(),
      ["anne", "brigid", "paul"],
    );
  });

  it("hides another church's claims even when the id is known", () => {
    const pantry = entries.find((entry) => entry.id === "claim-pantry");
    const bus = entries.find((entry) => entry.id === "claim-bus");
    assert.ok(pantry && bus);
    assert.equal(canSeeEntry(person("thomas"), pantry, programs, units), false);
    assert.equal(canSeeEntry(person("claire"), pantry, programs, units), true);
    assert.equal(canSeeEntry(person("jonah"), bus, programs, units), true);
    assert.equal(canSeeEntry(person("jonah"), pantry, programs, units), false);
    assert.equal(canSeeProgram(person("ada"), programs.find((item) => item.id === "youth") as Program, units), false);
  });

  it("queues a treasurer only for claims under their level", () => {
    const toronto = queueFor(person("thomas"), entries, programs, units).actionable.map((entry) => entry.id);
    const ontario = queueFor(person("claire"), entries, programs, units).actionable.map((entry) => entry.id);
    const london = queueFor(person("owen"), entries, programs, units).actionable.map((entry) => entry.id);
    assert.ok(toronto.includes("claim-snacks"));
    assert.equal(toronto.includes("claim-heat"), false);
    assert.ok(ontario.includes("claim-snacks"));
    assert.ok(ontario.includes("claim-heat"));
    assert.ok(london.includes("claim-heat"));
    assert.equal(london.includes("claim-snacks"), false);
    const blocked = queueFor(person("thomas"), entries, programs, units).blocked.map((entry) => entry.id);
    assert.ok(blocked.includes("claim-kettle"));
  });
});
