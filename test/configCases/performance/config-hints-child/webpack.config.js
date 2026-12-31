"use strict";

const path = require("path");
const {
	DefinePlugin,
	EntryPlugin,
	ExternalsPlugin,
	container: { ModuleFederationPlugin }
} = require("../../../../");

/** @import { Compiler, Configuration } from "../../../../" */

const PLUGIN_NAME = "ChildCompilationPlugin";

/** Builds an entry in a child compilation, which builds another one below it. */
class ChildCompilationPlugin {
	/**
	 * @param {string[]} entries the entry of each nested child compilation
	 */
	constructor(entries) {
		this.entries = entries;
	}

	/**
	 * @param {Compiler} compiler the compiler
	 * @returns {void}
	 */
	apply(compiler) {
		compiler.hooks.make.tapAsync(PLUGIN_NAME, (compilation, callback) => {
			const [entry, ...nested] = this.entries;
			const child = compilation.createChildCompiler(
				PLUGIN_NAME,
				{ filename: `${entry}.js`, chunkFilename: `${entry}.[id].js` },
				[
					new EntryPlugin(compiler.context, `./${entry}.js`, { name: entry }),
					// A child does not get the externals of its parent by itself
					new ExternalsPlugin("var", {
						"child-external": "'child-external'",
						"webpack/container/reference/remote": "{}"
					})
				]
			);
			if (nested.length > 0) new ChildCompilationPlugin(nested).apply(child);
			const { rules } = compiler.options.module;
			child.options.module = {
				...child.options.module,
				rules: [
					...rules.slice(0, 3),
					{ test: /entry\.js$/, type: "javascript/auto" }
				]
			};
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
		external: "var 'external'",
		"child-external": "var 'child-external'",
		"unused-external": "var 'unused-external'"
	},
	resolve: {
		alias: {
			aliased: path.resolve(__dirname, "real.js"),
			"child-aliased": path.resolve(__dirname, "real.js"),
			"unused-aliased": path.resolve(__dirname, "real.js")
		}
	},
	module: {
		rules: [
			// The first condition matches everywhere, the second one hardcodes `/`.
			{ test: [/\.typed$/, /never\/matches$/], type: "javascript/auto" },
			// Only the nested child compilation has such a module.
			{
				test: /\.nested$/,
				type: "javascript/auto",
				oneOf: [{ resourceQuery: /unused/ }, { test: /\.nested$/ }]
			},
			// Every file stops at the first one, so the whole group is unused.
			{
				oneOf: [
					{ test: /./ },
					{ rules: [{ test: /\.grouped$/, type: "javascript/auto" }] }
				]
			},
			// The child compilation has another rule at this index.
			{ test: /\.replaced$/, type: "javascript/auto" }
		]
	},
	plugins: [
		new DefinePlugin({
			USED_FLAG: JSON.stringify(true),
			CHILD_FLAG: JSON.stringify("child"),
			UNUSED_FLAG: JSON.stringify(false)
		}),
		new ModuleFederationPlugin({
			name: "host",
			remotes: { remote: "remote", "unused-remote": "unusedRemote" }
		}),
		new ChildCompilationPlugin(["child-entry", "nested-entry"])
	]
};
