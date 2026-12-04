import { x as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { r as Route$1 } from "./router-BgsjPtSq.mjs";
import { n as PublicGift } from "./public-BYDIbu8g.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/give._programId-CNn-fvH7.js
var import_jsx_runtime = require_jsx_runtime();
function GiftRoute() {
	const { programId } = Route$1.useParams();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PublicGift, { programId });
}
//#endregion
export { GiftRoute as component };
