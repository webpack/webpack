"use strict";

const fs = require("fs");
const path = require("path");
// a global only from Node.js 11
// eslint-disable-next-line n/prefer-global/text-decoder
const { TextDecoder } = require("util");
const webpack = require("../../../../");

/** @import { WebpackPluginInstance, Configuration } from "../../../../" */

// Without a decoder for it, the minifier leaves the ISO-8859-1 page as written.
const decodesLatin1 = (() => {
	try {
		return new TextDecoder("iso-8859-1").encoding === "windows-1252";
	} catch (_err) {
		return false;
	}
})();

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
						`${compilation.options.output.htmlFilename}`.startsWith("min/")
							? "min/test.js"
							: "test.js",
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
 * @param {boolean} minimize whether to minimize
 * @returns {Configuration} configuration
 */
const config = (minimize) => {
	const dir = minimize ? "min/" : "";
	return {
		target: "web",
		mode: "development",
		devtool: false,
		entry: {
			latin1: "./latin1.html",
			utf16: "./utf16.html",
			utf8: "./utf8.html"
		},
		output: {
			htmlFilename: `${dir}[name].html`,
			filename: `${dir}[name].js`,
			chunkFilename: `${dir}[name].chunk.js`,
			cssFilename: `${dir}[name].css`,
			cssChunkFilename: `${dir}[name].chunk.css`,
			pathinfo: false
		},
		// webpack's own minimizers, which read CSS and HTML too
		// a runtime chunk of its own makes each script tag a pair
		optimization: {
			minimize,
			minimizer: ["..."],
			chunkIds: "named",
			runtimeChunk: { name: (entry) => `runtime-${entry.name}` }
		},
		module: {
			parser: {
				html: {
					sources: [
						"...",
						{ tag: "my-script", attribute: "src", type: "script" }
					]
				}
			}
		},
		experiments: { html: true, css: true },
		ignoreWarnings: decodesLatin1 ? undefined : [/Left as written/],
		plugins: [copyTest]
	};
};

module.exports = [config(false), config(true)];
