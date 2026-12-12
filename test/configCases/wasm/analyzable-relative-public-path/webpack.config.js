"use strict";

// `fetch` is the one loader a public path reaches; `readFile` resolves the binary's
// name against the chunk it is read from, exactly as a baked literal does.

const webpack = require("../../../../");
const { needle } = require("../_helpers/minifiedNeedle");

/** @import { Configuration } from "../../../../" */

const INSTANTIATE = "__webpack_require__.v(exports, ";

/**
 * @param {number} index position of this config, so `index.js` finds its own stats
 * @param {string} name prefix keeping the emitted files of each config apart
 * @param {NonNullable<Configuration["output"]>["wasmLoading"]} wasmLoading how the binary is loaded
 * @param {string} wasmRef expected start of the binary's reference
 * @param {boolean} runs whether the harness can load the binary that way
 * @param {string} publicPath the relative public path under test
 * @param {string=} chunkDir directory the chunk is emitted under, so the path back to
 * the output root is more than the `./` a flat name gives
 * @returns {Configuration} configuration
 */
const base = (
	index,
	name,
	wasmLoading,
	wasmRef,
	runs,
	publicPath,
	chunkDir = ""
) => ({
	target: "node",
	mode: "development",
	devtool: false,
	module: {
		rules: [
			{ test: /\.wat$/, loader: "wast-loader", type: "webassembly/async" }
		]
	},
	optimization: { chunkIds: "named", splitChunks: false },
	experiments: { asyncWebAssembly: true },
	output: {
		module: true,
		wasmLoading,
		chunkFilename: `${chunkDir}${name}-[name].mjs`,
		webassemblyModuleFilename: `${name}-[id].wasm`,
		publicPath
	},
	plugins: [
		new webpack.DefinePlugin({
			__INDEX__: JSON.stringify(index),
			__CHUNK__: JSON.stringify(`${chunkDir}${name}-lazy.mjs`),
			__WASM_REF__: needle(INSTANTIATE + wasmRef),
			__RUNS__: JSON.stringify(runs)
		})
	]
});

/** @type {Configuration[]} */
module.exports = [
	// Not loaded: the harness cannot resolve an `import()` of a `/assets/` specifier.
	base(0, "node", "async-node", 'new URL("./', false, "/assets/"),
	// The public path reaches this one, and one rooted at the origin names the same
	// place from the chunk as from the document, so it is spelled out.
	base(1, "fetch", "fetch", 'new URL("/assets/', false, "/assets/"),
	// A chunk-relative public path resolves the same way the harness does, so this one
	// runs the binary the baked url points at.
	base(2, "run", "async-node", 'new URL("./', true, "./"),
	// The chunk was itself fetched through the public path, so climbing out of it lands
	// back on the document the runtime form reads against.
	base(3, "relative", "fetch", 'new URL("./', false, "./"),
	// The same one directory down, so the `../` climb is exercised, not a flat `./`.
	base(4, "deep", "fetch", 'new URL("../deep-', false, "dist/", "nested/")
];
