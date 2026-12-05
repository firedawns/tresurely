import { ORG } from "@/lib/ledger/seed";
import { roleLabel } from "@/lib/ledger/select";
import { useLedger, useViewer } from "@/lib/ledger/store";
import { Button } from "./ui";

export function SimpleHome() {
  const viewer = useViewer();
  const go = useLedger((s) => s.go);
  const role = viewer.role;

  const actions: { label: string; onClick: () => void }[] = [];
  if (role === "fund_approver" || role === "treasurer") {
    actions.push({ label: "Approve claims", onClick: () => go({ name: "approvals" }) });
  }
  if (role === "admin") {
    actions.push({ label: "People and roles", onClick: () => go({ name: "people" }) });
    actions.push({ label: "Funds", onClick: () => go({ name: "programs" }) });
  }
  if (role === "church_leader") {
    actions.push({ label: "Add fund", onClick: () => go({ name: "fund", id: "new" }) });
    actions.push({ label: "Church funds", onClick: () => go({ name: "programs" }) });
  }
  if (role === "treasurer") {
    actions.push({ label: "Add fund", onClick: () => go({ name: "fund", id: "new" }) });
    actions.push({ label: "Add church", onClick: () => go({ name: "church" }) });
    actions.push({ label: "Org tree", onClick: () => go({ name: "tree" }) });
  }
  if (role !== "admin") {
    actions.push({ label: "Submit an expense", onClick: () => go({ name: "entry", kind: "expense" }) });
  }
  if (role === "treasurer" || role === "admin") {
    actions.push({ label: "Weekly report", onClick: () => go({ name: "report" }) });
  }
  if (role === "treasurer") {
    actions.push({ label: "Fund balances", onClick: () => go({ name: "balances" }) });
  }
  actions.push({ label: "My claims", onClick: () => go({ name: "claims" }) });
  actions.push({ label: "Upcoming events", onClick: () => go({ name: "events" }) });

  return (
    <div className="flex min-h-[calc(100dvh-7rem)] flex-col px-4 pt-6">
      <header>
        <p className="text-sm text-muted">{ORG}</p>
        <h1 className="font-display mt-6 text-4xl leading-none tracking-tight">Tresurely</h1>
        <p className="mt-3 text-sm text-muted">
          {viewer.name} · {roleLabel(role)}
        </p>
      </header>
      <div className="flex-1" />
      <div className="flex flex-col gap-3 pb-6">
        {actions.map((action, index) => (
          <Button key={action.label} variant={index === 0 ? "primary" : "ghost"} className="w-full" onClick={action.onClick}>
            {action.label}
          </Button>
        ))}
      </div>
    </div>
  );
}
