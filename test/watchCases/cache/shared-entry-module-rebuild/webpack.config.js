"use strict";

/** @import { Configuration } from "../../../../" */

/** @type {Configuration["entry"]} */
const entry = {
	parent: "./parent.js",
	child: { import: "./leaf.js", dependOn: "parent" }
};

/** @type {Configuration} */
const base = {
	target: "node14",
	mode: "development",
	devtool: false,
	cache: { type: "memory" }
};

// The runner compares every step with a fresh build. `cacheUnaffected` keeps the
// code of a module whose own references did not change.
/** @type {Configuration[]} */
module.exports = [
	{ ...base, name: "test", output: { clean: false, filename: "bundle.js" } },
	{
		...base,
		name: "module",
		entry,
		output: { clean: false, module: true, filename: "module/[name].mjs" }
	},
	...[true, false].map((cacheUnaffected) => ({
		...base,
		name: `module-library-${cacheUnaffected}`,
		entry,
		output: {
			clean: false,
			module: true,
			filename: `module-library-${cacheUnaffected}/[name].mjs`,
			library: { type: "module" }
		},
		optimization: { concatenateModules: false },
		experiments: { cacheUnaffected }
	})),
	{
		...base,
		name: "module-single-runtime",
		// The code of the leaf entry stays where it is while the other one uses it.
		entry: { parent: "./parent.js", leaf: "./leaf.js" },
		output: {
			clean: false,
			module: true,
			filename: "module-single-runtime/[name].mjs"
		},
		optimization: { runtimeChunk: "single", splitChunks: false }
	},
	{
		...base,
		name: "module-library-setters",
		mode: "production",
		entry: {
			parent: "./leaf.js",
			library: ["./counter.js", "./leaf.js"],
			child: { import: ["./parent.js", "./counter.js"], dependOn: "parent" }
		},
		output: {
			clean: false,
			module: true,
			filename: "module-library-setters/[name].mjs",
			library: { type: "module" }
		},
		optimization: {
			minimize: false,
			chunkIds: "named",
			usedExports: "global",
			concatenateModules: false,
			splitChunks: { chunks: "initial", minSize: 0 }
		}
	},
	{
		...base,
		name: "concatenated-user",
		mode: "production",
		// The second step edits the entry together with the concatenated module using it.
		entry: { main: ["./first.js", "./concatenated.js"], first: "./first.js" },
		output: { clean: false, filename: "concatenated-user/[name].js" },
		optimization: { minimize: false }
	},
	{
		...base,
		name: "module-library-names",
		entry: { first: "./first.js", leaf: "./leaf.js" },
		output: {
			clean: false,
			module: true,
			filename: "module-library-names/[name].mjs",
			library: { type: "module" }
		}
	},
	...["module", "commonjs", "commonjs-static"].map(
		/**
		 * @param {string} type type of the library
		 * @returns {Configuration} the configuration
		 */
		(type) => ({
			...base,
			name: `${type}-split`,
			mode: "production",
			entry: { script: "./script.js", user: "./user.js" },
			output: {
				clean: false,
				module: type === "module",
				filename: `${type}-split/[name].js`,
				library: { type }
			},
			optimization: {
				minimize: false,
				chunkIds: "named",
				runtimeChunk: "single",
				splitChunks: {
					cacheGroups: {
						split: {
							name: "split",
							chunks: "all",
							minSize: 0,
							minChunks: 2
						}
					}
				}
			}
		})
	)
];
