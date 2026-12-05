import { S as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { l as ArrowLeft } from "../_libs/lucide-react.mjs";
import { s as __exportAll } from "./router-BbaB7m0D.mjs";
import { t as createClient } from "../_libs/supabase__supabase-js.mjs";
import { n as create, t as persist } from "../_libs/zustand.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/ui-DWmQ4zWf.js
var import_jsx_runtime = require_jsx_runtime();
function unitToRow(unit) {
	return {
		id: unit.id,
		name: unit.name,
		kind: unit.kind,
		parent_id: unit.parentId,
		code: unit.code ?? null,
		city: unit.city ?? "",
		cra_number: unit.craNumber ?? null
	};
}
function unitFromRow(row) {
	const unit = {
		id: String(row.id),
		name: String(row.name),
		kind: row.kind,
		parentId: row.parent_id ?? null
	};
	if (row.code) unit.code = String(row.code);
	if (row.city) unit.city = String(row.city);
	if (row.cra_number) unit.craNumber = String(row.cra_number);
	return unit;
}
function personToRow(person) {
	return {
		id: person.id,
		auth_user_id: person.authUserId ?? null,
		name: person.name,
		email: person.email ?? null,
		role: person.role,
		bands: person.bands,
		unit_id: person.unitId,
		invited_by_id: person.invitedById ?? null,
		invite_accepted: person.inviteAccepted ?? null
	};
}
function personFromRow(row) {
	return {
		id: String(row.id),
		authUserId: row.auth_user_id ?? void 0,
		name: String(row.name),
		email: row.email ?? void 0,
		role: row.role,
		bands: row.bands ?? [],
		unitId: String(row.unit_id),
		invitedById: row.invited_by_id ?? void 0,
		inviteAccepted: row.invite_accepted == null ? void 0 : Boolean(row.invite_accepted)
	};
}
function fundToRow(program) {
	return {
		id: program.id,
		name: program.name,
		band: program.band,
		budget: program.budget,
		purpose: program.purpose,
		unit_id: program.unitId,
		closed: program.closed,
		coordinator_id: program.coordinatorId,
		creator_id: program.creatorId,
		member_ids: program.memberIds,
		closes_on: program.closesOn ?? null,
		primary_approver_id: program.primary.approverId,
		primary_backup_id: program.primary.backupId,
		extra_levels: program.extraLevels
	};
}
function fundFromRow(row) {
	return {
		id: String(row.id),
		name: String(row.name),
		band: String(row.band ?? "General"),
		budget: Number(row.budget ?? 0),
		purpose: String(row.purpose ?? ""),
		unitId: String(row.unit_id),
		closed: Boolean(row.closed),
		coordinatorId: row.coordinator_id ?? null,
		creatorId: row.creator_id ?? null,
		memberIds: row.member_ids ?? [],
		...row.closes_on ? { closesOn: String(row.closes_on) } : {},
		primary: {
			approverId: String(row.primary_approver_id ?? ""),
			backupId: String(row.primary_backup_id ?? "")
		},
		extraLevels: row.extra_levels ?? []
	};
}
function entryToRow(entry) {
	return {
		id: entry.id,
		kind: entry.kind,
		amount: entry.amount,
		program_id: entry.programId,
		category: entry.category,
		note: entry.note,
		entry_date: entry.date,
		status: entry.status,
		person_id: entry.personId,
		review_note: entry.reviewNote,
		external_name: entry.externalName,
		tax_deductible: entry.taxDeductible,
		receipt_name: entry.receiptName,
		receipt_path: entry.receiptDataUrl.startsWith("data:") ? "" : entry.receiptDataUrl,
		step_index: entry.stepIndex,
		timeline: entry.timeline,
		paid_note: entry.paidNote,
		unit_id: entry.unitId ?? null,
		opening_balance: Boolean(entry.openingBalance),
		escalated_to_id: entry.escalatedToId ?? null,
		needs_second_approver: Boolean(entry.needsSecondApprover)
	};
}
function entryFromRow(row) {
	return {
		id: String(row.id),
		kind: row.kind,
		amount: Number(row.amount),
		programId: row.program_id ?? null,
		category: String(row.category ?? ""),
		note: String(row.note ?? ""),
		date: String(row.entry_date),
		status: row.status,
		personId: String(row.person_id),
		reviewNote: String(row.review_note ?? ""),
		externalName: String(row.external_name ?? ""),
		taxDeductible: Boolean(row.tax_deductible),
		receiptName: String(row.receipt_name ?? ""),
		receiptDataUrl: String(row.receipt_path ?? ""),
		stepIndex: Number(row.step_index ?? 0),
		timeline: row.timeline ?? [],
		paidNote: row.paid_note ?? null,
		unitId: row.unit_id ?? void 0,
		openingBalance: Boolean(row.opening_balance) || void 0,
		escalatedToId: row.escalated_to_id ?? void 0,
		needsSecondApprover: Boolean(row.needs_second_approver) || void 0
	};
}
function eventToRow(event) {
	return {
		id: event.id,
		title: event.title,
		event_date: event.date,
		event_time: event.time,
		place: event.place,
		blurb: event.blurb,
		unit_id: event.unitId
	};
}
function eventFromRow(row) {
	return {
		id: String(row.id),
		title: String(row.title),
		date: String(row.event_date),
		time: String(row.event_time ?? ""),
		place: String(row.place ?? ""),
		blurb: String(row.blurb ?? ""),
		unitId: String(row.unit_id)
	};
}
function registrationToRow(row) {
	return {
		id: row.id,
		event_id: row.eventId,
		person_id: row.personId,
		headcount: row.headcount,
		note: row.note,
		at: row.at
	};
}
function registrationFromRow(row) {
	return {
		id: String(row.id),
		eventId: String(row.event_id),
		personId: String(row.person_id),
		headcount: Number(row.headcount ?? 1),
		note: String(row.note ?? ""),
		at: String(row.at)
	};
}
function joinToRow(request) {
	return {
		id: request.id,
		code: request.code,
		unit_id: request.unitId,
		name: request.name,
		email: request.email,
		status: request.status,
		role: request.role,
		fund_id: request.fundId,
		person_id: request.personId,
		created_at: request.createdAt,
		decided_at: request.decidedAt ?? null
	};
}
function joinFromRow(row) {
	return {
		id: String(row.id),
		code: String(row.code),
		unitId: String(row.unit_id),
		name: String(row.name),
		email: String(row.email),
		status: row.status,
		role: row.role ?? null,
		fundId: row.fund_id ?? null,
		personId: row.person_id ?? null,
		createdAt: String(row.created_at),
		decidedAt: row.decided_at ?? void 0
	};
}
/** Attach the signed-in account to the person row that uses the same email. */
function stampSession(people, session) {
	if (!session) return people;
	const email = session.email.toLowerCase();
	return people.map((person) => {
		if (person.authUserId === session.userId) return person;
		if (person.email?.toLowerCase() === email && !person.authUserId) return {
			...person,
			authUserId: session.userId
		};
		return person;
	});
}
function envValue(name) {
	return {
		"BASE_URL": "/",
		"DEV": false,
		"MODE": "production",
		"PROD": true,
		"SSR": true,
		"TSS_DEV_SERVER": "false",
		"TSS_DEV_SSR_STYLES_BASEPATH": "/",
		"TSS_DEV_SSR_STYLES_ENABLED": "true",
		"TSS_DISABLE_CSRF_MIDDLEWARE_WARNING": "false",
		"TSS_INLINE_CSS_ENABLED": "false",
		"TSS_ROUTER_BASEPATH": "",
		"TSS_SERVER_FN_BASE": "/_serverFn/",
		"VITE_AUTH_ENABLED": "false"
	}[name]?.trim() ?? "";
}
/** Null when the demo is still the on-device books. */
function supabaseConfig() {
	const url = envValue("VITE_SUPABASE_URL");
	const anonKey = envValue("VITE_SUPABASE_ANON_KEY");
	if (!url || !anonKey) return null;
	return {
		url,
		anonKey
	};
}
function supabaseConfigured() {
	return supabaseConfig() !== null;
}
var client = null;
function supabase() {
	const config = supabaseConfig();
	if (!config) return null;
	if (!client) client = createClient(config.url, config.anonKey);
	return client;
}
var remote_api_exports = /* @__PURE__ */ __exportAll({
	insertJoinRequest: () => insertJoinRequest,
	lookupChurch: () => lookupChurch,
	pullLedger: () => pullLedger,
	pushLedger: () => pushLedger,
	remoteSession: () => remoteSession,
	searchChurches: () => searchChurches,
	signInWithPassword: () => signInWithPassword,
	signOutRemote: () => signOutRemote,
	signUpWithPassword: () => signUpWithPassword
});
function asUnit(row) {
	return {
		unitId: row.id,
		name: row.name,
		kind: row.kind,
		code: row.code,
		city: row.city ?? ""
	};
}
async function remoteSession() {
	const db = supabase();
	if (!db) return null;
	const { data } = await db.auth.getSession();
	const user = data.session?.user;
	if (!user?.email) return null;
	return {
		userId: user.id,
		email: user.email
	};
}
async function signUpWithPassword(name, email, password) {
	const db = supabase();
	if (!db) return "Supabase is not configured.";
	const { error } = await db.auth.signUp({
		email: email.trim(),
		password,
		options: { data: { name: name.trim() } }
	});
	if (error) return error.message;
	if (!await remoteSession()) return "Check your email to confirm the account, or turn off email confirmation for this demo.";
	return null;
}
async function signInWithPassword(email, password) {
	const db = supabase();
	if (!db) return "Supabase is not configured.";
	const { error } = await db.auth.signInWithPassword({
		email: email.trim(),
		password
	});
	return error ? error.message : null;
}
async function signOutRemote() {
	await supabase()?.auth.signOut();
}
async function lookupChurch(code) {
	if (!supabaseConfigured()) return null;
	const db = supabase();
	if (!db) return null;
	const { data, error } = await db.rpc("lookup_church", { church_code: code });
	if (error || !Array.isArray(data) || data.length === 0) return null;
	return asUnit(data[0]);
}
async function searchChurches(name, city) {
	const db = supabase();
	if (!db) return [];
	const { data, error } = await db.rpc("search_churches", {
		church_name: name,
		church_city: city
	});
	if (error || !Array.isArray(data)) return [];
	return data.map((row) => asUnit(row));
}
async function pullLedger() {
	const db = supabase();
	if (!db) return null;
	const [units, people, funds, entries, events, registrations, requests] = await Promise.all([
		db.from("units").select("*"),
		db.from("people").select("*"),
		db.from("funds").select("*"),
		db.from("entries").select("*"),
		db.from("parish_events").select("*"),
		db.from("registrations").select("*"),
		db.from("join_requests").select("*")
	]);
	const failed = [
		units,
		people,
		funds,
		entries,
		events,
		registrations,
		requests
	].find((result) => result.error);
	if (failed?.error) throw new Error(failed.error.message);
	return {
		units: (units.data ?? []).map((row) => unitFromRow(row)),
		people: (people.data ?? []).map((row) => personFromRow(row)),
		programs: (funds.data ?? []).map((row) => fundFromRow(row)),
		entries: (entries.data ?? []).map((row) => entryFromRow(row)),
		events: (events.data ?? []).map((row) => eventFromRow(row)),
		registrations: (registrations.data ?? []).map((row) => registrationFromRow(row)),
		joinRequests: (requests.data ?? []).map((row) => joinFromRow(row))
	};
}
async function uploadReceipt(entryId, dataUrl, name) {
	const db = supabase();
	if (!db || !dataUrl.startsWith("data:")) return null;
	const match = /^data:([^;]+);base64,(.*)$/.exec(dataUrl);
	if (!match) return null;
	const bytes = Uint8Array.from(atob(match[2] ?? ""), (char) => char.charCodeAt(0));
	const path = `${entryId}/${name || "receipt"}`;
	const { error } = await db.storage.from("receipts").upload(path, bytes, {
		contentType: match[1],
		upsert: true
	});
	if (error) return null;
	return path;
}
async function pushLedger(slice, session) {
	const db = supabase();
	if (!db) return;
	const people = stampSession(slice.people, session);
	const entries = [];
	for (const entry of slice.entries) {
		let next = entry;
		if (entry.receiptDataUrl.startsWith("data:")) {
			const path = await uploadReceipt(entry.id, entry.receiptDataUrl, entry.receiptName || "receipt");
			if (path) next = {
				...entry,
				receiptDataUrl: path
			};
		}
		entries.push(next);
	}
	const writes = [];
	if (slice.units.length) writes.push(db.from("units").upsert(slice.units.map(unitToRow)));
	if (people.length) writes.push(db.from("people").upsert(people.map(personToRow)));
	if (slice.programs.length) writes.push(db.from("funds").upsert(slice.programs.map(fundToRow)));
	if (entries.length) writes.push(db.from("entries").upsert(entries.map(entryToRow)));
	if (slice.events.length) writes.push(db.from("parish_events").upsert(slice.events.map(eventToRow)));
	if (slice.registrations.length) writes.push(db.from("registrations").upsert(slice.registrations.map(registrationToRow)));
	if (slice.joinRequests.length) writes.push(db.from("join_requests").upsert(slice.joinRequests.map(joinToRow)));
	const error = (await Promise.all(writes)).find((result) => result.error)?.error;
	if (error) throw new Error(error.message);
}
async function insertJoinRequest(request) {
	const db = supabase();
	if (!db) return "Supabase is not configured.";
	const { error } = await db.from("join_requests").insert(joinToRow(request));
	return error ? error.message : null;
}
var ORG = "St. Brigid Parish";
var DEMO_TITLE = "Church family";
var DEMO_PLACE = "Canada";
var BANDS = [
	"Youth",
	"Outreach",
	"Facilities"
];
var EXPENSE_CATEGORIES = [
	"Venue",
	"Travel",
	"Supplies",
	"Food",
	"Printing",
	"Honorarium",
	"Other"
];
var INCOME_CATEGORIES = [
	"Offering",
	"Registration",
	"Donation",
	"Grant",
	"Other"
];
var ADMIN_ID = "amelia";
var TREASURER_ID = "thomas";
var ONTARIO_TREASURER_ID = "claire";
var CANADA_TREASURER_ID = "naomi";
var CHURCH_LEADER_ID = "ruth";
var UNIT_CANADA = "canada";
var UNIT_ONTARIO = "ontario";
var UNIT_TORONTO = "toronto";
var UNIT_LONDON = "london";
var UNIT_BRIGID = "brigid";
var UNIT_ANNE = "anne";
var UNIT_PAUL = "paul";
var ROLES = [
	"member",
	"fund_approver",
	"fund_coordinator",
	"church_leader",
	"treasurer",
	"admin"
];
function receiptSvg(title, amount) {
	const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="360"><rect width="640" height="360" fill="#f4f1ea"/><rect x="28" y="28" width="584" height="304" fill="none" stroke="#1e201b" stroke-width="3"/><text x="52" y="92" font-family="Georgia, serif" font-size="28" fill="#141510">${title}</text><text x="52" y="156" font-family="Georgia, serif" font-size="48" fill="#141510">${amount}</text><text x="52" y="214" font-family="sans-serif" font-size="18" fill="#6f6b62">Sample receipt</text><text x="52" y="252" font-family="sans-serif" font-size="16" fill="#6f6b62">Demo only. Not a real invoice.</text></svg>`;
	return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}
function seedUnits() {
	return [
		{
			id: UNIT_CANADA,
			name: "Canada",
			kind: "national",
			parentId: null,
			code: "CAN-2401",
			city: "Ottawa"
		},
		{
			id: UNIT_ONTARIO,
			name: "Ontario",
			kind: "province",
			parentId: UNIT_CANADA,
			code: "ONT-3512",
			city: "Toronto"
		},
		{
			id: UNIT_TORONTO,
			name: "Toronto",
			kind: "local",
			parentId: UNIT_ONTARIO,
			code: "TOR-6190",
			city: "Toronto"
		},
		{
			id: UNIT_LONDON,
			name: "London",
			kind: "local",
			parentId: UNIT_ONTARIO,
			code: "LON-7742",
			city: "London"
		},
		{
			id: UNIT_BRIGID,
			name: "St. Brigid",
			kind: "church",
			parentId: UNIT_TORONTO,
			code: "STB-4821",
			city: "Toronto"
		},
		{
			id: UNIT_ANNE,
			name: "St. Anne",
			kind: "church",
			parentId: UNIT_TORONTO,
			code: "STA-2638",
			city: "Toronto"
		},
		{
			id: UNIT_PAUL,
			name: "St. Paul",
			kind: "church",
			parentId: UNIT_LONDON,
			code: "STP-9054",
			city: "London"
		}
	];
}
function seedPeople() {
	const all = [...BANDS];
	return [
		{
			id: CANADA_TREASURER_ID,
			name: "Naomi Singh",
			role: "treasurer",
			bands: all,
			unitId: UNIT_CANADA
		},
		{
			id: ONTARIO_TREASURER_ID,
			name: "Claire Beaulieu",
			role: "treasurer",
			bands: all,
			unitId: UNIT_ONTARIO
		},
		{
			id: TREASURER_ID,
			name: "Thomas Reid",
			role: "treasurer",
			bands: all,
			unitId: UNIT_TORONTO
		},
		{
			id: "owen",
			name: "Owen Blake",
			role: "treasurer",
			bands: all,
			unitId: UNIT_LONDON
		},
		{
			id: ADMIN_ID,
			name: "Amelia Costa",
			role: "admin",
			bands: all,
			unitId: UNIT_BRIGID
		},
		{
			id: "daniel",
			name: "Daniel Mathew",
			role: "fund_approver",
			bands: ["Youth", "Facilities"],
			unitId: UNIT_BRIGID
		},
		{
			id: "priya",
			name: "Priya Nair",
			role: "fund_approver",
			bands: ["Youth", "Outreach"],
			unitId: UNIT_BRIGID
		},
		{
			id: "sara",
			name: "Sara Joseph",
			role: "fund_approver",
			bands: ["Outreach", "Facilities"],
			unitId: UNIT_BRIGID
		},
		{
			id: "helen",
			name: "Helen Okonkwo",
			role: "fund_approver",
			bands: ["Facilities", "Outreach"],
			unitId: UNIT_BRIGID
		},
		{
			id: "jonah",
			name: "Jonah Lee",
			role: "member",
			bands: ["Youth"],
			unitId: UNIT_BRIGID
		},
		{
			id: "grace",
			name: "Grace Fernandes",
			role: "member",
			bands: ["Outreach", "Facilities"],
			unitId: UNIT_BRIGID
		},
		{
			id: CHURCH_LEADER_ID,
			name: "Ruth Abebe",
			role: "church_leader",
			bands: [],
			unitId: UNIT_ANNE
		},
		{
			id: "leah",
			name: "Leah Thomas",
			role: "fund_approver",
			bands: ["Youth", "Outreach"],
			unitId: UNIT_ANNE
		},
		{
			id: "sam",
			name: "Sam Patel",
			role: "fund_approver",
			bands: ["Outreach", "Facilities"],
			unitId: UNIT_ANNE
		},
		{
			id: "imani",
			name: "Imani Brooks",
			role: "fund_coordinator",
			bands: ["Youth"],
			unitId: UNIT_ANNE
		},
		{
			id: "noah",
			name: "Noah Kim",
			role: "member",
			bands: ["Outreach"],
			unitId: UNIT_ANNE
		},
		{
			id: "nora",
			name: "Nora Ellis",
			role: "church_leader",
			bands: [],
			unitId: UNIT_PAUL
		},
		{
			id: "maya",
			name: "Maya Singh",
			role: "fund_approver",
			bands: ["Outreach"],
			unitId: UNIT_PAUL
		},
		{
			id: "chris",
			name: "Chris Doyle",
			role: "fund_approver",
			bands: ["Facilities"],
			unitId: UNIT_PAUL
		},
		{
			id: "ada",
			name: "Ada Mensah",
			role: "member",
			bands: ["Outreach", "Facilities"],
			unitId: UNIT_PAUL
		}
	];
}
function fund(partial) {
	return {
		purpose: "",
		closed: false,
		coordinatorId: null,
		creatorId: null,
		memberIds: [],
		...partial
	};
}
function seedPrograms() {
	return [
		fund({
			id: "youth",
			name: "Youth Ministry",
			band: "Youth",
			budget: 8e5,
			purpose: "Youth nights, retreats, and the Saturday van.",
			unitId: UNIT_BRIGID,
			memberIds: ["jonah"],
			primary: {
				approverId: "daniel",
				backupId: "priya"
			},
			extraLevels: []
		}),
		fund({
			id: "outreach",
			name: "Parish Outreach",
			band: "Outreach",
			budget: 45e4,
			purpose: "Welcome table, neighbourhood flyers, and the food drive.",
			unitId: UNIT_BRIGID,
			memberIds: ["grace"],
			primary: {
				approverId: "sara",
				backupId: "helen"
			},
			extraLevels: [{
				approverId: "priya",
				backupId: "daniel"
			}]
		}),
		fund({
			id: "facilities",
			name: "Building Care",
			band: "Facilities",
			budget: 12e5,
			purpose: "Hall, rectory, and ordinary building upkeep.",
			unitId: UNIT_BRIGID,
			memberIds: ["grace"],
			primary: {
				approverId: "helen",
				backupId: "daniel"
			},
			extraLevels: [{
				approverId: "sara",
				backupId: "priya"
			}, {
				approverId: "priya",
				backupId: "sara"
			}]
		}),
		fund({
			id: "anne-choir",
			name: "Choir and music",
			band: "Youth",
			budget: 18e4,
			purpose: "Sheet music, guest musicians, and piano tuning.",
			unitId: UNIT_ANNE,
			coordinatorId: "imani",
			creatorId: CHURCH_LEADER_ID,
			primary: {
				approverId: "leah",
				backupId: "sam"
			},
			extraLevels: []
		}),
		fund({
			id: "anne-meals",
			name: "Community meals",
			band: "Outreach",
			budget: 24e4,
			purpose: "Thursday supper for neighbours.",
			unitId: UNIT_ANNE,
			creatorId: CHURCH_LEADER_ID,
			memberIds: ["noah"],
			primary: {
				approverId: "sam",
				backupId: "leah"
			},
			extraLevels: []
		}),
		fund({
			id: "paul-food",
			name: "Food bank",
			band: "Outreach",
			budget: 3e5,
			purpose: "Groceries for the Friday pantry.",
			unitId: UNIT_PAUL,
			memberIds: ["ada"],
			primary: {
				approverId: "maya",
				backupId: "chris"
			},
			extraLevels: []
		}),
		fund({
			id: "paul-hall",
			name: "Hall upkeep",
			band: "Facilities",
			budget: 5e5,
			purpose: "Heat, small repairs, and hall supplies.",
			unitId: UNIT_PAUL,
			memberIds: ["ada"],
			primary: {
				approverId: "chris",
				backupId: "maya"
			},
			extraLevels: [{
				approverId: "maya",
				backupId: "chris"
			}]
		})
	];
}
function stamp(id, at, actorId, action, comment, step) {
	return {
		id,
		at,
		actorId,
		action,
		comment,
		step
	};
}
var emptyClaim = {
	kind: "expense",
	externalName: "",
	taxDeductible: false,
	reviewNote: "",
	paidNote: null
};
function seedEntries() {
	return [
		{
			id: "gift-fall",
			kind: "income",
			amount: 42e4,
			programId: null,
			category: "Offering",
			note: "November general offering",
			date: "2026-11-16",
			status: "posted",
			personId: TREASURER_ID,
			reviewNote: "",
			externalName: "",
			taxDeductible: false,
			receiptName: "",
			receiptDataUrl: "",
			stepIndex: 0,
			timeline: [],
			paidNote: null,
			unitId: UNIT_BRIGID
		},
		{
			id: "gift-potluck",
			kind: "income",
			amount: 36e3,
			programId: "outreach",
			category: "Donation",
			note: "Potluck freewill gifts",
			date: "2026-11-23",
			status: "posted",
			personId: "link",
			reviewNote: "",
			externalName: "The Okeke family",
			taxDeductible: true,
			receiptName: "",
			receiptDataUrl: "",
			stepIndex: 0,
			timeline: [],
			paidNote: null
		},
		{
			id: "claim-bus",
			...emptyClaim,
			amount: 24860,
			programId: "youth",
			category: "Travel",
			note: "Van rental for the youth night",
			date: "2026-12-01",
			status: "pending",
			personId: "jonah",
			receiptName: "van-rental.svg",
			receiptDataUrl: receiptSvg("Van rental", "$248.60"),
			stepIndex: 0,
			timeline: [stamp("tl-bus-1", "2026-12-01T14:10:00.000Z", "jonah", "submitted", "Saturday night drop-off.", "Submitted")]
		},
		{
			id: "claim-snacks",
			...emptyClaim,
			amount: 8640,
			programId: "outreach",
			category: "Food",
			note: "Welcome table groceries",
			date: "2026-12-02",
			status: "pending",
			personId: "grace",
			receiptName: "metro-receipt.jpg",
			receiptDataUrl: "",
			stepIndex: 2,
			timeline: [
				stamp("tl-snacks-1", "2026-12-02T13:05:00.000Z", "grace", "submitted", "Coffee, fruit, and cups.", "Submitted"),
				stamp("tl-snacks-2", "2026-12-02T18:40:00.000Z", "sara", "approved", "Matches the outreach plan.", "Fund approver"),
				stamp("tl-snacks-3", "2026-12-03T15:12:00.000Z", "priya", "approved", "Second look is fine.", "Second approver")
			]
		},
		{
			id: "claim-daniel",
			...emptyClaim,
			amount: 4215,
			programId: "youth",
			category: "Supplies",
			note: "Name tags and markers",
			date: "2026-12-03",
			status: "pending",
			personId: "daniel",
			receiptName: "staples.jpg",
			receiptDataUrl: "",
			stepIndex: 0,
			timeline: [stamp("tl-daniel-1", "2026-12-03T16:20:00.000Z", "daniel", "submitted", "Priya has the backup approval. I cannot sign my own.", "Submitted")]
		},
		{
			id: "claim-flyers",
			...emptyClaim,
			amount: 4600,
			programId: "outreach",
			category: "Printing",
			note: "Neighbourhood flyers",
			date: "2026-12-02",
			status: "changes",
			personId: "sara",
			reviewNote: "Add the print shop name so the receipt can be matched.",
			receiptName: "",
			receiptDataUrl: "",
			stepIndex: 0,
			timeline: [stamp("tl-flyers-1", "2026-12-02T11:00:00.000Z", "sara", "submitted", "200 copies for the food drive.", "Submitted"), stamp("tl-flyers-2", "2026-12-02T19:05:00.000Z", "helen", "returned", "Add the print shop name so the receipt can be matched.", "Fund approver")]
		},
		{
			id: "claim-honor",
			...emptyClaim,
			amount: 15e3,
			programId: "facilities",
			category: "Honorarium",
			note: "Guest speaker thank-you",
			date: "2026-12-01",
			status: "rejected",
			personId: "grace",
			reviewNote: "Needs a parish council minute before it can be a building-care expense.",
			receiptName: "",
			receiptDataUrl: "",
			stepIndex: 0,
			timeline: [stamp("tl-honor-1", "2026-12-01T17:30:00.000Z", "grace", "submitted", "Sunday guest.", "Submitted"), stamp("tl-honor-2", "2026-12-01T21:10:00.000Z", "helen", "rejected", "Needs a parish council minute before it can be a building-care expense.", "Fund approver")]
		},
		{
			id: "claim-venue",
			...emptyClaim,
			amount: 22e3,
			programId: "youth",
			category: "Venue",
			note: "Hall kitchen deposit",
			date: "2026-12-02",
			status: "approved",
			personId: "jonah",
			receiptName: "hall-deposit.svg",
			receiptDataUrl: receiptSvg("Hall kitchen deposit", "$220.00"),
			stepIndex: 1,
			timeline: [
				stamp("tl-venue-1", "2026-12-02T09:15:00.000Z", "jonah", "submitted", "Deposit for the winter retreat kitchen.", "Submitted"),
				stamp("tl-venue-2", "2026-12-02T12:40:00.000Z", "daniel", "approved", "Receipt matches the hall invoice.", "Fund approver"),
				stamp("tl-venue-3", "2026-12-03T10:05:00.000Z", TREASURER_ID, "approved", "Approved. Pay outside the app.", "Treasurer")
			]
		},
		{
			id: "claim-paint",
			...emptyClaim,
			amount: 9650,
			programId: "facilities",
			category: "Supplies",
			note: "Touch-up paint for the hall",
			date: "2026-12-03",
			status: "approved",
			personId: "helen",
			receiptName: "paint-store.jpg",
			receiptDataUrl: "",
			stepIndex: 3,
			paidNote: {
				date: "2026-12-04",
				method: "Parish cheque 2144, outside the app",
				byId: TREASURER_ID,
				at: "2026-12-04T15:00:00.000Z"
			},
			timeline: [
				stamp("tl-paint-1", "2026-12-03T11:20:00.000Z", "helen", "submitted", "One gallon, hall cream.", "Submitted"),
				stamp("tl-paint-2", "2026-12-03T14:00:00.000Z", "daniel", "approved", "Backup sign-off. Helen cannot sign her own.", "Fund approver"),
				stamp("tl-paint-3", "2026-12-03T18:10:00.000Z", "sara", "approved", "Fine.", "Second approver"),
				stamp("tl-paint-4", "2026-12-04T13:30:00.000Z", "priya", "approved", "Third look done.", "Third approver"),
				stamp("tl-paint-5", "2026-12-04T14:45:00.000Z", TREASURER_ID, "approved", "Approved. Pay outside the app.", "Treasurer"),
				stamp("tl-paint-6", "2026-12-04T15:00:00.000Z", TREASURER_ID, "marked_paid", "Parish cheque 2144, outside the app", "Marked as paid")
			]
		},
		{
			id: "claim-kettle",
			...emptyClaim,
			amount: 3520,
			programId: "facilities",
			category: "Supplies",
			note: "Rectory kettle replacement",
			date: "2026-12-04",
			status: "pending",
			personId: TREASURER_ID,
			receiptName: "kettle.jpg",
			receiptDataUrl: "",
			stepIndex: 3,
			timeline: [
				stamp("tl-kettle-1", "2026-12-04T12:10:00.000Z", TREASURER_ID, "submitted", "The old one failed on Sunday.", "Submitted"),
				stamp("tl-kettle-2", "2026-12-04T13:00:00.000Z", "helen", "approved", "Needed.", "Fund approver"),
				stamp("tl-kettle-3", "2026-12-04T13:40:00.000Z", "sara", "approved", "Agreed.", "Second approver"),
				stamp("tl-kettle-4", "2026-12-04T14:20:00.000Z", "priya", "approved", "Passed to the treasurer.", "Third approver")
			]
		},
		{
			id: "claim-books",
			...emptyClaim,
			amount: 2800,
			programId: "youth",
			category: "Supplies",
			note: "Advent journals",
			date: "2026-11-18",
			status: "pending",
			personId: "jonah",
			receiptName: "",
			receiptDataUrl: "",
			stepIndex: 0,
			timeline: [stamp("tl-books-1", "2026-11-18T20:00:00.000Z", "jonah", "submitted", "Still open from November.", "Submitted")]
		},
		{
			id: "gift-anne",
			kind: "income",
			amount: 12500,
			programId: "anne-meals",
			category: "Donation",
			note: "Thursday supper gift",
			date: "2026-12-03",
			status: "posted",
			personId: CHURCH_LEADER_ID,
			reviewNote: "",
			externalName: "",
			taxDeductible: false,
			receiptName: "",
			receiptDataUrl: "",
			stepIndex: 0,
			timeline: [],
			paidNote: null
		},
		{
			id: "claim-scores",
			...emptyClaim,
			amount: 6400,
			programId: "anne-choir",
			category: "Supplies",
			note: "Advent anthem copies",
			date: "2026-12-03",
			status: "pending",
			personId: "noah",
			receiptName: "",
			receiptDataUrl: "",
			stepIndex: 0,
			timeline: [stamp("tl-scores-1", "2026-12-03T19:00:00.000Z", "noah", "submitted", "Choir copies for Sunday.", "Submitted")]
		},
		{
			id: "claim-pantry",
			...emptyClaim,
			amount: 18200,
			programId: "paul-food",
			category: "Food",
			note: "Friday pantry restock",
			date: "2026-12-02",
			status: "approved",
			personId: "ada",
			receiptName: "",
			receiptDataUrl: "",
			stepIndex: 1,
			timeline: [
				stamp("tl-pantry-1", "2026-12-02T15:00:00.000Z", "ada", "submitted", "Rice, oil, and tins.", "Submitted"),
				stamp("tl-pantry-2", "2026-12-02T18:00:00.000Z", "maya", "approved", "Matches the pantry list.", "Fund approver"),
				stamp("tl-pantry-3", "2026-12-03T11:00:00.000Z", "owen", "approved", "Approved. Pay outside the app.", "Treasurer")
			]
		},
		{
			id: "claim-heat",
			...emptyClaim,
			amount: 42e3,
			programId: "paul-hall",
			category: "Other",
			note: "Hall gas bill",
			date: "2026-12-04",
			status: "pending",
			personId: "ada",
			receiptName: "",
			receiptDataUrl: "",
			stepIndex: 2,
			timeline: [
				stamp("tl-heat-1", "2026-12-04T09:00:00.000Z", "ada", "submitted", "December bill.", "Submitted"),
				stamp("tl-heat-2", "2026-12-04T10:30:00.000Z", "chris", "approved", "Hall account.", "Fund approver"),
				stamp("tl-heat-3", "2026-12-04T12:00:00.000Z", "maya", "approved", "Second look done.", "Second approver")
			]
		}
	];
}
function seedEvents() {
	return [{
		id: "potluck",
		title: "Advent parish potluck",
		date: "2026-12-14",
		time: "12:30",
		place: "Parish hall",
		blurb: "Bring a dish to share. Families sign up with a headcount so the hall can set tables.",
		unitId: UNIT_BRIGID
	}, {
		id: "retreat",
		title: "Youth winter retreat",
		date: "2027-01-17",
		time: "09:00",
		place: "Queen of Apostles centre",
		blurb: "One night away for the youth group. Register yourself and say if a parent is coming along.",
		unitId: UNIT_BRIGID
	}];
}
function seedRegistrations() {
	return [
		{
			id: "reg-jonah",
			eventId: "potluck",
			personId: "jonah",
			headcount: 4,
			note: "Bringing rice and a salad.",
			at: "2026-12-01T18:00:00.000Z"
		},
		{
			id: "reg-grace",
			eventId: "potluck",
			personId: "grace",
			headcount: 2,
			note: "",
			at: "2026-12-02T12:00:00.000Z"
		},
		{
			id: "reg-daniel",
			eventId: "retreat",
			personId: "daniel",
			headcount: 1,
			note: "Driving the van.",
			at: "2026-11-28T16:00:00.000Z"
		}
	];
}
var formatters = /* @__PURE__ */ new Map();
var currencyCode = "CAD";
function setMoneyCurrency(code) {
	currencyCode = code || "CAD";
}
function money(cents) {
	let formatter = formatters.get(currencyCode);
	if (!formatter) {
		formatter = new Intl.NumberFormat("en-CA", {
			style: "currency",
			currency: currencyCode
		});
		formatters.set(currencyCode, formatter);
	}
	return formatter.format(cents / 100);
}
function signedMoney(kind, cents) {
	const body = money(cents);
	return kind === "income" ? `+${body}` : `−${body}`;
}
function uid() {
	return Math.random().toString(36).slice(2, 10);
}
function todayISO() {
	const d = /* @__PURE__ */ new Date();
	const m = String(d.getMonth() + 1).padStart(2, "0");
	const day = String(d.getDate()).padStart(2, "0");
	return `${d.getFullYear()}-${m}-${day}`;
}
function prettyDate(iso, withYear = false) {
	const [y, m, d] = iso.split("-").map(Number);
	if (!y || !m || !d) return iso;
	return new Date(y, m - 1, d).toLocaleDateString("en-CA", {
		month: "short",
		day: "numeric",
		year: withYear ? "numeric" : void 0
	});
}
/** Timeline stamps in America/Toronto, civil dates as en-CA. */
function prettyWhen(iso) {
	if (!iso.includes("T")) return prettyDate(iso, true);
	const date = new Date(iso);
	if (Number.isNaN(date.getTime())) return iso;
	return date.toLocaleString("en-CA", {
		timeZone: "America/Toronto",
		month: "short",
		day: "numeric",
		hour: "numeric",
		minute: "2-digit"
	});
}
function pushDigit(cents, key) {
	if (key === "back") return Math.floor(cents / 10);
	const next = cents * 10 + Number(key);
	if (next > 99999999) return cents;
	return next;
}
/** Ids of `rootId` and every unit under it. Parents and siblings are absent. */
function subtreeIds$1(units, rootId) {
	const children = /* @__PURE__ */ new Map();
	for (const unit of units) {
		if (!unit.parentId) continue;
		const list = children.get(unit.parentId) ?? [];
		list.push(unit.id);
		children.set(unit.parentId, list);
	}
	const ids = /* @__PURE__ */ new Set();
	const stack = [rootId];
	while (stack.length > 0) {
		const id = stack.pop();
		if (!id || ids.has(id)) continue;
		ids.add(id);
		for (const child of children.get(id) ?? []) stack.push(child);
	}
	return ids;
}
function isInSubtree(units, rootId, unitId) {
	return subtreeIds$1(units, rootId).has(unitId);
}
function visibleUnits(person, units) {
	const ids = subtreeIds$1(units, person.unitId);
	return units.filter((unit) => ids.has(unit.id));
}
function churchesInScope(person, units) {
	return visibleUnits(person, units).filter((unit) => unit.kind === "church");
}
function unitDepth(units, id) {
	let depth = 0;
	let current = units.find((unit) => unit.id === id);
	const seen = /* @__PURE__ */ new Set();
	while (current?.parentId) {
		if (seen.has(current.id)) break;
		seen.add(current.id);
		depth += 1;
		current = units.find((unit) => unit.id === current?.parentId);
	}
	return depth;
}
function unitKindLabel(kind) {
	if (kind === "national") return "National";
	if (kind === "province") return "Province";
	if (kind === "local") return "City";
	return "Church";
}
function assigned(person, program) {
	if (person.id === program.primary.approverId || person.id === program.primary.backupId) return true;
	return program.extraLevels.some((level) => level.approverId === person.id || level.backupId === person.id);
}
/**
* Visibility lives here, not in the screen. A person sees their own level and
* the units under it. They never see a parent or a sibling branch.
* Members only see funds they have been added to.
*/
function canSeeProgram(person, program, units) {
	if (!isInSubtree(units, person.unitId, program.unitId)) return false;
	if (person.role === "treasurer" || person.role === "admin" || person.role === "church_leader") return true;
	if (program.coordinatorId === person.id || program.creatorId === person.id) return true;
	if (assigned(person, program)) return true;
	return program.memberIds.includes(person.id);
}
function canManageFund(person, program, units) {
	if (!isInSubtree(units, person.unitId, program.unitId)) return false;
	if (person.role === "church_leader") return program.unitId === person.unitId;
	return person.role === "treasurer" || person.role === "admin";
}
function canAddChurch(person) {
	return person.role === "treasurer" || person.role === "admin";
}
function canAddFund(person) {
	return person.role === "treasurer" || person.role === "admin" || person.role === "church_leader";
}
/** Treasurer step: this person sits at the fund's level or on a level above it. */
function treasurerCovers(person, program, units) {
	return person.role === "treasurer" && isInSubtree(units, person.unitId, program.unitId);
}
function visiblePrograms(person, programs, units) {
	return programs.filter((program) => canSeeProgram(person, program, units));
}
function canSeeEntry(person, entry, programs, units) {
	if (entry.programId) {
		const program = programs.find((item) => item.id === entry.programId);
		if (!program) return false;
		if (canSeeProgram(person, program, units)) return true;
		return entry.personId === person.id && isInSubtree(units, person.unitId, program.unitId);
	}
	const unitId = entry.unitId;
	if (!unitId || !isInSubtree(units, person.unitId, unitId)) return false;
	return person.role === "treasurer" || person.role === "admin" || entry.personId === person.id;
}
function visibleEntries(person, entries, programs, units) {
	return entries.filter((entry) => canSeeEntry(person, entry, programs, units));
}
function visiblePeople(person, people, units) {
	const ids = subtreeIds$1(units, person.unitId);
	if (person.role === "treasurer" || person.role === "admin" || person.role === "church_leader") return people.filter((item) => ids.has(item.unitId));
	return people.filter((item) => item.id === person.id);
}
function fundAcceptsClaims(program, today = todayISO()) {
	if (program.closed) return false;
	if (program.closesOn && program.closesOn < today) return false;
	return true;
}
/**
* Church funds default to the church leader, who already approves that church's
* spending. The treasurer stays the last sign-off. A fund held by a city,
* province, or country has no church leader, so the treasurer of that level is
* the named approver.
*/
function defaultApproverId(unitId, people, units) {
	const start = units.find((unit) => unit.id === unitId);
	if (start?.kind === "church") {
		const leader = people.find((person) => person.unitId === start.id && person.role === "church_leader");
		if (leader) return leader.id;
	}
	let current = start;
	const seen = /* @__PURE__ */ new Set();
	while (current && !seen.has(current.id)) {
		seen.add(current.id);
		const treasurer = people.find((person) => person.unitId === current.id && person.role === "treasurer");
		if (treasurer) return treasurer.id;
		current = units.find((unit) => unit.id === current?.parentId);
	}
	return people.find((person) => person.role === "treasurer")?.id ?? null;
}
function withDefaultApprover(program, people, units) {
	if (program.primary.approverId) return program;
	const approverId = defaultApproverId(program.unitId, people, units);
	if (!approverId) return program;
	const primary = {
		approverId,
		backupId: people.find((person) => person.id !== approverId && person.unitId === program.unitId && person.role !== "member" && person.role !== "fund_coordinator")?.id ?? ""
	};
	return {
		...program,
		primary
	};
}
function repairPrograms(programs, people, units) {
	return programs.map((program) => withDefaultApprover(program, people, units));
}
function assigneesFor(step, program, people, units) {
	if (step.kind === "treasurer") return people.filter((person) => treasurerCovers(person, program, units));
	const ids = [step.slot?.approverId, step.slot?.backupId].filter((id) => Boolean(id));
	return people.filter((person) => ids.includes(person.id));
}
function unitOf(person, units) {
	return units.find((unit) => unit.id === person.unitId);
}
/** Treasurer of the unit directly above this person. Does not skip a level. */
function treasurerOneLevelUp(person, people, units) {
	const parentId = unitOf(person, units)?.parentId;
	if (!parentId) return null;
	return people.find((item) => item.unitId === parentId && item.role === "treasurer" && item.id !== person.id) ?? null;
}
function peerApprover(person, people) {
	return people.find((item) => item.unitId === person.unitId && item.id !== person.id && (item.role === "treasurer" || item.role === "admin")) ?? null;
}
/**
* A person never approves their own claim. If they are the only signer at
* this step, the claim goes to the treasurer one level up. The top treasurer
* goes to another treasurer or admin in the same organization. Otherwise it
* waits, and nobody is approved automatically.
*/
function placeClaim(person, program, steps, people, units) {
	const index = normalizeStepIndex({
		personId: person.id,
		stepIndex: 0
	}, steps, program, people, units);
	const skippedOwn = steps.slice(0, index).some((step) => {
		const assignees = assigneesFor(step, program, people, units);
		return assignees.length > 0 && assignees.every((item) => item.id === person.id);
	});
	const others = assigneesFor(steps[index] ?? {
		kind: "treasurer",
		slot: null
	}, program, people, units).filter((item) => item.id !== person.id);
	if (!skippedOwn && others.length > 0) return {
		stepIndex: index,
		escalatedToId: null,
		needsSecondApprover: false,
		note: ""
	};
	const up = treasurerOneLevelUp(person, people, units);
	if (up) {
		const level = unitOf(up, units)?.name ?? "the level above";
		return {
			stepIndex: index,
			escalatedToId: up.id,
			needsSecondApprover: false,
			note: `Escalated to ${up.name} (${level}). ${person.name} cannot approve their own claim.`
		};
	}
	const peer = peerApprover(person, people);
	if (peer) return {
		stepIndex: index,
		escalatedToId: peer.id,
		needsSecondApprover: false,
		note: `Sent to ${peer.name}. ${person.name} cannot approve their own claim, and there is no level above.`
	};
	return {
		stepIndex: index,
		escalatedToId: null,
		needsSecondApprover: true,
		note: "Needs a second approver. Invite a treasurer or an admin. This claim is not approved."
	};
}
/** Move past a step where the claimant is the only person who could sign, if someone else can sign later. */
function normalizeStepIndex(entry, steps, program, people, units) {
	let index = Math.max(0, entry.stepIndex);
	while (index < steps.length - 1) {
		if (assigneesFor(steps[index], program, people, units).filter((person) => person.id !== entry.personId).length > 0) return index;
		if (!steps.slice(index + 1).some((step) => assigneesFor(step, program, people, units).some((person) => person.id !== entry.personId))) return index;
		index += 1;
	}
	return Math.min(index, Math.max(0, steps.length - 1));
}
/** Digits that are not easy to mix up with letters. */
var DIGITS = "23456789";
function codePrefix(name) {
	return (name.toUpperCase().replace(/[^A-Z]/g, "") + "XXX").slice(0, 3);
}
function normalizeChurchId(code) {
	return code.trim().toUpperCase().replace(/\s+/g, "");
}
/** A short public id such as STA-4821. The caller supplies the random source so tests stay fixed. */
function makeChurchCode(name, taken, random = Math.random) {
	const prefix = codePrefix(name);
	const used = new Set(Array.from(taken, (code) => normalizeChurchId(code)));
	for (let attempt = 0; attempt < 40; attempt += 1) {
		let digits = "";
		for (let index = 0; index < 4; index += 1) digits += DIGITS[Math.floor(random() * 8)] ?? "2";
		const code = `${prefix}-${digits}`;
		if (!used.has(code)) return code;
	}
	throw new Error("Could not make a church ID");
}
function norm(value) {
	return value.trim().toLowerCase().replace(/\s+/g, " ");
}
function asRecord(unit) {
	if (!unit.code) return null;
	return {
		code: unit.code,
		unitId: unit.id,
		name: unit.name,
		city: unit.city ?? "",
		kind: unit.kind
	};
}
function subtreeIds(units, rootId) {
	const children = /* @__PURE__ */ new Map();
	for (const unit of units) {
		if (!unit.parentId) continue;
		const list = children.get(unit.parentId) ?? [];
		list.push(unit.id);
		children.set(unit.parentId, list);
	}
	const ids = /* @__PURE__ */ new Set();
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
function localDirectory(units, requests) {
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
				if (norm(unit.city ?? "") !== wantedCity) return [];
				if (unitName.includes(wantedName) || wantedName.includes(unitName)) return [record];
				return [];
			});
		},
		createJoinRequest(input) {
			const found = this.lookupById(input.code);
			const name = input.name.trim();
			const email = input.email.trim();
			if (!found || !name || !email) return null;
			const request = {
				id: `req-${found.unitId}-${email.toLowerCase()}`,
				code: found.code,
				unitId: found.unitId,
				name,
				email,
				status: "pending",
				role: null,
				fundId: null,
				personId: null,
				createdAt: (/* @__PURE__ */ new Date()).toISOString()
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
			request.decidedAt = (/* @__PURE__ */ new Date()).toISOString();
			return request;
		}
	};
}
function resolveInvite(code, token, units, people) {
	const key = normalizeChurchId(code);
	const unit = units.find((item) => item.code && normalizeChurchId(item.code) === key);
	if (!unit) return false;
	return people.some((person) => person.id === token && person.unitId === unit.id);
}
function namedOnFund(program, personId) {
	if (personId === program.primary.approverId || personId === program.primary.backupId) return true;
	return program.extraLevels.some((level) => level.approverId === personId || level.backupId === personId);
}
/** Church leader who opened the fund, when they are not already an approver or backup. */
function creatorSlot(program) {
	const creatorId = program.creatorId;
	if (!creatorId || namedOnFund(program, creatorId)) return null;
	const backup = program.primary.backupId !== creatorId ? program.primary.backupId : program.primary.approverId;
	if (!backup || backup === creatorId) return null;
	return {
		approverId: creatorId,
		backupId: backup
	};
}
function slotNamed(slot) {
	return Boolean(slot?.approverId && slot.approverId !== slot.backupId);
}
/** Fund approver, up to two optional levels, the fund creator when needed, then the treasurer. */
function approvalChain(program) {
	const extra = program.extraLevels.slice(0, 2);
	const steps = [];
	if (slotNamed(program.primary)) steps.push({
		label: "Fund approver",
		kind: "fund",
		slot: program.primary
	});
	extra.forEach((slot, index) => {
		if (!slotNamed(slot)) return;
		steps.push({
			label: index === 0 ? "Second approver" : "Third approver",
			kind: "fund",
			slot
		});
	});
	const creator = creatorSlot(program);
	if (creator) steps.push({
		label: "Fund creator",
		kind: "fund",
		slot: creator
	});
	steps.push({
		label: "Treasurer",
		kind: "treasurer",
		slot: null
	});
	return steps;
}
function slotValid(slot, people) {
	if (!slot?.approverId || !slot.backupId) return false;
	if (slot.approverId === slot.backupId) return false;
	const ids = new Set(people.map((person) => person.id));
	return ids.has(slot.approverId) && ids.has(slot.backupId);
}
function primaryReady(slot, people) {
	if (!slot?.approverId) return !slot?.backupId;
	if (slot.backupId && slot.approverId === slot.backupId) return false;
	const ids = new Set(people.map((person) => person.id));
	if (!ids.has(slot.approverId)) return false;
	if (slot.backupId && !ids.has(slot.backupId)) return false;
	return true;
}
function fundConfigValid(program, people) {
	if (!primaryReady(program.primary, people)) return false;
	if (!slotNamed(program.primary) && program.extraLevels.length > 0) return false;
	if (program.extraLevels.length > 2) return false;
	return program.extraLevels.every((slot) => slotValid(slot, people));
}
/** Whether this person may approve, send back, or decline the claim at its current step. */
function canDecide(person, entry, program, units, _people) {
	if (entry.kind !== "expense") return {
		ok: false,
		reason: "Gifts are not claims."
	};
	if (entry.status !== "pending") return {
		ok: false,
		reason: "This claim is not waiting for a decision."
	};
	if (!canSeeProgram(person, program, units)) return {
		ok: false,
		reason: "This fund is outside your church."
	};
	const step = approvalChain(program)[entry.stepIndex];
	if (!step) return {
		ok: false,
		reason: "This claim has no approval step."
	};
	if (entry.needsSecondApprover) return {
		ok: false,
		reason: "Needs a second approver."
	};
	if (person.id === entry.personId) return {
		ok: false,
		reason: "You cannot approve your own claim."
	};
	if (entry.escalatedToId) {
		if (person.id !== entry.escalatedToId) return {
			ok: false,
			reason: "Waiting on the approver one level up."
		};
		return { ok: true };
	}
	if (step.kind === "treasurer") {
		if (!treasurerCovers(person, program, units)) return {
			ok: false,
			reason: "Waiting on the treasurer."
		};
		return { ok: true };
	}
	const slot = step.slot;
	if (!slot?.approverId) return {
		ok: false,
		reason: "This step needs an approver."
	};
	if (!(person.id === slot.approverId || person.id === slot.backupId)) return {
		ok: false,
		reason: "Waiting on the assigned approver."
	};
	return { ok: true };
}
function isOnStep(person, entry, program, units) {
	if (entry.kind !== "expense" || entry.status !== "pending") return false;
	if (entry.needsSecondApprover) return false;
	if (entry.escalatedToId) return person.id === entry.escalatedToId;
	if (!canSeeProgram(person, program, units)) return false;
	const step = approvalChain(program)[entry.stepIndex];
	if (!step) return false;
	if (step.kind === "treasurer") return treasurerCovers(person, program, units);
	const slot = step.slot;
	if (!slot) return false;
	return person.id === slot.approverId || person.id === slot.backupId;
}
/** Claims sitting on a step this person is assigned to. Own claims are blocked, not actionable. */
function queueFor(person, entries, programs, units, people = []) {
	const actionable = [];
	const blocked = [];
	for (const entry of entries) {
		if (!entry.programId) continue;
		const program = programs.find((item) => item.id === entry.programId);
		if (!program) continue;
		if (!isOnStep(person, entry, program, units)) continue;
		if (canDecide(person, entry, program, units, people.length > 0 ? people : void 0).ok) actionable.push(entry);
		else if (person.id === entry.personId) blocked.push(entry);
	}
	return {
		actionable,
		blocked
	};
}
function isPosted(entry) {
	return entry.status === "posted";
}
/** Approved claims plus any legacy in-app disbursement. Informational only — nothing is paid here. */
function committedOn(entries, programId) {
	return entries.reduce((sum, entry) => {
		if (entry.kind !== "expense" || entry.programId !== programId) return sum;
		if (entry.status !== "approved" && entry.status !== "posted") return sum;
		return sum + entry.amount;
	}, 0);
}
function giftsOn(entries, programId) {
	return entries.reduce((sum, entry) => {
		if (!isPosted(entry) || entry.openingBalance || entry.kind !== "income" || entry.programId !== programId) return sum;
		return sum + entry.amount;
	}, 0);
}
function openingOn(entries, programId) {
	return entries.reduce((sum, entry) => {
		if (!isPosted(entry) || !entry.openingBalance || entry.programId !== programId) return sum;
		return sum + entry.amount;
	}, 0);
}
function pendingOn(entries, programId) {
	return entries.reduce((sum, entry) => {
		if (entry.status !== "pending" && entry.status !== "changes") return sum;
		if (entry.kind !== "expense" || entry.programId !== programId) return sum;
		return sum + entry.amount;
	}, 0);
}
function personName(people, id) {
	if (id === "link") return "Public link";
	return people.find((person) => person.id === id)?.name ?? "Someone";
}
function entryPerson(people, entry) {
	if (entry.externalName) return entry.externalName;
	return personName(people, entry.personId);
}
function deductibleOn(entries, programId) {
	return entries.reduce((sum, entry) => {
		if (!isPosted(entry) || !entry.taxDeductible || entry.programId !== programId) return sum;
		return sum + entry.amount;
	}, 0);
}
function programName(programs, id) {
	if (!id) return "General purse";
	return programs.find((program) => program.id === id)?.name ?? "Fund";
}
function roleLabel(role) {
	if (role === "fund_approver") return "Fund approver";
	if (role === "fund_coordinator") return "Fund coordinator";
	if (role === "church_leader") return "Church leader";
	if (role === "treasurer") return "Treasurer";
	if (role === "admin") return "Admin";
	return "Member";
}
/** Books for this person's own level: funds, gifts, and the weekly report. */
function seesAllFunds(person) {
	return person.role === "admin" || person.role === "treasurer" || person.role === "church_leader";
}
var CURRENCIES = [
	"CAD",
	"USD",
	"EUR",
	"GBP"
];
var LEVELS = [
	{
		kind: "national",
		label: "Country",
		hint: "Sees every province under it"
	},
	{
		kind: "province",
		label: "Province or region",
		hint: "Sees the cities and churches under it"
	},
	{
		kind: "local",
		label: "City or area",
		hint: "Sees the churches in this place"
	},
	{
		kind: "church",
		label: "Local church",
		hint: "Just this church"
	}
];
function blankMeta() {
	return {
		onboarding: "welcome",
		currency: "CAD",
		checklistDismissed: false,
		books: "empty",
		pendingAccount: null,
		pendingRequestId: null,
		issuedCode: null
	};
}
function emailOk(value) {
	const text = value.trim();
	if (text.length < 5 || text.length > 120 || text.includes(" ")) return false;
	const at = text.indexOf("@");
	return at > 0 && text.indexOf(".", at) > at + 1;
}
/** Steps after the account and the organization can be skipped. */
function nextStep(step) {
	if (step === "created-id") return "churches";
	if (step === "church" || step === "churches") return "fund";
	if (step === "fund") return "balance";
	if (step === "balance") return "invite";
	if (step === "invite") return "done";
	return step;
}
function gettingStarted(input) {
	return [
		{
			id: "fund",
			label: "Create a fund",
			hint: "Name what the money is for. The expense link opens with the fund.",
			done: input.programs.length > 0
		},
		{
			id: "church",
			label: "Add a church",
			hint: "A church sits under your level and gets its own leader.",
			done: input.units.some((unit) => unit.kind === "church")
		},
		{
			id: "invite",
			label: "Invite someone",
			hint: "Church leaders and coordinators only see what you give them.",
			done: input.people.length > 1
		},
		{
			id: "entry",
			label: "Record a transaction",
			hint: "A gift or an expense is the first line in the books.",
			done: input.entries.some((entry) => !entry.openingBalance)
		},
		{
			id: "opening",
			label: "Record an opening balance",
			hint: "Optional. The amount already in a fund, as of a date.",
			done: input.entries.some((entry) => Boolean(entry.openingBalance)),
			optional: true
		}
	];
}
function blankEntry(partial) {
	return {
		externalName: "",
		taxDeductible: false,
		receiptName: "",
		receiptDataUrl: "",
		stepIndex: 0,
		timeline: [],
		paidNote: null,
		...partial
	};
}
function fresh() {
	return {
		viewerId: "",
		signedIn: false,
		homeMode: "dashboard",
		units: [],
		people: [],
		programs: [],
		entries: [],
		events: [],
		registrations: [],
		joinRequests: [],
		...blankMeta()
	};
}
function demoBooks() {
	return {
		viewerId: ADMIN_ID,
		signedIn: false,
		homeMode: "dashboard",
		units: seedUnits(),
		people: seedPeople(),
		programs: seedPrograms(),
		entries: seedEntries(),
		events: seedEvents(),
		registrations: seedRegistrations(),
		onboarding: "done",
		currency: "CAD",
		checklistDismissed: true,
		books: "demo",
		pendingAccount: null,
		pendingRequestId: null,
		issuedCode: null,
		joinRequests: []
	};
}
function pop(get) {
	const history = get().history;
	if (history.length === 0) return {
		view: { name: "home" },
		history: []
	};
	return {
		view: history[history.length - 1],
		history: history.slice(0, -1)
	};
}
function eventStamp(actorId, action, comment, step) {
	return {
		id: uid(),
		at: (/* @__PURE__ */ new Date()).toISOString(),
		actorId,
		action,
		comment,
		step
	};
}
function viewerOf(state) {
	return state.people.find((item) => item.id === state.viewerId);
}
function findClaim(state, id) {
	const entry = state.entries.find((item) => item.id === id);
	const person = viewerOf(state);
	const program = state.programs.find((item) => item.id === entry?.programId);
	if (!entry || !person || !program) return null;
	if (!canSeeProgram(person, program, state.units)) return null;
	return {
		entry,
		program,
		person
	};
}
function peopleInScope(state, ids, rootId) {
	return ids.every((id) => {
		const person = state.people.find((item) => item.id === id);
		return Boolean(person && isInSubtree(state.units, rootId, person.unitId));
	});
}
var useLedger = create()(persist((set, get) => ({
	...fresh(),
	view: { name: "home" },
	history: [],
	notice: null,
	hydrated: false,
	go: (view) => set({
		history: [...get().history, get().view],
		view,
		notice: null
	}),
	back: () => {
		const history = get().history;
		if (history.length === 0) {
			set({
				view: { name: "home" },
				notice: null
			});
			return;
		}
		set({
			view: history[history.length - 1],
			history: history.slice(0, -1),
			notice: null
		});
	},
	root: (view) => set({
		view,
		history: [],
		notice: null
	}),
	setViewer: (id) => set({
		viewerId: id,
		signedIn: true,
		view: { name: "home" },
		history: [],
		notice: null
	}),
	signIn: (id) => {
		const person = get().people.find((item) => item.id === id);
		if (!person || person.inviteAccepted === false) {
			set({ notice: "Open the invite link to join. Picking a name is for people who already joined." });
			return;
		}
		set({
			viewerId: id,
			signedIn: true,
			view: { name: "home" },
			history: [],
			notice: null
		});
	},
	signOut: () => set({
		signedIn: false,
		view: { name: "home" },
		history: [],
		notice: null
	}),
	setHomeMode: (homeMode) => set({ homeMode }),
	dismissNotice: () => set({ notice: null }),
	postEntry: (draft) => {
		const state = get();
		const viewer = viewerOf(state);
		if (!viewer || viewer.role !== "treasurer" && viewer.role !== "admin" && viewer.role !== "church_leader") {
			set({ notice: "Only the treasurer records a gift." });
			return;
		}
		if (draft.programId) {
			const program = state.programs.find((item) => item.id === draft.programId);
			if (!program || !canSeeProgram(viewer, program, state.units)) {
				set({ notice: "That fund is outside your church." });
				return;
			}
		}
		const entry = blankEntry({
			id: uid(),
			...draft,
			status: "posted",
			personId: viewer.id,
			reviewNote: "",
			unitId: draft.programId ? void 0 : viewer.unitId
		});
		const nav = pop(get);
		set({
			entries: [entry, ...get().entries],
			notice: draft.kind === "income" ? "Gift recorded in the parish books." : "Expense posted.",
			...nav
		});
	},
	submitRequest: (draft) => {
		const state = get();
		const viewer = viewerOf(state);
		const program = state.programs.find((item) => item.id === draft.programId);
		if (!viewer || !program || !canSeeProgram(viewer, program, state.units)) {
			set({ notice: "That fund is not open for you." });
			return;
		}
		if (!fundAcceptsClaims(program)) {
			set({ notice: "This fund is closed." });
			return;
		}
		const drafted = blankEntry({
			id: uid(),
			...draft,
			kind: "expense",
			status: "pending",
			personId: viewer.id,
			reviewNote: "",
			stepIndex: 0,
			timeline: [eventStamp(viewer.id, "submitted", draft.note, "Submitted")]
		});
		const placed = placeClaim(viewer, program, approvalChain(program), state.people, state.units);
		const entry = {
			...drafted,
			stepIndex: placed.stepIndex,
			escalatedToId: placed.escalatedToId,
			needsSecondApprover: placed.needsSecondApprover,
			timeline: placed.note ? [...drafted.timeline, eventStamp(viewer.id, "escalated", placed.note, "Escalated")] : drafted.timeline
		};
		const nav = pop(get);
		set({
			entries: [entry, ...get().entries],
			notice: placed.needsSecondApprover ? "Needs a second approver. Invite a treasurer or an admin." : placed.escalatedToId ? "Escalated one level up. You cannot approve your own claim." : "Claim sent to the fund approver.",
			...nav
		});
	},
	resubmit: (id, draft) => {
		const state = get();
		const viewer = viewerOf(state);
		const current = state.entries.find((entry) => entry.id === id);
		const program = state.programs.find((item) => item.id === (draft.programId ?? current?.programId));
		if (!viewer || !current || current.personId !== viewer.id || !program || !canSeeProgram(viewer, program, state.units)) {
			set({ notice: "That claim is not yours to update." });
			return;
		}
		if (!fundAcceptsClaims(program)) {
			set({ notice: "This fund is closed." });
			return;
		}
		const nav = pop(get);
		set({
			entries: state.entries.map((entry) => entry.id === id ? {
				...entry,
				...draft,
				kind: "expense",
				status: "pending",
				reviewNote: "",
				stepIndex: 0,
				paidNote: null,
				timeline: [...entry.timeline, eventStamp(viewer.id, "resubmitted", draft.note, "Resubmitted")]
			} : entry),
			notice: "Updated and sent back to the first approver.",
			...nav
		});
	},
	approveStep: (id, comment) => {
		const state = get();
		const found = findClaim(state, id);
		if (!found) return;
		const gate = canDecide(found.person, found.entry, found.program, state.units, state.people);
		if (!gate.ok) {
			set({ notice: gate.reason });
			return;
		}
		const steps = approvalChain(found.program);
		const step = steps[found.entry.stepIndex];
		const last = Boolean(found.entry.escalatedToId) || found.entry.stepIndex >= steps.length - 1;
		const nav = pop(get);
		set({
			entries: state.entries.map((entry) => entry.id === id ? {
				...entry,
				status: last ? "approved" : "pending",
				stepIndex: last ? entry.stepIndex : entry.stepIndex + 1,
				reviewNote: "",
				timeline: [...entry.timeline, eventStamp(found.person.id, "approved", comment.trim(), step?.label ?? "Approval")]
			} : entry),
			notice: last ? "Approved — paid outside the app." : `Passed to ${steps[found.entry.stepIndex + 1]?.label ?? "the next approver"}.`,
			...nav
		});
	},
	sendBack: (id, reason) => {
		const state = get();
		const found = findClaim(state, id);
		if (!found) return;
		const gate = canDecide(found.person, found.entry, found.program, state.units, state.people);
		if (!gate.ok) {
			set({ notice: gate.reason });
			return;
		}
		const trimmed = reason.trim();
		if (!trimmed) return;
		const step = approvalChain(found.program)[found.entry.stepIndex];
		const nav = pop(get);
		set({
			entries: state.entries.map((entry) => entry.id === id ? {
				...entry,
				status: "changes",
				reviewNote: trimmed,
				timeline: [...entry.timeline, eventStamp(found.person.id, "returned", trimmed, step?.label ?? "Approval")]
			} : entry),
			notice: "Sent back with a reason.",
			...nav
		});
	},
	decline: (id, reason) => {
		const state = get();
		const found = findClaim(state, id);
		if (!found) return;
		const gate = canDecide(found.person, found.entry, found.program, state.units, state.people);
		if (!gate.ok) {
			set({ notice: gate.reason });
			return;
		}
		const trimmed = reason.trim();
		if (!trimmed) return;
		const step = approvalChain(found.program)[found.entry.stepIndex];
		const nav = pop(get);
		set({
			entries: state.entries.map((entry) => entry.id === id ? {
				...entry,
				status: "rejected",
				reviewNote: trimmed,
				timeline: [...entry.timeline, eventStamp(found.person.id, "rejected", trimmed, step?.label ?? "Approval")]
			} : entry),
			notice: "Claim rejected. Nothing is paid.",
			...nav
		});
	},
	disburse: (id) => {
		const nav = pop(get);
		set({
			entries: get().entries.map((entry) => entry.id === id ? {
				...entry,
				status: "posted",
				reviewNote: ""
			} : entry),
			notice: "Recorded as an in-app disbursement.",
			...nav
		});
	},
	markPaid: (id, date, method) => {
		const state = get();
		const person = state.people.find((item) => item.id === state.viewerId);
		const entry = state.entries.find((item) => item.id === id);
		const program = state.programs.find((item) => item.id === entry?.programId);
		if (!person || !entry || !program) return;
		if (!treasurerCovers(person, program, state.units)) {
			set({ notice: "Only the treasurer for this church marks a claim paid." });
			return;
		}
		if (entry.status !== "approved") {
			set({ notice: "Mark paid only after the treasurer has approved." });
			return;
		}
		if (entry.personId === person.id) {
			set({ notice: "The treasurer cannot mark their own claim paid." });
			return;
		}
		const trimmed = method.trim();
		if (!date || !trimmed) return;
		const note = {
			date,
			method: trimmed,
			byId: person.id,
			at: (/* @__PURE__ */ new Date()).toISOString()
		};
		set({
			entries: state.entries.map((item) => item.id === id ? {
				...item,
				paidNote: note,
				timeline: [...item.timeline, eventStamp(person.id, "marked_paid", trimmed, "Marked as paid")]
			} : item),
			notice: "Marked as paid. The money still moved outside Tresurely."
		});
	},
	invite: (name, role, bands) => {
		const state = get();
		const viewer = viewerOf(state);
		if (!viewer || viewer.role !== "admin") {
			set({ notice: "Only an admin adds people." });
			return;
		}
		const person = {
			id: uid(),
			name: name.trim(),
			role,
			bands,
			unitId: viewer.unitId
		};
		if (!person.name) return;
		set({
			people: [...state.people, person],
			notice: `${person.name} added as ${roleLabel(role)}. Switch person to open Tresurely as them.`
		});
	},
	updatePerson: (id, patch) => {
		const state = get();
		const viewer = viewerOf(state);
		const people = state.people;
		const target = people.find((person) => person.id === id);
		if (!viewer || viewer.role !== "admin" || !target || !isInSubtree(state.units, viewer.unitId, target.unitId)) {
			set({ notice: "That person is outside your church." });
			return;
		}
		const nextRole = patch.role;
		if (nextRole && nextRole !== "admin") {
			if (people.filter((person) => person.role === "admin" && person.id !== id).length === 0 && target.role === "admin") {
				set({ notice: "Keep at least one admin." });
				return;
			}
		}
		set({
			people: people.map((person) => person.id === id ? {
				...person,
				...patch,
				name: patch.name?.trim() || person.name
			} : person),
			notice: "Person updated."
		});
	},
	addProgram: (input) => {
		const state = get();
		const viewer = viewerOf(state);
		if (!viewer || !canAddFund(viewer)) {
			set({ notice: "You cannot open a fund at this level." });
			return;
		}
		const unitId = viewer.role === "church_leader" ? viewer.unitId : input.unitId;
		if (!isInSubtree(state.units, viewer.unitId, unitId)) {
			set({ notice: "That church is outside your level." });
			return;
		}
		const name = input.name.trim();
		const purpose = input.purpose.trim();
		if (!name || !purpose) {
			set({ notice: "Name the fund and say what it is for." });
			return;
		}
		const draft = {
			primary: input.primary,
			extraLevels: input.extraLevels.slice(0, 2)
		};
		if (!fundConfigValid(draft, state.people)) {
			set({ notice: "Each level needs an approver and a different backup." });
			return;
		}
		if (!peopleInScope(state, [
			draft.primary.approverId,
			draft.primary.backupId,
			...draft.extraLevels.flatMap((level) => [level.approverId, level.backupId])
		].filter((id) => Boolean(id)), viewer.unitId)) {
			set({ notice: "Approvers have to be people you can see." });
			return;
		}
		const coordinator = applyCoordinator(state, input.coordinatorId, viewer.unitId);
		if (input.coordinatorId && !coordinator) {
			set({ notice: "The coordinator has to be someone you can see." });
			return;
		}
		const program = withDefaultApprover({
			id: uid(),
			name,
			purpose,
			band: input.band,
			budget: input.budget,
			unitId,
			closed: false,
			coordinatorId: input.coordinatorId || null,
			creatorId: viewer.role === "church_leader" ? viewer.id : null,
			memberIds: input.memberIds ?? [],
			...draft
		}, state.people, state.units);
		set({
			people: coordinator?.people ?? state.people,
			programs: [...state.programs, program],
			notice: program.creatorId ? `${program.name} is open. You are an approver on it.` : `${program.name} is open.`,
			view: {
				name: "program",
				id: program.id
			},
			history: []
		});
	},
	updateProgram: (id, patch) => {
		const state = get();
		const viewer = viewerOf(state);
		const current = state.programs.find((program) => program.id === id);
		if (!viewer || !current || !canManageFund(viewer, current, state.units)) {
			set({ notice: "You cannot change this fund." });
			return;
		}
		const unitId = patch.unitId ?? current.unitId;
		if (!isInSubtree(state.units, viewer.unitId, unitId) || viewer.role === "church_leader" && unitId !== viewer.unitId) {
			set({ notice: "That church is outside your level." });
			return;
		}
		const next = {
			...current,
			...patch,
			unitId,
			name: patch.name?.trim() || current.name,
			purpose: patch.purpose?.trim() || current.purpose,
			coordinatorId: patch.coordinatorId === void 0 ? current.coordinatorId : patch.coordinatorId || null,
			extraLevels: (patch.extraLevels ?? current.extraLevels).slice(0, 2)
		};
		if (!fundConfigValid(next, state.people)) {
			set({ notice: "Each level needs an approver and a different backup." });
			return;
		}
		if (!peopleInScope(state, [
			next.primary.approverId,
			next.primary.backupId,
			...next.extraLevels.flatMap((level) => [level.approverId, level.backupId])
		], viewer.unitId)) {
			set({ notice: "Approvers have to be people you can see." });
			return;
		}
		const coordinator = applyCoordinator(state, next.coordinatorId, viewer.unitId);
		if (next.coordinatorId && !coordinator) {
			set({ notice: "The coordinator has to be someone you can see." });
			return;
		}
		set({
			people: coordinator?.people ?? state.people,
			programs: state.programs.map((program) => program.id === id ? next : program),
			notice: next.closed ? `${next.name} is closed. The expense link is off.` : "Fund saved.",
			view: {
				name: "program",
				id
			},
			history: []
		});
	},
	addChurch: (input) => {
		const state = get();
		const viewer = viewerOf(state);
		if (!viewer || !canAddChurch(viewer)) {
			set({ notice: "Only a treasurer adds a church under their own level." });
			return null;
		}
		const name = input.name.trim();
		if (!name) return null;
		const churchId = uid();
		let people = state.people;
		let leaderName = "";
		if (input.leaderId) {
			const target = people.find((person) => person.id === input.leaderId);
			if (!target || !isInSubtree(state.units, viewer.unitId, target.unitId)) {
				set({ notice: "Choose a person you can see." });
				return null;
			}
			if (target.role === "treasurer" || target.role === "admin" || target.id === viewer.id) {
				set({ notice: "Treasurers and admins keep their seat. Pick a member, or add a new church leader." });
				return null;
			}
			leaderName = target.name;
			people = people.map((person) => person.id === target.id ? {
				...person,
				role: "church_leader",
				unitId: churchId
			} : person);
		} else {
			leaderName = input.leaderName?.trim() ?? "";
			if (!leaderName) {
				set({ notice: "Name the church leader." });
				return null;
			}
			people = [...people, {
				id: uid(),
				name: leaderName,
				email: input.leaderEmail?.trim() || void 0,
				role: "church_leader",
				bands: [],
				unitId: churchId,
				invitedById: viewer.id,
				inviteAccepted: false
			}];
		}
		const church = {
			id: churchId,
			name,
			kind: "church",
			parentId: viewer.unitId,
			city: state.units.find((unit) => unit.id === viewer.unitId)?.city,
			code: makeChurchCode(name, state.units.flatMap((unit) => unit.code ? [unit.code] : []))
		};
		const settingUp = state.onboarding !== "done";
		const leader = people.find((person) => person.unitId === churchId && person.role === "church_leader");
		set({
			units: [...state.units, church],
			people,
			notice: `${church.name} is ${church.code}. ${leaderName} joins from their invite link.`,
			...settingUp ? {} : {
				view: { name: "tree" },
				history: []
			}
		});
		return leader?.id ?? null;
	},
	addUnitPerson: (name, role, unitId) => {
		const state = get();
		const viewer = viewerOf(state);
		const trimmed = name.trim();
		if (!viewer || !canAddFund(viewer) || !trimmed) return null;
		if (!isInSubtree(state.units, viewer.unitId, unitId)) {
			set({ notice: "That church is outside your level." });
			return null;
		}
		if (role !== "member" && role !== "fund_approver" && role !== "fund_coordinator") {
			set({ notice: "Add a member, an approver, or a coordinator." });
			return null;
		}
		const person = {
			id: uid(),
			name: trimmed,
			role,
			bands: [],
			unitId
		};
		set({
			people: [...state.people, person],
			notice: `${person.name} can sign in as ${roleLabel(role)}.`
		});
		return person.id;
	},
	recordGift: (programId, draft) => {
		if (!get().programs.find((item) => item.id === programId)) return;
		set({ entries: [blankEntry({
			id: uid(),
			kind: "income",
			amount: draft.amount,
			programId,
			category: "Donation",
			note: draft.note,
			date: draft.date,
			status: "posted",
			personId: "link",
			reviewNote: "",
			externalName: draft.externalName.trim(),
			taxDeductible: true
		}), ...get().entries] });
	},
	submitPublicExpense: (programId, draft) => {
		const program = get().programs.find((item) => item.id === programId);
		if (!program || !fundAcceptsClaims(program)) return false;
		set({ entries: [blankEntry({
			id: uid(),
			kind: "expense",
			amount: draft.amount,
			programId,
			category: draft.category,
			note: draft.note,
			date: draft.date,
			status: "pending",
			personId: "link",
			reviewNote: "",
			externalName: draft.externalName.trim(),
			stepIndex: 0,
			timeline: [eventStamp("link", "submitted", draft.note, "Submitted")]
		}), ...get().entries] });
		return true;
	},
	register: (eventId, headcount, note) => {
		const state = get();
		const viewer = viewerOf(state);
		const event = state.events.find((item) => item.id === eventId);
		if (!viewer || !event || !isInSubtree(state.units, viewer.unitId, event.unitId)) {
			set({ notice: "That event is not in your church." });
			return;
		}
		const personId = viewer.id;
		const count = Math.max(1, Math.min(20, Math.round(headcount)));
		const existing = get().registrations.find((item) => item.eventId === eventId && item.personId === personId);
		const row = {
			id: existing?.id ?? uid(),
			eventId,
			personId,
			headcount: count,
			note: note.trim(),
			at: (/* @__PURE__ */ new Date()).toISOString()
		};
		set({
			registrations: existing ? get().registrations.map((item) => item.id === existing.id ? row : item) : [...get().registrations, row],
			notice: existing ? "Registration updated." : "You are registered."
		});
	},
	cancelRegistration: (id) => {
		set({
			registrations: get().registrations.filter((item) => item.id !== id),
			notice: "Registration removed."
		});
	},
	startSetup: () => set({
		onboarding: "account",
		notice: null
	}),
	saveAccount: (name, email) => {
		const trimmed = name.trim();
		if (!trimmed || !emailOk(email)) {
			set({ notice: "Add your name and a real email. Tresurely does not send a code." });
			return;
		}
		set({
			pendingAccount: {
				name: trimmed,
				email: email.trim()
			},
			onboarding: "church-id",
			notice: null
		});
	},
	submitChurchId: (code) => {
		const state = get();
		const account = state.pendingAccount;
		if (!account) return;
		if (supabaseConfigured()) {
			lookupChurch(code).then(async (found) => {
				if (!found) {
					set({
						onboarding: "not-found",
						notice: null
					});
					return;
				}
				const request = {
					id: `req-${found.unitId}-${account.email.toLowerCase()}`,
					code: found.code,
					unitId: found.unitId,
					name: account.name,
					email: account.email,
					status: "pending",
					role: null,
					fundId: null,
					personId: null,
					createdAt: (/* @__PURE__ */ new Date()).toISOString()
				};
				const error = await insertJoinRequest(request);
				if (error) {
					set({ notice: error });
					return;
				}
				set({
					joinRequests: [...get().joinRequests.filter((item) => item.id !== request.id), request],
					pendingRequestId: request.id,
					onboarding: "pending",
					signedIn: false,
					notice: null
				});
			});
			return;
		}
		const requests = [...state.joinRequests];
		const directory = localDirectory(state.units, requests);
		const found = directory.lookupById(code);
		if (!found) {
			set({
				onboarding: "not-found",
				notice: null
			});
			return;
		}
		const request = directory.createJoinRequest({
			code: found.code,
			name: account.name,
			email: account.email
		});
		if (!request) return;
		set({
			joinRequests: requests,
			pendingRequestId: request.id,
			onboarding: "pending",
			signedIn: false,
			notice: null
		});
	},
	startNewOrg: () => set({
		onboarding: "duplicate",
		notice: null
	}),
	requestJoin: (code) => {
		const state = get();
		const account = state.pendingAccount;
		if (!account) return;
		if (supabaseConfigured()) {
			lookupChurch(code).then(async (found) => {
				if (!found) {
					set({ notice: "That church ID is not on this device." });
					return;
				}
				const request = {
					id: `req-${found.unitId}-${account.email.toLowerCase()}`,
					code: found.code,
					unitId: found.unitId,
					name: account.name,
					email: account.email,
					status: "pending",
					role: null,
					fundId: null,
					personId: null,
					createdAt: (/* @__PURE__ */ new Date()).toISOString()
				};
				const error = await insertJoinRequest(request);
				if (error) {
					set({ notice: error });
					return;
				}
				set({
					joinRequests: [...get().joinRequests.filter((item) => item.id !== request.id), request],
					pendingRequestId: request.id,
					onboarding: "pending",
					signedIn: false,
					notice: null
				});
			});
			return;
		}
		const requests = [...state.joinRequests];
		const request = localDirectory(state.units, requests).createJoinRequest({
			code,
			name: account.name,
			email: account.email
		});
		if (!request) {
			set({ notice: "That church ID is not on this device." });
			return;
		}
		set({
			joinRequests: requests,
			pendingRequestId: request.id,
			onboarding: "pending",
			signedIn: false,
			notice: null
		});
	},
	checkJoinRequest: () => {
		const state = get();
		const request = state.joinRequests.find((item) => item.id === state.pendingRequestId);
		if (!request || request.status !== "approved" || !request.personId) {
			set({ notice: request?.status === "declined" ? "This request was declined." : "Still waiting for a leader." });
			return;
		}
		set({
			viewerId: request.personId,
			signedIn: true,
			onboarding: "done",
			books: "own",
			view: { name: "home" },
			history: [],
			notice: "You are in. You only see what this church shared with you."
		});
	},
	backToChurchId: () => set({
		onboarding: "church-id",
		pendingRequestId: null,
		notice: null
	}),
	openLeaderSignIn: () => set({
		onboarding: "done",
		signedIn: false,
		notice: null
	}),
	returnToRequest: () => {
		if (!get().pendingRequestId) return;
		set({
			onboarding: "pending",
			signedIn: false,
			view: { name: "home" },
			history: [],
			notice: null
		});
	},
	addSetupUnit: (input) => {
		const state = get();
		const viewer = viewerOf(state);
		const name = input.name.trim();
		if (!viewer || !name) return null;
		const parentId = input.parentId || viewer.unitId;
		if (!isInSubtree(state.units, viewer.unitId, parentId)) return null;
		const code = makeChurchCode(name, state.units.flatMap((unit) => unit.code ? [unit.code] : []));
		const unitId = uid();
		const leaderName = input.leaderName.trim();
		let people = state.people;
		if (input.kind === "church" && leaderName) people = [...people, {
			id: uid(),
			name: leaderName,
			email: input.leaderEmail.trim() || void 0,
			role: "church_leader",
			bands: [],
			unitId,
			invitedById: viewer.id,
			inviteAccepted: false
		}];
		const unit = {
			id: unitId,
			name,
			kind: input.kind,
			parentId,
			code,
			city: input.city.trim()
		};
		set({
			units: [...state.units, unit],
			people,
			issuedCode: code,
			notice: `${name} is ${code}.`
		});
		return code;
	},
	decideJoinRequest: (id, decision) => {
		const state = get();
		const viewer = viewerOf(state);
		if (!viewer || viewer.role !== "treasurer" && viewer.role !== "church_leader" && viewer.role !== "admin") {
			set({ notice: "A church leader or treasurer decides join requests." });
			return;
		}
		const requests = state.joinRequests.map((item) => ({ ...item }));
		const decided = localDirectory(state.units, requests).decideJoinRequest(id, decision);
		if (!decided || !isInSubtree(state.units, viewer.unitId, decided.unitId)) {
			set({ notice: "That request is not in your church." });
			return;
		}
		if (decided.status !== "approved" || !decided.role) {
			set({
				joinRequests: requests,
				notice: "Request declined."
			});
			return;
		}
		const personId = uid();
		decided.personId = personId;
		const person = {
			id: personId,
			name: decided.name,
			email: decided.email,
			role: decided.role,
			bands: [],
			unitId: decided.unitId,
			inviteAccepted: true
		};
		let programs = state.programs;
		if (decided.fundId && decided.role === "member") programs = programs.map((program) => program.id === decided.fundId ? {
			...program,
			memberIds: [...program.memberIds, personId]
		} : program);
		if (decided.fundId && decided.role === "fund_coordinator") programs = programs.map((program) => program.id === decided.fundId ? {
			...program,
			coordinatorId: personId
		} : program);
		set({
			joinRequests: requests,
			people: [...state.people, person],
			programs,
			notice: `${person.name} can sign in.`
		});
	},
	saveOrg: (input) => {
		const state = get();
		const pending = state.pendingAccount;
		const name = input.name.trim();
		const city = input.city.trim();
		if (!pending || !name || !city) {
			set({ notice: "Name the organization and its city." });
			return;
		}
		const code = makeChurchCode(name, state.units.flatMap((unit) => unit.code ? [unit.code] : []));
		const unitId = uid();
		const personId = uid();
		const unit = {
			id: unitId,
			name,
			kind: input.kind,
			parentId: null,
			code,
			city,
			craNumber: input.craNumber.trim() || void 0
		};
		const person = {
			id: personId,
			name: pending.name,
			email: pending.email,
			role: "treasurer",
			bands: [],
			unitId
		};
		set({
			units: [...state.units, unit],
			people: [...state.people, person],
			viewerId: personId,
			signedIn: true,
			currency: input.currency || "CAD",
			books: "own",
			pendingAccount: pending,
			issuedCode: code,
			onboarding: "created-id",
			notice: null,
			view: { name: "home" },
			history: []
		});
	},
	skipOnboarding: () => {
		const step = nextStep(get().onboarding);
		if (step === get().onboarding) return;
		set({
			onboarding: step,
			notice: null,
			view: { name: "home" },
			history: []
		});
	},
	createStarterFund: (input) => {
		const state = get();
		const viewer = viewerOf(state);
		const name = input.name.trim();
		const purpose = input.purpose.trim();
		if (!viewer || !name || !purpose) {
			set({ notice: "Name the fund and say what it is for." });
			return null;
		}
		const program = withDefaultApprover({
			id: uid(),
			name,
			purpose,
			band: "General",
			budget: Math.max(0, Math.round(input.budget)),
			unitId: viewer.unitId,
			closed: false,
			closesOn: input.closesOn || void 0,
			coordinatorId: null,
			creatorId: null,
			memberIds: [],
			primary: {
				approverId: "",
				backupId: ""
			},
			extraLevels: []
		}, state.people, state.units);
		set({
			programs: [...state.programs, program],
			notice: `${program.name} is open.`
		});
		return program.id;
	},
	inviteSomeone: (input) => {
		const state = get();
		const viewer = viewerOf(state);
		const name = input.name.trim();
		if (!viewer || viewer.role !== "treasurer" && viewer.role !== "admin" && viewer.role !== "church_leader") {
			set({ notice: "A treasurer invites people." });
			return null;
		}
		if (!name) return null;
		if (input.email.trim() && !emailOk(input.email)) {
			set({ notice: "That email does not look usable." });
			return null;
		}
		const churches = state.units.filter((unit) => unit.kind === "church" && isInSubtree(state.units, viewer.unitId, unit.id));
		const unitId = (input.unitId && isInSubtree(state.units, viewer.unitId, input.unitId) ? input.unitId : null) ?? (input.role === "church_leader" && churches.length > 0 ? churches[churches.length - 1].id : viewer.unitId);
		const person = {
			id: uid(),
			name,
			email: input.email.trim() || void 0,
			role: input.role,
			bands: [],
			unitId,
			invitedById: viewer.id,
			inviteAccepted: false
		};
		let programs = state.programs;
		if (input.fundId && input.role === "member") programs = programs.map((program) => program.id === input.fundId && canSeeProgram(viewer, program, state.units) ? {
			...program,
			memberIds: program.memberIds.includes(person.id) ? program.memberIds : [...program.memberIds, person.id]
		} : program);
		if (input.fundId && input.role === "fund_coordinator") programs = programs.map((program) => program.id === input.fundId && canSeeProgram(viewer, program, state.units) ? {
			...program,
			coordinatorId: person.id
		} : program);
		set({
			people: [...state.people, person],
			programs,
			notice: `${person.name} can open their invite link on this device.`
		});
		return person.id;
	},
	acceptInvite: (personId) => {
		const person = get().people.find((item) => item.id === personId);
		if (!person || person.inviteAccepted === false) return false;
		set({
			viewerId: person.id,
			signedIn: true,
			onboarding: "done",
			view: { name: "home" },
			history: [],
			notice: `Signed in as ${person.name}.`
		});
		return true;
	},
	completeJoin: (personId, name, email) => {
		const person = get().people.find((item) => item.id === personId);
		const trimmed = name.trim();
		if (!person || !trimmed || !emailOk(email)) {
			set({ notice: "Add your name and email to join." });
			return false;
		}
		set({
			people: get().people.map((item) => item.id === personId ? {
				...item,
				name: trimmed,
				email: email.trim(),
				inviteAccepted: true
			} : item),
			viewerId: personId,
			signedIn: true,
			onboarding: "done",
			view: { name: "home" },
			history: [],
			notice: `Signed in as ${trimmed}.`
		});
		return true;
	},
	setOpeningBalance: (programId, amount, date) => {
		const state = get();
		const viewer = viewerOf(state);
		const program = state.programs.find((item) => item.id === programId);
		if (!viewer || !program || !canManageFund(viewer, program, state.units)) {
			set({ notice: "Only the treasurer or church leader records an opening balance." });
			return;
		}
		const cents = Math.round(amount);
		if (!date || !Number.isFinite(cents) || cents < 0) {
			set({ notice: "Add the amount and the as-of date." });
			return;
		}
		const existing = state.entries.find((entry) => entry.openingBalance && entry.programId === programId);
		if (existing) {
			set({
				entries: state.entries.map((entry) => entry.id === existing.id ? {
					...entry,
					amount: cents,
					date,
					note: "Opening balance"
				} : entry),
				notice: "Opening balance updated."
			});
			return;
		}
		set({
			entries: [blankEntry({
				id: uid(),
				kind: "income",
				amount: cents,
				programId,
				category: "Opening balance",
				note: "Opening balance",
				date,
				status: "posted",
				personId: viewer.id,
				reviewNote: "",
				openingBalance: true
			}), ...state.entries],
			notice: "Opening balance recorded."
		});
	},
	loadDemo: () => {
		if (supabaseConfigured()) {
			set({ notice: "These books are shared. Sign in with your email. Load demo data is only for this device when Supabase is off." });
			return;
		}
		set({
			...demoBooks(),
			view: { name: "home" },
			history: [],
			notice: "Demo books loaded. Pick a person. Nothing here is your parish."
		});
	},
	clearAll: () => {
		if (supabaseConfigured()) {
			Promise.resolve().then(() => remote_api_exports).then((api) => api.signOutRemote());
			set({
				...fresh(),
				notice: "Signed out. The shared books stay on the server."
			});
			return;
		}
		set({
			...fresh(),
			view: { name: "home" },
			history: [],
			notice: null
		});
	},
	dismissChecklist: () => set({ checklistDismissed: true }),
	reset: () => {
		set({
			...demoBooks(),
			view: { name: "home" },
			history: [],
			notice: "Demo books loaded again."
		});
	}
}), {
	name: "steward-ledger-v1",
	version: 6,
	skipHydration: true,
	partialize: (state) => ({
		viewerId: state.viewerId,
		signedIn: state.signedIn,
		homeMode: state.homeMode,
		units: state.units,
		people: state.people,
		programs: state.programs,
		entries: state.entries,
		events: state.events,
		registrations: state.registrations,
		onboarding: state.onboarding,
		currency: state.currency,
		checklistDismissed: state.checklistDismissed,
		books: state.books,
		pendingAccount: state.pendingAccount,
		pendingRequestId: state.pendingRequestId,
		issuedCode: state.issuedCode,
		joinRequests: state.joinRequests
	}),
	merge: (persisted, current) => {
		const saved = persisted;
		if (!saved || !Array.isArray(saved.people) || !Array.isArray(saved.units) || !saved.onboarding) return current;
		return {
			...current,
			viewerId: saved.viewerId ?? "",
			signedIn: saved.signedIn ?? false,
			homeMode: saved.homeMode ?? "dashboard",
			units: saved.units,
			people: saved.people,
			programs: repairPrograms(saved.programs ?? [], saved.people, saved.units),
			entries: saved.entries ?? [],
			events: saved.events ?? [],
			registrations: saved.registrations ?? [],
			onboarding: saved.onboarding,
			currency: saved.currency ?? "CAD",
			checklistDismissed: saved.checklistDismissed ?? false,
			books: saved.books ?? (saved.people.length === 0 ? "empty" : "own"),
			pendingAccount: saved.pendingAccount ?? null,
			pendingRequestId: saved.pendingRequestId ?? null,
			issuedCode: saved.issuedCode ?? null,
			joinRequests: saved.joinRequests ?? []
		};
	},
	migrate: (persisted, version) => {
		if (version < 6) return fresh();
		return persisted;
	}
}));
var NOBODY = {
	id: "",
	name: "",
	role: "member",
	bands: [],
	unitId: ""
};
function useViewer() {
	return useLedger((s) => s.people.find((p) => p.id === s.viewerId) ?? s.people[0] ?? NOBODY);
}
function applyCoordinator(state, coordinatorId, rootId) {
	if (!coordinatorId) return { people: state.people };
	const coordinator = state.people.find((person) => person.id === coordinatorId);
	if (!coordinator || !isInSubtree(state.units, rootId, coordinator.unitId)) return null;
	if (coordinator.role !== "member") return { people: state.people };
	return { people: state.people.map((person) => person.id === coordinator.id ? {
		...person,
		role: "fund_coordinator"
	} : person) };
}
function cn(...parts) {
	return twMerge(parts.filter(Boolean).join(" "));
}
function Button({ variant = "primary", className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		className: cn("inline-flex h-12 items-center justify-center gap-2 rounded-xl px-4 text-base font-medium transition-transform duration-150 active:scale-[0.98] disabled:opacity-40", variant === "primary" && "bg-accent text-accent-fg", variant === "ghost" && "border border-line bg-surface text-fg", variant === "danger" && "border border-line bg-surface text-bad", className),
		...props
	});
}
function Chip({ selected, children, onClick }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		onClick,
		className: cn("h-10 shrink-0 rounded-full px-4 text-sm font-medium", selected ? "bg-accent text-accent-fg" : "border border-line bg-surface-2 text-fg"),
		children
	});
}
function Field({ label, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
		className: "flex flex-col gap-2",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "text-sm font-medium text-muted",
			children: label
		}), children]
	});
}
function TextInput(props) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
		...props,
		className: cn("h-12 w-full rounded-xl border border-line bg-surface-2 px-4 text-base text-fg outline-none placeholder:text-subtle", props.className)
	});
}
function SelectInput(props) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
		...props,
		className: cn("h-12 w-full rounded-xl border border-line bg-surface-2 px-3 text-base text-fg", props.className)
	});
}
function BackHeader({ title, hint }) {
	const back = useLedger((s) => s.back);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
		className: "flex items-center gap-3 px-4 pt-5 pb-2",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			onClick: back,
			"aria-label": "Back",
			className: "flex size-11 items-center justify-center rounded-xl border border-line bg-surface",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "size-5" })
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "min-w-0",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "truncate text-lg font-medium",
				children: title
			}), hint ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "truncate text-sm text-muted",
				children: hint
			}) : null]
		})]
	});
}
function Keypad({ onKey }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "grid grid-cols-3 gap-2",
		children: [
			"1",
			"2",
			"3",
			"4",
			"5",
			"6",
			"7",
			"8",
			"9",
			"0",
			"back"
		].map((key) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			onClick: () => onKey(key),
			className: "h-12 rounded-xl bg-surface-2 text-lg font-medium",
			children: key === "back" ? "Delete" : key
		}, key))
	});
}
function Notice({ text, onClose }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		onClick: onClose,
		className: "w-full rounded-xl border border-line bg-surface-2 px-4 py-3 text-left text-sm text-fg",
		children: text
	});
}
//#endregion
export { setMoneyCurrency as $, fundAcceptsClaims as A, personName as B, canSeeEntry as C, deductibleOn as D, committedOn as E, isOnStep as F, pushDigit as G, prettyWhen as H, localDirectory as I, remoteSession as J, pushLedger as K, money as L, gettingStarted as M, giftsOn as N, emailOk as O, isInSubtree as P, seesAllFunds as Q, openingOn as R, canManageFund as S, churchesInScope as T, programName as U, prettyDate as V, pullLedger as W, roleLabel as X, resolveInvite as Y, searchChurches as Z, TextInput as _, Chip as a, todayISO as at, canAddFund as b, EXPENSE_CATEGORIES as c, unitKindLabel as ct, Keypad as d, visibleEntries as dt, signInWithPassword as et, LEVELS as f, visiblePeople as ft, SelectInput as g, ROLES as h, CURRENCIES as i, supabaseConfigured as it, fundConfigValid as j, entryPerson as k, Field as l, useLedger as lt, ORG as m, visibleUnits as mt, BackHeader as n, signedMoney as nt, DEMO_PLACE as o, treasurerCovers as ot, Notice as p, visiblePrograms as pt, queueFor as q, Button as r, stampSession as rt, DEMO_TITLE as s, unitDepth as st, BANDS as t, signUpWithPassword as tt, INCOME_CATEGORIES as u, useViewer as ut, approvalChain as v, canSeeProgram as w, canDecide as x, canAddChurch as y, pendingOn as z };
