import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { readableAuthError } from "./auth-error.ts";

const plain = "Email sign-in is turned off for this demo. Turn on the Email provider in Supabase.";

describe("auth errors", () => {
  it("explains a disabled email provider", () => {
    assert.equal(readableAuthError({ message: "Email logins are disabled", code: "email_provider_disabled" }), plain);
    assert.equal(readableAuthError({ message: "Email signups are disabled" }), plain);
    assert.equal(readableAuthError({ message: "email_provider_disabled" }), plain);
    assert.equal(readableAuthError({ code: "email_provider_disabled" }), plain);
  });

  it("leaves other auth failures as the server wrote them", () => {
    assert.equal(readableAuthError(null), null);
    assert.equal(readableAuthError({ message: "Invalid login credentials" }), "Invalid login credentials");
  });
});
