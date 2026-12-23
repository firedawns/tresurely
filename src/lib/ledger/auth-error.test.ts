import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { readableAuthError, signUpFailureMessage, thrownAuthMessage } from "./auth-error.ts";

const plain = "Email sign-in is turned off for this demo. Turn on the Email provider in Supabase.";

describe("auth errors", () => {
  it("explains a disabled email provider", () => {
    assert.equal(
      readableAuthError({ message: "Email logins are disabled", code: "email_provider_disabled" }),
      plain,
    );
    assert.equal(readableAuthError({ message: "Email signups are disabled" }), plain);
    assert.equal(readableAuthError({ message: "email_provider_disabled" }), plain);
    assert.equal(readableAuthError({ code: "email_provider_disabled" }), plain);
  });

  it("leaves other auth failures as the server wrote them", () => {
    assert.equal(readableAuthError(null), null);
    assert.equal(
      readableAuthError({ message: "Invalid login credentials" }),
      "Invalid login credentials",
    );
  });
});

const already = 'That email is already registered. Tap "Already have an account? Sign in".';
const confirm =
  "Check your email to confirm the account, then come back and sign in. For this demo, confirmation can also be turned off in Supabase.";
const invalidEmail =
  "That email address cannot be used here. Try a real inbox you can open. Addresses such as example.com are not accepted on the shared demo.";
const notConfirmed =
  "This account still needs email confirmation. Open the message we sent, confirm the address, then sign in.";
const unreachable = "Could not reach the shared books. Check the connection and try again.";

describe("password sign-up", () => {
  it("lets a confirmed new account continue", () => {
    assert.equal(signUpFailureMessage(null, [{ id: "email" }], true), null);
    assert.equal(signUpFailureMessage(null, undefined, true), null);
  });

  it("says when the email is already registered", () => {
    assert.equal(
      signUpFailureMessage({ message: "User already registered" }, null, false),
      already,
    );
    assert.equal(
      signUpFailureMessage(
        { message: "A user with this email address has already been registered" },
        null,
        false,
      ),
      already,
    );
    assert.equal(signUpFailureMessage({ code: "user_already_exists" }, null, false), already);
    assert.equal(signUpFailureMessage(null, [], false), already);
  });

  it("says when the account still needs a confirmation email", () => {
    assert.equal(signUpFailureMessage(null, [{ id: "email" }], false), confirm);
  });

  it("explains a thrown network or auth-lock failure", () => {
    assert.equal(signUpFailureMessage({ message: "Failed to fetch" }, null, false), unreachable);
    assert.equal(
      thrownAuthMessage(new Error('Lock "sb" acquisition timed out after 5000ms')),
      unreachable,
    );
    assert.equal(
      thrownAuthMessage(new Error("")),
      "Could not create the account. Check the connection and try again.",
    );
  });

  it("keeps a disabled email provider readable", () => {
    assert.equal(
      signUpFailureMessage({ message: "Email signups are disabled" }, null, false),
      plain,
    );
  });

  it("explains a blocked or unconfirmed email in plain language", () => {
    assert.equal(
      signUpFailureMessage({ message: "Email address is invalid", code: "email_address_invalid" }, null, false),
      invalidEmail,
    );
    assert.equal(readableAuthError({ code: "email_not_confirmed", message: "Email not confirmed" }), notConfirmed);
  });
});
