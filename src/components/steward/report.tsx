import { useMemo, useState } from "react";
import { ComingLater } from "./bits";
import { committedOn, giftsOn, openingOn, pendingOn, visibleEntries, visiblePrograms } from "@/lib/ledger/select";
import { money, prettyDate, todayISO } from "@/lib/ledger/money";
import { addWeeks, shiftISODate, weekBounds, weeklyCsv, weeklySummary } from "@/lib/ledger/report";
import { useLedger, useViewer } from "@/lib/ledger/store";
import { ChurchChips } from "./org";
import { BackHeader, Button } from "./ui";

export function ReportScreen() {
  const viewer = useViewer();
  const entries = useLedger((s) => s.entries);
  const programs = useLedger((s) => s.programs);
  const units = useLedger((s) => s.units);
  const [anchor, setAnchor] = useState(todayISO());
  const [light, setLight] = useState(false);
  const [church, setChurch] = useState("all");
  const { start, end } = weekBounds(anchor);
  const home = units.find((unit) => unit.id === viewer.unitId);
  const scoped = visiblePrograms(viewer, programs, units).filter((program) => church === "all" || program.unitId === church);
  const rows = useMemo(
    () =>
      weeklySummary(visibleEntries(viewer, entries, programs, units), scoped, start, end, (program) => {
        return units.find((unit) => unit.id === program.unitId)?.name ?? "";
      }),
    [entries, programs, scoped, start, end, units, viewer],
  );
  const totals = addWeeks(rows);

  function download() {
    const csv = weeklyCsv(rows, start, end);
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `tresurely-week-${start}.csv`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  }

  return (
    <div>
      <div className="no-print">
        <BackHeader title="Weekly report" hint={home ? `${home.name} and the churches under it` : "Claims by fund. Nothing here moves money."} />
      </div>
      <div className={`report-page flex flex-col gap-4 px-4 pt-3 pb-6 ${light ? "print-sheet" : ""}`}>
        <header className="no-print-hide">
          <p className="report-muted text-sm">{home?.name}</p>
          <h1 className="font-display text-3xl leading-none tracking-tight">Week of {prettyDate(start, true)}</h1>
          <p className="report-muted mt-2 text-sm">
            {prettyDate(start, true)} – {prettyDate(end, true)} · Monday to Sunday · CAD
          </p>
        </header>
        <div className="no-print">
          <ChurchChips value={church} onChange={setChurch} />
        </div>
        <div className="no-print flex gap-2">
          <Button variant="ghost" className="flex-1" onClick={() => setAnchor(shiftISODate(start, -7))}>
            Previous
          </Button>
          <Button variant="ghost" className="flex-1" onClick={() => setAnchor(todayISO())}>
            This week
          </Button>
          <Button variant="ghost" className="flex-1" onClick={() => setAnchor(shiftISODate(start, 7))}>
            Next
          </Button>
        </div>
        {rows.length === 0 ? (
          <p className="rounded-3xl border border-line px-4 py-6 text-sm text-muted">
            Nothing to report yet. Claims appear here after a fund has an expense in this week.
          </p>
        ) : null}
        {rows.map((row) => (
          <article key={row.programId} className="report-card rounded-3xl bg-surface p-4">
            <h2 className="font-medium">{row.name}</h2>
            {row.church ? <p className="report-muted text-sm">{row.church}</p> : null}
            <dl className="mt-3 grid grid-cols-3 gap-3 text-sm">
              <Stat label="Approved" count={row.approvedCount} total={row.approvedTotal} />
              <Stat label="Rejected" count={row.rejectedCount} total={row.rejectedTotal} />
              <Stat label="Pending" count={row.pendingCount} total={row.pendingTotal} />
            </dl>
            {row.openingCount > 0 ? (
              <p className="report-muted mt-3 text-sm">
                Opening balance: {row.openingCount} · {money(row.openingTotal)}
              </p>
            ) : null}
            {row.returnedCount > 0 ? (
              <p className="report-muted mt-3 text-sm">
                Sent back: {row.returnedCount} · {money(row.returnedTotal)}
              </p>
            ) : null}
          </article>
        ))}
        <article className="report-card rounded-3xl bg-surface p-4">
          <h2 className="font-medium">{church === "all" ? `${home?.name ?? "All"} total` : "Church total"}</h2>
          <dl className="mt-3 grid grid-cols-3 gap-3 text-sm">
            <Stat label="Approved" count={totals.approvedCount} total={totals.approvedTotal} />
            <Stat label="Rejected" count={totals.rejectedCount} total={totals.rejectedTotal} />
            <Stat label="Pending" count={totals.pendingCount} total={totals.pendingTotal} />
          </dl>
          <p className="report-muted mt-3 text-sm">
            Counts use the expense date. Approved claims are paid outside Tresurely.
            {totals.returnedCount > 0 ? ` Sent back this week: ${totals.returnedCount}.` : ""}
          </p>
        </article>
        <div className="no-print grid grid-cols-2 gap-3">
          <Button variant="ghost" onClick={() => setLight((value) => !value)}>
            {light ? "Screen colours" : "Print-friendly view"}
          </Button>
          <Button variant="ghost" onClick={() => window.print()}>
            Print
          </Button>
          <Button className="col-span-2" onClick={download}>
            Export CSV
          </Button>
        </div>
      </div>
    </div>
  );
}

