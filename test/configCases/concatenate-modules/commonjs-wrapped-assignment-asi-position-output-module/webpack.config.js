"use strict";

/** @import { Configuration, Compiler } from "../../../../" */

const PLUGIN_NAME = "SnapshotBundlePlugin";

/** @type {Configuration} */
module.exports = {
	output: { module: true },
	mode: "production",
	target: "node",
	devtool: false,
	optimization: {
		concatenateModules: { commonjs: true },
		minimize: false,
		usedExports: true,
		moduleIds: "named",
		chunkIds: "named"
	},
	plugins: [
		/**
		 * What this case checks is printed code, so review the bundle as a whole.
		 * @param {Compiler} compiler compiler
		 */
		(compiler) => {
			compiler.hooks.compilation.tap(PLUGIN_NAME, (compilation) => {
				compilation.hooks.afterProcessAssets.tap(PLUGIN_NAME, (assets) => {
					// the printed code only reads like this unminified
					if (!process.env.WEBPACK_TEST_MINIMIZE) {
						expect(assets["bundle0.mjs"].source()).toMatchSnapshot();
					}
				});
			});
		}
	]
};
