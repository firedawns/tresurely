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

export function StatusLabel({ status }: { status: string }) {
  const tone =
    status === "posted"
      ? "text-good"
      : status === "rejected"
        ? "text-bad"
        : status === "changes"
          ? "text-warn"
          : "text-muted";
  const label =
    status === "posted"
      ? "Disbursed"
      : status === "pending"
        ? "Waiting"
        : status === "changes"
          ? "Needs a note"
          : status === "rejected"
            ? "Declined"
            : status;
  return <span className={`text-sm font-medium ${tone}`}>{label}</span>;
}
