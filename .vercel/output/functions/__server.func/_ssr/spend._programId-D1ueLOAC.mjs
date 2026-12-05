import { S as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { r as Route$1 } from "./router-2eRyyFWv.mjs";
import { t as PublicExpense } from "./public-B4otIrOp.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/spend._programId-D1ueLOAC.js
var import_jsx_runtime = require_jsx_runtime();
function SpendRoute() {
	const { programId } = Route$1.useParams();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PublicExpense, { programId });
}
//#endregion
export { SpendRoute as component };
