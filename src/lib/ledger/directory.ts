import { normalizeChurchId } from "./church-id.ts";
import type { JoinRequest, Role, Unit, UnitKind } from "./types";

/**
 * Lookup and join requests for church IDs.
 * The on-device books use localDirectory. When Supabase is configured, lookup
 * and search go through lookup_church and search_churches, and join requests
 * are rows in join_requests. The screens keep calling the same steps.
 */
export type DirectoryUnit = {
  code: string;
  unitId: string;
  name: string;
  city: string;
  kind: UnitKind;
};

export type JoinDecision =
  | { status: "approved"; role: Role; fundId: string | null }
  | { status: "declined" };

export interface ChurchDirectory {
  lookupById(code: string): DirectoryUnit | null;
  searchByNameCity(name: string, city: string): DirectoryUnit[];
  createJoinRequest(input: { code: string; name: string; email: string }): JoinRequest | null;
  listJoinRequests(viewerUnitId: string): JoinRequest[];
  decideJoinRequest(id: string, decision: JoinDecision): JoinRequest | null;
}

function norm(value: string): string {
  return value.trim().toLowerCase().replace(/\s+/g, " ");
}

function asRecord(unit: Unit): DirectoryUnit | null {
  if (!unit.code) return null;
  return { code: unit.code, unitId: unit.id, name: unit.name, city: unit.city ?? "", kind: unit.kind };
}

function subtreeIds(units: Unit[], rootId: string): Set<string> {
  const children = new Map<string, string[]>();
  for (const unit of units) {
    if (!unit.parentId) continue;
    const list = children.get(unit.parentId) ?? [];
    list.push(unit.id);
    children.set(unit.parentId, list);
  }
  const ids = new Set<string>();
  const stack = [rootId];
  while (stack.length > 0) {
    const id = stack.pop();
    if (!id || ids.has(id)) continue;
    ids.add(id);
    for (const child of children.get(id) ?? []) stack.push(child);
  }
  return ids;
}

/** Browser directory. Pass the current units and requests; writes come back on the request objects. */
export function localDirectory(units: Unit[], requests: JoinRequest[]): ChurchDirectory {
  return {
    lookupById(code) {
      const key = normalizeChurchId(code);
      if (!key) return null;
      const unit = units.find((item) => item.code && normalizeChurchId(item.code) === key);
      return unit ? asRecord(unit) : null;
    },
    searchByNameCity(name, city) {
      const wantedName = norm(name);
      const wantedCity = norm(city);
      if (!wantedName || !wantedCity) return [];
      return units.flatMap((unit) => {
        const record = asRecord(unit);
        if (!record) return [];
        const unitName = norm(unit.name);
        const unitCity = norm(unit.city ?? "");
        if (unitCity !== wantedCity) return [];
        if (unitName.includes(wantedName) || wantedName.includes(unitName)) return [record];
        return [];
      });
    },
    createJoinRequest(input) {
      const found = this.lookupById(input.code);
      const name = input.name.trim();
      const email = input.email.trim();
      if (!found || !name || !email) return null;
      const request: JoinRequest = {
        id: `req-${found.unitId}-${email.toLowerCase()}`,
        code: found.code,
        unitId: found.unitId,
        name,
        email,
        status: "pending",
        role: null,
        fundId: null,
        personId: null,
        createdAt: new Date().toISOString(),
      };
      requests.push(request);
      return request;
    },
    listJoinRequests(viewerUnitId) {
      const ids = subtreeIds(units, viewerUnitId);
      return requests.filter((request) => request.status === "pending" && ids.has(request.unitId));
    },
    decideJoinRequest(id, decision) {
      const request = requests.find((item) => item.id === id);
      if (!request || request.status !== "pending") return null;
      request.status = decision.status;
      if (decision.status === "approved") {
        request.role = decision.role;
        request.fundId = decision.fundId;
      }
      request.decidedAt = new Date().toISOString();
      return request;
    },
  };
}

export function resolveInvite(
  code: string,
  token: string,
  units: Unit[],
  people: { id: string; unitId: string; inviteToken?: string }[],
): boolean {
  const key = normalizeChurchId(code);
  const unit = units.find((item) => item.code && normalizeChurchId(item.code) === key);
  if (!unit) return false;
  return people.some(
    (person) => person.unitId === unit.id && (person.id === token || person.inviteToken === token),
  );
}
