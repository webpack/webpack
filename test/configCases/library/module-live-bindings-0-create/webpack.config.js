"use strict";

const exportNames = require("../_helpers/exportNames");

/** @import { Compiler, Configuration } from "../../../../" */

/**
 * Asserts the emitted entry keeps live ESM bindings (direct top-level
 * declarations) instead of snapshotting them through `__webpack_exports__`.
 * Reading nothing off `__webpack_exports__` also means the export helpers have no
 * call site — including where a separate runtime chunk is what carries them.
 * @param {string} assetName emitted entry asset to assert on
 * @param {string} runtimeAsset asset the runtime modules land in
 * @returns {(this: Compiler) => void} plugin
 */
const assertLiveBindings = (assetName, runtimeAsset) =>
	function apply() {
		this.hooks.compilation.tap("testcase", (compilation) => {
			compilation.hooks.afterProcessAssets.tap("testcase", (assets) => {
				const source = assets[assetName].source();
				expect(exportNames(String(source))).toContain("mutLet");
				const runtime = assets[runtimeAsset].source();
				// a minimizer renames the runtime and moves its comments out
				if (process.env.WEBPACK_TEST_MINIMIZE) {
					expect(runtime).not.toMatch(/[\w$]\.[dr]\s*=/);
					return;
				}
				expect(source).not.toMatch(/const __webpack_exports__\w+ =/);
				expect(source).toMatch(/export \{[^}]*\bmutLet\b/);
				expect(runtime).not.toMatch(
					/webpack\/runtime\/(define property getters|make namespace object)/
				);
			});
		});
	};

/**
 * @param {string} name output sub-directory
 * @param {string} entryAsset emitted entry asset to assert on
 * @param {"development" | "production"} mode mode
 * @param {false | "single"} runtimeChunk runtime chunk option
 * @returns {Configuration} config
 */
const variant = (name, entryAsset, mode, runtimeChunk) => ({
	mode,
	devtool: false,
	entry: { [entryAsset.replace(/\..*$/, "")]: "./lib.js" },
	target: "node14",
	output: {
		filename: `${name}/[name].mjs`,
		module: true,
		library: { type: "module" }
	},
	optimization: { concatenateModules: true, runtimeChunk, minimize: false },
	plugins: [
		assertLiveBindings(
			`${name}/${entryAsset}`,
			runtimeChunk ? `${name}/runtime.mjs` : `${name}/${entryAsset}`
		)
	]
});

/** @type {Configuration[]} */
module.exports = [
	variant("single", "lib.mjs", "development", false),
	variant("single-prod", "lib.mjs", "production", false),
	variant("runtime", "main.mjs", "development", "single"),
	variant("runtime-prod", "main.mjs", "production", "single")
];
