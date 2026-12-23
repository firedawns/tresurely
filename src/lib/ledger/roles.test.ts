import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { churchStepHint, INTENDED_USES, intendedUseLabel } from "./roles.ts";
import { nextStep } from "./setup.ts";

describe("onboarding role question", () => {
  it("offers submit, review, and treasurer choices in everyday language", () => {
    assert.deepEqual(
      INTENDED_USES.map((item) => item.id),
      ["submit", "review", "treasurer"],
    );
    assert.equal(intendedUseLabel("submit"), "I submit expenses");
    assert.equal(intendedUseLabel("review"), "I review expenses");
    assert.equal(intendedUseLabel("treasurer"), "I look after the funds");
  });

  it("keeps the church ID step after the role question", () => {
    assert.equal(nextStep("account"), "account");
    assert.match(churchStepHint("submit"), /church ID/i);
    assert.match(churchStepHint("treasurer"), /create a new church/i);
    assert.match(churchStepHint("review"), /leader/i);
  });
});
