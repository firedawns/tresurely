import { x as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as Route } from "./router-BgsjPtSq.mjs";
import { t as PublicExpense } from "./public-BYDIbu8g.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/spend._programId-UHGkXWV9.js
var import_jsx_runtime = require_jsx_runtime();
function SpendRoute() {
	const { programId } = Route.useParams();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PublicExpense, { programId });
}
//#endregion
export { SpendRoute as component };
