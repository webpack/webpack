"use strict";

const path = require("path");

/** @import { Configuration } from "../../../../" */

/** @typedef {NonNullable<Configuration["output"]>} Output */
/** @typedef {NonNullable<Configuration["optimization"]>} Optimization */
/** @typedef {{ name: string, target?: string, mode?: Configuration["mode"], cache?: "memory" | "filesystem", entry?: Configuration["entry"], output?: Output, optimization?: Optimization }} Build */

/** @type {Configuration["entry"]} */
const direct = {
	shared: "./shared.js",
	server: { import: "./server.js", dependOn: "shared" }
};

/** @type {Configuration["entry"]} */
const chain = {
	base: "./base.js",
	shared: { import: "./shared.js", dependOn: "base" },
	server: { import: "./server.js", dependOn: "shared" }
};

/** @type {Configuration["entry"]} */
const diamond = {
	base: "./base.js",
	left: { import: "./left.js", dependOn: "base" },
	shared: { import: "./shared.js", dependOn: "base" },
	server: { import: "./server.js", dependOn: ["left", "shared"] }
};

/** @type {Optimization["splitChunks"]} */
const splitHelper = {
	cacheGroups: {
		helper: {
			name: "helper",
			chunks: "all",
			test: /helper\.js$/,
			enforce: true
		}
	}
};

/** @type {Build[]} */
const builds = [
	// How the entries depend on each other
	{ name: "direct", entry: direct },
	{ name: "chain" },
	{ name: "diamond", entry: diamond },
	{
		name: "several parents",
		entry: {
			base: "./base.js",
			shared: "./shared.js",
			server: { import: "./server.js", dependOn: ["base", "shared"] }
		}
	},
	{
		name: "several children",
		entry: { ...direct, other: { import: "./left.js", dependOn: "shared" } }
	},
	{
		name: "several modules per entry",
		entry: {
			shared: ["./left.js", "./shared.js"],
			server: { import: ["./left.js", "./server.js"], dependOn: "shared" }
		}
	},
	{
		name: "parent without JavaScript",
		entry: {
			shared: "./shared.js",
			styles: { import: "./styles.css", dependOn: "shared" },
			server: { import: "./server.js", dependOn: "styles" }
		}
	},
	{
		name: "stylesheets beside JavaScript",
		entry: {
			shared: ["./styles.css", "./shared.js"],
			server: { import: "./server.js", dependOn: "shared" }
		}
	},

	// Where the runtime lives
	{
		name: "runtimeChunk multiple",
		entry: direct,
		optimization: { runtimeChunk: "multiple" }
	},
	{ name: "runtimeChunk false", optimization: { runtimeChunk: false } },
	{
		name: "runtimeChunk false, split chunk",
		optimization: { runtimeChunk: false, splitChunks: splitHelper }
	},
	{
		name: "runtime option",
		entry: {
			shared: { import: "./shared.js", runtime: "common" },
			left: { import: "./left.js", runtime: "common" },
			server: { import: "./server.js", dependOn: ["shared", "left"] }
		},
		optimization: { runtimeChunk: false }
	},

	// How the chunks are split, named and hashed
	{ name: "split chunk", optimization: { splitChunks: splitHelper } },
	{
		name: "split chunk, diamond",
		entry: diamond,
		optimization: { splitChunks: splitHelper }
	},
	{
		name: "deterministic ids",
		optimization: { chunkIds: "deterministic", moduleIds: "deterministic" }
	},
	{ name: "no realContentHash", optimization: { realContentHash: false } },
	{ name: "chunkhash", output: { filename: "[name].[chunkhash].js" } },
	{
		name: "short digest",
		output: { filename: "[name].[contenthash:base64url:10].js" }
	},
	{ name: "query", output: { filename: "[name].js?v=[contenthash]" } },
	{ name: "no hash", output: { filename: "[name].js" } },
	{
		name: "filename function",
		output: {
			filename: ({ chunk }) =>
				`${chunk && chunk.name}/${
					chunk && chunk.name === "server" ? "deep/" : ""
				}[contenthash].js`
		}
	},
	{
		name: "filename per entry",
		entry: {
			shared: {
				import: "./shared.js",
				filename: "a/b/[name].[contenthash].js"
			},
			server: {
				import: "./server.js",
				dependOn: "shared",
				filename: "c/[name].[chunkhash].js"
			}
		}
	},
	{
		name: "redundant separator",
		entry: {
			"a/shared": "./shared.js",
			server: {
				import: "./server.js",
				dependOn: "a/shared",
				filename: "a//[name].[contenthash].js"
			}
		}
	},
	{
		name: "directories in names",
		entry: {
			"a/shared": "./shared.js",
			server: { import: "./server.js", dependOn: "a/shared" }
		}
	},
	{
		name: "quote in a name",
		entry: {
			"it's $hared": "./shared.js",
			server: { import: "./server.js", dependOn: "it's $hared" }
		}
	},

	// What else changes the emitted entry
	{ name: "library", output: { library: { type: "commonjs2" } } },
	{
		name: "ES5",
		output: { environment: { arrowFunction: false, const: false } }
	},
	{ name: "development", mode: "development" },
	{ name: "memory cache", cache: "memory" },
	{
		name: "memory cache, split chunk",
		cache: "memory",
		optimization: { splitChunks: splitHelper }
	},

	// The other targets
	{ name: "direct", target: "async-node", entry: direct },
	{
		name: "split chunk, diamond",
		target: "async-node",
		entry: diamond,
		optimization: { splitChunks: splitHelper }
	},
	{
		name: "directories in names",
		target: "async-node",
		entry: {
			"a/shared": "./shared.js",
			server: { import: "./server.js", dependOn: "a/shared" }
		}
	},
	{ name: "chain", target: "electron-main" },
	{ name: "chain", target: "nwjs" },
	{ name: "chain", target: "web" },
	{ name: "chain", target: "electron-renderer" },
	{ name: "chain", target: "webworker" },
	{
		name: "runtimeChunk false, split chunk",
		target: "webworker",
		optimization: { runtimeChunk: false, splitChunks: splitHelper }
	}
];

/**
 * @param {string | undefined} env the environment
 * @param {{ testPath: string }} options the output directory
 * @returns {Configuration[]} the configurations
 */
module.exports = (env, { testPath }) => [
	{ name: "test", target: "node", output: { clean: false } },
	...builds.map(
		(
			{
				name,
				target = "node",
				mode = "production",
				cache = "filesystem",
				entry = chain,
				output,
				optimization
			},
			index
		) =>
			/** @type {Configuration} */ ({
				name: `${target} ${name}`,
				mode,
				target,
				devtool: false,
				cache: { type: cache },
				entry,
				output: {
					path: path.join(testPath, `build-${index}`),
					filename: "[name].[contenthash].js",
					chunkFilename: "[name].[contenthash].js",
					publicPath: "",
					// Node.js 10 and 12 can't load `node:fs`.
					environment: { nodePrefixForCoreModules: false },
					// Kept, so a stale name loads the former code instead of nothing.
					clean: false,
					...output
				},
				experiments: { css: true },
				optimization: {
					minimize: false,
					chunkIds: "named",
					runtimeChunk: "single",
					...optimization
				}
			})
	)
];
