"use strict";

/** @import { Compiler, Configuration } from "../../../../" */

/** Seals a second time, when the hash of the first seal is already known. */
class AdditionalSealPlugin {
	/**
	 * @param {Compiler} compiler compiler
	 * @returns {void}
	 */
	apply(compiler) {
		compiler.hooks.compilation.tap("AdditionalSealPlugin", (compilation) => {
			let sealed = false;
			compilation.hooks.needAdditionalSeal.tap("AdditionalSealPlugin", () => {
				if (sealed) return;
				sealed = true;
				return true;
			});
		});
	}
}

/**
 * @param {string} name configuration name
 * @param {string} devtoolNamespace namespace under test
 * @param {Configuration=} options more options
 * @returns {Configuration} webpack configuration
 */
const createConfig = (name, devtoolNamespace, options) => ({
	name,
	target: "node",
	mode: "development",
	devtool: "source-map",
	entry: { alpha: "./index.js", beta: "./index.js" },
	experiments: { css: true },
	module: {
		rules: [
			{ test: /\.css$/, type: "css/auto", parser: { exportType: "text" } }
		]
	},
	output: {
		filename: `${name}-[name].js`,
		chunkFilename: `${name}-[name].js`,
		uniqueName: "app",
		devtoolNamespace
	},
	...options
});

/** @type {Configuration[]} */
module.exports = [
	createConfig("named", "library-[name]"),
	createConfig("unique", "[uniqueName]-[id]"),
	createConfig("fixed", "library-fixed"),
	createConfig("chunkhash", "[uniqueName]-[chunkhash]"),
	createConfig("additional-seal", "[uniqueName]-[fullhash]", {
		plugins: [new AdditionalSealPlugin()]
	}),
	createConfig("concatenated", "library-[name]", {
		optimization: { concatenateModules: true, usedExports: true }
	}),
	createConfig("runtime-chunk", "library-[name]", {
		optimization: { runtimeChunk: "single" }
	})
];
