"use strict";

/** @import { Configuration } from "../../../../" */

/** @type {Configuration[]} */
const builds =
	/** @satisfies {{ target: string, cache: "memory" | "filesystem", runtimeChunk: "single" | false, realContentHash: boolean }[]} */ ([
		{
			target: "node",
			cache: "memory",
			runtimeChunk: "single",
			realContentHash: true
		},
		{
			target: "node",
			cache: "filesystem",
			runtimeChunk: "single",
			realContentHash: true
		},
		{
			target: "node",
			cache: "filesystem",
			runtimeChunk: false,
			realContentHash: false
		},
		{
			target: "async-node",
			cache: "filesystem",
			runtimeChunk: "single",
			realContentHash: false
		},
		{
			target: "webworker",
			cache: "filesystem",
			runtimeChunk: false,
			realContentHash: true
		}
	]).map(({ target, cache, runtimeChunk, realContentHash }, index) => ({
		name: `${target}-${index}`,
		mode: "production",
		target,
		cache: { type: cache },
		entry: {
			base: "./base.js",
			shared: { import: "./shared.js", dependOn: "base" },
			// Has no JavaScript file for the server entry to load.
			styles: { import: "./styles.css", dependOn: "shared" },
			server: { import: "./server.js", dependOn: "styles" }
		},
		output: {
			// Node.js 10 and 12 can't load `node:fs`.
			environment: { nodePrefixForCoreModules: false },
			filename: `[name]/${index}.[contenthash].js`,
			chunkFilename: `[name]/${index}.[contenthash].js`,
			// Kept, so a stale name loads the former code instead of nothing.
			clean: false
		},
		experiments: { css: true },
		optimization: {
			minimize: false,
			chunkIds: "named",
			realContentHash,
			runtimeChunk,
			splitChunks: {
				cacheGroups: {
					helper: {
						name: "helper",
						chunks: "all",
						test: /helper\.js$/,
						enforce: true
					}
				}
			}
		}
	}));

module.exports = [
	{ name: "test", target: "node", output: { clean: false } },
	...builds
];
