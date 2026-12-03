import { x as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as create, t as persist } from "../_libs/zustand.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/ui-BeURcYrJ.js
var import_jsx_runtime = require_jsx_runtime();
var ORG = "Jesus Youth Ontario";
var BANDS = [
	"Youth",
	"Formation",
	"Outreach",
	"Family"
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
function seedPeople() {
	return [
		{
			id: ADMIN_ID,
			name: "Amelia Costa",
			role: "admin",
			bands: [...BANDS]
		},
		{
			id: "daniel",
			name: "Daniel Mathew",
			role: "member",
			bands: ["Youth", "Formation"]
		},
		{
			id: "sara",
			name: "Sara Joseph",
			role: "member",
			bands: ["Outreach"]
		}
	];
}
function seedPrograms() {
	return [
		{
			id: "retreat",
			name: "Youth Retreat",
			band: "Youth",
			budget: 8e5
		},
		{
			id: "hs30",
			name: "HS30 Challenge",
			band: "Formation",
			budget: 25e4
		},
		{
			id: "outreach",
			name: "Parish Outreach",
			band: "Outreach",
			budget: 1e5
		},
		{
			id: "family",
			name: "Family Day",
			band: "Family",
			budget: 3e5
		}
	];
}
function seedEntries() {
	return [
		{
			id: "e1",
			kind: "income",
			amount: 94e4,
			programId: null,
			category: "Donation",
			note: "Fall donor gifts",
			date: "2026-11-02",
			status: "posted",
			personId: ADMIN_ID,
			reviewNote: "",
			externalName: "",
			taxDeductible: false
		},
		{
			id: "e2",
			kind: "income",
			amount: 32e4,
			programId: "retreat",
			category: "Registration",
			note: "Retreat registrations",
			date: "2026-11-12",
			status: "posted",
			personId: ADMIN_ID,
			reviewNote: "",
			externalName: "",
			taxDeductible: false
		},
		{
			id: "e3",
			kind: "income",
			amount: 115e3,
			programId: "hs30",
			category: "Offering",
			note: "HS30 contributions",
			date: "2026-11-18",
			status: "posted",
			personId: ADMIN_ID,
			reviewNote: "",
			externalName: "",
			taxDeductible: false
		},
		{
			id: "e4",
			kind: "expense",
			amount: 42e4,
			programId: "retreat",
			category: "Venue",
			note: "Venue deposit",
			date: "2026-11-20",
			status: "posted",
			personId: ADMIN_ID,
			reviewNote: "",
			externalName: "",
			taxDeductible: false
		},
		{
			id: "e5",
			kind: "expense",
			amount: 1e5,
			programId: "retreat",
			category: "Travel",
			note: "Speaker travel",
			date: "2026-11-28",
			status: "posted",
			personId: ADMIN_ID,
			reviewNote: "",
			externalName: "",
			taxDeductible: false
		},
		{
			id: "e6",
			kind: "expense",
			amount: 38e3,
			programId: "hs30",
			category: "Printing",
			note: "Challenge booklets",
			date: "2026-11-22",
			status: "posted",
			personId: ADMIN_ID,
			reviewNote: "",
			externalName: "",
			taxDeductible: false
		},
		{
			id: "e7",
			kind: "expense",
			amount: 12e3,
			programId: "outreach",
			category: "Food",
			note: "Welcome table snacks",
			date: "2026-11-29",
			status: "posted",
			personId: ADMIN_ID,
			reviewNote: "",
			externalName: "",
			taxDeductible: false
		},
		{
			id: "e8",
			kind: "expense",
			amount: 64e3,
			programId: "retreat",
			category: "Travel",
			note: "Bus charter for Saturday",
			date: "2026-12-01",
			status: "pending",
			personId: "daniel",
			reviewNote: "",
			externalName: "",
			taxDeductible: false
		},
		{
			id: "e9",
			kind: "expense",
			amount: 8500,
			programId: "hs30",
			category: "Supplies",
			note: "Notebooks for the 30 days",
			date: "2026-12-02",
			status: "pending",
			personId: "daniel",
			reviewNote: "",
			externalName: "",
			taxDeductible: false
		},
		{
			id: "e10",
			kind: "expense",
			amount: 4600,
			programId: "outreach",
			category: "Printing",
			note: "Parish flyers",
			date: "2026-12-02",
			status: "changes",
			personId: "sara",
			reviewNote: "Add the print shop name so we can match the receipt.",
			externalName: "",
			taxDeductible: false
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
function prettyDate(iso) {
	const [y, m, d] = iso.split("-").map(Number);
	if (!y || !m || !d) return iso;
	return new Date(y, m - 1, d).toLocaleDateString("en-CA", {
		month: "short",
		day: "numeric"
	});
}
function pushDigit(cents, key) {
	if (key === "back") return Math.floor(cents / 10);
	const next = cents * 10 + Number(key);
	if (next > 99999999) return cents;
	return next;
}
function blankEntry(partial) {
	return {
		externalName: "",
		taxDeductible: false,
		...partial
	};
}
function fresh() {
	return {
		viewerId: ADMIN_ID,
		people: seedPeople(),
		programs: seedPrograms(),
		entries: seedEntries()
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
		view: { name: "home" },
		history: [],
		notice: null
	}),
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
			notice: draft.kind === "income" ? "Gift recorded." : "Expense posted.",
			...nav
		});
	},
	submitRequest: (draft) => {
		const entry = blankEntry({
			id: uid(),
			...draft,
			kind: "expense",
			status: "pending",
			personId: get().viewerId,
			reviewNote: ""
		});
		const nav = pop(get);
		set({
			entries: [entry, ...get().entries],
			notice: "Sent to the treasurer for approval.",
			...nav
		});
	},
	resubmit: (id, draft) => {
		const nav = pop(get);
		set({
			entries: get().entries.map((entry) => entry.id === id ? {
				...entry,
				...draft,
				kind: "expense",
				status: "pending",
				reviewNote: ""
			} : entry),
			notice: "Updated and sent back for approval.",
			...nav
		});
	},
	approve: (id) => {
		const nav = pop(get);
		set({
			entries: get().entries.map((entry) => entry.id === id ? {
				...entry,
				status: "posted",
				reviewNote: ""
			} : entry),
			notice: "Approved and disbursed. The program budget now includes it.",
			...nav
		});
	},
	reject: (id) => {
		const nav = pop(get);
		set({
			entries: get().entries.map((entry) => entry.id === id ? {
				...entry,
				status: "rejected"
			} : entry),
			notice: "Request declined. Nothing was taken from the budget.",
			...nav
		});
	},
	requestChanges: (id, note) => {
		const nav = pop(get);
		set({
			entries: get().entries.map((entry) => entry.id === id ? {
				...entry,
				status: "changes",
				reviewNote: note
			} : entry),
			notice: "Sent back for a clearer note.",
			...nav
		});
	},
	invite: (name, bands) => {
		const person = {
			id: uid(),
			name: name.trim(),
			role: "member",
			bands
		};
		set({
			people: [...get().people, person],
			notice: `${person.name} can open Steward and submit against those bands.`,
			view: { name: "home" },
			history: [],
			viewerId: person.id
		});
	},
	addProgram: (name, band, budget) => {
		const program = {
			id: uid(),
			name: name.trim(),
			band,
			budget
		};
		set({
			programs: [...get().programs, program],
			notice: `${program.name} is open. Copy the donate link or the expense link.`,
			view: {
				name: "program",
				id: program.id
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
			externalName: draft.externalName.trim()
		}), ...get().entries] });
	},
	reset: () => set({
		...fresh(),
		view: { name: "home" },
		history: [],
		notice: "Sample books restored."
	})
}), {
	name: "steward-ledger-v1",
	version: 2,
	skipHydration: true,
	partialize: (state) => ({
		viewerId: state.viewerId,
		people: state.people,
		programs: state.programs,
		entries: state.entries
	}),
	migrate: (persisted) => {
		const state = persisted;
		if (!state?.entries || !state.people || !state.programs || !state.viewerId) return persisted;
		return {
			viewerId: state.viewerId,
			people: state.people,
			programs: state.programs,
			entries: state.entries.map((entry) => ({
				...entry,
				externalName: entry.externalName ?? "",
				taxDeductible: entry.taxDeductible ?? false
			}))
		};
	}
}));
function useViewer() {
	return useLedger((s) => s.people.find((p) => p.id === s.viewerId) ?? s.people[0]);
}
function canSeeProgram(person, program) {
	return person.role === "admin" || person.bands.includes(program.band);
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
export { useLedger as _, Field as a, Notice as c, canSeeProgram as d, money as f, todayISO as g, signedMoney as h, EXPENSE_CATEGORIES as i, ORG as l, pushDigit as m, Button as n, INCOME_CATEGORIES as o, prettyDate as p, Chip as r, Keypad as s, BANDS as t, TextInput as u, useViewer as v };
