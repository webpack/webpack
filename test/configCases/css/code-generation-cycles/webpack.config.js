"use strict";

const path = require("path");
const webpack = require("../../../../");

/** @import { Compiler, Configuration } from "../../../../" */

const RING_SIZE = 200;

/**
 * Emits the order modules were generated in and how often code generation
 * asked the module graph for a module.
 * @param {Compiler} compiler compiler
 * @returns {void}
 */
const recordCodeGeneration = (compiler) => {
	compiler.hooks.compilation.tap("RecordCodeGeneration", (compilation) => {
		const { moduleGraph, codeGeneratedModules } = compilation;
		const { getModule } = moduleGraph;
		const { add } = codeGeneratedModules;
		/** @type {string[]} */
		const order = [];
		let calls = 0;
		// A module restored from the cache is never generated, so it isn't listed.
		codeGeneratedModules.add = (module) => {
			const name = module.nameForCondition();
			if (name) order.push(path.basename(name));
			return add.call(codeGeneratedModules, module);
		};
		compilation.hooks.beforeCodeGeneration.tap("RecordCodeGeneration", () => {
			moduleGraph.getModule = (dependency) => {
				calls++;
				return getModule.call(moduleGraph, dependency);
			};
		});
		compilation.hooks.afterCodeGeneration.tap("RecordCodeGeneration", () => {
			moduleGraph.getModule = getModule;
		});
		compilation.hooks.processAssets.tap("RecordCodeGeneration", () => {
			compilation.emitAsset(
				"code-generation.json",
				new webpack.sources.RawSource(JSON.stringify({ calls, order }))
			);
		});
	});
};

/** @type {Configuration} */
module.exports = {
	target: "web",
	mode: "development",
	experiments: {
		css: true
	},
	node: {
		__dirname: false
	},
	module: {
		rules: [
			{
				test: /\.module\.css$/i,
				type: "css/module"
			},
			{
				test: /ring\.module\.css$/i,
				loader: require.resolve("./ring-loader"),
				options: { size: RING_SIZE }
			}
		]
	},
	plugins: [
		recordCodeGeneration,
		new webpack.DefinePlugin({ RING_SIZE: JSON.stringify(RING_SIZE) })
	]
};
