"use strict";

const path = require("path");
const webpack = require("../../../../");

/** @import { Compiler, Configuration } from "../../../../" */

const RING_SIZE = 200;

// Each dependency must be generated before the consumer that reads it.
const GENERATED_BEFORE = [
	["left.module.css", "bridge.module.css"],
	["bridge.module.css", "consumer.module.css"],
	["right.module.css", "other.module.css"],
	["self.module.css", "self-consumer.module.css"]
];

/**
 * Emits the dependencies generated after a consumer that reads them, and how
 * often code generation asked the module graph for a module.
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
			// the full order follows resolution timing, so only the pairs are emitted
			const outOfOrder = GENERATED_BEFORE.filter(
				([dependency, consumer]) =>
					order.includes(consumer) &&
					!(
						order.includes(dependency) &&
						order.indexOf(dependency) < order.indexOf(consumer)
					)
			).map(([dependency, consumer]) => `${dependency} < ${consumer}`);
			compilation.emitAsset(
				"code-generation.json",
				new webpack.sources.RawSource(JSON.stringify({ calls, outOfOrder }))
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
