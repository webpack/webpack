"use strict";

const holdMainThread = require("../../../helpers/holdMainThread");

/** @import { WebpackPluginInstance, Configuration } from "../../../../" */

/**
 * Holds the main thread for a known stretch under one compilation hook.
 * @param {string} name the plugin name the report should carry
 * @param {"optimizeModules" | "afterSeal"} hook where it burns
 * @param {number} ms how long to burn
 * @returns {WebpackPluginInstance} the plugin
 */
const burn = (name, hook, ms) => ({
	apply(compiler) {
		compiler.hooks.compilation.tap(name, (compilation) => {
			compilation.hooks[hook].tap(name, () => {
				holdMainThread(ms);
			});
		});
	}
});

/** @type {Configuration} */
module.exports = {
	mode: "development",
	performance: {
		hints: "warning",
		hotspots: true
	},
	// WHY: webpack's own `resolve` and `compilation` hooks take ~300 ms on a slow
	// macOS runner; both burns stay well above that, or `optimizeModules` falls
	// out of the three reported hooks.
	plugins: [
		burn("SlowSealPlugin", "afterSeal", 1000),
		burn("SlowModulesPlugin", "optimizeModules", 500)
	]
};
