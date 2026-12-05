import { i as __toESM } from "../_runtime.mjs";
import { J as require_react, S as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as Landmark, c as Calendar, i as Menu, o as Inbox, r as Receipt, s as House, t as Users } from "../_libs/lucide-react.mjs";
import { a as browserPathPrefix, o as combinePathPrefix } from "./router-BbaB7m0D.mjs";
import { $ as setMoneyCurrency, B as personName, C as canSeeEntry, D as deductibleOn, E as committedOn, F as isOnStep, G as pushDigit, H as prettyWhen, I as localDirectory, J as remoteSession, K as pushLedger, L as money, M as gettingStarted, N as giftsOn, O as emailOk, P as isInSubtree, Q as seesAllFunds, R as openingOn, S as canManageFund, T as churchesInScope, U as programName, V as prettyDate, W as pullLedger, X as roleLabel, Z as searchChurches, _ as TextInput, a as Chip, at as todayISO, b as canAddFund, c as EXPENSE_CATEGORIES, ct as unitKindLabel, d as Keypad, dt as visibleEntries, et as signInWithPassword, f as LEVELS, ft as visiblePeople, g as SelectInput, h as ROLES, i as CURRENCIES, it as supabaseConfigured, j as fundConfigValid, k as entryPerson, l as Field, lt as useLedger, m as ORG, mt as visibleUnits, n as BackHeader, nt as signedMoney, o as DEMO_PLACE, ot as treasurerCovers, p as Notice, pt as visiblePrograms, q as queueFor, r as Button, rt as stampSession, s as DEMO_TITLE, st as unitDepth, t as BANDS, tt as signUpWithPassword, u as INCOME_CATEGORIES, ut as useViewer, v as approvalChain, w as canSeeProgram, x as canDecide, y as canAddChurch, z as pendingOn } from "./ui-DWmQ4zWf.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-BPr9qoEt.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function EventsScreen({ tab = false }) {
	const events = useLedger((s) => s.events);
	const units = useLedger((s) => s.units);
	const registrations = useLedger((s) => s.registrations);
	const viewer = useViewer();
	const go = useLedger((s) => s.go);
	const sorted = events.filter((event) => isInSubtree(units, viewer.unitId, event.unitId)).sort((a, b) => a.date.localeCompare(b.date));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [tab ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
		className: "px-4 pt-6",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm text-muted",
			children: ORG
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "text-lg font-medium",
			children: "Events"
		})]
	}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BackHeader, {
		title: "Events",
		hint: "Register with a headcount"
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex flex-col gap-3 px-4 pt-3",
		children: sorted.map((event) => {
			const seats = registrations.filter((row) => row.eventId === event.id).reduce((sum, row) => sum + row.headcount, 0);
			return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: () => go({
					name: "event",
					id: event.id
				}),
				className: "rounded-3xl bg-surface p-4 text-left",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-sm text-muted",
						children: [
							prettyDate(event.date, true),
							" · ",
							event.time
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 font-medium",
						children: event.title
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted",
						children: event.place
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-2 text-sm text-muted",
						children: [seats, " people registered"]
					})
				]
			}, event.id);
		})
	})] });
}
function EventScreen({ id }) {
	const event = useLedger((s) => s.events.find((item) => item.id === id));
	const units = useLedger((s) => s.units);
	const registrations = useLedger((s) => s.registrations);
	const people = useLedger((s) => s.people);
	const register = useLedger((s) => s.register);
	const cancel = useLedger((s) => s.cancelRegistration);
	const viewer = useViewer();
	const mine = registrations.find((row) => row.eventId === id && row.personId === viewer.id);
	const [headcount, setHeadcount] = (0, import_react.useState)(mine ? String(mine.headcount) : "1");
	const [note, setNote] = (0, import_react.useState)(mine?.note ?? "");
	const staff = viewer.role === "admin" || viewer.role === "treasurer";
	const rows = registrations.filter((row) => row.eventId === id);
	if (!event || !isInSubtree(units, viewer.unitId, event.unitId)) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BackHeader, { title: "Event" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "px-4 py-8 text-sm text-muted",
		children: "That event is not in your church."
	})] });
	const count = Number(headcount);
	const ready = Number.isFinite(count) && count >= 1 && count <= 20;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BackHeader, {
		title: event.title,
		hint: `${prettyDate(event.date, true)} · ${event.time}`
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-4 px-4 pt-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-3xl bg-surface p-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted",
					children: event.place
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2",
					children: event.blurb
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				className: "flex flex-col gap-4",
				onSubmit: (submit) => {
					submit.preventDefault();
					if (!ready) return;
					register(event.id, count, note);
				},
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Headcount, including you",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
							inputMode: "numeric",
							value: headcount,
							onChange: (change) => setHeadcount(change.target.value)
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Note for the organizers",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
							value: note,
							onChange: (change) => setNote(change.target.value),
							placeholder: "Bringing a salad"
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "submit",
						disabled: !ready,
						children: mine ? "Update registration" : "Register"
					}),
					mine ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "button",
						variant: "ghost",
						onClick: () => cancel(mine.id),
						children: "Cancel my registration"
					}) : null
				]
			}),
			staff ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "flex flex-col gap-2 pb-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-sm font-medium text-muted",
						children: "Registrations"
					}),
					rows.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted",
						children: "No one has registered yet."
					}) : null,
					rows.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-baseline justify-between gap-3 rounded-2xl px-1 py-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block font-medium",
								children: personName(people, row.personId)
							}), row.note ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block truncate text-sm text-muted",
								children: row.note
							}) : null]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "tabular-nums",
							children: row.headcount
						})]
					}, row.id))
				]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "pb-4 text-sm text-muted",
				children: [rows.reduce((sum, row) => sum + row.headcount, 0), " people are registered. The list of names is for the admin and the treasurer."]
			})
		]
	})] });
}
function fundHomes(viewer, units) {
	const churches = churchesInScope(viewer, units);
	const own = units.find((unit) => unit.id === viewer.unitId);
	if (own && own.kind !== "church" && !churches.some((unit) => unit.id === own.id)) return [...churches, own];
	return churches.length > 0 ? churches : own ? [own] : [];
}
function ChurchChips({ value, onChange }) {
	const viewer = useViewer();
	const units = useLedger((s) => s.units);
	const churches = churchesInScope(viewer, units);
	if (churches.length < 2) return null;
	const home = units.find((unit) => unit.id === viewer.unitId);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex gap-2 overflow-x-auto px-4 pb-1",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
			selected: value === "all",
			onClick: () => onChange("all"),
			children: home ? `All ${home.name}` : "All"
		}), churches.map((church) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
			selected: value === church.id,
			onClick: () => onChange(church.id),
			children: church.name
		}, church.id))]
	});
}
function OrgTreeScreen() {
	const viewer = useViewer();
	const units = useLedger((s) => s.units);
	const programs = useLedger((s) => s.programs);
	const entries = useLedger((s) => s.entries);
	const people = useLedger((s) => s.people);
	const go = useLedger((s) => s.go);
	const home = units.find((unit) => unit.id === viewer.unitId);
	const visible = visibleUnits(viewer, units);
	const funds = visiblePrograms(viewer, programs, units);
	const rows = visibleEntries(viewer, entries, programs, units);
	const rootDepth = unitDepth(units, viewer.unitId);
	const ordered = [...visible].sort((a, b) => unitDepth(units, a.id) - unitDepth(units, b.id) || a.name.localeCompare(b.name));
	const gifts = rows.reduce((sum, entry) => entry.kind === "income" && entry.status === "posted" ? sum + entry.amount : sum, 0);
	const approved = rows.reduce((sum, entry) => entry.kind === "expense" && (entry.status === "approved" || entry.status === "posted") ? sum + entry.amount : sum, 0);
	if (!canAddChurch(viewer)) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BackHeader, { title: "Org tree" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "px-4 py-8 text-sm text-muted",
		children: "The org tree is for the treasurer of this level."
	})] });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BackHeader, {
		title: "Org tree",
		hint: "Your level, and everything under it"
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-4 px-4 pt-3 pb-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-3xl bg-surface p-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-sm text-muted",
						children: ["Consolidated · ", home?.name]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-display mt-2 text-4xl leading-none tracking-tight tabular-nums",
						children: money(gifts)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-3 text-sm text-muted",
						children: [
							"Gifts on the books. ",
							money(approved),
							" in approved claims, paid outside the app. A level above you stays hidden, and so do sibling regions."
						]
					})
				]
			}),
			funds.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "rounded-3xl border border-line px-4 py-4 text-sm text-muted",
				children: [
					"No funds under ",
					home?.name ?? "this level",
					" yet. Add a fund, or add a church and let its leader open one."
				]
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-2 gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					onClick: () => go({
						name: "fund",
						id: "new"
					}),
					children: "Add fund"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "ghost",
					onClick: () => go({ name: "church" }),
					children: "Add church"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
				className: "flex flex-col",
				children: ordered.map((unit) => {
					const depth = Math.max(0, unitDepth(units, unit.id) - rootDepth);
					const pad = [
						"pl-0",
						"pl-4",
						"pl-8",
						"pl-12",
						"pl-16"
					][Math.min(depth, 4)];
					const lead = people.find((person) => person.unitId === unit.id && (person.role === "treasurer" || person.role === "church_leader")) ?? people.find((person) => person.unitId === unit.id && person.role === "admin");
					const here = funds.filter((program) => program.unitId === unit.id);
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: `${pad} border-l border-line py-2`,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-muted",
								children: unitKindLabel(unit.kind)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-medium",
								children: unit.name
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-muted",
								children: lead ? `${lead.name} · ${lead.role === "church_leader" ? "Church leader" : lead.role === "admin" ? "Admin" : "Treasurer"}` : "No lead named"
							}),
							here.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "mt-2 flex flex-col gap-2",
								children: here.map((program) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => go({
										name: "program",
										id: program.id
									}),
									className: "flex w-full items-center justify-between gap-3 rounded-2xl bg-surface px-3 py-2 text-left",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "block text-sm font-medium",
										children: program.name
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-sm text-muted",
										children: program.closed ? "Closed" : program.band
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-sm tabular-nums",
										children: money(committedOn(entries, program.id))
									})]
								}) }, program.id))
							}) : null
						]
					}, unit.id);
				})
			})
		]
	})] });
}
function AddChurchScreen() {
	const viewer = useViewer();
	const units = useLedger((s) => s.units);
	const people = useLedger((s) => s.people);
	const addChurch = useLedger((s) => s.addChurch);
	const home = units.find((unit) => unit.id === viewer.unitId);
	const [name, setName] = (0, import_react.useState)("");
	const [mode, setMode] = (0, import_react.useState)("new");
	const [leaderId, setLeaderId] = (0, import_react.useState)("");
	const [leaderName, setLeaderName] = (0, import_react.useState)("");
	const choices = people.filter((person) => isInSubtree(units, viewer.unitId, person.unitId) && person.id !== viewer.id && person.role !== "treasurer" && person.role !== "admin");
	if (!canAddChurch(viewer)) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BackHeader, { title: "Add church" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "px-4 py-8 text-sm text-muted",
		children: "Only a treasurer adds a church under their own level."
	})] });
	const ready = name.trim().length > 0 && (mode === "new" ? leaderName.trim().length > 0 : leaderId.length > 0);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BackHeader, {
		title: "Add church",
		hint: home ? `Under ${home.name}` : "Under your level"
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
		className: "flex flex-col gap-4 px-4 pt-3 pb-6",
		onSubmit: (event) => {
			event.preventDefault();
			if (!ready) return;
			addChurch(mode === "existing" ? {
				name,
				leaderId
			} : {
				name,
				leaderName
			});
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-sm text-muted",
				children: [
					"The new church sits under ",
					home?.name,
					". Its church leader signs in with no password and can open funds for that church only."
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
				label: "Church name",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
					value: name,
					onChange: (event) => setName(event.target.value),
					placeholder: "St. Mark"
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
					selected: mode === "new",
					onClick: () => setMode("new"),
					children: "New person"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
					selected: mode === "existing",
					onClick: () => setMode("existing"),
					children: "Someone already here"
				})]
			}),
			mode === "new" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
				label: "Church leader",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
					value: leaderName,
					onChange: (event) => setLeaderName(event.target.value),
					placeholder: "Leah Thomas"
				})
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
				label: "Church leader",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectInput, {
					value: leaderId,
					onChange: (event) => setLeaderId(event.target.value),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
						value: "",
						children: "Choose a person"
					}), choices.map((person) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
						value: person.id,
						children: person.name
					}, person.id))]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				type: "submit",
				disabled: !ready,
				children: "Add church"
			})
		]
	})] });
}
var emptySlot = () => ({
	approverId: "",
	backupId: ""
});
function FundEditScreen({ id }) {
	const viewer = useViewer();
	const existing = useLedger((s) => s.programs.find((program) => program.id === id));
	const people = useLedger((s) => s.people);
	const units = useLedger((s) => s.units);
	const addProgram = useLedger((s) => s.addProgram);
	const updateProgram = useLedger((s) => s.updateProgram);
	const addUnitPerson = useLedger((s) => s.addUnitPerson);
	const creating = id === "new";
	const homes = fundHomes(viewer, units);
	const [name, setName] = (0, import_react.useState)(existing?.name ?? "");
	const [purpose, setPurpose] = (0, import_react.useState)(existing?.purpose ?? "");
	const [band, setBand] = (0, import_react.useState)(existing?.band ?? BANDS[0]);
	const [budget, setBudget] = (0, import_react.useState)(existing ? String(existing.budget / 100) : "");
	const [unitId, setUnitId] = (0, import_react.useState)(existing?.unitId ?? (viewer.role === "church_leader" ? viewer.unitId : homes[0]?.id ?? viewer.unitId));
	const [primary, setPrimary] = (0, import_react.useState)(existing?.primary ?? emptySlot());
	const [extra, setExtra] = (0, import_react.useState)(existing?.extraLevels ?? []);
	const [coordinatorId, setCoordinatorId] = (0, import_react.useState)(existing?.coordinatorId ?? "");
	const [memberIds, setMemberIds] = (0, import_react.useState)(existing?.memberIds ?? []);
	const [closed, setClosed] = (0, import_react.useState)(existing?.closed ?? false);
	const [newbie, setNewbie] = (0, import_react.useState)("");
	const [newbieRole, setNewbieRole] = (0, import_react.useState)("fund_approver");
	if (!(creating ? canAddFund(viewer) : Boolean(existing && canManageFund(viewer, existing, units)))) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BackHeader, { title: "Fund" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "px-4 py-8 text-sm text-muted",
		children: "You cannot change funds outside your church."
	})] });
	if (!creating && !existing) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BackHeader, { title: "Fund" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "px-4 py-8 text-sm text-muted",
		children: "That fund is not in the books."
	})] });
	const roster = people.filter((person) => person.unitId === unitId);
	const cents = Math.round(Number(budget) * 100);
	const draft = {
		primary,
		extraLevels: extra
	};
	const valid = name.trim().length > 0 && purpose.trim().length > 0 && Number.isFinite(cents) && cents > 0 && fundConfigValid(draft, people);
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
			memberIds
		};
		if (creating) addProgram(shared);
		else updateProgram(id, {
			...shared,
			closed
		});
	}
	function addPerson() {
		const created = addUnitPerson(newbie, newbieRole, unitId);
		if (!created) return;
		if (!primary.approverId) setPrimary((slot) => ({
			...slot,
			approverId: created
		}));
		else if (!primary.backupId && created !== primary.approverId) setPrimary((slot) => ({
			...slot,
			backupId: created
		}));
		if (newbieRole === "member") setMemberIds((current) => current.includes(created) ? current : [...current, created]);
		if (newbieRole === "fund_coordinator") setCoordinatorId(created);
		setNewbie("");
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BackHeader, {
		title: creating ? "Add fund" : "Edit fund",
		hint: viewer.role === "church_leader" ? "This church only" : "Approver and backup are required"
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
		className: "flex flex-col gap-4 px-4 pt-3 pb-6",
		onSubmit: (event) => {
			event.preventDefault();
			save();
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
				label: "Fund name",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
					value: name,
					onChange: (event) => setName(event.target.value),
					placeholder: "Youth Ministry"
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
				label: "Purpose",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
					value: purpose,
					onChange: (event) => setPurpose(event.target.value),
					placeholder: "Youth nights and the Saturday van"
				})
			}),
			viewer.role === "church_leader" || homes.length < 2 ? null : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
				label: "Church",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectInput, {
					value: unitId,
					onChange: (event) => setUnitId(event.target.value),
					children: homes.map((unit) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
						value: unit.id,
						children: unit.name
					}, unit.id))
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex flex-wrap gap-2",
				children: BANDS.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
					selected: band === item,
					onClick: () => setBand(item),
					children: item
				}, item))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
				label: "Budget in dollars",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
					inputMode: "decimal",
					value: budget,
					onChange: (event) => setBudget(event.target.value),
					placeholder: "8000"
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SlotFields, {
				label: "Fund approver",
				hint: "Required. The backup must be a different person.",
				slot: primary,
				people: roster,
				onChange: setPrimary
			}),
			extra.map((slot, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col gap-3 rounded-3xl bg-surface p-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SlotFields, {
					label: index === 0 ? "Second approver" : "Third approver",
					hint: "Optional level, before the treasurer.",
					slot,
					people: roster,
					onChange: (next) => setExtra((current) => current.map((item, itemIndex) => itemIndex === index ? next : item))
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					type: "button",
					variant: "ghost",
					onClick: () => setExtra((current) => current.filter((_, itemIndex) => itemIndex !== index)),
					children: "Remove this level"
				})]
			}, index)),
			extra.length < 2 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				type: "button",
				variant: "ghost",
				onClick: () => setExtra((current) => [...current, emptySlot()]),
				children: "Add an approval level"
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
				label: "Fund coordinator",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectInput, {
					value: coordinatorId,
					onChange: (event) => setCoordinatorId(event.target.value),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
						value: "",
						children: "None"
					}), roster.map((person) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
						value: person.id,
						children: [
							person.name,
							" · ",
							roleLabel(person.role)
						]
					}, person.id))]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-medium",
					children: "Members on this fund"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mb-2 text-sm text-muted",
					children: "A member only sees funds they have been added to."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex flex-wrap gap-2",
					children: roster.filter((person) => person.role === "member" || memberIds.includes(person.id)).map((person) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
						selected: memberIds.includes(person.id),
						onClick: () => setMemberIds((current) => current.includes(person.id) ? current.filter((item) => item !== person.id) : [...current, person.id]),
						children: person.name
					}, person.id))
				})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-3xl bg-surface p-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-medium",
						children: "Add a person to this church"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 mb-3 text-sm text-muted",
						children: "They appear on the demo sign-in list. No password."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col gap-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
								value: newbie,
								onChange: (event) => setNewbie(event.target.value),
								placeholder: "New approver"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex flex-wrap gap-2",
								children: [
									["fund_approver", "Approver"],
									["member", "Member"],
									["fund_coordinator", "Coordinator"]
								].map(([role, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
									selected: newbieRole === role,
									onClick: () => setNewbieRole(role),
									children: label
								}, role))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								type: "button",
								variant: "ghost",
								disabled: !newbie.trim(),
								onClick: addPerson,
								children: "Add person"
							})
						]
					})
				]
			}),
			creating ? null : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
				selected: closed,
				onClick: () => setClosed((value) => !value),
				children: closed ? "Fund is closed" : "Close this fund"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-sm text-muted",
				children: ["The treasurer is always the last step. The expense link accepts claims until the fund is closed.", viewer.role === "church_leader" ? " You are added as an approver before the treasurer." : ""]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				type: "submit",
				disabled: !valid,
				children: creating ? "Create fund" : "Save fund"
			})
		]
	})] });
}
function SlotFields({ label, hint, slot, people, onChange }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "font-medium",
				children: label
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted",
				children: hint
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
				label: "Approver",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectInput, {
					value: slot.approverId,
					onChange: (event) => onChange({
						...slot,
						approverId: event.target.value
					}),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
						value: "",
						children: "Choose a person"
					}), people.filter((person) => person.id !== slot.backupId).map((person) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
						value: person.id,
						children: [
							person.name,
							" · ",
							roleLabel(person.role)
						]
					}, person.id))]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
				label: "Backup",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectInput, {
					value: slot.backupId,
					onChange: (event) => onChange({
						...slot,
						backupId: event.target.value
					}),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
						value: "",
						children: "Choose a backup"
					}), people.filter((person) => person.id !== slot.approverId).map((person) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
						value: person.id,
						children: [
							person.name,
							" · ",
							roleLabel(person.role)
						]
					}, person.id))]
				})
			})
		]
	});
}
function LoginScreen() {
	if (supabaseConfigured()) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmailLogin, {});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NameLogin, {});
}
function EmailLogin() {
	const [email, setEmail] = (0, import_react.useState)("");
	const [password, setPassword] = (0, import_react.useState)("");
	const [error, setError] = (0, import_react.useState)("");
	const ready = emailOk(email) && password.length >= 6;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "min-h-dvh bg-bg text-fg",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto flex min-h-dvh w-full max-w-md flex-col px-4 pt-10 pb-10 md:border-x md:border-line",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted",
					children: "Tresurely"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "font-display mt-2 text-5xl leading-none tracking-tight",
					children: "Sign in"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 max-w-sm text-sm text-muted",
					children: "Email and password. The books are shared with the other people on this demo."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					className: "mt-8 flex flex-col gap-4",
					onSubmit: (event) => {
						event.preventDefault();
						if (!ready) return;
						(async () => {
							const message = await signInWithPassword(email, password);
							setError(message ?? "");
						})();
					},
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Email",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
								value: email,
								onChange: (event) => setEmail(event.target.value),
								inputMode: "email"
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Password",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
								type: "password",
								value: password,
								onChange: (event) => setPassword(event.target.value)
							})
						}),
						error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-bad",
							children: error
						}) : null,
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "submit",
							disabled: !ready,
							children: "Sign in"
						})
					]
				})
			]
		})
	});
}
function NameLogin() {
	const people = useLedger((s) => s.people);
	const units = useLedger((s) => s.units);
	const books = useLedger((s) => s.books);
	const signIn = useLedger((s) => s.signIn);
	const pendingRequestId = useLedger((s) => s.pendingRequestId);
	const returnToRequest = useLedger((s) => s.returnToRequest);
	const org = units.find((unit) => unit.parentId === null) ?? units[0];
	const [role, setRole] = (0, import_react.useState)(null);
	const list = people.filter((person) => person.role === role && person.inviteAccepted !== false);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "min-h-dvh bg-bg text-fg",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto flex min-h-dvh w-full max-w-md flex-col px-4 pt-10 pb-10 md:border-x md:border-line",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted",
					children: books === "demo" ? `${DEMO_TITLE} · ${DEMO_PLACE}` : org?.name ?? "Tresurely"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "font-display mt-2 text-5xl leading-none tracking-tight",
					children: books === "demo" ? "Tresurely" : "Sign in"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 max-w-sm text-sm text-muted",
					children: books === "demo" ? "Sample books for a church family. Pick a role, then a person. There is no password, and nothing is paid inside the app." : "Pick your name. There is no password. People only appear here after they are invited on this device."
				}),
				pendingRequestId ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: returnToRequest,
					className: "mt-4 self-start text-sm text-muted",
					children: "Back to my request"
				}) : null,
				role === null ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-8 flex flex-col gap-3",
					children: ROLES.map((item) => {
						const count = people.filter((person) => person.role === item).length;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setRole(item),
							className: "flex items-center justify-between rounded-3xl bg-surface px-5 py-4 text-left",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block font-medium",
								children: roleLabel(item)
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-sm text-muted",
								children: [
									count,
									" ",
									count === 1 ? "person" : "people"
								]
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-sm text-muted",
								children: "Open"
							})]
						}, item);
					})
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-8 flex flex-col gap-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setRole(null),
							className: "self-start text-sm text-muted",
							children: "All roles"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-lg font-medium",
							children: roleLabel(role)
						}),
						list.map((person) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => signIn(person.id),
							className: "rounded-3xl bg-surface px-5 py-4 text-left",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "block font-medium",
								children: ["Sign in as ", person.name]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-sm text-muted",
								children: units.find((unit) => unit.id === person.unitId)?.name
							})]
						}, person.id))
					]
				})
			]
		})
	});
}
function MoreScreen() {
	const viewer = useViewer();
	const homeMode = useLedger((s) => s.homeMode);
	const setHomeMode = useLedger((s) => s.setHomeMode);
	const go = useLedger((s) => s.go);
	const signOut = useLedger((s) => s.signOut);
	const loadDemo = useLedger((s) => s.loadDemo);
	const clearAll = useLedger((s) => s.clearAll);
	const books = useLedger((s) => s.books);
	const [confirmDemo, setConfirmDemo] = (0, import_react.useState)(false);
	const units = useLedger((s) => s.units);
	const keepsBooks = viewer.role === "admin" || viewer.role === "treasurer" || viewer.role === "church_leader";
	const treasurer = viewer.role === "treasurer" || viewer.role === "admin";
	const home = units.find((unit) => unit.id === viewer.unitId);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "px-4 pt-6 pb-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted",
				children: home?.name ?? "St. Brigid Parish"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-lg font-medium",
				children: viewer.name
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-sm text-muted",
				children: roleLabel(viewer.role)
			}),
			home?.code ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-6 rounded-3xl bg-surface p-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted",
						children: "Church ID"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-display mt-1 text-4xl leading-none tracking-tight",
						children: home.code
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm text-muted",
						children: "People request to join with this code. The app made it. They cannot type their own."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						className: "mt-4",
						variant: "ghost",
						onClick: () => void navigator.clipboard?.writeText(home.code ?? ""),
						children: "Copy ID"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-4 flex flex-col gap-2",
						children: units.filter((unit) => unit.id !== home.id && unit.code && isInSubtree(units, home.id, unit.id)).map((unit) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "flex items-center justify-between gap-3 text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [unit.name, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-muted",
								children: [" · ", unit.code]
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "text-muted",
								onClick: () => void navigator.clipboard?.writeText(unit.code ?? ""),
								children: "Copy"
							})]
						}, unit.id))
					})
				]
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-sm font-medium text-muted",
						children: "Home"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 mb-3 text-sm text-muted",
						children: "Switch between the full dashboard and a quiet screen of actions."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ModeChip, {
							mode: "dashboard",
							current: homeMode,
							label: "Dashboard",
							onPick: setHomeMode
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ModeChip, {
							mode: "simple",
							current: homeMode,
							label: "Simple home",
							onPick: setHomeMode
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6 flex flex-col gap-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "ghost",
						onClick: () => go({ name: "claims" }),
						children: "My claims"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "ghost",
						onClick: () => go({ name: "events" }),
						children: "Upcoming events"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "ghost",
						onClick: () => go({
							name: "entry",
							kind: "expense"
						}),
						children: "Submit an expense"
					}),
					viewer.role === "church_leader" || treasurer ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "ghost",
						onClick: () => go({
							name: "fund",
							id: "new"
						}),
						children: "Add fund"
					}) : null,
					treasurer ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "ghost",
						onClick: () => go({ name: "church" }),
						children: "Add church"
					}) : null,
					treasurer ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "ghost",
						onClick: () => go({ name: "tree" }),
						children: "Org tree"
					}) : null,
					treasurer ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "ghost",
						onClick: () => go({ name: "report" }),
						children: "Weekly report"
					}) : null,
					keepsBooks ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "ghost",
						onClick: () => go({ name: "balances" }),
						children: "Fund balances"
					}) : null,
					viewer.role === "treasurer" || viewer.role === "admin" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "ghost",
						onClick: () => go({
							name: "entry",
							kind: "income"
						}),
						children: "Record a gift"
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "ghost",
						onClick: () => go({ name: "activity" }),
						children: "Activity"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "ghost",
						onClick: () => go({ name: "install" }),
						children: "Install on your phone"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "ghost",
						onClick: () => go({ name: "receipts" }),
						children: "CRA donation receipts"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "ghost",
						onClick: signOut,
						children: "Switch person"
					}),
					confirmDemo ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "ghost",
						onClick: () => {
							loadDemo();
							setConfirmDemo(false);
						},
						children: "Replace these books with the demo"
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "ghost",
						onClick: () => setConfirmDemo(true),
						children: books === "demo" ? "Reload demo data" : "Load demo data"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: clearAll,
						className: "h-11 text-sm text-muted",
						children: "Clear all data"
					})
				]
			})
		]
	});
}
function ModeChip({ mode, current, label, onPick }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
		selected: current === mode,
		onClick: () => onPick(mode),
		children: label
	});
}
function InstallScreen() {
	const [prompt, setPrompt] = (0, import_react.useState)(null);
	const [installed, setInstalled] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const onPrompt = (event) => {
			event.preventDefault();
			setPrompt(event);
		};
		const onInstalled = () => setInstalled(true);
		window.addEventListener("beforeinstallprompt", onPrompt);
		window.addEventListener("appinstalled", onInstalled);
		return () => {
			window.removeEventListener("beforeinstallprompt", onPrompt);
			window.removeEventListener("appinstalled", onInstalled);
		};
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "px-4 pt-6 pb-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: () => useLedger.getState().back(),
				className: "text-sm text-muted",
				children: "Back"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "font-display mt-4 text-4xl leading-none tracking-tight",
				children: "Add Tresurely to your home screen"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 text-sm text-muted",
				children: "The first rollout is this installable web app. A native App Store or Play Store build comes later. Tresurely works in the browser and can open like an app once it is installed."
			}),
			installed ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 text-sm text-good",
				children: "Tresurely is installed on this device."
			}) : null,
			prompt ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				className: "mt-4 w-full",
				onClick: () => {
					prompt.prompt();
				},
				children: "Install app"
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-8 rounded-3xl bg-surface p-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-medium",
					children: "iPhone · Safari"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ol", {
					className: "mt-3 flex list-decimal flex-col gap-2 pl-5 text-sm text-muted",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Open Tresurely in Safari. Other browsers on iPhone cannot add a home screen icon this way." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Tap the Share button in the toolbar." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Scroll the sheet and tap Add to Home Screen." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Confirm the name Tresurely, then tap Add." })
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-3 rounded-3xl bg-surface p-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-medium",
					children: "Android · Chrome"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ol", {
					className: "mt-3 flex list-decimal flex-col gap-2 pl-5 text-sm text-muted",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Open Tresurely in Chrome." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Tap the menu, the three dots at the top of the browser." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Tap Install app, or Add to Home Screen if Install app is not listed." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Confirm. Tresurely opens from the home screen without the browser bar." })
					]
				})]
			})
		]
	});
}
function ReceiptsScreen() {
	const go = useLedger((s) => s.go);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "px-4 pt-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: () => useLedger.getState().back(),
				className: "text-sm text-muted",
				children: "Back"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 text-sm text-muted",
				children: ORG
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "font-display mt-2 text-4xl leading-none tracking-tight",
				children: "CRA donation receipts"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-6 rounded-3xl border border-dashed border-line p-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-medium",
					children: "Coming later"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted",
					children: "Official Canada Revenue Agency donation receipts are not issued in this demo. A gift recorded in Tresurely can be marked tax-deductible in the parish books. The treasurer still prepares any official receipt outside the app."
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				className: "mt-6 w-full",
				variant: "ghost",
				onClick: () => go({ name: "home" }),
				children: "Back to home"
			})
		]
	});
}
function Progress({ spent, budget }) {
	const ratio = budget <= 0 ? 0 : Math.min(1, spent / budget);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "h-1.5 overflow-hidden rounded-full bg-surface-2",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: spent > budget ? "h-full bg-bad" : "h-full bg-fg",
			style: { width: `${Math.round(ratio * 100)}%` }
		})
	});
}
function BudgetLine({ spent, budget }) {
	if (budget <= 0) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "text-sm text-muted",
		children: "No target set"
	});
	const left = budget - spent;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
		className: "text-sm text-muted",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "tabular-nums text-fg",
				children: money(spent)
			}),
			" of ",
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "tabular-nums",
				children: money(budget)
			}),
			" · ",
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: left < 0 ? "text-bad" : "text-fg",
				children: money(Math.abs(left))
			}),
			left < 0 ? " over" : " left"
		]
	});
}
function StatusLabel({ status, compact = false }) {
	const tone = status === "posted" || status === "approved" ? "text-good" : status === "rejected" ? "text-bad" : status === "changes" ? "text-warn" : "text-muted";
	const label = status === "posted" ? "Recorded" : status === "approved" ? compact ? "Approved" : "Approved — paid outside the app" : status === "pending" ? "In review" : status === "changes" ? "Sent back" : status === "rejected" ? "Rejected" : status;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: `text-sm font-medium ${tone}`,
		children: label
	});
}
function ComingLater({ title, body, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "rounded-3xl border border-dashed border-line px-4 py-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm font-medium",
				children: title
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-sm text-muted",
				children: body
			}),
			children
		]
	});
}
function pad(n) {
	return String(n).padStart(2, "0");
}
function formatISODate(date) {
	return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}
