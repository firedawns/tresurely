const EMAIL_PROVIDER_OFF =
  "Email sign-in is turned off for this demo. Turn on the Email provider in Supabase.";

const ALREADY_REGISTERED =
  'That email is already registered. Tap "Already have an account? Sign in".';

const UNREACHABLE = "Could not reach the shared books. Check the connection and try again.";

const CONFIRM_EMAIL =
  "Check your email to confirm the account, then come back and sign in. For this demo, confirmation can also be turned off in Supabase.";

const SIGN_UP_FAILED = "Could not create the account. Check the connection and try again.";

const INVALID_EMAIL =
  "That email address cannot be used here. Try a real inbox you can open. Addresses such as example.com are not accepted on the shared demo.";

const EMAIL_NOT_CONFIRMED =
  "This account still needs email confirmation. Open the message we sent, confirm the address, then sign in.";

type AuthFailure = { message?: string; code?: string | null };

/** Turn a Supabase auth error into a sentence a person can act on. */
export function readableAuthError(error: AuthFailure | null): string | null {
  if (!error) return null;
  const message = error.message ?? "";
  const blob = `${error.code ?? ""}\n${message}`.toLowerCase();
  if (
    blob.includes("email_provider_disabled") ||
    blob.includes("email logins are disabled") ||
    blob.includes("email signups are disabled")
  ) {
    return EMAIL_PROVIDER_OFF;
  }
  if (
    blob.includes("email_address_invalid") ||
    (blob.includes("email address") && blob.includes("invalid"))
  ) {
    return INVALID_EMAIL;
  }
  if (
    blob.includes("email_not_confirmed") ||
    blob.includes("email not confirmed") ||
    blob.includes("confirm your email")
  ) {
    return EMAIL_NOT_CONFIRMED;
  }
  return message;
}

function alreadyRegistered(error: AuthFailure): boolean {
  const blob = `${error.code ?? ""}\n${error.message ?? ""}`.toLowerCase();
  return (
    blob.includes("user_already_exists") ||
    blob.includes("already registered") ||
    blob.includes("already been registered") ||
    blob.includes("already exists")
  );
}

function unreachable(message: string): boolean {
  const blob = message.toLowerCase();
  return /\block\b|timed out|timeout|failed to fetch|network request failed|load failed|fetcherror/.test(
    blob,
  );
}

/**
 * Result of password sign-up.
 * An empty `identities` array is how Supabase hides "this email is taken" when
 * confirm-email is on. No session means the account exists but cannot continue.
 */
export function signUpFailureMessage(
  error: AuthFailure | null,
  identities: readonly unknown[] | null | undefined,
  hasSession: boolean,
): string | null {
  if (error) {
    if (alreadyRegistered(error)) return ALREADY_REGISTERED;
    const readable = readableAuthError(error);
    if (!readable?.trim()) return SIGN_UP_FAILED;
    if (unreachable(readable)) return UNREACHABLE;
    return readable;
  }
  if (Array.isArray(identities) && identities.length === 0) return ALREADY_REGISTERED;
  if (!hasSession) return CONFIRM_EMAIL;
  return null;
}

/** Network failures throw, instead of returning `{ error }`. */
export function thrownAuthMessage(
  caught: unknown,
  fallback = "Could not create the account. Check the connection and try again.",
): string {
  const message = caught instanceof Error ? caught.message.trim() : "";
  if (!message) return fallback;
  if (alreadyRegistered({ message })) return ALREADY_REGISTERED;
  if (unreachable(message)) return UNREACHABLE;
  const readable = readableAuthError({ message });
  return readable?.trim() || fallback;
}
