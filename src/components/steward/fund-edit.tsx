import { useState } from "react";
import { BANDS } from "@/lib/ledger/seed";
import { roleLabel } from "@/lib/ledger/select";
import { fundConfigValid } from "@/lib/ledger/chain";
import { canAddFund, canManageFund } from "@/lib/ledger/scope";
import { useLedger, useViewer } from "@/lib/ledger/store";
import type { ApproverSlot, Person, Role } from "@/lib/ledger/types";
import { fundHomes } from "./org";
import { BackHeader, Button, Chip, Field, SelectInput, TextInput } from "./ui";

const emptySlot = (): ApproverSlot => ({ approverId: "", backupId: "" });

export function FundEditScreen({ id }: { id: string }) {
  const viewer = useViewer();
  const existing = useLedger((s) => s.programs.find((program) => program.id === id));
  const people = useLedger((s) => s.people);
  const units = useLedger((s) => s.units);
  const addProgram = useLedger((s) => s.addProgram);
  const updateProgram = useLedger((s) => s.updateProgram);
  const addUnitPerson = useLedger((s) => s.addUnitPerson);
  const creating = id === "new";
  const homes = fundHomes(viewer, units);

  const [name, setName] = useState(existing?.name ?? "");
  const [purpose, setPurpose] = useState(existing?.purpose ?? "");
  const [band, setBand] = useState(existing?.band ?? BANDS[0]);
  const [budget, setBudget] = useState(existing ? String(existing.budget / 100) : "");
  const [unitId, setUnitId] = useState(existing?.unitId ?? (viewer.role === "church_leader" ? viewer.unitId : homes[0]?.id ?? viewer.unitId));
  const [primary, setPrimary] = useState<ApproverSlot>(existing?.primary ?? emptySlot());
  const [extra, setExtra] = useState<ApproverSlot[]>(existing?.extraLevels ?? []);
  const [coordinatorId, setCoordinatorId] = useState(existing?.coordinatorId ?? "");
  const [memberIds, setMemberIds] = useState<string[]>(existing?.memberIds ?? []);
  const [closed, setClosed] = useState(existing?.closed ?? false);
  const [newbie, setNewbie] = useState("");
  const [newbieRole, setNewbieRole] = useState<Role>("fund_approver");

  const allowed = creating ? canAddFund(viewer) : Boolean(existing && canManageFund(viewer, existing, units));
  if (!allowed) {
    return (
      <div>
        <BackHeader title="Fund" />
        <p className="px-4 py-8 text-sm text-muted">You cannot change funds outside your church.</p>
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

  const roster = people.filter((person) => person.unitId === unitId);
  const cents = Math.round(Number(budget) * 100);
  const draft = { primary, extraLevels: extra };
  const valid =
    name.trim().length > 0 &&
    purpose.trim().length > 0 &&
    Number.isFinite(cents) &&
    cents > 0 &&
    fundConfigValid(draft, people);

  function save() {
    if (!valid) return;
    const shared = {
      name,
      purpose,
      band,
      budget: cents,
      unitId,
      primary,
      extraLevels: extra,
      coordinatorId: coordinatorId || null,
      memberIds,
    };
    if (creating) addProgram(shared);
    else updateProgram(id, { ...shared, closed });
  }

  function addPerson() {
    const created = addUnitPerson(newbie, newbieRole, unitId);
    if (!created) return;
    if (!primary.approverId) setPrimary((slot) => ({ ...slot, approverId: created }));
    else if (!primary.backupId && created !== primary.approverId) setPrimary((slot) => ({ ...slot, backupId: created }));
    if (newbieRole === "member") setMemberIds((current) => (current.includes(created) ? current : [...current, created]));
    if (newbieRole === "fund_coordinator") setCoordinatorId(created);
    setNewbie("");
  }

  return (
    <div>
      <BackHeader
        title={creating ? "Add fund" : "Edit fund"}
        hint={viewer.role === "church_leader" ? "This church only" : "Approver and backup are required"}
      />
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
        <Field label="Purpose">
          <TextInput value={purpose} onChange={(event) => setPurpose(event.target.value)} placeholder="Youth nights and the Saturday van" />
        </Field>
        {viewer.role === "church_leader" || homes.length < 2 ? null : (
          <Field label="Church">
            <SelectInput value={unitId} onChange={(event) => setUnitId(event.target.value)}>
              {homes.map((unit) => (
                <option key={unit.id} value={unit.id}>
                  {unit.name}
                </option>
              ))}
            </SelectInput>
          </Field>
        )}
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
        <SlotFields label="Fund approver" hint="Required. The backup must be a different person." slot={primary} people={roster} onChange={setPrimary} />
        {extra.map((slot, index) => (
          <div key={index} className="flex flex-col gap-3 rounded-3xl bg-surface p-4">
            <SlotFields
              label={index === 0 ? "Second approver" : "Third approver"}
              hint="Optional level, before the treasurer."
              slot={slot}
              people={roster}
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
        <Field label="Fund coordinator">
          <SelectInput value={coordinatorId} onChange={(event) => setCoordinatorId(event.target.value)}>
            <option value="">None</option>
            {roster.map((person) => (
              <option key={person.id} value={person.id}>
                {person.name} · {roleLabel(person.role)}
              </option>
            ))}
          </SelectInput>
        </Field>
        <div>
          <p className="font-medium">Members on this fund</p>
          <p className="mb-2 text-sm text-muted">A member only sees funds they have been added to.</p>
          <div className="flex flex-wrap gap-2">
            {roster
              .filter((person) => person.role === "member" || memberIds.includes(person.id))
              .map((person) => (
                <Chip
                  key={person.id}
                  selected={memberIds.includes(person.id)}
                  onClick={() =>
                    setMemberIds((current) =>
                      current.includes(person.id) ? current.filter((item) => item !== person.id) : [...current, person.id],
                    )
                  }
                >
                  {person.name}
                </Chip>
              ))}
          </div>
        </div>
        <div className="rounded-3xl bg-surface p-4">
          <p className="font-medium">Add a person to this church</p>
          <p className="mt-1 mb-3 text-sm text-muted">They appear on the demo sign-in list. No password.</p>
          <div className="flex flex-col gap-3">
            <TextInput value={newbie} onChange={(event) => setNewbie(event.target.value)} placeholder="New approver" />
            <div className="flex flex-wrap gap-2">
              {(
                [
                  ["fund_approver", "Approver"],
                  ["member", "Member"],
                  ["fund_coordinator", "Coordinator"],
                ] as const
              ).map(([role, label]) => (
                <Chip key={role} selected={newbieRole === role} onClick={() => setNewbieRole(role)}>
                  {label}
                </Chip>
              ))}
            </div>
            <Button type="button" variant="ghost" disabled={!newbie.trim()} onClick={addPerson}>
              Add person
            </Button>
          </div>
        </div>
        {creating ? null : (
          <Chip selected={closed} onClick={() => setClosed((value) => !value)}>
            {closed ? "Fund is closed" : "Close this fund"}
          </Chip>
        )}
        <p className="text-sm text-muted">
          The treasurer is always the last step. The expense link accepts claims until the fund is closed.
          {viewer.role === "church_leader" ? " You are added as an approver before the treasurer." : ""}
        </p>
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
  people,
  onChange,
}: {
  label: string;
  hint: string;
  slot: ApproverSlot;
  people: Person[];
  onChange: (slot: ApproverSlot) => void;
}) {
  return (
    <div className="flex flex-col gap-3">
      <div>
        <p className="font-medium">{label}</p>
        <p className="text-sm text-muted">{hint}</p>
      </div>
      <Field label="Approver">
        <SelectInput value={slot.approverId} onChange={(event) => onChange({ ...slot, approverId: event.target.value })}>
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
