"use strict";

const path = require("path");

/** @import { Configuration } from "../../../../" */

/** @typedef {NonNullable<NonNullable<Configuration["output"]>["filename"]>} Filename */
/** @typedef {{ name: string, filename: Filename, cache?: "memory" | "filesystem", target?: string, entryFilename?: Filename }} Build */

/** @type {Build[]} */
const builds = [
	{ name: "memory", filename: "[name].[fullhash].EXT", cache: "memory" },
	{ name: "filesystem", filename: "[name].[fullhash].EXT" },
	{
		name: "async-node",
		filename: "[name].[fullhash].EXT",
		target: "async-node"
	},
	{ name: "length", filename: "[name].[fullhash:8].EXT" },
	{ name: "digest", filename: "[name].[fullhash:base64url:10].EXT" },
	{
		name: "function returning a template",
		filename: ({ chunk }) => `${chunk && chunk.name}.[fullhash].EXT`
	},
	{
		name: "function reading the hash",
		// Takes the hash apart, so an empty stand-in would throw.
		filename: ({ chunk, hash }) =>
			`${chunk && chunk.name}.${
				/** @type {RegExpMatchArray} */ (
					/** @type {string} */ (hash).match(/../g)
				).join("-")
			}.EXT`
	},
	{
		name: "function reading the runtime",
		filename: ({ chunk, runtime }) =>
			`${chunk && chunk.name}.${
				/** @type {string} */ (runtime).toString()
			}.[fullhash].EXT`
	},
	{
		name: "entry named by its content",
		filename: "[name].[fullhash].EXT",
		entryFilename: "[name].[contenthash].EXT"
	}
];

/**
 * @param {Filename} filename a filename ending with `EXT`
 * @param {string} extension the extension
 * @returns {Filename} the filename with the extension
 */
const withExtension = (filename, extension) =>
	typeof filename === "function"
		? (pathData, assetInfo) =>
				filename(pathData, assetInfo).replace("EXT", extension)
		: filename.replace("EXT", extension);

/**
 * @param {string | undefined} env the environment
 * @param {{ testPath: string }} options the output directory
 * @returns {Configuration[]} the configurations
 */
module.exports = (env, { testPath }) => {
	/** @type {Configuration[]} */
	const configurations = [
		{ name: "test", target: "node", output: { clean: false } }
	];
	for (const module of [false, true]) {
		const extension = module ? "mjs" : "js";
		for (const build of builds) {
			const { filename, target = "node", cache = "filesystem" } = build;
			const entryFilename = withExtension(
				build.entryFilename || filename,
				extension
			);
			configurations.push({
				name: `${module ? "module" : "commonjs"} ${build.name}`,
				mode: "production",
				target,
				devtool: false,
				cache: { type: cache },
				entry: {
					alone: { import: "./alone.js", filename: entryFilename },
					shared: { import: "./shared.js", filename: entryFilename },
					server: {
						import: "./server.js",
						dependOn: "shared",
						filename: entryFilename
					}
				},
				output: {
					path: path.join(testPath, `build-${configurations.length}`),
					module,
					// Node.js 10 and 12 can't load `node:fs`.
					environment: { nodePrefixForCoreModules: false },
					filename: withExtension(filename, extension),
					chunkFilename: `[name].[contenthash].${extension}`,
					// Rebuilds leave no former file a stale name could still load.
					clean: true
				},
				optimization: {
					minimize: false,
					chunkIds: "named",
					runtimeChunk: "single"
				}
			});
		}
	}
	return configurations;
};
