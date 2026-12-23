import { useEffect, useState } from "react";
import { ORG } from "@/lib/ledger/seed";
import { isInSubtree } from "@/lib/ledger/scope";
import { roleLabel } from "@/lib/ledger/select";
import { useLedger, useViewer } from "@/lib/ledger/store";
import { supabaseConfigured } from "@/lib/supabase/client";
import type { HomeMode } from "@/lib/ledger/types";
import { Button, Chip } from "./ui";

export function MoreScreen() {
  const viewer = useViewer();
  const homeMode = useLedger((s) => s.homeMode);
  const setHomeMode = useLedger((s) => s.setHomeMode);
  const go = useLedger((s) => s.go);
  const signOut = useLedger((s) => s.signOut);
  const loadDemo = useLedger((s) => s.loadDemo);
  const clearAll = useLedger((s) => s.clearAll);
  const books = useLedger((s) => s.books);
  const [confirmDemo, setConfirmDemo] = useState(false);
  const units = useLedger((s) => s.units);
  const keepsBooks = viewer.role === "admin" || viewer.role === "treasurer" || viewer.role === "church_leader";
  const treasurer = viewer.role === "treasurer" || viewer.role === "admin";
  const home = units.find((unit) => unit.id === viewer.unitId);

  return (
    <div className="px-4 pt-6 pb-4">
      <p className="text-sm text-muted">{home?.name ?? ORG}</p>
      <h1 className="text-lg font-medium">{viewer.name}</h1>
      <p className="mt-1 text-sm text-muted">{roleLabel(viewer.role)}</p>
      {home?.code ? (
        <section className="mt-6 rounded-3xl bg-surface p-5">
          <p className="text-sm text-muted">Church ID</p>
          <p className="font-display mt-1 text-4xl leading-none tracking-tight">{home.code}</p>
          <p className="mt-2 text-sm text-muted">People request to join with this code. The app made it. They cannot type their own.</p>
          <Button className="mt-4" variant="ghost" onClick={() => void navigator.clipboard?.writeText(home.code ?? "")}>
            Copy ID
          </Button>
          <ul className="mt-4 flex flex-col gap-2">
            {units
              .filter((unit) => unit.id !== home.id && unit.code && isInSubtree(units, home.id, unit.id))
              .map((unit) => (
                <li key={unit.id} className="flex items-center justify-between gap-3 text-sm">
                  <span>
                    {unit.name}
                    <span className="text-muted"> · {unit.code}</span>
                  </span>
                  <button type="button" className="text-muted" onClick={() => void navigator.clipboard?.writeText(unit.code ?? "")}>
                    Copy
                  </button>
                </li>
              ))}
          </ul>
        </section>
      ) : null}

      <section className="mt-6">
        <h2 className="text-sm font-medium text-muted">Home</h2>
        <p className="mt-1 mb-3 text-sm text-muted">Switch between the full dashboard and a quiet screen of actions.</p>
        <div className="flex gap-2">
          <ModeChip mode="dashboard" current={homeMode} label="Dashboard" onPick={setHomeMode} />
          <ModeChip mode="simple" current={homeMode} label="Simple home" onPick={setHomeMode} />
        </div>
      </section>

      <div className="mt-6 flex flex-col gap-3">
        <Button variant="ghost" onClick={() => go({ name: "claims" })}>
          My expenses
        </Button>
        <Button variant="ghost" onClick={() => go({ name: "entry", kind: "expense" })}>
          Submit an expense
        </Button>
        <Button variant="ghost" onClick={() => go({ name: "events" })}>
          Parish events
        </Button>
        {viewer.role === "church_leader" || treasurer ? (
          <Button variant="ghost" onClick={() => go({ name: "fund", id: "new" })}>
            Add fund
          </Button>
        ) : null}
        {treasurer ? (
          <Button variant="ghost" onClick={() => go({ name: "church" })}>
            Add church
          </Button>
        ) : null}
        {treasurer ? (
          <Button variant="ghost" onClick={() => go({ name: "tree" })}>
            Org tree
          </Button>
        ) : null}
        {treasurer ? (
          <Button variant="ghost" onClick={() => go({ name: "report" })}>
            Weekly report
          </Button>
        ) : null}
        {keepsBooks ? (
          <Button variant="ghost" onClick={() => go({ name: "balances" })}>
            Fund balances
          </Button>
        ) : null}
        {viewer.role === "treasurer" || viewer.role === "admin" ? (
          <Button variant="ghost" onClick={() => go({ name: "entry", kind: "income" })}>
            Record a gift
          </Button>
        ) : null}
        <Button variant="ghost" onClick={() => go({ name: "activity" })}>
          Activity
        </Button>
        <Button variant="ghost" onClick={() => go({ name: "install" })}>
          Install on your phone
        </Button>
        <Button variant="ghost" onClick={() => go({ name: "receipts" })}>
          CRA donation receipts
        </Button>
        <Button variant="ghost" onClick={signOut}>
          {supabaseConfigured() ? "Sign out" : "Switch person"}
        </Button>
        {confirmDemo ? (
          <Button
            variant="ghost"
            onClick={() => {
              loadDemo();
              setConfirmDemo(false);
            }}
          >
            Replace these books with the demo
          </Button>
        ) : (
          <Button variant="ghost" onClick={() => setConfirmDemo(true)}>
            {books === "demo" ? "Reload DMW sample" : "Load demo data"}
          </Button>
        )}
        <button type="button" onClick={clearAll} className="h-11 text-sm text-muted">
          Clear all data
        </button>
      </div>
    </div>
  );
}

