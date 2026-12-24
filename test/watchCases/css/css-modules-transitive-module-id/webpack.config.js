"use strict";

const fs = require("fs");
const path = require("path");

/** @import { Compiler, Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	mode: "development",
	devtool: false,
	target: "web",
	cache: {
		type: "memory"
	},
	output: {
		filename: "bundle.js",
		cssFilename: "[name].css",
		uniqueName: "app"
	},
	module: {
		rules: [
			{ test: /\.module\.css$/, type: "css/module" },
			{
				test: /text\.module\.css$/,
				parser: { exportType: "text" }
			},
			{
				test: /style-\w+\.css$/,
				type: "css/global",
				parser: { exportType: "style" }
			}
		]
	},
	optimization: {
		// "named" ids name classes after the source file
		moduleIds: "natural",
		concatenateModules: false
	},
	experiments: {
		css: true,
		html: true
	},
	node: {
		__dirname: false
	},
	plugins: [
		/**
		 * Gives modules the ids `ids.json` lists, so a step changes one id while
		 * no module is rebuilt.
		 * @param {Compiler} compiler compiler
		 */
		(compiler) => {
			compiler.hooks.compilation.tap("ids", (compilation) => {
				const file = path.join(compiler.context, "ids.json");
				compilation.fileDependencies.add(file);
				compilation.hooks.afterOptimizeModuleIds.tap("ids", (modules) => {
					/** @type {Record<string, string>} */
					const ids = JSON.parse(fs.readFileSync(file, "utf8"));
					for (const module of modules) {
						const name = module.readableIdentifier(
							compilation.requestShortener
						);
						if (ids[name] !== undefined) {
							compilation.chunkGraph.setModuleId(module, ids[name]);
						}
					}
				});
			});
		}
	]
};
