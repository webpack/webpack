"use strict";

/** @import { Compiler, Configuration } from "../../../../" */

const PLUGIN_NAME = "StarReexportOrderPlugin";

/**
 * Resolves `./first.js` last and checks that the library still exports its
 * names before those of `./second.js`, in the order the source reexports them.
 * @param {Compiler} compiler compiler
 * @returns {void}
 */
const starReexportOrder = (compiler) => {
	compiler.hooks.normalModuleFactory.tap(PLUGIN_NAME, (normalModuleFactory) => {
		normalModuleFactory.hooks.beforeResolve.tapAsync(
			PLUGIN_NAME,
			(resolveData, callback) => {
				if (resolveData.request !== "./first.js") return callback();
				setTimeout(() => callback(), 100);
			}
		);
	});
	compiler.hooks.thisCompilation.tap(PLUGIN_NAME, (compilation) => {
		compilation.hooks.afterProcessAssets.tap(PLUGIN_NAME, (assets) => {
			const code = String(assets["library.mjs"].source());
			// A minimized build prints `as first,` with no space after the name.
			const first = code.search(/\bas first\b/);
			const second = code.search(/\bas second\b/);
			if (first === -1 || second === -1 || first > second) {
				compilation.errors.push(
					new compiler.webpack.WebpackError(
						`${PLUGIN_NAME}: library.mjs exports "second" before "first"`
					)
				);
			}
		});
	});
};

/** @type {Configuration} */
module.exports = {
	mode: "development",
	entry: {
		main: "./index.js",
		library: { import: "./library.js", library: { type: "module" } }
	},
	output: { module: true, filename: "[name].mjs" },
	externalsType: "module",
	externals: {
		"./library.mjs": "./library.mjs",
		external: "external"
	},
	plugins: [starReexportOrder]
};
