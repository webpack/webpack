"use strict";

const fs = require("fs");
const path = require("path");

/** @import { Compiler, Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	mode: "development",
	devtool: false,
	target: "node",
	cache: {
		type: "memory"
	},
	experiments: {
		cacheUnaffected: true
	},
	entry: {
		first: "./first.js",
		second: "./second.js",
		third: "./third.js"
	},
	output: {
		filename: "[name].js"
	},
	module: {
		rules: [{ test: /p\.js$/, sideEffects: false }]
	},
	optimization: {
		minimize: false,
		usedExports: true,
		innerGraph: true,
		sideEffects: true,
		concatenateModules: false,
		chunkIds: false,
		splitChunks: {
			cacheGroups: {
				shared: {
					test: /[ax]\.js$|tla\.js$/,
					chunks: "all",
					name: "shared",
					enforce: true
				}
			}
		}
	},
	plugins: [
		/**
		 * Gives runtimes and modules the ids `ids.json` lists, so a step can change
		 * one id while every module stays the same and the cache keeps them.
		 * @param {Compiler} compiler compiler
		 */
		(compiler) => {
			compiler.hooks.compilation.tap("ids", (compilation) => {
				const file = path.join(compiler.context, "ids.json");
				compilation.fileDependencies.add(file);
				compilation.hooks.afterOptimizeModuleIds.tap("ids", (modules) => {
					/** @type {Record<string, number>} */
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
				compilation.hooks.chunkIds.tap("ids", (chunks) => {
					/** @type {Record<string, number>} */
					const ids = JSON.parse(fs.readFileSync(file, "utf8"));
					for (const chunk of chunks) {
						const name = /** @type {string} */ (chunk.name);
						const id = ids[name] || name;
						chunk.id = id;
						chunk.ids = [id];
					}
				});
			});
		}
	]
};
