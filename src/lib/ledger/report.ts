import type { Entry, Program, Status } from "./types";

export type FundWeek = {
  programId: string;
  name: string;
  church: string;
  approvedCount: number;
  approvedTotal: number;
  rejectedCount: number;
  rejectedTotal: number;
  pendingCount: number;
  pendingTotal: number;
  returnedCount: number;
  returnedTotal: number;
  openingCount: number;
  openingTotal: number;
};

function pad(n: number): string {
  return String(n).padStart(2, "0");
}

export function formatISODate(date: Date): string {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

/** Monday–Sunday week containing the anchor date (en-CA civil week). */
export function weekBounds(anchorISO: string): { start: string; end: string } {
  const [y, m, d] = anchorISO.split("-").map(Number);
  const date = new Date(y || 2026, (m || 1) - 1, d || 1);
  const weekday = date.getDay();
  const mondayOffset = weekday === 0 ? -6 : 1 - weekday;
  const start = new Date(date);
  start.setDate(date.getDate() + mondayOffset);
  const end = new Date(start);
  end.setDate(start.getDate() + 6);
  return { start: formatISODate(start), end: formatISODate(end) };
}

export function shiftISODate(iso: string, days: number): string {
  const [y, m, d] = iso.split("-").map(Number);
  const date = new Date(y || 2026, (m || 1) - 1, d || 1);
  date.setDate(date.getDate() + days);
  return formatISODate(date);
}

function sumAmount(rows: Entry[]): number {
  return rows.reduce((total, entry) => total + entry.amount, 0);
}

function ofStatus(rows: Entry[], status: Status): Entry[] {
  return rows.filter((entry) => entry.status === status);
}

/** Expense claims whose expense date falls in the week, grouped by fund. */
export function weeklySummary(
  entries: Entry[],
  programs: Program[],
  start: string,
  end: string,
  churchOf: (program: Program) => string = () => "",
): FundWeek[] {
  return programs.map((program) => {
    const rows = entries.filter(
      (entry) =>
        entry.kind === "expense" && entry.programId === program.id && entry.date >= start && entry.date <= end,
    );
    const approved = ofStatus(rows, "approved");
    const rejected = ofStatus(rows, "rejected");
    const pending = ofStatus(rows, "pending");
    const returned = ofStatus(rows, "changes");
    const opening = entries.filter(
      (entry) =>
        entry.openingBalance &&
        entry.status === "posted" &&
        entry.programId === program.id &&
        entry.date >= start &&
        entry.date <= end,
    );
    return {
      programId: program.id,
      name: program.name,
      church: churchOf(program),
      approvedCount: approved.length,
      approvedTotal: sumAmount(approved),
      rejectedCount: rejected.length,
      rejectedTotal: sumAmount(rejected),
      pendingCount: pending.length,
      pendingTotal: sumAmount(pending),
      returnedCount: returned.length,
      returnedTotal: sumAmount(returned),
      openingCount: opening.length,
      openingTotal: sumAmount(opening),
    };
  });
}

export function addWeeks(rows: FundWeek[]): FundWeek {
  return rows.reduce(
    (total, row) => ({
      programId: "all",
      name: "All funds",
      church: "",
      approvedCount: total.approvedCount + row.approvedCount,
      approvedTotal: total.approvedTotal + row.approvedTotal,
      rejectedCount: total.rejectedCount + row.rejectedCount,
      rejectedTotal: total.rejectedTotal + row.rejectedTotal,
      pendingCount: total.pendingCount + row.pendingCount,
      pendingTotal: total.pendingTotal + row.pendingTotal,
      returnedCount: total.returnedCount + row.returnedCount,
      returnedTotal: total.returnedTotal + row.returnedTotal,
      openingCount: total.openingCount + row.openingCount,
      openingTotal: total.openingTotal + row.openingTotal,
    }),
    {
      programId: "all",
      name: "All funds",
      church: "",
      approvedCount: 0,
      approvedTotal: 0,
      rejectedCount: 0,
      rejectedTotal: 0,
      pendingCount: 0,
      pendingTotal: 0,
      returnedCount: 0,
      returnedTotal: 0,
      openingCount: 0,
      openingTotal: 0,
    },
  );
}

function dollars(cents: number): string {
  return (cents / 100).toFixed(2);
}

export function weeklyCsv(rows: FundWeek[], start: string, end: string): string {
  const header = [
    "Week start",
    "Week end",
    "Fund",
    "Church",
    "Approved count",
    "Approved CAD",
    "Rejected count",
    "Rejected CAD",
    "Pending count",
    "Pending CAD",
    "Sent back count",
    "Sent back CAD",
    "Opening count",
    "Opening CAD",
  ];
  const lines = [header.join(",")];
  for (const row of [...rows, addWeeks(rows)]) {
    lines.push(
      [
        start,
        end,
        `"${row.name.replaceAll('"', '""')}"`,
        `"${row.church.replaceAll('"', '""')}"`,
        row.approvedCount,
        dollars(row.approvedTotal),
        row.rejectedCount,
        dollars(row.rejectedTotal),
        row.pendingCount,
        dollars(row.pendingTotal),
        row.returnedCount,
        dollars(row.returnedTotal),
        row.openingCount,
        dollars(row.openingTotal),
      ].join(","),
    );
  }
  return lines.join("\n");
}
