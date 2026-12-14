"use strict";

const fs = require("fs");
const path = require("path");
const webpack = require("../../../../");

/** @import { WebpackPluginInstance, Configuration, ConfigurationEnv } from "../../../../" */

/** @type {WebpackPluginInstance} */
const copyTest = {
	/**
	 * Emits the assertions beside the page.
	 * @param {import("../../../../").Compiler} compiler the compiler
	 * @returns {void}
	 */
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
	// asked for with classic output: ignored with a warning, the output kept for ie 11
	config("classic-enabled", testPath, {
		target: MIXED,
		output: {
			module: false,
			filename: "[name].js",
			chunkFilename: "[name].chunk.js",
			html: { nomodule: true }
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
		// a page opting out of integrity, with syntax past ES2020 its browsers read
		entry: {
			page: "./page.html",
			fields: { import: "./fields.html", html: { integrity: false } }
		},
		output: {
			// the test harness turns it off on Node.js < 14 unless a build sets it,
			// which would read chrome 100 as ES2017 and report the class field
			environment: { optionalChaining: true },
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
	}),
	// asked for without browserslist targets
	config("web", testPath, {
		target: "web",
		output: { html: { nomodule: true } }
	}),
	// scripts ES module output upgrades, a nonce, an inline loader and frames
	config("extra", testPath, {
		target: MIXED,
		entry: { extra: "./extra.html" },
		output: { html: { nomodule: true } }
	}),
	// a browser decodes `%50` in a url, so the fallback's `%` is written as `%25`
	config("percent", testPath, {
		target: MIXED,
		output: {
			filename: "[name]%50.mjs",
			chunkFilename: "[name]%50.chunk.mjs",
			html: { nomodule: true }
		}
	}),
	// a fallback named as a file of the module build is an error
	config("collision", testPath, {
		target: "browserslist:chrome 100",
		entry: { page: "./page.html", "app.legacy": "./plain.js" },
		output: {
			filename: "[name].js",
			chunkFilename: "[name].chunk.js",
			html: { nomodule: true }
		}
	})
];
