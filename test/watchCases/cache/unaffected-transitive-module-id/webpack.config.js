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
		uniqueName: "app"
	},
	module: {
		rules: [
			{ test: /\.module\.css$/, type: "css/module" },
			{ test: /\.html$/, generator: { extract: false } }
		]
	},
	optimization: {
		moduleIds: "natural",
		concatenateModules: false
	},
	experiments: {
		css: true,
		html: true,
		cacheUnaffected: true
	},
	plugins: [
		/**
		 * Gives `c.module.css` the id `ids.json` lists, so a step changes the id of
		 * a module the page reaches only through `b.module.css`, and rebuilds none.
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
