"use strict";

const exportNames = require("../_helpers/exportNames");

/** @import { Compilation, Compiler } from "../../../../" */
/** @import { Configuration } from "../../../../types.d.ts" */

/**
 * Pieces of the export statement each emitted bundle must contain. A binding
 * of the entry's own body is exported as the body declares it, renamed or not,
 * never read back off the exports object.
 */
const EXPECTED_EXPORTS = {
	forms: ["renamed", "another", "as default"],
	"alias-default": ["keep", "as default"],
	"reexport-default": ["keep", "as default"],
	"named-as-default": ["keep", "as default"],
	"anonymous-function": ["keep", "anonymous_function as default"],
	"anonymous-class": ["keep", "anonymous_class as default"],
	expression: ["keep", "expression as default"]
};

/**
 * @this {Compiler}
 * @returns {void}
 */
function expectExportNames() {
	/**
	 * @param {Compilation} compilation compilation
	 */
	const handler = (compilation) => {
		compilation.hooks.afterProcessAssets.tap("testcase", (assets) => {
			for (const [assetName, asset] of Object.entries(assets)) {
				if (!assetName.endsWith(".mjs")) continue;
				const entry =
					/** @type {keyof EXPECTED_EXPORTS} */
					(assetName.replace(/(-no-concat)?\.mjs$/, ""));
				const source = asset.source().toString();
				const names = exportNames(source);
				if (/export\s+default\b/.test(source)) names.push("default");
				for (const exportName of EXPECTED_EXPORTS[entry]) {
					// a minimizer renames the local bindings, so only exported names stay
					if (process.env.WEBPACK_TEST_MINIMIZE) {
						expect(names).toContain(exportName.split(" ").pop());
					} else {
						expect(source).toContain(exportName);
					}
				}
			}
		});
	};
	this.hooks.compilation.tap("testcase", handler);
}

/**
 * @param {string} name config name
 * @param {boolean} concatenateModules whether to concatenate modules
 * @returns {Configuration} configuration
 */
const createConfig = (name, concatenateModules) => ({
	mode: "production",
	name,
	entry: {
		forms: "./index.js",
		"alias-default": "./alias-default.js",
		"reexport-default": "./reexport-default.js",
		"named-as-default": "./named-as-default.js",
		"anonymous-function": "./anonymous-function.js",
		"anonymous-class": "./anonymous-class.js",
		expression: "./expression.js"
	},
	output: {
		module: true,
		filename: concatenateModules ? "[name].mjs" : "[name]-no-concat.mjs",
		library: {
			type: "module"
		},
		chunkFormat: "module"
	},
	optimization: { minimize: false, concatenateModules },
	plugins: [expectExportNames]
});

/** @type {Configuration[]} */
module.exports = [
	createConfig("concat", true),
	createConfig("no-concat", false)
];
