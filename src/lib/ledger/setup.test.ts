import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { approvalChain, fundConfigValid } from "./chain.ts";
import { seedPeople, seedPrograms, seedUnits } from "./seed.ts";
import {
  emailOk,
  gettingStarted,
  migrateStored,
  nextStep,
  normalizeEmail,
  profileBlockReason,
  profileStepPinned,
} from "./setup.ts";
import type { Entry, Person, Program, Unit } from "./types.ts";

const people = seedPeople();

describe("first run", () => {
  it("wipes books saved before the welcome screen", () => {
    assert.equal(migrateStored(4), "wipe");
    assert.equal(migrateStored(3), "wipe");
    assert.equal(migrateStored(5), "keep");
  });

  it("accepts a plain email and refuses a blank one", () => {
    assert.equal(emailOk("ada@parish.ca"), true);
    assert.equal(emailOk("not-an-email"), false);
    assert.equal(emailOk(""), false);
  });

  it("accepts uppercase and trims spaces and invisible characters", () => {
    assert.equal(emailOk("  ADA@Parish.CA  "), true);
    assert.equal(emailOk("ada@parish.ca\u200b"), true);
    assert.equal(emailOk("ada @parish.ca"), false);
    assert.equal(normalizeEmail("  ADA@Parish.CA \u200b"), "ada@parish.ca");
  });

  it("explains why the account step is not ready", () => {
    assert.equal(profileBlockReason("Ada", "ada@parish.ca", "secret", true), null);
    assert.equal(profileBlockReason("Ada", " ada@parish.ca ", "secret", true), null);
    assert.equal(
      profileBlockReason("A", "ada@parish.ca", "secret", false),
      "Name needs at least two letters.",
    );
    assert.equal(
      profileBlockReason("Ada", "ada @parish.ca", "secret", true),
      "That email has a space in it. Delete the space and try again.",
    );
    assert.equal(
      profileBlockReason("Ada", "ADA@Parish.CA", "x", true),
      "Password needs at least 6 characters.",
    );
    assert.equal(profileBlockReason("", "", "", false), "Add your name.");
  });

  it("keeps sign-up on the account and church steps while a session appears", () => {
    assert.equal(profileStepPinned("account"), true);
    assert.equal(profileStepPinned("role"), true);
    assert.equal(profileStepPinned("church-id"), true);
    assert.equal(profileStepPinned("welcome"), false);
    assert.equal(profileStepPinned("done"), false);
  });

  it("lets later onboarding steps be skipped", () => {
    assert.equal(nextStep("church"), "fund");
    assert.equal(nextStep("fund"), "balance");
    assert.equal(nextStep("balance"), "invite");
    assert.equal(nextStep("invite"), "done");
    assert.equal(nextStep("account"), "account");
    assert.equal(nextStep("org"), "org");
  });

  it("tracks an empty church until each getting-started task exists", () => {
    const empty = gettingStarted({ units: [], people: [], programs: [], entries: [] });
    assert.deepEqual(
      empty.map((item) => item.done),
      [false, false, false, false, false],
    );
    assert.equal(empty.find((item) => item.id === "opening")?.optional, true);

    const unit: Unit = { id: "toronto", name: "Toronto", kind: "local", parentId: null };
    const church: Unit = { id: "brigid", name: "St. Brigid", kind: "church", parentId: "toronto" };
    const treasurer: Person = {
      id: "ada",
      name: "Ada",
      role: "treasurer",
      bands: [],
      unitId: "toronto",
    };
    const guest: Person = {
      id: "leo",
      name: "Leo",
      role: "church_leader",
      bands: [],
      unitId: "brigid",
    };
    const fund = { id: "youth" } as Program;
    const gift = { id: "gift", openingBalance: false } as Entry;
    const opening = { id: "open", openingBalance: true } as Entry;
    const done = gettingStarted({
      units: [unit, church],
      people: [treasurer, guest],
      programs: [fund],
      entries: [gift, opening],
    });
    assert.equal(
      done.every((item) => item.done),
      true,
    );
  });
});

describe("a fund opened before anyone else is invited", () => {
  it("waits only on the treasurer", () => {
    const program: Program = {
      ...seedPrograms()[0]!,
      primary: { approverId: "", backupId: "" },
      extraLevels: [],
      creatorId: null,
    };
    assert.equal(fundConfigValid(program, people), true);
    assert.deepEqual(
      approvalChain(program).map((step) => step.label),
      ["Treasurer"],
    );
    const units = seedUnits();
    assert.ok(units.length > 0);
  });
});
