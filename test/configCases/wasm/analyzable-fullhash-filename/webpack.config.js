"use strict";

// `[fullhash]` in a wasm filename is settled only after code generation, so the
// analyzable call site reserves a stand-in that the deferred pass fills in.

const webpack = require("../../../../");
const { needle } = require("../_helpers/minifiedNeedle");

/** @import { Configuration } from "../../../../" */

/**
 * @param {number} index position of this config, so `index.js` finds its own stats
 * @param {string} name prefix keeping the emitted files of each config apart
 * @param {string} hashPart the `[fullhash]` form under test
 * @param {boolean} baked whether the binary's url is expected to be a literal
 * @param {boolean} runs whether the binary can be loaded back
 * @param {string=} chunkSuffix what follows the chunk's name in its filename
 * @param {boolean=} realContentHash whether the deferred pass may run at all
 * @returns {Configuration} configuration
 */
const base = (
	index,
	name,
	hashPart,
	baked,
	runs,
	chunkSuffix = "",
	realContentHash = true
) => ({
	target: "node",
	mode: "development",
	devtool: false,
	module: {
		rules: [
			{ test: /\.wat$/, loader: "wast-loader", type: "webassembly/async" }
		]
	},
	optimization: { chunkIds: "named", splitChunks: false, realContentHash },
	experiments: { asyncWebAssembly: true },
	output: {
		module: true,
		wasmLoading: "async-node",
		chunkFilename: `${name}-chunks/[name]${chunkSuffix}.mjs`,
		webassemblyModuleFilename: `${name}.${hashPart}.[hash].module.wasm`,
		publicPath: "auto"
	},
	plugins: [
		new webpack.DefinePlugin({
			__INDEX__: JSON.stringify(index),
			__CHUNK_DIR__: JSON.stringify(`${name}-chunks`),
			__BAKED__: JSON.stringify(baked),
			__RUNS__: JSON.stringify(runs),
			__BY_ID_AND_HASH__: needle('__webpack_require__.v(exports, module.id, "')
		})
	]
});

/** @type {Configuration[]} */
module.exports = [
	base(0, "plain", "[fullhash]", true, true),
	base(1, "sliced", "[fullhash:8]", true, true),
	// A digest re-encodes the hash rather than reading it, which no stand-in survives,
	// so the whole name is handed to the deferred pass and spelled by `getPath` there.
	base(2, "digest", "[fullhash:base64]", true, true),
	// Nothing repairs this name after the rewrite, so the chunk settles in the round
	// after the compilation hash — once the thing written into it exists.
	base(3, "no-repair", "[fullhash]", true, true, ".[contenthash]", false)
];
