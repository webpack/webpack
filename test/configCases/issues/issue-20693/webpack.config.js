"use strict";

const { HotModuleReplacementPlugin } = require("../../../../");

/** @import { Compiler, Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	entry: {
		main: "./index.js",
		styles: "./styles.js"
	},
	output: {
		filename: "[name].js"
	},
	plugins: [
		// webpack-dev-server applies this plugin after webpack's own plugins,
		// so its parser taps come after CommonJsPlugin's and rely on `before`
		// (which names a plugin that never taps `module.hot`) to run first.
		/**
		 * @param {Compiler} compiler compiler
		 */
		(compiler) => {
			compiler.hooks.afterPlugins.tap("Test", () => {
				new HotModuleReplacementPlugin().apply(compiler);
			});
		}
	]
};
