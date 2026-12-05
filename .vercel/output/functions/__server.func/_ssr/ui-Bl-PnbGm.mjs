import { x as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { l as ArrowLeft } from "../_libs/lucide-react.mjs";
import { W as useLedger } from "./store-DbojOZFo.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/ui-Bl-PnbGm.js
var import_jsx_runtime = require_jsx_runtime();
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
export { Keypad as a, TextInput as c, Field as i, Button as n, Notice as o, Chip as r, SelectInput as s, BackHeader as t };
