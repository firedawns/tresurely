const EMAIL_PROVIDER_OFF =
  "Email sign-in is turned off for this demo. Turn on the Email provider in Supabase.";

/** Turn a Supabase auth error into a sentence a person can act on. */
export function readableAuthError(error: { message?: string; code?: string | null } | null): string | null {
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
  return message;
}
