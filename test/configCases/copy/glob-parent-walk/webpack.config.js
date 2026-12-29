"use strict";

const fs = require("fs");
const path = require("path");

/** @import { Compiler, Configuration } from "../../../../" */

const PLUGIN_NAME = "CountDirectoryReadsPlugin";

// the subtrees whose reads the walk is held to
const COUNTED = ["chain", "wide"];

/** @type {Configuration["output"]} */
const output = {
	copy: [
		{
			// `**` matches the ignored `private` but does not enter it
			from: "tree/assets/**/../*.txt",
			globOptions: { ignore: ["tree/assets/private"] },
			to: "ignore-prune"
		},
		// `*/..` folds, so the copied names start below `sub` as before
		{ from: "tree/assets/*/../sub/*.txt", to: "fold" },
		// the `**` alternative climbs out of `sub`, which the `x` one cannot
		{ from: "tree/assets/sub/{**,x}/../.hidden/*.txt", to: "brace-fold" },
		// `{.,x}.` expands to `..`, which climbs as a written one does
		{ from: "tree/assets/private/**/{.,x}./*.txt", to: "brace-parent" },
		// the path `**/..` folds to exists, but the glob reaches one more file
		{ from: "tree/assets/**/../keep.txt", to: "both" },
		// `**` matches no directory only inside one that exists
		{ from: "tree/assets/absent/**/../*.txt", to: "missing" },
		{
			// as `fs.globSync` resolves `exclude`, `**/..` folds as text, so the
			// ignore names `assets/sub/*.txt`
			from: "tree/assets/**/*.txt",
			globOptions: { ignore: ["tree/assets/sub/**/../*.txt"] },
			to: "ignore-walk"
		},
		// the base climbs above the explicit context with the `..`
		{ context: "tree/assets", from: "**/../*.txt", to: "context-climb" },
		// a context whose name starts with two dots is still below that base
		{ context: "tree/climb/..pkg", from: "**/../*.txt", to: "dots-climb" },
		{ from: "tree/chain/d1/**/../**/*.txt", to: "chain" },
		{
			// `**` from `assets` does not enter `.hidden`, so it is walked itself
			from: "tree/assets/.hidden/**/../**/*.txt",
			globOptions: { dot: false },
			to: "dot-walk"
		},
		{
			from: "tree/wide/**/../*.txt",
			globOptions: { deep: 1 },
			to: "deep-bound"
		},
		// a Windows root is a drive, so only a posix one is climbed past
		...(process.platform === "win32"
			? []
			: [
					{
						from: "tree/assets/**/*.txt",
						globOptions: {
							ignore: [
								`tree/assets/*/${"../".repeat(40)}${path
									.resolve(__dirname, "tree/assets/keep.txt")
									.slice(1)}`
							]
						},
						to: "past-root"
					}
				])
	]
};

/** @type {Configuration} */
module.exports = {
	output,
	plugins: [
		/**
		 * Counts the directories the build reads below each counted subtree.
		 * @param {Compiler} compiler the compiler
		 */
		(compiler) => {
			/** @type {Record<string, number>} */
			let reads = {};
			const inputFileSystem =
				/** @type {NonNullable<Compiler["inputFileSystem"]>} */ (
					compiler.inputFileSystem
				);
			compiler.inputFileSystem = new Proxy(inputFileSystem, {
				get(target, key, receiver) {
					const value = Reflect.get(target, key, receiver);
					if (key !== "readdir") return value;
					/**
					 * @param {string} directory directory to list
					 * @returns {void}
					 */
					return function countedReaddir(directory) {
						for (const name of COUNTED) {
							const root = path.resolve(__dirname, "tree", name);
							const relative = path.relative(root, directory);
							if (!relative.startsWith("..") && !path.isAbsolute(relative)) {
								reads[name] = (reads[name] || 0) + 1;
							}
						}
						// eslint-disable-next-line prefer-rest-params
						return value.apply(target, arguments);
					};
				}
			});
			compiler.hooks.thisCompilation.tap(PLUGIN_NAME, () => {
				reads = {};
			});
			compiler.hooks.afterEmit.tap(PLUGIN_NAME, (compilation) => {
				fs.writeFileSync(
					path.join(compilation.outputOptions.path || "", "reads.json"),
					JSON.stringify(reads)
				);
			});
		}
	]
};
