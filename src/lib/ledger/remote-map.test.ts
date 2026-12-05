import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { fundFromRow, fundToRow, stampSession, unitFromRow, unitToRow } from "./remote-map.ts";
import type { Program, Unit } from "./types.ts";

describe("remote rows", () => {
  it("round-trips a unit and a fund", () => {
    const unit: Unit = { id: "stb", name: "St. Brigid", kind: "church", parentId: "tor", code: "STB-4821", city: "Toronto" };
    assert.deepEqual(unitFromRow(unitToRow(unit)), unit);
    const fund: Program = {
      id: "youth",
      name: "Youth",
      band: "Youth",
      budget: 100,
      purpose: "Nights",
      unitId: "stb",
      closed: false,
      coordinatorId: null,
      creatorId: null,
      memberIds: ["ada"],
      primary: { approverId: "ruth", backupId: "" },
      extraLevels: [],
    };
    assert.deepEqual(fundFromRow(fundToRow(fund)), fund);
  });

  it("stamps the signed-in account onto the matching email", () => {
    const people = stampSession(
      [{ id: "p1", name: "Ada", email: "Ada@Parish.ca", role: "member", bands: [], unitId: "stb" }],
      { userId: "11111111-1111-4111-8111-111111111111", email: "ada@parish.ca" },
    );
    assert.equal(people[0]?.authUserId, "11111111-1111-4111-8111-111111111111");
  });
});
