import type { ReactNode } from "react";
import { money } from "@/lib/ledger/money";

export function Progress({ spent, budget }: { spent: number; budget: number }) {
  const ratio = budget <= 0 ? 0 : Math.min(1, spent / budget);
  const over = spent > budget;
  return (
    <div className="h-1.5 overflow-hidden rounded-full bg-surface-2">
      <div
        className={over ? "h-full bg-bad" : "h-full bg-fg"}
        style={{ width: `${Math.round(ratio * 100)}%` }}
      />
    </div>
  );
}

export function BudgetLine({ spent, budget }: { spent: number; budget: number }) {
  if (budget <= 0) return <p className="text-sm text-muted">No target set</p>;
  const left = budget - spent;
  return (
    <p className="text-sm text-muted">
      <span className="tabular-nums text-fg">{money(spent)}</span>
      {" of "}
      <span className="tabular-nums">{money(budget)}</span>
      {" · "}
      <span className={left < 0 ? "text-bad" : "text-fg"}>{money(Math.abs(left))}</span>
      {left < 0 ? " over" : " left"}
    </p>
  );
}

export function StatusLabel({ status, compact = false }: { status: string; compact?: boolean }) {
  const tone =
    status === "posted" || status === "approved"
      ? "text-good"
      : status === "rejected"
        ? "text-bad"
        : status === "changes"
          ? "text-warn"
          : "text-muted";
  const label =
    status === "posted"
      ? "Recorded"
      : status === "approved"
        ? compact
          ? "Approved"
          : "Approved — paid outside the app"
        : status === "pending"
          ? "In review"
          : status === "changes"
            ? "Sent back"
            : status === "rejected"
              ? "Rejected"
              : status;
  return <span className={`text-sm font-medium ${tone}`}>{label}</span>;
}

export function ComingLater({ title, body, children }: { title: string; body: string; children?: ReactNode }) {
  return (
    <section className="rounded-3xl border border-dashed border-line px-4 py-4">
      <p className="text-sm font-medium">{title}</p>
      <p className="mt-1 text-sm text-muted">{body}</p>
      {children}
    </section>
  );
}