function ModeChip({
  mode,
  current,
  label,
  onPick,
}: {
  mode: HomeMode;
  current: HomeMode;
  label: string;
  onPick: (mode: HomeMode) => void;
}) {
  return (
    <Chip selected={current === mode} onClick={() => onPick(mode)}>
      {label}
    </Chip>
  );
}

type InstallPrompt = Event & { prompt: () => Promise<void> };

export function InstallScreen() {
  const [prompt, setPrompt] = useState<InstallPrompt | null>(null);
  const [installed, setInstalled] = useState(false);

  useEffect(() => {
    const onPrompt = (event: Event) => {
      event.preventDefault();
      setPrompt(event as InstallPrompt);
    };
    const onInstalled = () => setInstalled(true);
    window.addEventListener("beforeinstallprompt", onPrompt);
    window.addEventListener("appinstalled", onInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", onPrompt);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);

  return (
    <div className="px-4 pt-6 pb-8">
      <button type="button" onClick={() => useLedger.getState().back()} className="text-sm text-muted">
        Back
      </button>
      <h1 className="font-display mt-4 text-4xl leading-none tracking-tight">Add Tresurely to your home screen</h1>
      <p className="mt-4 text-sm text-muted">
        The first rollout is this installable web app. A native App Store or Play Store build comes later. Tresurely works in the browser and can open like an app once it is installed.
      </p>
      {installed ? <p className="mt-4 text-sm text-good">Tresurely is installed on this device.</p> : null}
      {prompt ? (
        <Button
          className="mt-4 w-full"
          onClick={() => {
            void prompt.prompt();
          }}
        >
          Install app
        </Button>
      ) : null}

      <section className="mt-8 rounded-3xl bg-surface p-5">
        <h2 className="font-medium">iPhone · Safari</h2>
        <ol className="mt-3 flex list-decimal flex-col gap-2 pl-5 text-sm text-muted">
          <li>Open Tresurely in Safari. Other browsers on iPhone cannot add a home screen icon this way.</li>
          <li>Tap the Share button in the toolbar.</li>
          <li>Scroll the sheet and tap Add to Home Screen.</li>
          <li>Confirm the name Tresurely, then tap Add.</li>
        </ol>
      </section>
      <section className="mt-3 rounded-3xl bg-surface p-5">
        <h2 className="font-medium">Android · Chrome</h2>
        <ol className="mt-3 flex list-decimal flex-col gap-2 pl-5 text-sm text-muted">
          <li>Open Tresurely in Chrome.</li>
          <li>Tap the menu, the three dots at the top of the browser.</li>
          <li>Tap Install app, or Add to Home Screen if Install app is not listed.</li>
          <li>Confirm. Tresurely opens from the home screen without the browser bar.</li>
        </ol>
      </section>
    </div>
  );
}

export function ReceiptsScreen() {
  const go = useLedger((s) => s.go);
  return (
    <div className="px-4 pt-6">
      <button type="button" onClick={() => useLedger.getState().back()} className="text-sm text-muted">
        Back
      </button>
      <p className="mt-4 text-sm text-muted">{ORG}</p>
      <h1 className="font-display mt-2 text-4xl leading-none tracking-tight">CRA donation receipts</h1>
      <section className="mt-6 rounded-3xl border border-dashed border-line p-5">
        <p className="font-medium">Coming later</p>
        <p className="mt-2 text-sm text-muted">
          Official Canada Revenue Agency donation receipts are not issued in this demo. A gift recorded in Tresurely can be marked tax-deductible in the parish books. The treasurer still prepares any official receipt outside the app.
        </p>
      </section>
      <Button className="mt-6 w-full" variant="ghost" onClick={() => go({ name: "home" })}>
        Back to home
      </Button>
    </div>
  );
}
