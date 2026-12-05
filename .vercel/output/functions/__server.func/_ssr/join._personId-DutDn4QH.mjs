import { i as __toESM } from "../_runtime.mjs";
import { q as require_react, x as require_jsx_runtime, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { r as Route$1 } from "./router-CP_mA1Rr.mjs";
import { W as useLedger } from "./store-DbojOZFo.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/join._personId-DutDn4QH.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function JoinRoute() {
	const { personId } = Route$1.useParams();
	const acceptInvite = useLedger((s) => s.acceptInvite);
	const person = useLedger((s) => s.people.find((item) => item.id === personId));
	const viewerId = useLedger((s) => s.viewerId);
	const signedIn = useLedger((s) => s.signedIn);
	const [ready, setReady] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const persist = useLedger.persist;
		if (!persist) {
			setReady(true);
			return;
		}
		if (persist.hasHydrated()) {
			setReady(true);
			return;
		}
		const pending = persist.rehydrate();
		if (pending && typeof pending.then === "function") {
			pending.then(() => setReady(true));
			return;
		}
		setReady(true);
	}, []);
	(0, import_react.useEffect)(() => {
		if (!ready || !person || signedIn && viewerId === person.id) return;
		acceptInvite(person.id);
	}, [
		acceptInvite,
		person,
		ready,
		signedIn,
		viewerId
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "min-h-dvh bg-bg text-fg",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto flex min-h-dvh w-full max-w-md flex-col px-4 pt-10 md:border-x md:border-line",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted",
					children: "Tresurely"
				}),
				!ready ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-6 text-sm text-muted",
					children: "Opening the books…"
				}) : null,
				ready && person ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "font-display mt-3 text-4xl leading-none tracking-tight",
						children: "You are in"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-4 text-sm text-muted",
						children: [
							"Signed in as ",
							person.name,
							". The books on this device are the only copy."
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/",
						className: "mt-6 text-sm",
						children: "Open the dashboard"
					})
				] }) : null,
				ready && !person ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "font-display mt-3 text-4xl leading-none tracking-tight",
					children: "Invite not on this device"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 text-sm text-muted",
					children: "Invites live in the browser that created them. Open the link on that device, or ask for a new one there."
				})] }) : null
			]
		})
	});
}
//#endregion
export { JoinRoute as component };
