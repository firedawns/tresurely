import { x as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { l as ArrowLeft } from "../_libs/lucide-react.mjs";
import { n as create, t as persist } from "../_libs/zustand.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/ui-dtL1gt9P.js
var import_jsx_runtime = require_jsx_runtime();
var ORG = "St. Brigid Parish";
var ORG_PLACE = "Toronto";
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
var ROLES = [
	"member",
	"fund_approver",
	"treasurer",
	"admin"
];
function receiptSvg(title, amount) {
	const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="360"><rect width="640" height="360" fill="#f4f1ea"/><rect x="28" y="28" width="584" height="304" fill="none" stroke="#1e201b" stroke-width="3"/><text x="52" y="92" font-family="Georgia, serif" font-size="28" fill="#141510">${title}</text><text x="52" y="156" font-family="Georgia, serif" font-size="48" fill="#141510">${amount}</text><text x="52" y="214" font-family="sans-serif" font-size="18" fill="#6f6b62">St. Brigid Parish · sample receipt</text><text x="52" y="252" font-family="sans-serif" font-size="16" fill="#6f6b62">Demo only. Not a real invoice.</text></svg>`;
	return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}
function seedPeople() {
	const all = [...BANDS];
	return [
		{
			id: ADMIN_ID,
			name: "Amelia Costa",
			role: "admin",
			bands: all
		},
		{
			id: TREASURER_ID,
			name: "Thomas Reid",
			role: "treasurer",
			bands: all
		},
		{
			id: "daniel",
			name: "Daniel Mathew",
			role: "fund_approver",
			bands: ["Youth", "Facilities"]
		},
		{
			id: "priya",
			name: "Priya Nair",
			role: "fund_approver",
			bands: ["Youth", "Outreach"]
		},
		{
			id: "sara",
			name: "Sara Joseph",
			role: "fund_approver",
			bands: ["Outreach", "Facilities"]
		},
		{
			id: "helen",
			name: "Helen Okonkwo",
			role: "fund_approver",
			bands: ["Facilities", "Outreach"]
		},
		{
			id: "jonah",
			name: "Jonah Lee",
			role: "member",
			bands: ["Youth"]
		},
		{
			id: "grace",
			name: "Grace Fernandes",
			role: "member",
			bands: ["Outreach", "Facilities"]
		}
	];
}
function seedPrograms() {
	return [
		{
			id: "youth",
			name: "Youth Ministry",
			band: "Youth",
			budget: 8e5,
			primary: {
				approverId: "daniel",
				backupId: "priya"
			},
			extraLevels: []
		},
		{
			id: "outreach",
			name: "Parish Outreach",
			band: "Outreach",
			budget: 45e4,
			primary: {
				approverId: "sara",
				backupId: "helen"
			},
			extraLevels: [{
				approverId: "priya",
				backupId: "daniel"
			}]
		},
		{
			id: "facilities",
			name: "Building Care",
			band: "Facilities",
			budget: 12e5,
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
		}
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
			paidNote: null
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
		blurb: "Bring a dish to share. Families sign up with a headcount so the hall can set tables."
	}, {
		id: "retreat",
		title: "Youth winter retreat",
		date: "2027-01-17",
		time: "09:00",
		place: "Queen of Apostles centre",
		blurb: "One night away for the youth group. Register yourself and say if a parent is coming along."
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
var cad = new Intl.NumberFormat("en-CA", {
	style: "currency",
	currency: "CAD"
});
function money(cents) {
	return cad.format(cents / 100);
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
/** Fund approver, up to two optional levels, then the treasurer. */
function approvalChain(program) {
	const extra = program.extraLevels.slice(0, 2);
	return [
		{
			label: "Fund approver",
			kind: "fund",
			slot: program.primary
		},
		...extra.map((slot, index) => ({
			label: index === 0 ? "Second approver" : "Third approver",
			kind: "fund",
			slot
		})),
		{
			label: "Treasurer",
			kind: "treasurer",
			slot: null
		}
	];
}
function slotValid(slot, people) {
	if (!slot?.approverId || !slot.backupId) return false;
	if (slot.approverId === slot.backupId) return false;
	const ids = new Set(people.map((person) => person.id));
	return ids.has(slot.approverId) && ids.has(slot.backupId);
}
function fundConfigValid(program, people) {
	if (!slotValid(program.primary, people)) return false;
	if (program.extraLevels.length > 2) return false;
	return program.extraLevels.every((slot) => slotValid(slot, people));
}
/** Whether this person may approve, send back, or decline the claim at its current step. */
function canDecide(person, entry, program) {
	if (entry.kind !== "expense") return {
		ok: false,
		reason: "Gifts are not claims."
	};
	if (entry.status !== "pending") return {
		ok: false,
		reason: "This claim is not waiting for a decision."
	};
	const step = approvalChain(program)[entry.stepIndex];
	if (!step) return {
		ok: false,
		reason: "This claim has no approval step."
	};
	if (step.kind === "treasurer") {
		if (person.role !== "treasurer") return {
			ok: false,
			reason: "Waiting on the treasurer."
		};
		if (person.id === entry.personId) return {
			ok: false,
			reason: "The treasurer cannot approve their own claim."
		};
		return { ok: true };
	}
	const slot = step.slot;
	if (!slot?.approverId || !slot.backupId) return {
		ok: false,
		reason: "This step needs an approver and a backup."
	};
	if (!(person.id === slot.approverId || person.id === slot.backupId)) return {
		ok: false,
		reason: "Waiting on the assigned approver."
	};
	if (person.id === entry.personId) return {
		ok: false,
		reason: "An approver cannot approve their own claim."
	};
	return { ok: true };
}
function isOnStep(person, entry, program) {
	if (entry.kind !== "expense" || entry.status !== "pending") return false;
	const step = approvalChain(program)[entry.stepIndex];
	if (!step) return false;
	if (step.kind === "treasurer") return person.role === "treasurer";
	const slot = step.slot;
	if (!slot) return false;
	return person.id === slot.approverId || person.id === slot.backupId;
}
/** Claims sitting on a step this person is assigned to. Own claims are blocked, not actionable. */
function queueFor(person, entries, programs) {
	const actionable = [];
	const blocked = [];
	for (const entry of entries) {
		if (!entry.programId) continue;
		const program = programs.find((item) => item.id === entry.programId);
		if (!program || !isOnStep(person, entry, program)) continue;
		if (canDecide(person, entry, program).ok) actionable.push(entry);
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
		if (!isPosted(entry) || entry.kind !== "income" || entry.programId !== programId) return sum;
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
	if (role === "treasurer") return "Treasurer";
	if (role === "admin") return "Admin";
	return "Member";
}
function seesAllFunds(person) {
	return person.role === "admin" || person.role === "treasurer";
}
function visiblePrograms(person, programs) {
	if (seesAllFunds(person)) return programs;
	return programs.filter((program) => person.bands.includes(program.band) || assignedToFund(person, program));
}
function assignedToFund(person, program) {
	const ids = [program.primary.approverId, program.primary.backupId];
	for (const level of program.extraLevels) ids.push(level.approverId, level.backupId);
	return ids.includes(person.id);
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
		viewerId: ADMIN_ID,
		signedIn: false,
		homeMode: "dashboard",
		people: seedPeople(),
		programs: seedPrograms(),
		entries: seedEntries(),
		events: seedEvents(),
		registrations: seedRegistrations()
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
function findClaim(state, id) {
	const entry = state.entries.find((item) => item.id === id);
	const person = state.people.find((item) => item.id === state.viewerId);
	const program = state.programs.find((item) => item.id === entry?.programId);
	if (!entry || !person || !program) return null;
	return {
		entry,
		program,
		person
	};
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
	signIn: (id) => set({
		viewerId: id,
		signedIn: true,
		view: { name: "home" },
		history: [],
		notice: null
	}),
	signOut: () => set({
		signedIn: false,
		view: { name: "home" },
		history: [],
		notice: null
	}),
	setHomeMode: (homeMode) => set({ homeMode }),
	dismissNotice: () => set({ notice: null }),
	postEntry: (draft) => {
		const personId = get().viewerId;
		const entry = blankEntry({
			id: uid(),
			...draft,
			status: "posted",
			personId,
			reviewNote: ""
		});
		const nav = pop(get);
		set({
			entries: [entry, ...get().entries],
			notice: draft.kind === "income" ? "Gift recorded in the parish books." : "Expense posted.",
			...nav
		});
	},
	submitRequest: (draft) => {
		const personId = get().viewerId;
		const entry = blankEntry({
			id: uid(),
			...draft,
			kind: "expense",
			status: "pending",
			personId,
			reviewNote: "",
			stepIndex: 0,
			timeline: [eventStamp(personId, "submitted", draft.note, "Submitted")]
		});
		const nav = pop(get);
		set({
			entries: [entry, ...get().entries],
			notice: "Claim sent to the fund approver.",
			...nav
		});
	},
	resubmit: (id, draft) => {
		const personId = get().viewerId;
		const nav = pop(get);
		set({
			entries: get().entries.map((entry) => entry.id === id ? {
				...entry,
				...draft,
				kind: "expense",
				status: "pending",
				reviewNote: "",
				stepIndex: 0,
				paidNote: null,
				timeline: [...entry.timeline, eventStamp(personId, "resubmitted", draft.note, "Resubmitted")]
			} : entry),
			notice: "Updated and sent back to the first approver.",
			...nav
		});
	},
	approveStep: (id, comment) => {
		const state = get();
		const found = findClaim(state, id);
		if (!found) return;
		const gate = canDecide(found.person, found.entry, found.program);
		if (!gate.ok) {
			set({ notice: gate.reason });
			return;
		}
		const steps = approvalChain(found.program);
		const step = steps[found.entry.stepIndex];
		const last = found.entry.stepIndex >= steps.length - 1;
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
		const gate = canDecide(found.person, found.entry, found.program);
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
		const gate = canDecide(found.person, found.entry, found.program);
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
		if (!person || !entry) return;
		if (person.role !== "treasurer") {
			set({ notice: "Only the treasurer marks a claim paid." });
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
			notice: "Marked as paid. The money still moved outside Steward."
		});
	},
	invite: (name, role, bands) => {
		const person = {
			id: uid(),
			name: name.trim(),
			role,
			bands
		};
		set({
			people: [...get().people, person],
			notice: `${person.name} added as ${roleLabel(role)}. Switch person to open Steward as them.`
		});
	},
	updatePerson: (id, patch) => {
		const people = get().people;
		const nextRole = patch.role;
		if (nextRole && nextRole !== "admin") {
			if (people.filter((person) => person.role === "admin" && person.id !== id).length === 0 && people.find((person) => person.id === id)?.role === "admin") {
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
	addProgram: (name, band, budget, primary, extraLevels) => {
		const draft = {
			primary,
			extraLevels: extraLevels.slice(0, 2)
		};
		if (!fundConfigValid(draft, get().people)) {
			set({ notice: "Each level needs an approver and a different backup." });
			return;
		}
		const program = {
			id: uid(),
			name: name.trim(),
			band,
			budget,
			...draft
		};
		set({
			programs: [...get().programs, program],
			notice: `${program.name} is open.`,
			view: {
				name: "program",
				id: program.id
			},
			history: []
		});
	},
	updateProgram: (id, patch) => {
		const current = get().programs.find((program) => program.id === id);
		if (!current) return;
		const next = {
			...current,
			...patch,
			name: patch.name?.trim() || current.name,
			extraLevels: (patch.extraLevels ?? current.extraLevels).slice(0, 2)
		};
		if (!fundConfigValid(next, get().people)) {
			set({ notice: "Each level needs an approver and a different backup." });
			return;
		}
		set({
			programs: get().programs.map((program) => program.id === id ? next : program),
			notice: "Fund saved.",
			view: {
				name: "program",
				id
			},
			history: []
		});
	},
	recordGift: (programId, draft) => {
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
	},
	register: (eventId, headcount, note) => {
		const personId = get().viewerId;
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
	reset: () => {
		const signedIn = get().signedIn;
		const homeMode = get().homeMode;
		const viewerId = get().people.some((person) => person.id === get().viewerId) ? get().viewerId : ADMIN_ID;
		set({
			...fresh(),
			signedIn,
			homeMode,
			viewerId,
			view: { name: "home" },
			history: [],
			notice: "Sample parish restored."
		});
	}
}), {
	name: "steward-ledger-v1",
	version: 3,
	skipHydration: true,
	partialize: (state) => ({
		viewerId: state.viewerId,
		signedIn: state.signedIn,
		homeMode: state.homeMode,
		people: state.people,
		programs: state.programs,
		entries: state.entries,
		events: state.events,
		registrations: state.registrations
	}),
	merge: (persisted, current) => {
		const saved = persisted;
		if (!saved?.people || !saved.programs || !saved.entries || !saved.viewerId) return current;
		return {
			...current,
			viewerId: saved.viewerId,
			signedIn: saved.signedIn ?? false,
			homeMode: saved.homeMode ?? "dashboard",
			people: saved.people,
			programs: saved.programs,
			entries: saved.entries,
			events: saved.events ?? seedEvents(),
			registrations: saved.registrations ?? []
		};
	},
	migrate: (persisted, version) => {
		if (version < 3) return fresh();
		return persisted;
	}
}));
function useViewer() {
	return useLedger((s) => s.people.find((p) => p.id === s.viewerId) ?? s.people[0]);
}
function canSeeProgram(person, program) {
	if (person.role === "admin" || person.role === "treasurer") return true;
	if (person.bands.includes(program.band)) return true;
	const ids = [program.primary.approverId, program.primary.backupId];
	for (const level of program.extraLevels) ids.push(level.approverId, level.backupId);
	return ids.includes(person.id);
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
export { pushDigit as A, isOnStep as C, prettyDate as D, personName as E, todayISO as F, useLedger as I, useViewer as L, roleLabel as M, seesAllFunds as N, prettyWhen as O, signedMoney as P, visiblePrograms as R, giftsOn as S, pendingOn as T, canSeeProgram as _, EXPENSE_CATEGORIES as a, entryPerson as b, Keypad as c, ORG_PLACE as d, ROLES as f, canDecide as g, approvalChain as h, Chip as i, queueFor as j, programName as k, Notice as l, TextInput as m, BackHeader as n, Field as o, SelectInput as p, Button as r, INCOME_CATEGORIES as s, BANDS as t, ORG as u, committedOn as v, money as w, fundConfigValid as x, deductibleOn as y };
