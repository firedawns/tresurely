import { i as __toESM } from "../_runtime.mjs";
import { J as require_react, S as require_jsx_runtime, b as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as Route } from "./router-2eRyyFWv.mjs";
import { K as resolveInvite, O as emailOk, _ as TextInput, l as Field, r as Button, tt as useLedger } from "./ui-C_ebwtPR.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/join._code._token-2R_xqlHB.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function inviteContext(person, people, units, programs) {
	const inviter = people.find((item) => item.id === person.invitedById);
	let org = units.find((unit) => unit.id === person.unitId);
	const seen = /* @__PURE__ */ new Set();
	while (org?.parentId && !seen.has(org.id)) {
		seen.add(org.id);
		const parent = units.find((unit) => unit.id === org?.parentId);
		if (!parent) break;
		org = parent;
	}
	const home = units.find((unit) => unit.id === person.unitId);
	const fund = person.role === "fund_coordinator" ? programs.find((program) => program.coordinatorId === person.id) : person.role === "member" ? programs.find((program) => program.memberIds.includes(person.id)) : void 0;
	return {
		inviterName: inviter?.name ?? "Your treasurer",
		orgName: org?.name ?? "this church family",
		churchName: home?.kind === "church" ? home.name : null,
		fundName: fund?.name ?? null
	};
}
function JoinRoute() {
	const { code, token } = Route.useParams();
	const navigate = useNavigate();
	const people = useLedger((s) => s.people);
	const units = useLedger((s) => s.units);
	const programs = useLedger((s) => s.programs);
	const completeJoin = useLedger((s) => s.completeJoin);
	const acceptInvite = useLedger((s) => s.acceptInvite);
	const [ready, setReady] = (0, import_react.useState)(false);
	const [name, setName] = (0, import_react.useState)("");
	const [email, setEmail] = (0, import_react.useState)("");
	const [seeded, setSeeded] = (0, import_react.useState)(false);
	const person = resolveInvite(code, token, units, people) ? people.find((item) => item.id === token) : void 0;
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
		if (!person || seeded) return;
		setName(person.name);
		setEmail(person.email ?? "");
		setSeeded(true);
	}, [person, seeded]);
	const context = person ? inviteContext(person, people, units, programs) : null;
	const readyForm = name.trim().length > 1 && emailOk(email);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "min-h-dvh bg-bg text-fg",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto flex min-h-dvh w-full max-w-md flex-col px-4 pt-10 pb-10 md:border-x md:border-line",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted",
					children: "Tresurely"
				}),
				!ready ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-6 text-sm text-muted",
					children: "Opening the books…"
				}) : null,
				ready && !person ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "font-display mt-3 text-4xl leading-none tracking-tight",
					children: "Invite not on this device"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 text-sm text-muted",
					children: "An invite link needs the church ID and a token from the device that created it. A church ID on its own does not open the books."
				})] }) : null,
				ready && person && context && person.inviteAccepted ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "font-display mt-3 text-4xl leading-none tracking-tight",
						children: "You already joined"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-4 text-sm text-muted",
						children: [
							context.inviterName,
							" invited you to ",
							context.orgName,
							". Sign in to see only your funds."
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						className: "mt-6",
						onClick: () => {
							if (acceptInvite(person.id)) navigate({ to: "/" });
						},
						children: "Open your dashboard"
					})
				] }) : null,
				ready && person && context && person.inviteAccepted !== true ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
						className: "font-display mt-3 text-4xl leading-none tracking-tight",
						children: ["Join ", context.orgName]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-4 text-sm text-muted",
						children: [
							context.inviterName,
							" invited you",
							context.churchName ? ` to ${context.churchName}` : "",
							context.fundName ? ` · ${context.fundName}` : "",
							". You will see only what this invite allows."
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						className: "mt-6 flex flex-col gap-4",
						onSubmit: (event) => {
							event.preventDefault();
							if (!readyForm) return;
							if (completeJoin(person.id, name, email)) navigate({ to: "/" });
						},
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Your name",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
									value: name,
									onChange: (event) => setName(event.target.value)
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Email",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextInput, {
									value: email,
									onChange: (event) => setEmail(event.target.value),
									inputMode: "email"
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								type: "submit",
								disabled: !readyForm,
								children: "Join"
							})
						]
					})
				] }) : null
			]
		})
	});
}
//#endregion
export { JoinRoute as component };
