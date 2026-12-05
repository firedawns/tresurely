//#region node_modules/.nitro/vite/services/ssr/assets/_tanstack-start-manifest_v-BXubS2KX.js
var tsrStartManifest = () => ({ routes: {
	__root__: {
		filePath: "/agent/repos/tresurely/src/routes/__root.tsx",
		children: [
			"/",
			"/give/$programId",
			"/spend/$programId",
			"/join/$code/$token"
		],
		preloads: [
			"/assets/index-BPNLYtfr.js",
			"/assets/createLucideIcon-B0gP0fY2.js",
			"/assets/preload-helper-C7bfJww9.js"
		],
		scripts: [{ attrs: {
			type: "module",
			async: !0,
			src: "/assets/index-BPNLYtfr.js"
		} }]
	},
	"/": {
		filePath: "/agent/repos/tresurely/src/routes/index.tsx",
		children: void 0,
		preloads: ["/assets/routes-Bg43zAoU.js", "/assets/ui-Kg1TRbp0.js"]
	},
	"/give/$programId": {
		filePath: "/agent/repos/tresurely/src/routes/give.$programId.tsx",
		children: void 0,
		preloads: ["/assets/give._programId-Bod7_QLH.js", "/assets/public-Dp9Z79gt.js"]
	},
	"/spend/$programId": {
		filePath: "/agent/repos/tresurely/src/routes/spend.$programId.tsx",
		children: void 0,
		preloads: ["/assets/spend._programId-5Hth7IAk.js", "/assets/public-Dp9Z79gt.js"]
	},
	"/join/$code/$token": {
		filePath: "/agent/repos/tresurely/src/routes/join.$code.$token.tsx",
		children: void 0,
		preloads: ["/assets/join._code._token-B-8NvAwl.js", "/assets/ui-Kg1TRbp0.js"]
	}
} });
//#endregion
export { tsrStartManifest };
