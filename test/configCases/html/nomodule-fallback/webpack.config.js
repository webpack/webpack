"use strict";

const fs = require("fs");
const path = require("path");
const webpack = require("../../../../");

/** @import { WebpackPluginInstance, Configuration, ConfigurationEnv } from "../../../../" */

/** @type {WebpackPluginInstance} */
const copyTest = {
	apply(compiler) {
		compiler.hooks.compilation.tap("Test", (compilation) => {
			compilation.hooks.processAssets.tap(
				{
					name: "copy-test",
					stage: compiler.webpack.Compilation.PROCESS_ASSETS_STAGE_ADDITIONAL
				},
				() => {
					compilation.emitAsset(
						"test.js",
						new webpack.sources.RawSource(
							fs.readFileSync(path.resolve(__dirname, "test.js"))
						)
					);
				}
			);
		});
	}
};

/**
 * @param {string} name the build, and the directory it writes to
 * @param {string} testPath the case's output directory
 * @param {Configuration} options what the build sets
 * @returns {Configuration} the build
 */
const config = (name, testPath, options) => ({
	name,
	mode: "development",
	devtool: false,
	entry: { page: "./page.html" },
	...options,
	output: {
		path: path.join(testPath, name),
		module: true,
		filename: "[name].mjs",
		chunkFilename: "[name].chunk.mjs",
		...options.output
	},
	optimization: { chunkIds: "named", ...options.optimization },
	experiments: { html: true },
	plugins: [copyTest]
});

const MIXED = "browserslist:chrome 100, ie 11";

/** @type {(env: ConfigurationEnv | undefined, options: { testPath: string }) => Configuration[]} */
module.exports = (env, { testPath }) => [
	// unset, with browsers without ES modules: built, with a warning
	config("implicit", testPath, { target: MIXED }),
	// asked for: built for browsers that all run ES modules too, silently
	config("enabled", testPath, {
		target: "browserslist:chrome 100",
		output: { html: { nomodule: true } }
	}),
	// turned off: ES modules only, silently
	config("disabled", testPath, {
		target: MIXED,
		output: { html: { nomodule: false } }
	}),
	// classic scripts already run everywhere
	config("classic", testPath, {
		target: MIXED,
		output: {
			module: false,
			filename: "[name].js",
			chunkFilename: "[name].chunk.js"
		}
	}),
	// Safari 10.1 runs module and `nomodule` scripts alike
	config("safari", testPath, {
		target: "browserslist:safari 10.1, ie 11",
		output: { html: { nomodule: true } }
	}),
	// a runtime two module scripts share, loaded once, with integrity
	config("shared", testPath, {
		target: "browserslist:chrome 100",
		output: {
			crossOriginLoading: "anonymous",
			html: { nomodule: true, integrity: true }
		},
		optimization: { runtimeChunk: "single" }
	}),
	// code the fallback's browsers can't parse is reported
	config("syntax", testPath, {
		target: MIXED,
		entry: { arrow: "./arrow.html" },
		output: { html: { nomodule: true } }
	})
];
