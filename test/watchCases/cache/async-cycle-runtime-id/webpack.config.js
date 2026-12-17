"use strict";

const fs = require("fs");
const path = require("path");

/** @import { Compiler, Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	mode: "production",
	devtool: false,
	target: "node",
	cache: {
		type: "memory"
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
		 * Gives each runtime the chunk id `ids.json` lists, so a step can change
		 * one runtime's id while its name and every module stay the same.
		 * @param {Compiler} compiler compiler
		 */
		(compiler) => {
			compiler.hooks.compilation.tap("ids", (compilation) => {
				const file = path.join(compiler.context, "ids.json");
				compilation.fileDependencies.add(file);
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
