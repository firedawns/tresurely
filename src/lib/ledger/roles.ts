export type IntendedUse = "submit" | "review" | "treasurer";

export const INTENDED_USES: { id: IntendedUse; title: string; hint: string }[] = [
  {
    id: "submit",
    title: "I submit expenses",
    hint: "I buy things for the church and need to be paid back.",
  },
  {
    id: "review",
    title: "I review expenses",
    hint: "I check receipts and approve or send them back.",
  },
  {
    id: "treasurer",
    title: "I look after the funds",
    hint: "I keep the church books and give final approval.",
  },
];

export function intendedUseLabel(value: IntendedUse | null | undefined): string {
  return INTENDED_USES.find((item) => item.id === value)?.title ?? "";
}

export function churchStepHint(value: IntendedUse | null | undefined): string {
  if (value === "treasurer") {
    return "If you already have a church ID, enter it. If you are setting up the books, create a new church.";
  }
  if (value === "review") {
    return "Enter the church ID a leader gave you. A leader still confirms your role before you can review expenses.";
  }
  return "Enter the church ID a leader gave you. You do not invent one.";
}
