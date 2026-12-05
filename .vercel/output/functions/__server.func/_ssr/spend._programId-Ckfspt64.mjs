import { S as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { r as Route$1 } from "./router-BbaB7m0D.mjs";
import { t as PublicExpense } from "./public-B8Qa6sfr.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/spend._programId-Ckfspt64.js
var import_jsx_runtime = require_jsx_runtime();
function SpendRoute() {
	const { programId } = Route$1.useParams();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PublicExpense, { programId });
}
//#endregion
export { SpendRoute as component };
