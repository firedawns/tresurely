import type { ButtonHTMLAttributes, InputHTMLAttributes, ReactNode, SelectHTMLAttributes } from "react";
import { ArrowLeft } from "lucide-react";
import { useLedger } from "@/lib/ledger/store";
import { cn } from "./cn";

export function Button({
  variant = "primary",
  className,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "primary" | "ghost" | "danger" }) {
  return (
    <button
      className={cn(
        "inline-flex h-12 items-center justify-center gap-2 rounded-xl px-4 text-base font-medium transition-transform duration-150 active:scale-[0.98] disabled:opacity-40",
        variant === "primary" && "bg-accent text-accent-fg",
        variant === "ghost" && "border border-line bg-surface text-fg",
        variant === "danger" && "border border-line bg-surface text-bad",
        className,
      )}
      {...props}
    />
  );
}

export function Chip({
  selected,
  children,
  onClick,
}: {
  selected: boolean;
  children: ReactNode;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "h-10 shrink-0 rounded-full px-4 text-sm font-medium",
        selected ? "bg-accent text-accent-fg" : "border border-line bg-surface-2 text-fg",
      )}
    >
      {children}
    </button>
  );
}

export function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="flex flex-col gap-2">
      <span className="text-sm font-medium text-muted">{label}</span>
      {children}
    </label>
  );
}

export function TextInput(props: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      {...props}
      className={cn(
        "h-12 w-full rounded-xl border border-line bg-surface-2 px-4 text-base text-fg outline-none placeholder:text-subtle",
        props.className,
      )}
    />
  );
}

export function SelectInput(props: SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select
      {...props}
      className={cn(
        "h-12 w-full rounded-xl border border-line bg-surface-2 px-3 text-base text-fg",
        props.className,
      )}
    />
  );
}

export function BackHeader({ title, hint }: { title: string; hint?: string }) {
  const back = useLedger((s) => s.back);
  return (
    <header className="flex items-center gap-3 px-4 pt-5 pb-2">
      <button
        type="button"
        onClick={back}
        aria-label="Back"
        className="flex size-11 items-center justify-center rounded-xl border border-line bg-surface"
      >
        <ArrowLeft className="size-5" />
      </button>
      <div className="min-w-0">
        <h1 className="truncate text-lg font-medium">{title}</h1>
        {hint ? <p className="truncate text-sm text-muted">{hint}</p> : null}
      </div>
    </header>
  );
}

export function Keypad({ onKey }: { onKey: (key: string) => void }) {
  const keys = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0", "back"];
  return (
    <div className="grid grid-cols-3 gap-2">
      {keys.map((key) => (
        <button
          key={key}
          type="button"
          onClick={() => onKey(key)}
          className="h-12 rounded-xl bg-surface-2 text-lg font-medium"
        >
          {key === "back" ? "Delete" : key}
        </button>
      ))}
    </div>
  );
}

export function Notice({ text, onClose }: { text: string; onClose: () => void }) {
  return (
    <button
      type="button"
      onClick={onClose}
      className="w-full rounded-xl border border-line bg-surface-2 px-4 py-3 text-left text-sm text-fg"
    >
      {text}
    </button>
  );
}
