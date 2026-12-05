import { useEffect, useState } from "react";
import { Calendar, Home, Inbox, Landmark, Menu, Receipt, Users } from "lucide-react";
import { queueFor } from "@/lib/ledger/chain";
import { setMoneyCurrency } from "@/lib/ledger/money";
import { browserPathPrefix } from "@/lib/preview-path-prefix";
import { useLedger, useViewer } from "@/lib/ledger/store";
import type { View } from "@/lib/ledger/types";
import { EventsScreen, EventScreen } from "./events";
import { FundEditScreen } from "./fund-edit";
import { LoginScreen } from "./login";
import { AddChurchScreen, OrgTreeScreen } from "./org";
import { InstallScreen, MoreScreen, ReceiptsScreen } from "./more";
import { Notice } from "./ui";
import { BalancesScreen, ReportScreen } from "./report";
import {
  ActivityScreen,
  ApprovalsScreen,
  ClaimsScreen,
  EntryScreen,
  HomeScreen,
  InviteScreen,
  PeopleScreen,
  ProgramScreen,
  ProgramsScreen,
  RequestScreen,
  JoinRequestsScreen,
} from "./screens";
import { SimpleHome } from "./simple";
import { startRemoteSync } from "@/lib/ledger/remote-sync";
import { WelcomeScreen } from "./welcome";

function viewKey(view: View): string {
  if (view.name === "program" || view.name === "request" || view.name === "event" || view.name === "fund") {
    return `${view.name}-${view.id}`;
  }
  if (view.name === "entry") return `entry-${view.kind}-${view.entryId ?? view.programId ?? "new"}`;
  return view.name;
}

function Screen() {
  const view = useLedger((s) => s.view);
  const homeMode = useLedger((s) => s.homeMode);
  const viewer = useViewer();
  if (view.name === "home") return homeMode === "simple" ? <SimpleHome /> : <HomeScreen />;
  if (view.name === "programs") {
    return (
      <ProgramsScreen
        tab={viewer.role === "admin" || viewer.role === "treasurer" || viewer.role === "church_leader" || viewer.role === "fund_coordinator"}
      />
    );
  }
  if (view.name === "program") return <ProgramScreen id={view.id} />;
  if (view.name === "entry") return <EntryScreen kind={view.kind} programId={view.programId} entryId={view.entryId} />;
  if (view.name === "approvals") return <ApprovalsScreen tab />;
  if (view.name === "request") return <RequestScreen id={view.id} />;
  if (view.name === "claims") return <ClaimsScreen />;
  if (view.name === "activity") return <ActivityScreen />;
  if (view.name === "people") return <PeopleScreen />;
  if (view.name === "invite") return <InviteScreen />;
  if (view.name === "events") return <EventsScreen tab={viewer.role === "fund_approver" || viewer.role === "member"} />;
  if (view.name === "event") return <EventScreen id={view.id} />;
  if (view.name === "report") return <ReportScreen />;
  if (view.name === "balances") return <BalancesScreen />;
  if (view.name === "fund") return <FundEditScreen id={view.id} />;
  if (view.name === "tree") return <OrgTreeScreen />;
  if (view.name === "church") return <AddChurchScreen />;
  if (view.name === "install") return <InstallScreen />;
  if (view.name === "receipts") return <ReceiptsScreen />;
  if (view.name === "requests") return <JoinRequestsScreen />;
  return <MoreScreen />;
}

