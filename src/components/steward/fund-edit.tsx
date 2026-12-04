import { useState } from "react";
import { BANDS } from "@/lib/ledger/seed";
import { roleLabel } from "@/lib/ledger/select";
import { fundConfigValid } from "@/lib/ledger/chain";
import { useLedger, useViewer } from "@/lib/ledger/store";
import type { ApproverSlot } from "@/lib/ledger/types";
import { BackHeader, Button, Chip, Field, SelectInput, TextInput } from "./ui";

const emptySlot = (): ApproverSlot => ({ approverId: "", backupId: "" });

export function FundEditScreen({ id }: { id: string }) {
  const viewer = useViewer();
  const existing = useLedger((s) => s.programs.find((program) => program.id === id));
  const people = useLedger((s) => s.people);
  const addProgram = useLedger((s) => s.addProgram);
  const updateProgram = useLedger((s) => s.updateProgram);
  const creating = id === "new";

  const [name, setName] = useState(existing?.name ?? "");
  const [band, setBand] = useState(existing?.band ?? BANDS[0]);
  const [budget, setBudget] = useState(existing ? String(existing.budget / 100) : "");
  const [primary, setPrimary] = useState<ApproverSlot>(existing?.primary ?? emptySlot());
  const [extra, setExtra] = useState<ApproverSlot[]>(existing?.extraLevels ?? []);

  if (viewer.role !== "admin") {
    return (
      <div>
        <BackHeader title="Fund" />
        <p className="px-4 py-8 text-sm text-muted">Only an admin sets approvers.</p>
      </div>
    );
  }

  if (!creating && !existing) {
    return (
      <div>
        <BackHeader title="Fund" />
        <p className="px-4 py-8 text-sm text-muted">That fund is not in the books.</p>
      </div>
    );
  }

  const cents = Math.round(Number(budget) * 100);
  const draft = { primary, extraLevels: extra };
  const valid = name.trim().length > 0 && Number.isFinite(cents) && cents > 0 && fundConfigValid(draft, people);

  function save() {
    if (!valid) return;
    if (creating) addProgram(name, band, cents, primary, extra);
    else updateProgram(id, { name, band, budget: cents, primary, extraLevels: extra });
  }

  return (
    <div>
      <BackHeader title={creating ? "New fund" : "Edit fund"} hint="Approver and backup are required" />
      <form
        className="flex flex-col gap-4 px-4 pt-3 pb-6"
        onSubmit={(event) => {
          event.preventDefault();
          save();
        }}
      >
        <Field label="Fund name">
          <TextInput value={name} onChange={(event) => setName(event.target.value)} placeholder="Youth Ministry" />
        </Field>
        <div className="flex flex-wrap gap-2">
          {BANDS.map((item) => (
            <Chip key={item} selected={band === item} onClick={() => setBand(item)}>
              {item}
            </Chip>
          ))}
        </div>
        <Field label="Budget in dollars">
          <TextInput inputMode="decimal" value={budget} onChange={(event) => setBudget(event.target.value)} placeholder="8000" />
        </Field>
        <SlotFields label="Fund approver" hint="Required. The backup must be a different person." slot={primary} onChange={setPrimary} />
        {extra.map((slot, index) => (
          <div key={index} className="flex flex-col gap-3 rounded-3xl bg-surface p-4">
            <SlotFields
              label={index === 0 ? "Second approver" : "Third approver"}
              hint="Optional level, before the treasurer."
              slot={slot}
              onChange={(next) => setExtra((current) => current.map((item, itemIndex) => (itemIndex === index ? next : item)))}
            />
            <Button
              type="button"
              variant="ghost"
              onClick={() => setExtra((current) => current.filter((_, itemIndex) => itemIndex !== index))}
            >
              Remove this level
            </Button>
          </div>
        ))}
        {extra.length < 2 ? (
          <Button type="button" variant="ghost" onClick={() => setExtra((current) => [...current, emptySlot()])}>
            Add an approval level
          </Button>
        ) : null}
        <p className="text-sm text-muted">The treasurer is always the last step. That seat is the Treasurer role, not a name on the fund.</p>
        <Button type="submit" disabled={!valid}>
          {creating ? "Create fund" : "Save fund"}
        </Button>
      </form>
    </div>
  );
}

function SlotFields({
  label,
  hint,
  slot,
  onChange,
}: {
  label: string;
  hint: string;
  slot: ApproverSlot;
  onChange: (slot: ApproverSlot) => void;
}) {
  const people = useLedger((s) => s.people);
  return (
    <div className="flex flex-col gap-3">
      <div>
        <p className="font-medium">{label}</p>
        <p className="text-sm text-muted">{hint}</p>
      </div>
      <Field label="Approver">
        <SelectInput
          value={slot.approverId}
          onChange={(event) => onChange({ ...slot, approverId: event.target.value })}
        >
          <option value="">Choose a person</option>
          {people
            .filter((person) => person.id !== slot.backupId)
            .map((person) => (
              <option key={person.id} value={person.id}>
                {person.name} · {roleLabel(person.role)}
              </option>
            ))}
        </SelectInput>
      </Field>
      <Field label="Backup">
        <SelectInput value={slot.backupId} onChange={(event) => onChange({ ...slot, backupId: event.target.value })}>
          <option value="">Choose a backup</option>
          {people
            .filter((person) => person.id !== slot.approverId)
            .map((person) => (
              <option key={person.id} value={person.id}>
                {person.name} · {roleLabel(person.role)}
              </option>
            ))}
        </SelectInput>
      </Field>
    </div>
  );
}
