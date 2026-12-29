export const readConcatenated = () => ({
	missingJson: require("./pkg-tree-shaken.json").config?.port ?? 3000,
	presentJson: require("./pkg-present-only.json").config?.port ?? 3000,
	cjsPresent: require("./cjs-mod.cjs").a?.b?.c,
	cjsMissing: require("./cjs-mod.cjs").missing?.b?.c,
	cjsCall: require("./cjs-mod.cjs").a?.method("!"),
	cjsCallMissing: require("./cjs-mod.cjs").missing?.method("!"),
	cjsOptionalRoot: require("./cjs-null.cjs")?.a?.b,
	esmPresent: require("./esm-mod.mjs").a?.b,
	esmMissing: require("./esm-mod.mjs").missing?.b,
	esmCall: require("./esm-mod.mjs").a?.method("!"),
	esmModuleExports: require("./esm-module-exports.mjs").present?.nested,
	esmModuleExportsMissing: require("./esm-module-exports.mjs").missing?.nested,
	esmModuleExportsNull:
		require("./esm-module-exports-null.mjs")?.present?.nested
});
