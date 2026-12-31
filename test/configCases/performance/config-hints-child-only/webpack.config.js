"use strict";

const {
	DefinePlugin,
	EntryPlugin,
	container: { ContainerReferencePlugin }
} = require("../../../../");

/** @import { Compiler, Configuration } from "../../../../" */

const PLUGIN_NAME = "ChildCompilationPlugin";

/** @type {Configuration} */
module.exports = {
	entry: {},
	performance: {
		hints: "warning",
		unusedConfig: true
	},
	externals: {
		"unused-external": "var 'unused-external'"
	},
	resolve: {
		alias: {
			"unused-aliased": "./child-entry.js"
		}
	},
	module: {
		rules: [
			{ test: /\.unused$/, type: "javascript/auto" },
			{ test: /child-entry\.js$/, type: "javascript/auto" }
		]
	},
	plugins: [
		new DefinePlugin({
			USED_FLAG: JSON.stringify(true),
			UNUSED_FLAG: JSON.stringify(false)
		}),
		new ContainerReferencePlugin({
			remoteType: "var",
			remotes: { "unused-remote": "unusedRemote" }
		}),
		/**
		 * @param {Compiler} compiler the compiler
		 */
		(compiler) => {
			compiler.hooks.make.tapAsync(PLUGIN_NAME, (compilation, callback) => {
				const child = compilation.createChildCompiler(PLUGIN_NAME, {
					filename: "child.js"
				});
				child.options.module = {
					...child.options.module,
					rules: [...compiler.options.module.rules]
				};
				new EntryPlugin(compiler.context, "./child-entry.js", {
					name: "child"
				}).apply(child);
				child.runAsChild((err) => callback(err));
			});
		}
	]
};
