"use strict";

/** @import { Configuration } from "../../../../" */
/** @import { Compilation } from "../../../../types.d.ts" */
/** @import { Source } from "webpack-sources" */

/** @type {Configuration} */
module.exports = {
	mode: "production",
	optimization: {
		concatenateModules: false,
		mangleExports: false,
		usedExports: false
	},
	plugins: [
		(compiler) => {
			compiler.hooks.compilation.tap(
				"test",
				(/** @type {Compilation} */ compilation) => {
					compilation.hooks.afterProcessAssets.tap(
						"test",
						(/** @type {Record<string, Source>} */ assets) => {
							// the snapshot holds the unminified code; index.js checks behavior
							if (!process.env.WEBPACK_TEST_MINIMIZE) {
								expect(assets["bundle0.js"].source()).toMatchSnapshot();
							}
						}
					);
				}
			);
		}
	]
};