function Stat({ label, count, total }: { label: string; count: number; total: number }) {
  return (
    <div>
      <dt className="report-muted">{label}</dt>
      <dd className="mt-1 tabular-nums">
        {count}
        <span className="report-muted block">{money(total)}</span>
      </dd>
    </div>
  );
}

export function BalancesScreen() {
  const viewer = useViewer();
  const programs = useLedger((s) => s.programs);
  const entries = useLedger((s) => s.entries);
  const units = useLedger((s) => s.units);
  const [church, setChurch] = useState("all");
  const home = units.find((unit) => unit.id === viewer.unitId);
  const visible = visibleEntries(viewer, entries, programs, units);
  const list = visiblePrograms(viewer, programs, units).filter((program) => church === "all" || program.unitId === church);
  const gifts = visible.reduce((sum, entry) => {
    if (entry.kind !== "income" || entry.status !== "posted") return sum;
    return sum + entry.amount;
  }, 0);
  const approved = visible.filter((entry) => entry.kind === "expense" && entry.status === "approved");
  const marked = approved.filter((entry) => entry.paidNote);

  return (
    <div>
      <BackHeader title="Fund balances" hint={home ? `Consolidated for ${home.name}` : "A summary, not a bank account"} />
      <ChurchChips value={church} onChange={setChurch} />
      <div className="flex flex-col gap-4 px-4 pt-3 pb-6">
        <section className="rounded-3xl bg-surface p-5">
          <p className="text-sm text-muted">Gifts recorded</p>
          <p className="font-display text-4xl tracking-tight tabular-nums">{money(gifts)}</p>
          <p className="mt-3 text-sm text-muted">
            {approved.length} approved claims · {marked.length} marked paid outside the app.
          </p>
        </section>
        {list.length === 0 ? (
          <p className="rounded-3xl border border-line px-4 py-6 text-sm text-muted">
            No fund balances yet. Create a fund and the target, gifts, and approved claims will show here.
          </p>
        ) : null}
        {list.map((program) => {
          const committed = committedOn(entries, program.id);
          const waiting = pendingOn(entries, program.id);
          const given = giftsOn(entries, program.id);
          const opened = openingOn(entries, program.id);
          const left = program.budget - committed;
          return (
            <article key={program.id} className="rounded-3xl bg-surface p-4">
              <p className="font-medium">{program.name}</p>
              <p className="text-sm text-muted">
                {program.band}
                {units.find((unit) => unit.id === program.unitId)?.name
                  ? ` · ${units.find((unit) => unit.id === program.unitId)?.name}`
                  : ""}
              </p>
              <dl className="mt-3 grid grid-cols-2 gap-3 text-sm">
                <div>
                  <dt className="text-muted">Budget</dt>
                  <dd className="tabular-nums">{money(program.budget)}</dd>
                </div>
                <div>
                  <dt className="text-muted">Approved</dt>
                  <dd className="tabular-nums">{money(committed)}</dd>
                </div>
                <div>
                  <dt className="text-muted">Still in review</dt>
                  <dd className="tabular-nums">{money(waiting)}</dd>
                </div>
                <div>
                  <dt className="text-muted">Opening balance</dt>
                  <dd className="tabular-nums">{money(opened)}</dd>
                </div>
                <div>
                  <dt className="text-muted">Gifts tagged here</dt>
                  <dd className="tabular-nums">{money(given)}</dd>
                </div>
              </dl>
              <p className={`mt-3 text-sm ${left < 0 ? "text-bad" : "text-muted"}`}>
                {money(Math.abs(left))} {left < 0 ? "over the budget" : "of budget not yet approved"}
              </p>
            </article>
          );
        })}
        <ComingLater
          title="Payouts — Coming later"
          body="Reimbursement, Interac e-Transfer, cheque printing, and a member wallet are not in this demo. Pay approved claims outside Tresurely, then mark them paid on the claim."
        />
      </div>
    </div>
  );
}
