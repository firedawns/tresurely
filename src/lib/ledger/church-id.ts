/** Digits that are not easy to mix up with letters. */
const DIGITS = "23456789";

export function codePrefix(name: string): string {
  const letters = name.toUpperCase().replace(/[^A-Z]/g, "");
  return (letters + "XXX").slice(0, 3);
}

export function codeWellFormed(code: string): boolean {
  return /^[A-Z]{3}-[2-9]{4}$/.test(code);
}

export function normalizeChurchId(code: string): string {
  return code.trim().toUpperCase().replace(/\s+/g, "");
}

/** A short public id such as STA-4821. The caller supplies the random source so tests stay fixed. */
export function makeChurchCode(name: string, taken: Iterable<string>, random: () => number = Math.random): string {
  const prefix = codePrefix(name);
  const used = new Set(Array.from(taken, (code) => normalizeChurchId(code)));
  for (let attempt = 0; attempt < 40; attempt += 1) {
    let digits = "";
    for (let index = 0; index < 4; index += 1) {
      digits += DIGITS[Math.floor(random() * DIGITS.length)] ?? "2";
    }
    const code = `${prefix}-${digits}`;
    if (!used.has(code)) return code;
  }
  throw new Error("Could not make a church ID");
}
