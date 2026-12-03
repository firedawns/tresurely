import { i as __toESM } from "../_runtime.mjs";
import { q as require_react, x as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as ArrowLeft, i as House, r as Inbox, t as Users } from "../_libs/lucide-react.mjs";
import { i as previewPathPrefix } from "./router-DRLF2OZU.mjs";
import { _ as useLedger, a as Field, c as Notice, d as canSeeProgram, f as money, g as todayISO, h as signedMoney, i as EXPENSE_CATEGORIES, m as pushDigit, n as Button, o as INCOME_CATEGORIES, p as prettyDate, r as Chip, s as Keypad, t as BANDS, u as TextInput, v as useViewer } from "./ui-BeURcYrJ.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-BQVxnWwB.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function fundUrl(kind, programId) {
	const path = `/${kind}/${programId}`;
	if (typeof window === "undefined") return path;
	const prefix = previewPathPrefix(window.location.hostname, window.location.pathname) ?? "";
	return `${window.location.origin}${prefix}${path}`;
}
function isPosted(entry) {
	return entry.status === "posted";
}
function availableCash(entries) {
	return entries.reduce((sum, entry) => {
		if (!isPosted(entry)) return sum;
		return sum + (entry.kind === "income" ? entry.amount : -entry.amount);
	}, 0);
}
function spentOn(entries, programId) {
	return entries.reduce((sum, entry) => {
		if (!isPosted(entry) || entry.kind !== "expense" || entry.programId !== programId) return sum;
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
function visiblePrograms(person, programs) {
	if (person.role === "admin") return programs;
	return programs.filter((program) => person.bands.includes(program.band));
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
function StatusLabel({ status }) {
	const tone = status === "posted" ? "text-good" : status === "rejected" ? "text-bad" : status === "changes" ? "text-warn" : "text-muted";
	const label = status === "posted" ? "Disbursed" : status === "pending" ? "Waiting" : status === "changes" ? "Needs a note" : status === "rejected" ? "Declined" : status;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: `text-sm font-medium ${tone}`,
		children: label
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
function HomeScreen() {
	const viewer = useViewer();
	const programs = useLedger((s) => s.programs);
	const entries = useLedger((s) => s.entries);
	const people = useLedger((s) => s.people);
	const go = useLedger((s) => s.go);
	const mine = visiblePrograms(viewer, programs);
	const cash = availableCash(entries);
	const openBudgets = mine.reduce((sum, program) => {
		const left = program.budget - spentOn(entries, program.id);
		return sum + Math.max(0, left);
	}, 0);
	const pending = entries.filter((entry) => entry.status === "pending");
	const minePending = entries.filter((entry) => entry.personId === viewer.id && (entry.status === "pending" || entry.status === "changes"));
	const recent = entries.filter((entry) => viewer.role === "admin" ? true : entry.personId === viewer.id).slice(0, 4);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-6 px-4 pt-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "flex items-end justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted",
					children: "Jesus Youth Ontario"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "font-display text-3xl leading-none tracking-tight",
					children: "Steward"
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => go({ name: "people" }),
					className: "rounded-full border border-line bg-surface px-3 py-2 text-sm",
					children: viewer.role === "admin" ? "Treasurer" : viewer.name.split(" ")[0]
				})]
			}),
			viewer.role === "admin" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-3xl bg-surface p-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted",
						children: "Available funds"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-display text-5xl leading-none tracking-tight tabular-nums",
						children: money(cash)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-sm text-muted",
						children: "Cash after posted gifts and disbursements."
					}),
					openBudgets > cash ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-2 text-sm text-warn",
						children: [
							"Open fund budgets still exceed cash on hand by ",
							money(openBudgets - cash),
							"."
						]
					}) : null
				]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-3xl bg-surface p-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted",
						children: "Your bands"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-lg font-medium",
						children: viewer.bands.join(" · ")
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm text-muted",
						children: "Submit what your band spent. The treasurer approves before it hits the budget."
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-2 gap-3",
				children: viewer.role === "admin" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					onClick: () => go({
						name: "entry",
						kind: "income"
					}),
					children: "Add income"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "ghost",
					onClick: () => go({
						name: "entry",
						kind: "expense"
					}),
					children: "Add expense"
				})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					className: "col-span-2",
					onClick: () => go({
						name: "entry",
						kind: "expense"
					}),
					children: "Submit a request"
				})
			}),
			viewer.role === "admin" && pending.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: () => go({ name: "approvals" }),
				className: "flex items-center justify-between rounded-3xl border border-line bg-surface px-5 py-4 text-left",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "block font-medium",
					children: "Waiting on you"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-sm text-muted",
					children: "Review before any money moves"
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-display text-3xl tabular-nums",
					children: pending.length
				})]
			}) : null,
			viewer.role === "member" && minePending.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "flex flex-col gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-sm font-medium text-muted",
					children: "Your open requests"
				}), minePending.map((entry) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EntryRow, {
					entry,
					people,
					programs
				}, entry.id))]
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "flex flex-col gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-baseline justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-sm font-medium text-muted",
						children: viewer.role === "admin" ? "Funds" : "Funds you can charge"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => go({ name: "programs" }),
						className: "text-sm text-fg",
						children: "All"
					})]
				}), mine.map((program) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProgramCard, { programId: program.id }, program.id))]
			}),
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
				}), recent.map((entry) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EntryRow, {
					entry,
					people,
					programs
				}, entry.id))]
			})
		]
	});
}
function ProgramCard({ programId }) {
	const program = useLedger((s) => s.programs.find((item) => item.id === programId));
	const entries = useLedger((s) => s.entries);
	const go = useLedger((s) => s.go);
	if (!program) return null;
	const spent = spentOn(entries, program.id);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		onClick: () => go({
			name: "program",
			id: program.id
		}),
		className: "flex flex-col gap-3 rounded-3xl bg-surface p-4 text-left",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex items-baseline justify-between gap-3",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "truncate font-medium",
						children: program.name
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted",
						children: program.band
					})]
				})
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
function EntryRow({ entry, people, programs }) {
	const go = useLedger((s) => s.go);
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
				children: entry.note || entry.category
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
					className: `block tabular-nums ${entry.kind === "income" ? "text-good" : "text-fg"} ${entry.status !== "posted" ? "opacity-70" : ""}`,
					children: signedMoney(entry.kind, entry.amount)
				}),
				entry.taxDeductible ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "block text-sm text-good",
					children: "Tax-deductible"
				}) : null,
				entry.status !== "posted" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusLabel, { status: entry.status }) : null
			]
		})]
	});
}
function ProgramsScreen({ tab = false }) {
	const viewer = useViewer();
	const programs = useLedger((s) => s.programs);
	const addProgram = useLedger((s) => s.addProgram);
	const [band, setBand] = (0, import_react.useState)("All");
	const [open, setOpen] = (0, import_react.useState)(false);
	const [name, setName] = (0, import_react.useState)("");
	const [newBand, setNewBand] = (0, import_react.useState)(BANDS[0]);
	const [budget, setBudget] = (0, import_react.useState)("");
	const list = visiblePrograms(viewer, programs).filter((program) => band === "All" || program.band === band);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		tab ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
			className: "px-4 pt-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted",
				children: "Jesus Youth Ontario"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-lg font-medium",
				children: "Funds"
			})]
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BackHeader, {
			title: "Funds",
			hint: viewer.role === "admin" ? "Every band" : viewer.bands.join(", ")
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
			children: [list.map((program) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProgramCard, { programId: program.id }, program.id)), list.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "py-6 text-sm text-muted",
				children: "Nothing in this band yet."
			}) : null]
		}),
		viewer.role === "admin" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "px-4 pt-6 pb-4",
			children: open ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				className: "flex flex-col gap-4 rounded-3xl bg-surface p-4",
				onSubmit: (event) => {
					event.preventDefault();
					const cents = Math.round(Number(budget) * 100);
					if (!name.trim() || !Number.isFinite(cents) || cents <= 0) return;
					addProgram(name, newBand, cents);
					setName("");
					setBudget("");
					setOpen(false);
				},
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Fund name",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
							value: name,
							onChange: (event) => setName(event.target.value),
							placeholder: "Advent evening"
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex flex-wrap gap-2",
						children: BANDS.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
							selected: newBand === item,
							onClick: () => setNewBand(item),
							children: item
						}, item))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Budget in dollars",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
							inputMode: "decimal",
							value: budget,
							onChange: (event) => setBudget(event.target.value),
							placeholder: "1500"
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "submit",
						children: "Create fund"
					})
				]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				variant: "ghost",
				className: "w-full",
				onClick: () => setOpen(true),
				children: "New fund"
			})
		}) : null
	] });
}
function ProgramScreen({ id }) {
	const program = useLedger((s) => s.programs.find((item) => item.id === id));
	const entries = useLedger((s) => s.entries);
	const people = useLedger((s) => s.people);
	const programs = useLedger((s) => s.programs);
	const go = useLedger((s) => s.go);
	const viewer = useViewer();
	if (!program || !canSeeProgram(viewer, program)) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BackHeader, { title: "Program" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "px-4 py-8 text-sm text-muted",
		children: "This fund is not on your bands."
	})] });
	const spent = spentOn(entries, program.id);
	const gifts = giftsOn(entries, program.id);
	const deductible = deductibleOn(entries, program.id);
	const waiting = pendingOn(entries, program.id);
	const rows = entries.filter((entry) => entry.programId === program.id);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BackHeader, {
		title: program.name,
		hint: program.band
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-4 px-4 pt-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-3xl bg-surface p-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted",
						children: "Budget remaining"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-display text-4xl tracking-tight tabular-nums",
						children: money(program.budget - spent)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-4",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Progress, {
							spent,
							budget: program.budget
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-3 text-sm text-muted",
						children: [
							money(spent),
							" disbursed of ",
							money(program.budget),
							". Gifts in: ",
							money(gifts),
							".",
							deductible > 0 ? ` Tax-deductible: ${money(deductible)}.` : ""
						]
					}),
					waiting > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-1 text-sm text-warn",
						children: [money(waiting), " is waiting and not counted yet."]
					}) : null
				]
			}),
			viewer.role === "admin" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShareLinks, { programId: program.id }) : null,
			viewer.role === "admin" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				onClick: () => go({
					name: "entry",
					kind: "expense",
					programId: program.id
				}),
				children: "Add expense to this fund"
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				onClick: () => go({
					name: "entry",
					kind: "expense",
					programId: program.id
				}),
				children: "Submit a request"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "flex flex-col",
				children: [rows.map((entry) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EntryRow, {
					entry,
					people,
					programs
				}, entry.id)), rows.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "py-6 text-sm text-muted",
					children: "No movement on this fund yet."
				}) : null]
			})
		]
	})] });
}
function ShareLinks({ programId }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "flex flex-col gap-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-sm font-medium text-muted",
				children: "Share this fund"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShareRow, {
				title: "Donate link",
				body: "A gift through this link is recorded in the giver’s name as tax-deductible.",
				href: fundUrl("give", programId)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShareRow, {
				title: "Expense link",
				body: "A submission waits for approval, then is deducted from this fund.",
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
	const existing = useLedger((s) => s.entries.find((entry) => entry.id === entryId));
	const postEntry = useLedger((s) => s.postEntry);
	const submitRequest = useLedger((s) => s.submitRequest);
	const resubmit = useLedger((s) => s.resubmit);
	const allowed = visiblePrograms(viewer, programs);
	const member = viewer.role === "member";
	const categories = kind === "income" ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;
	const [amount, setAmount] = (0, import_react.useState)(existing?.amount ?? 0);
	const [category, setCategory] = (0, import_react.useState)(existing?.category ?? categories[0]);
	const [chosen, setChosen] = (0, import_react.useState)(existing?.programId ?? programId ?? (member ? allowed[0]?.id ?? null : null));
	const [note, setNote] = (0, import_react.useState)(existing?.note ?? "");
	const [date, setDate] = (0, import_react.useState)(existing?.date ?? todayISO());
	const title = entryId ? "Update request" : member ? "Submit request" : kind === "income" ? "Add income" : "Add expense";
	function save() {
		if (amount <= 0 || !category) return;
		if ((member || kind === "expense") && !chosen) return;
		const draft = {
			kind: member ? "expense" : kind,
			amount,
			programId: chosen,
			category,
			note: note.trim(),
			date
		};
		if (entryId) resubmit(entryId, draft);
		else if (member) submitRequest(draft);
		else postEntry(draft);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BackHeader, {
		title,
		hint: member ? "The treasurer reviews this before it is disbursed." : "Posts straight into the books."
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-4 px-4 pt-2",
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
				label: member || kind === "expense" ? "Fund" : "Fund, if this gift is tagged",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col gap-2",
					children: [!member && kind === "income" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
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
				label: "What was this for?",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
					value: note,
					onChange: (event) => setNote(event.target.value),
					placeholder: "Bus charter for Saturday"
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
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				onClick: save,
				disabled: amount <= 0 || (member || kind === "expense") && !chosen,
				children: entryId ? "Send update" : member ? "Submit for approval" : "Save"
			})
		]
	})] });
}
function ApprovalsScreen({ tab = false }) {
	const entries = useLedger((s) => s.entries);
	const people = useLedger((s) => s.people);
	const programs = useLedger((s) => s.programs);
	const pending = entries.filter((entry) => entry.status === "pending");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [tab ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
		className: "px-4 pt-6 pb-2",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted",
				children: "Jesus Youth Ontario"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-lg font-medium",
				children: "Approvals"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted",
				children: "Nothing is disbursed until you say so."
			})
		]
	}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BackHeader, {
		title: "Approvals",
		hint: "Nothing is disbursed until you say so"
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex flex-col px-4 pt-2",
		children: pending.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "py-10 text-sm text-muted",
			children: "The queue is clear."
		}) : pending.map((entry) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EntryRow, {
			entry,
			people,
			programs
		}, entry.id))
	})] });
}
function RequestScreen({ id }) {
	const entry = useLedger((s) => s.entries.find((item) => item.id === id));
	const people = useLedger((s) => s.people);
	const programs = useLedger((s) => s.programs);
	const viewer = useViewer();
	const approve = useLedger((s) => s.approve);
	const reject = useLedger((s) => s.reject);
	const requestChanges = useLedger((s) => s.requestChanges);
	const go = useLedger((s) => s.go);
	const [note, setNote] = (0, import_react.useState)("");
	if (!entry) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BackHeader, { title: "Request" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "px-4 py-8 text-sm text-muted",
		children: "That entry is gone."
	})] });
	const mine = entry.personId === viewer.id;
	const admin = viewer.role === "admin";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BackHeader, {
		title: entry.note || entry.category,
		hint: programName(programs, entry.programId)
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-4 px-4 pt-3",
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
							prettyDate(entry.date),
							" · ",
							entryPerson(people, entry)
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-2",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusLabel, { status: entry.status })
					}),
					entry.taxDeductible ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-3 text-sm text-good",
						children: [
							"Marked tax-deductible for ",
							entry.externalName,
							"."
						]
					}) : null,
					entry.reviewNote ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-sm text-warn",
						children: entry.reviewNote
					}) : null
				]
			}),
			admin && entry.status === "pending" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col gap-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						onClick: () => approve(entry.id),
						children: "Approve and disburse"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Ask for a clearer note",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
							value: note,
							onChange: (event) => setNote(event.target.value),
							placeholder: "Need the vendor name"
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "ghost",
						disabled: !note.trim(),
						onClick: () => requestChanges(entry.id, note.trim()),
						children: "Send back"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "danger",
						onClick: () => reject(entry.id),
						children: "Decline"
					})
				]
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
			!admin && entry.status === "pending" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted",
				children: "Waiting on the treasurer. The budget will not change until this is disbursed."
			}) : null
		]
	})] });
}
function ActivityScreen() {
	const viewer = useViewer();
	const entries = useLedger((s) => s.entries);
	const people = useLedger((s) => s.people);
	const programs = useLedger((s) => s.programs);
	const [filter, setFilter] = (0, import_react.useState)("all");
	const rows = (0, import_react.useMemo)(() => {
		return entries.filter((entry) => {
			if (viewer.role === "member" && entry.personId !== viewer.id) return false;
			if (filter === "posted") return entry.status === "posted";
			if (filter === "waiting") return entry.status === "pending" || entry.status === "changes";
			return true;
		});
	}, [
		entries,
		filter,
		viewer
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BackHeader, { title: viewer.role === "admin" ? "Activity" : "Your requests" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "flex gap-2 px-4 py-3",
			children: [
				["all", "All"],
				["posted", "Posted"],
				["waiting", "Waiting"]
			].map(([key, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
				selected: filter === key,
				onClick: () => setFilter(key),
				children: label
			}, key))
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-col px-4",
			children: [rows.map((entry) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EntryRow, {
				entry,
				people,
				programs
			}, entry.id)), rows.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "py-8 text-sm text-muted",
				children: "Nothing here yet."
			}) : null]
		})
	] });
}
function PeopleScreen() {
	const viewer = useViewer();
	const people = useLedger((s) => s.people);
	const go = useLedger((s) => s.go);
	const reset = useLedger((s) => s.reset);
	const setViewer = useLedger((s) => s.setViewer);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "px-4 pt-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted",
				children: "Jesus Youth Ontario"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-lg font-medium",
				children: "Open as"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 mb-4 text-sm text-muted",
				children: "An invite link drops someone into their bands. Switch here to see both sides."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col gap-3",
				children: [
					people.map((person) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setViewer(person.id),
						className: `flex items-center justify-between rounded-2xl px-4 py-3 text-left ${person.id === viewer.id ? "bg-accent text-accent-fg" : "bg-surface"}`,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "block font-medium",
							children: person.name
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: `text-sm ${person.id === viewer.id ? "opacity-70" : "text-muted"}`,
							children: person.role === "admin" ? "Treasurer · all bands" : person.bands.join(" · ")
						})] })
					}, person.id)),
					viewer.role === "admin" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "ghost",
						onClick: () => go({ name: "invite" }),
						children: "Invite someone to a band"
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: reset,
						className: "h-11 text-sm text-muted",
						children: "Restore sample books"
					})
				]
			})
		]
	});
}
function InviteScreen() {
	const invite = useLedger((s) => s.invite);
	const [name, setName] = (0, import_react.useState)("");
	const [bands, setBands] = (0, import_react.useState)(["Youth"]);
	function toggle(band) {
		setBands((current) => current.includes(band) ? current.filter((item) => item !== band) : [...current, band]);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BackHeader, {
		title: "Invite",
		hint: "They only see the bands you choose"
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
		className: "flex flex-col gap-4 px-4 pt-3",
		onSubmit: (event) => {
			event.preventDefault();
			if (!name.trim() || bands.length === 0) return;
			invite(name, bands);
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
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted",
				children: "Sending the invite opens Steward as that person, the way their link would."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				type: "submit",
				disabled: !name.trim() || bands.length === 0,
				children: "Send invite link"
			})
		]
	})] });
}
function viewKey(view) {
	if (view.name === "program" || view.name === "request") return `${view.name}-${view.id}`;
	if (view.name === "entry") return `entry-${view.kind}-${view.entryId ?? view.programId ?? "new"}`;
	return view.name;
}
function Screen() {
	const view = useLedger((s) => s.view);
	const viewer = useViewer();
	if (view.name === "home") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HomeScreen, {});
	if (view.name === "programs") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProgramsScreen, { tab: viewer.role === "member" });
	if (view.name === "program") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProgramScreen, { id: view.id });
	if (view.name === "entry") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EntryScreen, {
		kind: view.kind,
		programId: view.programId,
		entryId: view.entryId
	});
	if (view.name === "approvals") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ApprovalsScreen, { tab: true });
	if (view.name === "request") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RequestScreen, { id: view.id });
	if (view.name === "activity") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ActivityScreen, {});
	if (view.name === "people") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PeopleScreen, {});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InviteScreen, {});
}
function StewardApp() {
	const view = useLedger((s) => s.view);
	const notice = useLedger((s) => s.notice);
	const dismiss = useLedger((s) => s.dismissNotice);
	const root = useLedger((s) => s.root);
	const viewer = useViewer();
	const pending = useLedger((s) => s.entries.filter((entry) => entry.status === "pending").length);
	(0, import_react.useEffect)(() => {
		useLedger.persist.rehydrate();
	}, []);
	const tabs = viewer.role === "admin" ? [
		{
			name: "home",
			label: "Home",
			icon: House,
			badge: 0
		},
		{
			name: "approvals",
			label: "Review",
			icon: Inbox,
			badge: pending
		},
		{
			name: "people",
			label: "People",
			icon: Users,
			badge: 0
		}
	] : [
		{
			name: "home",
			label: "Home",
			icon: House,
			badge: 0
		},
		{
			name: "programs",
			label: "Bands",
			icon: Inbox,
			badge: 0
		},
		{
			name: "people",
			label: "People",
			icon: Users,
			badge: 0
		}
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "min-h-dvh bg-bg text-fg",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative mx-auto min-h-dvh w-full max-w-md md:border-x md:border-line",
			children: [
				notice ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "px-4 pt-4",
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
					className: "fixed inset-x-0 bottom-0 z-10 mx-auto flex w-full max-w-md border-t border-line bg-bg px-2 pt-1",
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
