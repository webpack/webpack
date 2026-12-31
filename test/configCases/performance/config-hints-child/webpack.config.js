"use strict";

const path = require("path");
const { DefinePlugin, EntryPlugin } = require("../../../../");

/** @import { Compiler, Configuration } from "../../../../" */

const PLUGIN_NAME = "ChildCompilationPlugin";

/** Builds an entry that uses none of the settings, like html plugins do. */
class ChildCompilationPlugin {
	/**
	 * @param {Compiler} compiler the compiler
	 * @returns {void}
	 */
	apply(compiler) {
		compiler.hooks.make.tapAsync(PLUGIN_NAME, (compilation, callback) => {
			const child = compilation.createChildCompiler(
				PLUGIN_NAME,
				{ filename: "child.js" },
				[
					new EntryPlugin(compiler.context, "./child-entry.js", {
						name: "child"
					})
				]
			);
			child.runAsChild((err) => callback(err));
		});
	}
}

/** @type {Configuration} */
module.exports = {
	mode: "production",
	devtool: "inline-source-map",
	performance: {
		hints: "warning",
		osDependentRules: true,
		sourceMaps: true,
		unusedConfig: true
	},
	optimization: {
		minimize: false
	},
	externals: {
		external: "var 'external'"
	},
	resolve: {
		alias: {
			aliased: path.resolve(__dirname, "real.js")
		}
	},
	module: {
		rules: [
			// The first condition matches everywhere, the second one hardcodes `/`.
			{ test: [/\.typed$/, /never\/matches$/], type: "javascript/auto" }
		]
	},
	plugins: [
		new DefinePlugin({
			USED_FLAG: JSON.stringify(true),
			UNUSED_FLAG: JSON.stringify(false)
		}),
		new ChildCompilationPlugin()
	]
};
