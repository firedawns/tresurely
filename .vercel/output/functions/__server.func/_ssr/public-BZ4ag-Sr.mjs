import { i as __toESM } from "../_runtime.mjs";
import { q as require_react, x as require_jsx_runtime, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { B as todayISO, O as money, P as pushDigit, S as fundAcceptsClaims, W as useLedger, a as EXPENSE_CATEGORIES, c as ORG } from "./store-DbojOZFo.mjs";
import { a as Keypad, c as TextInput, i as Field, n as Button, r as Chip } from "./ui-Bl-PnbGm.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/public-BZ4ag-Sr.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function useBooksReady() {
	const [ready, setReady] = (0, import_react.useState)(() => useLedger.persist.hasHydrated());
	(0, import_react.useEffect)(() => {
		if (useLedger.persist.hasHydrated()) {
			setReady(true);
			return;
		}
		const pending = useLedger.persist.rehydrate();
		if (pending && typeof pending.then === "function") {
			pending.then(() => setReady(true));
			return;
		}
		setReady(true);
	}, []);
	return ready;
}
function Shell({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "min-h-dvh bg-bg text-fg",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto min-h-dvh w-full max-w-md px-4 pt-6 pb-10 md:border-x md:border-line",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/",
				className: "text-sm text-muted",
				children: ORG
			}), children]
		})
	});
}
function PublicGift({ programId }) {
	const ready = useBooksReady();
	const program = useLedger((s) => s.programs.find((item) => item.id === programId));
	const recordGift = useLedger((s) => s.recordGift);
	const [amount, setAmount] = (0, import_react.useState)(0);
	const [name, setName] = (0, import_react.useState)("");
	const [note, setNote] = (0, import_react.useState)("");
	const [done, setDone] = (0, import_react.useState)(false);
	if (!ready) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "pt-8 text-sm text-muted",
		children: "Opening the fund…"
	}) });
	if (!program) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
		className: "font-display mt-6 text-3xl tracking-tight",
		children: "This link is closed"
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "mt-2 text-sm text-muted",
		children: "The fund is no longer open for gifts."
	})] });
	if (done) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "font-display mt-6 text-4xl tracking-tight",
			children: "Gift recorded"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "mt-3 text-lg",
			children: [
				money(amount),
				" to ",
				program.name,
				" is marked tax-deductible for ",
				name.trim(),
				"."
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-2 text-sm text-muted",
			children: "This is the parish record. An official CRA receipt is not issued here. That step is still coming later."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			className: "mt-6 w-full",
			onClick: () => {
				setDone(false);
				setAmount(0);
				setNote("");
			},
			children: "Give again"
		})
	] });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-6 text-sm text-muted",
			children: program.band
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
			className: "font-display text-4xl leading-none tracking-tight",
			children: ["Give to ", program.name]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-3 text-sm text-muted",
			children: "Your name is stored with the gift and marked tax-deductible in the parish books. This is not an official CRA receipt."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-6 flex flex-col gap-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "rounded-3xl bg-surface px-4 py-6 text-center",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-display text-5xl tracking-tight tabular-nums",
						children: money(amount)
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Keypad, { onKey: (key) => setAmount((current) => pushDigit(current, key)) }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Your name",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
						value: name,
						onChange: (event) => setName(event.target.value),
						placeholder: "Jordan Lee"
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Note, if you want one",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
						value: note,
						onChange: (event) => setNote(event.target.value),
						placeholder: "Youth retreat weekend"
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					disabled: amount <= 0 || !name.trim(),
					onClick: () => {
						recordGift(program.id, {
							amount,
							note: note.trim(),
							date: todayISO(),
							externalName: name
						});
						setDone(true);
					},
					children: "Record tax-deductible gift"
				})
			]
		})
	] });
}
function PublicExpense({ programId }) {
	const ready = useBooksReady();
	const program = useLedger((s) => s.programs.find((item) => item.id === programId));
	const submit = useLedger((s) => s.submitPublicExpense);
	const [amount, setAmount] = (0, import_react.useState)(0);
	const [name, setName] = (0, import_react.useState)("");
	const [note, setNote] = (0, import_react.useState)("");
	const [category, setCategory] = (0, import_react.useState)(EXPENSE_CATEGORIES[0]);
	const [done, setDone] = (0, import_react.useState)(false);
	if (!ready) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "pt-8 text-sm text-muted",
		children: "Opening the fund…"
	}) });
	if (!program || !fundAcceptsClaims(program)) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
		className: "font-display mt-6 text-3xl tracking-tight",
		children: "This link is closed"
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "mt-2 text-sm text-muted",
		children: "The fund is no longer taking expense submissions."
	})] });
	if (done) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "font-display mt-6 text-4xl tracking-tight",
			children: "Sent for approval"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "mt-3 text-lg",
			children: [
				money(amount),
				" for ",
				program.name,
				" will follow the fund’s approvers, then the treasurer."
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-2 text-sm text-muted",
			children: "Steward does not send the money. Payment, if approved, happens outside the app."
		})
	] });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-6 text-sm text-muted",
			children: program.band
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
			className: "font-display text-4xl leading-none tracking-tight",
			children: ["Expense for ", program.name]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-3 text-sm text-muted",
			children: "The fund’s approvers review this, then the treasurer. Nothing is paid inside the app."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-6 flex flex-col gap-4",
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
					children: EXPENSE_CATEGORIES.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
						selected: category === item,
						onClick: () => setCategory(item),
						children: item
					}, item))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Your name",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
						value: name,
						onChange: (event) => setName(event.target.value),
						placeholder: "Daniel Mathew"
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
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					disabled: amount <= 0 || !name.trim(),
					onClick: () => {
						if (submit(program.id, {
							amount,
							category,
							note: note.trim(),
							date: todayISO(),
							externalName: name
						})) setDone(true);
					},
					children: "Submit for approval"
				})
			]
		})
	] });
}
//#endregion
export { PublicGift as n, PublicExpense as t };
