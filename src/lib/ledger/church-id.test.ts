import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { codeWellFormed, makeChurchCode } from "./church-id.ts";
import { localDirectory, resolveInvite } from "./directory.ts";
import type { JoinRequest, Unit } from "./types.ts";

function unit(partial: Partial<Unit> & Pick<Unit, "id" | "name">): Unit {
  return { parentId: null, kind: "church", code: "STA-4821", city: "Toronto", ...partial };
}

describe("church ids", () => {
  it("builds a unique well-formed code from the name", () => {
    let n = 0;
    const random = () => {
      n += 1;
      return (n % 7) / 7;
    };
    const first = makeChurchCode("St. Anne", [], random);
    const second = makeChurchCode("St. Anne", [first], random);
    assert.equal(codeWellFormed(first), true);
    assert.equal(codeWellFormed(second), true);
    assert.equal(first.startsWith("STA-"), true);
    assert.notEqual(first, second);
    assert.equal(codeWellFormed("ST-4821"), false);
    assert.equal(codeWellFormed("STA-1012"), false);
  });

  it("looks up a church id and reports a miss", () => {
    const units = [unit({ id: "brigid", name: "St. Brigid", code: "STB-4821", city: "Toronto" })];
    const directory = localDirectory(units, []);
    assert.equal(directory.lookupById("stb-4821")?.name, "St. Brigid");
    assert.equal(directory.lookupById("ZZZ-2222"), null);
  });

  it("lets an invite link join directly and keeps a typed id as a request", () => {
    const units = [unit({ id: "brigid", name: "St. Brigid", code: "STB-4821" })];
    const people = [{ id: "ruth", unitId: "brigid" }];
    assert.equal(resolveInvite("STB-4821", "ruth", units, people), true);
    assert.equal(resolveInvite("STB-4821", "stranger", units, people), false);
    const requests: JoinRequest[] = [];
    const directory = localDirectory(units, requests);
    const request = directory.createJoinRequest({ code: "STB-4821", name: "Jonah Lee", email: "jonah@parish.ca" });
    assert.ok(request);
    assert.equal(request.status, "pending");
    assert.equal(directory.listJoinRequests("brigid").length, 1);
    assert.equal(request.role, null);
  });

  it("approves and declines a join request", () => {
    const units = [unit({ id: "brigid", name: "St. Brigid", code: "STB-4821" })];
    const requests: JoinRequest[] = [];
    const directory = localDirectory(units, requests);
    const request = directory.createJoinRequest({ code: "STB-4821", name: "Jonah Lee", email: "jonah@parish.ca" });
    assert.ok(request);
    const declined = localDirectory(units, [
      { ...request, id: "other", status: "pending" },
    ]);
    assert.equal(declined.decideJoinRequest("other", { status: "declined" })?.status, "declined");
    const approved = directory.decideJoinRequest(request.id, { status: "approved", role: "member", fundId: "youth" });
    assert.equal(approved?.status, "approved");
    assert.equal(approved?.role, "member");
    assert.equal(approved?.fundId, "youth");
    assert.equal(directory.listJoinRequests("brigid").length, 0);
  });

  it("finds a duplicate church by name and city", () => {
    const units = [
      unit({ id: "brigid", name: "St. Brigid", code: "STB-4821", city: "Toronto" }),
      unit({ id: "paul", name: "St. Paul", code: "STP-3394", city: "London" }),
    ];
    const directory = localDirectory(units, []);
    const matches = directory.searchByNameCity("brigid", "Toronto");
    assert.equal(matches.length, 1);
    assert.equal(matches[0]?.code, "STB-4821");
    assert.equal(directory.searchByNameCity("brigid", "London").length, 0);
  });

  it("gives every new church its own id", () => {
    const taken = new Set<string>();
    const codes = ["St. Brigid", "St. Anne", "St. Paul"].map((name) => {
      const code = makeChurchCode(name, taken, () => 0.5);
      taken.add(code);
      return code;
    });
    assert.equal(new Set(codes).size, 3);
    assert.ok(codes.every((code) => codeWellFormed(code)));
  });
});
