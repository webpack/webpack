"use strict";

const { Compilation } = require("../../../../");

/** @import { Compiler, Configuration } from "../../../../" */

/** A module worklet must add its entry chunk directly: no bootstrap, no shim. */
class AssertNoBootstrapPlugin {
	/** @param {Compiler} compiler compiler */
	apply(compiler) {
		compiler.hooks.compilation.tap("AssertNoBootstrap", (compilation) => {
			compilation.hooks.processAssets.tap(
				{
					name: "AssertNoBootstrap",
					stage: Compilation.PROCESS_ASSETS_STAGE_REPORT
				},
				(assets) => {
					const main = assets["main.mjs"].source().toString();
					if (
						main.includes("worklet bootstrap") ||
						main.includes("importScripts")
					) {
						throw new Error("module worklet emitted a bootstrap/shim");
					}
					// Analyzable literal specifier, not the runtime `__webpack_require__.u(id)` form.
					// minified, the comment and spaces go but the string literal must stay
					const analyzable = compilation.options.optimization.minimize
						? /addModule\(new URL\(["']\.\/\w+\.chunk\.mjs["'],\s*import\.meta\.url\)\)/
						: /addModule\(new URL\(\/\* worklet import \*\/ "\.\/\w+\.chunk\.mjs", import\.meta\.url\)\)/;
					if (!analyzable.test(main)) {
						throw new Error(
							"module worklet did not emit the analyzable new URL"
						);
					}
				}
			);
		});
	}
}

/** @type {Configuration} */
module.exports = {
	target: "web",
	output: {
		module: true,
		filename: "[name].mjs",
		chunkFilename: "[name].chunk.mjs"
	},
	optimization: {
		// force VENDOR into a split chunk the worklet links via native `import`
		splitChunks: {
			chunks: "all",
			minSize: 0,
			cacheGroups: {
				vendor: {
					test: /vendor\.js$/,
					name: "vendor",
					enforce: true
				}
			}
		}
	},
	plugins: [new AssertNoBootstrapPlugin()],
	module: {
		rules: [
			{
				test: /\.[cm]?js$/,
				parser: {
					worklet: true
				}
			}
		]
	}
};
