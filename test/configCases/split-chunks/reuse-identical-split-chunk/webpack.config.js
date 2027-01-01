"use strict";

const fs = require("fs");
const path = require("path");

/** @import { Chunk, Compiler, Configuration } from "../../../../" */

// Each shared module misses `minSize` alone and both reach it together, so
// `SplitChunksPlugin` takes them out of `a` and out of `b` separately.
const sharedSize = ["m1.js", "m2.js"].reduce(
	(size, file) => size + fs.statSync(path.join(__dirname, file)).size,
	0
);

const SHARED = /[\\/]m[12]\.js$/;

/** @type {string[][]} */
const chunkIdsByBuild = [];

/**
 * Checks how many chunks hold the shared modules of `a` and `b`.
 * @param {number} expected expected number of chunks holding both shared modules
 * @param {boolean} compareIds true to compare the chunk ids with the other builds
 * @returns {(compiler: Compiler) => void} the plugin
 */
const checkChunks = (expected, compareIds) => (compiler) => {
	compiler.hooks.done.tap("CheckChunks", ({ compilation }) => {
		const { chunkGraph, chunks, modules } = compilation;
		/**
		 * @param {string} file file name
		 * @returns {Chunk[]} chunks holding the module
		 */
		const chunksOf = (file) => {
			for (const module of modules) {
				if (module.identifier().endsWith(`${path.sep}${file}`)) {
					return chunkGraph.getModuleChunks(module);
				}
			}
			throw new Error(`${file} is missing`);
		};
		const m2 = new Set(chunksOf("m2.js"));
		const both = chunksOf("m1.js").filter((chunk) => m2.has(chunk));
		expect(both).toHaveLength(expected);
		for (const chunk of both) {
			// the modules left `a` and `b`, which are named
			expect(chunk.name).toBeFalsy();
			expect(chunks.has(chunk)).toBe(true);
		}
		if (!compareIds) return;
		chunkIdsByBuild.push(
			["a.js", "b.js"].map((file) => {
				const [group] = chunksOf(file)[0].groupsIterable;
				return group.chunks.map((chunk) => chunk.id).join(",");
			})
		);
		expect(chunkIdsByBuild[chunkIdsByBuild.length - 1]).toEqual(
			chunkIdsByBuild[0]
		);
	});
};

/**
 * @param {string} name config name
 * @param {string} slow file that finishes building last
 * @returns {Configuration} the config
 */
const config = (name, slow) => ({
	name,
	mode: "production",
	module: {
		rules: [
			{
				test: /[\\/][xy]\.js$/,
				loader: path.join(__dirname, "slow-loader.js"),
				options: { slow }
			}
		]
	},
	optimization: {
		concatenateModules: false,
		chunkIds: "deterministic",
		splitChunks: {
			chunks: "all",
			minSize: sharedSize,
			cacheGroups: {
				default: false,
				defaultVendors: false,
				shared: { test: SHARED }
			}
		}
	}
});

/**
 * Splits `a` and `b` with a cache group each, so their chunks get different ids.
 * @param {boolean} ownFilenames true to give each cache group a filename
 * @returns {NonNullable<Configuration["optimization"]>} the optimization options
 */
const splitByGroup = (ownFilenames) => ({
	concatenateModules: false,
	chunkIds: "named",
	splitChunks: {
		chunks: "all",
		minSize: 0,
		cacheGroups: {
			default: false,
			defaultVendors: false,
			forA: {
				test: SHARED,
				chunks: (chunk) => chunk.name === "a",
				filename: ownFilenames ? "for-a.[id].js" : undefined
			},
			forB: {
				test: SHARED,
				chunks: (chunk) => chunk.name === "b",
				filename: ownFilenames ? "for-b.[id].js" : undefined
			}
		}
	}
});

/** @type {Configuration[]} */
module.exports = [
	{ ...config("x-slow", "x.js"), plugins: [checkChunks(1, true)] },
	{ ...config("y-slow", "y.js"), plugins: [checkChunks(1, true)] },
	{
		...config("two-groups", "y.js"),
		optimization: splitByGroup(false),
		plugins: [checkChunks(1, false)]
	},
	{
		...config("merging-off", "y.js"),
		optimization: { ...splitByGroup(false), mergeDuplicateChunks: false },
		plugins: [checkChunks(2, false)]
	},
	// Each cache group asks for a file of its own, so both stay
	{
		...config("own-filenames", "y.js"),
		optimization: splitByGroup(true),
		plugins: [checkChunks(2, false)]
	}
];
