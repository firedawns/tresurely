const formatters = new Map<string, Intl.NumberFormat>();
let currencyCode = "CAD";

export function setMoneyCurrency(code: string): void {
  currencyCode = code || "CAD";
}

export function moneyCode(): string {
  return currencyCode;
}

export function money(cents: number): string {
  let formatter = formatters.get(currencyCode);
  if (!formatter) {
    formatter = new Intl.NumberFormat("en-CA", { style: "currency", currency: currencyCode });
    formatters.set(currencyCode, formatter);
  }
  return formatter.format(cents / 100);
}

export function signedMoney(kind: "income" | "expense", cents: number): string {
  const body = money(cents);
  return kind === "income" ? `+${body}` : `−${body}`;
}

export function uid(): string {
  return Math.random().toString(36).slice(2, 10);
}

/** Unguessable invite token for shared books. */
export function inviteSecret(): string {
  const bytes = new Uint8Array(16);
  if (typeof crypto !== "undefined" && crypto.getRandomValues) {
    crypto.getRandomValues(bytes);
  } else {
    for (let i = 0; i < bytes.length; i += 1) bytes[i] = Math.floor(Math.random() * 256);
  }
  return Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("");
}

export function todayISO(): string {
  const d = new Date();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${m}-${day}`;
}

export function prettyDate(iso: string, withYear = false): string {
  const [y, m, d] = iso.split("-").map(Number);
  if (!y || !m || !d) return iso;
  return new Date(y, m - 1, d).toLocaleDateString("en-CA", {
    month: "short",
    day: "numeric",
    year: withYear ? "numeric" : undefined,
  });
}

/** Timeline stamps in America/Toronto, civil dates as en-CA. */
export function prettyWhen(iso: string): string {
  if (!iso.includes("T")) return prettyDate(iso, true);
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return date.toLocaleString("en-CA", {
    timeZone: "America/Toronto",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

export function pushDigit(cents: number, key: string): number {
  if (key === "back") return Math.floor(cents / 10);
  const next = cents * 10 + Number(key);
  if (next > 99_999_999) return cents;
  return next;
}