export function StewardApp() {
  const view = useLedger((s) => s.view);
  const notice = useLedger((s) => s.notice);
  const dismiss = useLedger((s) => s.dismissNotice);
  const root = useLedger((s) => s.root);
  const signedIn = useLedger((s) => s.signedIn);
  const onboarding = useLedger((s) => s.onboarding);
  const currency = useLedger((s) => s.currency);
  const viewer = useViewer();
  const units = useLedger((s) => s.units);
  const queueCount = useLedger((s) => queueFor(viewer, s.entries, s.programs, units, s.people).actionable.length);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setMoneyCurrency(currency);
  }, [currency]);

  useEffect(() => {
    const persist = useLedger.persist;
    if (!persist) {
      setReady(true);
      return;
    }
    if (persist.hasHydrated()) {
      setReady(true);
    } else {
      const pending = persist.rehydrate();
      if (pending && typeof (pending as Promise<void>).then === "function") {
        void (pending as Promise<void>).then(() => setReady(true));
      } else setReady(true);
    }
    if (!("serviceWorker" in navigator)) return;
    const prefix = browserPathPrefix(window.location.hostname, window.location.pathname);
    const scope = prefix ? `${prefix}/` : "/";
    void navigator.serviceWorker.register(`${scope}sw.js`, { scope }).catch(() => undefined);
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [view]);

  useEffect(() => startRemoteSync(), []);

  if (!ready) return <div className="min-h-dvh bg-bg" />;
  if (onboarding !== "done") return <WelcomeScreen />;
  if (!signedIn || !viewer.id) return <LoginScreen />;

  const home = { name: "home" as const, label: "Home", icon: Home, badge: 0 };
  const more = { name: "more" as const, label: "More", icon: Menu, badge: 0 };
  const tabs =
    viewer.role === "admin"
      ? [home, { name: "people" as const, label: "People", icon: Users, badge: 0 }, { name: "programs" as const, label: "Funds", icon: Landmark, badge: 0 }, more]
      : viewer.role === "treasurer"
        ? [home, { name: "approvals" as const, label: "Queue", icon: Inbox, badge: queueCount }, { name: "programs" as const, label: "Funds", icon: Landmark, badge: 0 }, more]
        : viewer.role === "church_leader"
          ? [home, { name: "approvals" as const, label: "Review", icon: Inbox, badge: queueCount }, { name: "programs" as const, label: "Funds", icon: Landmark, badge: 0 }, more]
          : viewer.role === "fund_coordinator"
            ? [home, { name: "programs" as const, label: "Funds", icon: Landmark, badge: 0 }, more]
        : viewer.role === "fund_approver"
          ? [home, { name: "approvals" as const, label: "Review", icon: Inbox, badge: queueCount }, { name: "events" as const, label: "Events", icon: Calendar, badge: 0 }, more]
          : [home, { name: "claims" as const, label: "Claims", icon: Receipt, badge: 0 }, { name: "events" as const, label: "Events", icon: Calendar, badge: 0 }, more];

  return (
    <div className="min-h-dvh bg-bg text-fg">
      <div className="relative mx-auto min-h-dvh w-full max-w-md md:border-x md:border-line">
        {notice ? (
          <div className="no-print px-4 pt-4">
            <Notice text={notice} onClose={dismiss} />
          </div>
        ) : null}
        <main key={viewKey(view)} className="screen-in pb-28">
          <Screen />
        </main>
        <nav
          className="no-print fixed inset-x-0 bottom-0 z-10 mx-auto flex w-full max-w-md border-t border-line bg-bg px-1 pt-1"
          style={{ paddingBottom: "max(0.5rem, env(safe-area-inset-bottom))" }}
        >
          {tabs.map((tab) => {
            const active = view.name === tab.name;
            const Icon = tab.icon;
            return (
              <button
                key={tab.name}
                type="button"
                onClick={() => root({ name: tab.name })}
                className={`relative flex h-14 flex-1 flex-col items-center justify-center gap-1 text-xs ${active ? "text-fg" : "text-subtle"}`}
              >
                <span className="relative">
                  <Icon className="size-5" strokeWidth={1.75} />
                  {tab.badge > 0 ? (
                    <span className="absolute -top-2 -right-3 flex h-5 min-w-5 items-center justify-center rounded-full bg-accent px-1 text-xs font-medium text-accent-fg">
                      {tab.badge}
                    </span>
                  ) : null}
                </span>
                {tab.label}
              </button>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