/** Monday–Sunday week containing the anchor date (en-CA civil week). */
function weekBounds(anchorISO) {
	const [y, m, d] = anchorISO.split("-").map(Number);
	const date = new Date(y || 2026, (m || 1) - 1, d || 1);
	const weekday = date.getDay();
	const mondayOffset = weekday === 0 ? -6 : 1 - weekday;
	const start = new Date(date);
	start.setDate(date.getDate() + mondayOffset);
	const end = new Date(start);
	end.setDate(start.getDate() + 6);
	return {
		start: formatISODate(start),
		end: formatISODate(end)
	};
}
function shiftISODate(iso, days) {
	const [y, m, d] = iso.split("-").map(Number);
	const date = new Date(y || 2026, (m || 1) - 1, d || 1);
	date.setDate(date.getDate() + days);
	return formatISODate(date);
}
function sumAmount(rows) {
	return rows.reduce((total, entry) => total + entry.amount, 0);
}
function ofStatus(rows, status) {
	return rows.filter((entry) => entry.status === status);
}
/** Expense claims whose expense date falls in the week, grouped by fund. */
function weeklySummary(entries, programs, start, end, churchOf = () => "") {
	return programs.map((program) => {
		const rows = entries.filter((entry) => entry.kind === "expense" && entry.programId === program.id && entry.date >= start && entry.date <= end);
		const approved = ofStatus(rows, "approved");
		const rejected = ofStatus(rows, "rejected");
		const pending = ofStatus(rows, "pending");
		const returned = ofStatus(rows, "changes");
		const opening = entries.filter((entry) => entry.openingBalance && entry.status === "posted" && entry.programId === program.id && entry.date >= start && entry.date <= end);
		return {
			programId: program.id,
			name: program.name,
			church: churchOf(program),
			approvedCount: approved.length,
			approvedTotal: sumAmount(approved),
			rejectedCount: rejected.length,
			rejectedTotal: sumAmount(rejected),
			pendingCount: pending.length,
			pendingTotal: sumAmount(pending),
			returnedCount: returned.length,
			returnedTotal: sumAmount(returned),
			openingCount: opening.length,
			openingTotal: sumAmount(opening)
		};
	});
}
function addWeeks(rows) {
	return rows.reduce((total, row) => ({
		programId: "all",
		name: "All funds",
		church: "",
		approvedCount: total.approvedCount + row.approvedCount,
		approvedTotal: total.approvedTotal + row.approvedTotal,
		rejectedCount: total.rejectedCount + row.rejectedCount,
		rejectedTotal: total.rejectedTotal + row.rejectedTotal,
		pendingCount: total.pendingCount + row.pendingCount,
		pendingTotal: total.pendingTotal + row.pendingTotal,
		returnedCount: total.returnedCount + row.returnedCount,
		returnedTotal: total.returnedTotal + row.returnedTotal,
		openingCount: total.openingCount + row.openingCount,
		openingTotal: total.openingTotal + row.openingTotal
	}), {
		programId: "all",
		name: "All funds",
		church: "",
		approvedCount: 0,
		approvedTotal: 0,
		rejectedCount: 0,
		rejectedTotal: 0,
		pendingCount: 0,
		pendingTotal: 0,
		returnedCount: 0,
		returnedTotal: 0,
		openingCount: 0,
		openingTotal: 0
	});
}
function dollars(cents) {
	return (cents / 100).toFixed(2);
}
function weeklyCsv(rows, start, end) {
	const lines = [[
		"Week start",
		"Week end",
		"Fund",
		"Church",
		"Approved count",
		"Approved CAD",
		"Rejected count",
		"Rejected CAD",
		"Pending count",
		"Pending CAD",
		"Sent back count",
		"Sent back CAD",
		"Opening count",
		"Opening CAD"
	].join(",")];
	for (const row of [...rows, addWeeks(rows)]) lines.push([
		start,
		end,
		`"${row.name.replaceAll("\"", "\"\"")}"`,
		`"${row.church.replaceAll("\"", "\"\"")}"`,
		row.approvedCount,
		dollars(row.approvedTotal),
		row.rejectedCount,
		dollars(row.rejectedTotal),
		row.pendingCount,
		dollars(row.pendingTotal),
		row.returnedCount,
		dollars(row.returnedTotal),
		row.openingCount,
		dollars(row.openingTotal)
	].join(","));
	return lines.join("\n");
}
function ReportScreen() {
	const viewer = useViewer();
	const entries = useLedger((s) => s.entries);
	const programs = useLedger((s) => s.programs);
	const units = useLedger((s) => s.units);
	const [anchor, setAnchor] = (0, import_react.useState)(todayISO());
	const [light, setLight] = (0, import_react.useState)(false);
	const [church, setChurch] = (0, import_react.useState)("all");
	const { start, end } = weekBounds(anchor);
	const home = units.find((unit) => unit.id === viewer.unitId);
	const scoped = visiblePrograms(viewer, programs, units).filter((program) => church === "all" || program.unitId === church);
	const rows = (0, import_react.useMemo)(() => weeklySummary(visibleEntries(viewer, entries, programs, units), scoped, start, end, (program) => {
		return units.find((unit) => unit.id === program.unitId)?.name ?? "";
	}), [
		entries,
		programs,
		scoped,
		start,
		end,
		units,
		viewer
	]);
	const totals = addWeeks(rows);
	function download() {
		const csv = weeklyCsv(rows, start, end);
		const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
		const url = URL.createObjectURL(blob);
		const link = document.createElement("a");
		link.href = url;
		link.download = `tresurely-week-${start}.csv`;
		document.body.appendChild(link);
		link.click();
		link.remove();
		URL.revokeObjectURL(url);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "no-print",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BackHeader, {
			title: "Weekly report",
			hint: home ? `${home.name} and the churches under it` : "Claims by fund. Nothing here moves money."
		})
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: `report-page flex flex-col gap-4 px-4 pt-3 pb-6 ${light ? "print-sheet" : ""}`,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "no-print-hide",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "report-muted text-sm",
						children: home?.name
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
						className: "font-display text-3xl leading-none tracking-tight",
						children: ["Week of ", prettyDate(start, true)]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "report-muted mt-2 text-sm",
						children: [
							prettyDate(start, true),
							" – ",
							prettyDate(end, true),
							" · Monday to Sunday · CAD"
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "no-print",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChurchChips, {
					value: church,
					onChange: setChurch
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "no-print flex gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "ghost",
						className: "flex-1",
						onClick: () => setAnchor(shiftISODate(start, -7)),
						children: "Previous"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "ghost",
						className: "flex-1",
						onClick: () => setAnchor(todayISO()),
						children: "This week"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "ghost",
						className: "flex-1",
						onClick: () => setAnchor(shiftISODate(start, 7)),
						children: "Next"
					})
				]
			}),
			rows.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "rounded-3xl border border-line px-4 py-6 text-sm text-muted",
				children: "Nothing to report yet. Claims appear here after a fund has an expense in this week."
			}) : null,
			rows.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
				className: "report-card rounded-3xl bg-surface p-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-medium",
						children: row.name
					}),
					row.church ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "report-muted text-sm",
						children: row.church
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
						className: "mt-3 grid grid-cols-3 gap-3 text-sm",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
								label: "Approved",
								count: row.approvedCount,
								total: row.approvedTotal
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
								label: "Rejected",
								count: row.rejectedCount,
								total: row.rejectedTotal
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
								label: "Pending",
								count: row.pendingCount,
								total: row.pendingTotal
							})
						]
					}),
					row.openingCount > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "report-muted mt-3 text-sm",
						children: [
							"Opening balance: ",
							row.openingCount,
							" · ",
							money(row.openingTotal)
						]
					}) : null,
					row.returnedCount > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "report-muted mt-3 text-sm",
						children: [
							"Sent back: ",
							row.returnedCount,
							" · ",
							money(row.returnedTotal)
						]
					}) : null
				]
			}, row.programId)),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
				className: "report-card rounded-3xl bg-surface p-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-medium",
						children: church === "all" ? `${home?.name ?? "All"} total` : "Church total"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
						className: "mt-3 grid grid-cols-3 gap-3 text-sm",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
								label: "Approved",
								count: totals.approvedCount,
								total: totals.approvedTotal
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
								label: "Rejected",
								count: totals.rejectedCount,
								total: totals.rejectedTotal
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
								label: "Pending",
								count: totals.pendingCount,
								total: totals.pendingTotal
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "report-muted mt-3 text-sm",
						children: ["Counts use the expense date. Approved claims are paid outside Tresurely.", totals.returnedCount > 0 ? ` Sent back this week: ${totals.returnedCount}.` : ""]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "no-print grid grid-cols-2 gap-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "ghost",
						onClick: () => setLight((value) => !value),
						children: light ? "Screen colours" : "Print-friendly view"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "ghost",
						onClick: () => window.print(),
						children: "Print"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						className: "col-span-2",
						onClick: download,
						children: "Export CSV"
					})
				]
			})
		]
	})] });
}
function Stat({ label, count, total }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
		className: "report-muted",
		children: label
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dd", {
		className: "mt-1 tabular-nums",
		children: [count, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "report-muted block",
			children: money(total)
		})]
	})] });
}
function BalancesScreen() {
	const viewer = useViewer();
	const programs = useLedger((s) => s.programs);
	const entries = useLedger((s) => s.entries);
	const units = useLedger((s) => s.units);
	const [church, setChurch] = (0, import_react.useState)("all");
	const home = units.find((unit) => unit.id === viewer.unitId);
	const visible = visibleEntries(viewer, entries, programs, units);
	const list = visiblePrograms(viewer, programs, units).filter((program) => church === "all" || program.unitId === church);
	const gifts = visible.reduce((sum, entry) => {
		if (entry.kind !== "income" || entry.status !== "posted") return sum;
		return sum + entry.amount;
	}, 0);
	const approved = visible.filter((entry) => entry.kind === "expense" && entry.status === "approved");
	const marked = approved.filter((entry) => entry.paidNote);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BackHeader, {
			title: "Fund balances",
			hint: home ? `Consolidated for ${home.name}` : "A summary, not a bank account"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChurchChips, {
			value: church,
			onChange: setChurch
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-col gap-4 px-4 pt-3 pb-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "rounded-3xl bg-surface p-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-muted",
							children: "Gifts recorded"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-display text-4xl tracking-tight tabular-nums",
							children: money(gifts)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-3 text-sm text-muted",
							children: [
								approved.length,
								" approved claims · ",
								marked.length,
								" marked paid outside the app."
							]
						})
					]
				}),
				list.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "rounded-3xl border border-line px-4 py-6 text-sm text-muted",
					children: "No fund balances yet. Create a fund and the target, gifts, and approved claims will show here."
				}) : null,
				list.map((program) => {
					const committed = committedOn(entries, program.id);
					const waiting = pendingOn(entries, program.id);
					const given = giftsOn(entries, program.id);
					const opened = openingOn(entries, program.id);
					const left = program.budget - committed;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						className: "rounded-3xl bg-surface p-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-medium",
								children: program.name
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-sm text-muted",
								children: [program.band, units.find((unit) => unit.id === program.unitId)?.name ? ` · ${units.find((unit) => unit.id === program.unitId)?.name}` : ""]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
								className: "mt-3 grid grid-cols-2 gap-3 text-sm",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
										className: "text-muted",
										children: "Budget"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
										className: "tabular-nums",
										children: money(program.budget)
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
										className: "text-muted",
										children: "Approved"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
										className: "tabular-nums",
										children: money(committed)
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
										className: "text-muted",
										children: "Still in review"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
										className: "tabular-nums",
										children: money(waiting)
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
										className: "text-muted",
										children: "Opening balance"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
										className: "tabular-nums",
										children: money(opened)
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
										className: "text-muted",
										children: "Gifts tagged here"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
										className: "tabular-nums",
										children: money(given)
									})] })
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: `mt-3 text-sm ${left < 0 ? "text-bad" : "text-muted"}`,
								children: [
									money(Math.abs(left)),
									" ",
									left < 0 ? "over the budget" : "of budget not yet approved"
								]
							})
						]
					}, program.id);
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ComingLater, {
					title: "Payouts — Coming later",
					body: "Reimbursement, Interac e-Transfer, cheque printing, and a member wallet are not in this demo. Pay approved claims outside Tresurely, then mark them paid on the claim."
				})
			]
		})
	] });
}
function fundUrl(kind, programId) {
	return absolutePath(`/${kind}/${programId}`);
}
function joinUrl(code, token) {
	return absolutePath(`/join/${code}/${token}`);
}
function absolutePath(path) {
	const prefix = typeof window === "undefined" ? combinePathPrefix(void 0, "/") : browserPathPrefix(window.location.hostname, window.location.pathname);
	if (typeof window === "undefined") return `${prefix}${path}`;
	return `${window.location.origin}${prefix}${path}`;
}
/** Shrink a receipt photo so it can live in localStorage, or keep the file name only. */
async function readReceipt(file) {
	const name = file.name || "receipt";
	if (!file.type.startsWith("image/")) return {
		name,
		dataUrl: ""
	};
	const bitmap = await loadImage(file);
	const scale = Math.min(1, 960 / Math.max(bitmap.width, bitmap.height));
	const canvas = document.createElement("canvas");
	canvas.width = Math.max(1, Math.round(bitmap.width * scale));
	canvas.height = Math.max(1, Math.round(bitmap.height * scale));
	const ctx = canvas.getContext("2d");
	if (!ctx) return {
		name,
		dataUrl: ""
	};
	ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
	const dataUrl = canvas.toDataURL("image/jpeg", .72);
	if (dataUrl.length > 5e5) return {
		name,
		dataUrl: ""
	};
	return {
		name,
		dataUrl
	};
}
function loadImage(file) {
	return new Promise((resolve, reject) => {
		const url = URL.createObjectURL(file);
		const image = new Image();
		image.onload = () => {
			URL.revokeObjectURL(url);
			resolve(image);
		};
		image.onerror = () => {
			URL.revokeObjectURL(url);
			reject(/* @__PURE__ */ new Error("Could not read that image."));
		};
		image.src = url;
	});
}
function HomeScreen() {
	const viewer = useViewer();
	const programs = useLedger((s) => s.programs);
	const entries = useLedger((s) => s.entries);
	const people = useLedger((s) => s.people);
	const units = useLedger((s) => s.units);
	const go = useLedger((s) => s.go);
	const mine = visiblePrograms(viewer, programs, units);
	const visible = visibleEntries(viewer, entries, programs, units);
	const home = units.find((unit) => unit.id === viewer.unitId);
	const gifts = visible.reduce((sum, entry) => entry.kind === "income" && entry.status === "posted" && !entry.openingBalance ? sum + entry.amount : sum, 0);
	const queue = queueFor(viewer, entries, programs, units, people);
	const mineOpen = visible.filter((entry) => entry.personId === viewer.id && entry.kind === "expense" && (entry.status === "pending" || entry.status === "changes"));
	const wide = seesAllFunds(viewer) || viewer.role === "fund_coordinator";
	const recent = visible.filter((entry) => wide || entry.personId === viewer.id).slice(0, 4);
	const books = seesAllFunds(viewer);
	const manyChurches = churchesInScope(viewer, units).length > 1;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-6 px-4 pt-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "flex items-end justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted",
					children: home?.name ?? "St. Brigid Parish"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "font-display text-3xl leading-none tracking-tight",
					children: "Tresurely"
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => go({ name: "more" }),
					className: "rounded-full border border-line bg-surface px-3 py-2 text-sm",
					children: viewer.name.split(" ")[0]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GettingStartedCard, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(JoinRequestBadge, {}),
			viewer.role === "treasurer" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-3xl bg-surface p-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted",
						children: "Gifts on the books"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-display text-5xl leading-none tracking-tight tabular-nums",
						children: money(gifts)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-3 text-sm text-muted",
						children: [
							queue.actionable.length,
							" claims are waiting for you. You see ",
							home?.name,
							" and the churches under it. Approved claims are paid outside the app."
						]
					})
				]
			}) : null,
			viewer.role === "church_leader" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-3xl bg-surface p-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted",
						children: "Your church"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-lg font-medium",
						children: home?.name
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm text-muted",
						children: "You open funds for this church only. Each fund you create adds you as an approver, and the treasurer still signs last."
					})
				]
			}) : null,
			viewer.role === "fund_coordinator" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-3xl bg-surface p-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted",
						children: "Funds you coordinate"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-display text-5xl leading-none tracking-tight tabular-nums",
						children: mine.length
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-sm text-muted",
						children: "You see the funds you are named on. Other churches stay off this screen."
					})
				]
			}) : null,
			viewer.role === "admin" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-3xl bg-surface p-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted",
						children: "Parish setup"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-1 text-lg font-medium",
						children: [
							visiblePeople(viewer, people, units).length,
							" people · ",
							mine.length,
							" funds"
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-2 text-sm text-muted",
						children: [
							"You set roles and the approval chain for ",
							home?.name,
							". You do not sign claims."
						]
					})
				]
			}) : null,
			viewer.role === "fund_approver" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-3xl bg-surface p-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted",
						children: "Your approval step"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-display text-5xl leading-none tracking-tight tabular-nums",
						children: queue.actionable.length
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-sm text-muted",
						children: "Claims where you are the approver or the backup, and not the person who submitted."
					})
				]
			}) : null,
			viewer.role === "member" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-3xl bg-surface p-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted",
						children: "Your bands"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-lg font-medium",
						children: viewer.bands.join(" · ") || home?.name || "Your church"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm text-muted",
						children: "You only see funds you have been added to. A claim follows that fund’s approvers, then the treasurer."
					})
				]
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-2 gap-3",
				children: [
					viewer.role === "member" || viewer.role === "fund_approver" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						className: "col-span-2",
						onClick: () => go({
							name: "entry",
							kind: "expense"
						}),
						children: "Submit an expense"
					}) : null,
					viewer.role === "treasurer" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							onClick: () => go({ name: "approvals" }),
							children: "Treasurer queue"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "ghost",
							onClick: () => go({ name: "report" }),
							children: "Weekly report"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "ghost",
							onClick: () => go({
								name: "fund",
								id: "new"
							}),
							children: "Add fund"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "ghost",
							onClick: () => go({ name: "church" }),
							children: "Add church"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "ghost",
							className: "col-span-2",
							onClick: () => go({ name: "tree" }),
							children: "Org tree"
						})
					] }) : null,
					viewer.role === "church_leader" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						className: "col-span-2",
						onClick: () => go({
							name: "fund",
							id: "new"
						}),
						children: "Add fund"
					}) : null,
					viewer.role === "admin" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						onClick: () => go({ name: "people" }),
						children: "People and roles"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "ghost",
						onClick: () => go({ name: "programs" }),
						children: "Funds"
					})] }) : null,
					books ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "ghost",
						className: "col-span-2",
						onClick: () => go({
							name: "entry",
							kind: "income"
						}),
						children: "Record a gift"
					}) : null
				]
			}),
			queue.actionable.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: () => go({ name: "approvals" }),
				className: "flex items-center justify-between rounded-3xl border border-line bg-surface px-5 py-4 text-left",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "block font-medium",
					children: "Waiting on you"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-sm text-muted",
					children: "Open the approval step"
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-display text-3xl tabular-nums",
					children: queue.actionable.length
				})]
			}) : null,
			mineOpen.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "flex flex-col gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-sm font-medium text-muted",
					children: "Your open claims"
				}), mineOpen.map((entry) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EntryRow, { entry }, entry.id))]
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "flex flex-col gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-baseline justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-sm font-medium text-muted",
						children: books ? "Funds" : "Funds you can use"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => go({ name: "programs" }),
						className: "text-sm text-fg",
						children: "All"
					})]
				}), mine.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "rounded-3xl border border-line px-4 py-6 text-sm text-muted",
					children: "No funds yet. Add a fund when you are ready to take an expense. Members only see funds they are invited to."
				}) : mine.slice(0, 4).map((program) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProgramCard, {
					programId: program.id,
					showChurch: manyChurches
				}, program.id))]
			}),
			viewer.role === "treasurer" || viewer.role === "admin" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ComingLater, {
				title: "Payouts — Coming later",
				body: "Reimbursement, Interac e-Transfer, cheque printing, and a member wallet are not in this demo. Approved claims read “Approved — paid outside the app.”"
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "flex flex-col gap-2 pb-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-baseline justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-sm font-medium text-muted",
						children: "Recent"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => go({ name: "activity" }),
						className: "text-sm text-fg",
						children: "Activity"
					})]
				}), recent.map((entry) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EntryRow, { entry }, entry.id))]
			})
		]
	});
}
function ProgramCard({ programId, showChurch = false }) {
	const program = useLedger((s) => s.programs.find((item) => item.id === programId));
	const entries = useLedger((s) => s.entries);
	const units = useLedger((s) => s.units);
	const go = useLedger((s) => s.go);
	if (!program) return null;
	const spent = committedOn(entries, program.id);
	const church = units.find((unit) => unit.id === program.unitId)?.name;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		onClick: () => go({
			name: "program",
			id: program.id
		}),
		className: "flex flex-col gap-3 rounded-3xl bg-surface p-4 text-left",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "min-w-0",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "truncate font-medium",
					children: program.name
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-sm text-muted",
					children: [
						program.band,
						showChurch && church ? ` · ${church}` : "",
						program.closed ? " · Closed" : ""
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Progress, {
				spent,
				budget: program.budget
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BudgetLine, {
				spent,
				budget: program.budget
			})
		]
	});
}
function EntryRow({ entry }) {
	const go = useLedger((s) => s.go);
	const people = useLedger((s) => s.people);
	const programs = useLedger((s) => s.programs);
	const quiet = entry.status === "pending" || entry.status === "changes";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		onClick: () => go({
			name: "request",
			id: entry.id
		}),
		className: "flex items-center justify-between gap-3 rounded-2xl px-1 py-2 text-left",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "min-w-0",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "block truncate font-medium",
				children: entry.openingBalance ? "Opening balance" : entry.note || entry.category
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "block truncate text-sm text-muted",
				children: [
					prettyDate(entry.date),
					" · ",
					programName(programs, entry.programId),
					" · ",
					entryPerson(people, entry)
				]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "shrink-0 text-right",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: `block tabular-nums ${entry.kind === "income" ? "text-good" : "text-fg"} ${quiet ? "opacity-70" : ""}`,
					children: signedMoney(entry.kind, entry.amount)
				}),
				entry.taxDeductible ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "block text-sm text-good",
					children: "Tax-deductible"
				}) : null,
				entry.needsSecondApprover ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "block text-sm text-warn",
					children: "Needs a second approver"
				}) : entry.kind === "expense" && entry.status !== "posted" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusLabel, {
					status: entry.status,
					compact: true
				}) : null
			]
		})]
	});
}
function ProgramsScreen({ tab = false }) {
	const viewer = useViewer();
	const programs = useLedger((s) => s.programs);
	const units = useLedger((s) => s.units);
	const go = useLedger((s) => s.go);
	const [band, setBand] = (0, import_react.useState)("All");
	const [church, setChurch] = (0, import_react.useState)("all");
	const home = units.find((unit) => unit.id === viewer.unitId);
	const manyChurches = churchesInScope(viewer, units).length > 1;
	const list = visiblePrograms(viewer, programs, units).filter((program) => {
		if (church !== "all" && program.unitId !== church) return false;
		return band === "All" || program.band === band;
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		tab ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
			className: "px-4 pt-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted",
				children: home?.name ?? "St. Brigid Parish"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-lg font-medium",
				children: "Funds"
			})]
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BackHeader, {
			title: "Funds",
			hint: manyChurches ? "Your level and the churches under it" : home?.name ?? viewer.bands.join(", ")
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChurchChips, {
			value: church,
			onChange: setChurch
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "flex gap-2 overflow-x-auto px-4 py-3",
			children: ["All", ...BANDS].map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
				selected: band === item,
				onClick: () => setBand(item),
				children: item
			}, item))
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-col gap-3 px-4",
			children: [list.map((program) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProgramCard, {
				programId: program.id,
				showChurch: manyChurches
			}, program.id)), list.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "rounded-3xl border border-line px-4 py-6 text-sm text-muted",
				children: "No funds in this view. Add a fund to open an expense link, or clear the church filter."
			}) : null]
		}),
		canAddFund(viewer) ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-col gap-3 px-4 pt-6 pb-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				className: "w-full",
				onClick: () => go({
					name: "fund",
					id: "new"
				}),
				children: "Add fund"
			}), viewer.role === "treasurer" || viewer.role === "admin" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				variant: "ghost",
				className: "w-full",
				onClick: () => go({ name: "church" }),
				children: "Add church"
			}) : null]
		}) : null
	] });
}
function ProgramScreen({ id }) {
	const program = useLedger((s) => s.programs.find((item) => item.id === id));
	const entries = useLedger((s) => s.entries);
	const people = useLedger((s) => s.people);
	const units = useLedger((s) => s.units);
	const go = useLedger((s) => s.go);
	const updateProgram = useLedger((s) => s.updateProgram);
	const viewer = useViewer();
	if (!program || !canSeeProgram(viewer, program, units)) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BackHeader, { title: "Fund" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "px-4 py-8 text-sm text-muted",
		children: "This fund is not in your church."
	})] });
	const church = units.find((unit) => unit.id === program.unitId)?.name;
	const manages = canManageFund(viewer, program, units);
	const approved = committedOn(entries, program.id);
	const gifts = giftsOn(entries, program.id);
	const deductible = deductibleOn(entries, program.id);
	const waiting = pendingOn(entries, program.id);
	const rows = entries.filter((entry) => entry.programId === program.id);
	const steps = approvalChain(program);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BackHeader, {
		title: program.name,
		hint: [
			church,
			program.band,
			program.closed ? "Closed" : ""
		].filter(Boolean).join(" · ")
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-4 px-4 pt-3 pb-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-3xl bg-surface p-5",
				children: [
					program.purpose ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mb-3 text-sm text-muted",
						children: program.purpose
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted",
						children: "Budget still open"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-display text-4xl tracking-tight tabular-nums",
						children: money(program.budget - approved)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-4",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Progress, {
							spent: approved,
							budget: program.budget
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-3 text-sm text-muted",
						children: [
							money(approved),
							" approved of ",
							money(program.budget),
							". Gifts tagged here: ",
							money(gifts),
							".",
							openingOn(entries, program.id) > 0 ? ` Opening balance: ${money(openingOn(entries, program.id))}.` : "",
							deductible > 0 ? ` Tax-deductible: ${money(deductible)}.` : "",
							" Payment of claims happens outside the app."
						]
					}),
					waiting > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-1 text-sm text-warn",
						children: [money(waiting), " is still in review."]
					}) : null
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "flex flex-col gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-sm font-medium text-muted",
					children: "Approval chain"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
					className: "flex flex-col gap-2",
					children: steps.map((step, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "rounded-2xl bg-surface px-4 py-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-sm text-muted",
							children: [
								"Step ",
								index + 1,
								" · ",
								step.label
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-sm",
							children: step.kind === "treasurer" ? "Treasurer role · final sign-off" : `${personName(people, step.slot?.approverId ?? "")}${step.slot?.backupId ? ` · backup ${personName(people, step.slot.backupId)}` : ""}`
						})]
					}, step.label))
				})]
			}),
			manages ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(OpeningForm, { programId: program.id }) : null,
			manages ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				variant: "ghost",
				onClick: () => go({
					name: "fund",
					id: program.id
				}),
				children: "Edit fund"
			}) : null,
			manages ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				variant: "ghost",
				onClick: () => updateProgram(program.id, { closed: !program.closed }),
				children: program.closed ? "Reopen fund" : "Close fund"
			}) : null,
			manages ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShareLinks, {
				programId: program.id,
				closed: program.closed
			}) : null,
			program.closed ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted",
				children: "This fund is closed. The expense link is off."
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				onClick: () => go({
					name: "entry",
					kind: "expense",
					programId: program.id
				}),
				children: "Submit a claim"
			}),
			seesAllFunds(viewer) ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				variant: "ghost",
				onClick: () => go({
					name: "entry",
					kind: "income",
					programId: program.id
				}),
				children: "Record a gift"
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "flex flex-col",
				children: [rows.map((entry) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EntryRow, { entry }, entry.id)), rows.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "py-6 text-sm text-muted",
					children: "No movement on this fund yet."
				}) : null]
			})
		]
	})] });
}
function ShareLinks({ programId, closed }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "flex flex-col gap-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-sm font-medium text-muted",
				children: "Share this fund"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShareRow, {
				title: "Donate link",
				body: "A gift is recorded in the giver’s name and marked tax-deductible. Official CRA receipts are not issued here.",
				href: fundUrl("give", programId)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShareRow, {
				title: "Expense link",
				body: closed ? "This fund is closed. The link no longer accepts a claim." : "This link is for this fund only, and it stays open until the fund is closed. Tresurely does not send the money.",
				href: fundUrl("spend", programId)
			})
		]
	});
}
function ShareRow({ title, body, href }) {
	const [copied, setCopied] = (0, import_react.useState)(false);
	const path = href.replace(/^https?:\/\/[^/]+/, "");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-3xl bg-surface p-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "font-medium",
				children: title
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-sm text-muted",
				children: body
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				readOnly: true,
				value: path,
				onFocus: (event) => event.currentTarget.select(),
				className: "mt-3 h-12 w-full truncate rounded-xl border border-line bg-surface-2 px-3 text-sm text-fg"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				variant: "ghost",
				className: "mt-3 w-full",
				onClick: () => {
					const finish = () => {
						setCopied(true);
						window.setTimeout(() => setCopied(false), 1600);
					};
					if (navigator.clipboard?.writeText) {
						navigator.clipboard.writeText(href).then(finish).catch(finish);
						return;
					}
					finish();
				},
				children: copied ? "Copied" : "Copy link"
			})
		]
	});
}
function EntryScreen({ kind, programId, entryId }) {
	const viewer = useViewer();
	const programs = useLedger((s) => s.programs);
	const units = useLedger((s) => s.units);
	const existing = useLedger((s) => s.entries.find((entry) => entry.id === entryId));
	const postEntry = useLedger((s) => s.postEntry);
	const submitRequest = useLedger((s) => s.submitRequest);
	const resubmit = useLedger((s) => s.resubmit);
	const books = seesAllFunds(viewer);
	const income = kind === "income" && books && !entryId;
	const allowed = visiblePrograms(viewer, programs, units).filter((program) => income || !program.closed);
	const categories = income ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;
	const [amount, setAmount] = (0, import_react.useState)(existing?.amount ?? 0);
	const [category, setCategory] = (0, import_react.useState)(existing?.category ?? categories[0]);
	const [chosen, setChosen] = (0, import_react.useState)(existing?.programId ?? programId ?? allowed[0]?.id ?? null);
	const [note, setNote] = (0, import_react.useState)(existing?.note ?? "");
	const [date, setDate] = (0, import_react.useState)(existing?.date ?? todayISO());
	const [receiptName, setReceiptName] = (0, import_react.useState)(existing?.receiptName ?? "");
	const [receiptDataUrl, setReceiptDataUrl] = (0, import_react.useState)(existing?.receiptDataUrl ?? "");
	const [receiptError, setReceiptError] = (0, import_react.useState)("");
	const title = entryId ? "Update claim" : income ? "Record a gift" : "Submit an expense";
	function save() {
		if (amount <= 0 || !note.trim() || !date) return;
		if (!income && !chosen) return;
		if (income) {
			const draft = {
				kind: "income",
				amount,
				programId: chosen,
				category,
				note: note.trim(),
				date
			};
			postEntry(draft);
			return;
		}
		const draft = {
			kind: "expense",
			amount,
			programId: chosen,
			category,
			note: note.trim(),
			date,
			receiptName,
			receiptDataUrl
		};
		if (entryId) resubmit(entryId, draft);
		else submitRequest(draft);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BackHeader, {
		title,
		hint: income ? "Recorded in the parish books. Not an official CRA receipt." : "It follows this fund’s approvers, then the treasurer."
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-4 px-4 pt-2 pb-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "rounded-3xl bg-surface px-4 py-6 text-center",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-display text-5xl tracking-tight tabular-nums",
					children: money(amount)
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Keypad, { onKey: (key) => setAmount((current) => pushDigit(current, key)) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex gap-2 overflow-x-auto pb-1",
				children: categories.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
					selected: category === item,
					onClick: () => setCategory(item),
					children: item
				}, item))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
				label: income ? "Fund, if this gift is tagged" : "Fund",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col gap-2",
					children: [income ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setChosen(null),
						className: `h-12 rounded-xl px-4 text-left text-sm ${chosen === null ? "bg-accent text-accent-fg" : "border border-line bg-surface-2"}`,
						children: "General purse"
					}) : null, allowed.map((program) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setChosen(program.id),
						className: `h-12 rounded-xl px-4 text-left text-sm ${chosen === program.id ? "bg-accent text-accent-fg" : "border border-line bg-surface-2"}`,
						children: [program.name, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: chosen === program.id ? "text-accent-fg/70" : "text-muted",
							children: [" · ", program.band]
						})]
					}, program.id))]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
				label: "Description",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
					value: note,
					onChange: (event) => setNote(event.target.value),
					placeholder: "Van rental for youth night"
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
				label: "Date",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
					type: "date",
					value: date,
					onChange: (event) => setDate(event.target.value)
				})
			}),
			income ? null : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Field, {
				label: "Receipt",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "file",
						accept: "image/*",
						className: "block w-full text-sm text-muted file:mr-3 file:h-12 file:rounded-xl file:border-0 file:bg-surface-2 file:px-4 file:text-fg",
						onChange: (event) => {
							const file = event.target.files?.[0];
							if (!file) return;
							setReceiptError("");
							readReceipt(file).then((receipt) => {
								setReceiptName(receipt.name);
								setReceiptDataUrl(receipt.dataUrl);
								if (!receipt.dataUrl) setReceiptError("Stored the file name. The image was too large or not a photo.");
							}).catch(() => setReceiptError("That file could not be read."));
						}
					}),
					receiptName ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-sm text-muted",
						children: receiptName
					}) : null,
					receiptError ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-sm text-warn",
						children: receiptError
					}) : null,
					receiptDataUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: receiptDataUrl,
						alt: "Receipt preview",
						className: "mt-2 max-h-40 rounded-xl border border-line object-contain"
					}) : null
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				onClick: save,
				disabled: amount <= 0 || !note.trim() || !date || !income && !chosen,
				children: entryId ? "Send update" : income ? "Save gift" : "Submit for approval"
			})
		]
	})] });
}
function ApprovalsScreen({ tab = false }) {
	const entries = useLedger((s) => s.entries);
	const programs = useLedger((s) => s.programs);
	const units = useLedger((s) => s.units);
	const people = useLedger((s) => s.people);
	const viewer = useViewer();
	const queue = queueFor(viewer, entries, programs, units, people);
	const treasurer = viewer.role === "treasurer";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [tab ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
		className: "px-4 pt-6 pb-2",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted",
				children: ORG
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-lg font-medium",
				children: treasurer ? "Treasurer queue" : "Your step"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted",
				children: treasurer ? "Final approval. Payment stays outside the app." : "You can sign a step only when you are not the claimant."
			})
		]
	}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BackHeader, {
		title: treasurer ? "Treasurer queue" : "Your step",
		hint: treasurer ? "Final approval" : "Approver or backup"
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col px-4 pt-2",
		children: [
			queue.actionable.length === 0 && queue.blocked.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "rounded-3xl border border-line px-4 py-6 text-sm text-muted",
				children: "Nothing is waiting on you. Claims show up here after someone submits an expense to a fund you can see."
			}) : null,
			queue.actionable.map((entry) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EntryRow, { entry }, entry.id)),
			queue.blocked.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-sm font-medium text-muted",
						children: "Your own claims on this step"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 mb-2 text-sm text-muted",
						children: "You cannot approve, send back, or reject your own claim."
					}),
					queue.blocked.map((entry) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EntryRow, { entry }, entry.id))
				]
			}) : null
		]
	})] });
}
function RequestScreen({ id }) {
	const entry = useLedger((s) => s.entries.find((item) => item.id === id));
	const people = useLedger((s) => s.people);
	const programs = useLedger((s) => s.programs);
	const units = useLedger((s) => s.units);
	const viewer = useViewer();
	const approveStep = useLedger((s) => s.approveStep);
	const sendBack = useLedger((s) => s.sendBack);
	const decline = useLedger((s) => s.decline);
	const markPaid = useLedger((s) => s.markPaid);
	const go = useLedger((s) => s.go);
	const [comment, setComment] = (0, import_react.useState)("");
	const [paidDate, setPaidDate] = (0, import_react.useState)(todayISO());
	const [paidMethod, setPaidMethod] = (0, import_react.useState)("");
	if (!entry || !canSeeEntry(viewer, entry, programs, units)) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BackHeader, { title: "Claim" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "px-4 py-8 text-sm text-muted",
		children: "That claim is not in your books."
	})] });
	const program = programs.find((item) => item.id === entry.programId);
	const steps = program && entry.kind === "expense" ? approvalChain(program) : [];
	const step = steps[entry.stepIndex];
	const gate = program && entry.kind === "expense" ? canDecide(viewer, entry, program, units) : {
		ok: false,
		reason: ""
	};
	const onStep = program ? isOnStep(viewer, entry, program, units) : false;
	const mine = entry.personId === viewer.id;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BackHeader, {
		title: entry.note || entry.category,
		hint: programName(programs, entry.programId)
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-4 px-4 pt-3 pb-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-3xl bg-surface p-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: `font-display text-5xl tracking-tight tabular-nums ${entry.kind === "income" ? "text-good" : ""}`,
						children: signedMoney(entry.kind, entry.amount)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-3 text-sm text-muted",
						children: [
							entry.category,
							" · ",
							prettyDate(entry.date, true),
							" · ",
							entryPerson(people, entry)
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-3",
						children: entry.needsSecondApprover ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-sm font-medium text-warn",
							children: "Needs a second approver"
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusLabel, { status: entry.status })
					}),
					entry.escalatedToId ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-2 text-sm text-muted",
						children: [
							"Escalated to ",
							personName(people, entry.escalatedToId),
							". The person who submitted it cannot sign."
						]
					}) : null,
					entry.status === "approved" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm text-good",
						children: "Approved — paid outside the app."
					}) : null,
					entry.taxDeductible ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-3 text-sm text-good",
						children: [
							"Marked tax-deductible for ",
							entry.externalName,
							". Not an official CRA receipt."
						]
					}) : null,
					entry.reviewNote ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-sm text-warn",
						children: entry.reviewNote
					}) : null,
					entry.paidNote ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-3 text-sm text-muted",
						children: [
							"Marked as paid ",
							prettyDate(entry.paidNote.date, true),
							" · ",
							entry.paidNote.method,
							" · ",
							personName(people, entry.paidNote.byId)
						]
					}) : null,
					entry.receiptName ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-3 text-sm text-muted",
						children: ["Receipt: ", entry.receiptName]
					}) : null,
					entry.receiptDataUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: entry.receiptDataUrl,
						alt: "Receipt",
						className: "mt-3 max-h-48 rounded-xl border border-line object-contain"
					}) : null
				]
			}),
			steps.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
				className: "flex flex-col gap-2",
				children: steps.map((item, index) => {
					const passed = entry.status === "approved" || index < entry.stepIndex;
					const current = entry.status === "pending" && index === entry.stepIndex;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: `rounded-2xl px-4 py-3 ${current ? "bg-surface" : "bg-surface/60"}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-sm text-muted",
							children: [
								"Step ",
								index + 1,
								current ? " · now" : passed ? " · done" : ""
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-sm",
							children: [item.label, item.slot ? ` · ${personName(people, item.slot.approverId)}${item.slot.backupId ? ` or ${personName(people, item.slot.backupId)}` : ""}` : " · final sign-off"]
						})]
					}, item.label);
				})
			}) : null,
			entry.timeline.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "flex flex-col gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-sm font-medium text-muted",
					children: "Timeline"
				}), entry.timeline.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm font-medium",
						children: item.step && item.step !== actionLabel(item.action) ? `${actionLabel(item.action)} · ${item.step}` : actionLabel(item.action)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-sm text-muted",
						children: [
							personName(people, item.actorId),
							" · ",
							prettyWhen(item.at)
						]
					}),
					item.comment ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm",
						children: item.comment
					}) : null
				] }, item.id))]
			}) : null,
			entry.needsSecondApprover ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-3xl border border-line px-4 py-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-medium",
						children: "Needs a second approver"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm text-muted",
						children: "You cannot approve your own claim, and there is no treasurer one level up. Invite a treasurer or an admin. This claim stays unapproved."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						className: "mt-4",
						variant: "ghost",
						onClick: () => go({ name: "invite" }),
						children: "Invite someone"
					})
				]
			}) : null,
			gate.ok ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col gap-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: step ? `Comment for ${step.label}` : "Comment",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
							value: comment,
							onChange: (event) => setComment(event.target.value),
							placeholder: "Receipt matches the invoice"
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						onClick: () => approveStep(entry.id, comment),
						children: "Approve"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "ghost",
						disabled: !comment.trim(),
						onClick: () => sendBack(entry.id, comment.trim()),
						children: "Reject and send back"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "danger",
						disabled: !comment.trim(),
						onClick: () => decline(entry.id, comment.trim()),
						children: "Decline claim"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted",
						children: "Reject sends the claim back to the member with your reason. Decline closes it."
					})
				]
			}) : null,
			entry.status === "pending" && onStep && !gate.ok ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-warn",
				children: gate.reason
			}) : null,
			entry.status === "pending" && !onStep && !entry.needsSecondApprover ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted",
				children: entry.escalatedToId ? `Waiting on ${personName(people, entry.escalatedToId)}.` : `Waiting on ${step?.label ?? "the next approver"}.${step?.slot ? ` ${personName(people, step.slot.approverId)}${step.slot.backupId ? ` or ${personName(people, step.slot.backupId)}` : ""}.` : " The treasurer signs last."}`
			}) : null,
			mine && entry.status === "changes" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				onClick: () => go({
					name: "entry",
					kind: "expense",
					entryId: entry.id,
					programId: entry.programId ?? void 0
				}),
				children: "Update and resubmit"
			}) : null,
			entry.status === "approved" && program && treasurerCovers(viewer, program, units) && !entry.paidNote && viewer.id !== entry.personId ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				className: "flex flex-col gap-3",
				onSubmit: (submit) => {
					submit.preventDefault();
					if (!paidMethod.trim()) return;
					markPaid(entry.id, paidDate, paidMethod);
				},
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-sm font-medium text-muted",
						children: "Marked as paid"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Date paid",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
							type: "date",
							value: paidDate,
							onChange: (event) => setPaidDate(event.target.value)
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Method, in your own words",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
							value: paidMethod,
							onChange: (event) => setPaidMethod(event.target.value),
							placeholder: "Parish cheque 2148, outside the app"
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "submit",
						disabled: !paidMethod.trim() || !paidDate,
						children: "Mark as paid"
					})
				]
			}) : null,
			entry.kind === "expense" && (entry.status === "approved" || entry.status === "posted") ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ComingLater, {
				title: "Payouts — Coming later",
				body: "The in-app disbursement, Interac e-Transfer, and cheque printing stay off. Use Mark as paid when the parish has paid the member outside Tresurely.",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "ghost",
					className: "mt-3 w-full",
					disabled: true,
					children: "Disburse from the fund"
				})
			}) : null
		]
	})] });
}
function actionLabel(action) {
	if (action === "submitted") return "Submitted";
	if (action === "approved") return "Approved";
	if (action === "returned") return "Sent back";
	if (action === "rejected") return "Rejected";
	if (action === "resubmitted") return "Resubmitted";
	if (action === "escalated") return "Escalated";
	return "Marked as paid";
}
function ActivityScreen({ tab = false }) {
	const viewer = useViewer();
	const entries = useLedger((s) => s.entries);
	const programs = useLedger((s) => s.programs);
	const units = useLedger((s) => s.units);
	const [filter, setFilter] = (0, import_react.useState)("all");
	const wide = seesAllFunds(viewer) || viewer.role === "fund_coordinator";
	const visible = visibleEntries(viewer, entries, programs, units);
	const rows = (0, import_react.useMemo)(() => {
		return visible.filter((entry) => {
			if (!wide && entry.personId !== viewer.id) return false;
			if (filter === "approved") return entry.status === "approved" || entry.status === "posted";
			if (filter === "waiting") return entry.status === "pending" || entry.status === "changes";
			return true;
		});
	}, [
		visible,
		filter,
		viewer.id,
		wide
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		tab ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
			className: "px-4 pt-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted",
				children: ORG
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-lg font-medium",
				children: wide ? "Activity" : "My claims"
			})]
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BackHeader, { title: wide ? "Activity" : "My claims" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "flex gap-2 px-4 py-3",
			children: [
				["all", "All"],
				["approved", "Approved"],
				["waiting", "Waiting"]
			].map(([key, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
				selected: filter === key,
				onClick: () => setFilter(key),
				children: label
			}, key))
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-col px-4",
			children: [rows.map((entry) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EntryRow, { entry }, entry.id)), rows.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "rounded-3xl border border-line px-4 py-6 text-sm text-muted",
				children: "No transactions yet. Record a gift or submit an expense and it will show up here."
			}) : null]
		})
	] });
}
function ClaimsScreen() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ActivityScreen, { tab: true });
}
function PeopleScreen() {
	const viewer = useViewer();
	const people = useLedger((s) => s.people);
	const units = useLedger((s) => s.units);
	const go = useLedger((s) => s.go);
	const list = visiblePeople(viewer, people, units);
	if (viewer.role !== "admin") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BackHeader, { title: "People" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "px-4 py-6 text-sm text-muted",
		children: "An admin manages people and roles. You can switch person from More."
	})] });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "px-4 pt-6 pb-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted",
				children: ORG
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-lg font-medium",
				children: "People and roles"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 mb-4 text-sm text-muted",
				children: "Roles decide which screens someone sees. Fund approvers are also named on each fund."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col gap-3",
				children: [list.map((person) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PersonCard, { personId: person.id }, `${person.id}-${person.role}-${person.bands.join("-")}`)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "ghost",
					onClick: () => go({ name: "invite" }),
					children: "Add a person"
				})]
			})
		]
	});
}
function PersonCard({ personId }) {
	const person = useLedger((s) => s.people.find((item) => item.id === personId));
	const units = useLedger((s) => s.units);
	const updatePerson = useLedger((s) => s.updatePerson);
	const [open, setOpen] = (0, import_react.useState)(false);
	const [role, setRole] = (0, import_react.useState)(person?.role ?? "member");
	const [bands, setBands] = (0, import_react.useState)(person?.bands ?? []);
	if (!person) return null;
	function toggle(band) {
		setBands((current) => current.includes(band) ? current.filter((item) => item !== band) : [...current, band]);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-3xl bg-surface p-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			type: "button",
			onClick: () => setOpen((value) => !value),
			className: "flex w-full items-center justify-between text-left",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "block font-medium",
				children: person.name
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "text-sm text-muted",
				children: [
					roleLabel(person.role),
					" · ",
					units.find((unit) => unit.id === person.unitId)?.name,
					person.bands.length > 0 ? ` · ${person.bands.join(" · ")}` : ""
				]
			})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-sm text-muted",
				children: open ? "Close" : "Edit"
			})]
		}), open ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-4 flex flex-col gap-3",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex flex-wrap gap-2",
					children: ROLES.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
						selected: role === item,
						onClick: () => setRole(item),
						children: roleLabel(item)
					}, item))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex flex-wrap gap-2",
					children: BANDS.map((band) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
						selected: bands.includes(band),
						onClick: () => toggle(band),
						children: band
					}, band))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					onClick: () => {
						updatePerson(person.id, {
							role,
							bands
						});
						setOpen(false);
					},
					children: "Save"
				})
			]
		}) : null]
	});
}
function OpeningForm({ programId }) {
	const existing = useLedger((s) => s.entries.find((entry) => entry.openingBalance && entry.programId === programId));
	const setOpeningBalance = useLedger((s) => s.setOpeningBalance);
	const [amount, setAmount] = (0, import_react.useState)(existing ? String(existing.amount / 100) : "");
	const [date, setDate] = (0, import_react.useState)(existing?.date ?? todayISO());
	const cents = Math.round(Number(amount) * 100);
	const ready = amount.trim() !== "" && Number.isFinite(cents) && cents >= 0 && Boolean(date);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
		className: "flex flex-col gap-3 rounded-3xl bg-surface p-4",
		onSubmit: (event) => {
			event.preventDefault();
			if (!ready) return;
			setOpeningBalance(programId, cents, date);
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "font-medium",
				children: "Opening balance"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted",
				children: "What is already in this fund, as of a date. Not a gift."
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
				label: "Amount in dollars",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
					inputMode: "decimal",
					value: amount,
					onChange: (event) => setAmount(event.target.value),
					placeholder: "1200"
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
				label: "As of",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
					type: "date",
					value: date,
					onChange: (event) => setDate(event.target.value)
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				type: "submit",
				disabled: !ready,
				children: existing ? "Update opening balance" : "Record opening balance"
			})
		]
	});
}
function pendingForViewer(viewerUnitId, units, requests) {
	return requests.filter((request) => request.status === "pending" && isInSubtree(units, viewerUnitId, request.unitId));
}
function JoinRequestBadge() {
	const viewer = useViewer();
	const units = useLedger((s) => s.units);
	const requests = useLedger((s) => s.joinRequests);
	const go = useLedger((s) => s.go);
	if (viewer.role !== "treasurer" && viewer.role !== "church_leader" && viewer.role !== "admin") return null;
	const pending = pendingForViewer(viewer.unitId, units, requests);
	if (pending.length === 0) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		onClick: () => go({ name: "requests" }),
		className: "rounded-3xl bg-accent px-5 py-4 text-left text-accent-fg",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "block text-sm",
				children: "Join requests"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "font-display text-4xl leading-none tracking-tight",
				children: pending.length
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "mt-2 block text-sm",
				children: "Someone asked to join with a church ID. Approve a role, or decline."
			})
		]
	});
}
function JoinRequestsScreen() {
	const viewer = useViewer();
	const units = useLedger((s) => s.units);
	const programs = useLedger((s) => s.programs);
	const requests = useLedger((s) => s.joinRequests);
	const decide = useLedger((s) => s.decideJoinRequest);
	const pending = pendingForViewer(viewer.unitId, units, requests);
	const [role, setRole] = (0, import_react.useState)("member");
	const [fundId, setFundId] = (0, import_react.useState)(programs[0]?.id ?? "");
	const needsFund = role === "member" || role === "fund_coordinator";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "px-4 pt-6 pb-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BackHeader, {
				title: "Join requests",
				hint: "A church ID never opens the books by itself."
			}),
			pending.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted",
				children: "No one is waiting."
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "flex flex-col gap-4",
				children: pending.map((request) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "rounded-3xl bg-surface p-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-medium",
							children: request.name
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-sm text-muted",
							children: [
								request.email,
								" · ",
								request.code
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-3 flex flex-wrap gap-2",
							children: [
								["member", "Member"],
								["fund_coordinator", "Coordinator"],
								["church_leader", "Church leader"],
								["fund_approver", "Approver"]
							].map(([value, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
								selected: role === value,
								onClick: () => setRole(value),
								children: label
							}, value))
						}),
						needsFund ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Fund they can see",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
								className: "mt-2 h-12 w-full rounded-xl border border-line bg-surface-2 px-3",
								value: fundId,
								onChange: (event) => setFundId(event.target.value),
								children: programs.map((program) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: program.id,
									children: program.name
								}, program.id))
							})
						}) : null,
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-4 flex flex-col gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								disabled: needsFund && !fundId,
								onClick: () => decide(request.id, {
									status: "approved",
									role,
									fundId: needsFund ? fundId : null
								}),
								children: "Approve"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "ghost",
								onClick: () => decide(request.id, { status: "declined" }),
								children: "Decline"
							})]
						})
					]
				}, request.id))
			})
		]
	});
}
function GettingStartedCard() {
	const dismissed = useLedger((s) => s.checklistDismissed);
	const dismiss = useLedger((s) => s.dismissChecklist);
	const books = useLedger((s) => s.books);
	const units = useLedger((s) => s.units);
	const people = useLedger((s) => s.people);
	const programs = useLedger((s) => s.programs);
	const entries = useLedger((s) => s.entries);
	const go = useLedger((s) => s.go);
	const viewer = useViewer();
	if (books !== "own" || dismissed) return null;
	if (viewer.role !== "treasurer" && viewer.role !== "admin" && viewer.role !== "church_leader") return null;
	const items = gettingStarted({
		units,
		people,
		programs,
		entries
	});
	const finished = items.filter((item) => item.done).length;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "rounded-3xl bg-surface p-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-baseline justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-medium",
					children: "Getting started"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "text-sm text-muted",
					onClick: dismiss,
					children: "Dismiss"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-1 text-sm text-muted",
				children: [
					finished,
					" of ",
					items.length,
					" done"
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-3 flex flex-col gap-3",
				children: items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					className: "w-full text-left",
					onClick: () => {
						if (item.id === "fund") go({
							name: "fund",
							id: "new"
						});
						if (item.id === "church") go({ name: "church" });
						if (item.id === "invite") go({ name: "invite" });
						if (item.id === "entry") go({
							name: "entry",
							kind: "income"
						});
						if (item.id === "opening") {
							const fund = programs[0];
							if (fund) go({
								name: "program",
								id: fund.id
							});
							else go({
								name: "fund",
								id: "new"
							});
						}
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: item.done ? "text-muted" : "font-medium",
						children: item.done ? `Done · ${item.label}` : item.label
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "block text-sm text-muted",
						children: item.hint
					})]
				}) }, item.id))
			})
		]
	});
}
function InviteScreen() {
	const viewer = useViewer();
	const invite = useLedger((s) => s.invite);
	const inviteSomeone = useLedger((s) => s.inviteSomeone);
	const programs = useLedger((s) => s.programs);
	const [link, setLink] = (0, import_react.useState)("");
	const [name, setName] = (0, import_react.useState)("");
	const [role, setRole] = (0, import_react.useState)("member");
	const [bands, setBands] = (0, import_react.useState)(["Youth"]);
	if (viewer.role === "treasurer" || viewer.role === "church_leader") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InviteLinkForm, {
		programs,
		onCreate: (input) => {
			const id = inviteSomeone(input);
			const code = useLedger.getState().units.find((unit) => unit.id === (input.unitId ?? useLedger.getState().viewerId))?.code;
			setLink(id && code ? joinUrl(code, id) : "");
		},
		link
	});
	if (viewer.role !== "admin") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BackHeader, { title: "Add a person" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "px-4 py-8 text-sm text-muted",
		children: "Ask a treasurer to invite you. You only see funds you are added to."
	})] });
	function toggle(band) {
		setBands((current) => current.includes(band) ? current.filter((item) => item !== band) : [...current, band]);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BackHeader, {
		title: "Add a person",
		hint: "They appear on the demo sign-in list"
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
		className: "flex flex-col gap-4 px-4 pt-3 pb-6",
		onSubmit: (event) => {
			event.preventDefault();
			if (!name.trim() || bands.length === 0) return;
			invite(name, role, bands);
			setName("");
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
				label: "Name",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
					value: name,
					onChange: (event) => setName(event.target.value),
					placeholder: "Leah Thomas"
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex flex-wrap gap-2",
				children: ROLES.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
					selected: role === item,
					onClick: () => setRole(item),
					children: roleLabel(item)
				}, item))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mb-2 text-sm font-medium text-muted",
				children: "Bands"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex flex-wrap gap-2",
				children: BANDS.map((band) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
					selected: bands.includes(band),
					onClick: () => toggle(band),
					children: band
				}, band))
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				type: "submit",
				disabled: !name.trim() || bands.length === 0,
				children: "Add person"
			})
		]
	})] });
}
function InviteLinkForm({ programs, onCreate, link }) {
	const units = useLedger((s) => s.units);
	const viewer = useViewer();
	const churches = units.filter((unit) => unit.kind === "church" && unit.code && isInSubtree(units, viewer.unitId, unit.id));
	const targets = churches.length > 0 ? churches : units.filter((unit) => unit.code && isInSubtree(units, viewer.unitId, unit.id));
	const [churchId, setChurchId] = (0, import_react.useState)(targets[0]?.id ?? viewer.unitId);
	const [name, setName] = (0, import_react.useState)("");
	const [email, setEmail] = (0, import_react.useState)("");
	const [role, setRole] = (0, import_react.useState)("church_leader");
	const [fundId, setFundId] = (0, import_react.useState)(programs[0]?.id ?? "");
	const ready = name.trim().length > 1 && (email.trim() === "" || emailOk(email));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BackHeader, {
		title: "Invite someone",
		hint: "The link carries the church ID"
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
		className: "flex flex-col gap-4 px-4 pt-3 pb-6",
		onSubmit: (event) => {
			event.preventDefault();
			if (!ready) return;
			onCreate({
				name,
				email,
				role,
				unitId: churchId,
				fundId: role === "member" || role === "fund_coordinator" ? fundId : void 0
			});
			setName("");
			setEmail("");
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
				label: "Church",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
					className: "h-12 w-full rounded-xl border border-line bg-surface-2 px-3",
					value: churchId,
					onChange: (event) => setChurchId(event.target.value),
					children: targets.map((unit) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
						value: unit.id,
						children: [
							unit.name,
							" · ",
							unit.code
						]
					}, unit.id))
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
				label: "Name",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
					value: name,
					onChange: (event) => setName(event.target.value),
					placeholder: "Imani Brooks"
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
				label: "Email, if you have it",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
					value: email,
					onChange: (event) => setEmail(event.target.value),
					placeholder: "imani@parish.ca",
					inputMode: "email"
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex flex-wrap gap-2",
				children: [
					["church_leader", "Church leader"],
					["fund_coordinator", "Coordinator"],
					["member", "Member"]
				].map(([value, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
					selected: role === value,
					onClick: () => setRole(value),
					children: label
				}, value))
			}),
			role !== "church_leader" && programs.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
				label: "Fund they can see",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
					className: "h-12 w-full rounded-xl border border-line bg-surface-2 px-3",
					value: fundId,
					onChange: (event) => setFundId(event.target.value),
					children: programs.map((program) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
						value: program.id,
						children: program.name
					}, program.id))
				})
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				type: "submit",
				disabled: !ready,
				children: "Create invite link"
			}),
			link ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "break-all text-sm text-muted",
				children: link
			}) : null,
			link ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				type: "button",
				variant: "ghost",
				onClick: () => void navigator.clipboard?.writeText(link),
				children: "Copy link"
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted",
				children: "Members only see the fund you attach. There is no email server, so copy the link."
			})
		]
	})] });
}
function SimpleHome() {
	const viewer = useViewer();
	const go = useLedger((s) => s.go);
	const role = viewer.role;
	const actions = [];
	if (role === "fund_approver" || role === "treasurer") actions.push({
		label: "Approve claims",
		onClick: () => go({ name: "approvals" })
	});
	if (role === "admin") {
		actions.push({
			label: "People and roles",
			onClick: () => go({ name: "people" })
		});
		actions.push({
			label: "Funds",
			onClick: () => go({ name: "programs" })
		});
	}
	if (role === "church_leader") {
		actions.push({
			label: "Add fund",
			onClick: () => go({
				name: "fund",
				id: "new"
			})
		});
		actions.push({
			label: "Church funds",
			onClick: () => go({ name: "programs" })
		});
	}
	if (role === "treasurer") {
		actions.push({
			label: "Add fund",
			onClick: () => go({
				name: "fund",
				id: "new"
			})
		});
		actions.push({
			label: "Add church",
			onClick: () => go({ name: "church" })
		});
		actions.push({
			label: "Org tree",
			onClick: () => go({ name: "tree" })
		});
	}
	if (role !== "admin") actions.push({
		label: "Submit an expense",
		onClick: () => go({
			name: "entry",
			kind: "expense"
		})
	});
	if (role === "treasurer" || role === "admin") actions.push({
		label: "Weekly report",
		onClick: () => go({ name: "report" })
	});
	if (role === "treasurer") actions.push({
		label: "Fund balances",
		onClick: () => go({ name: "balances" })
	});
	actions.push({
		label: "My claims",
		onClick: () => go({ name: "claims" })
	});
	actions.push({
		label: "Upcoming events",
		onClick: () => go({ name: "events" })
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex min-h-[calc(100dvh-7rem)] flex-col px-4 pt-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted",
					children: ORG
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "font-display mt-6 text-4xl leading-none tracking-tight",
					children: "Tresurely"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-3 text-sm text-muted",
					children: [
						viewer.name,
						" · ",
						roleLabel(role)
					]
				})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex-1" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex flex-col gap-3 pb-6",
				children: actions.map((action, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: index === 0 ? "primary" : "ghost",
					className: "w-full",
					onClick: action.onClick,
					children: action.label
				}, action.label))
			})
		]
	});
}
function sliceOf(state) {
	return {
		units: state.units,
		people: state.people,
		programs: state.programs,
		entries: state.entries,
		events: state.events,
		registrations: state.registrations,
		joinRequests: state.joinRequests
	};
}
/**
* Keep the on-screen books aligned with Supabase. No-ops when the URL and anon
* key are unset, so the on-device app is unchanged.
*/
function startRemoteSync() {
	if (!supabaseConfigured()) return () => void 0;
	let applying = false;
	let ready = false;
	let lastSlice = null;
	let session = null;
	let timer = 0;
	const apply = (slice) => {
		const state = useLedger.getState();
		const people = stampSession(slice.people, session);
		const mine = session ? people.find((person) => person.authUserId === session?.userId) : void 0;
		const ownRequest = session ? slice.joinRequests.find((request) => request.email.toLowerCase() === session?.email.toLowerCase()) : void 0;
		const inSetup = [
			"created-id",
			"churches",
			"church",
			"org",
			"duplicate",
			"fund",
			"balance",
			"invite"
		].includes(state.onboarding);
		applying = true;
		const nextSlice = {
			...slice,
			people
		};
		useLedger.setState({
			units: slice.units,
			people,
			programs: slice.programs,
			entries: slice.entries,
			events: slice.events,
			registrations: slice.registrations,
			joinRequests: slice.joinRequests,
			...mine ? {
				viewerId: mine.id,
				signedIn: true,
				books: "own",
				...inSetup ? {} : { onboarding: "done" }
			} : {},
			...ownRequest && !mine && !inSetup ? {
				pendingRequestId: ownRequest.id,
				pendingAccount: state.pendingAccount ?? {
					name: ownRequest.name,
					email: ownRequest.email
				},
				onboarding: "pending",
				signedIn: false
			} : {}
		});
		lastSlice = nextSlice;
		applying = false;
	};
	const changed = (prev, next) => {
		const before = new Map((prev ?? []).map((item) => [item.id, JSON.stringify(item)]));
		return next.filter((item) => before.get(item.id) !== JSON.stringify(item));
	};
	const pull = async () => {
		session = await remoteSession();
		if (!session) return;
		const slice = await pullLedger();
		if (!slice) return;
		apply(slice);
	};
	const push = async () => {
		if (!ready || applying) return;
		const raw = sliceOf(useLedger.getState());
		const people = stampSession(raw.people, session);
		const slice = {
			units: changed(lastSlice?.units, raw.units),
			people: changed(lastSlice?.people, people),
			programs: changed(lastSlice?.programs, raw.programs),
			entries: changed(lastSlice?.entries, raw.entries),
			events: changed(lastSlice?.events, raw.events),
			registrations: changed(lastSlice?.registrations, raw.registrations),
			joinRequests: changed(lastSlice?.joinRequests, raw.joinRequests)
		};
		if (Object.values(slice).every((rows) => rows.length === 0)) return;
		try {
			await pushLedger(slice, session);
			lastSlice = {
				...raw,
				people
			};
		} catch (error) {
			useLedger.setState({ notice: error instanceof Error ? error.message : "The shared books rejected that change." });
		}
	};
	const empty = {
		units: [],
		people: [],
		programs: [],
		entries: [],
		events: [],
		registrations: [],
		joinRequests: []
	};
	applying = true;
	if (useLedger.getState().books === "demo") useLedger.setState({
		onboarding: "welcome",
		signedIn: false,
		books: "empty",
		viewerId: ""
	});
	useLedger.setState(empty);
	lastSlice = empty;
	applying = false;
	(async () => {
		try {
			await pull();
		} catch (error) {
			useLedger.setState({ notice: error instanceof Error ? error.message : "Could not open the shared books." });
		} finally {
			ready = true;
		}
	})();
	const unsubscribe = useLedger.subscribe(() => {
		push();
	});
	timer = window.setInterval(() => {
		pull().catch(() => void 0);
	}, 4e3);
	return () => {
		unsubscribe();
		window.clearInterval(timer);
	};
}
function Shell({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "min-h-dvh bg-bg text-fg",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mx-auto flex min-h-dvh w-full max-w-md flex-col px-4 pt-10 pb-10 md:border-x md:border-line",
			children
		})
	});
}
function WelcomeScreen() {
	const step = useLedger((s) => s.onboarding);
	if (step === "account") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AccountStep, {});
	if (step === "church-id") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChurchIdStep, {});
	if (step === "not-found") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NotFoundStep, {});
	if (step === "pending") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PendingStep, {});
	if (step === "duplicate") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DuplicateStep, {});
	if (step === "org") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(OrgStep, {});
	if (step === "created-id") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CreatedIdStep, {});
	if (step === "churches" || step === "church") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChurchesStep, {});
	if (step === "fund") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FundStep, {});
	if (step === "balance") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BalanceStep, {});
	if (step === "invite") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InviteStep, {});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Intro, {});
}
function Intro() {
	const startSetup = useLedger((s) => s.startSetup);
	const loadDemo = useLedger((s) => s.loadDemo);
	const shared = supabaseConfigured();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm text-muted",
			children: "Church fund bookkeeping"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "font-display mt-2 text-5xl leading-none tracking-tight",
			children: "Tresurely"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-4 max-w-sm text-sm text-muted",
			children: shared ? "This demo shares one set of books. Sign in with your email and a password. Tresurely does not send money." : "Tresurely keeps the books for a church family. You record gifts and expenses, and a claim walks through the people who must approve it. Tresurely does not send money."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-8 flex flex-col gap-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				onClick: startSetup,
				children: "Get started"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				variant: "ghost",
				onClick: loadDemo,
				children: "Load demo data"
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-6 text-sm text-muted",
			children: "Demo data is a sample parish. It is not loaded until you ask for it."
		})
	] });
}
function AccountStep() {
	const saveAccount = useLedger((s) => s.saveAccount);
	const [name, setName] = (0, import_react.useState)("");
	const [email, setEmail] = (0, import_react.useState)("");
	const [password, setPassword] = (0, import_react.useState)("");
	const [error, setError] = (0, import_react.useState)("");
	const shared = supabaseConfigured();
	const ready = name.trim().length > 1 && emailOk(email) && (!shared || password.length >= 6);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StepLabel, {
		n: 1,
		title: "Your name",
		hint: "Next you will enter a church ID, or set up a new church."
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
		className: "mt-6 flex flex-col gap-4",
		onSubmit: (event) => {
			event.preventDefault();
			if (!ready) return;
			(async () => {
				if (shared) {
					const message = await signUpWithPassword(name, email, password);
					if (message) {
						setError(message);
						return;
					}
				}
				saveAccount(name, email);
			})();
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
				label: "Your name",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
					value: name,
					onChange: (event) => setName(event.target.value),
					placeholder: "Thomas Reid"
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
				label: "Email",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
					value: email,
					onChange: (event) => setEmail(event.target.value),
					placeholder: "thomas@parish.ca",
					inputMode: "email"
				})
			}),
			shared ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
				label: "Password",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
					type: "password",
					value: password,
					onChange: (event) => setPassword(event.target.value),
					placeholder: "At least 6 characters"
				})
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted",
				children: shared ? "Email and password, for this shared demo. No codes and no Google sign-in." : "No password, no code, and no Google sign-in. The email is how people know the account. Sign-in on this device is still picking your name."
			}),
			error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-bad",
				children: error
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				type: "submit",
				disabled: !ready,
				children: "Continue"
			})
		]
	})] });
}
function ChurchIdStep() {
	const submitChurchId = useLedger((s) => s.submitChurchId);
	const startNewOrg = useLedger((s) => s.startNewOrg);
	const [code, setCode] = (0, import_react.useState)("");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "font-display text-4xl leading-none tracking-tight",
			children: "Enter your church ID"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-3 text-sm text-muted",
			children: "A leader shares a code such as STA-4821. You do not invent one. An ID on its own does not open the books."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			className: "mt-6 flex flex-col gap-4",
			onSubmit: (event) => {
				event.preventDefault();
				if (code.trim()) submitChurchId(code);
			},
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Church ID",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
						value: code,
						onChange: (event) => setCode(event.target.value),
						placeholder: "STA-4821",
						autoCapitalize: "characters"
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					type: "submit",
					disabled: !code.trim(),
					children: "Look up"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					type: "button",
					variant: "ghost",
					onClick: startNewOrg,
					children: "Set up a new church or organization"
				})
			]
		})
	] });
}
function NotFoundStep() {
	const backToChurchId = useLedger((s) => s.backToChurchId);
	const startNewOrg = useLedger((s) => s.startNewOrg);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "font-display text-4xl leading-none tracking-tight",
			children: "No church with that ID"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-3 text-sm text-muted",
			children: "That code is not on this device. Check the letters and numbers, or set up a new church."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-6 flex flex-col gap-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				onClick: backToChurchId,
				children: "Try another ID"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				variant: "ghost",
				onClick: startNewOrg,
				children: "Set up a new church or organization"
			})]
		})
	] });
}
function PendingStep() {
	const request = useLedger((s) => s.joinRequests.find((item) => item.id === s.pendingRequestId));
	const check = useLedger((s) => s.checkJoinRequest);
	const openLeader = useLedger((s) => s.openLeaderSignIn);
	const back = useLedger((s) => s.backToChurchId);
	const notice = useLedger((s) => s.notice);
	const declined = request?.status === "declined";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "font-display text-4xl leading-none tracking-tight",
			children: declined ? "Request declined" : "Request pending"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-3 text-sm text-muted",
			children: declined ? "A leader declined this request. You still cannot see any funds." : "A church leader or treasurer has to approve you. Until then you see no funds, balances, or claims."
		}),
		request ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "mt-4 text-sm",
			children: ["Church ID ", request.code]
		}) : null,
		notice ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-3 text-sm text-muted",
			children: notice
		}) : null,
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-6 flex flex-col gap-3",
			children: [
				declined ? null : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					onClick: check,
					children: "Check again"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "ghost",
					onClick: openLeader,
					children: "Leader sign-in on this device"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "ghost",
					onClick: back,
					children: "Enter a different ID"
				})
			]
		})
	] });
}
function DuplicateStep() {
	const units = useLedger((s) => s.units);
	const requests = useLedger((s) => s.joinRequests);
	const requestJoin = useLedger((s) => s.requestJoin);
	const [name, setName] = (0, import_react.useState)("");
	const [city, setCity] = (0, import_react.useState)("");
	const saveOrg = useLedger((s) => s.saveOrg);
	const [matches, setMatches] = (0, import_react.useState)([]);
	const [looked, setLooked] = (0, import_react.useState)(false);
	const [createAnyway, setCreateAnyway] = (0, import_react.useState)(false);
	const [kind, setKind] = (0, import_react.useState)("church");
	const [currency, setCurrency] = (0, import_react.useState)("CAD");
	const [cra, setCra] = (0, import_react.useState)("");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "font-display text-4xl leading-none tracking-tight",
			children: "Is this your church?"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-3 text-sm text-muted",
			children: "We look for the same name and city before creating a second organization."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			className: "mt-6 flex flex-col gap-4",
			onSubmit: (event) => {
				event.preventDefault();
				(async () => {
					if (supabaseConfigured()) setMatches(await searchChurches(name, city));
					else setMatches(localDirectory(units, requests).searchByNameCity(name, city));
					setLooked(true);
				})();
			},
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Name",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
						value: name,
						onChange: (event) => setName(event.target.value),
						placeholder: "St. Brigid"
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "City",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
						value: city,
						onChange: (event) => setCity(event.target.value),
						placeholder: "Toronto"
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					type: "submit",
					disabled: name.trim().length < 2 || city.trim().length < 2,
					children: "Search"
				})
			]
		}),
		looked && matches.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-4 text-sm text-muted",
			children: "No match on this device."
		}) : null,
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-4 flex flex-col gap-3",
			children: [
				matches.map((match) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => requestJoin(match.code),
					className: "rounded-3xl bg-surface px-4 py-3 text-left",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "block font-medium",
						children: match.name
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "text-sm text-muted",
						children: [
							match.city,
							" · ",
							match.code
						]
					})]
				}, match.code)),
				looked && matches.length > 0 && !createAnyway ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					type: "button",
					variant: "ghost",
					onClick: () => setCreateAnyway(true),
					children: "None of these — create a new one"
				}) : null,
				looked && (matches.length === 0 || createAnyway) ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex flex-col gap-2",
						children: LEVELS.map((level) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setKind(level.kind),
							className: `rounded-3xl px-4 py-3 text-left ${kind === level.kind ? "bg-accent text-accent-fg" : "bg-surface"}`,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block font-medium",
								children: level.label
							})
						}, level.kind))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "CRA charity number, if you have one",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
							value: cra,
							onChange: (event) => setCra(event.target.value),
							placeholder: "123456789 RR 0001"
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex flex-wrap gap-2",
						children: CURRENCIES.map((code) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
							selected: currency === code,
							onClick: () => setCurrency(code),
							children: code
						}, code))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "button",
						onClick: () => saveOrg({
							name,
							city,
							kind,
							currency,
							craNumber: cra
						}),
						children: "Create this organization"
					})
				] }) : null
			]
		})
	] });
}
function OrgStep({ initialName = "", initialCity = "" }) {
	const saveOrg = useLedger((s) => s.saveOrg);
	const [name, setName] = (0, import_react.useState)(initialName);
	const [city, setCity] = (0, import_react.useState)(initialCity);
	const [cra, setCra] = (0, import_react.useState)("");
	const [kind, setKind] = (0, import_react.useState)("church");
	const [currency, setCurrency] = (0, import_react.useState)("CAD");
	const ready = name.trim().length > 1 && city.trim().length > 1;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StepLabel, {
		n: 2,
		title: "Your organization",
		hint: "The level you sit at. Churches are created under it."
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
		className: "mt-6 flex flex-col gap-4",
		onSubmit: (event) => {
			event.preventDefault();
			if (ready) saveOrg({
				name,
				city,
				kind,
				currency,
				craNumber: cra
			});
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
				label: "Organization name",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
					value: name,
					onChange: (event) => setName(event.target.value),
					placeholder: "St. Brigid"
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
				label: "City",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
					value: city,
					onChange: (event) => setCity(event.target.value),
					placeholder: "Toronto"
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
				label: "CRA charity number, if you have one",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
					value: cra,
					onChange: (event) => setCra(event.target.value),
					placeholder: "123456789 RR 0001"
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex flex-col gap-2",
				children: LEVELS.map((level) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => setKind(level.kind),
					className: `rounded-3xl px-4 py-3 text-left ${kind === level.kind ? "bg-accent text-accent-fg" : "bg-surface"}`,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "block font-medium",
						children: level.label
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: `text-sm ${kind === level.kind ? "text-accent-fg/80" : "text-muted"}`,
						children: level.hint
					})]
				}, level.kind))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mb-2 text-sm font-medium text-muted",
				children: "Currency"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex flex-wrap gap-2",
				children: CURRENCIES.map((code) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
					selected: currency === code,
					onClick: () => setCurrency(code),
					children: code
				}, code))
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				type: "submit",
				disabled: !ready,
				children: "Create organization"
			})
		]
	})] });
}
function CreatedIdStep() {
	const code = useLedger((s) => s.issuedCode);
	const skip = useLedger((s) => s.skipOnboarding);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "font-display text-4xl leading-none tracking-tight",
			children: "Your church ID"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-3 text-sm text-muted",
			children: "Share this code. People request to join with it. They cannot type an ID of their own."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-6 rounded-3xl bg-surface px-4 py-6 text-center font-display text-4xl tracking-tight",
			children: code
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-4 flex flex-col gap-3",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					type: "button",
					variant: "ghost",
					onClick: () => code && void navigator.clipboard?.writeText(code),
					children: "Copy ID"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					type: "button",
					variant: "ghost",
					onClick: () => {
						if (!code) return;
						if (navigator.share) navigator.share({
							title: "Tresurely church ID",
							text: code
						});
						else navigator.clipboard?.writeText(code);
					},
					children: "Share ID"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					type: "button",
					onClick: skip,
					children: "Add churches"
				})
			]
		})
	] });
}
function ChurchesStep() {
	const units = useLedger((s) => s.units);
	const viewerId = useLedger((s) => s.viewerId);
	const people = useLedger((s) => s.people);
	const addSetupUnit = useLedger((s) => s.addSetupUnit);
	const skip = useLedger((s) => s.skipOnboarding);
	const viewer = people.find((person) => person.id === viewerId);
	const parents = units.filter((unit) => unit.kind !== "church" && (unit.id === viewer?.unitId || unit.parentId));
	const [parentId, setParentId] = (0, import_react.useState)(viewer?.unitId ?? "");
	const [kind, setKind] = (0, import_react.useState)("church");
	const [name, setName] = (0, import_react.useState)("");
	const [city, setCity] = (0, import_react.useState)("");
	const [leader, setLeader] = (0, import_react.useState)("");
	const [email, setEmail] = (0, import_react.useState)("");
	const added = units.filter((unit) => unit.parentId);
	const ready = name.trim().length > 1 && (kind !== "church" || leader.trim().length > 1);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "font-display text-4xl leading-none tracking-tight",
			children: "Churches and levels"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-3 text-sm text-muted",
			children: "Add as many as you need. Each church gets its own ID."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			className: "mt-6 flex flex-col gap-4",
			onSubmit: (event) => {
				event.preventDefault();
				if (!ready) return;
				addSetupUnit({
					name,
					city,
					kind,
					parentId,
					leaderName: leader,
					leaderEmail: email
				});
				setName("");
				setLeader("");
				setEmail("");
			},
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Under",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
						className: "h-12 w-full rounded-xl border border-line bg-surface-2 px-3",
						value: parentId,
						onChange: (event) => setParentId(event.target.value),
						children: parents.map((unit) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: unit.id,
							children: unit.name
						}, unit.id))
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex flex-wrap gap-2",
					children: LEVELS.map((level) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
						selected: kind === level.kind,
						onClick: () => setKind(level.kind),
						children: level.label
					}, level.kind))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Name",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
						value: name,
						onChange: (event) => setName(event.target.value),
						placeholder: "St. Brigid"
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "City",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
						value: city,
						onChange: (event) => setCity(event.target.value),
						placeholder: "Toronto"
					})
				}),
				kind === "church" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Church leader",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
						value: leader,
						onChange: (event) => setLeader(event.target.value),
						placeholder: "Ruth Abebe"
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Leader email, if you have it",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
						value: email,
						onChange: (event) => setEmail(event.target.value),
						placeholder: "ruth@parish.ca",
						inputMode: "email"
					})
				})] }) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					type: "submit",
					disabled: !ready,
					children: "Add another"
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "mt-4 flex flex-col gap-2",
			children: added.map((unit) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
				className: "rounded-2xl bg-surface px-4 py-3 text-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-medium",
					children: unit.name
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "text-muted",
					children: [" · ", unit.code]
				})]
			}, unit.id))
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			className: "mt-4",
			variant: "ghost",
			onClick: skip,
			children: "Continue"
		})
	] });
}
function FundStep() {
	const createStarterFund = useLedger((s) => s.createStarterFund);
	const skip = useLedger((s) => s.skipOnboarding);
	const [name, setName] = (0, import_react.useState)("");
	const [purpose, setPurpose] = (0, import_react.useState)("");
	const [target, setTarget] = (0, import_react.useState)("");
	const [closesOn, setClosesOn] = (0, import_react.useState)("");
	const [opened, setOpened] = (0, import_react.useState)(null);
	const ready = name.trim().length > 1 && purpose.trim().length > 1;
	const link = opened ? fundUrl("spend", opened) : "";
	if (opened) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StepLabel, {
			n: 4,
			title: "Expense link",
			hint: "Anyone with this link can submit a claim to this fund only."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-6 break-all rounded-3xl bg-surface px-4 py-4 text-sm",
			children: link
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-4 flex flex-col gap-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				type: "button",
				variant: "ghost",
				onClick: () => void navigator.clipboard?.writeText(link),
				children: "Copy link"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				type: "button",
				onClick: skip,
				children: "Continue"
			})]
		})
	] });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StepLabel, {
		n: 4,
		title: "First fund",
		hint: "Optional. A church fund is approved by its church leader. Otherwise you are the approver, and you still sign last."
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
		className: "mt-6 flex flex-col gap-4",
		onSubmit: (event) => {
			event.preventDefault();
			if (!ready) return;
			const dollars = target.trim() === "" ? 0 : Math.round(Number(target) * 100);
			const id = createStarterFund({
				name,
				purpose,
				budget: Number.isFinite(dollars) ? dollars : 0,
				closesOn
			});
			if (id) setOpened(id);
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
				label: "Fund name",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
					value: name,
					onChange: (event) => setName(event.target.value),
					placeholder: "Youth Ministry"
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
				label: "Purpose",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
					value: purpose,
					onChange: (event) => setPurpose(event.target.value),
					placeholder: "Youth nights and the Saturday van"
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
				label: "Target in dollars, optional",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
					inputMode: "decimal",
					value: target,
					onChange: (event) => setTarget(event.target.value),
					placeholder: "8000"
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
				label: "Close date, optional",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
					type: "date",
					value: closesOn,
					onChange: (event) => setClosesOn(event.target.value)
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				type: "submit",
				disabled: !ready,
				children: "Create fund"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				type: "button",
				variant: "ghost",
				onClick: skip,
				children: "Skip for now"
			})
		]
	})] });
}
function BalanceStep() {
	const programs = useLedger((s) => s.programs);
	const setOpeningBalance = useLedger((s) => s.setOpeningBalance);
	const skip = useLedger((s) => s.skipOnboarding);
	const [fundId, setFundId] = (0, import_react.useState)(programs[0]?.id ?? "");
	const [amount, setAmount] = (0, import_react.useState)("");
	const [date, setDate] = (0, import_react.useState)(todayISO());
	const cents = Math.round(Number(amount) * 100);
	const ready = Boolean(fundId) && Number.isFinite(cents) && cents >= 0 && amount.trim() !== "" && Boolean(date);
	if (programs.length === 0) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StepLabel, {
		n: 5,
		title: "Opening balance",
		hint: "Optional. Create a fund first if you want to record what is already in it."
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
		className: "mt-6",
		variant: "ghost",
		onClick: skip,
		children: "Skip for now"
	})] });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StepLabel, {
		n: 5,
		title: "Opening balance",
		hint: "Optional. What is already in the fund, as of a date. This is not a gift."
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
		className: "mt-6 flex flex-col gap-4",
		onSubmit: (event) => {
			event.preventDefault();
			if (!ready) return;
			setOpeningBalance(fundId, cents, date);
			skip();
		},
		children: [
			programs.length > 1 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
				label: "Fund",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
					className: "h-12 w-full rounded-xl border border-line bg-surface-2 px-3",
					value: fundId,
					onChange: (event) => setFundId(event.target.value),
					children: programs.map((program) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
						value: program.id,
						children: program.name
					}, program.id))
				})
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted",
				children: programs[0]?.name
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
				label: "Amount in dollars",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
					inputMode: "decimal",
					value: amount,
					onChange: (event) => setAmount(event.target.value),
					placeholder: "1200"
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
				label: "As of",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
					type: "date",
					value: date,
					onChange: (event) => setDate(event.target.value)
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				type: "submit",
				disabled: !ready,
				children: "Record opening balance"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				type: "button",
				variant: "ghost",
				onClick: skip,
				children: "Skip for now"
			})
		]
	})] });
}
function InviteStep() {
	const inviteSomeone = useLedger((s) => s.inviteSomeone);
	const programs = useLedger((s) => s.programs);
	const skip = useLedger((s) => s.skipOnboarding);
	const [name, setName] = (0, import_react.useState)("");
	const [email, setEmail] = (0, import_react.useState)("");
	const [role, setRole] = (0, import_react.useState)("church_leader");
	const units = useLedger((s) => s.units);
	const churches = units.filter((unit) => unit.kind === "church" && unit.code);
	const [churchId, setChurchId] = (0, import_react.useState)(churches[0]?.id ?? units.find((unit) => unit.code)?.id ?? "");
	const [fundId, setFundId] = (0, import_react.useState)(programs[0]?.id ?? "");
	const [links, setLinks] = (0, import_react.useState)([]);
	const ready = name.trim().length > 1 && (email.trim() === "" || emailOk(email));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StepLabel, {
			n: 6,
			title: "Invite people",
			hint: "Pick a church, then add people. The link carries that church ID plus a token."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			className: "mt-6 flex flex-col gap-4",
			onSubmit: (event) => {
				event.preventDefault();
				if (!ready) return;
				const code = units.find((unit) => unit.id === churchId)?.code;
				const id = inviteSomeone({
					name,
					email,
					role,
					unitId: churchId,
					fundId: role === "member" || role === "fund_coordinator" ? fundId : void 0
				});
				if (!id || !code) return;
				setLinks((current) => [...current, {
					name: name.trim(),
					href: joinUrl(code, id)
				}]);
				setName("");
				setEmail("");
			},
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Church",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
						className: "h-12 w-full rounded-xl border border-line bg-surface-2 px-3",
						value: churchId,
						onChange: (event) => setChurchId(event.target.value),
						children: (churches.length > 0 ? churches : units.filter((unit) => unit.code)).map((unit) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
							value: unit.id,
							children: [
								unit.name,
								" · ",
								unit.code
							]
						}, unit.id))
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Name",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
						value: name,
						onChange: (event) => setName(event.target.value),
						placeholder: "Imani Brooks"
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Email, if you have it",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
						value: email,
						onChange: (event) => setEmail(event.target.value),
						placeholder: "imani@parish.ca",
						inputMode: "email"
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex flex-wrap gap-2",
					children: [
						["church_leader", "Church leader"],
						["fund_coordinator", "Coordinator"],
						["member", "Member"]
					].map(([value, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
						selected: role === value,
						onClick: () => setRole(value),
						children: label
					}, value))
				}),
				role !== "church_leader" && programs.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Fund they can see",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
						className: "h-12 w-full rounded-xl border border-line bg-surface-2 px-3 text-base",
						value: fundId,
						onChange: (event) => setFundId(event.target.value),
						children: programs.map((program) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: program.id,
							children: program.name
						}, program.id))
					})
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					type: "submit",
					disabled: !ready,
					children: "Create invite link"
				})
			]
		}),
		links.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "mt-4 flex flex-col gap-3",
			children: links.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
				className: "rounded-3xl bg-surface px-4 py-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-medium",
						children: item.name
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 break-all text-sm text-muted",
						children: item.href
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "mt-2 text-sm",
						onClick: () => void navigator.clipboard?.writeText(item.href),
						children: "Copy link"
					})
				]
			}, item.href))
		}) : null,
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			className: "mt-6",
			variant: "ghost",
			onClick: skip,
			children: links.length > 0 ? "Go to the dashboard" : "Skip for now"
		})
	] });
}
function StepLabel({ n, title, hint }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "text-sm text-muted",
			children: [
				"Step ",
				n,
				" of 6"
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "font-display mt-2 text-4xl leading-none tracking-tight",
			children: title
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-3 text-sm text-muted",
			children: hint
		})
	] });
}
function viewKey(view) {
	if (view.name === "program" || view.name === "request" || view.name === "event" || view.name === "fund") return `${view.name}-${view.id}`;
	if (view.name === "entry") return `entry-${view.kind}-${view.entryId ?? view.programId ?? "new"}`;
	return view.name;
}
function Screen() {
	const view = useLedger((s) => s.view);
	const homeMode = useLedger((s) => s.homeMode);
	const viewer = useViewer();
	if (view.name === "home") return homeMode === "simple" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SimpleHome, {}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HomeScreen, {});
	if (view.name === "programs") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProgramsScreen, { tab: viewer.role === "admin" || viewer.role === "treasurer" || viewer.role === "church_leader" || viewer.role === "fund_coordinator" });
	if (view.name === "program") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProgramScreen, { id: view.id });
	if (view.name === "entry") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EntryScreen, {
		kind: view.kind,
		programId: view.programId,
		entryId: view.entryId
	});
	if (view.name === "approvals") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ApprovalsScreen, { tab: true });
	if (view.name === "request") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RequestScreen, { id: view.id });
	if (view.name === "claims") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClaimsScreen, {});
	if (view.name === "activity") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ActivityScreen, {});
	if (view.name === "people") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PeopleScreen, {});
	if (view.name === "invite") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InviteScreen, {});
	if (view.name === "events") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EventsScreen, { tab: viewer.role === "fund_approver" || viewer.role === "member" });
	if (view.name === "event") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EventScreen, { id: view.id });
	if (view.name === "report") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReportScreen, {});
	if (view.name === "balances") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BalancesScreen, {});
	if (view.name === "fund") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FundEditScreen, { id: view.id });
	if (view.name === "tree") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(OrgTreeScreen, {});
	if (view.name === "church") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AddChurchScreen, {});
	if (view.name === "install") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InstallScreen, {});
	if (view.name === "receipts") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReceiptsScreen, {});
	if (view.name === "requests") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(JoinRequestsScreen, {});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MoreScreen, {});
}
function StewardApp() {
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
	const [ready, setReady] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		setMoneyCurrency(currency);
	}, [currency]);
	(0, import_react.useEffect)(() => {
		const persist = useLedger.persist;
		if (!persist) {
			setReady(true);
			return;
		}
		if (persist.hasHydrated()) setReady(true);
		else {
			const pending = persist.rehydrate();
			if (pending && typeof pending.then === "function") pending.then(() => setReady(true));
			else setReady(true);
		}
		if (!("serviceWorker" in navigator)) return;
		const prefix = browserPathPrefix(window.location.hostname, window.location.pathname);
		const scope = prefix ? `${prefix}/` : "/";
		navigator.serviceWorker.register(`${scope}sw.js`, { scope }).catch(() => void 0);
	}, []);
	(0, import_react.useEffect)(() => {
		window.scrollTo(0, 0);
	}, [view]);
	(0, import_react.useEffect)(() => startRemoteSync(), []);
	if (!ready) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "min-h-dvh bg-bg" });
	if (onboarding !== "done") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WelcomeScreen, {});
	if (!signedIn || !viewer.id) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoginScreen, {});
	const home = {
		name: "home",
		label: "Home",
		icon: House,
		badge: 0
	};
	const more = {
		name: "more",
		label: "More",
		icon: Menu,
		badge: 0
	};
	const tabs = viewer.role === "admin" ? [
		home,
		{
			name: "people",
			label: "People",
			icon: Users,
			badge: 0
		},
		{
			name: "programs",
			label: "Funds",
			icon: Landmark,
			badge: 0
		},
		more
	] : viewer.role === "treasurer" ? [
		home,
		{
			name: "approvals",
			label: "Queue",
			icon: Inbox,
			badge: queueCount
		},
		{
			name: "programs",
			label: "Funds",
			icon: Landmark,
			badge: 0
		},
		more
	] : viewer.role === "church_leader" ? [
		home,
		{
			name: "approvals",
			label: "Review",
			icon: Inbox,
			badge: queueCount
		},
		{
			name: "programs",
			label: "Funds",
			icon: Landmark,
			badge: 0
		},
		more
	] : viewer.role === "fund_coordinator" ? [
		home,
		{
			name: "programs",
			label: "Funds",
			icon: Landmark,
			badge: 0
		},
		more
	] : viewer.role === "fund_approver" ? [
		home,
		{
			name: "approvals",
			label: "Review",
			icon: Inbox,
			badge: queueCount
		},
		{
			name: "events",
			label: "Events",
			icon: Calendar,
			badge: 0
		},
		more
	] : [
		home,
		{
			name: "claims",
			label: "Claims",
			icon: Receipt,
			badge: 0
		},
		{
			name: "events",
			label: "Events",
			icon: Calendar,
			badge: 0
		},
		more
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "min-h-dvh bg-bg text-fg",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative mx-auto min-h-dvh w-full max-w-md md:border-x md:border-line",
			children: [
				notice ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "no-print px-4 pt-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Notice, {
						text: notice,
						onClose: dismiss
					})
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
					className: "screen-in pb-28",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Screen, {})
				}, viewKey(view)),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
					className: "no-print fixed inset-x-0 bottom-0 z-10 mx-auto flex w-full max-w-md border-t border-line bg-bg px-1 pt-1",
					style: { paddingBottom: "max(0.5rem, env(safe-area-inset-bottom))" },
					children: tabs.map((tab) => {
						const active = view.name === tab.name;
						const Icon = tab.icon;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => root({ name: tab.name }),
							className: `relative flex h-14 flex-1 flex-col items-center justify-center gap-1 text-xs ${active ? "text-fg" : "text-subtle"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "relative",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
									className: "size-5",
									strokeWidth: 1.75
								}), tab.badge > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "absolute -top-2 -right-3 flex h-5 min-w-5 items-center justify-center rounded-full bg-accent px-1 text-xs font-medium text-accent-fg",
									children: tab.badge
								}) : null]
							}), tab.label]
						}, tab.name);
					})
				})
			]
		})
	});
}
function Home() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StewardApp, {});
}
//#endregion
export { Home as component };
