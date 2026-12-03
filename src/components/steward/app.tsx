import { useEffect } from "react";
import { Home, Inbox, Users } from "lucide-react";
import { useLedger, useViewer } from "@/lib/ledger/store";
import type { View } from "@/lib/ledger/types";
import { Notice } from "./ui";
import {
  ActivityScreen,
  ApprovalsScreen,
  EntryScreen,
  HomeScreen,
  InviteScreen,
  PeopleScreen,
  ProgramScreen,
  ProgramsScreen,
  RequestScreen,
} from "./screens";

function viewKey(view: View): string {
  if (view.name === "program" || view.name === "request") return `${view.name}-${view.id}`;
  if (view.name === "entry") return `entry-${view.kind}-${view.entryId ?? view.programId ?? "new"}`;
  return view.name;
}

function Screen() {
  const view = useLedger((s) => s.view);
  const viewer = useViewer();
  if (view.name === "home") return <HomeScreen />;
  if (view.name === "programs") return <ProgramsScreen tab={viewer.role === "member"} />;
  if (view.name === "program") return <ProgramScreen id={view.id} />;
  if (view.name === "entry") return <EntryScreen kind={view.kind} programId={view.programId} entryId={view.entryId} />;
  if (view.name === "approvals") return <ApprovalsScreen tab />;
  if (view.name === "request") return <RequestScreen id={view.id} />;
  if (view.name === "activity") return <ActivityScreen />;
  if (view.name === "people") return <PeopleScreen />;
  return <InviteScreen />;
}

export function StewardApp() {
  const view = useLedger((s) => s.view);
  const notice = useLedger((s) => s.notice);
  const dismiss = useLedger((s) => s.dismissNotice);
  const root = useLedger((s) => s.root);
  const viewer = useViewer();
  const pending = useLedger((s) => s.entries.filter((entry) => entry.status === "pending").length);

  useEffect(() => {
    void useLedger.persist.rehydrate();
  }, []);

  const tabs =
    viewer.role === "admin"
      ? [
          { name: "home" as const, label: "Home", icon: Home, badge: 0 },
          { name: "approvals" as const, label: "Review", icon: Inbox, badge: pending },
          { name: "people" as const, label: "People", icon: Users, badge: 0 },
        ]
      : [
          { name: "home" as const, label: "Home", icon: Home, badge: 0 },
          { name: "programs" as const, label: "Bands", icon: Inbox, badge: 0 },
          { name: "people" as const, label: "People", icon: Users, badge: 0 },
        ];

  return (
    <div className="min-h-dvh bg-bg text-fg">
      <div className="relative mx-auto min-h-dvh w-full max-w-md md:border-x md:border-line">
        {notice ? (
          <div className="px-4 pt-4">
            <Notice text={notice} onClose={dismiss} />
          </div>
        ) : null}
        <main key={viewKey(view)} className="screen-in pb-28">
          <Screen />
        </main>
        <nav
          className="fixed inset-x-0 bottom-0 z-10 mx-auto flex w-full max-w-md border-t border-line bg-bg px-2 pt-1"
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
