//#region node_modules/.nitro/vite/services/ssr/assets/_tanstack-start-manifest_v-DXk6Gb2_.js
var tsrStartManifest = () => ({ routes: {
	__root__: {
		filePath: "/agent/repos/tresurely/src/routes/__root.tsx",
		children: [
			"/",
			"/give/$programId",
			"/join/$personId",
			"/spend/$programId"
		],
		preloads: [
			"/assets/index-BcuV1Y8U.js",
			"/assets/jsx-runtime-Dk72oS4N.js",
			"/assets/preload-helper-Bu9L2bPO.js"
		],
		scripts: [{ attrs: {
			type: "module",
			async: !0,
			src: "/assets/index-BcuV1Y8U.js"
		} }]
	},
	"/": {
		filePath: "/agent/repos/tresurely/src/routes/index.tsx",
		children: void 0,
		preloads: [
			"/assets/routes-ClzeuScy.js",
			"/assets/ui-DPo1EWLW.js",
			"/assets/store-Ca8sXk_g.js"
		]
	},
	"/give/$programId": {
		filePath: "/agent/repos/tresurely/src/routes/give.$programId.tsx",
		children: void 0,
		preloads: ["/assets/give._programId-BgDvVzm4.js", "/assets/public-CgYOI0wu.js"]
	},
	"/join/$personId": {
		filePath: "/agent/repos/tresurely/src/routes/join.$personId.tsx",
		children: void 0,
		preloads: ["/assets/join._personId-Ci9Z51HE.js", "/assets/store-Ca8sXk_g.js"]
	},
	"/spend/$programId": {
		filePath: "/agent/repos/tresurely/src/routes/spend.$programId.tsx",
		children: void 0,
		preloads: ["/assets/spend._programId-BJzApDKI.js", "/assets/public-CgYOI0wu.js"]
	}
} });
//#endregion
export { tsrStartManifest };
